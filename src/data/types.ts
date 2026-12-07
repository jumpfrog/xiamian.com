export type DataStatus = 'seed' | 'editorial' | 'verified';

export type FaqItem = {
  q: string;
  a: string;
};

export type DishHighlight = {
  name: string;
  nameZh: string;
  note: string;
};

export type Province = {
  slug: string;
  name: string;
  nameZh: string;
  pinyin: string;
  region: string;
  tagline: string;
  intro: string[];
  cuisineTags: string[];
  signatureDishSlugs: string[];
  dishHighlights: DishHighlight[];
  citySlugs: string[];
  heroImage: string;
  heroAlt: string;
  heroCreditFile: string;
  bestSeason: string;
  atTable: {
    title: string;
    body: string;
  };
  faq: FaqItem[];
  lastReviewed: string;
  dataStatus: DataStatus;
};

export type City = {
  slug: string;
  provinceSlug: string;
  name: string;
  nameZh: string;
  pinyin: string;
  tagline: string;
  intro: string[];
  heroImage: string;
  heroAlt: string;
  heroCreditFile: string;
  plan: {
    title: string;
    body: string;
  };
  quickFacts: { label: string; value: string }[];
  topDishSlugs: string[];
  mustEat: DishHighlight[];
  restaurantSlugs: string[];
  neighborhoods: { name: string; description: string }[];
  practicalTips: string[];
  faq: FaqItem[];
  mapQuery: string;
  lastVerified: string | null;
  dataStatus: DataStatus;
};

export type Ingredient = {
  item: string;
  itemZh?: string;
  metric: string;
  imperial: string;
  note?: string;
  substitution?: string;
};

export type RecipeStep = {
  title: string;
  body: string;
};

export type VideoReference = {
  provider: 'YouTube' | 'Bilibili';
  kind: 'search' | 'video';
  title: string;
  url: string;
  channel: string;
  language: string;
  videoId?: string;
  note?: string;
};

export type Recipe = {
  servings: string;
  prepTime: string;
  cookTime: string;
  difficulty: 'Easy' | 'Medium' | 'Advanced';
  ingredients: Ingredient[];
  equipment: string[];
  steps: RecipeStep[];
  tips: string[];
  testedBy: string;
  testDate: string;
  videos?: VideoReference[];
};

export type Dish = {
  slug: string;
  name: string;
  nameZh: string;
  pinyin: string;
  literal?: string;
  aliases: string[];
  originProvince: string;
  originCity: string;
  type: string;
  flavor: string[];
  spiceLevel: number;
  intro: string[];
  story: string[];
  heroImage: string;
  heroAlt: string;
  heroCreditFile: string;
  recipe?: Recipe;
  restaurantSlugs: string[];
  variations: { region: string; description: string }[];
  dietary: string[];
  allergens: string[];
  faq: FaqItem[];
  updatedAt: string;
  dataStatus: DataStatus;
};

export type Restaurant = {
  slug: string;
  name: string;
  nameZh: string;
  provinceSlug: string;
  citySlug: string;
  neighborhood: string;
  address: string;
  addressZh?: string;
  priceRange: '¥' | '¥¥' | '¥¥¥' | '¥¥¥¥';
  cuisine: string;
  why: string;
  mustOrderSlugs: string[];
  englishMenu: 'Yes' | 'Partial' | 'No' | 'Unknown';
  hours: string;
  phone?: string;
  website?: string;
  mapQuery: string;
  status: 'open' | 'temporarily-closed' | 'closed' | 'needs-review';
  lastVerified: string | null;
  dataStatus: DataStatus;
  image: string;
  imageAlt: string;
  imageCreditFile: string;
};
