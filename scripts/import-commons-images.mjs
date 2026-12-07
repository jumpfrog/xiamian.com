import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';

const planPath = path.resolve('scripts/commons-image-plan.json');
const outputDirectory = path.resolve('public/images');
const creditsPath = path.resolve('src/data/commons-credits.json');
const previewDirectory = path.join(os.tmpdir(), 'xiamian-commons-review');
const reviewSheetsDirectory = path.join(previewDirectory, 'sheets');
const userAgent = 'XiamianEditorial/1.0 (https://xiamian.com; hello@xiamian.com)';
const width = 1440;
const height = 1080;
const apply = process.argv.includes('--apply');
const preview = !apply || process.argv.includes('--preview');
const requestedGroup = process.argv.find((arg) => arg.startsWith('--group='))?.split('=')[1];
const allowedLicense = /^(CC0|Public domain|CC BY|Attribution)/i;

const plan = JSON.parse(await readFile(planPath, 'utf8'));
const groups = Object.entries(plan)
  .filter(([group]) => !requestedGroup || group === requestedGroup)
  .flatMap(([group, entries]) => entries.map((entry) => ({ ...entry, group })));

if (groups.length === 0) {
  throw new Error('No images matched the requested group.');
}

function decodeEntities(value) {
  return value
    .replace(/&#0*39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ');
}

function plainText(value) {
  return decodeEntities(String(value ?? '').replace(/<[^>]*>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

function creditTitle(title) {
  return title
    .replace(/^File:/, '')
    .replace(/\.[^.]+$/, '')
    .replaceAll('_', ' ');
}

function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

async function fetchBatch(entries) {
  const batchSize = 40;
  const result = new Map();

  for (let index = 0; index < entries.length; index += batchSize) {
    const batch = entries.slice(index, index + batchSize);
    const url = new URL('https://commons.wikimedia.org/w/api.php');
    url.search = new URLSearchParams({
      action: 'query',
      format: 'json',
      titles: batch.map((entry) => entry.title).join('|'),
      prop: 'imageinfo',
      iiprop: 'url|size|extmetadata',
      iiurlwidth: apply ? '1800' : '640'
    });

    for (let attempt = 1; attempt <= 4; attempt += 1) {
      try {
        const response = await fetch(url, {
          headers: { 'User-Agent': userAgent },
          signal: AbortSignal.timeout(30_000)
        });
        if (!response.ok) {
          throw new Error(`Commons API returned ${response.status}.`);
        }
        const payload = await response.json();
        for (const [pageId, page] of Object.entries(payload.query?.pages ?? {})) {
          if (pageId === '-1' || !page.imageinfo?.[0]) continue;
          result.set(page.title, { ...page.imageinfo[0], pageTitle: page.title });
        }
        break;
      } catch (error) {
        if (attempt === 4) throw error;
        await new Promise((resolve) => setTimeout(resolve, 600 * 2 ** (attempt - 1)));
      }
    }
  }

  return result;
}

async function download(url, attempts = 5) {
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: { 'User-Agent': userAgent },
        signal: AbortSignal.timeout(60_000)
      });
      if (!response.ok) {
        throw new Error(`Image download returned ${response.status}.`);
      }
      return Buffer.from(await response.arrayBuffer());
    } catch (error) {
      if (attempt === attempts) throw error;
      await new Promise((resolve) => setTimeout(resolve, 700 * 2 ** (attempt - 1)));
    }
  }
}

async function makeReviewSheets(previews) {
  await mkdir(reviewSheetsDirectory, { recursive: true });
  const columns = 4;
  const rows = 3;
  const tileWidth = 300;
  const tileHeight = 225;
  const labelHeight = 58;
  const gap = 12;
  const sheetWidth = columns * tileWidth + (columns + 1) * gap;
  const sheetHeight = rows * (tileHeight + labelHeight) + (rows + 1) * gap;
  const perSheet = columns * rows;
  const sheets = [];

  for (let start = 0; start < previews.length; start += perSheet) {
    const chunk = previews.slice(start, start + perSheet);
    const composites = [];

    for (let index = 0; index < chunk.length; index += 1) {
      const item = chunk[index];
      const column = index % columns;
      const row = Math.floor(index / columns);
      const x = gap + column * (tileWidth + gap);
      const y = gap + row * (tileHeight + labelHeight + gap);
      const tile = await sharp(item.file)
        .resize(tileWidth, tileHeight, { fit: 'cover', position: sharp.strategy.attention })
        .jpeg({ quality: 82 })
        .toBuffer();
      composites.push({ input: tile, left: x, top: y });

      const label = Buffer.from(`
        <svg width="${tileWidth}" height="${labelHeight}" xmlns="http://www.w3.org/2000/svg">
          <rect width="100%" height="100%" fill="#f5efe4"/>
          <text x="8" y="20" font-family="Segoe UI, sans-serif" font-size="13" font-weight="700" fill="#2b2119">${escapeXml(item.target)}</text>
          <text x="8" y="38" font-family="Segoe UI, sans-serif" font-size="11" fill="#5f5248">${escapeXml(item.license)}</text>
          <text x="8" y="52" font-family="Segoe UI, sans-serif" font-size="9" fill="#7b6a5d">${escapeXml(item.title.slice(0, 45))}</text>
        </svg>
      `);
      composites.push({ input: label, left: x, top: y + tileHeight });
    }

    const sheetPath = path.join(
      reviewSheetsDirectory,
      `commons-review-${String(sheets.length + 1).padStart(2, '0')}.jpg`
    );
    await sharp({
      create: {
        width: sheetWidth,
        height: sheetHeight,
        channels: 3,
        background: '#e8dfd2'
      }
    })
      .composite(composites)
      .jpeg({ quality: 88 })
      .toFile(sheetPath);
    sheets.push(sheetPath);
  }

  return sheets;
}

const infoByTitle = await fetchBatch(groups);
const missing = groups.filter((entry) => !infoByTitle.has(entry.title));
if (missing.length > 0) {
  throw new Error(
    `Commons titles not found:\n${missing.map((entry) => `  ${entry.title}`).join('\n')}`
  );
}

const resolved = groups.map((entry) => {
  const info = infoByTitle.get(entry.title);
  const metadata = info.extmetadata ?? {};
  const license = plainText(metadata.LicenseShortName?.value);
  const artist =
    plainText(metadata.Artist?.value) || plainText(metadata.Credit?.value) || 'Unknown';
  if (!allowedLicense.test(license)) {
    throw new Error(`${entry.target}: licence is not allowed: ${license}`);
  }
  if (!info.thumburl || !info.descriptionurl) {
    throw new Error(`${entry.target}: Commons did not return a download URL.`);
  }
  return {
    ...entry,
    info,
    license,
    artist,
    source: info.descriptionurl,
    creditTitle: creditTitle(info.pageTitle)
  };
});

if (preview) {
  await mkdir(previewDirectory, { recursive: true });
  const previews = [];

  for (const entry of resolved) {
    const buffer = await download(entry.info.thumburl);
    const file = path.join(previewDirectory, `${entry.target}.jpg`);
    await sharp(buffer)
      .resize(640, 480, { fit: 'cover', position: sharp.strategy.attention })
      .jpeg({ quality: 84 })
      .toFile(file);
    previews.push({
      target: entry.target,
      license: entry.license,
      title: entry.creditTitle,
      file
    });
  }

  const sheets = await makeReviewSheets(previews);
  await writeFile(
    path.join(previewDirectory, 'preview-manifest.json'),
    JSON.stringify(resolved.map(({ info, ...entry }) => entry), null, 2)
  );
  console.log(`Previewed ${previews.length} images.`);
  for (const sheet of sheets) console.log(sheet);
}

if (apply) {
  await mkdir(outputDirectory, { recursive: true });
  const credits = existsSync(creditsPath)
    ? JSON.parse(await readFile(creditsPath, 'utf8'))
    : {};

  for (const entry of resolved) {
    const buffer = await download(entry.info.thumburl);
    const metadata = await sharp(buffer).metadata();
    if (!metadata.width || !metadata.height || metadata.width < 1100 || metadata.height < 700) {
      throw new Error(
        `${entry.target}: source image is too small (${metadata.width ?? '?'}x${metadata.height ?? '?'}).`
      );
    }

    const targetPath = path.join(outputDirectory, `${entry.target}.jpg`);
    await sharp(buffer)
      .rotate()
      .resize(width, height, { fit: 'cover', position: sharp.strategy.attention })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(targetPath);

    credits[`${entry.target}.jpg`] = {
      title: entry.creditTitle,
      artist: entry.artist,
      license: entry.license,
      source: entry.source
    };
    console.log(`Saved ${entry.target}.jpg — ${entry.license} — ${entry.artist}`);
  }

  const orderedCredits = Object.fromEntries(
    Object.entries(credits).sort(([left], [right]) => left.localeCompare(right))
  );
  await writeFile(creditsPath, `${JSON.stringify(orderedCredits, null, 2)}\n`);
  console.log(`\nWrote ${creditsPath}`);
}
