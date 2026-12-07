import type { City } from './types';

export const cities: City[] = [
  {
    slug: 'chengdu',
    provinceSlug: 'sichuan',
    name: 'Chengdu',
    nameZh: '成都',
    pinyin: 'Chéngdū',
    tagline: 'A city that plans its day around lunch.',
    intro: [
      'Chengdu is a city that plans its day around eating. Breakfast might be a bowl of noodles, lunch a table of small dishes, and dinner a hotpot that lasts three hours.',
      'The classic route is not a list of monuments but a loop of neighborhoods: teahouses in People’s Park, snacks around Chunxi Road, and home-style cooking in Yulin.'
    ],
    heroImage: '/images/chengdu-hero.jpg',
    heroAlt: 'Mapo tofu in a red chili oil sauce',
    heroCreditFile: 'chengdu-hero.jpg',
    quickFacts: [
      { label: 'Suggested stay', value: '2–3 days' },
      { label: 'Budget', value: '¥¥' },
      { label: 'Heat', value: '3/5' },
      { label: 'English menus', value: 'Hit or miss' },
      { label: 'Best season', value: 'Mar–May; Sep–Nov' }
    ],
    topDishSlugs: ['dan-dan-noodles', 'mapo-tofu', 'zhong-dumplings', 'fuqi-feipian'],
    restaurantSlugs: ['chen-mapotofu', 'long-chaoshou', 'zhong-shuijiao', 'ma-wangzi'],
    neighborhoods: [
      {
        name: 'Chunxi Road',
        description: 'Department stores, snack chains and a easy first taste of Chengdu. Busy at night.'
      },
      {
        name: 'Yulin',
        description: 'Small restaurants, bars and a more local pace. Good for a long dinner.'
      },
      {
        name: 'Wenshu Monastery',
        description: 'Teahouses, vegetarian food and old streets. Best in the morning or late afternoon.'
      }
    ],
    practicalTips: [
      'Ask for 微辣 (wēi là) if you want mild. “Not spicy” often still carries a little chili.',
      'Many small shops close between 14:00 and 17:00, so plan a late lunch or early dinner.',
      'WeChat Pay and Alipay are standard. Foreign cards work at larger places but not everywhere.',
      'At hotpot, ask for 鸳鸯锅 (yuānyāng guō) if you want a mild half.'
    ],
    faq: [
      {
        q: 'Is Chengdu food always very spicy?',
        a: 'No. The city is famous for mala, but you can find mild dishes, sweet snacks and clear soups. Ask for 微辣 or 不辣 and taste before adding more chili.'
      },
      {
        q: 'Which neighborhood should I stay in for food?',
        a: 'Yulin is good for small restaurants and a local feel; Chunxi Road is convenient for a first visit; Wenshu Monastery is best for teahouses and old streets.'
      },
      {
        q: 'Do I need to speak Chinese to eat well in Chengdu?',
        a: 'Not necessarily, but a few phrases help. Save the Chinese names of dishes, point at menus, and use a translation app for 辣 (spicy) and 麻 (numbing).'
      }
    ],
    mapQuery: 'Chengdu, Sichuan, China',
    lastVerified: null,
    dataStatus: 'seed'
  },
  {
    slug: 'xian',
    provinceSlug: 'shaanxi',
    name: 'Xi’an',
    nameZh: '西安',
    pinyin: 'Xī’ān',
    tagline: 'Wheat, lamb, and 3,000 years of street food.',
    intro: [
      'Xi’an is best understood through its breakfasts and its wheat. The city’s Muslim Quarter gets the crowds, but the everyday repertoire — roujiamo, liangpi, paomo and biang biang noodles — is what locals queue for.',
      'The old city is compact enough to eat across on foot. Start near the Bell Tower, drift into the Muslim Quarter, then cross to the south side for cold noodles and coffee.'
    ],
    heroImage: '/images/xian-hero.jpg',
    heroAlt: 'A roujiamo flatbread filled with braised meat',
    heroCreditFile: 'xian-hero.jpg',
    quickFacts: [
      { label: 'Suggested stay', value: '2 days' },
      { label: 'Budget', value: '¥' },
      { label: 'Heat', value: '2/5' },
      { label: 'English menus', value: 'Limited' },
      { label: 'Best season', value: 'Mar–May; Sep–Oct' }
    ],
    topDishSlugs: ['biang-biang-noodles', 'roujiamo', 'liangpi', 'yangrou-paomo'],
    restaurantSlugs: ['xian-restaurant', 'fan-ji-la-zhi-rou', 'lao-sun-jia', 'wei-jia-liang-pi'],
    neighborhoods: [
      {
        name: 'Muslim Quarter',
        description: 'Dense street food, lamb skewers and sweets. Busiest after 18:00.'
      },
      {
        name: 'Bell Tower',
        description: 'Central base for old-city walks, dumplings and noodle shops.'
      },
      {
        name: 'Xiaozhai',
        description: 'Student neighborhood with cheap eats and late-night noodles.'
      }
    ],
    practicalTips: [
      'The Muslim Quarter is busiest after 18:00; go earlier if you want to eat without queueing.',
      'Biang biang noodles are wide and chewy. Ask for less chili if you are unsure.',
      'Cash is less common than mobile payment; set up Alipay or WeChat Pay if you can.',
      'Roujiamo is a snack, not a full meal. Order one with a bowl of noodles.'
    ],
    faq: [
      {
        q: 'What should I eat first in Xi’an?',
        a: 'Start with roujiamo and liangpi, then try biang biang noodles. Save yangrou paomo for a sit-down meal.'
      },
      {
        q: 'Is the Muslim Quarter worth visiting?',
        a: 'Yes for the atmosphere and variety, but it is also busy and touristy. Eat where you see a line of locals and avoid the most photographed stalls.'
      },
      {
        q: 'How do I order biang biang noodles?',
        a: 'Ask for 油泼面 (yóupō miàn) if you want the classic chili-oil version. The character biang is famously complex; pointing works too.'
      }
    ],
    mapQuery: 'Xi’an, Shaanxi, China',
    lastVerified: null,
    dataStatus: 'seed'
  },
  {
    slug: 'guangzhou',
    provinceSlug: 'guangdong',
    name: 'Guangzhou',
    nameZh: '广州',
    pinyin: 'Guǎngzhōu',
    tagline: 'The city that turns breakfast into a sport.',
    intro: [
      'Guangzhou’s food culture starts early. Dim sum is a breakfast ritual, and the city’s best tables are loud, bright and fast-moving. The cooking is subtle: freshness, texture and temperature matter more than heat.',
      'Use Liwan for old-school teahouses and markets, then move to Tianhe for modern Cantonese restaurants. The city is large, so group meals by neighborhood rather than chasing one famous dish across town.'
    ],
    heroImage: '/images/guangzhou-hero.jpg',
    heroAlt: 'Cantonese roast goose sliced on a white plate',
    heroCreditFile: 'guangzhou-hero.jpg',
    quickFacts: [
      { label: 'Suggested stay', value: '3 days' },
      { label: 'Budget', value: '¥¥' },
      { label: 'Heat', value: '1/5' },
      { label: 'English menus', value: 'Common at dim sum' },
      { label: 'Best season', value: 'Oct–Dec' }
    ],
    topDishSlugs: ['har-gow', 'siu-mai', 'roast-goose', 'wonton-noodles', 'char-siu'],
    restaurantSlugs: ['guangzhou-restaurant', 'tao-tao-ju', 'dian-dou-de', 'bing-sheng'],
    neighborhoods: [
      {
        name: 'Liwan',
        description: 'Old Guangzhou, markets, shophouses and classic dim sum. Start here.'
      },
      {
        name: 'Tianhe',
        description: 'Modern city, big malls and polished Cantonese restaurants.'
      },
      {
        name: 'Yuexiu',
        description: 'Central and walkable, with markets, parks and a mix of old and new.'
      }
    ],
    practicalTips: [
      'Dim sum is busiest from 08:00 to 11:00. Arrive early or expect a queue.',
      'At teahouses, you may be given a card to mark dishes; keep it on the table.',
      'Roast goose is often sold by weight. Ask for a small portion if you are eating alone.',
      'Cantonese food is not usually spicy; chili oil is served on the side, if at all.'
    ],
    faq: [
      {
        q: 'What is the best time for dim sum?',
        a: 'Morning, ideally before 10:00. The best teahouses fill up early, especially on weekends.'
      },
      {
        q: 'Is Guangzhou good for vegetarians?',
        a: 'It can be, but dim sum often contains shrimp or pork. Look for vegetable dishes, tofu and Buddhist vegetarian restaurants, and ask about meat in sauces.'
      },
      {
        q: 'Where can I try roast goose?',
        a: 'Roast meat shops and Cantonese restaurants across the city serve it. Liwan and Tianhe both have good options; order a small plate with rice.'
      }
    ],
    mapQuery: 'Guangzhou, Guangdong, China',
    lastVerified: null,
    dataStatus: 'seed'
  }
];

export function getCity(slug: string): City | undefined {
  return cities.find((city) => city.slug === slug);
}

export function citiesForProvince(provinceSlug: string): City[] {
  return cities.filter((city) => city.provinceSlug === provinceSlug);
}
