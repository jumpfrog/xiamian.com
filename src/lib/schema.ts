import { getCity } from '../data/cities';
import type { Dish, FaqItem, Province, Restaurant } from '../data/types';
import { getProvince } from '../data/provinces';
import { site } from '../data/site';
import { imageUrl } from './images';

export type SchemaNode = Record<string, unknown>;

export function absoluteUrl(path: string): string {
  return new URL(path, site.url).href;
}

function absoluteImageUrl(path: string): string {
  return absoluteUrl(imageUrl(path));
}

export function breadcrumbSchema(items: { name: string; path?: string }[]): SchemaNode {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      ...(item.path ? { item: absoluteUrl(item.path) } : {})
    }))
  };
}

export function itemListSchema(name: string, items: { name: string; path: string }[]): SchemaNode {
  return {
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path)
    }))
  };
}

export function faqSchema(items: FaqItem[]): SchemaNode {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a
      }
    }))
  };
}

export function organizationSchema(): SchemaNode {
  return {
    '@type': 'Organization',
    '@id': `${site.url}/#organization`,
    name: site.name,
    alternateName: site.nameZh,
    url: site.url,
    logo: absoluteUrl('/favicon.svg'),
    email: site.email
  };
}

export function websiteSchema(): SchemaNode {
  return {
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    name: site.name,
    alternateName: site.nameZh,
    url: site.url,
    description: site.description,
    inLanguage: 'en',
    publisher: {
      '@id': `${site.url}/#organization`
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${site.url}/search/?q={search_term_string}`
      },
      'query-input': 'required name=search_term_string'
    }
  };
}

export function provinceArticleSchema(province: Province, path: string): SchemaNode {
  return {
    '@type': 'Article',
    headline: `${province.name} Food Guide`,
    description: province.intro[0],
    ...(province.heroImage ? { image: absoluteImageUrl(province.heroImage) } : {}),
    dateModified: province.lastReviewed,
    inLanguage: 'en',
    mainEntityOfPage: absoluteUrl(path),
    author: {
      '@id': `${site.url}/#organization`
    },
    publisher: {
      '@id': `${site.url}/#organization`
    }
  };
}

export function cityItemListSchema(cityName: string, dishSlugs: { name: string; slug: string }[], path: string): SchemaNode {
  return itemListSchema(
    `Dishes to eat in ${cityName}`,
    dishSlugs.map((dish) => ({
      name: dish.name,
      path: `${path}#${dish.slug}`
    }))
  );
}

function isoDuration(value: string): string | undefined {
  const minuteMatches = [...value.matchAll(/(\d+)\s*min/gi)];
  const hourMatches = [...value.matchAll(/(\d+(?:\.\d+)?)\s*h(?:our)?/gi)];
  const minutes = minuteMatches.reduce((total, match) => total + Number(match[1]), 0);
  const hours = hourMatches.reduce((total, match) => total + Number(match[1]), 0);

  if (minutes === 0 && hours === 0) {
    return undefined;
  }

  const wholeHours = Math.floor(hours);
  const remainingMinutes = Math.round((hours - wholeHours) * 60) + minutes;
  return `PT${wholeHours > 0 ? `${wholeHours}H` : ''}${remainingMinutes > 0 ? `${remainingMinutes}M` : ''}`;
}

export function dishArticleSchema(dish: Dish, path: string): SchemaNode {
  return {
    '@type': 'Article',
    headline: `${dish.name} (${dish.nameZh})`,
    description: dish.intro[0],
    image: absoluteImageUrl(dish.heroImage),
    dateModified: dish.updatedAt,
    inLanguage: 'en',
    mainEntityOfPage: absoluteUrl(path),
    author: {
      '@id': `${site.url}/#organization`
    },
    publisher: {
      '@id': `${site.url}/#organization`
    }
  };
}

export function recipeSchema(dish: Dish, path: string): SchemaNode | undefined {
  if (!dish.recipe) {
    return undefined;
  }

  const recipe = dish.recipe;
  return {
    '@type': 'Recipe',
    name: dish.name,
    alternateName: dish.nameZh,
    description: dish.intro[0],
    image: [absoluteImageUrl(dish.heroImage)],
    author: {
      '@id': `${site.url}/#organization`
    },
    datePublished: dish.updatedAt,
    dateModified: dish.updatedAt,
    recipeYield: recipe.servings,
    prepTime: isoDuration(recipe.prepTime),
    cookTime: isoDuration(recipe.cookTime),
    totalTime: isoDuration(`${recipe.prepTime} ${recipe.cookTime}`),
    recipeCategory: dish.type,
    recipeCuisine: getProvince(dish.originProvince)?.name ?? 'Chinese',
    keywords: [dish.name, dish.nameZh, ...dish.aliases].join(', '),
    recipeIngredient: recipe.ingredients.map((ingredient) => {
      const chineseName = ingredient.itemZh ? ` (${ingredient.itemZh})` : '';
      return `${ingredient.metric} ${ingredient.item}${chineseName}`;
    }),
    recipeInstructions: recipe.steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.title,
      text: step.body
    })),
    isPartOf: {
      '@type': 'WebPage',
      url: absoluteUrl(path)
    }
  };
}

export function restaurantSchema(restaurant: Restaurant, path: string): SchemaNode {
  const city = getCity(restaurant.citySlug);
  const province = getProvince(restaurant.provinceSlug);

  return {
    '@type': 'Restaurant',
    '@id': `${absoluteUrl(path)}#restaurant`,
    name: restaurant.name,
    alternateName: restaurant.nameZh,
    url: absoluteUrl(path),
    image: absoluteImageUrl(restaurant.image),
    description: restaurant.why,
    servesCuisine: restaurant.cuisine,
    priceRange: restaurant.priceRange,
    address: {
      '@type': 'PostalAddress',
      addressLocality: city?.name,
      addressRegion: province?.name,
      addressCountry: 'CN'
    },
    disambiguatingDescription:
      'Editorial research listing. Address, hours and current service have not been independently verified.'
  };
}
