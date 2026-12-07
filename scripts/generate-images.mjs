import { mkdir, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const sourceDirectory = path.resolve('public/images');
const outputDirectory = path.join(sourceDirectory, 'optimized');
const widths = [480, 960, 1440];

await mkdir(outputDirectory, { recursive: true });

const files = (await readdir(sourceDirectory)).filter((file) => /\.jpe?g$/i.test(file));
let generated = 0;
let skipped = 0;

for (const file of files) {
  const sourcePath = path.join(sourceDirectory, file);
  const sourceStats = await stat(sourcePath);
  const metadata = await sharp(sourcePath).metadata();
  const basename = path.basename(file, path.extname(file));
  const targetWidths = widths.filter((width) => metadata.width && width <= metadata.width);
  if (
    metadata.width &&
    metadata.width < Math.max(...widths) &&
    !targetWidths.includes(metadata.width)
  ) {
    targetWidths.push(metadata.width);
  }

  for (const width of targetWidths) {
    const outputPath = path.join(outputDirectory, `${basename}-${width}.webp`);
    const existing = await stat(outputPath).catch(() => undefined);
    if (existing && existing.mtimeMs >= sourceStats.mtimeMs) {
      skipped += 1;
      continue;
    }

    await sharp(sourcePath)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 80, effort: 4 })
      .toFile(outputPath);
    generated += 1;
  }
}

console.log(`Responsive images ready: ${generated} generated, ${skipped} unchanged.`);
