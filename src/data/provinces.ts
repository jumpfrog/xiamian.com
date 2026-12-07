import type { Province } from './types';

export const provinces: Province[] = [
  {
    slug: 'sichuan',
    name: 'Sichuan',
    nameZh: '四川',
    pinyin: 'Sìchuān',
    region: 'Southwest China',
    tagline: 'Numbing heat, fermented depth, and a sweet edge.',
    intro: [
      'Sichuan is less a single cuisine than a set of arguments about heat. The province is famous for mala — the numbing tingle of Sichuan pepper layered over chili — but the best cooking also uses fermented bean paste, sweet soy, smoke and acidity.',
      'Chengdu is the easiest place to start: teahouse culture, snack shops and a restaurant scene that ranges from century-old institutions to home-style kitchens. Order a few small dishes rather than one big plate; the pleasure is in the contrast.'
    ],
    cuisineTags: ['Mala', 'Fermented', 'Sweet', 'Smoky'],
    signatureDishSlugs: ['dan-dan-noodles', 'mapo-tofu', 'zhong-dumplings', 'fuqi-feipian'],
    citySlugs: ['chengdu'],
    heroImage: '/images/sichuan-hero.jpg',
    heroAlt: 'A bubbling Sichuan hotpot with vegetables and tofu',
    heroCreditFile: 'sichuan-hero.jpg',
    bestSeason: 'March–May and September–November',
    faq: [
      {
        q: 'Is Sichuan food always spicy?',
        a: 'No. Mala dishes are the headline, but Sichuan cooking also includes sweet, smoky, sour and gently fermented flavors. Ask for 微辣 (wēi là) if you want mild.'
      },
      {
        q: 'What does mala mean?',
        a: 'Má is the numbing tingle of Sichuan pepper; là is chili heat. Together they describe the signature sensation of much of the region’s cooking.'
      },
      {
        q: 'How many days should I spend in Chengdu?',
        a: 'Two to three days is enough for a first food-focused visit, with time for snacks, a hotpot dinner and a day trip.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'seed'
  },
  {
    slug: 'shaanxi',
    name: 'Shaanxi',
    nameZh: '陕西',
    pinyin: 'Shǎnxī',
    region: 'Northwest China',
    tagline: 'Wheat country: hand-pulled noodles, lamb, and black vinegar.',
    intro: [
      'Shaanxi is wheat country. Where rice dominates much of southern China, here the table is built on hand-pulled noodles, flatbreads, lamb and black vinegar.',
      'Xi’an’s Muslim Quarter is the obvious entry point, but the city’s food is broader than the tourist lanes: breakfast wraps, cold noodles, paomo and biang biang noodles all have their own rituals.'
    ],
    cuisineTags: ['Wheat', 'Lamb', 'Vinegar', 'Street food'],
    signatureDishSlugs: ['biang-biang-noodles', 'roujiamo', 'liangpi', 'yangrou-paomo'],
    citySlugs: ['xian'],
    heroImage: '/images/shaanxi-hero.jpg',
    heroAlt: 'Wide hand-pulled biang biang noodles with chili and cilantro',
    heroCreditFile: 'shaanxi-hero.jpg',
    bestSeason: 'March–May and September–October',
    faq: [
      {
        q: 'What is biang biang noodles?',
        a: 'Biang biang noodles are wide, belt-like hand-pulled wheat noodles, usually dressed with chili oil, garlic, vinegar and scallions.'
      },
      {
        q: 'Is Xi’an food halal?',
        a: 'Much of the food in the Muslim Quarter is halal, but the wider city has both halal and non-halal restaurants. Look for halal signage or ask before ordering.'
      },
      {
        q: 'How spicy is Shaanxi food?',
        a: 'Less numbing than Sichuan food. Chili oil and vinegar are common, but the heat is usually moderate and can be adjusted.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'seed'
  },
  {
    slug: 'guangdong',
    name: 'Guangdong',
    nameZh: '广东',
    pinyin: 'Guǎngdōng',
    region: 'South China',
    tagline: 'Dim sum, roast meats, and an obsession with freshness.',
    intro: [
      'Guangdong is China’s dim sum heartland, but the region’s cooking is defined by restraint and freshness: steamed seafood, clear broths, crisp-skinned roast meats and sauces that stay in the background.',
      'Guangzhou rewards an early start. Dim sum is a morning sport, and the best tables turn over quickly. Later in the day, roast goose, char siu and wonton noodles take over.'
    ],
    cuisineTags: ['Dim sum', 'Roast', 'Seafood', 'Fresh'],
    signatureDishSlugs: ['har-gow', 'siu-mai', 'roast-goose', 'wonton-noodles', 'char-siu'],
    citySlugs: ['guangzhou'],
    heroImage: '/images/guangdong-hero.jpg',
    heroAlt: 'Bamboo steamers filled with dim sum',
    heroCreditFile: 'guangdong-hero.jpg',
    bestSeason: 'October–December',
    faq: [
      {
        q: 'What is dim sum?',
        a: 'Dim sum is a Cantonese meal of small dishes — dumplings, buns, rolls and sweets — usually eaten with tea in the morning or early afternoon.'
      },
      {
        q: 'Is Cantonese food spicy?',
        a: 'Generally not. Cantonese cooking emphasizes freshness, texture and balance rather than chili heat.'
      },
      {
        q: 'Where should I start in Guangzhou?',
        a: 'Start in Liwan for old-school dim sum and street food, then move to Tianhe for modern restaurants and roast meats.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'seed'
  }
];

export function getProvince(slug: string): Province | undefined {
  return provinces.find((province) => province.slug === slug);
}
