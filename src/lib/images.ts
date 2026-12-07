export type ImageDimensions = {
  width: number;
  height: number;
};

const imageBase = (import.meta.env.PUBLIC_IMAGE_BASE_URL ?? '').trim().replace(/\/+$/, '');

const dimensions: Record<string, ImageDimensions> = {
  '/images/biang-biang.jpg': { width: 1920, height: 1440 },
  '/images/char-siu.jpg': { width: 1920, height: 1080 },
  '/images/chen-mapotofu.jpg': { width: 1920, height: 1440 },
  '/images/chengdu-hero.jpg': { width: 1685, height: 1124 },
  '/images/dan-dan.jpg': { width: 1920, height: 864 },
  '/images/fuqi-feipian.jpg': { width: 1920, height: 1440 },
  '/images/guangdong-hero.jpg': { width: 1920, height: 1440 },
  '/images/guangzhou-hero.jpg': { width: 1706, height: 1279 },
  '/images/har-gow.jpg': { width: 1920, height: 1440 },
  '/images/liangpi.jpg': { width: 1920, height: 1920 },
  '/images/mapo-tofu.jpg': { width: 1685, height: 1124 },
  '/images/roast-goose.jpg': { width: 1706, height: 1279 },
  '/images/roujiamo.jpg': { width: 1920, height: 1440 },
  '/images/shaanxi-hero.jpg': { width: 1920, height: 2560 },
  '/images/sichuan-hero.jpg': { width: 1920, height: 1440 },
  '/images/siu-mai.jpg': { width: 1200, height: 1600 },
  '/images/wonton-noodles.jpg': { width: 1920, height: 1282 },
  '/images/xian-hero.jpg': { width: 1920, height: 1440 },
  '/images/yangrou-paomo.jpg': { width: 1920, height: 1280 },
  '/images/zhong-dumplings.jpg': { width: 1280, height: 1280 }
};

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
