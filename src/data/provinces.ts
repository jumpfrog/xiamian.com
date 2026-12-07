import type { Province } from './types';
import { provinceHero } from './regional-images';

const provinceData: Province[] = [
  {
    slug: 'beijing',
    name: 'Beijing',
    nameZh: '北京',
    pinyin: 'Běijīng',
    region: 'North China',
    tagline: 'Imperial duck, alley breakfasts, and a capital that eats early.',
    intro: [
      'Beijing’s most famous dish is Peking duck, carved at the table and wrapped with cucumber, scallion and sweet bean sauce. But the city eats much earlier than that: jianbing from a griddle, baozi from a steamer, and bowls of zhajiangmian before the offices open.',
      'The wider repertoire reflects a capital that imported cooks: court banquet dishes, Hui Muslim beef and lamb, Shandong-style wheat, and a winter tradition of mutton hotpot. Look for old neighborhood restaurants rather than landmark addresses.'
    ],
    cuisineTags: ['Roast', 'Wheat', 'Mutton', 'Breakfast'],
    signatureDishSlugs: ['peking-duck'],
    dishHighlights: [
      {
        name: 'Peking duck',
        nameZh: '北京烤鸭',
        note: 'Crisp lacquered skin, thin pancakes, scallion and sweet bean sauce. Order a whole duck for two or more.'
      },
      {
        name: 'Zhajiangmian',
        nameZh: '炸酱面',
        note: 'Chewy wheat noodles with a salty fermented-bean sauce, cucumber and radish.'
      },
      {
        name: 'Jianbing',
        nameZh: '煎饼',
        note: 'A mung-bean and wheat crepe folded around an egg, crisp cracker and scallion.'
      },
      {
        name: 'Baodu',
        nameZh: '爆肚',
        note: 'Quick-boiled tripe dipped in sesame sauce; a classic hutong snack.'
      },
      {
        name: 'Douzhi',
        nameZh: '豆汁',
        note: 'Sour fermented mung-bean drink. Order it with a fried ring to understand the ritual.'
      }
    ],
    citySlugs: ['beijing'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Beijing food',
    heroCreditFile: '',
    bestSeason: 'September–November',
    atTable: {
      title: 'Duck, then noodles.',
      body: 'Book the duck for dinner and keep lunch simple: jianbing, baozi or a bowl of zhajiangmian. Winter is mutton hotpot weather; summer belongs to cold noodles and beer.'
    },
    faq: [
      {
        q: 'Do I need to book Peking duck in advance?',
        a: 'At popular restaurants, yes, especially at weekends. Ask whether the duck must be ordered when you book, not when you sit down.'
      },
      {
        q: 'Where can I find a traditional Beijing breakfast?',
        a: 'Old neighborhoods and market streets are better than hotel buffets. Look for jianbing carts, baozi steamers and small shops serving douzhi.'
      },
      {
        q: 'Is Beijing food spicy?',
        a: 'Mostly not. Heat comes from mustard, garlic and pepper oil rather than chili; the dominant flavors are savory, wheaty and roasted.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'tianjin',
    name: 'Tianjin',
    nameZh: '天津',
    pinyin: 'Tiānjīn',
    region: 'North China',
    tagline: 'A port city that turned breakfast into a civic ritual.',
    intro: [
      'Tianjin’s food is shaped by the Grand Canal and the port: wheat snacks, river fish, and a breakfast culture that locals defend fiercely. The jianbing here is folded around a crisp youtiao or baocui, not a hash brown.',
      'Beyond breakfast, look for goubuli-style baozi, sweet fried mahua, and guobacai — chewy rice sheets in a savory gravy. The old concessions also left a bakery and coffee habit that sits oddly beside the steamed buns.'
    ],
    cuisineTags: ['Breakfast', 'Wheat', 'Seafood', 'Street food'],
    signatureDishSlugs: ['jianbing'],
    dishHighlights: [
      {
        name: 'Jianbing guozi',
        nameZh: '煎饼果子',
        note: 'Mung-bean crepe, egg, scallion and a crisp fried dough stick, folded while hot.'
      },
      {
        name: 'Goubuli baozi',
        nameZh: '狗不理包子',
        note: 'Pork buns with a tight pleated top; a century-old brand with a polarizing reputation.'
      },
      {
        name: 'Mahua',
        nameZh: '麻花',
        note: 'Twisted, fried dough, sweet and crunchy; buy it fresh from a bakery.'
      },
      {
        name: 'Guobacai',
        nameZh: '锅巴菜',
        note: 'Rice sheets in a thick savory gravy, usually eaten at breakfast.'
      },
      {
        name: 'Steamed crab',
        nameZh: '蒸蟹',
        note: 'Autumn crab from the Bohai coast, served simply with vinegar and ginger.'
      }
    ],
    citySlugs: ['tianjin'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Tianjin food',
    heroCreditFile: '',
    bestSeason: 'April–May and September–October',
    atTable: {
      title: 'Eat breakfast out.',
      body: 'Tianjin’s strongest meal is before 10am. Start with jianbing guozi, then try guobacai if you want something savory and warm. Keep dinner for seafood.'
    },
    faq: [
      {
        q: 'What is the difference between Tianjin and Beijing jianbing?',
        a: 'Tianjin jianbing guozi is stricter: mung-bean batter, egg, scallion and a fried dough crisp, with no lettuce or sausage.'
      },
      {
        q: 'Is goubuli baozi worth trying?',
        a: 'It is a historic brand, but opinions are divided. Try it as a reference and compare with a neighborhood baozi shop.'
      },
      {
        q: 'When is crab season?',
        a: 'Late September to November, when local crab from the Bohai coast is at its best.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'hebei',
    name: 'Hebei',
    nameZh: '河北',
    pinyin: 'Héběi',
    region: 'North China',
    tagline: 'Wheat, donkey meat and mountain preserves around the capital.',
    intro: [
      'Hebei wraps around Beijing and Tianjin, so its cooking is often overlooked. The province runs from the Hebei plain to the Taihang mountains and the grasslands of Zhangjiakou, and the food changes with the terrain: wheat cakes, donkey meat, lamb and river fish.',
      'Baoding is known for donkey burgers, Chengde for dishes influenced by the imperial summer court, and the coast around Qinhuangdao for seafood. This is plain, salty, filling food rather than banquet showmanship.'
    ],
    cuisineTags: ['Wheat', 'Lamb', 'Rustic', 'Coastal'],
    signatureDishSlugs: ['donkey-burger'],
    dishHighlights: [
      {
        name: 'Donkey burger',
        nameZh: '驴肉火烧',
        note: 'Flaky wheat bun stuffed with sliced braised donkey meat; Baoding’s signature snack.'
      },
      {
        name: 'Chengde court dishes',
        nameZh: '承德御膳',
        note: 'Game, mushrooms and millet porridge influenced by the Qing summer court.'
      },
      {
        name: 'Ganglu shaobing',
        nameZh: '缸炉烧饼',
        note: 'Sesame-crusted flatbread baked against the wall of a clay oven.'
      },
      {
        name: 'Zhangjiakou lamb',
        nameZh: '张家口羊肉',
        note: 'Grilled or stewed lamb from the northern grasslands.'
      },
      {
        name: 'Baiyangdian fish',
        nameZh: '白洋淀鱼',
        note: 'Freshwater fish from the wetlands, often braised with soy and vinegar.'
      }
    ],
    citySlugs: ['shijiazhuang'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Hebei food',
    heroCreditFile: '',
    bestSeason: 'April–October',
    atTable: {
      title: 'Follow the road.',
      body: 'Eat donkey burgers in Baoding, game and mushrooms around Chengde, and lamb in Zhangjiakou. Shijiazhuang is a useful base, but the best dishes are outside the capital.'
    },
    faq: [
      {
        q: 'What is a donkey burger?',
        a: 'A flaky bun filled with thinly sliced braised donkey meat, served warm. It is a Baoding specialty, not a beef burger.'
      },
      {
        q: 'Is Hebei food similar to Beijing food?',
        a: 'There is overlap in wheat and lamb dishes, but Hebei cooking is simpler, saltier and more rural.'
      },
      {
        q: 'Where should I start?',
        a: 'Baoding for donkey burgers and Chengde for court-influenced dishes are the two most distinctive trips.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'shanxi',
    name: 'Shanxi',
    nameZh: '山西',
    pinyin: 'Shānxī',
    region: 'North China',
    tagline: 'Vinegar, wheat, and noodles cut with a knife.',
    intro: [
      'Shanxi is a wheat-and-vinegar province. Noodles are the staple, aged vinegar is the condiment, and the cooking is more sour and savory than the chili-heavy food of the south-west.',
      'Taiyuan and Pingyao are the easiest places to eat: knife-cut noodles, oat rolls, and beef braised until it slices cleanly. The dry climate and coal history also shaped a cuisine of pickles, grains and long-simmered sauces.'
    ],
    cuisineTags: ['Vinegar', 'Wheat', 'Noodles', 'Rustic'],
    signatureDishSlugs: ['knife-cut-noodles'],
    dishHighlights: [
      {
        name: 'Daoxiao mian',
        nameZh: '刀削面',
        note: 'Thick, chewy noodles shaved from a block of dough directly into boiling water.'
      },
      {
        name: 'Shanxi aged vinegar',
        nameZh: '山西老陈醋',
        note: 'Dark, malty vinegar used in dipping sauces and noodle broths.'
      },
      {
        name: 'Pingyao beef',
        nameZh: '平遥牛肉',
        note: 'Salt-braised beef sliced cold; a classic Pingyao purchase.'
      },
      {
        name: 'Youmian',
        nameZh: '莜面',
        note: 'Oat noodles rolled into tubes and steamed, served with a savory sauce.'
      },
      {
        name: 'Maoerduo',
        nameZh: '猫耳朵',
        note: 'Small ear-shaped noodles, usually stir-fried or served in soup.'
      }
    ],
    citySlugs: ['taiyuan'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Shanxi food',
    heroCreditFile: '',
    bestSeason: 'May–October',
    atTable: {
      title: 'Vinegar on the table.',
      body: 'Order noodles and ask for vinegar on the side, then add it a spoon at a time. Pingyao beef is a good cold starter; finish with a bowl of oat noodles.'
    },
    faq: [
      {
        q: 'Are Shanxi noodles gluten-free?',
        a: 'Most are wheat-based, but youmian is made from oats. Ask if you need to avoid wheat.'
      },
      {
        q: 'Why is Shanxi vinegar famous?',
        a: 'The province ages vinegar for years in clay jars, producing a dark, malty acidity that is used like a condiment.'
      },
      {
        q: 'Is Shanxi food spicy?',
        a: 'Not usually. The signature flavors are sour, savory and wheaty, with chili optional.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'inner-mongolia',
    name: 'Inner Mongolia',
    nameZh: '内蒙古',
    pinyin: 'Nèi Měnggǔ',
    region: 'North China',
    tagline: 'Lamb, dairy and tea on the northern grasslands.',
    intro: [
      'Inner Mongolia is a grassland province, and its food follows the herds: lamb, beef, dairy and wheat. The most memorable meals are simple — boiled mutton, grilled skewers, milk tea and fried millet.',
      'Hohhot is the easiest introduction, with dairy shops, lamb restaurants and a strong breakfast culture. In the east, near Hulunbuir, the influence of northeast China appears in dumplings and pickles.'
    ],
    cuisineTags: ['Lamb', 'Dairy', 'Grilled', 'Nomadic'],
    signatureDishSlugs: ['braised-haggis'],
    dishHighlights: [
      {
        name: 'Hand-held mutton',
        nameZh: '手把肉',
        note: 'Boiled lamb served on the bone, eaten with salt and a knife.'
      },
      {
        name: 'Milk tea',
        nameZh: '奶茶',
        note: 'Salty tea simmered with milk, often served with fried millet and dairy snacks.'
      },
      {
        name: 'Roast lamb leg',
        nameZh: '烤羊腿',
        note: 'A whole leg roasted over charcoal, carved at the table.'
      },
      {
        name: 'Shaomai',
        nameZh: '烧麦',
        note: 'Thin-skinned lamb dumplings, a Hohhot breakfast staple.'
      },
      {
        name: 'Dairy snacks',
        nameZh: '奶制品',
        note: 'Dried curds, milk tofu and butter cakes, sold in markets and tea houses.'
      }
    ],
    citySlugs: ['hohhot'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Inner Mongolian food',
    heroCreditFile: '',
    bestSeason: 'June–September',
    atTable: {
      title: 'Salt, then tea.',
      body: 'Start with boiled lamb and salt, then drink salty milk tea. Order fewer dishes than you think: portions are built for sharing, and the dairy snacks are filling.'
    },
    faq: [
      {
        q: 'Is Inner Mongolian food halal?',
        a: 'Many lamb restaurants are halal, but not all. Look for halal signage or ask before ordering.'
      },
      {
        q: 'What is milk tea like?',
        a: 'It is salty and milky, not sweet like bubble tea. It is served hot with snacks.'
      },
      {
        q: 'Do I need to like lamb?',
        a: 'It helps. Beef, dairy and wheat dishes exist, but lamb is the core of the cuisine.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'liaoning',
    name: 'Liaoning',
    nameZh: '辽宁',
    pinyin: 'Liáoníng',
    region: 'Northeast China',
    tagline: 'Northeastern portions and Bohai seafood in the same province.',
    intro: [
      'Liaoning sits between the Bohai coast and the Manchurian plain. Shenyang’s food is hearty and northern, with pickles, dumplings and stews; Dalian is a seafood city with a Japanese and Korean streak.',
      'The province is a good place to understand northeastern cooking: sour cabbage, blood sausage, corn, potatoes and big plates meant for sharing. Portions are generous, and the winter menu is built around preserved vegetables.'
    ],
    cuisineTags: ['Seafood', 'Dumplings', 'Pickles', 'Hearty'],
    signatureDishSlugs: [],
    dishHighlights: [
      {
        name: 'Shenyang dumplings',
        nameZh: '沈阳饺子',
        note: 'Thin-skinned pork and cabbage dumplings, often served as a full meal.'
      },
      {
        name: 'Dalian seafood',
        nameZh: '大连海鲜',
        note: 'Clams, scallops, sea urchin and crab, usually steamed or quickly stir-fried.'
      },
      {
        name: 'Suancai stew',
        nameZh: '酸菜炖',
        note: 'Fermented cabbage stewed with pork and glass noodles.'
      },
      {
        name: 'Blood sausage',
        nameZh: '血肠',
        note: 'Pork blood sausage, sliced and served with pickles or in a stew.'
      },
      {
        name: 'Grilled corn',
        nameZh: '烤玉米',
        note: 'Street corn grilled over charcoal and brushed with sauce.'
      }
    ],
    citySlugs: ['shenyang'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Liaoning food',
    heroCreditFile: '',
    bestSeason: 'May–October',
    atTable: {
      title: 'Order one big plate.',
      body: 'Northeastern portions are large. Order one stew, one dumpling plate and one vegetable dish for two people, then add seafood only if you are on the coast.'
    },
    faq: [
      {
        q: 'What is suancai?',
        a: 'Fermented Chinese cabbage, similar in spirit to sauerkraut. It is the backbone of winter stews.'
      },
      {
        q: 'Is Liaoning food spicy?',
        a: 'Not particularly. The flavors are sour, salty and savory, with chili served as a condiment.'
      },
      {
        q: 'Shenyang or Dalian for food?',
        a: 'Shenyang for northeastern home cooking and dumplings; Dalian for seafood.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'jilin',
    name: 'Jilin',
    nameZh: '吉林',
    pinyin: 'Jílín',
    region: 'Northeast China',
    tagline: 'Korean-Chinese cold noodles and long northern winters.',
    intro: [
      'Jilin is shaped by its border with North Korea and by long, cold winters. In Yanbian, Korean-Chinese cooking dominates: cold noodles, stone-bowl rice, pickles and grilled beef.',
      'In Changchun and the rest of the province, the food is northeastern: stews, dumplings, corn and preserved vegetables. The best reason to come is the Korean-Chinese table, which is different from the food in Seoul.'
    ],
    cuisineTags: ['Korean-Chinese', 'Cold noodles', 'Pickles', 'Stew'],
    signatureDishSlugs: ['yanbian-cold-noodles'],
    dishHighlights: [
      {
        name: 'Yanbian cold noodles',
        nameZh: '延边冷面',
        note: 'Buckwheat noodles in an icy, sweet-sour broth with beef and pickles.'
      },
      {
        name: 'Stone-bowl rice',
        nameZh: '石锅拌饭',
        note: 'Rice heated in a stone bowl with vegetables, egg and chili paste.'
      },
      {
        name: 'Yanbian barbecue',
        nameZh: '延边烤肉',
        note: 'Marinated beef grilled at the table, wrapped in lettuce.'
      },
      {
        name: 'Suancai hotpot',
        nameZh: '酸菜火锅',
        note: 'Fermented cabbage hotpot with pork and noodles.'
      },
      {
        name: 'Corn porridge',
        nameZh: '玉米粥',
        note: 'A simple, sweet breakfast porridge in rural areas.'
      }
    ],
    citySlugs: ['changchun', 'yanji'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Jilin food',
    heroCreditFile: '',
    bestSeason: 'June–September; December for snow',
    atTable: {
      title: 'Cold noodles first.',
      body: 'In Yanbian, order cold noodles and grilled beef together: the cold, sour broth cuts the richness of the meat. In winter, switch to stews.'
    },
    faq: [
      {
        q: 'Is Yanbian food Korean?',
        a: 'It is Korean-Chinese: closely related to Korean cooking but adapted to local ingredients and border culture.'
      },
      {
        q: 'What is cold noodle soup like?',
        a: 'The broth is chilled, slightly sweet and sour, and often served with slices of beef, egg and pickle.'
      },
      {
        q: 'Is Jilin good for vegetarians?',
        a: 'Options exist, but many dishes use meat broth or pork. Ask clearly and expect limited English menus.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'heilongjiang',
    name: 'Heilongjiang',
    nameZh: '黑龙江',
    pinyin: 'Hēilóngjiāng',
    region: 'Northeast China',
    tagline: 'China’s coldest kitchen: sweet-sour pork, smoke and rye.',
    intro: [
      'Heilongjiang is China’s coldest province, and its food is built for winter: sour cabbage, potatoes, dumplings and rich stews. Harbin adds a layer of Russian and Jewish influence — rye bread, red sausage and dairy.',
      'The Ice Festival menu is heavy and warming, but summer is better for fresh river fish and vegetables. Look for guobaorou, a sweet-sour pork dish that is often called the city’s signature.'
    ],
    cuisineTags: ['Russian-influenced', 'Stew', 'Dumplings', 'Cold-weather'],
    signatureDishSlugs: [],
    dishHighlights: [
      {
        name: 'Guobaorou',
        nameZh: '锅包肉',
        note: 'Crisp pork slices in a sweet-sour sauce; Harbin’s most famous dish.'
      },
      {
        name: 'Harbin red sausage',
        nameZh: '哈尔滨红肠',
        note: 'Smoked pork sausage with a Russian-influenced recipe.'
      },
      {
        name: 'Suancai pork stew',
        nameZh: '酸菜白肉',
        note: 'Fermented cabbage with sliced pork, a winter staple.'
      },
      {
        name: 'Russian bread',
        nameZh: '大列巴',
        note: 'Dense rye bread from Harbin’s old bakeries.'
      },
      {
        name: 'River fish',
        nameZh: '江鱼',
        note: 'Grilled or braised fish from the Songhua River.'
      }
    ],
    citySlugs: ['harbin'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Heilongjiang food',
    heroCreditFile: '',
    bestSeason: 'December–February for ice; June–August for food',
    atTable: {
      title: 'Sweet-sour, then smoke.',
      body: 'Order guobaorou while it is hot and crisp, then balance it with a sour cabbage dish. Buy red sausage and bread for the train.'
    },
    faq: [
      {
        q: 'Why is Harbin food Russian-influenced?',
        a: 'Russian and Jewish communities shaped the city in the early 20th century, leaving bakeries, sausage recipes and dairy habits.'
      },
      {
        q: 'Is guobaorou sweet?',
        a: 'It has a sweet-sour sauce, but the dominant note is the crisp fried pork. It is not a dessert.'
      },
      {
        q: 'What should I eat in winter?',
        a: 'Stews, dumplings and hotpot. Cold dishes are less appealing when the temperature is far below freezing.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'shanghai',
    name: 'Shanghai',
    nameZh: '上海',
    pinyin: 'Shànghǎi',
    region: 'East China',
    tagline: 'Soup dumplings, scallion oil and a city built by migrants.',
    intro: [
      'Shanghai is a migrant city, and its food is a negotiation between Jiangnan sweetness, Ningbo seafood and the pastry shops of the old concessions. Xiaolongbao and shengjian are the famous snacks; red-braised pork and scallion oil noodles are the everyday ones.',
      'Breakfast is the best entry point: soy milk, rice rolls, scallion pancakes and steamed buns, eaten standing or at a narrow counter. For dinner, look for benbang restaurants rather than the skyline.'
    ],
    cuisineTags: ['Soup dumplings', 'Sweet', 'Seafood', 'Breakfast'],
    signatureDishSlugs: ['shengjianbao'],
    dishHighlights: [
      {
        name: 'Xiaolongbao',
        nameZh: '小笼包',
        note: 'Thin-skinned pork dumplings with hot soup inside; bite a hole first.'
      },
      {
        name: 'Shengjian',
        nameZh: '生煎',
        note: 'Pan-fried pork buns with a crisp bottom and sesame-scallion top.'
      },
      {
        name: 'Scallion oil noodles',
        nameZh: '葱油拌面',
        note: 'Wheat noodles tossed in scallion-infused oil and soy; simple and sweet-savory.'
      },
      {
        name: 'Red-braised pork',
        nameZh: '红烧肉',
        note: 'Pork belly braised in soy, sugar and rice wine until glossy.'
      },
      {
        name: 'Drunken chicken',
        nameZh: '醉鸡',
        note: 'Poached chicken chilled in Shaoxing wine and served cold.'
      }
    ],
    citySlugs: ['shanghai'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Shanghai food',
    heroCreditFile: '',
    bestSeason: 'March–May; October–November',
    atTable: {
      title: 'Snack, then sit down.',
      body: 'Eat xiaolongbao and shengjian as a late breakfast, then book a benbang dinner for red-braised pork and river fish. Do not order dumplings and noodles alone — portions add up.'
    },
    faq: [
      {
        q: 'How do I eat xiaolongbao?',
        a: 'Lift it by the top, nibble a small hole, drink the soup, then eat the rest. Do not bite straight through or you will burn your mouth.'
      },
      {
        q: 'What is Shanghai’s local cuisine called?',
        a: 'Benbang cuisine: sweeter, oilier and saucier than the food of neighboring provinces.'
      },
      {
        q: 'Where can I find a Shanghai breakfast?',
        a: 'Look for small shops serving soy milk, rice rolls and scallion pancakes, especially in older neighborhoods.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'jiangsu',
    name: 'Jiangsu',
    nameZh: '江苏',
    pinyin: 'Jiāngsū',
    region: 'East China',
    tagline: 'River fish, sweet sauces, and the refined Huaiyang table.',
    intro: [
      'Jiangsu runs from Nanjing’s salted duck to Suzhou’s sweet sauces and Yangzhou’s refined Huaiyang cooking. The province is a study in restraint: river fish, freshwater crab, tofu and vegetables cooked with precise timing.',
      'Nanjing is the most accessible entry, but Suzhou and Yangzhou reward a slower trip. Autumn is crab season; spring brings bamboo shoots, greens and river shrimp.'
    ],
    cuisineTags: ['Huaiyang', 'River fish', 'Sweet', 'Refined'],
    signatureDishSlugs: [],
    dishHighlights: [
      {
        name: 'Nanjing salted duck',
        nameZh: '南京盐水鸭',
        note: 'Cold poached duck with a clean, salty-savory flavor.'
      },
      {
        name: 'Yangzhou fried rice',
        nameZh: '扬州炒饭',
        note: 'Egg fried rice with shrimp, ham and peas; a benchmark of wok control.'
      },
      {
        name: 'Suzhou squirrel fish',
        nameZh: '松鼠鳜鱼',
        note: 'Sweet-sour fried mandarin fish, scored to open like a pine cone.'
      },
      {
        name: 'Soup dumplings',
        nameZh: '汤包',
        note: 'Large, thin-skinned dumplings filled with pork and hot broth.'
      },
      {
        name: 'Freshwater crab',
        nameZh: '大闸蟹',
        note: 'Autumn crab steamed and eaten with vinegar and ginger.'
      }
    ],
    citySlugs: ['nanjing', 'suzhou', 'yangzhou'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Jiangsu food',
    heroCreditFile: '',
    bestSeason: 'March–May; September–November',
    atTable: {
      title: 'Sweetness with restraint.',
      body: 'Order one river fish, one cold dish and a vegetable, then finish with a soup dumpling. Suzhou food is sweeter than Nanjing food; ask for less sugar if you prefer.'
    },
    faq: [
      {
        q: 'What is Huaiyang cuisine?',
        a: 'A refined style from the Yangzhou–Huai’an area, known for freshwater ingredients, delicate knife work and mild seasoning.'
      },
      {
        q: 'When is hairy crab season?',
        a: 'Late September to November. Order female crab early in the season and male crab later.'
      },
      {
        q: 'Is Jiangsu food sweet?',
        a: 'Suzhou and Wuxi dishes can be noticeably sweet; Nanjing and Yangzhou are more balanced.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'zhejiang',
    name: 'Zhejiang',
    nameZh: '浙江',
    pinyin: 'Zhèjiāng',
    region: 'East China',
    tagline: 'Bamboo, freshwater fish and Shaoxing wine.',
    intro: [
      'Zhejiang is the province of Hangzhou, Ningbo and Shaoxing, and its food changes with each: sweet-saucy Hangzhou dishes, salty Ningbo seafood, and the fermented wine of Shaoxing.',
      'Dongpo pork, West Lake fish and beggar’s chicken are the famous names, but the best meals are simpler: bamboo shoots, freshwater shrimp and greens cooked with little more than oil and salt.'
    ],
    cuisineTags: ['Freshwater', 'Bamboo', 'Wine', 'Seafood'],
    signatureDishSlugs: [],
    dishHighlights: [
      {
        name: 'Dongpo pork',
        nameZh: '东坡肉',
        note: 'Pork belly braised in soy, sugar and Shaoxing wine until soft and glossy.'
      },
      {
        name: 'West Lake vinegar fish',
        nameZh: '西湖醋鱼',
        note: 'Grass carp poached and covered in a sweet-sour vinegar sauce.'
      },
      {
        name: 'Beggar’s chicken',
        nameZh: '叫花鸡',
        note: 'Chicken wrapped in lotus leaves and clay, then baked.'
      },
      {
        name: 'Ningbo seafood',
        nameZh: '宁波海鲜',
        note: 'Salty, fresh seafood, often steamed or pickled.'
      },
      {
        name: 'Shaoxing wine',
        nameZh: '绍兴酒',
        note: 'Fermented rice wine used in cooking and drunk warm.'
      }
    ],
    citySlugs: ['hangzhou'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Zhejiang food',
    heroCreditFile: '',
    bestSeason: 'March–May; September–November',
    atTable: {
      title: 'Wine in the sauce.',
      body: 'Order Dongpo pork once, then balance it with bamboo shoots or greens. In Ningbo, switch to seafood and ask for less salt if you are not used to it.'
    },
    faq: [
      {
        q: 'Is Zhejiang food sweet?',
        a: 'Hangzhou cooking uses sugar and soy, but the sweetness is usually balanced by vinegar or salt.'
      },
      {
        q: 'What is Shaoxing wine?',
        a: 'A fermented rice wine, similar to dry sherry in cooking. It is also drunk warm.'
      },
      {
        q: 'Where should I eat in Hangzhou?',
        a: 'Around West Lake for classic dishes, and in older neighborhoods for noodles and breakfast.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'anhui',
    name: 'Anhui',
    nameZh: '安徽',
    pinyin: 'Ānhuī',
    region: 'East China',
    tagline: 'Mountain ham, bamboo and fermented fish.',
    intro: [
      'Anhui’s Hui cuisine is one of China’s eight great traditions, built on mountain ingredients: bamboo shoots, mushrooms, cured pork and tofu. It is savory, smoky and often cooked over wood.',
      'Hefei is the practical base, but the most distinctive dishes come from the Huizhou mountain villages. Stinky mandarin fish and hairy tofu are the two that divide visitors most.'
    ],
    cuisineTags: ['Mountain', 'Smoky', 'Tofu', 'Cured'],
    signatureDishSlugs: [],
    dishHighlights: [
      {
        name: 'Stinky mandarin fish',
        nameZh: '臭鳜鱼',
        note: 'Mandarin fish fermented until pungent, then braised with pork and bamboo.'
      },
      {
        name: 'Hairy tofu',
        nameZh: '毛豆腐',
        note: 'Tofu fermented with a white mold, pan-fried and served with chili sauce.'
      },
      {
        name: 'Bamboo shoots',
        nameZh: '笋',
        note: 'Fresh or dried shoots, braised with cured pork.'
      },
      {
        name: 'Huizhou ham',
        nameZh: '徽州火腿',
        note: 'Salt-cured ham used to flavor soups and vegetable dishes.'
      },
      {
        name: 'Shaobing',
        nameZh: '烧饼',
        note: 'Sesame flatbread, often stuffed with pork or pickles.'
      }
    ],
    citySlugs: ['hefei'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Anhui food',
    heroCreditFile: '',
    bestSeason: 'March–May; September–November',
    atTable: {
      title: 'One funky dish.',
      body: 'Order one fermented dish — fish or tofu — and balance it with bamboo shoots and rice. The flavors are strong, so do not order two funky dishes at once.'
    },
    faq: [
      {
        q: 'What does stinky mandarin fish taste like?',
        a: 'Pungent at first, then savory and slightly sour, with a firm texture. It is fermented, not rotten.'
      },
      {
        q: 'Is Anhui food spicy?',
        a: 'Some dishes use chili, but the core flavors are salty, smoky and fermented rather than hot.'
      },
      {
        q: 'What is Hui cuisine?',
        a: 'The mountain cuisine of historical Huizhou, known for cured meat, bamboo, mushrooms and tofu.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'fujian',
    name: 'Fujian',
    nameZh: '福建',
    pinyin: 'Fújiàn',
    region: 'East China',
    tagline: 'Fish balls, oyster omelettes and a banquet in a jar.',
    intro: [
      'Fujian is a coastal and mountain province, and its Min cuisine is built on stock, seafood and fermented flavors. Fuzhou is the capital of the style; Xiamen and Quanzhou add Hokkien and overseas-Chinese influences.',
      'The famous Buddha Jumps Over the Wall is a banquet dish, but everyday food is better: fish balls, oyster omelettes, peanut soup and noodles in a thick seafood broth.'
    ],
    cuisineTags: ['Seafood', 'Stock', 'Hokkien', 'Soup'],
    signatureDishSlugs: [],
    dishHighlights: [
      {
        name: 'Buddha Jumps Over the Wall',
        nameZh: '佛跳墙',
        note: 'A banquet stew of abalone, sea cucumber, chicken and ham in a rich stock.'
      },
      {
        name: 'Fish balls',
        nameZh: '鱼丸',
        note: 'Springy fish balls in a clear or seafood broth.'
      },
      {
        name: 'Oyster omelette',
        nameZh: '海蛎煎',
        note: 'Oysters, sweet potato starch and egg, pan-fried until crisp.'
      },
      {
        name: 'Peanut soup',
        nameZh: '花生汤',
        note: 'Sweet, milky peanut soup, often eaten for breakfast.'
      },
      {
        name: 'Hokkien noodles',
        nameZh: '福建面',
        note: 'Noodles in a thick prawn-and-pork broth.'
      }
    ],
    citySlugs: ['fuzhou', 'xiamen', 'quanzhou'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Fujian food',
    heroCreditFile: '',
    bestSeason: 'October–December; March–May',
    atTable: {
      title: 'Soup first.',
      body: 'Start with a bowl of fish-ball or noodle soup, then add an oyster omelette and a vegetable. The cooking is milder than Sichuan or Hunan, so let the stock do the work.'
    },
    faq: [
      {
        q: 'What is Buddha Jumps Over the Wall?',
        a: 'A luxury banquet stew whose name suggests the aroma is so good that a monk would jump over a wall to eat it.'
      },
      {
        q: 'Is Fujian food spicy?',
        a: 'Generally not. Chili is a condiment; the base flavors are seafood, stock and gentle sweetness.'
      },
      {
        q: 'Which city is best for Fujian food?',
        a: 'Fuzhou for the classical cuisine, Xiamen for street food, Quanzhou for Hokkien and Muslim-influenced dishes.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'jiangxi',
    name: 'Jiangxi',
    nameZh: '江西',
    pinyin: 'Jiāngxī',
    region: 'East China',
    tagline: 'Rice noodles, clay-jar soup and fresh chili heat.',
    intro: [
      'Jiangxi is often overlooked between Hunan and Fujian, but its Gan cuisine is one of China’s spiciest regional styles. Chili, fermented black beans and rice wine appear in stews and braises.',
      'Nanchang is the place to start: rice noodles for breakfast, clay-jar soups and stir-fries with fresh chili. The province is also a rice bowl, so expect rice with every meal.'
    ],
    cuisineTags: ['Spicy', 'Rice noodles', 'Clay pot', 'Rural'],
    signatureDishSlugs: [],
    dishHighlights: [
      {
        name: 'Nanchang rice noodles',
        nameZh: '南昌拌粉',
        note: 'Rice noodles tossed with chili, peanuts, pickles and soy.'
      },
      {
        name: 'Clay-jar soup',
        nameZh: '瓦罐汤',
        note: 'Slow-simmered soup in a small ceramic jar, often eaten with rice noodles.'
      },
      {
        name: 'Sanbei chicken',
        nameZh: '三杯鸡',
        note: 'Chicken braised with soy, rice wine and sesame oil.'
      },
      {
        name: 'Stir-fried pork with chili',
        nameZh: '辣椒炒肉',
        note: 'Pork and fresh green chili, a home-style staple.'
      },
      {
        name: 'Fermented tofu',
        nameZh: '霉豆腐',
        note: 'Fermented bean curd, salty and pungent, served as a condiment.'
      }
    ],
    citySlugs: ['nanchang'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Jiangxi food',
    heroCreditFile: '',
    bestSeason: 'March–May; September–November',
    atTable: {
      title: 'Chili is not optional.',
      body: 'Ask for mild if you need it, but expect some heat. Order rice noodles for breakfast and a clay-jar soup with dinner.'
    },
    faq: [
      {
        q: 'Is Jiangxi food spicier than Hunan food?',
        a: 'It can be. Jiangxi uses fresh chili aggressively, often without the numbing pepper of Sichuan.'
      },
      {
        q: 'What is a clay-jar soup?',
        a: 'A small soup simmered in a ceramic jar, often with pork, egg or mushrooms. It is a Nanchang breakfast staple.'
      },
      {
        q: 'Are there mild dishes?',
        a: 'Yes, but many are cooked with chili. Ask for 不辣 (bù là) and check the broth.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'shandong',
    name: 'Shandong',
    nameZh: '山东',
    pinyin: 'Shāndōng',
    region: 'East China',
    tagline: 'Scallions, braised sea cucumber and a cold beer by the sea.',
    intro: [
      'Shandong is the home of Lu cuisine, one of China’s eight great traditions, and the source of many techniques used in northern cooking. The province is also a coast, so seafood, scallions and wheat are central.',
      'Jinan is the inland capital of the style; Qingdao is a beer-and-seafood city with German-influenced brewing. Order scallion dishes, braised sea cucumber and a plate of dumplings.'
    ],
    cuisineTags: ['Lu cuisine', 'Scallion', 'Seafood', 'Wheat'],
    signatureDishSlugs: [],
    dishHighlights: [
      {
        name: 'Scallion braised sea cucumber',
        nameZh: '葱烧海参',
        note: 'Sea cucumber braised with scallion and soy; a Lu banquet classic.'
      },
      {
        name: 'Sweet-sour carp',
        nameZh: '糖醋鲤鱼',
        note: 'Fried carp in a glossy sweet-sour sauce.'
      },
      {
        name: 'Jinan dumplings',
        nameZh: '济南水饺',
        note: 'Pork and cabbage dumplings, boiled and served with vinegar.'
      },
      {
        name: 'Qingdao beer',
        nameZh: '青岛啤酒',
        note: 'Lager brewed since the German concession era.'
      },
      {
        name: 'Clams',
        nameZh: '蛤蜊',
        note: 'Stir-fried clams with scallion and chili, a Qingdao street staple.'
      }
    ],
    citySlugs: ['jinan', 'qingdao'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Shandong food',
    heroCreditFile: '',
    bestSeason: 'May–October',
    atTable: {
      title: 'Scallion is the signal.',
      body: 'Order one scallion-heavy dish, one seafood plate and one dumpling. In Qingdao, drink the local lager with clams rather than ordering a full banquet.'
    },
    faq: [
      {
        q: 'What is Lu cuisine?',
        a: 'Shandong cuisine: a northern tradition known for scallion, stock, braising and wheat foods.'
      },
      {
        q: 'Is Shandong food salty?',
        a: 'It can be. The province uses soy and salt generously, especially with seafood.'
      },
      {
        q: 'What should I drink in Qingdao?',
        a: 'Local lager, sold in bags at some shops. Drink it fresh and cold.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'henan',
    name: 'Henan',
    nameZh: '河南',
    pinyin: 'Hénán',
    region: 'Central China',
    tagline: 'Wheat, pepper broth and the banquet of the Central Plains.',
    intro: [
      'Henan is the Central Plains, the historical heart of Chinese agriculture, and its food is built on wheat, pork and long-simmered broths. Luoyang’s water banquet and Kaifeng’s night markets are the two classic food destinations.',
      'The province is also the home of hulatang, a peppery soup eaten for breakfast, and huimian, a bowl of wide noodles in a rich lamb broth. This is filling, unpretentious food.'
    ],
    cuisineTags: ['Wheat', 'Broth', 'Breakfast', 'Banquet'],
    signatureDishSlugs: [],
    dishHighlights: [
      {
        name: 'Hulatang',
        nameZh: '胡辣汤',
        note: 'A thick, peppery soup with beef, gluten and starch, eaten for breakfast.'
      },
      {
        name: 'Huimian',
        nameZh: '烩面',
        note: 'Wide hand-pulled noodles in a milky lamb broth with cilantro and chili oil.'
      },
      {
        name: 'Luoyang water banquet',
        nameZh: '洛阳水席',
        note: 'A sequence of soup-based dishes, traditionally 24 courses, served at banquets.'
      },
      {
        name: 'Soup dumplings',
        nameZh: '灌汤包',
        note: 'Kaifeng-style steamed buns filled with pork and hot broth.'
      },
      {
        name: 'Daokou roast chicken',
        nameZh: '道口烧鸡',
        note: 'A famous braised-then-roasted chicken, sold whole and eaten cold or warm.'
      }
    ],
    citySlugs: ['zhengzhou', 'luoyang', 'kaifeng'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Henan food',
    heroCreditFile: '',
    bestSeason: 'March–May; September–November',
    atTable: {
      title: 'Soup for breakfast.',
      body: 'Start the day with hulatang or huimian, then book a Luoyang water banquet for dinner. The food is mild by southern standards; chili oil is on the table.'
    },
    faq: [
      {
        q: 'What is a water banquet?',
        a: 'A Luoyang banquet of many soup-based dishes served in sequence, traditionally 24 courses.'
      },
      {
        q: 'Is hulatang very spicy?',
        a: 'It is peppery and warming rather than chili-hot, and thickened with starch.'
      },
      {
        q: 'What is huimian?',
        a: 'Wide hand-pulled noodles in a lamb broth, usually served with cilantro and chili oil.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'hubei',
    name: 'Hubei',
    nameZh: '湖北',
    pinyin: 'Húběi',
    region: 'Central China',
    tagline: 'River fish, lotus root and Wuhan’s five-minute breakfast.',
    intro: [
      'Hubei is the land of rivers and lakes, and its E cuisine is built on freshwater fish, lotus root and rice. Wuhan’s hot dry noodles are the most famous breakfast; the city’s food is salty, sesame-heavy and fast.',
      'The province is also known for doupi, a sticky-rice cake wrapped in bean skin, and for lotus root soup simmered with pork ribs. In summer, crayfish takes over the night markets.'
    ],
    cuisineTags: ['Freshwater', 'Sesame', 'Breakfast', 'Night market'],
    signatureDishSlugs: ['hot-dry-noodles'],
    dishHighlights: [
      {
        name: 'Hot dry noodles',
        nameZh: '热干面',
        note: 'Wheat noodles tossed with sesame paste, soy and chili oil, served without broth.'
      },
      {
        name: 'Doupi',
        nameZh: '豆皮',
        note: 'Sticky rice, egg and pork wrapped in a thin bean-skin pancake and pan-fried.'
      },
      {
        name: 'Lotus root soup',
        nameZh: '莲藕排骨汤',
        note: 'Pork ribs simmered with lotus root until the broth turns pink and sweet.'
      },
      {
        name: 'Crayfish',
        nameZh: '小龙虾',
        note: 'Spicy boiled crayfish, eaten by hand at summer night markets.'
      },
      {
        name: 'Mianwo',
        nameZh: '面窝',
        note: 'A crisp, ring-shaped rice-and-soybean fritter, usually eaten with noodles.'
      }
    ],
    citySlugs: ['wuhan'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Hubei food',
    heroCreditFile: '',
    bestSeason: 'March–May; September–November',
    atTable: {
      title: 'Breakfast standing.',
      body: 'Eat hot dry noodles before 9am, mixing them quickly before they dry out. Add a mianwo on the side, and save crayfish for a late dinner.'
    },
    faq: [
      {
        q: 'What are hot dry noodles?',
        a: 'Wheat noodles tossed with sesame paste, soy and chili oil, served without broth.'
      },
      {
        q: 'Why is Wuhan so hot in summer?',
        a: 'The city sits in a river basin with high humidity, which is why night markets and cold dishes matter.'
      },
      {
        q: 'Is Hubei food spicy?',
        a: 'Mild to medium. Sesame and salt dominate; chili is added at the table.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'hunan',
    name: 'Hunan',
    nameZh: '湖南',
    pinyin: 'Húnán',
    region: 'Central China',
    tagline: 'Fresh chili, smoke and a night market that never quite stops.',
    intro: [
      'Hunan food is about fresh chili, smoke and acid. Hunan cooks use more fresh chili than Sichuan, less numbing pepper, and a lot of preserved vegetables and smoked pork.',
      'Changsha is the capital of the style and a night-market city: stinky tofu, rice noodles and stir-fries that arrive fast and hot. The countryside adds cured meat and mountain vegetables.'
    ],
    cuisineTags: ['Chili', 'Smoked', 'Rice noodles', 'Night market'],
    signatureDishSlugs: ['changsha-stinky-tofu'],
    dishHighlights: [
      {
        name: 'Stinky tofu',
        nameZh: '臭豆腐',
        note: 'Crisp fermented tofu with a savory chili sauce; Changsha’s most famous snack.'
      },
      {
        name: 'Changsha rice noodles',
        nameZh: '米粉',
        note: 'Rice noodles in a pork or beef broth, usually with chili and pickles.'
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
        name: 'Smoked pork',
        nameZh: '腊肉',
        note: 'Cured and smoked pork, stir-fried with garlic shoots or bamboo.'
      }
    ],
    citySlugs: ['changsha'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Hunan food',
    heroCreditFile: '',
    bestSeason: 'March–May; September–November',
    atTable: {
      title: 'Chili with a purpose.',
      body: 'Order one steamed dish, one smoked dish and one vegetable. Ask for 微辣 if you need it; in Hunan, mild still means some chili.'
    },
    faq: [
      {
        q: 'Is Hunan food hotter than Sichuan food?',
        a: 'It is often hotter in raw chili terms, but it lacks Sichuan’s numbing pepper.'
      },
      {
        q: 'What is stinky tofu like?',
        a: 'Crisp outside, soft inside, with a fermented smell and a savory chili sauce.'
      },
      {
        q: 'What should I eat for breakfast?',
        a: 'A bowl of Changsha rice noodles, usually with pork or beef and chili.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'guangdong',
    name: 'Guangdong',
    nameZh: '广东',
    pinyin: 'Guǎngdōng',
    region: 'South China',
    tagline: 'Dim sum, roast meats, and an obsession with freshness.',
    intro: [
      'Guangdong is Cantonese food at its source: dim sum in the morning, roast meats at noon and seafood at night. The province also contains Chaoshan and Shunde, two of the most important food regions in China.',
      'Guangzhou is the classic entry, but Chaozhou and Shunde reward a detour: beef hotpot, rice noodle rolls, raw fish and clay-pot rice. The cooking is defined by freshness and restraint.'
    ],
    cuisineTags: ['Dim sum', 'Roast', 'Seafood', 'Fresh'],
    signatureDishSlugs: ['har-gow', 'siu-mai', 'roast-goose', 'wonton-noodles', 'char-siu'],
    dishHighlights: [
      {
        name: 'Chaoshan beef hotpot',
        nameZh: '潮汕牛肉火锅',
        note: 'Beef cut by part, dipped in a clear broth and eaten with a sand-tea sauce.'
      },
      {
        name: 'Shunde raw fish',
        nameZh: '顺德鱼生',
        note: 'Thin slices of freshwater fish with ginger, scallion, peanuts and oil.'
      },
      {
        name: 'Clay-pot rice',
        nameZh: '煲仔饭',
        note: 'Rice cooked in a clay pot with cured meat and a crisp bottom.'
      }
    ],
    citySlugs: ['guangzhou'],
    heroImage: '/images/guangdong-hero.jpg',
    heroAlt: 'Bamboo steamers filled with dim sum',
    heroCreditFile: 'guangdong-hero.jpg',
    bestSeason: 'October–December',
    atTable: {
      title: 'Tea first.',
      body: 'Order dim sum with tea and pace yourself: two or three baskets at a time. For dinner, order a roast meat, a steamed fish and a vegetable.'
    },
    faq: [
      {
        q: 'What is dim sum?',
        a: 'A Cantonese meal of small dishes — dumplings, buns, rolls and sweets — usually eaten with tea in the morning or early afternoon.'
      },
      {
        q: 'Is Cantonese food spicy?',
        a: 'Generally not. Cantonese cooking emphasizes freshness, texture and balance rather than chili heat.'
      },
      {
        q: 'What is the difference between Guangzhou and Chaoshan food?',
        a: 'Guangzhou is classical Cantonese; Chaoshan is known for beef hotpot, rice rolls and seafood.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'guangxi',
    name: 'Guangxi',
    nameZh: '广西',
    pinyin: 'Guǎngxī',
    region: 'South China',
    tagline: 'Rice noodles, sour bamboo and a bowl that smells stronger than it tastes.',
    intro: [
      'Guangxi is a southern province of rice noodles, sour flavors and minority cooking. Guilin rice noodles and Liuzhou luosifen are the two names that travel furthest.',
      'Guilin is the traveler’s base, but the food is spread across the province: sour bamboo shoots in Liuzhou, coconut and seafood on the coast, and Zhuang rice dishes inland.'
    ],
    cuisineTags: ['Rice noodles', 'Sour', 'Fermented', 'Minority'],
    signatureDishSlugs: ['guilin-rice-noodles'],
    dishHighlights: [
      {
        name: 'Guilin rice noodles',
        nameZh: '桂林米粉',
        note: 'Rice noodles with braised beef, peanuts and pickles, served dry-tossed.'
      },
      {
        name: 'Luosifen',
        nameZh: '螺蛳粉',
        note: 'A Liuzhou rice-noodle soup with river snails, sour bamboo and chili.'
      },
      {
        name: 'Sour bamboo shoots',
        nameZh: '酸笋',
        note: 'Fermented bamboo shoots, the source of luosifen’s famous smell.'
      },
      {
        name: 'Zhuang sticky rice',
        nameZh: '五色糯米饭',
        note: 'Sticky rice dyed with plant juices, eaten at festivals.'
      },
      {
        name: 'Lemon duck',
        nameZh: '柠檬鸭',
        note: 'Duck braised with pickled lemon and chili, a Nanning specialty.'
      }
    ],
    citySlugs: ['nanning', 'guilin'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Guangxi food',
    heroCreditFile: '',
    bestSeason: 'March–May; September–November',
    atTable: {
      title: 'Sour before spicy.',
      body: 'Try luosifen once even if the smell puts you off; the broth is savory and sour. In Guilin, order rice noodles dry-tossed first, then add soup.'
    },
    faq: [
      {
        q: 'What is luosifen?',
        a: 'A Liuzhou rice-noodle soup made with river snails, sour bamboo shoots and chili. The smell is strong; the taste is savory.'
      },
      {
        q: 'Are Guilin rice noodles served with soup?',
        a: 'Usually dry-tossed with toppings, with a small bowl of broth on the side.'
      },
      {
        q: 'Is Guangxi food spicy?',
        a: 'Moderately. Sour and fermented flavors are more important than pure heat.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'hainan',
    name: 'Hainan',
    nameZh: '海南',
    pinyin: 'Hǎinán',
    region: 'South China',
    tagline: 'Poached chicken, coconut and a slower tropical table.',
    intro: [
      'Hainan is China’s tropical island province, and its food is lighter than the mainland: poached chicken, coconut, seafood and tropical fruit. Hainan chicken rice is the island’s most famous export.',
      'Haikou is the food capital, with breakfast noodles and afternoon coconut coffee; Sanya is more touristy but has good seafood. Look for Li minority dishes and coconut-based curries.'
    ],
    cuisineTags: ['Chicken', 'Coconut', 'Seafood', 'Tropical'],
    signatureDishSlugs: [],
    dishHighlights: [
      {
        name: 'Hainan chicken rice',
        nameZh: '海南鸡饭',
        note: 'Poached chicken with rice cooked in chicken fat, served with chili and ginger sauces.'
      },
      {
        name: 'Coconut chicken hotpot',
        nameZh: '椰子鸡',
        note: 'Chicken poached in coconut water, eaten with a dipping sauce and vegetables.'
      },
      {
        name: 'Wenchang chicken',
        nameZh: '文昌鸡',
        note: 'A free-range breed prized for its firm, sweet meat.'
      },
      {
        name: 'Hainan noodles',
        nameZh: '海南粉',
        note: 'Thin rice noodles with pork, peanuts and a thick savory sauce.'
      },
      {
        name: 'Coconut rice',
        nameZh: '椰子饭',
        note: 'Glutinous rice steamed inside a coconut shell.'
      }
    ],
    citySlugs: ['haikou'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Hainan food',
    heroCreditFile: '',
    bestSeason: 'November–April',
    atTable: {
      title: 'Chicken, then coconut.',
      body: 'Order poached chicken with rice for lunch, then a coconut hotpot for dinner. Ask for the chicken to be served at room temperature, not cold.'
    },
    faq: [
      {
        q: 'Is Hainan chicken rice the same as Singapore’s?',
        a: 'It is the origin dish, but Singapore and Malaysia developed their own versions and dips.'
      },
      {
        q: 'What is coconut chicken hotpot?',
        a: 'Chicken poached in coconut water, eaten with a dipping sauce and vegetables.'
      },
      {
        q: 'Is Hainan food spicy?',
        a: 'Generally mild. Chili is served as a dipping sauce, not cooked into everything.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'hong-kong',
    name: 'Hong Kong',
    nameZh: '香港',
    pinyin: 'Xiānggǎng',
    region: 'South China',
    tagline: 'Dim sum, milk tea and a city that eats all day.',
    intro: [
      'Hong Kong is a city of dim sum, roast meats, cha chaan teng and dai pai dong. The food is Cantonese at heart, but the city’s history added British tea culture, Southeast Asian spices and a global restaurant scene.',
      'Start with breakfast: pineapple buns, milk tea and scrambled-egg sandwiches. Then move to roast goose, wonton noodles and a proper dim sum lunch.'
    ],
    cuisineTags: ['Dim sum', 'Roast', 'Tea', 'Street food'],
    signatureDishSlugs: ['pineapple-bun'],
    dishHighlights: [
      {
        name: 'Dim sum',
        nameZh: '点心',
        note: 'Har gow, siu mai, rice rolls and buns, eaten with tea in the morning.'
      },
      {
        name: 'Roast goose',
        nameZh: '烧鹅',
        note: 'Crisp-skinned goose with plum sauce, often sold by weight.'
      },
      {
        name: 'Pineapple bun',
        nameZh: '菠萝包',
        note: 'A sweet bun with a crackly top, best warm with butter.'
      },
      {
        name: 'Milk tea',
        nameZh: '奶茶',
        note: 'Strong black tea with evaporated milk, a cha chaan teng staple.'
      },
      {
        name: 'Wonton noodles',
        nameZh: '云吞面',
        note: 'Thin egg noodles in a clear shrimp-and-pork broth.'
      }
    ],
    citySlugs: ['hong-kong'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Hong Kong food',
    heroCreditFile: '',
    bestSeason: 'October–December',
    atTable: {
      title: 'Tea, then roast.',
      body: 'Book dim sum for late morning and roast goose for dinner. In a cha chaan teng, order milk tea with a pineapple bun and do not rush.'
    },
    faq: [
      {
        q: 'Is Hong Kong food the same as Cantonese food?',
        a: 'The base is Cantonese, but Hong Kong adds cha chaan teng culture, British influences and a huge international restaurant scene.'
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
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'macau',
    name: 'Macau',
    nameZh: '澳门',
    pinyin: 'Àomén',
    region: 'South China',
    tagline: 'Egg tarts, pork chop buns and a Portuguese-Chinese kitchen.',
    intro: [
      'Macau is a fusion kitchen: Portuguese, Cantonese, African and Southeast Asian influences meet in dishes like African chicken, pork chop buns and egg tarts.',
      'The old streets are dense with bakeries and small restaurants. Eat across a day: a custard tart in the morning, a pork chop bun at lunch and a Portuguese-Cantonese dinner.'
    ],
    cuisineTags: ['Fusion', 'Bakery', 'Portuguese', 'Street food'],
    signatureDishSlugs: ['macanese-egg-tart'],
    dishHighlights: [
      {
        name: 'Egg tart',
        nameZh: '葡式蛋挞',
        note: 'Flaky pastry with a caramelized custard top, best eaten warm.'
      },
      {
        name: 'Pork chop bun',
        nameZh: '猪扒包',
        note: 'A crisp bun with a fried pork chop, often eaten as an afternoon snack.'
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
        note: 'Salt cod, baked with potato and onion.'
      }
    ],
    citySlugs: ['macau'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Macau food',
    heroCreditFile: '',
    bestSeason: 'October–December',
    atTable: {
      title: 'Bake, then braise.',
      body: 'Buy egg tarts while they are still warm, then sit down for African chicken or bacalhau. Portions are rich; share two dishes between three people.'
    },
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
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'taiwan',
    name: 'Taiwan',
    nameZh: '台湾',
    pinyin: 'Táiwān',
    region: 'South China',
    tagline: 'Night markets, beef noodles and a whole island of snacks.',
    intro: [
      'Taiwan’s food is a blend of Hokkien, Hakka, Japanese and indigenous influences, eaten mostly at night markets and small shops. Beef noodles, oyster omelettes and braised pork rice are the everyday classics.',
      'Taipei is the easiest introduction, but Tainan is the city locals name for traditional snacks. Bubble tea, fried chicken and shaved ice are part of the same street-food culture.'
    ],
    cuisineTags: ['Night market', 'Beef noodles', 'Hokkien', 'Snacks'],
    signatureDishSlugs: [],
    dishHighlights: [
      {
        name: 'Beef noodles',
        nameZh: '牛肉面',
        note: 'Braised beef and chewy noodles in a dark, spiced broth.'
      },
      {
        name: 'Braised pork rice',
        nameZh: '卤肉饭',
        note: 'Minced pork in a soy-sauce gravy over rice, often with a boiled egg.'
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
        note: 'Milk tea with chewy tapioca pearls; the modern version began in Taiwan.'
      }
    ],
    citySlugs: ['taipei'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Taiwanese food',
    heroCreditFile: '',
    bestSeason: 'October–April',
    atTable: {
      title: 'Night market crawl.',
      body: 'Eat small portions at several stalls rather than one full meal. Start with oyster omelette, then beef noodles, and finish with shaved ice.'
    },
    faq: [
      {
        q: 'Is Taiwanese food spicy?',
        a: 'Mostly mild; chili and black pepper are condiments rather than the base of the dish.'
      },
      {
        q: 'Which city is best for food?',
        a: 'Tainan for traditional snacks, Taipei for variety and night markets.'
      },
      {
        q: 'Is beef noodle soup Taiwanese?',
        a: 'It was developed by mainlanders who came to Taiwan after 1949 and is now treated as a national dish.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'chongqing',
    name: 'Chongqing',
    nameZh: '重庆',
    pinyin: 'Chóngqìng',
    region: 'Southwest China',
    tagline: 'Beef-tallow hotpot and a breakfast bowl with teeth.',
    intro: [
      'Chongqing is a mountain city built on rivers and steep streets, and its food is loud: hotpot, chili oil, and bowls of xiaomian eaten on the sidewalk at 8am.',
      'The hotpot here is different from Chengdu’s: stronger, beefier, and often cooked with beef tallow. Order a divided pot if you need mild, and build a dipping sauce with sesame oil and garlic.'
    ],
    cuisineTags: ['Hotpot', 'Chili', 'Noodles', 'Street food'],
    signatureDishSlugs: ['chongqing-hotpot'],
    dishHighlights: [
      {
        name: 'Chongqing hotpot',
        nameZh: '重庆火锅',
        note: 'A beef-tallow broth with chili and Sichuan pepper, cooked at the table.'
      },
      {
        name: 'Xiaomian',
        nameZh: '重庆小面',
        note: 'A breakfast bowl of wheat noodles with chili oil, peanuts and pickles.'
      },
      {
        name: 'Spicy chicken',
        nameZh: '辣子鸡',
        note: 'Deep-fried chicken buried in dried chilies, eaten with rice.'
      },
      {
        name: 'Suancai fish',
        nameZh: '酸菜鱼',
        note: 'Fish slices in a sour cabbage broth, milder than the hotpot.'
      },
      {
        name: 'Grilled fish',
        nameZh: '烤鱼',
        note: 'Whole fish grilled and served in a bubbling chili broth.'
      }
    ],
    citySlugs: ['chongqing'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Chongqing food',
    heroCreditFile: '',
    bestSeason: 'March–May; October–November',
    atTable: {
      title: 'Sesame oil, not soup.',
      body: 'Dip hotpot ingredients in sesame oil and garlic, not in the broth. Order a few vegetables and a plate of beef tripe; the pot is rich enough without extra meat.'
    },
    faq: [
      {
        q: 'How spicy is Chongqing hotpot?',
        a: 'Very. Ask for 微辣 or a divided pot with a mild half.'
      },
      {
        q: 'What is xiaomian?',
        a: 'A breakfast bowl of wheat noodles with chili oil, peanuts and pickles.'
      },
      {
        q: 'Is Chongqing food different from Sichuan food?',
        a: 'They overlap, but Chongqing hotpot is beefier and often uses beef tallow.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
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
    signatureDishSlugs: [
      'dan-dan-noodles',
      'mapo-tofu',
      'zhong-dumplings',
      'fuqi-feipian'
    ],
    dishHighlights: [
      {
        name: 'Twice-cooked pork',
        nameZh: '回锅肉',
        note: 'Boiled pork belly sliced and stir-fried with fermented bean paste and leeks.'
      },
      {
        name: 'Mouthwatering chicken',
        nameZh: '口水鸡',
        note: 'Poached chicken in a red oil, vinegar and sesame sauce, served cold.'
      }
    ],
    citySlugs: ['chengdu'],
    heroImage: '/images/sichuan-hero.jpg',
    heroAlt: 'A bubbling Sichuan hotpot with vegetables and tofu',
    heroCreditFile: 'sichuan-hero.jpg',
    bestSeason: 'March–May and September–November',
    atTable: {
      title: 'Small plates, big range.',
      body: 'Order one cold dish, one stir-fry and one soup, then add a plate of dumplings. Ask for 微辣 if you want mild; the kitchen will usually adjust.'
    },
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
    dataStatus: 'editorial'
  },
  {
    slug: 'guizhou',
    name: 'Guizhou',
    nameZh: '贵州',
    pinyin: 'Guìzhōu',
    region: 'Southwest China',
    tagline: 'Sour soup, mountain pickles and a different kind of heat.',
    intro: [
      'Guizhou is a mountainous province of sour and fermented flavors. The signature is sour soup, made with fermented tomatoes or rice water, and the province uses more acid than chili.',
      'Guiyang is the entry point: breakfast rice noodles, street-side tofu and sour fish. The province is also home to Miao and Dong villages, where pickles and preserved meat are part of daily cooking.'
    ],
    cuisineTags: ['Sour', 'Fermented', 'Chili', 'Mountain'],
    signatureDishSlugs: [],
    dishHighlights: [
      {
        name: 'Sour fish soup',
        nameZh: '酸汤鱼',
        note: 'Fish poached in a fermented tomato or rice-water broth, tangy and gently hot.'
      },
      {
        name: 'Guiyang beef noodles',
        nameZh: '贵阳牛肉粉',
        note: 'Rice noodles in a beef broth with pickles, chili and herbs.'
      },
      {
        name: 'Sour soup',
        nameZh: '酸汤',
        note: 'A fermented, tangy broth used for fish, beef and vegetables.'
      },
      {
        name: 'Tofu balls',
        nameZh: '豆腐圆子',
        note: 'Fried tofu balls, crisp outside and soft inside, served with a dipping sauce.'
      },
      {
        name: 'Miao pickles',
        nameZh: '苗家腌菜',
        note: 'Preserved vegetables and meat from Miao and Dong kitchens.'
      }
    ],
    citySlugs: ['guiyang'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Guizhou food',
    heroCreditFile: '',
    bestSeason: 'March–May; September–November',
    atTable: {
      title: 'Sour first.',
      body: 'Order sour soup fish and a bowl of rice noodles; the acid is refreshing rather than harsh. Ask for the chili on the side if you are unsure.'
    },
    faq: [
      {
        q: 'What is Guizhou sour soup?',
        a: 'A fermented soup, often made with tomatoes or rice water, that tastes tangy and savory rather than hot.'
      },
      {
        q: 'Is Guizhou food spicy?',
        a: 'Yes, but the heat is usually balanced by sourness.'
      },
      {
        q: 'What is the best breakfast?',
        a: 'A bowl of Guiyang beef rice noodles with pickles and chili.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'yunnan',
    name: 'Yunnan',
    nameZh: '云南',
    pinyin: 'Yúnnán',
    region: 'Southwest China',
    tagline: 'Wild mushrooms, rice noodles and the dairy of the Bai.',
    intro: [
      'Yunnan is China’s most biodiverse province, and its food follows the mountains: wild mushrooms, rice noodles, cured ham and the dairy of the Bai people.',
      'Kunming is the practical base, Dali and Lijiang are the traveler’s circuit, and the south has Dai cooking with lemongrass and coconut. Crossing-the-bridge noodles are a ritual as much as a dish.'
    ],
    cuisineTags: ['Mushrooms', 'Rice noodles', 'Dairy', 'Minority'],
    signatureDishSlugs: ['crossing-the-bridge-noodles'],
    dishHighlights: [
      {
        name: 'Crossing-the-bridge noodles',
        nameZh: '过桥米线',
        note: 'A hot broth served with raw meat, vegetables and rice noodles added at the table.'
      },
      {
        name: 'Wild mushrooms',
        nameZh: '野生菌',
        note: 'Seasonal porcini, chanterelles and morels, stir-fried or added to soup.'
      },
      {
        name: 'Rubing cheese',
        nameZh: '乳饼',
        note: 'A firm water-buffalo cheese, pan-fried and served with honey or salt.'
      },
      {
        name: 'Xuanwei ham',
        nameZh: '宣威火腿',
        note: 'A dry-cured ham used to flavor soups and rice dishes.'
      },
      {
        name: 'Dai lemongrass fish',
        nameZh: '傣味鱼',
        note: 'Fish grilled or steamed with lemongrass, lime and herbs.'
      }
    ],
    citySlugs: ['kunming', 'dali'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Yunnan food',
    heroCreditFile: '',
    bestSeason: 'March–May; September–November; mushrooms June–September',
    atTable: {
      title: 'Build the bowl.',
      body: 'Crossing-the-bridge noodles arrive with raw ingredients; add them in order from meat to vegetables, then noodles. Do not skip the broth.'
    },
    faq: [
      {
        q: 'Are wild mushrooms safe to eat?',
        a: 'Only eat them at restaurants that know them; do not forage on your own.'
      },
      {
        q: 'What is rubing?',
        a: 'A firm cheese made from water-buffalo milk, pan-fried and served with honey or salt.'
      },
      {
        q: 'Is Yunnan food spicy?',
        a: 'Mild to medium; chili is common but not the defining flavor.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'tibet',
    name: 'Tibet',
    nameZh: '西藏',
    pinyin: 'Xīzàng',
    region: 'Southwest China',
    tagline: 'Barley, yak and butter tea at altitude.',
    intro: [
      'Tibetan food is shaped by altitude: barley, yak, butter and tea. The table is simple and warming, with few vegetables and a lot of dairy.',
      'Lhasa has the widest choice, from momos and thukpa to butter tea and sweet tea. In the countryside, expect yak meat, barley flour and potatoes.'
    ],
    cuisineTags: ['Barley', 'Yak', 'Dairy', 'High altitude'],
    signatureDishSlugs: [],
    dishHighlights: [
      {
        name: 'Tsampa',
        nameZh: '糌粑',
        note: 'Roasted barley flour mixed with butter tea and eaten by hand.'
      },
      {
        name: 'Butter tea',
        nameZh: '酥油茶',
        note: 'Tea churned with yak butter and salt; warming and rich.'
      },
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
        name: 'Yak meat',
        nameZh: '牦牛肉',
        note: 'Lean, strong-tasting meat, often dried or stewed.'
      }
    ],
    citySlugs: ['lhasa'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Tibetan food',
    heroCreditFile: '',
    bestSeason: 'May–October',
    atTable: {
      title: 'Tea before food.',
      body: 'Drink butter tea or sweet tea first, then order momos and a bowl of thukpa. Tsampa is filling; try a small portion before committing.'
    },
    faq: [
      {
        q: 'Is butter tea for everyone?',
        a: 'It is salty and rich; try a small cup before ordering a pot.'
      },
      {
        q: 'What is tsampa?',
        a: 'Roasted barley flour mixed with butter tea and eaten by hand.'
      },
      {
        q: 'Is there vegetarian food?',
        a: 'Limited in traditional restaurants, but Lhasa has vegetarian and Buddhist options.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'shaanxi',
    name: 'Shaanxi',
    nameZh: '陕西',
    pinyin: 'Shǎnxī',
    region: 'Northwest China',
    tagline: 'Wheat, lamb and the Muslim Quarter’s long queue.',
    intro: [
      'Shaanxi is a wheat province with a Muslim food tradition at its center. Xi’an’s Muslim Quarter is the famous stage, but the everyday repertoire — roujiamo, liangpi, paomo and biang biang noodles — is eaten across the province.',
      'The food is heartier and less numbing than Sichuan cooking: chili oil, vinegar, lamb and dense wheat noodles. Breakfast can be a bowl of soup; lunch is often noodles and a bun.'
    ],
    cuisineTags: ['Wheat', 'Lamb', 'Vinegar', 'Muslim'],
    signatureDishSlugs: [
      'biang-biang-noodles',
      'roujiamo',
      'liangpi',
      'yangrou-paomo'
    ],
    dishHighlights: [
      {
        name: 'Hulutou',
        nameZh: '葫芦头',
        note: 'A pork-intestine soup with torn bread, a Xi’an specialty.'
      },
      {
        name: 'Saozi noodles',
        nameZh: '臊子面',
        note: 'Thin noodles with a sour-savory pork and vegetable sauce.'
      }
    ],
    citySlugs: ['xian'],
    heroImage: '/images/shaanxi-hero.jpg',
    heroAlt: 'A roujiamo flatbread filled with braised meat',
    heroCreditFile: 'shaanxi-hero.jpg',
    bestSeason: 'March–May; September–October',
    atTable: {
      title: 'Vinegar and chili.',
      body: 'Order one noodle dish and one bun, then add vinegar and chili oil at the table. Roujiamo is a snack, not a full meal.'
    },
    faq: [
      {
        q: 'Is Shaanxi food spicy?',
        a: 'Less numbing than Sichuan food. Chili oil and vinegar are common, but the heat is usually moderate and can be adjusted.'
      },
      {
        q: 'Is Xi’an food halal?',
        a: 'Much of the food in the Muslim Quarter is halal, but the wider city has both halal and non-halal restaurants.'
      },
      {
        q: 'What is the difference between liangpi and noodles?',
        a: 'Liangpi is made from wheat or rice starch and served cold; it is chewy and tangy rather than soft.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'gansu',
    name: 'Gansu',
    nameZh: '甘肃',
    pinyin: 'Gānsù',
    region: 'Northwest China',
    tagline: 'A corridor of lamb, wheat and clear beef broth.',
    intro: [
      'Gansu is a corridor province, stretched between the Yellow River and the Hexi Corridor. Its food is a mix of Han, Hui and Tibetan cooking, with lamb, wheat and hand-pulled noodles.',
      'Lanzhou beef noodles are the most famous bowl in the province, but the route west adds cumin lamb, donkey meat and Zhangye noodles. The food gets simpler and meatier as you move toward Xinjiang.'
    ],
    cuisineTags: ['Lamb', 'Wheat', 'Halal', 'Noodles'],
    signatureDishSlugs: ['lanzhou-beef-noodles'],
    dishHighlights: [
      {
        name: 'Lanzhou beef noodles',
        nameZh: '兰州牛肉面',
        note: 'Hand-pulled noodles in a clear beef broth with radish, chili oil and herbs.'
      },
      {
        name: 'Hand-grabbed lamb',
        nameZh: '手抓羊肉',
        note: 'Boiled lamb on the bone, eaten with salt and the hands.'
      },
      {
        name: 'Cumin lamb',
        nameZh: '孜然羊肉',
        note: 'Stir-fried lamb with cumin and chili, a Silk Road staple.'
      },
      {
        name: 'Zhangye noodles',
        nameZh: '张掖搓鱼面',
        note: 'Short, hand-rolled noodles served with a savory sauce.'
      },
      {
        name: 'Donkey meat',
        nameZh: '驴肉',
        note: 'Sliced cold or stewed, a regional specialty along the corridor.'
      }
    ],
    citySlugs: ['lanzhou'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Gansu food',
    heroCreditFile: '',
    bestSeason: 'May–October',
    atTable: {
      title: 'One bowl, one clear broth.',
      body: 'Order Lanzhou beef noodles with extra beef and a side of pickled vegetables. The broth should be clear, not cloudy; chili oil is added at the table.'
    },
    faq: [
      {
        q: 'What makes Lanzhou beef noodles different?',
        a: 'Hand-pulled noodles in a clear beef broth, with white radish, chili oil and herbs.'
      },
      {
        q: 'Is Gansu food halal?',
        a: 'Many restaurants are Hui-owned and halal; look for signage.'
      },
      {
        q: 'Is Gansu food spicy?',
        a: 'Mild; chili oil is optional.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'qinghai',
    name: 'Qinghai',
    nameZh: '青海',
    pinyin: 'Qīnghǎi',
    region: 'Northwest China',
    tagline: 'Yak, yoghurt and noodles on the high plateau.',
    intro: [
      'Qinghai is a high plateau province with Tibetan, Hui and Han influences. The food is simple: yak, lamb, barley, dairy and noodles, with a strong tea culture.',
      'Xining is the base, with a large Muslim quarter and cheap noodle shops. Outside the city, expect grassland lamb and yak dishes.'
    ],
    cuisineTags: ['Yak', 'Dairy', 'Halal', 'High altitude'],
    signatureDishSlugs: [],
    dishHighlights: [
      {
        name: 'Yak yoghurt',
        nameZh: '牦牛酸奶',
        note: 'Thick, tangy yoghurt, often served with sugar or honey.'
      },
      {
        name: 'Hand-pulled noodles',
        nameZh: '拉面',
        note: 'Fresh noodles in a beef or lamb broth, a staple across the province.'
      },
      {
        name: 'Lamb skewers',
        nameZh: '羊肉串',
        note: 'Cumin-dusted skewers grilled over charcoal.'
      },
      {
        name: 'Barley tea',
        nameZh: '青稞茶',
        note: 'Roasted highland barley tea, served hot.'
      },
      {
        name: 'Niangpi',
        nameZh: '酿皮',
        note: 'Cold wheat-starch noodles with chili oil and vinegar.'
      }
    ],
    citySlugs: ['xining'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Qinghai food',
    heroCreditFile: '',
    bestSeason: 'June–September',
    atTable: {
      title: 'Dairy and tea.',
      body: 'Start with yak yoghurt and a bowl of noodles, then order lamb skewers. The altitude can affect appetite; eat lightly on the first day.'
    },
    faq: [
      {
        q: 'Is yak meat tough?',
        a: 'It is leaner and stronger-tasting than beef; slow cooking helps.'
      },
      {
        q: 'Is Qinghai food halal?',
        a: 'Much of it is, especially in Xining’s Muslim quarter.'
      },
      {
        q: 'Do I need to worry about altitude?',
        a: 'Yes. Drink water, avoid heavy meals on arrival and take the first day slowly.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'ningxia',
    name: 'Ningxia',
    nameZh: '宁夏',
    pinyin: 'Níngxià',
    region: 'Northwest China',
    tagline: 'Hui lamb, goji berries and a clean desert table.',
    intro: [
      'Ningxia is a small, dry region on the Yellow River, with a strong Hui Muslim food culture. Lamb is the centerpiece, cooked in soups, skewers and hand-grabbed portions.',
      'Yinchuan is the place to eat, with night markets and halal restaurants. The province is also known for goji berries and for a mild, clean style of lamb cookery.'
    ],
    cuisineTags: ['Lamb', 'Halal', 'Desert', 'Goji'],
    signatureDishSlugs: [],
    dishHighlights: [
      {
        name: 'Hand-grabbed lamb',
        nameZh: '手抓羊肉',
        note: 'Boiled lamb on the bone, eaten with salt and the hands.'
      },
      {
        name: 'Lamb soup',
        nameZh: '羊肉汤',
        note: 'A clear lamb broth with radish and cilantro, often eaten for breakfast.'
      },
      {
        name: 'Goji berries',
        nameZh: '枸杞',
        note: 'Sweet red berries used in tea, porridge and rice dishes.'
      },
      {
        name: 'Niangpi',
        nameZh: '酿皮',
        note: 'Cold wheat-starch noodles with chili oil and vinegar.'
      },
      {
        name: 'Hui sanzi',
        nameZh: '馓子',
        note: 'Crisp, twisted fried noodles, served with tea or soup.'
      }
    ],
    citySlugs: ['yinchuan'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Ningxia food',
    heroCreditFile: '',
    bestSeason: 'May–October',
    atTable: {
      title: 'Lamb, salt, tea.',
      body: 'Order hand-grabbed lamb with salt and a bowl of lamb soup. Finish with tea and a few goji berries, which are grown locally.'
    },
    faq: [
      {
        q: 'Is Ningxia food halal?',
        a: 'Yes, much of it is Hui Muslim cooking; look for halal signs.'
      },
      {
        q: 'What is hand-grabbed lamb?',
        a: 'Boiled lamb on the bone, eaten with salt and the hands.'
      },
      {
        q: 'What are goji berries?',
        a: 'Sweet red berries used in tea and cooking, widely grown in Ningxia.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  },
  {
    slug: 'xinjiang',
    name: 'Xinjiang',
    nameZh: '新疆',
    pinyin: 'Xīnjiāng',
    region: 'Northwest China',
    tagline: 'Cumin, charcoal and the Silk Road’s lamb.',
    intro: [
      'Xinjiang is China’s far west, and its food is Uyghur at heart: lamb, cumin, wheat and fruit. The cooking is smoky and direct, with skewers, naan and rice pilaf.',
      'Urumqi has the widest choice, but the best food is often in smaller towns along the Silk Road. Order big plate chicken, lamb skewers and hand-pulled noodles; finish with melon.'
    ],
    cuisineTags: ['Lamb', 'Cumin', 'Halal', 'Silk Road'],
    signatureDishSlugs: ['xinjiang-lamb-skewers'],
    dishHighlights: [
      {
        name: 'Lamb skewers',
        nameZh: '羊肉串',
        note: 'Cumin and chili-dusted lamb grilled over charcoal.'
      },
      {
        name: 'Big plate chicken',
        nameZh: '大盘鸡',
        note: 'Chicken stewed with potato, pepper and spices, served with wide noodles.'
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
    citySlugs: ['urumqi'],
    heroImage: '',
    heroAlt: 'Illustrated guide to Xinjiang food',
    heroCreditFile: '',
    bestSeason: 'May–October',
    atTable: {
      title: 'Cumin and charcoal.',
      body: 'Order skewers first, then big plate chicken with noodles. Naan is the utensil and the side dish; dip it in the chicken sauce.'
    },
    faq: [
      {
        q: 'Is Xinjiang food halal?',
        a: 'Most Uyghur restaurants are halal; ask before ordering.'
      },
      {
        q: 'What is big plate chicken?',
        a: 'Chicken stewed with potato, pepper and spices, served with wide noodles.'
      },
      {
        q: 'Is Xinjiang food spicy?',
        a: 'Mild to medium; cumin and chili are used, but not at Sichuan levels.'
      }
    ],
    lastReviewed: '2026-12-07',
    dataStatus: 'editorial'
  }
];

export const provinces: Province[] = provinceData.map((province) => {
  const hero = provinceHero(province.slug);
  return province.heroImage || !hero ? province : { ...province, ...hero };
});

export function getProvince(slug: string): Province | undefined {
  return provinces.find((province) => province.slug === slug);
}
