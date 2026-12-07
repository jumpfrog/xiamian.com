import fs from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const bucket = process.env.R2_BUCKET || 'xiamian-images';
const sourceRoot = path.resolve(process.env.R2_SOURCE || 'public/images');
const keyPrefix = (process.env.R2_PREFIX || 'images').replace(/^\/+|\/+$/g, '');
const requestedConcurrency = Number(process.env.R2_CONCURRENCY || 12);
const concurrency = Number.isFinite(requestedConcurrency)
  ? Math.max(1, requestedConcurrency)
  : 12;
const cacheControl = process.env.R2_CACHE_CONTROL || 'public, max-age=2592000';
const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const overwrite = args.includes('--overwrite');
const limitArg = args.find((arg) => arg.startsWith('--limit='));
const requestedLimit = limitArg ? Number(limitArg.split('=')[1]) : Number.POSITIVE_INFINITY;
if (limitArg && (!Number.isFinite(requestedLimit) || requestedLimit < 1)) {
  throw new Error('--limit must be a positive number.');
}
const limit = requestedLimit;

const mimeTypes = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml'
};

async function walk(directory) {
  const files = [];
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(fullPath)));
    } else if (entry.isFile()) {
      files.push(fullPath);
    }
  }
  return files;
}

function objectKey(file) {
  const relative = path.relative(sourceRoot, file).split(path.sep).join('/');
  return `${keyPrefix}/${relative}`;
}

function encodeKey(key) {
  return key.split('/').map(encodeURIComponent).join('/');
}

function wranglerToken() {
  if (process.env.CLOUDFLARE_API_TOKEN) {
    return process.env.CLOUDFLARE_API_TOKEN;
  }

  const candidates = [
    process.env.WRANGLER_CONFIG,
    process.env.XDG_CONFIG_HOME
      ? path.join(process.env.XDG_CONFIG_HOME, '.wrangler', 'config', 'default.toml')
      : undefined,
    process.env.APPDATA
      ? path.join(process.env.APPDATA, 'xdg.config', '.wrangler', 'config', 'default.toml')
      : undefined,
    path.join(os.homedir(), '.config', '.wrangler', 'config', 'default.toml'),
    path.join(os.homedir(), '.wrangler', 'config', 'default.toml')
  ].filter(Boolean);

  for (const candidate of candidates) {
    if (!existsSync(candidate)) continue;
    const config = readFileSync(candidate, 'utf8');
    const match = config.match(/^oauth_token\s*=\s*"([^"]+)"/m);
    if (match) return match[1];
  }

  throw new Error(
    'No Cloudflare credentials found. Run `npx wrangler login` or set CLOUDFLARE_API_TOKEN.'
  );
}

async function cloudflareGet(pathname, token) {
  const response = await fetch(`https://api.cloudflare.com/client/v4${pathname}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok || payload.success === false) {
    const message = payload.errors?.map((error) => error.message).join('; ');
    throw new Error(`${response.status} ${message || response.statusText}`);
  }
  return payload;
}

async function accountIdFor(token) {
  if (process.env.CLOUDFLARE_ACCOUNT_ID) {
    return process.env.CLOUDFLARE_ACCOUNT_ID;
  }

  const payload = await cloudflareGet('/accounts', token);
  const accounts = payload.result || [];
  if (accounts.length === 1) {
    return accounts[0].id;
  }
  if (accounts.length > 1) {
    throw new Error(
      `Multiple Cloudflare accounts found. Set CLOUDFLARE_ACCOUNT_ID to one of: ${accounts
        .map((account) => `${account.name} (${account.id})`)
        .join(', ')}`
    );
  }
  throw new Error('No Cloudflare account was returned for the current credentials.');
}

async function listExistingKeys(token, accountId) {
  const existing = new Set();
  let cursor;

  do {
    const search = new URLSearchParams({
      prefix: `${keyPrefix}/`,
      per_page: '1000'
    });
    if (cursor) search.set('cursor', cursor);
    const payload = await cloudflareGet(
      `/accounts/${accountId}/r2/buckets/${bucket}/objects?${search}`,
      token
    );
    for (const object of payload.result || []) {
      existing.add(object.key);
    }
    cursor = payload.result_info?.is_truncated
      ? payload.result_info.cursor
      : undefined;
  } while (cursor);

  return existing;
}

async function upload(file, key, token, accountId) {
  const body = await fs.readFile(file);
  const contentType =
    mimeTypes[path.extname(file).toLowerCase()] || 'application/octet-stream';
  const url =
    `https://api.cloudflare.com/client/v4/accounts/${accountId}` +
    `/r2/buckets/${bucket}/objects/${encodeKey(key)}`;

  for (let attempt = 1; attempt <= 6; attempt += 1) {
    let response;
    try {
      response = await fetch(url, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': contentType,
          'Content-Disposition': 'inline',
          'Cache-Control': cacheControl
        },
        body,
        signal: AbortSignal.timeout(30_000)
      });
    } catch (error) {
      if (attempt < 6) {
        await new Promise((resolve) => setTimeout(resolve, 400 * 2 ** (attempt - 1)));
        continue;
      }
      throw error;
    }

    if (response.ok) {
      return body.length;
    }

    const text = await response.text();
    if ((response.status === 429 || response.status >= 500) && attempt < 6) {
      const retryAfter = Number(response.headers.get('retry-after') || 0) * 1000;
      await new Promise((resolve) =>
        setTimeout(resolve, retryAfter || 800 * 2 ** (attempt - 1))
      );
      continue;
    }
    throw new Error(`${response.status} ${key}: ${text.slice(0, 300)}`);
  }

  throw new Error(`Upload failed: ${key}`);
}

if (!existsSync(sourceRoot)) {
  throw new Error(`Image directory not found: ${sourceRoot}`);
}

const allFiles = (await walk(sourceRoot)).filter((file) =>
  /\.(?:jpe?g|png|webp|gif|avif|svg)$/i.test(file)
);
if (allFiles.length === 0) {
  throw new Error(`No image files found in ${sourceRoot}`);
}

if (dryRun) {
  const preview = allFiles.slice(0, 10).map((file) => `  ${objectKey(file)}`);
  console.log(
    `Dry run: ${allFiles.length} images from ${sourceRoot} -> r2://${bucket}/${keyPrefix}/`
  );
  console.log(preview.join('\n'));
  if (allFiles.length > preview.length) {
    console.log(`  ...and ${allFiles.length - preview.length} more`);
  }
  process.exit(0);
}

const token = wranglerToken();
const accountId = await accountIdFor(token);
const existing = overwrite ? new Set() : await listExistingKeys(token, accountId);
const pending = allFiles.filter((file) => !existing.has(objectKey(file)));
const queue = pending.slice(0, limit);

let next = 0;
let uploaded = 0;
let bytes = 0;
const failures = [];

console.log(
  `Uploading ${queue.length} images to r2://${bucket}/${keyPrefix}/ ` +
    `(found=${allFiles.length}, skipped=${allFiles.length - pending.length})`
);

async function worker() {
  while (next < queue.length) {
    const file = queue[next++];
    try {
      bytes += await upload(file, objectKey(file), token, accountId);
      uploaded += 1;
      if (uploaded % 20 === 0 || uploaded === queue.length) {
        console.log(
          `Uploaded ${uploaded}/${queue.length} (${Math.round(bytes / 1024 / 1024)} MB)`
        );
      }
    } catch (error) {
      failures.push({ file, error: String(error) });
      console.error(String(error));
    }
  }
}

await Promise.all(
  Array.from({ length: Math.min(concurrency, Math.max(1, queue.length)) }, () =>
    worker()
  )
);

console.log(`Upload complete: ${uploaded} uploaded, ${failures.length} failed.`);
if (failures.length > 0) {
  console.log(JSON.stringify(failures.slice(0, 20), null, 2));
  process.exit(1);
}
