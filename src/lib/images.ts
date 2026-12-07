import generatedDimensions from '../data/image-dimensions.json';

export type ImageDimensions = {
  width: number;
  height: number;
};

const imageBase = (import.meta.env.PUBLIC_IMAGE_BASE_URL ?? '').trim().replace(/\/+$/, '');

const dimensions = generatedDimensions as Record<string, ImageDimensions>;

export function imageDimensions(path: string): ImageDimensions {
  return dimensions[path] ?? { width: 1600, height: 1067 };
}

export function imageUrl(path: string): string {
  if (/^(?:https?:)?\/\//i.test(path) || path.startsWith('data:') || path.startsWith('blob:')) {
    return path;
  }
  if (!imageBase) {
    return path;
  }

  return `${imageBase}/${path.replace(/^\/+/, '')}`;
}

export function imageSrcSet(path: string): string {
  const base = path.split('/').at(-1)?.replace(/\.jpe?g$/i, '');
  if (!base) {
    return path;
  }

  const naturalWidth = imageDimensions(path).width;
  const widths = [480, 960, 1440].filter((width) => width <= naturalWidth);
  if (naturalWidth < 1440 && !widths.includes(naturalWidth)) {
    widths.push(naturalWidth);
  }

  return widths
    .map((width) => `${imageUrl(`/images/optimized/${base}-${width}.webp`)} ${width}w`)
    .join(', ');
}

export function optimizedImage(path: string, width: 480 | 960 | 1440): string {
  const base = path.split('/').at(-1)?.replace(/\.jpe?g$/i, '');
  return base ? imageUrl(`/images/optimized/${base}-${width}.webp`) : path;
}
