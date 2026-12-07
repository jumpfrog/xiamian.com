import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const distDirectory = path.resolve('dist');
const shingleSize = 5;
const failSimilarity = 0.25;
const warnSimilarity = 0.15;
const minimumTotalWords = 450;
const minimumEditorialWords = 150;
const dishMinimumTotalWords = 450;
const dishMinimumEditorialWords = 220;

function walk(directory) {
  return readdir(directory, { withFileTypes: true }).then(async (entries) => {
    const files = [];
    for (const entry of entries) {
      const fullPath = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        files.push(...(await walk(fullPath)));
      } else if (entry.name === 'index.html') {
        files.push(fullPath);
      }
    }
    return files;
  });
}

function decodeEntities(text) {
  return text
    .replaceAll('&amp;', '&')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&nbsp;', ' ');
}

function extractMain(html) {
  const match = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  return match ? match[1] : '';
}

function extractEditorial(html) {
  const main = extractMain(html);
  const matches = [
    ...main.matchAll(/<(p|li|h3)\b[^>]*\bdata-audit\b[^>]*>([\s\S]*?)<\/\1>/gi)
  ];
  return matches.length > 0 ? matches.map((match) => match[2]).join(' ') : main;
}

function toText(html) {
  return decodeEntities(
    html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
      .replace(/<aside\b[^>]*class="[^"]*ad-slot[^"]*"[^>]*>[\s\S]*?<\/aside>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/\s+/g, ' ')
    .trim();
}

function words(text) {
  return text
    .toLowerCase()
    .split(/\s+/)
    .map((word) => word.replace(/^[^a-z0-9\u4e00-\u9fff]+|[^a-z0-9\u4e00-\u9fff]+$/g, ''))
    .filter((word) => word.length > 0 && /[a-z0-9\u4e00-\u9fff]/.test(word));
}

function shingles(tokens) {
  const set = new Set();
  for (let index = 0; index + shingleSize <= tokens.length; index += 1) {
    set.add(tokens.slice(index, index + shingleSize).join(' '));
  }
  return set;
}

function jaccard(a, b) {
  if (a.size === 0 || b.size === 0) return 0;
  let intersection = 0;
  const [small, large] = a.size < b.size ? [a, b] : [b, a];
  for (const item of small) {
    if (large.has(item)) intersection += 1;
  }
  return intersection / (a.size + b.size - intersection);
}

function family(pathname) {
  const parts = pathname.split('/').filter(Boolean);
  if (parts[0] === 'dishes') return parts.length === 2 ? 'dish' : null;
  if (parts[0] !== 'provinces') return null;
  return parts.length === 2 ? 'province' : parts.length === 3 ? 'city' : null;
}

const files = await walk(distDirectory);
const pages = [];

for (const file of files) {
  const html = await readFile(file, 'utf8');
  const pathname = `/${path.relative(distDirectory, path.dirname(file)).replaceAll('\\', '/')}/`;
  const pageFamily = family(pathname);
  if (!pageFamily) continue;

  const text = toText(extractEditorial(html));
  const tokens = words(text);
  const description = html.match(/<meta name="description" content="([^"]*)"/i)?.[1] ?? '';
  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? '';

  pages.push({
    pathname,
    family: pageFamily,
    words: tokens.length,
    totalWords: words(toText(extractMain(html))).length,
    shingles: shingles(tokens),
    description,
    title
  });
}

const thin = pages.filter((page) => {
  const totalFloor = page.family === 'dish' ? dishMinimumTotalWords : minimumTotalWords;
  const editorialFloor =
    page.family === 'dish' ? dishMinimumEditorialWords : minimumEditorialWords;
  return page.totalWords < totalFloor || page.words < editorialFloor;
});
const duplicateDescriptions = new Map();
for (const page of pages) {
  const key = page.description.trim();
  if (!key) continue;
  duplicateDescriptions.set(key, [...(duplicateDescriptions.get(key) ?? []), page.pathname]);
}
const duplicateDescriptionGroups = [...duplicateDescriptions.values()].filter(
  (group) => group.length > 1
);

const similarPairs = [];
for (const pageFamily of ['province', 'city', 'dish']) {
  const group = pages.filter((page) => page.family === pageFamily);
  for (let left = 0; left < group.length; left += 1) {
    for (let right = left + 1; right < group.length; right += 1) {
      const score = jaccard(group[left].shingles, group[right].shingles);
      if (score >= warnSimilarity) {
        similarPairs.push({
          left: group[left].pathname,
          right: group[right].pathname,
          score
        });
      }
    }
  }
}
similarPairs.sort((a, b) => b.score - a.score);

const wordCounts = pages.map((page) => page.words).sort((a, b) => a - b);
const median = wordCounts[Math.floor(wordCounts.length / 2)] ?? 0;

console.log(`Audited ${pages.length} province, city and dish pages.`);
console.log(
  `Editorial words: min ${wordCounts[0] ?? 0}, median ${median}, max ${wordCounts.at(-1) ?? 0}.`
);
const totalCounts = pages.map((page) => page.totalWords).sort((a, b) => a - b);
console.log(
  `Total main words: min ${totalCounts[0] ?? 0}, median ${totalCounts[Math.floor(totalCounts.length / 2)] ?? 0}.`
);
console.log(
  `Similarity: ${similarPairs.length} pairs at or above ${warnSimilarity}; ` +
    `highest ${similarPairs[0]?.score.toFixed(3) ?? '0.000'}.`
);

if (similarPairs.length > 0) {
  console.log('\nMost similar pairs:');
  for (const pair of similarPairs.slice(0, 10)) {
    console.log(`  ${pair.score.toFixed(3)}  ${pair.left} <> ${pair.right}`);
  }
}

const failures = [];
if (thin.length > 0) {
  failures.push(
    `${thin.length} page(s) below the content floor ` +
      `(${minimumTotalWords} total / ${minimumEditorialWords} editorial for province and city; ` +
      `${dishMinimumTotalWords} total / ${dishMinimumEditorialWords} editorial for dishes):\n` +
      thin
        .sort((a, b) => a.words - b.words)
        .slice(0, 12)
        .map((page) => `  ${page.words} ed / ${page.totalWords} total  ${page.pathname}`)
        .join('\n')
  );
}

const tooSimilar = similarPairs.filter((pair) => pair.score >= failSimilarity);
if (tooSimilar.length > 0) {
  failures.push(
    `${tooSimilar.length} pair(s) above the ${failSimilarity} similarity limit:\n` +
      tooSimilar
        .slice(0, 12)
        .map((pair) => `  ${pair.score.toFixed(3)}  ${pair.left} <> ${pair.right}`)
        .join('\n')
  );
}

if (duplicateDescriptionGroups.length > 0) {
  failures.push(
    `${duplicateDescriptionGroups.length} duplicate meta description group(s):\n` +
      duplicateDescriptionGroups
        .slice(0, 8)
        .map((group) => `  ${group.join(' <> ')}`)
        .join('\n')
  );
}

if (failures.length > 0) {
  console.error('\nContent audit failed:\n');
  for (const failure of failures) {
    console.error(`${failure}\n`);
  }
  process.exit(1);
}

console.log('\nContent audit passed.');
