import type { City } from './types';
import { cityHero } from './regional-images';
import { cityTopDishSlugs } from './dish-links';

const cityData: City[] = [
  {
    slug: 'beijing',
    provinceSlug: 'beijing',
    name: 'Beijing',
    nameZh: '北京',
    pinyin: 'Běijīng',
    tagline: 'Duck, noodles and the city’s early-morning griddle.',
    intro: [
      'Beijing is a city that eats on a schedule: jianbing and baozi before work, noodles at lunch, and a long duck dinner at night. The capital’s food is northern and wheat-heavy, with mutton in winter and cold noodles in summer.',
      'The old neighborhoods are where the everyday repertoire survives. Look for small shops around Dongcheng and Xicheng, the Hui restaurants of Niujie, and breakfast stalls before 9am.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Beijing food',
    heroCreditFile: '',
    plan: {
      title: 'Duck at night, noodles at noon.',
      body: 'Book Peking duck for dinner and keep lunch cheap: jianbing, baozi or zhajiangmian. Breakfast is the meal locals defend most, so set an alarm.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '3–4 days' },
      { label: 'Budget', value: '¥¥¥' },
      { label: 'Heat', value: '1/5' },
      { label: 'English menus', value: 'Common in hotels' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Peking duck',
        nameZh: '北京烤鸭',
        note: 'Carved skin and meat with pancakes, scallion and sweet bean sauce.'
      },
      {
        name: 'Zhajiangmian',
        nameZh: '炸酱面',
        note: 'Wheat noodles with fermented bean sauce, cucumber and radish.'
      },
      {
        name: 'Jianbing',
        nameZh: '煎饼',
        note: 'A thin crepe with egg, scallion and a crisp cracker, folded to go.'
      },
      {
        name: 'Baodu',
        nameZh: '爆肚',
        note: 'Quick-boiled tripe with sesame dipping sauce.'
      },
      {
        name: 'Douzhi',
        nameZh: '豆汁',
        note: 'Sour fermented mung-bean drink; a local acquired taste.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Dongcheng hutongs',
        description: 'Breakfast stalls, noodle shops and old courtyard restaurants around the Drum Tower.'
      },
      {
        name: 'Niujie',
        description: 'The Hui Muslim quarter, known for beef, lamb and sesame pastries.'
      },
      {
        name: 'Guomao',
        description: 'Modern dining rooms and hotel restaurants; useful for a polished duck dinner.'
      }
    ],
    practicalTips: [
      'Book Peking duck a day ahead at popular restaurants and confirm whether the duck is pre-ordered.',
      'Breakfast runs roughly 6:30–9:00; jianbing carts disappear once offices open.',
      'The subway is the fastest way between food neighborhoods; allow 30–50 minutes per hop.',
      'Mobile payment is standard. Carry a little cash for small stalls.'
    ],
    faq: [
      {
        q: 'Where should I eat Peking duck?',
        a: 'Choose a restaurant that carves at the table and serves thin pancakes. Hotel restaurants are reliable; old-brand restaurants are more atmospheric.'
      },
      {
        q: 'Is Beijing breakfast spicy?',
        a: 'No. It is salty, wheaty and sometimes sour; chili oil is optional.'
      },
      {
        q: 'Can I skip douzhi?',
        a: 'Yes. It is a fermented drink with a strong smell and a sour taste, and many visitors do not finish it.'
      }
    ],
    mapQuery: 'Beijing, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'shanghai',
    provinceSlug: 'shanghai',
    name: 'Shanghai',
    nameZh: '上海',
    pinyin: 'Shànghǎi',
    tagline: 'Soup dumplings, scallion oil and a sweet-savory breakfast.',
    intro: [
      'Shanghai’s food is a meeting point: Jiangnan sweetness, Ningbo seafood and the bakeries and cafes of the old concessions. The city is best approached through snacks, then a sit-down benbang dinner.',
      'Breakfast is the strongest meal. Soy milk, rice rolls, scallion pancakes and steamed buns are eaten quickly at counters, while xiaolongbao and shengjian reward a slower sit-down.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Shanghai food',
    heroCreditFile: '',
    plan: {
      title: 'Snack first, sauce later.',
      body: 'Eat xiaolongbao or shengjian in the morning, then order red-braised pork and scallion oil noodles for dinner. Keep one meal for a bakery or coffee shop.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '3 days' },
      { label: 'Budget', value: '¥¥¥' },
      { label: 'Heat', value: '1/5' },
      { label: 'English menus', value: 'Common' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Xiaolongbao',
        nameZh: '小笼包',
        note: 'Thin-skinned pork dumplings filled with hot soup.'
      },
      {
        name: 'Shengjian',
        nameZh: '生煎',
        note: 'Pan-fried pork buns with a crisp sesame bottom.'
      },
      {
        name: 'Scallion oil noodles',
        nameZh: '葱油拌面',
        note: 'Noodles tossed in scallion-infused oil and sweet soy.'
      },
      {
        name: 'Red-braised pork',
        nameZh: '红烧肉',
        note: 'Glossy pork belly braised with soy, sugar and rice wine.'
      },
      {
        name: 'Drunken chicken',
        nameZh: '醉鸡',
        note: 'Cold poached chicken marinated in Shaoxing wine.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Huangpu old city',
        description: 'Dumpling shops, soup dumplings and tourist-heavy snack streets near Yuyuan.'
      },
      {
        name: 'Jing’an',
        description: 'Cafes, bakeries and benbang restaurants in a walkable central district.'
      },
      {
        name: 'Hongkou',
        description: 'Older neighborhoods with cheap noodles, scallion pancakes and local breakfast.'
      }
    ],
    practicalTips: [
      'Eat xiaolongbao carefully: lift by the top, bite a hole, drink the soup, then eat.',
      'Breakfast shops often close by 10:30; go early for soy milk and rice rolls.',
      'Many famous dumpling shops have queues; off-peak hours are 14:00–16:00.',
      'Ask for 少糖 (shǎo táng) if you find the sauces too sweet.'
    ],
    faq: [
      {
        q: 'Where can I find the best xiaolongbao?',
        a: 'Look for shops with a visible kitchen and a steady local queue. Tourist landmarks are convenient but not always the best value.'
      },
      {
        q: 'Is Shanghai food sweet?',
        a: 'Benbang cooking uses sugar and soy, so many dishes are mildly sweet. Ask for less sugar if you prefer.'
      },
      {
        q: 'Do I need to speak Chinese?',
        a: 'Not in central restaurants, but smaller breakfast shops may have Chinese-only menus. Photos and pointing work well.'
      }
    ],
    mapQuery: 'Shanghai, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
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
    plan: {
      title: 'Snack, then sit down.',
      body: 'Start with small dishes and dumplings, then finish with hotpot. Order a divided pot if you need a mild half, and keep the dipping sauce simple.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '2–3 days' },
      { label: 'Budget', value: '¥¥' },
      { label: 'Heat', value: '3/5' },
      { label: 'English menus', value: 'Hit or miss' }
    ],
    topDishSlugs: ['dan-dan-noodles', 'mapo-tofu', 'zhong-dumplings', 'fuqi-feipian'],
    mustEat: [
      {
        name: 'Sichuan hotpot',
        nameZh: '火锅',
        note: 'A bubbling pot of chili and pepper; order beef tripe, tofu skin and greens.'
      },
      {
        name: 'Mapo tofu',
        nameZh: '麻婆豆腐',
        note: 'Silken tofu in a numbing, spicy bean-paste sauce.'
      }
    ],
    restaurantSlugs: ['chen-mapotofu', 'long-chaoshou', 'zhong-shuijiao', 'ma-wangzi'],
    neighborhoods: [
      {
        name: 'Chunxi Road',
        description: 'Department stores, snack chains and an easy first taste of Chengdu. Busy at night.'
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
        a: 'No. The city is famous for mala, but you can find mild dishes, sweet snacks and clear soups.'
      },
      {
        q: 'Which neighborhood should I stay in for food?',
        a: 'Yulin is good for small restaurants; Chunxi Road is convenient for a first visit; Wenshu Monastery is best for teahouses.'
      },
      {
        q: 'Do I need to speak Chinese to eat well?',
        a: 'Not necessarily, but a few phrases help. Save dish names in Chinese and point at menus.'
      }
    ],
    mapQuery: 'Chengdu, Sichuan, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'chongqing',
    provinceSlug: 'chongqing',
    name: 'Chongqing',
    nameZh: '重庆',
    pinyin: 'Chóngqìng',
    tagline: 'Hotpot on every corner and noodles for breakfast.',
    intro: [
      'Chongqing is a vertical city of bridges, stairs and neon, and its food matches the geography: hot, direct and built for sharing. Hotpot is the main event, but breakfast xiaomian is just as important.',
      'The old town around Ciqikou and the riverfront at Nan’an are good places to walk off a meal. Expect queues at famous hotpot restaurants and a lot of chili at every table.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Chongqing food',
    heroCreditFile: '',
    plan: {
      title: 'Noodles at 8, hotpot at 8.',
      body: 'Eat xiaomian for breakfast, then keep lunch light and save your appetite for a long hotpot dinner. Order a divided pot if you are unsure about the heat.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '2 days' },
      { label: 'Budget', value: '¥¥' },
      { label: 'Heat', value: '4/5' },
      { label: 'English menus', value: 'Limited' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Chongqing hotpot',
        nameZh: '重庆火锅',
        note: 'Beef-tallow broth with chili and pepper; dip in sesame oil and garlic.'
      },
      {
        name: 'Xiaomian',
        nameZh: '重庆小面',
        note: 'Breakfast noodles with chili oil, peanuts and pickles.'
      },
      {
        name: 'Spicy chicken',
        nameZh: '辣子鸡',
        note: 'Fried chicken pieces hidden in a pile of dried chilies.'
      },
      {
        name: 'Suancai fish',
        nameZh: '酸菜鱼',
        note: 'Fish slices in a sour cabbage broth; a milder alternative.'
      },
      {
        name: 'Grilled fish',
        nameZh: '烤鱼',
        note: 'Whole fish grilled and served in a bubbling chili broth.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Jiefangbei',
        description: 'Central shopping district with hotpot chains and late-night noodles.'
      },
      {
        name: 'Ciqikou',
        description: 'Old town streets with snacks, tofu and river views; busy at weekends.'
      },
      {
        name: 'Nan’an riverside',
        description: 'Hotpot restaurants with skyline views across the Yangtze.'
      }
    ],
    practicalTips: [
      'Ask for 微辣 or a 鸳鸯锅 (divided pot) if you cannot handle the full heat.',
      'Dip hotpot ingredients in sesame oil and garlic, not in the broth.',
      'Famous hotpot restaurants can queue for an hour; go before 18:00 or after 21:00.',
      'The metro is steep and hilly; allow extra time between neighborhoods.'
    ],
    faq: [
      {
        q: 'How spicy is Chongqing hotpot?',
        a: 'Very. The broth is beef tallow, chili and Sichuan pepper; ask for a mild half if needed.'
      },
      {
        q: 'What is xiaomian?',
        a: 'A breakfast bowl of wheat noodles with chili oil, peanuts and pickles.'
      },
      {
        q: 'Is Chongqing food different from Chengdu food?',
        a: 'They overlap, but Chongqing hotpot is beefier and more aggressively spiced.'
      }
    ],
    mapQuery: 'Chongqing, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'xian',
    provinceSlug: 'shaanxi',
    name: 'Xi’an',
    nameZh: '西安',
    pinyin: 'Xī’ān',
    tagline: 'Wheat, lamb and a walled city built for grazing.',
    intro: [
      'Xi’an is best understood through its breakfasts and its wheat. The Muslim Quarter gets the crowds, but the everyday repertoire — roujiamo, liangpi, paomo and biang biang noodles — is what locals queue for.',
      'The old city is compact enough to eat across on foot. Start near the Bell Tower, drift into the Muslim Quarter, then cross to the south side for cold noodles and coffee.'
    ],
    heroImage: '/images/xian-hero.jpg',
    heroAlt: 'A roujiamo flatbread filled with braised meat',
    heroCreditFile: 'xian-hero.jpg',
    plan: {
      title: 'Grazing inside the walls.',
      body: 'Eat one bun, one cold noodle dish and one bowl of noodles across the day. The Muslim Quarter is best before 17:00, before the tour groups arrive.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '2 days' },
      { label: 'Budget', value: '¥' },
      { label: 'Heat', value: '2/5' },
      { label: 'English menus', value: 'Limited' }
    ],
    topDishSlugs: ['biang-biang-noodles', 'roujiamo', 'liangpi', 'yangrou-paomo'],
    mustEat: [
      {
        name: 'Hulutou',
        nameZh: '葫芦头',
        note: 'Pork-intestine soup with torn bread; richer than it sounds.'
      },
      {
        name: 'Saozi noodles',
        nameZh: '臊子面',
        note: 'Thin noodles with a sour-savory pork and vegetable sauce.'
      }
    ],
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
      'Mobile payment is standard; set up Alipay or WeChat Pay if you can.',
      'Roujiamo is a snack, not a full meal. Order one with a bowl of noodles.'
    ],
    faq: [
      {
        q: 'What should I eat first in Xi’an?',
        a: 'Start with roujiamo and liangpi, then try biang biang noodles. Save yangrou paomo for a sit-down meal.'
      },
      {
        q: 'Is the Muslim Quarter worth visiting?',
        a: 'Yes for the atmosphere and variety, but it is busy and touristy. Eat where you see a line of locals.'
      },
      {
        q: 'How do I order biang biang noodles?',
        a: 'Ask for 油泼面 (yóupō miàn) for the classic chili-oil version. Pointing works too.'
      }
    ],
    mapQuery: 'Xi’an, Shaanxi, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'guangzhou',
    provinceSlug: 'guangdong',
    name: 'Guangzhou',
    nameZh: '广州',
    pinyin: 'Guǎngzhōu',
    tagline: 'Dim sum mornings and roast meat nights.',
    intro: [
      'Guangzhou is the capital of Cantonese food, and its day is built around tea and timing. Dim sum belongs to the morning, roast meats to lunch, and seafood to dinner.',
      'The old neighborhoods of Liwan are the best place to start, with teahouses, noodle shops and market streets. Tianhe is the modern contrast: glass towers and polished restaurants.'
    ],
    heroImage: '/images/guangzhou-hero.jpg',
    heroAlt: 'A plate of Cantonese roast goose',
    heroCreditFile: 'guangzhou-hero.jpg',
    plan: {
      title: 'Tea in the morning.',
      body: 'Arrive at a dim sum restaurant before 10am and order tea first. Two or three baskets per person is enough; save room for roast goose at dinner.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '2–3 days' },
      { label: 'Budget', value: '¥¥' },
      { label: 'Heat', value: '1/5' },
      { label: 'English menus', value: 'Common in malls' }
    ],
    topDishSlugs: ['har-gow', 'siu-mai', 'roast-goose', 'wonton-noodles', 'char-siu'],
    mustEat: [
      {
        name: 'Rice noodle rolls',
        nameZh: '肠粉',
        note: 'Steamed rice sheets with shrimp or pork and a sweet soy sauce.'
      },
      {
        name: 'Clay-pot rice',
        nameZh: '煲仔饭',
        note: 'Rice cooked in a clay pot with cured meat and a crisp bottom.'
      }
    ],
    restaurantSlugs: ['guangzhou-restaurant', 'tao-tao-ju', 'dian-dou-de', 'bing-sheng'],
    neighborhoods: [
      {
        name: 'Liwan',
        description: 'Old Guangzhou: teahouses, markets, noodle shops and Cantonese home cooking.'
      },
      {
        name: 'Tianhe',
        description: 'Modern malls and polished dim sum restaurants; easy for English menus.'
      },
      {
        name: 'Haizhu',
        description: 'Residential district with cheap eats and neighborhood roast meat shops.'
      }
    ],
    practicalTips: [
      'Dim sum is busiest on weekend mornings; arrive before 10:00 or book ahead.',
      'Tap the table with two fingers to thank someone for pouring tea.',
      'Order roast meat by weight at casual shops; ask for a mix of char siu and roast goose.',
      'Chili is a condiment, not a default. Ask for it separately.'
    ],
    faq: [
      {
        q: 'What time is dim sum served?',
        a: 'Traditionally morning to early afternoon. Many restaurants serve it all day, but the atmosphere is best before noon.'
      },
      {
        q: 'Is Cantonese food spicy?',
        a: 'Generally not. Freshness, texture and balance matter more than chili heat.'
      },
      {
        q: 'What should I order at a roast meat shop?',
        a: 'Ask for a small mixed plate of char siu and roast goose, plus rice. Soy sauce and plum sauce are on the side.'
      }
    ],
    mapQuery: 'Guangzhou, Guangdong, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'tianjin',
    provinceSlug: 'tianjin',
    name: 'Tianjin',
    nameZh: '天津',
    pinyin: 'Tiānjīn',
    tagline: 'A breakfast city with a port’s appetite.',
    intro: [
      'Tianjin is a city that takes breakfast seriously. Jianbing guozi is made to order on street corners, guobacai is ladled from big pots, and baozi shops open before the offices.',
      'The old concession streets around the Five Great Avenues are good for walking, while the Nanshi food street is convenient but touristy. For the best food, follow locals into residential neighborhoods.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Tianjin food',
    heroCreditFile: '',
    plan: {
      title: 'Before 10am.',
      body: 'Plan your day around breakfast: jianbing first, then guobacai if you are still hungry. Keep lunch light and save dinner for seafood.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '1–2 days' },
      { label: 'Budget', value: '¥' },
      { label: 'Heat', value: '1/5' },
      { label: 'English menus', value: 'Limited' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Jianbing guozi',
        nameZh: '煎饼果子',
        note: 'Mung-bean crepe with egg, scallion and a crisp fried dough stick.'
      },
      {
        name: 'Guobacai',
        nameZh: '锅巴菜',
        note: 'Rice sheets in a savory gravy, eaten for breakfast.'
      },
      {
        name: 'Goubuli baozi',
        nameZh: '狗不理包子',
        note: 'Pleated pork buns from a historic Tianjin brand.'
      },
      {
        name: 'Mahua',
        nameZh: '麻花',
        note: 'Sweet, twisted fried dough, sold in large boxes.'
      },
      {
        name: 'Steamed crab',
        nameZh: '蒸蟹',
        note: 'Bohai crab steamed with ginger and vinegar.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Heping',
        description: 'Central streets with old shops, bakeries and breakfast stalls.'
      },
      {
        name: 'Five Great Avenues',
        description: 'Colonial-era villas, cafes and a slower pace for an afternoon walk.'
      },
      {
        name: 'Nanshi',
        description: 'A reconstructed food street for snacks; convenient but crowded.'
      }
    ],
    practicalTips: [
      'Jianbing is a breakfast food; many stalls close by 10am.',
      'A proper Tianjin jianbing has no lettuce or sausage — do not ask for extras.',
      'The city is walkable around the center, but the metro is faster for longer hops.',
      'Cash is useful at small breakfast stalls; mobile payment is common elsewhere.'
    ],
    faq: [
      {
        q: 'What is the difference between jianbing and jianbing guozi?',
        a: 'Jianbing guozi is the Tianjin version: mung-bean batter, egg, scallion and a crisp fried dough stick, with no lettuce or sausage.'
      },
      {
        q: 'Is goubuli baozi worth the price?',
        a: 'It is a historic brand, but locals often prefer neighborhood baozi shops. Try it as a reference.'
      },
      {
        q: 'When is crab season?',
        a: 'Late September to November, when Bohai crab is at its best.'
      }
    ],
    mapQuery: 'Tianjin, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'shijiazhuang',
    provinceSlug: 'hebei',
    name: 'Shijiazhuang',
    nameZh: '石家庄',
    pinyin: 'Shíjiāzhuāng',
    tagline: 'A practical base for Hebei’s plain food.',
    intro: [
      'Shijiazhuang is a railway city and provincial capital, not a historic food destination. Its value for eaters is as a base: cheap noodles, bakeries and markets, with Baoding and Zhengding within reach.',
      'The local staple is a bowl of Anhui-style beef board noodles, adapted by migrant workers and now sold everywhere. Around it: donkey burgers, clay-oven flatbread and eight-bowl banquets in nearby Zhengding.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Shijiazhuang food',
    heroCreditFile: '',
    plan: {
      title: 'Noodles, then a day trip.',
      body: 'Eat a bowl of beef board noodles for lunch, then take a taxi to Zhengding for the old town and its eight-bowl banquet. Keep dinner simple.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '1 day' },
      { label: 'Budget', value: '¥' },
      { label: 'Heat', value: '2/5' },
      { label: 'English menus', value: 'Rare' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Beef board noodles',
        nameZh: '安徽牛肉板面',
        note: 'Wide noodles in a spicy beef broth, Shijiazhuang’s adopted street staple.'
      },
      {
        name: 'Zhengding eight-bowl banquet',
        nameZh: '正定八大碗',
        note: 'Eight braised and steamed dishes served at family celebrations.'
      },
      {
        name: 'Donkey burger',
        nameZh: '驴肉火烧',
        note: 'Flaky bun with sliced braised donkey meat.'
      },
      {
        name: 'Ganglu shaobing',
        nameZh: '缸炉烧饼',
        note: 'Sesame flatbread baked against a clay oven wall.'
      },
      {
        name: 'Benggan',
        nameZh: '崩肝',
        note: 'Shredded beef liver stir-fried with vinegar and chili.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Zhengding',
        description: 'Ancient town outside the city with temples, walls and banquet restaurants.'
      },
      {
        name: 'Chang’an',
        description: 'Commercial center with noodle shops and chain restaurants.'
      },
      {
        name: 'Qiaoxi',
        description: 'Residential district with markets and cheap local eats.'
      }
    ],
    practicalTips: [
      'Shijiazhuang is best used as a base; the best food is in Baoding and Zhengding.',
      'Beef board noodles are spicy by default; ask for less chili if needed.',
      'English menus are rare outside hotels; use a translation app.',
      'The high-speed train to Baoding takes about 30 minutes.'
    ],
    faq: [
      {
        q: 'Is Shijiazhuang worth a food trip?',
        a: 'Not on its own. Use it as a base for Zhengding, Baoding and the surrounding Hebei plain.'
      },
      {
        q: 'What are Zhengding’s eight bowls?',
        a: 'A set of eight braised or steamed dishes — pork, chicken, tofu and vegetables — served at banquets.'
      },
      {
        q: 'Is the food spicy?',
        a: 'The beef board noodles are, but most Hebei dishes are salty and savory rather than hot.'
      }
    ],
    mapQuery: 'Shijiazhuang, Hebei, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'taiyuan',
    provinceSlug: 'shanxi',
    name: 'Taiyuan',
    nameZh: '太原',
    pinyin: 'Tàiyuán',
    tagline: 'Noodles, vinegar and a coal-city appetite.',
    intro: [
      'Taiyuan is a working city with a serious noodle culture. Knife-cut noodles, oat rolls and hand-pulled noodles are everyday food, and vinegar is treated like a condiment, not a seasoning.',
      'The old commercial street around Liuxiang is good for snacks, while the food streets near the train station are cheaper and busier. Pingyao is an easy day trip by train.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Taiyuan food',
    heroCreditFile: '',
    plan: {
      title: 'Order noodles twice.',
      body: 'Have knife-cut noodles for lunch and oat noodles for dinner — they are different enough to justify both. Add a cold plate of Pingyao beef and plenty of vinegar.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '1–2 days' },
      { label: 'Budget', value: '¥' },
      { label: 'Heat', value: '2/5' },
      { label: 'English menus', value: 'Rare' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Daoxiao mian',
        nameZh: '刀削面',
        note: 'Thick noodles shaved from a dough block into boiling water.'
      },
      {
        name: 'Youmian',
        nameZh: '莜面',
        note: 'Steamed oat noodles rolled into tubes, served with a savory sauce.'
      },
      {
        name: 'Maoerduo',
        nameZh: '猫耳朵',
        note: 'Small ear-shaped noodles, stir-fried or served in soup.'
      },
      {
        name: 'Pingyao beef',
        nameZh: '平遥牛肉',
        note: 'Salt-braised beef, sliced cold and dipped in vinegar.'
      },
      {
        name: 'Shanxi vinegar',
        nameZh: '山西老陈醋',
        note: 'Aged, malty vinegar used at the table and in cooking.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Liuxiang',
        description: 'Old commercial street with snack shops and bakeries.'
      },
      {
        name: 'Yingze',
        description: 'Central district with noodle restaurants and markets.'
      },
      {
        name: 'Pingyao',
        description: 'A walled ancient town about 30 minutes away by high-speed train.'
      }
    ],
    practicalTips: [
      'Ask for vinegar on the side and add it gradually; aged Shanxi vinegar is strong.',
      'Noodle portions are large; one bowl per person is usually enough.',
      'Pingyao is a easy day trip; go early to avoid the tour groups.',
      'English menus are rare; photos and pointing are your best tools.'
    ],
    faq: [
      {
        q: 'What is the difference between daoxiao mian and maoerduo?',
        a: 'Daoxiao mian are thick shaved noodles; maoerduo are small, ear-shaped pieces. Both are wheat-based.'
      },
      {
        q: 'Is Shanxi food spicy?',
        a: 'Not usually. It is sour and savory, with chili optional.'
      },
      {
        q: 'Can I visit Pingyao from Taiyuan?',
        a: 'Yes. High-speed trains take about 30 minutes, making it a comfortable day trip.'
      }
    ],
    mapQuery: 'Taiyuan, Shanxi, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'hohhot',
    provinceSlug: 'inner-mongolia',
    name: 'Hohhot',
    nameZh: '呼和浩特',
    pinyin: 'Hūhéhàotè',
    tagline: 'A grassland capital of lamb and milk tea.',
    intro: [
      'Hohhot is the capital of Inner Mongolia and the easiest place to eat grassland food without heading into the steppe. Breakfast is shaomai and milk tea; dinner is lamb, either boiled or roasted.',
      'The Muslim quarter around the old city has the densest concentration of cheap eats, while the newer districts have larger Mongolian restaurants with music and ceremony.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Hohhot food',
    heroCreditFile: '',
    plan: {
      title: 'Tea, then meat.',
      body: 'Start with milk tea and shaomai, then order hand-held lamb for dinner. Dairy snacks are the souvenir to buy, not the main meal.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '1–2 days' },
      { label: 'Budget', value: '¥¥' },
      { label: 'Heat', value: '1/5' },
      { label: 'English menus', value: 'Rare' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Shaomai',
        nameZh: '烧麦',
        note: 'Thin-skinned lamb dumplings, eaten for breakfast with tea.'
      },
      {
        name: 'Hand-held mutton',
        nameZh: '手把肉',
        note: 'Boiled lamb on the bone, eaten with salt.'
      },
      {
        name: 'Milk tea',
        nameZh: '奶茶',
        note: 'Salty tea with milk, served with fried millet.'
      },
      {
        name: 'Roast lamb leg',
        nameZh: '烤羊腿',
        note: 'A whole leg roasted over charcoal and carved at the table.'
      },
      {
        name: 'Dairy snacks',
        nameZh: '奶制品',
        note: 'Dried curds, milk tofu and butter cakes.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Old city',
        description: 'The Muslim quarter, with shaomai shops and street food.'
      },
      {
        name: 'Saihan',
        description: 'Modern district with larger Mongolian restaurants and malls.'
      },
      {
        name: 'Huilin',
        description: 'Residential area with dairy shops and cheap noodle restaurants.'
      }
    ],
    practicalTips: [
      'Shaomai is a breakfast food; many shops sell out by mid-morning.',
      'Milk tea is salty, not sweet. Ask for sugar only if you really want it.',
      'Portions of lamb are large; order by weight or ask for a half portion.',
      'English menus are rare; a translation app is useful.'
    ],
    faq: [
      {
        q: 'Is Hohhot food halal?',
        a: 'Many restaurants in the old city are halal, but not all. Look for signage.'
      },
      {
        q: 'What is shaomai?',
        a: 'A thin-skinned dumpling filled with lamb, usually eaten for breakfast with tea.'
      },
      {
        q: 'Do I need to visit the grassland to eat well?',
        a: 'No. Hohhot has the same lamb and dairy dishes in a more convenient setting.'
      }
    ],
    mapQuery: 'Hohhot, Inner Mongolia, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'shenyang',
    provinceSlug: 'liaoning',
    name: 'Shenyang',
    nameZh: '沈阳',
    pinyin: 'Shěnyáng',
    tagline: 'Dumplings, pickles and northeastern hospitality.',
    intro: [
      'Shenyang is the old industrial capital of the northeast, and its food is built for cold weather: dumplings, sour cabbage, blood sausage and big plates of meat.',
      'The city has a strong Korean influence in Xita, a busy snack street in Zhongjie, and old-brand dumpling restaurants that have been running for a century.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Shenyang food',
    heroCreditFile: '',
    plan: {
      title: 'Order for the table.',
      body: 'Northeastern portions are large. Order one dumpling plate, one stew and one vegetable for two people, then add a cold beer.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '1–2 days' },
      { label: 'Budget', value: '¥' },
      { label: 'Heat', value: '2/5' },
      { label: 'English menus', value: 'Rare' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Shenyang dumplings',
        nameZh: '沈阳饺子',
        note: 'Thin-skinned pork and cabbage dumplings, boiled or pan-fried.'
      },
      {
        name: 'Suancai pork stew',
        nameZh: '酸菜白肉',
        note: 'Fermented cabbage with sliced pork and glass noodles.'
      },
      {
        name: 'Blood sausage',
        nameZh: '血肠',
        note: 'Pork blood sausage, served with pickles or in a stew.'
      },
      {
        name: 'Smoked chicken架',
        nameZh: '熏鸡架',
        note: 'Smoked chicken frame, a beer snack eaten with the hands.'
      },
      {
        name: 'Korean cold noodles',
        nameZh: '冷面',
        note: 'Buckwheat noodles in a cold, sweet-sour broth, from the Xita district.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Zhongjie',
        description: 'Pedestrian shopping street with snack stalls and old-brand restaurants.'
      },
      {
        name: 'Xita',
        description: 'Korean-Chinese neighborhood with barbecue, cold noodles and groceries.'
      },
      {
        name: 'Tiexi',
        description: 'Industrial district with cheap, hearty local restaurants.'
      }
    ],
    practicalTips: [
      'Dumplings are sold by the plate, usually 12–15 pieces; one plate per person is filling.',
      'Suancai stews are sour; ask for less if you prefer a milder flavor.',
      'The Xita district is the best place for Korean-Chinese food.',
      'English menus are rare outside malls; photos help.'
    ],
    faq: [
      {
        q: 'What is a chicken frame?',
        a: 'The carcass left after the meat is removed, smoked and eaten as a beer snack. It is more about flavor than meat.'
      },
      {
        q: 'Is Shenyang food spicy?',
        a: 'Not very. It is sour, salty and savory, with chili optional.'
      },
      {
        q: 'Where can I find Korean-Chinese food?',
        a: 'Xita, the Korean neighborhood, has the highest concentration of barbecue and cold-noodle restaurants.'
      }
    ],
    mapQuery: 'Shenyang, Liaoning, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'changchun',
    provinceSlug: 'jilin',
    name: 'Changchun',
    nameZh: '长春',
    pinyin: 'Chángchūn',
    tagline: 'Cold-weather stews and a Korean-Chinese streak.',
    intro: [
      'Changchun is a wide, cold northern city where food is warming and portions are generous. The local table is northeastern, with sour cabbage, dumplings and stews, plus a Korean-Chinese influence from the border region.',
      'The Guilin Road area is the best concentration of Korean restaurants, while the older neighborhoods have cheap noodle shops and bakeries.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Changchun food',
    heroCreditFile: '',
    plan: {
      title: 'Stew weather.',
      body: 'Order a sour cabbage hotpot or stew for dinner and cold noodles for lunch. In winter, the hotpot is the better choice.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '1 day' },
      { label: 'Budget', value: '¥' },
      { label: 'Heat', value: '2/5' },
      { label: 'English menus', value: 'Rare' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Yanbian cold noodles',
        nameZh: '延边冷面',
        note: 'Buckwheat noodles in an icy, sweet-sour broth.'
      },
      {
        name: 'Stone-bowl rice',
        nameZh: '石锅拌饭',
        note: 'Rice with vegetables, egg and chili paste, served in a hot stone bowl.'
      },
      {
        name: 'Korean barbecue',
        nameZh: '烤肉',
        note: 'Marinated beef grilled at the table and wrapped in lettuce.'
      },
      {
        name: 'Suancai hotpot',
        nameZh: '酸菜火锅',
        note: 'Fermented cabbage hotpot with pork and noodles.'
      },
      {
        name: 'Grilled corn',
        nameZh: '烤玉米',
        note: 'Sweet corn grilled on street carts in summer.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Guilin Road',
        description: 'Korean-Chinese restaurants, barbecue and cold-noodle shops.'
      },
      {
        name: 'Chongqing Road',
        description: 'Central commercial street with department stores and chain restaurants.'
      },
      {
        name: 'Nanguan',
        description: 'Older residential district with cheap local eateries.'
      }
    ],
    practicalTips: [
      'Cold noodles are a summer dish but served year-round; they are refreshing after barbecue.',
      'Korean restaurants often grill at the table; expect smoke and strong smells.',
      'Winter is long and cold; stews and hotpot are more appealing than cold dishes.',
      'English menus are rare; use a translation app.'
    ],
    faq: [
      {
        q: 'Is Changchun food Korean?',
        a: 'It has a Korean-Chinese influence, especially around Guilin Road, but the base is northeastern Chinese.'
      },
      {
        q: 'What is suancai hotpot?',
        a: 'A hotpot built on fermented cabbage, pork and noodles; sour and warming.'
      },
      {
        q: 'Is there good vegetarian food?',
        a: 'Options are limited; many broths and stews use meat. Ask clearly.'
      }
    ],
    mapQuery: 'Changchun, Jilin, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'yanji',
    provinceSlug: 'jilin',
    name: 'Yanji',
    nameZh: '延吉',
    pinyin: 'Yánjí',
    tagline: 'Korean-Chinese cold noodles, charcoal barbecue and a bilingual table.',
    intro: [
      'Yanji is the capital of the Yanbian Korean Autonomous Prefecture, close to the Tumen River and the border with North Korea. Street signs are in Chinese and Korean, and the local table is Korean-Chinese rather than either mainland Chinese or Seoul-style Korean.',
      'The signature bowl is Yanbian cold noodles: buckwheat or starch noodles in a chilled beef broth, topped with sliced beef, a boiled egg, cucumber, pear and a spoonful of chili paste. It is sweet, sour, cold and savory at once, and locals often eat it after barbecue rather than instead of it.',
      'Yanji is compact enough to explore on foot. The West Market is the best place to see the pantry — kimchi, dried fish, rice cakes, chili powder and dozens of cold-noodle shops — while the streets around Yanbian University have the densest concentration of cheap student restaurants.'
    ],
    heroImage: '/images/yanji-city.jpg',
    heroAlt: 'A bowl of Yanbian cold noodles with egg, beef and iced broth',
    heroCreditFile: 'yanji-city.jpg',
    plan: {
      title: 'Cold noodles at lunch, barbecue at dinner.',
      body: 'Order one bowl of cold noodles per person and share a plate of marinated beef at dinner. Cut the noodles with the scissors provided, add vinegar and mustard to taste, and finish with rice wine or a bowl of the cold broth.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '2 days' },
      { label: 'Budget', value: '¥' },
      { label: 'Heat', value: '3/5' },
      { label: 'English menus', value: 'Rare' }
    ],
    topDishSlugs: ['yanbian-cold-noodles'],
    mustEat: [
      {
        name: 'Yanbian cold noodles',
        nameZh: '延边冷面',
        note: 'Chilled buckwheat noodles in beef broth with egg, beef and pear; add vinegar and mustard at the table.'
      },
      {
        name: 'Stone-bowl rice',
        nameZh: '石锅拌饭',
        note: 'Rice, vegetables, beef and egg in a hot stone bowl; scrape the crisp rice from the bottom.'
      },
      {
        name: 'Yanbian barbecue',
        nameZh: '延边烤肉',
        note: 'Marinated beef grilled at the table, wrapped in lettuce with garlic and fermented bean paste.'
      },
      {
        name: 'Korean blood sausage',
        nameZh: '米肠',
        note: 'Rice-stuffed sausage sliced and pan-fried; mild, savory and often served with cold noodles.'
      },
      {
        name: 'Rice cakes',
        nameZh: '打糕',
        note: 'Pounded glutinous rice coated in soybean powder or red bean; chewy and lightly sweet.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'West Market',
        description: 'A dense indoor market for kimchi, dried fish, rice cakes and cold-noodle lunches.'
      },
      {
        name: 'Yanbian University',
        description: 'Student streets with cheap barbecue, noodles, cafes and late-night snacks.'
      },
      {
        name: 'People’s Park',
        description: 'A central walking area with bakeries, Korean-Chinese restaurants and coffee shops.'
      }
    ],
    practicalTips: [
      'Cold noodles arrive with scissors; cut them into shorter lengths before mixing.',
      'The broth is usually beef-based and served with ice. Ask for no ice if you prefer it less cold.',
      'At barbecue restaurants, the grill is usually self-service; lettuce, garlic and dipping sauces are refilled on request.',
      'Many menus are bilingual in Chinese and Korean, but English is uncommon outside hotels.',
      'Weekend dinner queues start early; eat before 6pm or book a table.'
    ],
    faq: [
      {
        q: 'Is Yanji food the same as Korean food?',
        a: 'No. It is Korean-Chinese cooking shaped by the border region, with local ingredients and a stronger beef and mutton profile than Seoul-style food.'
      },
      {
        q: 'What makes Yanbian cold noodles different?',
        a: 'The noodles are springy and starch-based, the broth is chilled and beefy, and the bowl is finished with beef, egg, pear, cucumber and chili paste.'
      },
      {
        q: 'Can vegetarians eat well in Yanji?',
        a: 'It is possible but not easy. Many broths, kimchi and banchan contain meat, fish sauce or anchovy; ask specifically and choose vegetable dishes.'
      },
      {
        q: 'Do I need to speak Korean in Yanji?',
        a: 'No. Mandarin is the main language and signs are usually bilingual. English is limited, so a translation app helps.'
      }
    ],
    mapQuery: 'Yanji, Yanbian, Jilin, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'harbin',
    provinceSlug: 'heilongjiang',
    name: 'Harbin',
    nameZh: '哈尔滨',
    pinyin: 'Hā’ěrbīn',
    tagline: 'Sweet-sour pork, red sausage and a Russian hangover.',
    intro: [
      'Harbin is China’s ice city, and its food is built for the cold: fried pork in sweet-sour sauce, smoked sausage, sour cabbage and dense rye bread. The Russian and Jewish legacy is visible in bakeries and delis.',
      'Central Street is the postcard, but the best food is in the old neighborhoods around Daowai, where dumpling shops and stew restaurants have been feeding the city for generations.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Harbin food',
    heroCreditFile: '',
    plan: {
      title: 'Crisp, then sour.',
      body: 'Order guobaorou while it is hot, then a sour cabbage stew to cut the richness. Buy red sausage and bread in the morning for a train snack.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '2 days' },
      { label: 'Budget', value: '¥' },
      { label: 'Heat', value: '1/5' },
      { label: 'English menus', value: 'Limited' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Guobaorou',
        nameZh: '锅包肉',
        note: 'Crisp pork slices in a bright sweet-sour sauce.'
      },
      {
        name: 'Harbin red sausage',
        nameZh: '哈尔滨红肠',
        note: 'Smoked pork sausage with a Russian-influenced recipe.'
      },
      {
        name: 'Suancai pork stew',
        nameZh: '酸菜白肉',
        note: 'Fermented cabbage with sliced pork and glass noodles.'
      },
      {
        name: 'Russian bread',
        nameZh: '大列巴',
        note: 'Dense rye bread from old bakeries.'
      },
      {
        name: 'River fish',
        nameZh: '江鱼',
        note: 'Grilled or braised fish from the Songhua River.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Central Street',
        description: 'Historic pedestrian street with bakeries, sausage shops and ice cream.'
      },
      {
        name: 'Daowai',
        description: 'Old neighborhood with dumpling shops and long-running local restaurants.'
      },
      {
        name: 'Songbei',
        description: 'New district across the river, convenient for the Ice Festival.'
      }
    ],
    practicalTips: [
      'Guobaorou is best eaten immediately; the sauce softens the crust as it sits.',
      'Buy red sausage from a busy shop and check the packaging date.',
      'Winter temperatures can drop below −20°C; plan indoor food stops.',
      'English menus are limited; photos and translation apps help.'
    ],
    faq: [
      {
        q: 'Why is Harbin food Russian-influenced?',
        a: 'Russian and Jewish communities shaped the city in the early 20th century, leaving bakeries, sausage recipes and dairy habits.'
      },
      {
        q: 'Is guobaorou sweet?',
        a: 'It has a sweet-sour sauce, but the dominant note is the crisp fried pork.'
      },
      {
        q: 'What should I eat in winter?',
        a: 'Stews, dumplings and hotpot. Cold dishes are less appealing when it is far below freezing.'
      }
    ],
    mapQuery: 'Harbin, Heilongjiang, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'nanjing',
    provinceSlug: 'jiangsu',
    name: 'Nanjing',
    nameZh: '南京',
    pinyin: 'Nánjīng',
    tagline: 'Salted duck, duck blood soup and a former capital’s table.',
    intro: [
      'Nanjing is a duck city. Salted duck is sold everywhere, duck blood and vermicelli soup is a breakfast staple, and roast duck appears at family tables alongside river fish and tofu.',
      'The old city around Fuzimiao and Laomendong is dense with snack shops, but the best everyday food is in residential neighborhoods where duck shops open early and sell out by noon.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Nanjing food',
    heroCreditFile: '',
    plan: {
      title: 'Duck for breakfast.',
      body: 'Buy salted duck in the morning, then eat duck blood soup with vermicelli. Keep dinner for river fish and a vegetable.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '2 days' },
      { label: 'Budget', value: '¥¥' },
      { label: 'Heat', value: '1/5' },
      { label: 'English menus', value: 'Limited' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Nanjing salted duck',
        nameZh: '盐水鸭',
        note: 'Cold poached duck with a clean, salty-savory flavor.'
      },
      {
        name: 'Duck blood soup',
        nameZh: '鸭血粉丝汤',
        note: 'Duck blood, vermicelli and tofu in a light broth.'
      },
      {
        name: 'Soup dumplings',
        nameZh: '汤包',
        note: 'Thin-skinned pork dumplings filled with hot broth.'
      },
      {
        name: 'Eel noodles',
        nameZh: '鳝鱼面',
        note: 'Noodles with stir-fried eel and a savory sauce.'
      },
      {
        name: 'Osmanthus cake',
        nameZh: '桂花糕',
        note: 'A soft, sweet rice cake scented with osmanthus.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Fuzimiao',
        description: 'Confucius temple area with snack stalls and tourist-friendly restaurants.'
      },
      {
        name: 'Laomendong',
        description: 'Restored old streets with traditional snacks and tea houses.'
      },
      {
        name: 'Xinjiekou',
        description: 'Modern shopping district with chain restaurants and department stores.'
      }
    ],
    practicalTips: [
      'Salted duck is sold cold; buy it in the morning and eat it the same day.',
      'Duck blood soup is a breakfast food; many shops close by early afternoon.',
      'The city is hot and humid in summer; cold dishes and duck are popular.',
      'English menus are limited outside malls; use photos.'
    ],
    faq: [
      {
        q: 'What is Nanjing salted duck?',
        a: 'A cold poached duck, salted and gently spiced, usually chopped into pieces and served as a starter.'
      },
      {
        q: 'Is duck blood soup safe to try?',
        a: 'It is a standard local dish, not a novelty. The blood is cooked and the broth is light.'
      },
      {
        q: 'How does Nanjing food differ from Suzhou food?',
        a: 'Nanjing is saltier and more savory; Suzhou cooking is sweeter and more delicate.'
      }
    ],
    mapQuery: 'Nanjing, Jiangsu, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'suzhou',
    provinceSlug: 'jiangsu',
    name: 'Suzhou',
    nameZh: '苏州',
    pinyin: 'Sūzhōu',
    tagline: 'Sweet sauces, garden views and a bowl of noodles.',
    intro: [
      'Suzhou is a canal city of gardens, tea houses and sweet-savory cooking. The local style is more delicate than Nanjing’s, with freshwater fish, shrimp and vegetables cooked with restraint.',
      'Noodle shops are the everyday anchor: a bowl of clear broth noodles with a topping of braised pork, shrimp or eel. The old streets around Pingjiang Road are the most atmospheric place to eat.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Suzhou food',
    heroCreditFile: '',
    plan: {
      title: 'Noodles, then sweets.',
      body: 'Eat a bowl of Suzhou noodles for breakfast, then graze on sweets and tea in the afternoon. Save the squirrel fish for a sit-down dinner.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '2 days' },
      { label: 'Budget', value: '¥¥' },
      { label: 'Heat', value: '1/5' },
      { label: 'English menus', value: 'Limited' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Suzhou noodles',
        nameZh: '苏式面',
        note: 'Thin noodles in a clear broth with a braised or stir-fried topping.'
      },
      {
        name: 'Squirrel fish',
        nameZh: '松鼠鳜鱼',
        note: 'Sweet-sour fried mandarin fish, scored to open like a pine cone.'
      },
      {
        name: 'Soup dumplings',
        nameZh: '汤包',
        note: 'Large dumplings filled with pork and hot broth.'
      },
      {
        name: 'Freshwater crab',
        nameZh: '大闸蟹',
        note: 'Autumn crab steamed with vinegar and ginger.'
      },
      {
        name: 'Osmanthus sweets',
        nameZh: '桂花糖藕',
        note: 'Lotus root stuffed with rice and simmered in sweet osmanthus syrup.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Pingjiang Road',
        description: 'Canal-side old street with tea houses, noodle shops and snack stalls.'
      },
      {
        name: 'Guanqian Street',
        description: 'Central pedestrian street with old-brand restaurants and sweets.'
      },
      {
        name: 'Shantang',
        description: 'Another canal street, quieter in the morning and busy at night.'
      }
    ],
    practicalTips: [
      'Suzhou noodles are ordered by topping; pick one and add vinegar or chili oil yourself.',
      'The cooking is sweet; ask for 少糖 if you prefer less sugar.',
      'Crab season is late September to November; prices peak around the Mid-Autumn Festival.',
      'Pingjiang Road is best early in the morning before the tour groups.'
    ],
    faq: [
      {
        q: 'Why is Suzhou food sweet?',
        a: 'Sugar is used to round out soy and vinegar, a hallmark of Jiangnan cooking. It is not dessert-level sweet.'
      },
      {
        q: 'What is squirrel fish?',
        a: 'A mandarin fish scored, fried and covered in a sweet-sour sauce; the name refers to the shape, not the ingredient.'
      },
      {
        q: 'Is Suzhou good for a day trip from Shanghai?',
        a: 'Yes. High-speed trains take about 25 minutes, and the old city is compact.'
      }
    ],
    mapQuery: 'Suzhou, Jiangsu, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'yangzhou',
    provinceSlug: 'jiangsu',
    name: 'Yangzhou',
    nameZh: '扬州',
    pinyin: 'Yángzhōu',
    tagline: 'Morning tea, fried rice and the refined Huaiyang table.',
    intro: [
      'Yangzhou is one of the birthplaces of Huaiyang cuisine, the refined Jiangsu style built on freshwater ingredients and delicate knife work. The city’s morning tea is a ritual: soup dumplings, dried tofu shreds and a pot of green tea.',
      'The old town around Dongguan Street is walkable and dense with tea houses. Slender West Lake is the postcard, but the food is the better reason to stay a night.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Yangzhou food',
    heroCreditFile: '',
    plan: {
      title: 'Morning tea is the meal.',
      body: 'Book a morning tea set at a traditional tea house, then eat lightly for lunch. Order Yangzhou fried rice and lion’s head meatballs for dinner.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '1–2 days' },
      { label: 'Budget', value: '¥¥' },
      { label: 'Heat', value: '1/5' },
      { label: 'English menus', value: 'Limited' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Yangzhou fried rice',
        nameZh: '扬州炒饭',
        note: 'Egg fried rice with shrimp, ham and peas; a test of wok control.'
      },
      {
        name: 'Soup dumplings',
        nameZh: '汤包',
        note: 'Large, thin-skinned dumplings with pork and hot broth.'
      },
      {
        name: 'Lion’s head meatball',
        nameZh: '狮子头',
        note: 'A large, soft pork meatball braised with greens.'
      },
      {
        name: 'Dried tofu shreds',
        nameZh: '烫干丝',
        note: 'Fine tofu strips blanched and dressed with soy and sesame.'
      },
      {
        name: 'Wensi tofu',
        nameZh: '文思豆腐',
        note: 'Tofu cut into hairlike strands and served in a clear soup.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Dongguan Street',
        description: 'Old commercial street with tea houses, snack shops and preserved-food stores.'
      },
      {
        name: 'Slender West Lake',
        description: 'Scenic area with traditional restaurants and garden views.'
      },
      {
        name: 'Hanjiang',
        description: 'Residential district with local tea houses and cheap eats.'
      }
    ],
    practicalTips: [
      'Morning tea is served from around 7am; arrive early for a table.',
      'Soup dumplings are large; bite a hole and drink the broth first.',
      'Yangzhou fried rice is a benchmark dish, but everyday versions are simpler than banquet versions.',
      'English menus are rare; tea houses often have picture menus.'
    ],
    faq: [
      {
        q: 'What is Huaiyang cuisine?',
        a: 'A refined style from the Yangzhou–Huai’an area, known for freshwater ingredients, knife work and mild seasoning.'
      },
      {
        q: 'Is Yangzhou fried rice different from regular fried rice?',
        a: 'The classic version includes shrimp, ham, peas and egg, with each grain separate and lightly coated in oil.'
      },
      {
        q: 'Do I need to book morning tea?',
        a: 'At popular tea houses, yes, especially at weekends. Arriving before 8am usually works.'
      }
    ],
    mapQuery: 'Yangzhou, Jiangsu, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'hangzhou',
    provinceSlug: 'zhejiang',
    name: 'Hangzhou',
    nameZh: '杭州',
    pinyin: 'Hángzhōu',
    tagline: 'West Lake, Dongpo pork and a city built for tea.',
    intro: [
      'Hangzhou is a lake city with a refined, slightly sweet cooking style. Dongpo pork, West Lake fish and beggar’s chicken are the famous dishes, but the everyday table is built on bamboo shoots, freshwater shrimp and greens.',
      'The tea culture is as important as the food: Longjing tea is grown in the hills outside the city, and tea houses around West Lake serve it with small snacks.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Hangzhou food',
    heroCreditFile: '',
    plan: {
      title: 'Lake, then tea.',
      body: 'Eat a classic Hangzhou dinner near West Lake, then spend the next morning in the tea hills. Order one rich dish and two light ones.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '2–3 days' },
      { label: 'Budget', value: '¥¥' },
      { label: 'Heat', value: '1/5' },
      { label: 'English menus', value: 'Common near hotels' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Dongpo pork',
        nameZh: '东坡肉',
        note: 'Pork belly braised in soy, sugar and Shaoxing wine.'
      },
      {
        name: 'West Lake vinegar fish',
        nameZh: '西湖醋鱼',
        note: 'Poached grass carp with a sweet-sour vinegar sauce.'
      },
      {
        name: 'Beggar’s chicken',
        nameZh: '叫花鸡',
        note: 'Chicken wrapped in lotus leaves and clay, then baked.'
      },
      {
        name: 'Longjing shrimp',
        nameZh: '龙井虾仁',
        note: 'River shrimp stir-fried with Longjing tea leaves.'
      },
      {
        name: 'Bamboo shoots',
        nameZh: '笋',
        note: 'Fresh shoots braised with soy and cured pork.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'West Lake',
        description: 'Classic restaurants and tea houses with lake views; touristy but convenient.'
      },
      {
        name: 'Hefang Street',
        description: 'Snack street with sweets, noodles and souvenirs.'
      },
      {
        name: 'Longjing',
        description: 'Tea villages in the hills, with tea-house meals and walks.'
      }
    ],
    practicalTips: [
      'Book lakeside restaurants for dinner, but eat lunch in the hills for better value.',
      'Longjing tea is expensive; buy from a reputable shop or the tea museum.',
      'Hangzhou food is mildly sweet; ask for less sugar if you prefer.',
      'West Lake is crowded at weekends; go early for a quiet walk.'
    ],
    faq: [
      {
        q: 'Is Hangzhou food sweet?',
        a: 'It uses sugar and soy, but the sweetness is usually balanced by vinegar or salt.'
      },
      {
        q: 'What is Longjing shrimp?',
        a: 'A dish of river shrimp stir-fried with Longjing tea leaves, light and fragrant.'
      },
      {
        q: 'Where can I buy tea?',
        a: 'The Longjing tea villages and the China National Tea Museum are reliable; avoid unsolicited tours.'
      }
    ],
    mapQuery: 'Hangzhou, Zhejiang, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'hefei',
    provinceSlug: 'anhui',
    name: 'Hefei',
    nameZh: '合肥',
    pinyin: 'Héféi',
    tagline: 'Anhui’s mountain flavors in a low-key capital.',
    intro: [
      'Hefei is a fast-growing provincial capital with a low-key food scene. The local table draws on Hui cuisine: cured pork, bamboo shoots, mushrooms and fermented tofu, with a strong savory, smoky profile.',
      'The city is a practical base for trips to the Huizhou villages, where the cooking is more distinctive. In town, look for Anhui restaurants and street-side shaobing shops.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Hefei food',
    heroCreditFile: '',
    plan: {
      title: 'One funky dish.',
      body: 'Order stinky mandarin fish or hairy tofu, but not both. Balance with bamboo shoots and rice, then finish with a sesame shaobing.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '1 day' },
      { label: 'Budget', value: '¥' },
      { label: 'Heat', value: '2/5' },
      { label: 'English menus', value: 'Rare' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Stinky mandarin fish',
        nameZh: '臭鳜鱼',
        note: 'Fermented fish braised with pork and bamboo; pungent and savory.'
      },
      {
        name: 'Hairy tofu',
        nameZh: '毛豆腐',
        note: 'Fermented tofu with a white mold, pan-fried and served with chili.'
      },
      {
        name: 'Bamboo shoots',
        nameZh: '笋',
        note: 'Braised with cured pork or served in soup.'
      },
      {
        name: 'Shaobing',
        nameZh: '烧饼',
        note: 'Sesame flatbread, often stuffed with pork or pickles.'
      },
      {
        name: 'Li Hongzhang hotchpotch',
        nameZh: '李鸿章大杂烩',
        note: 'A mixed stew of meat, seafood and vegetables, named after a Qing official.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Huaihe Road',
        description: 'Central pedestrian street with snacks and old-brand restaurants.'
      },
      {
        name: 'Ningguo Road',
        description: 'Busy food street with crayfish, barbecue and noodles.'
      },
      {
        name: 'Sanhe',
        description: 'Ancient town outside the city, known for its own snack tradition.'
      }
    ],
    practicalTips: [
      'Fermented dishes are strong; order one and share it.',
      'Sanhe ancient town is a half-day trip and has better traditional snacks than the city center.',
      'English menus are rare; use a translation app.',
      'The city is hot in summer; evening food streets are busiest after 20:00.'
    ],
    faq: [
      {
        q: 'What does stinky mandarin fish taste like?',
        a: 'Pungent at first, then savory and slightly sour, with a firm texture.'
      },
      {
        q: 'Is Anhui food spicy?',
        a: 'Some dishes use chili, but the core flavors are salty, smoky and fermented.'
      },
      {
        q: 'Is Hefei worth a food trip?',
        a: 'It is a useful base, but the Huizhou villages have the more distinctive food.'
      }
    ],
    mapQuery: 'Hefei, Anhui, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'fuzhou',
    provinceSlug: 'fujian',
    name: 'Fuzhou',
    nameZh: '福州',
    pinyin: 'Fúzhōu',
    tagline: 'Fish balls, peanut soup and a stock-based kitchen.',
    intro: [
      'Fuzhou is the capital of Fujian and the home of Min cuisine’s classical style. The cooking is built on stock, seafood and fermented seasonings, with a gentle sweetness that comes from ingredients rather than sugar.',
      'The old lanes around Sanfang Qixiang are the postcard, but the best eating is in small shops: fish-ball soup, peanut soup, oyster omelettes and noodles in a thick prawn broth.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Fuzhou food',
    heroCreditFile: '',
    plan: {
      title: 'Soup, then snack.',
      body: 'Start with fish-ball soup or noodles, then add an oyster omelette and peanut soup. Keep the banquet dish for a sit-down dinner.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '1–2 days' },
      { label: 'Budget', value: '¥¥' },
      { label: 'Heat', value: '1/5' },
      { label: 'English menus', value: 'Limited' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Fish balls',
        nameZh: '鱼丸',
        note: 'Springy fish balls in a clear or seafood broth.'
      },
      {
        name: 'Peanut soup',
        nameZh: '花生汤',
        note: 'Sweet, milky peanut soup, often eaten for breakfast.'
      },
      {
        name: 'Lychee pork',
        nameZh: '荔枝肉',
        note: 'Sweet-sour pork pieces scored to look like lychees.'
      },
      {
        name: 'Oyster omelette',
        nameZh: '海蛎煎',
        note: 'Oysters, egg and sweet potato starch, pan-fried until crisp.'
      },
      {
        name: 'Buddha Jumps Over the Wall',
        nameZh: '佛跳墙',
        note: 'A banquet stew of abalone, sea cucumber, chicken and ham.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Sanfang Qixiang',
        description: 'Restored old lanes with tea houses and traditional snacks.'
      },
      {
        name: 'Taijiang',
        description: 'Riverside district with cheap seafood and noodle shops.'
      },
      {
        name: 'Cangshan',
        description: 'Residential area with local breakfast shops and markets.'
      }
    ],
    practicalTips: [
      'Peanut soup is sweet and filling; order a small bowl before a main meal.',
      'Fish balls are often sold frozen; ask for a hot bowl instead.',
      'The cooking is mild; chili is a condiment.',
      'English menus are limited outside hotels.'
    ],
    faq: [
      {
        q: 'What is Buddha Jumps Over the Wall?',
        a: 'A luxury banquet stew whose name suggests the aroma is so good that a monk would jump over a wall to eat it.'
      },
      {
        q: 'Is Fuzhou food sweet?',
        a: 'It has a gentle sweetness from seafood and stock, but it is not dessert-sweet.'
      },
      {
        q: 'What is the best breakfast?',
        a: 'Peanut soup with a fried dough stick, or a bowl of fish-ball soup.'
      }
    ],
    mapQuery: 'Fuzhou, Fujian, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'xiamen',
    provinceSlug: 'fujian',
    name: 'Xiamen',
    nameZh: '厦门',
    pinyin: 'Xiàmén',
    tagline: 'Satay noodles, seafood and a slower island pace.',
    intro: [
      'Xiamen is a port city with a relaxed island feel and a strong street-food culture. The local style mixes Hokkien cooking with Southeast Asian influences, especially in satay noodles.',
      'Zhongshan Road and Shapowei are the busiest food areas; Gulangyu is scenic but touristy. For better value, eat in the residential streets away from the ferry terminal.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Xiamen food',
    heroCreditFile: '',
    plan: {
      title: 'Street food first.',
      body: 'Eat satay noodles and oyster omelette at a street stall, then sit down for seafood at dinner. Avoid the most photographed stalls on Gulangyu.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '2–3 days' },
      { label: 'Budget', value: '¥¥' },
      { label: 'Heat', value: '2/5' },
      { label: 'English menus', value: 'Limited' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Satay noodles',
        nameZh: '沙茶面',
        note: 'Noodles in a thick peanut, shrimp and spice broth.'
      },
      {
        name: 'Oyster omelette',
        nameZh: '海蛎煎',
        note: 'Oysters, egg and sweet potato starch, pan-fried until crisp.'
      },
      {
        name: 'Fish balls',
        nameZh: '鱼丸',
        note: 'Springy fish balls in a clear broth.'
      },
      {
        name: 'Peanut soup',
        nameZh: '花生汤',
        note: 'Sweet, milky peanut soup, served warm or cold.'
      },
      {
        name: 'Steamed seafood',
        nameZh: '清蒸海鲜',
        note: 'Clams, crab and fish, steamed simply with ginger and scallion.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Zhongshan Road',
        description: 'Pedestrian street with snack shops and old-brand restaurants.'
      },
      {
        name: 'Shapowei',
        description: 'Harbor-side neighborhood with cafes and seafood stalls.'
      },
      {
        name: 'Gulangyu',
        description: 'Car-free island with historic villas and tourist-oriented snacks.'
      }
    ],
    practicalTips: [
      'Satay noodles are rich; ask for a small bowl if you are eating multiple dishes.',
      'Gulangyu food is convenient but overpriced; eat before or after the ferry.',
      'Seafood is priced by weight; confirm the price before ordering.',
      'The island is hot and humid in summer; plan indoor breaks.'
    ],
    faq: [
      {
        q: 'What are satay noodles?',
        a: 'A Xiamen noodle soup with a thick broth made from peanuts, shrimp and spices.'
      },
      {
        q: 'Is Xiamen food spicy?',
        a: 'Mild to medium; chili is added at the table.'
      },
      {
        q: 'Is Gulangyu worth eating on?',
        a: 'It is scenic but touristy. Eat a snack there, then have a proper meal on the main island.'
      }
    ],
    mapQuery: 'Xiamen, Fujian, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'quanzhou',
    provinceSlug: 'fujian',
    name: 'Quanzhou',
    nameZh: '泉州',
    pinyin: 'Quánzhōu',
    tagline: 'A Silk Road port with beef, seafood and temple crowds.',
    intro: [
      'Quanzhou was one of China’s great maritime trading ports, and its food reflects centuries of migration: Hokkien cooking, Hui Muslim beef, and Southeast Asian spices.',
      'The old city is compact and walkable, with temples, markets and snack streets. West Street is the busiest, but the side lanes have better beef and rice-noodle shops.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Quanzhou food',
    heroCreditFile: '',
    plan: {
      title: 'Beef and temples.',
      body: 'Eat a bowl of beef rice noodles, then walk the old city and snack on oyster omelettes and taro cakes. Keep dinner simple and seafood-focused.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '1–2 days' },
      { label: 'Budget', value: '¥' },
      { label: 'Heat', value: '1/5' },
      { label: 'English menus', value: 'Rare' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Beef rice noodles',
        nameZh: '牛肉米粉',
        note: 'Rice noodles in a beef broth with sliced beef and herbs.'
      },
      {
        name: 'Oyster omelette',
        nameZh: '海蛎煎',
        note: 'Oysters, egg and sweet potato starch, pan-fried until crisp.'
      },
      {
        name: 'Taro cake',
        nameZh: '芋泥',
        note: 'Sweet mashed taro, often served warm with peanuts.'
      },
      {
        name: 'Rice noodle soup',
        nameZh: '面线糊',
        note: 'A thick, savory soup with fine rice noodles and seafood.'
      },
      {
        name: 'Hui beef',
        nameZh: '回民牛肉',
        note: 'Halal beef dishes from the city’s Muslim community.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'West Street',
        description: 'The main snack street, busy with tourists and temple visitors.'
      },
      {
        name: 'Guandi Temple',
        description: 'Surrounding lanes with beef shops, tea houses and snack stalls.'
      },
      {
        name: 'Zhongshan Road',
        description: 'Older commercial street with local restaurants and bakeries.'
      }
    ],
    practicalTips: [
      'Quanzhou is compact; most food areas are walkable from the old city.',
      'Beef shops are often halal; look for signage.',
      'Taro sweets are filling; share one portion.',
      'English menus are rare; photos and pointing work.'
    ],
    faq: [
      {
        q: 'What is Quanzhou known for?',
        a: 'Its maritime history, temples and a mix of Hokkien and Hui Muslim food.'
      },
      {
        q: 'Is Quanzhou food spicy?',
        a: 'Generally not. The flavors are savory, seafood-based and gently sweet.'
      },
      {
        q: 'Can I visit from Xiamen?',
        a: 'Yes. High-speed trains take about 30 minutes, making it an easy day trip.'
      }
    ],
    mapQuery: 'Quanzhou, Fujian, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'nanchang',
    provinceSlug: 'jiangxi',
    name: 'Nanchang',
    nameZh: '南昌',
    pinyin: 'Nánchāng',
    tagline: 'Rice noodles, clay-jar soup and serious chili.',
    intro: [
      'Nanchang is the capital of Jiangxi and a city that eats spicy. Breakfast is a bowl of rice noodles with chili and pickles, lunch is a clay-jar soup, and dinner is stir-fries with fresh green chili.',
      'The food is cheap and unpretentious. The old streets around Zhongshan Road and the university districts have the densest concentration of noodle shops and late-night stalls.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Nanchang food',
    heroCreditFile: '',
    plan: {
      title: 'Noodles at 7, soup at noon.',
      body: 'Eat Nanchang rice noodles for breakfast, then a clay-jar soup with rice for lunch. Order one chili-heavy dish and one vegetable for dinner.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '1 day' },
      { label: 'Budget', value: '¥' },
      { label: 'Heat', value: '4/5' },
      { label: 'English menus', value: 'Rare' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Nanchang rice noodles',
        nameZh: '南昌拌粉',
        note: 'Rice noodles with chili, peanuts, pickles and soy.'
      },
      {
        name: 'Clay-jar soup',
        nameZh: '瓦罐汤',
        note: 'Slow-simmered soup in a ceramic jar, often with pork or egg.'
      },
      {
        name: 'Sanbei chicken',
        nameZh: '三杯鸡',
        note: 'Chicken braised with soy, rice wine and sesame oil.'
      },
      {
        name: 'Chili stir-fried pork',
        nameZh: '辣椒炒肉',
        note: 'Pork and fresh green chili, a home-style staple.'
      },
      {
        name: 'Fermented tofu',
        nameZh: '霉豆腐',
        note: 'Salty, pungent fermented bean curd.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Zhongshan Road',
        description: 'Central shopping street with snack shops and old restaurants.'
      },
      {
        name: 'Tengwang Pavilion',
        description: 'Riverside area with tourist restaurants and night views.'
      },
      {
        name: 'Honggutan',
        description: 'New district with malls and modern restaurants.'
      }
    ],
    practicalTips: [
      'Ask for 不辣 or 微辣 if you are not used to chili; the default is hot.',
      'Rice noodles are a breakfast food; many shops close by noon.',
      'Clay-jar soup is mild and a good balance to spicy dishes.',
      'English menus are rare; use a translation app.'
    ],
    faq: [
      {
        q: 'Is Nanchang food very spicy?',
        a: 'Yes. Jiangxi uses fresh chili aggressively; ask for mild if needed.'
      },
      {
        q: 'What is a clay-jar soup?',
        a: 'A small soup simmered in a ceramic jar, often with pork, egg or mushrooms.'
      },
      {
        q: 'What should I eat for breakfast?',
        a: 'Nanchang rice noodles with a clay-jar soup on the side.'
      }
    ],
    mapQuery: 'Nanchang, Jiangxi, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'jinan',
    provinceSlug: 'shandong',
    name: 'Jinan',
    nameZh: '济南',
    pinyin: 'Jǐnán',
    tagline: 'Scallions, springs and the home of Lu cuisine.',
    intro: [
      'Jinan is the inland capital of Shandong and one of the homes of Lu cuisine. The cooking is savory and generous, built on scallions, stock, wheat and freshwater fish.',
      'The city is famous for its springs, and the old streets around Daming Lake are good for walking and eating. Look for dumplings, braised fish and scallion-heavy dishes.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Jinan food',
    heroCreditFile: '',
    plan: {
      title: 'Scallion and stock.',
      body: 'Order a scallion dish, a braised fish and a plate of dumplings. Keep lunch simple with a bowl of noodles or a shaobing.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '1–2 days' },
      { label: 'Budget', value: '¥¥' },
      { label: 'Heat', value: '1/5' },
      { label: 'English menus', value: 'Limited' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Sweet-sour carp',
        nameZh: '糖醋鲤鱼',
        note: 'Fried carp in a glossy sweet-sour sauce.'
      },
      {
        name: 'Scallion braised sea cucumber',
        nameZh: '葱烧海参',
        note: 'Sea cucumber braised with scallion and soy.'
      },
      {
        name: 'Jinan dumplings',
        nameZh: '济南水饺',
        note: 'Pork and cabbage dumplings, boiled and served with vinegar.'
      },
      {
        name: 'Youxuan',
        nameZh: '油旋',
        note: 'A spiral, crisp scallion pastry, best eaten hot.'
      },
      {
        name: 'Braised pork',
        nameZh: '把子肉',
        note: 'Soy-braised pork belly served over rice.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Furong Street',
        description: 'Snack street with sweets, skewers and tourist-friendly stalls.'
      },
      {
        name: 'Daming Lake',
        description: 'Scenic area with traditional restaurants and teahouses.'
      },
      {
        name: 'Kuanhouli',
        description: 'Old lane with cafes and small restaurants.'
      }
    ],
    practicalTips: [
      'Lu cuisine can be salty; ask for less soy if you prefer.',
      'Youxuan is a breakfast snack; buy it fresh from a bakery.',
      'Dumplings are sold by the plate; one plate per person is filling.',
      'English menus are limited outside hotels.'
    ],
    faq: [
      {
        q: 'What is Lu cuisine known for?',
        a: 'Scallion, stock, braising and wheat foods, with a savory, generous style.'
      },
      {
        q: 'Is Jinan food spicy?',
        a: 'Not usually. Chili is a condiment.'
      },
      {
        q: 'What is youxuan?',
        a: 'A spiral scallion pastry, crisp outside and soft inside.'
      }
    ],
    mapQuery: 'Jinan, Shandong, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'qingdao',
    provinceSlug: 'shandong',
    name: 'Qingdao',
    nameZh: '青岛',
    pinyin: 'Qīngdǎo',
    tagline: 'Clams, dumplings and beer by the bag.',
    intro: [
      'Qingdao is a coastal city with a German brewing legacy and a relaxed seafood culture. Clams, squid and shellfish are cooked simply, and beer is treated as part of the meal.',
      'The old town around the pier has the most atmosphere, while the beer street and Taidong night market are better for a long evening. Avoid the most touristy seafood stalls near the beach.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Qingdao food',
    heroCreditFile: '',
    plan: {
      title: 'Beer with clams.',
      body: 'Order clams, grilled squid and a plate of dumplings, then drink local lager. Buy beer in a bag from a street shop if you want the local experience.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '2 days' },
      { label: 'Budget', value: '¥¥' },
      { label: 'Heat', value: '1/5' },
      { label: 'English menus', value: 'Limited' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Clams',
        nameZh: '蛤蜊',
        note: 'Stir-fried with scallion and chili, or steamed plain.'
      },
      {
        name: 'Qingdao beer',
        nameZh: '青岛啤酒',
        note: 'Lager brewed since the German concession era.'
      },
      {
        name: 'Grilled squid',
        nameZh: '烤鱿鱼',
        note: 'Whole squid grilled on skewers and brushed with sauce.'
      },
      {
        name: 'Fish dumplings',
        nameZh: '鲅鱼饺子',
        note: 'Dumplings filled with minced mackerel and chives.'
      },
      {
        name: 'Sea cucumber',
        nameZh: '海参',
        note: 'Braised with scallion and soy, a Shandong banquet dish.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Old Town',
        description: 'German-era streets near the pier, with seafood restaurants and bakeries.'
      },
      {
        name: 'Taidong',
        description: 'Night market with skewers, seafood and cheap beer.'
      },
      {
        name: 'Beer Street',
        description: 'A cluster of beer halls and seafood restaurants, busy in summer.'
      }
    ],
    practicalTips: [
      'Confirm seafood prices by weight before ordering.',
      'Beer sold in plastic bags is normal at casual shops; drink it fresh.',
      'Summer weekends are crowded; book restaurants or eat early.',
      'The city is hilly; wear comfortable shoes.'
    ],
    faq: [
      {
        q: 'What is Qingdao beer like?',
        a: 'A light, crisp lager, best drunk fresh and cold with seafood.'
      },
      {
        q: 'Is Qingdao food spicy?',
        a: 'Not usually. Chili is used in some stir-fries but is not the base flavor.'
      },
      {
        q: 'What should I order at a seafood restaurant?',
        a: 'Clams, grilled squid and a steamed fish, plus fish dumplings. Ask for the price by weight first.'
      }
    ],
    mapQuery: 'Qingdao, Shandong, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'zhengzhou',
    provinceSlug: 'henan',
    name: 'Zhengzhou',
    nameZh: '郑州',
    pinyin: 'Zhèngzhōu',
    tagline: 'A railway hub with a bowl of lamb noodles.',
    intro: [
      'Zhengzhou is a railway city and the capital of Henan, with a food scene built on wheat, lamb and breakfast soup. It is not as picturesque as Luoyang or Kaifeng, but it is the most convenient base in the province.',
      'Huimian — wide hand-pulled noodles in a milky lamb broth — is the dish to order. Breakfast belongs to hulatang, a peppery, starchy soup that wakes you up faster than coffee.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Zhengzhou food',
    heroCreditFile: '',
    plan: {
      title: 'Soup twice a day.',
      body: 'Eat hulatang for breakfast and huimian for lunch or dinner. Add a cold dish of shredded tofu or cucumber to balance the richness.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '1 day' },
      { label: 'Budget', value: '¥' },
      { label: 'Heat', value: '2/5' },
      { label: 'English menus', value: 'Rare' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Huimian',
        nameZh: '烩面',
        note: 'Wide hand-pulled noodles in a milky lamb broth with cilantro.'
      },
      {
        name: 'Hulatang',
        nameZh: '胡辣汤',
        note: 'A thick, peppery breakfast soup with beef, gluten and starch.'
      },
      {
        name: 'Soup dumplings',
        nameZh: '灌汤包',
        note: 'Steamed buns filled with pork and hot broth.'
      },
      {
        name: 'Braised noodles',
        nameZh: '焖面',
        note: 'Noodles steamed with pork and beans until the broth is absorbed.'
      },
      {
        name: 'Date cake',
        nameZh: '枣糕',
        note: 'A soft, sweet cake made with red dates.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Erqi Square',
        description: 'Central commercial area with noodle shops and old restaurants.'
      },
      {
        name: 'Dehua Street',
        description: 'Busy pedestrian street with snacks and cheap eats.'
      },
      {
        name: 'Zhengdong',
        description: 'New district with malls and modern restaurants.'
      }
    ],
    practicalTips: [
      'Huimian portions are large; a small bowl is often enough.',
      'Hulatang is peppery, not chili-hot; stir before eating.',
      'Zhengzhou is a good base for day trips to Luoyang and Kaifeng.',
      'English menus are rare; use a translation app.'
    ],
    faq: [
      {
        q: 'What is huimian?',
        a: 'Wide hand-pulled noodles in a milky lamb broth, usually served with cilantro and chili oil.'
      },
      {
        q: 'Is hulatang spicy?',
        a: 'It is peppery and warming rather than chili-hot, and thickened with starch.'
      },
      {
        q: 'Is Zhengzhou worth staying in?',
        a: 'It is a practical base with good transport, but Luoyang and Kaifeng have more distinctive food.'
      }
    ],
    mapQuery: 'Zhengzhou, Henan, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'luoyang',
    provinceSlug: 'henan',
    name: 'Luoyang',
    nameZh: '洛阳',
    pinyin: 'Luòyáng',
    tagline: 'A water banquet in an ancient capital.',
    intro: [
      'Luoyang is an ancient capital with a food tradition built for banquets and cold winters. The famous water banquet is a sequence of soup dishes, while the streets serve simpler bowls of beef soup and sour noodles.',
      'The old town around the Lijing Gate is the best place to graze, and the Longmen Grottoes are a short trip outside the city.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Luoyang food',
    heroCreditFile: '',
    plan: {
      title: 'Book the banquet.',
      body: 'Book a water banquet for dinner and eat light during the day: a bowl of beef soup or sour noodles. The banquet is filling, so skip a big lunch.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '1–2 days' },
      { label: 'Budget', value: '¥' },
      { label: 'Heat', value: '2/5' },
      { label: 'English menus', value: 'Rare' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Luoyang water banquet',
        nameZh: '洛阳水席',
        note: 'A sequence of soup-based dishes, traditionally 24 courses.'
      },
      {
        name: 'Peony vegetable dish',
        nameZh: '牡丹燕菜',
        note: 'A radish dish shaped like a peony, a water banquet centerpiece.'
      },
      {
        name: 'Beef soup',
        nameZh: '牛肉汤',
        note: 'A clear beef broth served with bread or noodles, often for breakfast.'
      },
      {
        name: 'Sour noodles',
        nameZh: '浆面条',
        note: 'Noodles in a fermented, slightly sour broth.'
      },
      {
        name: 'Bujian fan',
        nameZh: '不翻汤',
        note: 'A peppery soup with mung-bean pancakes and vermicelli.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Old Town',
        description: 'Lijing Gate area with snack streets and traditional restaurants.'
      },
      {
        name: 'Xigong',
        description: 'Commercial district with cheap noodle shops and markets.'
      },
      {
        name: 'Longmen',
        description: 'Grottoes area with tourist restaurants and landscape views.'
      }
    ],
    practicalTips: [
      'A water banquet is a full meal; book ahead and go hungry.',
      'Sour noodles are fermented and tangy; try a small bowl first.',
      'Beef soup is a breakfast food; many shops open at 6am.',
      'English menus are rare; photos help.'
    ],
    faq: [
      {
        q: 'What is a water banquet?',
        a: 'A Luoyang banquet of many soup-based dishes served in sequence, traditionally 24 courses.'
      },
      {
        q: 'Is the food spicy?',
        a: 'Mild to medium; pepper and vinegar are more prominent than chili.'
      },
      {
        q: 'Can I visit Longmen Grottoes and eat in town?',
        a: 'Yes. The grottoes are a short taxi or bus ride from the old town.'
      }
    ],
    mapQuery: 'Luoyang, Henan, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'kaifeng',
    provinceSlug: 'henan',
    name: 'Kaifeng',
    nameZh: '开封',
    pinyin: 'Kāifēng',
    tagline: 'Night markets and soup dumplings in a Song dynasty capital.',
    intro: [
      'Kaifeng was the capital of the Northern Song dynasty, and its food culture leans on that history. The night market is the main event: soup dumplings, grilled skewers, almond tea and sweets.',
      'The city is compact and walkable, with the old city walls and the Qingming Riverside Landscape Garden nearby. Come hungry in the evening.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Kaifeng food',
    heroCreditFile: '',
    plan: {
      title: 'Save room for the night market.',
      body: 'Eat a light lunch, then graze the night market from 18:00. Start with soup dumplings and finish with almond tea and a sweet.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '1 day' },
      { label: 'Budget', value: '¥' },
      { label: 'Heat', value: '2/5' },
      { label: 'English menus', value: 'Rare' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Soup dumplings',
        nameZh: '开封灌汤包',
        note: 'Thin-skinned buns filled with pork and hot broth.'
      },
      {
        name: 'Carp with noodles',
        nameZh: '鲤鱼焙面',
        note: 'Sweet-sour carp topped with crisp, fine noodles.'
      },
      {
        name: 'Bucket chicken',
        nameZh: '桶子鸡',
        note: 'Salt-braised chicken, chopped and served cold.'
      },
      {
        name: 'Almond tea',
        nameZh: '杏仁茶',
        note: 'A sweet, thick almond drink, served hot at night markets.'
      },
      {
        name: 'Mutton flatbread',
        nameZh: '羊肉炕馍',
        note: 'A crisp flatbread filled with spiced mutton.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Gulou night market',
        description: 'The main night market, with dozens of stalls and long queues.'
      },
      {
        name: 'Qingming Riverside',
        description: 'Song-dynasty-themed park with snack stalls and performances.'
      },
      {
        name: 'Shudian',
        description: 'Old commercial street with traditional restaurants.'
      }
    ],
    practicalTips: [
      'The night market is busiest from 19:00 to 21:00; go early to avoid queues.',
      'Soup dumplings are hot; bite a hole first.',
      'Bring cash for small stalls, though mobile payment is common.',
      'Kaifeng is an easy day trip from Zhengzhou by high-speed train.'
    ],
    faq: [
      {
        q: 'What is Kaifeng known for?',
        a: 'Its Song dynasty history and a lively night market with soup dumplings and snacks.'
      },
      {
        q: 'Is the night market safe for tourists?',
        a: 'Yes, it is a normal public market. Watch your belongings in crowds.'
      },
      {
        q: 'What should I eat first?',
        a: 'Soup dumplings, then carp with noodles, and finish with almond tea.'
      }
    ],
    mapQuery: 'Kaifeng, Henan, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'wuhan',
    provinceSlug: 'hubei',
    name: 'Wuhan',
    nameZh: '武汉',
    pinyin: 'Wǔhàn',
    tagline: 'Hot dry noodles and a river city’s breakfast rush.',
    intro: [
      'Wuhan is a sprawling river city built around the Yangtze, and its food is fast, salty and cheap. Hot dry noodles are the breakfast icon: sesame paste, chili oil and pickles, mixed in seconds.',
      'The city is divided into three towns, so plan meals by neighborhood. Hubu Alley is the tourist version; local breakfast streets are better value.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Wuhan food',
    heroCreditFile: '',
    plan: {
      title: 'Breakfast standing.',
      body: 'Eat hot dry noodles before 9am and mix them immediately. Add a mianwo and a bowl of rice wine, then keep lunch light.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '1–2 days' },
      { label: 'Budget', value: '¥' },
      { label: 'Heat', value: '3/5' },
      { label: 'English menus', value: 'Rare' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Hot dry noodles',
        nameZh: '热干面',
        note: 'Wheat noodles with sesame paste, soy and chili oil, no broth.'
      },
      {
        name: 'Doupi',
        nameZh: '豆皮',
        note: 'Sticky rice, egg and pork wrapped in a bean-skin pancake.'
      },
      {
        name: 'Lotus root soup',
        nameZh: '莲藕排骨汤',
        note: 'Pork ribs simmered with lotus root until the broth turns pink.'
      },
      {
        name: 'Crayfish',
        nameZh: '小龙虾',
        note: 'Spicy boiled crayfish, eaten by hand at summer night markets.'
      },
      {
        name: 'Mianwo',
        nameZh: '面窝',
        note: 'A crisp, ring-shaped rice-and-soybean fritter.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Jianghan Road',
        description: 'Central pedestrian street with snack shops and old restaurants.'
      },
      {
        name: 'Hubu Alley',
        description: 'Famous breakfast street, convenient but touristy and crowded.'
      },
      {
        name: 'Wuchang',
        description: 'University district with cheap noodles and late-night food.'
      }
    ],
    practicalTips: [
      'Hot dry noodles dry out quickly; mix and eat immediately.',
      'Breakfast streets are busiest from 7:00 to 9:00.',
      'Crayfish season is late spring to early autumn; prices vary by weight.',
      'The city is large; use the metro and plan meals by district.'
    ],
    faq: [
      {
        q: 'What are hot dry noodles?',
        a: 'Wheat noodles tossed with sesame paste, soy and chili oil, served without broth.'
      },
      {
        q: 'Is Wuhan food spicy?',
        a: 'Mild to medium. Sesame and salt dominate; chili is added at the table.'
      },
      {
        q: 'Where should I eat breakfast?',
        a: 'A local breakfast street near your hotel is better than a tourist alley. Look for a queue of office workers.'
      }
    ],
    mapQuery: 'Wuhan, Hubei, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'changsha',
    provinceSlug: 'hunan',
    name: 'Changsha',
    nameZh: '长沙',
    pinyin: 'Chángshā',
    tagline: 'Stinky tofu, chili and a night market that runs late.',
    intro: [
      'Changsha is a night-market city with a sweet tooth and a high chili tolerance. Stinky tofu is the icon, but rice noodles, sugar-oil rice cakes and stir-fries are just as important.',
      'Pozi Street and Taiping Street are the busiest food streets; they are touristy but convenient. For better value, eat in the neighborhoods around universities and office districts.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Changsha food',
    heroCreditFile: '',
    plan: {
      title: 'Graze after dark.',
      body: 'Eat rice noodles for breakfast, then graze the night market after 20:00. Order one stinky tofu, one skewer and one sweet; portions are small.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '2 days' },
      { label: 'Budget', value: '¥' },
      { label: 'Heat', value: '4/5' },
      { label: 'English menus', value: 'Limited' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Stinky tofu',
        nameZh: '臭豆腐',
        note: 'Crisp fermented tofu with chili sauce and pickles.'
      },
      {
        name: 'Changsha rice noodles',
        nameZh: '米粉',
        note: 'Rice noodles in a pork or beef broth with chili.'
      },
      {
        name: 'Chairman Mao’s pork',
        nameZh: '毛氏红烧肉',
        note: 'Caramelized pork belly, less sweet than the Shanghai version.'
      },
      {
        name: 'Steamed fish head with chili',
        nameZh: '剁椒鱼头',
        note: 'A whole fish head covered in chopped chili and steamed.'
      },
      {
        name: 'Sugar-oil rice cake',
        nameZh: '糖油粑粑',
        note: 'Chewy rice cakes fried and coated in caramel syrup.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Pozi Street',
        description: 'The main snack street, busy late into the night.'
      },
      {
        name: 'Wuyi Square',
        description: 'Central shopping district with restaurants and dessert shops.'
      },
      {
        name: 'Taiping Street',
        description: 'Older street with tea houses, snacks and small bars.'
      }
    ],
    practicalTips: [
      'Ask for 微辣 if you need mild; Hunan mild still has chili.',
      'Stinky tofu is best eaten immediately, while the crust is crisp.',
      'Night markets peak after 20:00 and run past midnight.',
      'English menus are limited; photos and pointing work.'
    ],
    faq: [
      {
        q: 'Is Hunan food hotter than Sichuan food?',
        a: 'It is often hotter in raw chili terms, but it lacks Sichuan’s numbing pepper.'
      },
      {
        q: 'What does stinky tofu taste like?',
        a: 'Crisp outside, soft inside, with a fermented smell and a savory chili sauce.'
      },
      {
        q: 'What is a good first meal?',
        a: 'A bowl of rice noodles with a side of stinky tofu; save the fish head for a sit-down dinner.'
      }
    ],
    mapQuery: 'Changsha, Hunan, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'nanning',
    provinceSlug: 'guangxi',
    name: 'Nanning',
    nameZh: '南宁',
    pinyin: 'Nánníng',
    tagline: 'Sour, spicy and green: Guangxi’s tropical capital.',
    intro: [
      'Nanning is a green, tropical city with a food scene built on rice noodles, sour flavors and fruit. It is the capital of Guangxi and the best place to try the province’s diversity without traveling far.',
      'The old streets around Zhongshan Road are the busiest for snacks; the Sanjie Liangxiang area is more polished. Look for lemon duck, sour fruit and bowls of laoyou noodles.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Nanning food',
    heroCreditFile: '',
    plan: {
      title: 'Sour with breakfast.',
      body: 'Eat a bowl of laoyou noodles for breakfast, then snack on sour fruit in the afternoon. Order lemon duck for dinner with rice.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '1–2 days' },
      { label: 'Budget', value: '¥' },
      { label: 'Heat', value: '3/5' },
      { label: 'English menus', value: 'Rare' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Laoyou noodles',
        nameZh: '老友粉',
        note: 'Rice noodles in a sour, spicy broth with pork and pickles.'
      },
      {
        name: 'Lemon duck',
        nameZh: '柠檬鸭',
        note: 'Duck braised with pickled lemon and chili.'
      },
      {
        name: 'Sour fruit',
        nameZh: '酸嘢',
        note: 'Fresh fruit and vegetables pickled with chili and salt.'
      },
      {
        name: 'Rice rolls',
        nameZh: '卷筒粉',
        note: 'Steamed rice sheets rolled around pork and vegetables.'
      },
      {
        name: 'Dumpling rolls',
        nameZh: '粉饺',
        note: 'Translucent rice dumplings filled with pork and bamboo.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Zhongshan Road',
        description: 'Busy snack street with noodles, skewers and sour fruit.'
      },
      {
        name: 'Sanjie Liangxiang',
        description: 'Restored old streets with restaurants and shops.'
      },
      {
        name: 'Qingxiu',
        description: 'Modern district with malls and a wider range of restaurants.'
      }
    ],
    practicalTips: [
      'Laoyou noodles are sour and spicy; ask for less chili if needed.',
      'Sour fruit is sold by weight; pick a small mix to try.',
      'The city is hot and humid; hydrate and eat indoors at midday.',
      'English menus are rare; use a translation app.'
    ],
    faq: [
      {
        q: 'What are laoyou noodles?',
        a: 'A Nanning rice-noodle soup with a sour, spicy broth, pork and pickles.'
      },
      {
        q: 'Is Guangxi food spicy?',
        a: 'Moderately. Sour and fermented flavors are more important than pure heat.'
      },
      {
        q: 'Should I try luosifen in Nanning?',
        a: 'Yes, but the best version is in Liuzhou. Nanning has many decent shops too.'
      }
    ],
    mapQuery: 'Nanning, Guangxi, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'guilin',
    provinceSlug: 'guangxi',
    name: 'Guilin',
    nameZh: '桂林',
    pinyin: 'Guìlín',
    tagline: 'Rice noodles, river fish and karst views.',
    intro: [
      'Guilin is a small city with a big landscape and a simple food culture. Rice noodles are the daily staple, served dry-tossed with braised beef, peanuts and pickles, with a small bowl of broth on the side.',
      'The old streets around Zhengyang Road are convenient, but the best noodle shops are in residential lanes. Yangshuo, an hour away, adds river fish and a more touristy scene.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Guilin food',
    heroCreditFile: '',
    plan: {
      title: 'Noodles, then river fish.',
      body: 'Eat Guilin rice noodles for breakfast or lunch, then order beer fish in Yangshuo for dinner. Keep the rest of the day for landscape walks.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '2–3 days' },
      { label: 'Budget', value: '¥' },
      { label: 'Heat', value: '2/5' },
      { label: 'English menus', value: 'Common in Yangshuo' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Guilin rice noodles',
        nameZh: '桂林米粉',
        note: 'Rice noodles with braised beef, peanuts and pickles, served dry-tossed.'
      },
      {
        name: 'Beer fish',
        nameZh: '啤酒鱼',
        note: 'River fish braised with beer, tomato and chili, a Yangshuo specialty.'
      },
      {
        name: 'Stuffed river snails',
        nameZh: '酿田螺',
        note: 'Snail shells stuffed with minced pork and herbs.'
      },
      {
        name: 'Taro pork',
        nameZh: '荔浦芋扣肉',
        note: 'Pork belly and taro sliced and steamed together.'
      },
      {
        name: 'Oil tea',
        nameZh: '油茶',
        note: 'A savory tea with fried rice, peanuts and scallion.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Zhengyang Road',
        description: 'Central pedestrian street with noodle shops and snacks.'
      },
      {
        name: 'East–West Alley',
        description: 'Old lane with cafes and small restaurants.'
      },
      {
        name: 'Yangshuo',
        description: 'Riverside town with beer fish, cafes and tourist menus.'
      }
    ],
    practicalTips: [
      'Guilin rice noodles are usually dry-tossed; add the small bowl of broth after mixing.',
      'Yangshuo is touristy; eat one street back from the main road for better value.',
      'Beer fish is priced by weight; confirm before ordering.',
      'The landscape is the main attraction; plan meals around daylight.'
    ],
    faq: [
      {
        q: 'How are Guilin rice noodles served?',
        a: 'Dry-tossed with braised meat, peanuts and pickles, with a small bowl of broth on the side.'
      },
      {
        q: 'Is Guilin food spicy?',
        a: 'Mild; chili is added at the table.'
      },
      {
        q: 'Should I stay in Guilin or Yangshuo?',
        a: 'Guilin for transport and local food; Yangshuo for scenery and a tourist-friendly food scene.'
      }
    ],
    mapQuery: 'Guilin, Guangxi, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'haikou',
    provinceSlug: 'hainan',
    name: 'Haikou',
    nameZh: '海口',
    pinyin: 'Hǎikǒu',
    tagline: 'Chicken rice, coconut and the island’s breakfast.',
    intro: [
      'Haikou is the capital of Hainan and the island’s most authentic food city. The old qilou streets are full of breakfast shops, and the evening seafood markets are where locals eat.',
      'The food is lighter than the mainland: poached chicken, coconut hotpot, rice noodles and tropical fruit. Sanya is more resort-oriented; Haikou is where the everyday table lives.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Haikou food',
    heroCreditFile: '',
    plan: {
      title: 'Chicken at noon, coconut at night.',
      body: 'Eat Hainan chicken rice for lunch, then a coconut chicken hotpot for dinner. Start the day with a bowl of Hainan noodles.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '2 days' },
      { label: 'Budget', value: '¥¥' },
      { label: 'Heat', value: '1/5' },
      { label: 'English menus', value: 'Limited' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Hainan chicken rice',
        nameZh: '海南鸡饭',
        note: 'Poached chicken with rice cooked in chicken fat and dipping sauces.'
      },
      {
        name: 'Coconut chicken hotpot',
        nameZh: '椰子鸡',
        note: 'Chicken poached in coconut water, served with a dipping sauce.'
      },
      {
        name: 'Hainan noodles',
        nameZh: '海南粉',
        note: 'Thin rice noodles with pork, peanuts and a thick savory sauce.'
      },
      {
        name: 'Qingbuliang',
        nameZh: '清补凉',
        note: 'A cold dessert soup with coconut milk, beans and jelly.'
      },
      {
        name: 'Steamed seafood',
        nameZh: '清蒸海鲜',
        note: 'Fish, shrimp and shellfish, steamed simply.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Qilou Old Street',
        description: 'Colonial arcade streets with breakfast shops and local snacks.'
      },
      {
        name: 'Bo’ai Road',
        description: 'Busy food street with noodles, barbecue and seafood.'
      },
      {
        name: 'Haidian Island',
        description: 'Residential area with cheap seafood and local restaurants.'
      }
    ],
    practicalTips: [
      'Chicken rice is a lunch dish; many shops sell out by mid-afternoon.',
      'Coconut chicken hotpot is mild; the dipping sauce provides the salt and heat.',
      'Seafood markets charge by weight; confirm the price and cooking fee.',
      'The island is hot year-round; eat indoors at midday.'
    ],
    faq: [
      {
        q: 'Is Hainan chicken rice the same as Singapore’s?',
        a: 'It is the origin dish, but Singapore and Malaysia developed their own versions and dips.'
      },
      {
        q: 'What is qingbuliang?',
        a: 'A cold coconut-milk dessert with beans, jelly and fruit, popular in summer.'
      },
      {
        q: 'Is Haikou better than Sanya for food?',
        a: 'Yes for local food and value. Sanya is better for resorts and beaches.'
      }
    ],
    mapQuery: 'Haikou, Hainan, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'guiyang',
    provinceSlug: 'guizhou',
    name: 'Guiyang',
    nameZh: '贵阳',
    pinyin: 'Guìyáng',
    tagline: 'Sour soup, chili and a city of snackers.',
    intro: [
      'Guiyang is a cool, hilly city with a food culture built on sourness and chili. Sour soup fish is the signature, but breakfast noodles, tofu balls and street snacks are just as important.',
      'The old streets around Erqi Road are busy all day, while the night markets around Shaanxi Road and Huaguoyuan are better for a late meal.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Guiyang food',
    heroCreditFile: '',
    plan: {
      title: 'Sour at dinner.',
      body: 'Eat a bowl of beef rice noodles for breakfast, snack on tofu balls in the afternoon, and order sour soup fish for dinner.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '1–2 days' },
      { label: 'Budget', value: '¥' },
      { label: 'Heat', value: '3/5' },
      { label: 'English menus', value: 'Rare' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Sour fish soup',
        nameZh: '酸汤鱼',
        note: 'Fish in a fermented tomato or rice-water broth, tangy and gently hot.'
      },
      {
        name: 'Guiyang beef noodles',
        nameZh: '贵阳牛肉粉',
        note: 'Rice noodles in a beef broth with pickles and chili.'
      },
      {
        name: 'Tofu balls',
        nameZh: '豆腐圆子',
        note: 'Fried tofu balls with a crisp shell and soft center.'
      },
      {
        name: 'Silk dolls',
        nameZh: '丝娃娃',
        note: 'Thin rice wrappers filled with vegetables and a sour dipping sauce.'
      },
      {
        name: 'Changwang noodles',
        nameZh: '肠旺面',
        note: 'Noodles with pork intestine, blood and chili oil.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Erqi Road',
        description: 'Central commercial area with snack shops and old restaurants.'
      },
      {
        name: 'Qingyan',
        description: 'Ancient town outside the city with traditional snacks.'
      },
      {
        name: 'Huaguoyuan',
        description: 'Modern district with malls and late-night restaurants.'
      }
    ],
    practicalTips: [
      'Sour soup is tangy, not just spicy; try it before adding chili.',
      'Silk dolls are assembled at the table; ask for a demonstration.',
      'The city is cool in summer, making it a good escape from the heat.',
      'English menus are rare; use a translation app.'
    ],
    faq: [
      {
        q: 'What is Guizhou sour soup?',
        a: 'A fermented broth, often made with tomatoes or rice water, that tastes tangy and savory.'
      },
      {
        q: 'Is Guiyang food very spicy?',
        a: 'It can be, but sourness balances the heat. Ask for mild if needed.'
      },
      {
        q: 'What is silk dolls?',
        a: 'A snack of thin rice wrappers filled with shredded vegetables and dipped in sour sauce.'
      }
    ],
    mapQuery: 'Guiyang, Guizhou, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'kunming',
    provinceSlug: 'yunnan',
    name: 'Kunming',
    nameZh: '昆明',
    pinyin: 'Kūnmíng',
    tagline: 'Mushrooms, rice noodles and a spring-like table.',
    intro: [
      'Kunming is the capital of Yunnan and a year-round food city. Crossing-the-bridge noodles are the ritual dish, but the real draw is the market: wild mushrooms, herbs, flowers and cured ham.',
      'The old streets around Nanping and the markets near Cuihu are good for grazing. In summer, mushroom season turns the city’s restaurants into a forage-driven menu.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Kunming food',
    heroCreditFile: '',
    plan: {
      title: 'Build the noodle bowl.',
      body: 'Order crossing-the-bridge noodles and add the ingredients in order. In mushroom season, order a mushroom hotpot or stir-fry at a reputable restaurant.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '2 days' },
      { label: 'Budget', value: '¥¥' },
      { label: 'Heat', value: '2/5' },
      { label: 'English menus', value: 'Limited' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Crossing-the-bridge noodles',
        nameZh: '过桥米线',
        note: 'A hot broth with raw meat, vegetables and rice noodles added at the table.'
      },
      {
        name: 'Wild mushrooms',
        nameZh: '野生菌',
        note: 'Seasonal mushrooms stir-fried or cooked in a hotpot.'
      },
      {
        name: 'Steam-pot chicken',
        nameZh: '汽锅鸡',
        note: 'Chicken steamed in a clay pot without added water.'
      },
      {
        name: 'Rubing cheese',
        nameZh: '乳饼',
        note: 'Pan-fried water-buffalo cheese, served with honey or salt.'
      },
      {
        name: 'Flower cakes',
        nameZh: '鲜花饼',
        note: 'Pastries filled with rose jam, a Yunnan souvenir.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Nanping',
        description: 'Central pedestrian street with noodle shops and snacks.'
      },
      {
        name: 'Cuihu',
        description: 'Lake area with teahouses and traditional restaurants.'
      },
      {
        name: 'Guandu',
        description: 'Old town with local snacks and a famous temple.'
      }
    ],
    practicalTips: [
      'Crossing-the-bridge noodles arrive with raw ingredients; add meat first, then vegetables, then noodles.',
      'Only eat wild mushrooms at reputable restaurants; never forage on your own.',
      'Flower cakes are best fresh; check the date on boxed versions.',
      'The altitude is moderate but can affect sleep; take the first day slowly.'
    ],
    faq: [
      {
        q: 'Are wild mushrooms safe?',
        a: 'Only at restaurants that know how to prepare them. Do not forage or cook unknown mushrooms.'
      },
      {
        q: 'What is crossing-the-bridge noodles?',
        a: 'A bowl of hot broth served with raw meat, vegetables and rice noodles that you add yourself.'
      },
      {
        q: 'Is Kunming food spicy?',
        a: 'Mild to medium; chili is common but not the defining flavor.'
      }
    ],
    mapQuery: 'Kunming, Yunnan, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'dali',
    provinceSlug: 'yunnan',
    name: 'Dali',
    nameZh: '大理',
    pinyin: 'Dàlǐ',
    tagline: 'Bai cooking by a lake, with cheese and flowers.',
    intro: [
      'Dali is a lakeside town in western Yunnan, and its food is Bai cooking: freshwater fish, cured pork, wild herbs, cheese and flower dishes. It is milder and more varied than the food of Kunming.',
      'The old town is touristy but convenient; Xizhou and the villages around Erhai Lake have better traditional food. Look for rubing cheese, Xizhou baba and sour fish.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Dali food',
    heroCreditFile: '',
    plan: {
      title: 'Eat outside the old town.',
      body: 'Take a day trip to Xizhou for baba and Bai home cooking, then return to Dali for lake fish. The old town is best for breakfast and coffee.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '3 days' },
      { label: 'Budget', value: '¥¥' },
      { label: 'Heat', value: '2/5' },
      { label: 'English menus', value: 'Common in the old town' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Xizhou baba',
        nameZh: '喜洲粑粑',
        note: 'A layered wheat flatbread, sweet or savory, baked in a clay oven.'
      },
      {
        name: 'Rubing cheese',
        nameZh: '乳饼',
        note: 'Firm Bai cheese, pan-fried and served with honey or salt.'
      },
      {
        name: 'Sour fish',
        nameZh: '酸辣鱼',
        note: 'Lake fish braised with tomato, chili and herbs.'
      },
      {
        name: 'Bai cured pork',
        nameZh: '白族腊肉',
        note: 'Smoked pork stir-fried with vegetables or mushrooms.'
      },
      {
        name: 'Flower dishes',
        nameZh: '鲜花菜',
        note: 'Edible flowers stir-fried or used in soups.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Dali Old Town',
        description: 'Tourist-friendly restaurants, cafes and breakfast shops.'
      },
      {
        name: 'Xizhou',
        description: 'Bai village with traditional houses, baba bakeries and home cooking.'
      },
      {
        name: 'Shuanglang',
        description: 'Lakeside town with seafood restaurants and guesthouses.'
      }
    ],
    practicalTips: [
      'Xizhou baba is best hot from the oven; buy a sweet and a savory one to compare.',
      'Rubing is mild and firm; it works better pan-fried than raw.',
      'The old town has many tourist menus; walk one street back for better value.',
      'The lake is windy; outdoor meals can be cold in winter.'
    ],
    faq: [
      {
        q: 'What is Bai food?',
        a: 'The cooking of the Bai people around Dali: freshwater fish, cured pork, herbs, cheese and wheat flatbreads.'
      },
      {
        q: 'What is rubing?',
        a: 'A firm cheese made from water-buffalo milk, usually pan-fried and served with honey or salt.'
      },
      {
        q: 'Is Dali food spicy?',
        a: 'Mild to medium; chili is used in fish dishes but is not overwhelming.'
      }
    ],
    mapQuery: 'Dali, Yunnan, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'lhasa',
    provinceSlug: 'tibet',
    name: 'Lhasa',
    nameZh: '拉萨',
    pinyin: 'Lāsà',
    tagline: 'Momos, butter tea and the Barkhor circuit.',
    intro: [
      'Lhasa is a high-altitude city with a food culture built for warmth: barley, yak, butter and tea. The Barkhor circuit around the Jokhang is the best place to start, with momo shops and tea houses.',
      'The food is simple, but the setting is extraordinary. Eat lightly on arrival, drink plenty of tea, and give yourself a day to adjust.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Lhasa food',
    heroCreditFile: '',
    plan: {
      title: 'Tea, then momos.',
      body: 'Drink sweet tea or butter tea first, then order momos and thukpa. Eat lightly on your first day at altitude.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '3 days' },
      { label: 'Budget', value: '¥¥' },
      { label: 'Heat', value: '1/5' },
      { label: 'English menus', value: 'Limited' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Momos',
        nameZh: '藏饺',
        note: 'Steamed dumplings filled with yak or lamb, served with chili sauce.'
      },
      {
        name: 'Thukpa',
        nameZh: '藏面',
        note: 'A noodle soup with meat and vegetables, common at breakfast.'
      },
      {
        name: 'Butter tea',
        nameZh: '酥油茶',
        note: 'Tea churned with yak butter and salt.'
      },
      {
        name: 'Sweet tea',
        nameZh: '甜茶',
        note: 'Milky black tea with sugar, served in tea houses.'
      },
      {
        name: 'Yak meat',
        nameZh: '牦牛肉',
        note: 'Lean, strong-tasting meat, often dried or stewed.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Barkhor',
        description: 'The old circuit around the Jokhang, with tea houses and momo shops.'
      },
      {
        name: 'Chengguan',
        description: 'Central district with Tibetan and Chinese restaurants.'
      },
      {
        name: 'Tianhai',
        description: 'Newer area with hotels and a wider range of cuisines.'
      }
    ],
    practicalTips: [
      'Acclimatise first: eat lightly and avoid alcohol on the first day.',
      'Butter tea is salty and rich; try a small cup before ordering a pot.',
      'Sweet tea houses are a good place to rest and meet locals.',
      'English menus are limited; photos and pointing work.'
    ],
    faq: [
      {
        q: 'What is butter tea?',
        a: 'Tea churned with yak butter and salt, served hot. It is rich and salty, not sweet.'
      },
      {
        q: 'Is there vegetarian food?',
        a: 'Limited in traditional restaurants, but Lhasa has vegetarian and Buddhist options.'
      },
      {
        q: 'Do I need to worry about altitude?',
        a: 'Yes. Take the first day slowly, drink water and avoid heavy meals.'
      }
    ],
    mapQuery: 'Lhasa, Tibet, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'lanzhou',
    provinceSlug: 'gansu',
    name: 'Lanzhou',
    nameZh: '兰州',
    pinyin: 'Lánzhōu',
    tagline: 'One bowl of beef noodles, done properly.',
    intro: [
      'Lanzhou is a Yellow River city and the home of China’s most famous beef noodle soup. The bowl is a study in clarity: clear broth, white radish, red chili oil, green herbs and hand-pulled noodles.',
      'The city is also a gateway to the Hexi Corridor, with Hui Muslim food, lamb and wheat. Breakfast is the best meal: noodle shops open early and move fast.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Lanzhou food',
    heroCreditFile: '',
    plan: {
      title: 'Noodles before 9am.',
      body: 'Eat Lanzhou beef noodles for breakfast, with extra beef and a side of pickles. Save hand-grabbed lamb for dinner.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '1–2 days' },
      { label: 'Budget', value: '¥' },
      { label: 'Heat', value: '2/5' },
      { label: 'English menus', value: 'Rare' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Lanzhou beef noodles',
        nameZh: '兰州牛肉面',
        note: 'Hand-pulled noodles in a clear beef broth with radish and chili oil.'
      },
      {
        name: 'Hand-grabbed lamb',
        nameZh: '手抓羊肉',
        note: 'Boiled lamb on the bone, eaten with salt.'
      },
      {
        name: 'Niangpi',
        nameZh: '酿皮',
        note: 'Cold wheat-starch noodles with chili oil and vinegar.'
      },
      {
        name: 'Sweet fermented oats',
        nameZh: '甜醅子',
        note: 'A sweet, mildly fermented oat drink, served cold.'
      },
      {
        name: 'Lamb skewers',
        nameZh: '羊肉串',
        note: 'Cumin-dusted skewers grilled over charcoal.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Zhangye Road',
        description: 'Central commercial street with noodle shops and snacks.'
      },
      {
        name: 'Zhengning Road',
        description: 'Busy food street with barbecue and local restaurants.'
      },
      {
        name: 'Yellow River',
        description: 'Riverside area with tea houses and views.'
      }
    ],
    practicalTips: [
      'Beef noodle shops are busiest at breakfast; go before 9am.',
      'Ask for 毛细 (thin) or 二细 (medium) noodles if you have a preference.',
      'Chili oil is added at the table; start with a little.',
      'English menus are rare; point at what the next customer is eating.'
    ],
    faq: [
      {
        q: 'What makes Lanzhou beef noodles special?',
        a: 'A clear beef broth, hand-pulled noodles, white radish, chili oil and fresh herbs.'
      },
      {
        q: 'Is Lanzhou food halal?',
        a: 'Many restaurants are Hui-owned and halal; look for signage.'
      },
      {
        q: 'What is sweet fermented oats?',
        a: 'A cold, mildly alcoholic oat drink with a sweet, tangy flavor.'
      }
    ],
    mapQuery: 'Lanzhou, Gansu, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'xining',
    provinceSlug: 'qinghai',
    name: 'Xining',
    nameZh: '西宁',
    pinyin: 'Xīníng',
    tagline: 'A plateau city of yoghurt, lamb and noodles.',
    intro: [
      'Xining is the capital of Qinghai, a high-altitude city at the edge of the Tibetan Plateau. The food is a mix of Hui Muslim, Tibetan and Han cooking: lamb, yak, noodles and dairy.',
      'The Muslim quarter around Mojia Street is the best place to eat, with cheap noodles, skewers and yoghurt. The altitude is over 2,200 metres, so take the first day slowly.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Xining food',
    heroCreditFile: '',
    plan: {
      title: 'Yoghurt, then lamb.',
      body: 'Start with yak yoghurt and a bowl of noodles, then order lamb skewers for dinner. Drink water and avoid alcohol on the first day.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '2 days' },
      { label: 'Budget', value: '¥' },
      { label: 'Heat', value: '2/5' },
      { label: 'English menus', value: 'Rare' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Yak yoghurt',
        nameZh: '牦牛酸奶',
        note: 'Thick, tangy yoghurt, served with sugar or honey.'
      },
      {
        name: 'Hand-pulled noodles',
        nameZh: '拉面',
        note: 'Fresh noodles in a beef or lamb broth.'
      },
      {
        name: 'Lamb skewers',
        nameZh: '羊肉串',
        note: 'Cumin-dusted skewers grilled over charcoal.'
      },
      {
        name: 'Niangpi',
        nameZh: '酿皮',
        note: 'Cold wheat-starch noodles with chili oil and vinegar.'
      },
      {
        name: 'Barley tea',
        nameZh: '青稞茶',
        note: 'Roasted highland barley tea, served hot.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Mojia Street',
        description: 'The Muslim quarter, with noodles, skewers and yoghurt shops.'
      },
      {
        name: 'Shuijing Lane',
        description: 'Busy snack street with local sweets and breads.'
      },
      {
        name: 'Xinning Square',
        description: 'Central area with restaurants and markets.'
      }
    ],
    practicalTips: [
      'Altitude can affect appetite; eat lightly on arrival.',
      'Yak yoghurt is tart; add sugar or honey to taste.',
      'The Muslim quarter is busiest in the evening.',
      'English menus are rare; photos help.'
    ],
    faq: [
      {
        q: 'Is Xining food halal?',
        a: 'Much of it is, especially in the Muslim quarter around Mojia Street.'
      },
      {
        q: 'Is yak yoghurt very sour?',
        a: 'It is tangy and thick; sugar or honey is usually served on the side.'
      },
      {
        q: 'Do I need to worry about altitude?',
        a: 'Yes. Xining is over 2,200 metres; take the first day slowly and drink water.'
      }
    ],
    mapQuery: 'Xining, Qinghai, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'yinchuan',
    provinceSlug: 'ningxia',
    name: 'Yinchuan',
    nameZh: '银川',
    pinyin: 'Yínchuān',
    tagline: 'Hui lamb, goji berries and desert light.',
    intro: [
      'Yinchuan is a dry, sunny city on the Yellow River, with a strong Hui Muslim food culture. Lamb is the centerpiece, cooked simply and served with salt, tea and bread.',
      'The night market around Huaiyuan is the best place to graze, while the old Western Xia tombs and the Helan Mountains are the day trips.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Yinchuan food',
    heroCreditFile: '',
    plan: {
      title: 'Lamb and tea.',
      body: 'Order hand-grabbed lamb and a bowl of lamb soup, then finish with tea and goji berries. Save the night market for skewers.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '1–2 days' },
      { label: 'Budget', value: '¥' },
      { label: 'Heat', value: '2/5' },
      { label: 'English menus', value: 'Rare' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Hand-grabbed lamb',
        nameZh: '手抓羊肉',
        note: 'Boiled lamb on the bone, eaten with salt.'
      },
      {
        name: 'Lamb soup',
        nameZh: '羊肉汤',
        note: 'A clear lamb broth with radish and cilantro.'
      },
      {
        name: 'Goji berries',
        nameZh: '枸杞',
        note: 'Sweet red berries used in tea and rice dishes.'
      },
      {
        name: 'Niangpi',
        nameZh: '酿皮',
        note: 'Cold wheat-starch noodles with chili oil and vinegar.'
      },
      {
        name: 'Hui sanzi',
        nameZh: '馓子',
        note: 'Crisp, twisted fried noodles, served with tea.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Nanmen Square',
        description: 'Central area with lamb restaurants and markets.'
      },
      {
        name: 'Huaiyuan',
        description: 'Night market with skewers, snacks and local produce.'
      },
      {
        name: 'Xixia',
        description: 'Western Xia tombs area, with tourist restaurants nearby.'
      }
    ],
    practicalTips: [
      'Lamb is the specialty; ask for a half portion if you are solo.',
      'Goji berries are sold dried; buy from a busy shop.',
      'The desert climate is dry; drink water.',
      'English menus are rare; use a translation app.'
    ],
    faq: [
      {
        q: 'Is Yinchuan food halal?',
        a: 'Much of it is Hui Muslim cooking; look for halal signs.'
      },
      {
        q: 'What is hand-grabbed lamb?',
        a: 'Boiled lamb on the bone, eaten with salt and the hands.'
      },
      {
        q: 'What are goji berries used for?',
        a: 'They are used in tea, porridge and rice dishes, and sold dried as a souvenir.'
      }
    ],
    mapQuery: 'Yinchuan, Ningxia, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'urumqi',
    provinceSlug: 'xinjiang',
    name: 'Urumqi',
    nameZh: '乌鲁木齐',
    pinyin: 'Wūlǔmùqí',
    tagline: 'Skewers, naan and the Silk Road in one city.',
    intro: [
      'Urumqi is the capital of Xinjiang and the most convenient place to eat Uyghur food. The city is modern and spread out, but the Grand Bazaar and the old Muslim quarter are dense with skewers, naan and pilaf.',
      'The food is smoky and direct: cumin, charcoal, lamb and wheat. Portions are large, and the fruit — melon, grapes, figs — is part of the meal.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Urumqi food',
    heroCreditFile: '',
    plan: {
      title: 'Skewers at lunch, chicken at night.',
      body: 'Eat lamb skewers and naan for lunch, then order big plate chicken with noodles for dinner. Finish with melon.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '2 days' },
      { label: 'Budget', value: '¥¥' },
      { label: 'Heat', value: '2/5' },
      { label: 'English menus', value: 'Limited' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Lamb skewers',
        nameZh: '羊肉串',
        note: 'Cumin and chili-dusted lamb grilled over charcoal.'
      },
      {
        name: 'Big plate chicken',
        nameZh: '大盘鸡',
        note: 'Chicken stewed with potato and pepper, served with wide noodles.'
      },
      {
        name: 'Pilaf',
        nameZh: '抓饭',
        note: 'Rice cooked with lamb, carrots and raisins.'
      },
      {
        name: 'Naan',
        nameZh: '馕',
        note: 'Round sesame bread baked in a clay oven.'
      },
      {
        name: 'Laghman',
        nameZh: '拉条子',
        note: 'Hand-pulled noodles stir-fried with lamb and vegetables.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Grand Bazaar',
        description: 'Tourist market with skewers, naan and dried fruit.'
      },
      {
        name: 'Erdaoqiao',
        description: 'Uyghur neighborhood with restaurants and bakeries.'
      },
      {
        name: 'Tianshan',
        description: 'Modern district with malls and a wider range of cuisines.'
      }
    ],
    practicalTips: [
      'Most Uyghur restaurants are halal; ask before ordering.',
      'Skewers are sold by the stick; order a few at a time.',
      'Naan is the utensil and the side dish; use it to dip in chicken sauce.',
      'English menus are limited; photos help.'
    ],
    faq: [
      {
        q: 'Is Urumqi food spicy?',
        a: 'Mild to medium; cumin and chili are used, but not at Sichuan levels.'
      },
      {
        q: 'What is big plate chicken?',
        a: 'Chicken stewed with potato, pepper and spices, served with wide noodles.'
      },
      {
        q: 'Is the food halal?',
        a: 'Most Uyghur restaurants are halal; look for signage.'
      }
    ],
    mapQuery: 'Urumqi, Xinjiang, China',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'hong-kong',
    provinceSlug: 'hong-kong',
    name: 'Hong Kong',
    nameZh: '香港',
    pinyin: 'Xiānggǎng',
    tagline: 'Dim sum, roast goose and milk tea at any hour.',
    intro: [
      'Hong Kong is a city of eating: dim sum in the morning, roast meat at lunch, noodles at midnight. The base is Cantonese, but cha chaan teng culture and a global restaurant scene make it distinct.',
      'The best food is spread across neighborhoods: Sheung Wan for old shops, Mong Kok for street snacks, Sham Shui Po for cheap eats and Kowloon City for Thai and Chiu Chow.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Hong Kong food',
    heroCreditFile: '',
    plan: {
      title: 'Dim sum, then roast.',
      body: 'Book dim sum for late morning, then roast goose for dinner. In between, eat a pineapple bun and milk tea at a cha chaan teng.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '3–4 days' },
      { label: 'Budget', value: '¥¥¥' },
      { label: 'Heat', value: '1/5' },
      { label: 'English menus', value: 'Common' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Dim sum',
        nameZh: '点心',
        note: 'Har gow, siu mai, rice rolls and buns, eaten with tea.'
      },
      {
        name: 'Roast goose',
        nameZh: '烧鹅',
        note: 'Crisp-skinned goose with plum sauce.'
      },
      {
        name: 'Pineapple bun',
        nameZh: '菠萝包',
        note: 'A sweet bun with a crackly top, best warm with butter.'
      },
      {
        name: 'Milk tea',
        nameZh: '奶茶',
        note: 'Strong black tea with evaporated milk.'
      },
      {
        name: 'Wonton noodles',
        nameZh: '云吞面',
        note: 'Thin egg noodles in a clear shrimp-and-pork broth.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Sheung Wan',
        description: 'Old shops, dried seafood, dim sum and cha chaan teng.'
      },
      {
        name: 'Mong Kok',
        description: 'Street snacks, markets and late-night food.'
      },
      {
        name: 'Sham Shui Po',
        description: 'Cheap eats, noodles and classic working-class cafes.'
      }
    ],
    practicalTips: [
      'Dim sum is busiest at weekend lunch; book or arrive before 11am.',
      'In a cha chaan teng, order milk tea with a bun and expect to share a table.',
      'Tipping is not mandatory; leave small change in casual places.',
      'Octopus cards work on transport and in many shops.'
    ],
    faq: [
      {
        q: 'Is Hong Kong food the same as Cantonese food?',
        a: 'The base is Cantonese, but Hong Kong adds cha chaan teng culture, British influences and a global restaurant scene.'
      },
      {
        q: 'What is a cha chaan teng?',
        a: 'A Hong Kong-style cafe serving milk tea, sandwiches, noodles and rice dishes.'
      },
      {
        q: 'Do I need to tip?',
        a: 'Tipping is not mandatory; leaving small change is common in casual places.'
      }
    ],
    mapQuery: 'Hong Kong',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'macau',
    provinceSlug: 'macau',
    name: 'Macau',
    nameZh: '澳门',
    pinyin: 'Àomén',
    tagline: 'Egg tarts, pork chop buns and a Portuguese-Chinese table.',
    intro: [
      'Macau is small enough to eat across in a day, but its food history is deep. Portuguese, Cantonese, African and Southeast Asian influences meet in dishes like African chicken and minchi.',
      'The Senado Square area is the postcard, while Taipa village has the best concentration of restaurants and bakeries. Come for a day trip from Hong Kong or stay overnight for dinner.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Macau food',
    heroCreditFile: '',
    plan: {
      title: 'Bake, then braise.',
      body: 'Buy an egg tart in the morning, eat a pork chop bun at lunch, then sit down for African chicken or bacalhau at dinner.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '1–2 days' },
      { label: 'Budget', value: '¥¥' },
      { label: 'Heat', value: '1/5' },
      { label: 'English menus', value: 'Common' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Egg tart',
        nameZh: '葡式蛋挞',
        note: 'Flaky pastry with a caramelized custard top.'
      },
      {
        name: 'Pork chop bun',
        nameZh: '猪扒包',
        note: 'A crisp bun with a fried pork chop.'
      },
      {
        name: 'African chicken',
        nameZh: '非洲鸡',
        note: 'Chicken baked in a coconut, chili and peanut sauce.'
      },
      {
        name: 'Minchi',
        nameZh: '免治',
        note: 'Minced pork and potato fried with soy and Worcestershire sauce.'
      },
      {
        name: 'Bacalhau',
        nameZh: '马介休',
        note: 'Salt cod baked with potato and onion.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Senado Square',
        description: 'Historic center with bakeries, snack shops and tourist crowds.'
      },
      {
        name: 'Taipa',
        description: 'Village atmosphere with restaurants, bakeries and small bars.'
      },
      {
        name: 'Coloane',
        description: 'Quiet island area with seafood restaurants and beaches.'
      }
    ],
    practicalTips: [
      'Egg tarts are best warm; buy from a bakery with a steady turnover.',
      'Pork chop buns are a snack, not a full meal.',
      'Macanese portions are rich; share two dishes between three people.',
      'The city is walkable, but taxis are cheap for crossing to Taipa.'
    ],
    faq: [
      {
        q: 'What is Macanese food?',
        a: 'A fusion of Portuguese, Cantonese and Southeast Asian cooking developed in Macau.'
      },
      {
        q: 'Where do egg tarts come from?',
        a: 'The Portuguese custard tart was adapted in Macau and became a local specialty.'
      },
      {
        q: 'Is Macau expensive?',
        a: 'Casino restaurants are expensive, but bakeries and local cafes are affordable.'
      }
    ],
    mapQuery: 'Macau',
    lastVerified: null,
    dataStatus: 'editorial'
  },
  {
    slug: 'taipei',
    provinceSlug: 'taiwan',
    name: 'Taipei',
    nameZh: '台北',
    pinyin: 'Táiběi',
    tagline: 'Night markets, beef noodles and a city of small shops.',
    intro: [
      'Taipei is a compact city with a food scene that runs from breakfast shops to midnight night markets. Beef noodles, braised pork rice and oyster omelettes are the everyday classics.',
      'The night markets are the main attraction: Raohe for pepper buns, Ningxia for chicken rice and Shilin for sheer scale. Yongkang Street is better for sit-down meals and dessert.'
    ],
    heroImage: '',
    heroAlt: 'Illustrated guide to Taipei food',
    heroCreditFile: '',
    plan: {
      title: 'Night market crawl.',
      body: 'Eat small portions at several stalls rather than one full meal. Start with oyster omelette, then beef noodles, and finish with shaved ice.'
    },
    quickFacts: [
      { label: 'Suggested stay', value: '3 days' },
      { label: 'Budget', value: '¥¥' },
      { label: 'Heat', value: '1/5' },
      { label: 'English menus', value: 'Common' }
    ],
    topDishSlugs: [],
    mustEat: [
      {
        name: 'Beef noodles',
        nameZh: '牛肉面',
        note: 'Braised beef and chewy noodles in a dark, spiced broth.'
      },
      {
        name: 'Braised pork rice',
        nameZh: '卤肉饭',
        note: 'Minced pork in a soy-sauce gravy over rice.'
      },
      {
        name: 'Oyster omelette',
        nameZh: '蚵仔煎',
        note: 'Oysters, egg and sweet potato starch, pan-fried with a sweet sauce.'
      },
      {
        name: 'Stinky tofu',
        nameZh: '臭豆腐',
        note: 'Fermented tofu, deep-fried and served with pickled cabbage.'
      },
      {
        name: 'Bubble tea',
        nameZh: '珍珠奶茶',
        note: 'Milk tea with chewy tapioca pearls.'
      }
    ],
    restaurantSlugs: [],
    neighborhoods: [
      {
        name: 'Ximending',
        description: 'Youth district with street food, cinemas and late-night snacks.'
      },
      {
        name: 'Yongkang',
        description: 'Leafy streets with beef noodles, dessert shops and cafes.'
      },
      {
        name: 'Raohe',
        description: 'Night market known for pepper buns and pork ribs.'
      }
    ],
    practicalTips: [
      'Night markets are busiest after 19:00; go early or late.',
      'Bring cash for small stalls; some accept mobile payment.',
      'Beef noodle shops often sell out of the best cuts by evening.',
      'Taipei is walkable and has an excellent metro; plan by district.'
    ],
    faq: [
      {
        q: 'Is Taiwanese food spicy?',
        a: 'Mostly mild; chili and black pepper are condiments.'
      },
      {
        q: 'Which night market should I visit?',
        a: 'Raohe for pepper buns and a manageable size, Ningxia for chicken rice, Shilin for scale.'
      },
      {
        q: 'Is beef noodle soup Taiwanese?',
        a: 'It was developed by mainlanders who came to Taiwan after 1949 and is now treated as a national dish.'
      }
    ],
    mapQuery: 'Taipei, Taiwan',
    lastVerified: null,
    dataStatus: 'editorial'
  }
];

export const cities: City[] = cityData.map((city) => {
  const hero = cityHero(city.slug);
  const topDishSlugs =
    city.topDishSlugs.length > 0 ? city.topDishSlugs : (cityTopDishSlugs[city.slug] ?? []);
  return {
    ...city,
    ...(city.heroImage || !hero ? {} : hero),
    topDishSlugs
  };
});

export function citiesForProvince(provinceSlug: string): City[] {
  return cities.filter((city) => city.provinceSlug === provinceSlug);
}

export function getCity(slug: string): City | undefined {
  return cities.find((city) => city.slug === slug);
}
