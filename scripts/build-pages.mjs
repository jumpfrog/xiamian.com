import { existsSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const defaultImageBase = 'https://img.xiamian.com';
const requestedBase = (process.env.PUBLIC_IMAGE_BASE_URL ?? '').trim();
const imageBase = (requestedBase || defaultImageBase).replace(/\/+$/, '');

let parsedBase;
try {
  parsedBase = new URL(imageBase);
} catch {
  throw new Error(`PUBLIC_IMAGE_BASE_URL is not a valid URL: ${imageBase}`);
}
if (parsedBase.protocol !== 'https:') {
  throw new Error(`PUBLIC_IMAGE_BASE_URL must use HTTPS: ${imageBase}`);
}

const dist = path.resolve('dist');
const imagesDirectory = path.join(dist, 'images');

function run(label, script, args = []) {
  console.log(`\n> ${label}`);
  const result = spawnSync(process.execPath, [script, ...args], {
    env: { ...process.env, PUBLIC_IMAGE_BASE_URL: imageBase },
    stdio: 'inherit'
  });

  if (result.error) {
    throw result.error;
  }
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

function walk(directory) {
  const files = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(fullPath));
    } else if (entry.isFile()) {
      files.push(fullPath);
    }
  }
  return files;
}

run(
  'Generating responsive images',
  path.resolve('scripts/generate-images.mjs')
);
run(
  'Building static HTML',
  path.resolve('node_modules/astro/bin/astro.mjs'),
  ['build']
);

if (existsSync(imagesDirectory)) {
  rmSync(imagesDirectory, { recursive: true, force: true });
  console.log('\nRemoved dist/images; image files belong in R2, not the static build.');
}

run(
  'Indexing static search',
  path.resolve('node_modules/pagefind/lib/runner/bin.cjs'),
  ['--site', dist]
);
run('Auditing content similarity', path.resolve('scripts/audit-content.mjs'));

const htmlFiles = walk(dist).filter((file) => file.endsWith('.html'));
const leakedFiles = [];
let imageReferences = 0;
const localImagePattern =
  /(?:["'(])(?:https:\/\/(?:www\.)?xiamian\.com)?\/images\//;

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  imageReferences += html.split(imageBase).length - 1;
  if (localImagePattern.test(html)) {
    leakedFiles.push(path.relative(dist, file));
  }
}

if (existsSync(imagesDirectory)) {
  throw new Error('dist/images still exists after the production build.');
}
if (leakedFiles.length > 0) {
  throw new Error(
    `Local image paths remain in ${leakedFiles.length} page(s): ${leakedFiles
      .slice(0, 10)
      .join(', ')}`
  );
}
if (imageReferences === 0) {
  throw new Error('No R2 image URLs were found in the built HTML.');
}

console.log(`\nPages build ready for ${imageBase}`);
console.log(`HTML pages: ${htmlFiles.length}`);
console.log(`R2 image references: ${imageReferences}`);
console.log('Static output contains HTML, search assets and metadata only.');
