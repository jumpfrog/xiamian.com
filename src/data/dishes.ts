import type { Dish } from './types';

export const dishes: Dish[] = [
  {
    slug: 'dan-dan-noodles',
    name: 'Dan Dan Noodles',
    nameZh: '担担面',
    pinyin: 'Dàndàn miàn',
    literal: 'carrying-pole noodles',
    aliases: ['Dandan noodles', 'Dan dan mian'],
    originProvince: 'sichuan',
    originCity: 'chengdu',
    type: 'Noodles',
    flavor: ['Numbing', 'Spicy', 'Sesame', 'Savory'],
    spiceLevel: 3,
    intro: [
      'Dan dan noodles are a Chengdu street-food classic: a small bowl of noodles, a spoonful of crisp pork, and a sauce built on sesame paste, chili oil and Sichuan pepper. The name refers to the carrying pole used by vendors who sold the dish on the street.',
      'In restaurants, the noodles often arrive already dressed. At home, the pleasure is in layering the sauce yourself — nutty, numbing, salty and just enough sweet to keep you going back.'
    ],
    story: [
      'The dish is usually associated with Chengdu, though versions exist across Sichuan and Chongqing. Older versions were brothier and served as a snack; the modern bowl is often drier and more concentrated.',
      'The key is balance: sesame paste gives body, chili oil gives color and heat, and freshly ground Sichuan pepper gives the tingle. Preserved mustard greens add a salty, fermented edge.'
    ],
    heroImage: '/images/dan-dan.jpg',
    heroAlt: 'A bowl of dan dan noodles with chili oil and sesame',
    heroCreditFile: 'dan-dan.jpg',
    recipe: {
      servings: '2',
      prepTime: '15 min',
      cookTime: '15 min',
      difficulty: 'Easy',
      ingredients: [
        {
          item: 'Fresh wheat noodles',
          itemZh: '鲜面条',
          metric: '200 g',
          imperial: '7 oz',
          note: 'Thin or medium; dried noodles work too'
        },
        {
          item: 'Pork mince',
          itemZh: '猪肉末',
          metric: '150 g',
          imperial: '5.3 oz',
          substitution: 'Chicken mince or finely chopped mushrooms'
        },
        {
          item: 'Preserved mustard greens (yacai)',
          itemZh: '芽菜',
          metric: '2 tbsp',
          imperial: '2 tbsp',
          substitution: 'Rinsed sauerkraut, squeezed dry'
        },
        {
          item: 'Chinese sesame paste',
          itemZh: '芝麻酱',
          metric: '2 tbsp',
          imperial: '2 tbsp',
          substitution: 'Tahini plus 1/2 tsp sesame oil'
        },
        {
          item: 'Chili oil',
          itemZh: '红油',
          metric: '2 tbsp',
          imperial: '2 tbsp',
          note: 'Store-bought or homemade'
        },
        {
          item: 'Ground Sichuan peppercorn',
          itemZh: '花椒粉',
          metric: '1 tsp',
          imperial: '1 tsp',
          note: 'Toast whole peppercorns, then grind'
        },
        {
          item: 'Light soy sauce',
          itemZh: '生抽',
          metric: '1 tbsp',
          imperial: '1 tbsp'
        },
        {
          item: 'Black vinegar',
          itemZh: '陈醋',
          metric: '1 tsp',
          imperial: '1 tsp',
          substitution: 'Balsamic vinegar plus a splash of rice vinegar'
        },
        {
          item: 'Sugar',
          itemZh: '糖',
          metric: '1 tsp',
          imperial: '1 tsp'
        },
        {
          item: 'Garlic, grated',
          itemZh: '蒜末',
          metric: '1 clove',
          imperial: '1 clove'
        },
        {
          item: 'Spring onions, sliced',
          itemZh: '葱花',
          metric: '2',
          imperial: '2'
        },
        {
          item: 'Stock or noodle water',
          itemZh: '高汤或面汤',
          metric: '60 ml',
          imperial: '1/4 cup'
        }
      ],
      equipment: ['Wok or frying pan', 'Large pot for noodles', 'Small mixing bowl'],
      steps: [
        {
          title: 'Make the sauce',
          body: 'Whisk the sesame paste, chili oil, soy sauce, vinegar, sugar, garlic and stock in a bowl until pourable. Taste; it should be salty, nutty and a little sharp.'
        },
        {
          title: 'Toast the pepper',
          body: 'Toast the Sichuan peppercorns in a dry pan for 30–45 seconds, until fragrant but not smoking. Grind to a fine powder.'
        },
        {
          title: 'Fry the pork',
          body: 'Heat a little oil in the wok. Add the pork and fry over medium-high heat until crisp and browned. Add the yacai and cook for 1 minute more.'
        },
        {
          title: 'Cook the noodles',
          body: 'Boil the noodles according to the package directions. Reserve a cup of noodle water before draining.'
        },
        {
          title: 'Assemble',
          body: 'Warm the bowls. Add half the sauce to each, then the noodles, pork, a pinch of ground pepper and spring onions.'
        },
        {
          title: 'Toss and adjust',
          body: 'Toss well, adding a splash of noodle water if the sauce feels tight. Finish with more chili oil or vinegar at the table.'
        }
      ],
      tips: [
        'The sauce should be loose enough to coat the noodles; add noodle water a tablespoon at a time.',
        'Freshly toasted Sichuan pepper makes a noticeable difference. Use it within a few weeks.',
        'If your chili oil is very mild, add a pinch of chili flakes to the pork while frying.'
      ],
      testedBy: 'Draft — not yet kitchen-tested',
      testDate: 'Pending',
      videos: [
        {
          provider: 'YouTube',
          kind: 'search',
          title: 'Find dan dan noodle recipe videos',
          url: 'https://www.youtube.com/results?search_query=dan+dan+noodles+recipe',
          channel: 'Independent video creators',
          language: 'English or English-subtitled videos vary',
          note: 'Compare the sauce and noodle texture before starting this draft recipe.'
        },
        {
          provider: 'Bilibili',
          kind: 'search',
          title: '在 Bilibili 搜索担担面做法',
          url: 'https://search.bilibili.com/all?keyword=%E6%8B%85%E6%8B%85%E9%9D%A2',
          channel: 'Bilibili creators',
          language: 'Chinese; captions vary',
          note: 'Chinese-language visual reference.'
        }
      ]
    },
    restaurantSlugs: ['chen-mapotofu', 'long-chaoshou'],
    variations: [
      {
        region: 'Chengdu',
        description: 'Usually drier, with sesame paste and preserved mustard greens; often served as a small bowl.'
      },
      {
        region: 'Chongqing',
        description: 'Can be brothier and more aggressively spicy, with fewer sweet notes.'
      }
    ],
    dietary: ['Contains pork', 'Contains gluten', 'Contains sesame'],
    allergens: ['Gluten', 'Sesame', 'Peanut', 'Soy'],
    faq: [
      {
        q: 'Can I make dan dan noodles without sesame paste?',
        a: 'Yes. Tahini is the closest substitute; add a little sesame oil to bring back the aroma. Peanut butter works in a pinch but will taste sweeter.'
      },
      {
        q: 'Are dan dan noodles served hot or cold?',
        a: 'Usually warm or hot. The sauce is often at room temperature, then tossed with hot noodles.'
      },
      {
        q: 'How spicy are they?',
        a: 'Medium. The chili oil brings heat, but the sesame paste and pork soften it. Ask for less chili oil if you are sensitive.'
      }
    ],
    updatedAt: '2026-12-07',
    dataStatus: 'seed'
  },
  {
    slug: 'mapo-tofu',
    name: 'Mapo Tofu',
    nameZh: '麻婆豆腐',
    pinyin: 'Mápó dòufu',
    literal: 'pockmarked grandmother’s tofu',
    aliases: ['Ma po tofu', 'Mapo doufu'],
    originProvince: 'sichuan',
    originCity: 'chengdu',
    type: 'Tofu',
    flavor: ['Numbing', 'Spicy', 'Fermented', 'Savory'],
    spiceLevel: 4,
    intro: [
      'Mapo tofu is soft tofu simmered in a glossy, fiery sauce of fermented chili bean paste, black beans and ground Sichuan pepper. It is one of the clearest expressions of Sichuan’s mala flavor: numbing, hot, salty and deeply savory.',
      'The dish is simple but unforgiving. The tofu must stay intact, the sauce must cling rather than pool, and the pepper should hit at the end, not just at the start.'
    ],
    story: [
      'The name is usually translated as “pockmarked grandmother’s tofu,” a reference to the dish’s alleged creator, a Qing-dynasty restaurateur in Chengdu. The original shop is still part of the city’s food mythology.',
      'Restaurant versions often include beef or pork; vegetarian versions rely on fermented bean paste and mushrooms for depth. The constants are doubanjiang, douchi and Sichuan pepper.'
    ],
    heroImage: '/images/mapo-tofu.jpg',
    heroAlt: 'Mapo tofu in a bright red chili oil sauce',
    heroCreditFile: 'mapo-tofu.jpg',
    recipe: {
      servings: '2–3',
      prepTime: '10 min',
      cookTime: '15 min',
      difficulty: 'Easy',
      ingredients: [
        {
          item: 'Soft tofu',
          itemZh: '嫩豆腐',
          metric: '400 g',
          imperial: '14 oz',
          note: 'Cut into 2 cm cubes'
        },
        {
          item: 'Beef mince',
          itemZh: '牛肉末',
          metric: '100 g',
          imperial: '3.5 oz',
          substitution: 'Pork mince or finely chopped mushrooms'
        },
        {
          item: 'Doubanjiang (fermented chili bean paste)',
          itemZh: '豆瓣酱',
          metric: '1 1/2 tbsp',
          imperial: '1 1/2 tbsp',
          note: 'Pixian doubanjiang is ideal'
        },
        {
          item: 'Fermented black beans (douchi)',
          itemZh: '豆豉',
          metric: '1 tsp',
          imperial: '1 tsp',
          note: 'Rinse and chop'
        },
        {
          item: 'Ground Sichuan peppercorn',
          itemZh: '花椒粉',
          metric: '1 tsp',
          imperial: '1 tsp'
        },
        {
          item: 'Garlic, minced',
          itemZh: '蒜末',
          metric: '2 cloves',
          imperial: '2 cloves'
        },
        {
          item: 'Ginger, minced',
          itemZh: '姜末',
          metric: '1 tsp',
          imperial: '1 tsp'
        },
        {
          item: 'Stock or water',
          itemZh: '高汤或水',
          metric: '150 ml',
          imperial: '2/3 cup'
        },
        {
          item: 'Cornstarch',
          itemZh: '玉米淀粉',
          metric: '1 tsp',
          imperial: '1 tsp',
          note: 'Mixed with 2 tsp water'
        },
        {
          item: 'Spring onions, sliced',
          itemZh: '葱花',
          metric: '2',
          imperial: '2'
        },
        {
          item: 'Neutral oil',
          itemZh: '植物油',
          metric: '2 tbsp',
          imperial: '2 tbsp'
        }
      ],
      equipment: ['Wok or wide pan', 'Small bowl for cornstarch slurry'],
      steps: [
        {
          title: 'Blanch the tofu',
          body: 'Bring a pot of lightly salted water to a gentle simmer. Add the tofu and blanch for 2 minutes, then drain carefully. This firms the tofu and removes its raw edge.'
        },
        {
          title: 'Fry the beef',
          body: 'Heat the oil in a wok over medium-high heat. Add the beef and fry until crisp and browned, breaking up any clumps.'
        },
        {
          title: 'Build the sauce',
          body: 'Add the doubanjiang, douchi, garlic and ginger. Fry for 30–45 seconds, until the oil turns red and fragrant. Do not let the paste burn.'
        },
        {
          title: 'Simmer the tofu',
          body: 'Add the stock and bring to a gentle simmer. Slide in the tofu and cook for 5 minutes, pushing it gently with the back of a spoon rather than stirring.'
        },
        {
          title: 'Thicken',
          body: 'Stir the cornstarch slurry and add it in two or three additions, letting the sauce thicken between each. The finished sauce should coat the tofu, not drown it.'
        },
        {
          title: 'Finish',
          body: 'Taste for salt. Add half the ground pepper and spring onions, then serve with rice. Pass the remaining pepper at the table.'
        }
      ],
      tips: [
        'Use soft or silken tofu for the classic texture; firm tofu works but is less delicate.',
        'Push the tofu around the pan instead of stirring to keep the cubes intact.',
        'Doubanjiang is salty, so taste before adding extra salt.'
      ],
      testedBy: 'Draft — not yet kitchen-tested',
      testDate: 'Pending',
      videos: [
        {
          provider: 'YouTube',
          kind: 'search',
          title: 'Find mapo tofu recipe videos',
          url: 'https://www.youtube.com/results?search_query=mapo+tofu+recipe',
          channel: 'Independent video creators',
          language: 'English or English-subtitled videos vary',
          note: 'Look for a version that separates the tofu gently and finishes with ground Sichuan pepper.'
        },
        {
          provider: 'Bilibili',
          kind: 'search',
          title: '在 Bilibili 搜索麻婆豆腐做法',
          url: 'https://search.bilibili.com/all?keyword=%E9%BA%BB%E5%A9%86%E8%B1%86%E8%85%90',
          channel: 'Bilibili creators',
          language: 'Chinese; captions vary',
          note: 'Chinese-language visual reference.'
        }
      ]
    },
    restaurantSlugs: ['chen-mapotofu', 'ma-wangzi'],
    variations: [
      {
        region: 'Chengdu',
        description: 'Often beef-based, with a glossy red sauce and a pronounced numbing finish.'
      },
      {
        region: 'Vegetarian',
        description: 'Mushrooms and extra doubanjiang replace the meat; some versions add chopped king oyster mushrooms.'
      }
    ],
    dietary: ['Contains beef', 'Contains soy'],
    allergens: ['Soy', 'Gluten'],
    faq: [
      {
        q: 'What tofu should I use for mapo tofu?',
        a: 'Soft or silken tofu gives the classic custardy texture. Firm tofu is easier to handle but less traditional.'
      },
      {
        q: 'Is mapo tofu very spicy?',
        a: 'It can be. The heat comes from chili bean paste and chili oil; the numbing comes from Sichuan pepper. Reduce the doubanjiang or chili oil if you want it milder.'
      },
      {
        q: 'Can I make it vegetarian?',
        a: 'Yes. Replace the beef with finely chopped mushrooms and use a vegetarian doubanjiang. Add a little soy sauce for depth.'
      }
    ],
    updatedAt: '2026-12-07',
    dataStatus: 'seed'
  },
  {
    slug: 'zhong-dumplings',
    name: 'Zhong Dumplings',
    nameZh: '钟水饺',
    pinyin: 'Zhōng shuǐjiǎo',
    literal: 'Zhong family boiled dumplings',
    aliases: ['Zhong shui jiao', 'Chengdu dumplings'],
    originProvince: 'sichuan',
    originCity: 'chengdu',
    type: 'Dumplings',
    flavor: ['Sweet', 'Spicy', 'Garlicky'],
    spiceLevel: 2,
    intro: [
      'Zhong dumplings are a Chengdu snack: small pork dumplings dressed with sweet soy, chili oil and plenty of garlic. They are sweeter and less numbing than many Sichuan dishes, which makes them a good entry point.',
      'The dumplings are usually boiled, then served in a shallow bowl with just enough sauce to coat each one. Order them alongside something crisp or vinegary.'
    ],
    story: [
      'The dish is named after a Chengdu vendor, Zhong, and has been a local snack for generations. It is often served in dedicated dumpling shops or as part of a larger table of Sichuan small plates.',
      'The sauce is the point: a balance of sweet soy, red chili oil, garlic and a little vinegar. Some versions add sesame or crushed peanuts.'
    ],
    heroImage: '/images/zhong-dumplings.jpg',
    heroAlt: 'Small dumplings in red chili oil',
    heroCreditFile: 'zhong-dumplings.jpg',
    restaurantSlugs: ['zhong-shuijiao', 'long-chaoshou'],
    variations: [
      {
        region: 'Chengdu',
        description: 'Usually pork-filled, with a sweet soy and chili oil dressing.'
      },
      {
        region: 'Home-style',
        description: 'Some cooks add sesame paste or crushed peanuts for extra richness.'
      }
    ],
    dietary: ['Contains pork', 'Contains gluten'],
    allergens: ['Gluten', 'Soy', 'Sesame'],
    faq: [
      {
        q: 'Are Zhong dumplings very spicy?',
        a: 'Mild to medium. The chili oil is present, but sweet soy and garlic soften the heat.'
      },
      {
        q: 'What are they filled with?',
        a: 'Usually pork, sometimes with scallion or cabbage. The filling is finely ground and tender.'
      },
      {
        q: 'Can I make them at home?',
        a: 'Yes, but the wrappers and sauce take practice. For a first attempt, buy frozen dumplings and focus on the sweet soy-chili dressing.'
      }
    ],
    updatedAt: '2026-12-07',
    dataStatus: 'seed'
  },
  {
    slug: 'fuqi-feipian',
    name: 'Fuqi Feipian',
    nameZh: '夫妻肺片',
    pinyin: 'Fūqī fèipiàn',
    literal: 'husband-and-wife lung slices',
    aliases: ['Fuqi feipian', 'Sichuan beef offal salad'],
    originProvince: 'sichuan',
    originCity: 'chengdu',
    type: 'Cold dish',
    flavor: ['Numbing', 'Spicy', 'Savory'],
    spiceLevel: 3,
    intro: [
      'Fuqi feipian is a cold Sichuan dish of thinly sliced beef and offal, dressed with chili oil, Sichuan pepper, sesame and crushed peanuts. Despite the literal translation, modern versions often use beef shin and tendon rather than lung.',
      'It is a textural dish: cool slices, slippery tendon, crunchy peanuts and a sauce that is simultaneously numbing, hot and fragrant. Order it as a starter to wake up the palate.'
    ],
    story: [
      'The dish is associated with a Chengdu couple who sold sliced offal from a street stall in the 1930s. The name literally means “husband-and-wife lung slices,” though the recipe has evolved.',
      'Today it is a standard cold plate in Sichuan restaurants, often served before hotpot or a table of stir-fries.'
    ],
    heroImage: '/images/fuqi-feipian.jpg',
    heroAlt: 'Sliced beef and offal in red chili oil with peanuts',
    heroCreditFile: 'fuqi-feipian.jpg',
    restaurantSlugs: ['chen-mapotofu', 'ma-wangzi'],
    variations: [
      {
        region: 'Chengdu',
        description: 'Usually beef shin, tendon and tripe, with a sesame-chili dressing and crushed peanuts.'
      },
      {
        region: 'Modern restaurant',
        description: 'Some kitchens use only beef shin for a cleaner, less chewy version.'
      }
    ],
    dietary: ['Contains beef', 'Contains peanuts', 'Contains sesame'],
    allergens: ['Peanut', 'Sesame', 'Soy'],
    faq: [
      {
        q: 'Is fuqi feipian made with lung?',
        a: 'Historically, offal including lung was used. Modern versions usually use beef shin, tendon and tripe; the name has stayed.'
      },
      {
        q: 'Is it served hot?',
        a: 'No, it is a cold dish. The beef and offal are cooked, cooled and sliced, then dressed just before serving.'
      },
      {
        q: 'What does it taste like?',
        a: 'Numbing, spicy and savory, with a sesame and peanut richness. The texture ranges from tender beef to slippery tendon.'
      }
    ],
    updatedAt: '2026-12-07',
    dataStatus: 'seed'
  },
  {
    slug: 'biang-biang-noodles',
    name: 'Biang Biang Noodles',
    nameZh: 'biangbiang面',
    pinyin: 'Biángbiáng miàn',
    literal: 'wide belt noodles',
    aliases: ['Biang biang mian', 'Belt noodles'],
    originProvince: 'shaanxi',
    originCity: 'xian',
    type: 'Noodles',
    flavor: ['Savory', 'Chili', 'Vinegar'],
    spiceLevel: 2,
    intro: [
      'Biang biang noodles are wide, hand-pulled wheat noodles from Shaanxi, named after the famously complex character used to write them. The noodles are chewy and broad, designed to carry a thick sauce of chili oil, garlic, vinegar and soy.',
      'The classic version is oil-splashed: aromatics are piled on the noodles and hot oil is poured over, releasing a sharp, toasted chili fragrance. It is simple, dramatic and very filling.',
      'The noodles are pulled to order, boiled briefly and dressed while hot. The wide surface catches chili oil and vinegar better than thin noodles, and the chew should be firm rather than soft. In Xi’an, look for a shop that pulls the noodles in view; the width varies by cook.'
    ],
    story: [
      'The character biang is one of the most complex Chinese characters in common culinary use, with dozens of strokes. It appears on menus and shop signs across Xi’an.',
      'The dish is part of a broader Shaanxi noodle culture that includes liangpi, roujiamo and paomo. It is everyday food, not a banquet dish.'
    ],
    heroImage: '/images/biang-biang.jpg',
    heroAlt: 'Wide biang biang noodles with chili oil and cilantro',
    heroCreditFile: 'biang-biang.jpg',
    recipe: {
      servings: '2',
      prepTime: '30 min + 30 min rest',
      cookTime: '10 min',
      difficulty: 'Medium',
      ingredients: [
        {
          item: 'Bread flour',
          itemZh: '高筋面粉',
          metric: '300 g',
          imperial: '2 1/2 cups',
          note: 'Plus extra for dusting'
        },
        {
          item: 'Water',
          itemZh: '水',
          metric: '160 ml',
          imperial: '2/3 cup',
          note: 'Room temperature'
        },
        {
          item: 'Salt',
          itemZh: '盐',
          metric: '1/2 tsp',
          imperial: '1/2 tsp'
        },
        {
          item: 'Chili flakes',
          itemZh: '辣椒面',
          metric: '2 tbsp',
          imperial: '2 tbsp',
          note: 'Coarse flakes are best'
        },
        {
          item: 'Garlic, minced',
          itemZh: '蒜末',
          metric: '2 cloves',
          imperial: '2 cloves'
        },
        {
          item: 'Spring onions, sliced',
          itemZh: '葱花',
          metric: '2',
          imperial: '2'
        },
        {
          item: 'Black vinegar',
          itemZh: '陈醋',
          metric: '2 tbsp',
          imperial: '2 tbsp'
        },
        {
          item: 'Light soy sauce',
          itemZh: '生抽',
          metric: '1 tbsp',
          imperial: '1 tbsp'
        },
        {
          item: 'Neutral oil',
          itemZh: '植物油',
          metric: '3 tbsp',
          imperial: '3 tbsp',
          note: 'Heated until shimmering'
        },
        {
          item: 'Bok choy or spinach',
          itemZh: '青菜',
          metric: '1 handful',
          imperial: '1 handful'
        }
      ],
      equipment: ['Large mixing bowl', 'Rolling pin', 'Large pot', 'Small heatproof bowl'],
      steps: [
        {
          title: 'Make the dough',
          body: 'Mix the flour and salt. Add the water gradually and knead for 8–10 minutes, until smooth and firm. Cover and rest for 30 minutes.'
        },
        {
          title: 'Divide and rest',
          body: 'Divide the dough into 4 pieces. Shape each into a small log, brush with oil and rest for another 15–20 minutes.'
        },
        {
          title: 'Stretch the noodles',
          body: 'Flatten each piece, then stretch it into a wide belt, slapping it gently against the counter to lengthen it. Keep the thickness uneven for a rustic texture.'
        },
        {
          title: 'Cook',
          body: 'Boil the noodles in salted water for 2–3 minutes, until just cooked. Add the greens for the last 30 seconds. Drain.'
        },
        {
          title: 'Top and sizzle',
          body: 'Put the noodles in bowls. Top with chili flakes, garlic, spring onions, vinegar and soy. Heat the oil until shimmering and pour it over the aromatics.'
        },
        {
          title: 'Toss',
          body: 'Toss immediately so the oil and sauce coat the noodles. Taste and add more vinegar or soy if needed.'
        }
      ],
      tips: [
        'Rest the dough twice; it makes the noodles easier to stretch.',
        'Do not overboil the noodles. They should be chewy, not soft.',
        'Pour the hot oil slowly over the chili flakes to avoid burning them.'
      ],
      testedBy: 'Draft — not yet kitchen-tested',
      testDate: 'Pending',
      videos: [
        {
          provider: 'YouTube',
          kind: 'search',
          title: 'Find biang biang noodle videos',
          url: 'https://www.youtube.com/results?search_query=biang+biang+noodles+recipe',
          channel: 'Independent video creators',
          language: 'English or English-subtitled videos vary',
          note: 'The dough rest and slap-and-stretch motion are easier to learn by watching.'
        },
        {
          provider: 'Bilibili',
          kind: 'search',
          title: '在 Bilibili 搜索 biangbiang 面做法',
          url: 'https://search.bilibili.com/all?keyword=%E6%AF%94%E6%98%82%E6%AF%94%E6%98%82%E9%9D%A2',
          channel: 'Bilibili creators',
          language: 'Chinese; captions vary',
          note: 'Chinese-language visual reference.'
        }
      ]
    },
    restaurantSlugs: ['xian-restaurant'],
    variations: [
      {
        region: 'Xi’an',
        description: 'Usually served with chili flakes, garlic, vinegar and hot oil; some versions add tomato and egg.'
      },
      {
        region: 'Home-style',
        description: 'Cooks often add shredded cucumber, bean sprouts or a spoonful of braised meat.'
      }
    ],
    dietary: ['Contains gluten', 'Vegan-friendly if served without meat'],
    allergens: ['Gluten', 'Soy'],
    faq: [
      {
        q: 'What does biang biang mean?',
        a: 'It is an onomatopoeic name for the sound of noodles being slapped against a counter. The character is famously complex.'
      },
      {
        q: 'Are biang biang noodles spicy?',
        a: 'Mildly. The chili flakes and hot oil give aroma more than intense heat; you can ask for less chili.'
      },
      {
        q: 'Can I use a pasta machine?',
        a: 'You can, but the classic texture comes from hand-stretching. A rolling pin and a little patience are enough.'
      }
    ],
    updatedAt: '2026-12-07',
    dataStatus: 'seed'
  },
  {
    slug: 'roujiamo',
    name: 'Roujiamo',
    nameZh: '肉夹馍',
    pinyin: 'Ròujiāmó',
    literal: 'meat sandwiched in bread',
    aliases: ['Rou jia mo', 'Chinese meat sandwich'],
    originProvince: 'shaanxi',
    originCity: 'xian',
    type: 'Street food',
    flavor: ['Braised', 'Savory', 'Slightly sweet'],
    spiceLevel: 1,
    intro: [
      'Roujiamo is Xi’an’s answer to a sandwich: a warm, flaky flatbread split open and filled with finely chopped braised pork or beef. The meat is cooked in a dark, aromatic master sauce until it collapses, then moistened with a spoonful of the braising liquid.',
      'It is a snack, not a sit-down meal. The best versions are made to order, with the bread crisp at the edges and the filling juicy enough to soak in without turning the bread soggy.'
    ],
    story: [
      'The dish is often called “Chinese hamburger,” but the bread is closer to a flatbread than a bun. It is strongly associated with Xi’an and the surrounding Shaanxi region.',
      'Pork is the most common filling; beef and lamb versions are also common, especially in halal shops. The braising liquid is often reused and topped up over time, like a master stock.'
    ],
    heroImage: '/images/roujiamo.jpg',
    heroAlt: 'A roujiamo flatbread filled with braised meat',
    heroCreditFile: 'roujiamo.jpg',
    restaurantSlugs: ['fan-ji-la-zhi-rou', 'xian-restaurant'],
    variations: [
      {
        region: 'Xi’an',
        description: 'Pork braised in a soy-and-spice master sauce, served in a wheat flatbread.'
      },
      {
        region: 'Halal',
        description: 'Beef or lamb replaces pork; common in the Muslim Quarter.'
      }
    ],
    dietary: ['Contains meat', 'Contains gluten'],
    allergens: ['Gluten', 'Soy'],
    faq: [
      {
        q: 'Is roujiamo spicy?',
        a: 'Usually not. The flavor is savory, slightly sweet and aromatic rather than hot. Some shops offer chili sauce on the side.'
      },
      {
        q: 'What meat is in roujiamo?',
        a: 'Most often pork, braised until tender. Halal versions use beef or lamb.'
      },
      {
        q: 'Is it a full meal?',
        a: 'It is a snack. Order one with liangpi or a bowl of noodles for a full meal.'
      }
    ],
    updatedAt: '2026-12-07',
    dataStatus: 'seed'
  },
  {
    slug: 'liangpi',
    name: 'Liangpi',
    nameZh: '凉皮',
    pinyin: 'Liángpí',
    literal: 'cold skin noodles',
    aliases: ['Liang pi', 'Cold skin noodles'],
    originProvince: 'shaanxi',
    originCity: 'xian',
    type: 'Cold noodles',
    flavor: ['Sour', 'Spicy', 'Sesame'],
    spiceLevel: 2,
    intro: [
      'Liangpi are cool, slippery noodles made from wheat or rice starch, dressed with black vinegar, chili oil, garlic water and sesame paste. They are a summer staple and a common companion to roujiamo.',
      'The texture is the appeal: bouncy, slightly chewy and cold enough to cut through rich food. The sauce should be tart and fragrant, not just hot.'
    ],
    story: [
      'Liangpi is eaten across northwest China, with different starch bases and names. In Xi’an, wheat starch is common; in other regions, rice or mung bean starch may be used.',
      'Street stalls often sell it alongside roujiamo and cold noodles, making it a cheap, fast lunch.'
    ],
    heroImage: '/images/liangpi.jpg',
    heroAlt: 'Cold liangpi noodles with chili oil and cilantro',
    heroCreditFile: 'liangpi.jpg',
    restaurantSlugs: ['wei-jia-liang-pi'],
    variations: [
      {
        region: 'Xi’an',
        description: 'Wheat starch noodles with vinegar, chili oil, garlic and sesame paste.'
      },
      {
        region: 'Shaanxi villages',
        description: 'Sometimes served with gluten cubes, cucumber and bean sprouts.'
      }
    ],
    dietary: ['Contains gluten', 'Contains sesame', 'Vegetarian-friendly'],
    allergens: ['Gluten', 'Sesame', 'Peanut'],
    faq: [
      {
        q: 'Is liangpi gluten-free?',
        a: 'Usually not. Wheat starch can contain gluten, and the dish often includes wheat gluten cubes. Ask before ordering if you need strict gluten-free food.'
      },
      {
        q: 'Is liangpi served cold?',
        a: 'Yes. It is a cold noodle dish, which makes it popular in summer.'
      },
      {
        q: 'What does it taste like?',
        a: 'Sour, garlicky and slightly spicy, with a sesame richness. The noodles are springy and cool.'
      }
    ],
    updatedAt: '2026-12-07',
    dataStatus: 'seed'
  },
  {
    slug: 'yangrou-paomo',
    name: 'Yangrou Paomo',
    nameZh: '羊肉泡馍',
    pinyin: 'Yángròu pàomó',
    literal: 'lamb soaked bread',
    aliases: ['Yang rou pao mo', 'Lamb paomo'],
    originProvince: 'shaanxi',
    originCity: 'xian',
    type: 'Soup',
    flavor: ['Lamb', 'Savory', 'Peppery'],
    spiceLevel: 1,
    intro: [
      'Yangrou paomo is a Xi’an comfort food: a bowl of rich lamb broth with hand-torn flatbread, vermicelli and sliced lamb. The bread is torn into small pieces before serving so it soaks up the broth without turning to mush.',
      'It is a slow meal. The broth is usually milky and peppery, and the pleasure comes from the texture of the bread, the tenderness of the lamb and a spoonful of chili sauce on the side.'
    ],
    story: [
      'The dish is strongly associated with Xi’an’s Muslim community and is a staple in the city’s halal restaurants. It is often eaten for breakfast or lunch.',
      'Traditionally, diners tear the bread themselves; some restaurants still expect you to do this before handing the bowl back to the kitchen.'
    ],
    heroImage: '/images/yangrou-paomo.jpg',
    heroAlt: 'A bowl of lamb paomo with torn bread',
    heroCreditFile: 'yangrou-paomo.jpg',
    restaurantSlugs: ['lao-sun-jia'],
    variations: [
      {
        region: 'Xi’an',
        description: 'Lamb broth with torn flatbread, vermicelli and sliced lamb; served with pickled garlic.'
      },
      {
        region: 'Beef version',
        description: 'Some shops use beef instead of lamb for a milder flavor.'
      }
    ],
    dietary: ['Contains lamb', 'Contains gluten'],
    allergens: ['Gluten'],
    faq: [
      {
        q: 'Do I have to tear the bread myself?',
        a: 'Often yes. Tear it into small, even pieces so it soaks evenly. Some restaurants will do it for you if you ask.'
      },
      {
        q: 'Is paomo spicy?',
        a: 'Not usually. The broth is peppery and savory; chili sauce is served on the side.'
      },
      {
        q: 'When do people eat it?',
        a: 'It is common for breakfast and lunch, especially in colder months.'
      }
    ],
    updatedAt: '2026-12-07',
    dataStatus: 'seed'
  },
  {
    slug: 'har-gow',
    name: 'Har Gow',
    nameZh: '虾饺',
    pinyin: 'Xiā jiǎo',
    literal: 'shrimp dumpling',
    aliases: ['Har gow', 'Shrimp dumplings'],
    originProvince: 'guangdong',
    originCity: 'guangzhou',
    type: 'Dim sum',
    flavor: ['Shrimp', 'Fresh', 'Savory'],
    spiceLevel: 0,
    intro: [
      'Har gow is the benchmark of a dim sum kitchen: a translucent wheat-starch wrapper pleated around a filling of shrimp, bamboo shoot and a little pork fat. The wrapper should be thin but strong, the filling springy and sweet.',
      'Order it first. If the har gow is good, the rest of the meal is usually in good hands.'
    ],
    story: [
      'Har gow originated in Guangzhou and became one of the “four heavenly kings” of Cantonese dim sum, along with siu mai, char siu bao and egg tarts.',
      'The pleats are a mark of skill; a good har gow has at least ten, with a wrapper that stays intact after steaming.'
    ],
    heroImage: '/images/har-gow.jpg',
    heroAlt: 'Three translucent shrimp dumplings in a bamboo steamer',
    heroCreditFile: 'har-gow.jpg',
    restaurantSlugs: ['guangzhou-restaurant', 'tao-tao-ju', 'dian-dou-de'],
    variations: [
      {
        region: 'Guangzhou',
        description: 'Shrimp, bamboo shoot and a little pork fat, wrapped in a pleated wheat-starch skin.'
      },
      {
        region: 'Modern dim sum',
        description: 'Some kitchens add scallop or truffle; the classic version remains the standard.'
      }
    ],
    dietary: ['Contains shrimp', 'Contains wheat starch'],
    allergens: ['Shellfish', 'Wheat'],
    faq: [
      {
        q: 'What is inside har gow?',
        a: 'Usually shrimp, bamboo shoot and a small amount of pork fat. Some versions add scallion or ginger.'
      },
      {
        q: 'Is har gow gluten-free?',
        a: 'The wrapper is made from wheat starch, which may contain gluten. It is not a safe choice for a strict gluten-free diet without confirmation.'
      },
      {
        q: 'How many pieces come in an order?',
        a: 'Usually three or four. At dim sum, share several baskets rather than ordering one per person.'
      }
    ],
    updatedAt: '2026-12-07',
    dataStatus: 'seed'
  },
  {
    slug: 'siu-mai',
    name: 'Siu Mai',
    nameZh: '烧卖',
    pinyin: 'Shāomài',
    literal: 'cooked and sold',
    aliases: ['Shao mai', 'Pork and shrimp dumplings'],
    originProvince: 'guangdong',
    originCity: 'guangzhou',
    type: 'Dim sum',
    flavor: ['Pork', 'Shrimp', 'Savory'],
    spiceLevel: 0,
    intro: [
      'Siu mai is a open-topped dumpling of pork, shrimp and mushroom, wrapped in a thin yellow wheat wrapper and steamed. It is one of the most ordered dim sum dishes, and one of the easiest to judge.',
      'A good siu mai is juicy but not greasy, with a springy texture and a visible piece of shrimp or carrot on top. It should taste of pork and shellfish, not just salt.'
    ],
    story: [
      'Siu mai exists in many regional forms across China, but the Cantonese version is typically pork-and-shrimp based and served in bamboo steamers.',
      'Along with har gow, char siu bao and egg tarts, it is one of the core dim sum dishes that define a teahouse menu.'
    ],
    heroImage: '/images/siu-mai.jpg',
    heroAlt: 'Open-topped pork and shrimp siu mai in a bamboo steamer',
    heroCreditFile: 'siu-mai.jpg',
    restaurantSlugs: ['guangzhou-restaurant', 'tao-tao-ju', 'dian-dou-de'],
    variations: [
      {
        region: 'Guangzhou',
        description: 'Pork and shrimp, often topped with carrot or a piece of shrimp.'
      },
      {
        region: 'Other regions',
        description: 'Some versions use sticky rice or lamb; the Cantonese pork version is the dim sum standard.'
      }
    ],
    dietary: ['Contains pork', 'Contains shrimp', 'Contains gluten'],
    allergens: ['Shellfish', 'Gluten', 'Soy'],
    faq: [
      {
        q: 'What is siu mai made of?',
        a: 'Usually pork, shrimp, mushroom and seasonings, wrapped in a thin wheat wrapper. Some versions add water chestnut for crunch.'
      },
      {
        q: 'Is siu mai the same as shumai?',
        a: 'Yes. “Siu mai” is the Cantonese pronunciation; “shumai” is the Japanese transliteration. The dumpling is similar but not identical.'
      },
      {
        q: 'Is siu mai gluten-free?',
        a: 'No, the wrapper is wheat-based. It is not suitable for a strict gluten-free diet.'
      }
    ],
    updatedAt: '2026-12-07',
    dataStatus: 'seed'
  },
  {
    slug: 'roast-goose',
    name: 'Cantonese Roast Goose',
    nameZh: '烧鹅',
    pinyin: 'Shāo é',
    literal: 'roast goose',
    aliases: ['Shao e', 'Roast goose'],
    originProvince: 'guangdong',
    originCity: 'guangzhou',
    type: 'Roast',
    flavor: ['Crispy', 'Rich', 'Savory'],
    spiceLevel: 0,
    intro: [
      'Cantonese roast goose is a restaurant centerpiece: lacquered skin, dark rich meat and a thin layer of fat that renders into the sauce. It is usually ordered by weight or as a plate with rice.',
      'The best versions have crisp skin, juicy meat and a faint sweetness from maltose and soy. Ask for a mix of breast and leg if you want both lean meat and fat.'
    ],
    story: [
      'Roast goose is especially associated with Guangzhou and the Pearl River Delta. It is often sold in dedicated roast-meat shops, hanging in the window alongside char siu and roast duck.',
      'The birds are typically marinated, air-dried and roasted until the skin blisters. The result is richer and gamier than roast duck.'
    ],
    heroImage: '/images/roast-goose.jpg',
    heroAlt: 'Sliced Cantonese roast goose with crisp skin',
    heroCreditFile: 'roast-goose.jpg',
    restaurantSlugs: ['bing-sheng', 'guangzhou-restaurant'],
    variations: [
      {
        region: 'Guangzhou',
        description: 'Lacquered skin, rich meat and a soy-maltose glaze; often served with rice or noodles.'
      },
      {
        region: 'Hong Kong',
        description: 'Similar roasting style, often served with plum sauce or hoisin.'
      }
    ],
    dietary: ['Contains goose', 'Contains soy'],
    allergens: ['Soy'],
    faq: [
      {
        q: 'Is roast goose the same as roast duck?',
        a: 'No. Goose is larger, richer and gamier, with a thicker layer of fat. The roasting technique is similar.'
      },
      {
        q: 'How should I order it?',
        a: 'Ask for a small plate with rice, or a mixed plate with char siu. If you are eating alone, a quarter portion is usually enough.'
      },
      {
        q: 'Is the skin supposed to be crispy?',
        a: 'Yes. The best roast goose has blistered, crisp skin and juicy meat underneath.'
      }
    ],
    updatedAt: '2026-12-07',
    dataStatus: 'seed'
  },
  {
    slug: 'wonton-noodles',
    name: 'Wonton Noodles',
    nameZh: '云吞面',
    pinyin: 'Yúntūn miàn',
    literal: 'wonton noodles',
    aliases: ['Wonton mee', 'Yun tun mian'],
    originProvince: 'guangdong',
    originCity: 'guangzhou',
    type: 'Noodles',
    flavor: ['Shrimp', 'Savory', 'Springy'],
    spiceLevel: 0,
    intro: [
      'Wonton noodles is a Cantonese classic: thin, springy egg noodles in a clear shrimp-and-pork broth, topped with plump wontons and a few greens. It is a simple dish that depends on the quality of the broth and the texture of the noodles.',
      'In Guangzhou, it is often eaten for breakfast or a late snack. The best versions are light, savory and clean-tasting, with no heavy sauce.',
      'Ordering is a study in shorthand: “dry” means noodles with a little sauce and no soup, while the standard bowl arrives with broth. Ask for extra wontons or a mix of wonton and beef brisket. The noodles should be cooked to a firm bite and rinsed of their alkaline edge; a cloudy broth usually means the kitchen is cutting corners.'
    ],
    story: [
      'The dish is common across Guangdong and Hong Kong. The noodles are traditionally made with egg and lye water, which gives them their distinctive bite.',
      'Wontons are usually filled with shrimp and pork, wrapped thinly and cooked separately from the noodles so the broth stays clear.'
    ],
    heroImage: '/images/wonton-noodles.jpg',
    heroAlt: 'A bowl of wonton noodles with shrimp wontons and greens',
    heroCreditFile: 'wonton-noodles.jpg',
    recipe: {
      servings: '2',
      prepTime: '25 min',
      cookTime: '15 min',
      difficulty: 'Medium',
      ingredients: [
        {
          item: 'Raw shrimp, peeled and chopped',
          itemZh: '虾仁',
          metric: '200 g',
          imperial: '7 oz',
          note: 'Keep some pieces chunky'
        },
        {
          item: 'Pork mince',
          itemZh: '猪肉末',
          metric: '100 g',
          imperial: '3.5 oz'
        },
        {
          item: 'Wonton wrappers',
          itemZh: '云吞皮',
          metric: '20',
          imperial: '20'
        },
        {
          item: 'Light soy sauce',
          itemZh: '生抽',
          metric: '1 tsp',
          imperial: '1 tsp'
        },
        {
          item: 'Sesame oil',
          itemZh: '香油',
          metric: '1 tsp',
          imperial: '1 tsp'
        },
        {
          item: 'Cornstarch',
          itemZh: '玉米淀粉',
          metric: '1 tsp',
          imperial: '1 tsp'
        },
        {
          item: 'Spring onion, sliced',
          itemZh: '葱花',
          metric: '1',
          imperial: '1'
        },
        {
          item: 'Thin egg noodles',
          itemZh: '细蛋面',
          metric: '200 g',
          imperial: '7 oz'
        },
        {
          item: 'Chicken stock',
          itemZh: '鸡汤',
          metric: '1 L',
          imperial: '4 cups'
        },
        {
          item: 'Bok choy',
          itemZh: '小白菜',
          metric: '1 handful',
          imperial: '1 handful'
        },
        {
          item: 'White pepper',
          itemZh: '白胡椒',
          metric: '1 pinch',
          imperial: '1 pinch'
        }
      ],
      equipment: ['Mixing bowl', 'Large pot', 'Slotted spoon', 'Soup bowls'],
      steps: [
        {
          title: 'Make the filling',
          body: 'Mix the shrimp, pork, soy sauce, sesame oil, cornstarch and spring onion. Stir in one direction until sticky.'
        },
        {
          title: 'Wrap the wontons',
          body: 'Place a teaspoon of filling in the center of each wrapper. Wet the edges and fold into a triangle, then pinch the corners together. Do not overfill.'
        },
        {
          title: 'Prepare the broth',
          body: 'Bring the chicken stock to a gentle simmer. Season with a pinch of salt and white pepper. Keep hot.'
        },
        {
          title: 'Cook the wontons',
          body: 'Bring a separate pot of water to a boil. Add the wontons and cook for 3–4 minutes, until they float and the filling is cooked through. Remove with a slotted spoon.'
        },
        {
          title: 'Cook the noodles',
          body: 'Boil the noodles according to the package directions, then drain. Blanch the bok choy in the same pot for 30 seconds.'
        },
        {
          title: 'Assemble',
          body: 'Divide the noodles between bowls. Add the hot broth, wontons and greens. Finish with a little sesame oil and white pepper.'
        }
      ],
      tips: [
        'Cook wontons in water, not broth, so the broth stays clear.',
        'Do not overfill the wrappers; they will burst in the water.',
        'The noodles should be springy. Taste one before draining the whole pot.'
      ],
      testedBy: 'Draft — not yet kitchen-tested',
      testDate: 'Pending',
      videos: [
        {
          provider: 'YouTube',
          kind: 'search',
          title: 'Find wonton noodle recipe videos',
          url: 'https://www.youtube.com/results?search_query=wonton+noodles+recipe+Cantonese',
          channel: 'Independent video creators',
          language: 'English or English-subtitled videos vary',
          note: 'Watch how the wrappers are folded and how the broth is kept clear.'
        },
        {
          provider: 'Bilibili',
          kind: 'search',
          title: '在 Bilibili 搜索云吞面做法',
          url: 'https://search.bilibili.com/all?keyword=%E4%BA%91%E5%90%9E%E9%9D%A2',
          channel: 'Bilibili creators',
          language: 'Chinese; captions vary',
          note: 'Chinese-language visual reference.'
        }
      ]
    },
    restaurantSlugs: ['tao-tao-ju', 'guangzhou-restaurant'],
    variations: [
      {
        region: 'Guangzhou',
        description: 'Clear shrimp-and-pork broth, thin egg noodles and shrimp wontons.'
      },
      {
        region: 'Hong Kong',
        description: 'Similar, often with a stronger dried-flounder note in the broth.'
      }
    ],
    dietary: ['Contains shrimp', 'Contains pork', 'Contains gluten', 'Contains egg'],
    allergens: ['Shellfish', 'Gluten', 'Egg', 'Soy'],
    faq: [
      {
        q: 'What makes wonton noodles different from ramen?',
        a: 'The broth is lighter and clearer, the noodles are thinner and more springy, and the toppings are shrimp wontons rather than pork belly or soft-boiled egg.'
      },
      {
        q: 'Can I use frozen wontons?',
        a: 'Yes. Use good-quality frozen shrimp wontons and focus on the broth and noodles.'
      },
      {
        q: 'Is wonton noodles spicy?',
        a: 'No. It is a mild, savory dish. Chili oil is sometimes offered on the side.'
      }
    ],
    updatedAt: '2026-12-07',
    dataStatus: 'seed'
  },
  {
    slug: 'char-siu',
    name: 'Char Siu',
    nameZh: '叉烧',
    pinyin: 'Chā shāo',
    literal: 'fork-roasted pork',
    aliases: ['Charsiu', 'Cantonese BBQ pork'],
    originProvince: 'guangdong',
    originCity: 'guangzhou',
    type: 'Roast',
    flavor: ['Sweet', 'Savory', 'Caramelized'],
    spiceLevel: 0,
    intro: [
      'Char siu is Cantonese barbecue pork: pork shoulder or belly marinated in soy, honey, hoisin and fermented bean curd, then roasted until the edges caramelize and char. The result is sweet, salty and glossy.',
      'It is sold in roast-meat shops and served in rice bowls, noodles and buns. The best pieces have a mix of lean meat and fat, with a sticky, lacquered crust.'
    ],
    story: [
      'The name means “fork-roasted,” referring to the long forks used to hang the meat in the oven. Char siu is one of the foundations of Cantonese roast-meat culture.',
      'It appears in char siu bao, wonton noodle soup, rice plates and fried rice. Each shop guards its marinade and roasting technique.'
    ],
    heroImage: '/images/char-siu.jpg',
    heroAlt: 'Slices of glossy red Cantonese char siu pork',
    heroCreditFile: 'char-siu.jpg',
    restaurantSlugs: ['bing-sheng', 'guangzhou-restaurant'],
    variations: [
      {
        region: 'Guangzhou',
        description: 'Sweet-savory marinade, lacquered edges and a mix of lean and fatty pork.'
      },
      {
        region: 'Hong Kong',
        description: 'Often slightly sweeter and served with rice or noodles; also common in baked buns.'
      }
    ],
    dietary: ['Contains pork'],
    allergens: ['Soy', 'Gluten'],
    faq: [
      {
        q: 'What cut of pork is used for char siu?',
        a: 'Shoulder, belly or collar. Shoulder is leaner; belly is richer and more succulent.'
      },
      {
        q: 'Why is char siu red?',
        a: 'The color comes from marinade ingredients and sometimes food coloring. Traditional versions can be darker and less neon.'
      },
      {
        q: 'Is char siu served hot?',
        a: 'Usually warm, freshly sliced from the roast. It is also used cold in buns and noodles.'
      }
    ],
    updatedAt: '2026-12-07',
    dataStatus: 'seed'
  },
  {
    slug: 'peking-duck',
    name: 'Peking Duck',
    nameZh: '北京烤鸭',
    pinyin: 'Běijīng kǎoyā',
    literal: 'Beijing roast duck',
    aliases: ['Beijing roast duck', 'Peking roast duck'],
    originProvince: 'beijing',
    originCity: 'beijing',
    type: 'Roast',
    flavor: ['Savory', 'Rich', 'Crisp', 'Sweet'],
    spiceLevel: 0,
    intro: [
      'Peking duck is a restaurant ritual built around one bird. The duck is air-dried, glazed and roasted until the skin turns mahogany and glassy, then carved at the table into thin slices. Diners wrap the skin and meat in thin pancakes with scallion, cucumber and sweet bean sauce.',
      'The skin is the first measure of the meal. It should shatter rather than chew, with a layer of soft fat underneath and meat that stays moist. Many restaurants serve the first slices with sugar alone so the crackle and aroma are not hidden by sauce.',
      'Ordering is straightforward but portioning matters. A whole duck is comfortable for three or four people with side dishes; two hungry diners can finish one, but will have little room for anything else. Ask whether the duck must be reserved with the table, and whether the carcass can be made into soup.'
    ],
    story: [
      'Roast duck has been associated with Beijing since the imperial courts of the Ming and Qing dynasties, when specialist ovens and breeds were developed for the palace and wealthy households. The modern English name comes from the old romanization of Beijing, not from a different dish.',
      'Two roasting schools dominate the old restaurants. Hanging-oven ducks are roasted over fruitwood with the bird suspended, giving a smoky aroma and very crisp skin. Closed-oven ducks are cooked in a sealed brick oven, producing a gentler roast. Newer restaurants often dry-age the duck and separate the skin from the flesh with air before roasting.'
    ],
    heroImage: '/images/beijing-city.jpg',
    heroAlt: 'A chef carving a whole Peking duck at a Beijing restaurant',
    heroCreditFile: 'beijing-city.jpg',
    restaurantSlugs: [],
    variations: [
      {
        region: 'Beijing',
        description: 'Thin pancakes, scallion, cucumber and sweet bean sauce; skin may be served first with sugar.'
      },
      {
        region: 'Guangdong',
        description: 'Cantonese roast duck uses a different glaze and is often served with plum sauce and rice, not pancakes.'
      },
      {
        region: 'Sichuan',
        description: 'Zhangcha duck is tea-smoked and then deep-fried, with a very different crisp, smoky skin.'
      }
    ],
    dietary: ['Contains duck', 'Gluten in pancakes'],
    allergens: ['Gluten', 'Soy', 'Sesame'],
    faq: [
      {
        q: 'Is Peking duck the same as Cantonese roast duck?',
        a: 'No. Peking duck is a specific Beijing roasting tradition served with pancakes and sweet bean sauce. Cantonese roast duck is a different bird, glaze and meal.'
      },
      {
        q: 'How much duck should I order?',
        a: 'One whole duck suits three or four people with side dishes. Two people can share one if duck is the main event.'
      },
      {
        q: 'What is the first slice eaten with?',
        a: 'Often a small dish of sugar, so the crisp skin can be tasted before the sauce and pancakes arrive.'
      }
    ],
    updatedAt: '2026-12-08',
    dataStatus: 'editorial'
  },
  {
    slug: 'jianbing',
    name: 'Jianbing',
    nameZh: '煎饼',
    pinyin: 'Jiānbing',
    literal: 'pan-fried pancake',
    aliases: ['Jianbing guozi', 'Jianbing guo zi'],
    originProvince: 'tianjin',
    originCity: 'tianjin',
    type: 'Breakfast',
    flavor: ['Savory', 'Crisp', 'Salty', 'Slightly sour'],
    spiceLevel: 1,
    intro: [
      'Jianbing is a northern Chinese breakfast crepe made to order on a round griddle. A thin batter is spread into a circle, an egg is cracked over it, and scallion, cilantro, sesame, sauce and chili are added before a crisp cracker or fried dough stick is folded inside.',
      'The Tianjin version, called jianbing guozi, is the benchmark. The batter is built on mung bean flour, the filling is a crisp baocui or youtiao, and the seasonings are sweet bean sauce, fermented bean paste and chili. Lettuce, sausage and cheese belong to other cities, not to the traditional Tianjin recipe.',
      'It is food to eat immediately. The crepe is soft and slightly sour, the egg is just set, and the cracker should still snap when you bite. Ask for less sauce or no chili if you want to taste the bean batter; ask for extra crisp if you want more texture.'
    ],
    story: [
      'Thin grain crepes are an old northern Chinese staple, but the modern jianbing guozi is tied to Tianjin and the canal-port culture that made wheat, mung beans and fried dough everyday foods. Vendors cooked at dawn for workers who needed something hot and portable.',
      'The dish has since spread to Beijing, Shanghai and overseas, changing with each city. Outside Tianjin, the batter may be all wheat, the cracker may be a fried wonton wrapper, and the fillings can be much more elaborate. That is fine as street food, but it is a different sandwich.'
    ],
    heroImage: '/images/tianjin-city.jpg',
    heroAlt: 'Jianbing guozi folded around a crisp youtiao on a plate',
    heroCreditFile: 'tianjin-city.jpg',
    restaurantSlugs: [],
    variations: [
      {
        region: 'Tianjin',
        description: 'Mung-bean batter, egg, scallion, bean sauces and a crisp baocui or youtiao; no lettuce.'
      },
      {
        region: 'Shandong',
        description: 'Thicker wheat crepe with scallion and sometimes a brush of fermented bean paste.'
      },
      {
        region: 'Overseas',
        description: 'Often wheat-based and filled with lettuce, cheese, sausage or hash browns; convenient but not traditional.'
      }
    ],
    dietary: ['Contains egg', 'Contains gluten'],
    allergens: ['Gluten', 'Soy', 'Egg', 'Sesame'],
    faq: [
      {
        q: 'What is the difference between jianbing and jianbing guozi?',
        a: 'Jianbing is the general crepe. Jianbing guozi is the Tianjin version with a crisp fried dough filling and a specific set of sauces.'
      },
      {
        q: 'Why is there no lettuce in the Tianjin version?',
        a: 'The traditional recipe keeps the filling to egg, scallion, sauce and crisp dough. Lettuce is a later addition from other cities.'
      },
      {
        q: 'Can I order it without chili?',
        a: 'Yes. Say “bù yào là” (不要辣) or point to the chili and shake your head before the vendor spreads it.'
      }
    ],
    updatedAt: '2026-12-08',
    dataStatus: 'editorial'
  },
  {
    slug: 'donkey-burger',
    name: 'Donkey Burger',
    nameZh: '驴肉火烧',
    pinyin: 'Lǘròu huǒshāo',
    literal: 'donkey-meat fire cake',
    aliases: ['Donkey meat sandwich', 'Lvrou huoshao'],
    originProvince: 'hebei',
    originCity: 'shijiazhuang',
    type: 'Sandwich',
    flavor: ['Savory', 'Rich', 'Crisp', 'Salty'],
    spiceLevel: 1,
    intro: [
      'A donkey burger is a Hebei sandwich: a flaky wheat flatbread split open and packed with thinly sliced braised donkey meat. The bread is crisp on the outside and layered inside, while the meat is served warm with a little braising liquid so the filling does not taste dry.',
      'There are two main styles. Hejian-style huoshao is long and rectangular, with a very crisp crust. Baoding-style is round, softer and more layered. Both use donkey meat braised with soy, star anise, cinnamon and ginger; some shops add green pepper, chili oil or a little tendon for richness.',
      'Donkey meat is lean, fine-grained and slightly sweet, closer to beef than to pork. Ask for lean (瘦) or mixed (肥瘦) if the shop offers a choice. Eat it hot, with both hands, and expect the crisp layers to shed crumbs.'
    ],
    story: [
      'Donkey meat has a long history in northern China as a practical, affordable meat, and Hebei remains its stronghold. The saying “天上龙肉，地下驴肉” — dragon meat in heaven, donkey meat on earth — is repeated by shops as a boast about its tenderness.',
      'Hejian and Baoding both claim the best version, and the argument is really about bread. Hejian favors a long, crisp bake; Baoding favors a round, layered one. Outside Hebei, the sandwich is less common, and some vendors substitute horse meat without saying so.'
    ],
    heroImage: '/images/shijiazhuang-city.jpg',
    heroAlt: 'Donkey burgers in Hejian-style flatbread',
    heroCreditFile: 'shijiazhuang-city.jpg',
    restaurantSlugs: [],
    variations: [
      {
        region: 'Hejian',
        description: 'Long rectangular bread with a very crisp, flaky crust and sliced braised donkey meat.'
      },
      {
        region: 'Baoding',
        description: 'Round, softer layered bread; the meat is often chopped and mixed with a little braising sauce.'
      },
      {
        region: 'Beijing',
        description: 'Often served with green pepper and chili oil, a livelier but less traditional filling.'
      }
    ],
    dietary: ['Contains donkey meat', 'Contains gluten'],
    allergens: ['Gluten', 'Soy'],
    faq: [
      {
        q: 'What does donkey meat taste like?',
        a: 'Lean, fine-grained and mildly sweet, with a texture somewhere between beef and venison. Good versions are tender, not dry.'
      },
      {
        q: 'What is the difference between Hejian and Baoding styles?',
        a: 'Hejian uses a long, very crisp bread. Baoding uses a round, softer, layered bread. The meat seasoning also varies by shop.'
      },
      {
        q: 'Is the sandwich served hot?',
        a: 'Yes. The bread is usually reheated and the meat warmed in braising liquid before assembly.'
      }
    ],
    updatedAt: '2026-12-08',
    dataStatus: 'editorial'
  },
  {
    slug: 'knife-cut-noodles',
    name: 'Knife-Cut Noodles',
    nameZh: '刀削面',
    pinyin: 'Dāoxiāomiàn',
    literal: 'knife-shaved noodles',
    aliases: ['Daoxiao mian', 'Knife-shaved noodles'],
    originProvince: 'shanxi',
    originCity: 'taiyuan',
    type: 'Noodles',
    flavor: ['Savory', 'Chewy', 'Slightly sour', 'Meaty'],
    spiceLevel: 2,
    intro: [
      'Knife-cut noodles are made from a firm block of wheat dough held in one hand while the cook shaves crescent-shaped strips directly into boiling water with a curved blade. The strips are thick in the middle and thin at the edges, so each bowl mixes a dense chew with quick-cooked tenderness.',
      'The classic Taiyuan bowl is dressed with a dark braised meat sauce or a tomato-egg topping, then finished with Shanxi aged vinegar and chili oil. The vinegar is not optional: it cuts the fat and gives the wheat a sharper, cleaner finish.',
      'Watch the cook before you order. The angle of the blade and the rhythm of the shave determine whether the noodles are ragged or even. Ask for the topping you want, mix the vinegar in a little at a time, and add chili only after the first few bites.'
    ],
    story: [
      'Shanxi is a dry, wheat-growing province with one of China’s deepest noodle traditions. Knife-shaving is one of several techniques — hand-pulling, rolling, pressing and cutting — that developed to make wheat dough interesting without relying on rice.',
      'A popular legend credits a cook who had no rolling pin and used a blade to shave dough into a pot. The story is less important than the technique: the dough must be stiff enough to hold its shape, and the water must stay at a rolling boil so the strips do not clump.'
    ],
    heroImage: '/images/taiyuan-city.jpg',
    heroAlt: 'A bowl of sliced Shanxi noodles with vegetables and dark vinegar',
    heroCreditFile: 'taiyuan-city.jpg',
    restaurantSlugs: [],
    variations: [
      {
        region: 'Taiyuan',
        description: 'Braised beef or tomato-egg topping with aged vinegar and chili oil.'
      },
      {
        region: 'Datong',
        description: 'More often served with mutton broth and a stronger vinegar finish.'
      },
      {
        region: 'Pingyao',
        description: 'A tourist-friendly version with rich beef sauce, often sold alongside other Shanxi wheat snacks.'
      }
    ],
    dietary: ['Contains gluten', 'May contain beef'],
    allergens: ['Gluten', 'Soy', 'Egg'],
    faq: [
      {
        q: 'How are knife-cut noodles different from hand-pulled noodles?',
        a: 'Hand-pulled noodles are stretched into long strands. Knife-cut noodles are shaved from a dough block into short, thick crescents with a chewier center.'
      },
      {
        q: 'Which topping should I order?',
        a: 'The braised beef is the most typical. Tomato-egg is milder and vegetarian-friendly; mutton is common in the north of the province.'
      },
      {
        q: 'Are they spicy?',
        a: 'The noodles are not; the chili oil is. Add it gradually and use the vinegar to balance the heat.'
      }
    ],
    updatedAt: '2026-12-08',
    dataStatus: 'editorial'
  },
  {
    slug: 'hot-dry-noodles',
    name: 'Hot Dry Noodles',
    nameZh: '热干面',
    pinyin: 'Rè gān miàn',
    literal: 'hot dry noodles',
    aliases: ['Wuhan hot dry noodles', 'Reganmian'],
    originProvince: 'hubei',
    originCity: 'wuhan',
    type: 'Noodles',
    flavor: ['Sesame', 'Savory', 'Salty', 'Slightly spicy'],
    spiceLevel: 2,
    intro: [
      'Hot dry noodles are Wuhan’s breakfast icon: alkaline wheat noodles tossed with sesame paste, soy sauce, chili oil, pickles and scallion. There is no broth in the bowl, so the sauce clings to every strand and the texture stays firm.',
      'The name is literal. The noodles are par-cooked, cooled and lightly oiled, then dipped back into boiling water to reheat before serving. Sesame paste is loosened with water or oil until it coats rather than clumps. A good bowl is nutty, salty and just rich enough to need pickles.',
      'Mix immediately and thoroughly. The sauce sits on top when the bowl arrives; if you wait, the noodles cool and the paste tightens. Ask for less chili or extra pickles, and pair the bowl with sweet rice wine or soy milk if you want a classic Wuhan breakfast.'
    ],
    story: [
      'The dish is usually traced to 1930s Hankou, where a noodle vendor adapted leftover noodles by reheating them and dressing them with sesame paste. The story varies, but the result fit the city’s port-worker schedule: fast, cheap, portable and filling.',
      'Wuhan has three historical towns — Hankou, Hanyang and Wuchang — and each has its own breakfast loyalties. Hot dry noodles are sold everywhere from street stalls to chains, but the best versions still depend on fresh noodles, loose sesame paste and a heavy hand with pickles.'
    ],
    heroImage: '/images/wuhan-city.jpg',
    heroAlt: 'A bowl of Wuhan hot dry noodles with sesame paste and scallion',
    heroCreditFile: 'wuhan-city.jpg',
    restaurantSlugs: [],
    variations: [
      {
        region: 'Wuhan',
        description: 'Classic sesame-paste version with pickles, scallion and chili oil; no broth.'
      },
      {
        region: 'Hubei',
        description: 'Some towns add minced meat, dried shrimp or a spoonful of beef broth.'
      },
      {
        region: 'Overseas',
        description: 'Often made with peanut butter or tahini when Chinese sesame paste is unavailable; the flavor is close but sweeter.'
      }
    ],
    dietary: ['Contains gluten', 'Contains sesame'],
    allergens: ['Gluten', 'Sesame', 'Soy', 'Peanut'],
    faq: [
      {
        q: 'Why are they called dry noodles?',
        a: 'Because they are served without soup. The sauce is thick enough to coat the noodles, and any liquid comes only from the dressing.'
      },
      {
        q: 'How do I eat them?',
        a: 'Mix from the bottom immediately, lifting the noodles so the sesame paste spreads evenly. Add chili or vinegar after the first taste.'
      },
      {
        q: 'Are hot dry noodles breakfast food?',
        a: 'Yes. They are traditionally eaten in the morning, often standing at a stall or walking to work.'
      }
    ],
    updatedAt: '2026-12-08',
    dataStatus: 'editorial'
  },
  {
    slug: 'changsha-stinky-tofu',
    name: 'Changsha Stinky Tofu',
    nameZh: '长沙臭豆腐',
    pinyin: 'Chángshā chòu dòufu',
    literal: 'Changsha smelly tofu',
    aliases: ['Stinky tofu', 'Choudoufu', 'Changsha chou doufu'],
    originProvince: 'hunan',
    originCity: 'changsha',
    type: 'Street food',
    flavor: ['Fermented', 'Spicy', 'Crisp', 'Savory'],
    spiceLevel: 3,
    intro: [
      'Changsha stinky tofu is a block of fermented tofu with a dark, wrinkled crust and a soft, custardy center. It is deep-fried to order, then split and flooded with chili sauce, garlic water, pickled vegetables and scallion. The smell is forceful; the taste is milder, savory and distinctly fermented.',
      'The black color comes from the brine, not from burning or dye. Each producer guards a fermented marinade that may include vegetables, tea and other ingredients, and the exact recipe is part of the shop’s identity. Good tofu is crisp at the edges, juicy inside and not overwhelmingly sour.',
      'It is street food, so eat it from the paper box while it is hot. Ask for less chili if you are unsure, and use the pickles to reset your palate. A cup of sweet rice wine or soy milk is a common companion on a Changsha night-market crawl.'
    ],
    story: [
      'Hunan has a deep fermentation tradition, and stinky tofu fits the local love of strong flavors, chili and preserved vegetables. Changsha’s night markets turned it into a civic snack, sold from small stalls and famous snack houses rather than banquet tables.',
      'Versions exist across China. Shaoxing stinky tofu is often pale and softer; Taiwanese stinky tofu is frequently grilled or served with pickled cabbage; Changsha’s is known for its black crust and wet chili dressing. They share a fermentation process but not much else.'
    ],
    heroImage: '/images/changsha-city.jpg',
    heroAlt: 'Black Changsha stinky tofu on a red plate',
    heroCreditFile: 'changsha-city.jpg',
    restaurantSlugs: [],
    variations: [
      {
        region: 'Changsha',
        description: 'Black fermented tofu, deep-fried, split and dressed with chili, garlic water and pickles.'
      },
      {
        region: 'Shaoxing',
        description: 'Often paler and softer, with a stronger fermented aroma and a milder sauce.'
      },
      {
        region: 'Taiwan',
        description: 'Commonly grilled or braised and served with pickled cabbage; the texture is chewier.'
      }
    ],
    dietary: ['Vegetarian', 'Contains soy'],
    allergens: ['Soy', 'Gluten'],
    faq: [
      {
        q: 'Why is Changsha stinky tofu black?',
        a: 'The color comes from the fermented brine used to marinate the tofu, not from a sauce added after frying.'
      },
      {
        q: 'Is stinky tofu safe to eat?',
        a: 'It is a traditional fermented food sold widely in China. Choose busy stalls with fresh oil and good turnover, and avoid it if you are sensitive to fermented foods.'
      },
      {
        q: 'How spicy is it?',
        a: 'The tofu itself is mild; the chili sauce and garlic water provide the heat. Ask for less sauce if you want to taste the fermentation.'
      }
    ],
    updatedAt: '2026-12-08',
    dataStatus: 'editorial'
  },
  {
    slug: 'guilin-rice-noodles',
    name: 'Guilin Rice Noodles',
    nameZh: '桂林米粉',
    pinyin: 'Guìlín mǐfěn',
    literal: 'Guilin rice noodles',
    aliases: ['Guilin mifen', 'Guilin noodles'],
    originProvince: 'guangxi',
    originCity: 'guilin',
    type: 'Noodles',
    flavor: ['Savory', 'Beefy', 'Slightly sour', 'Crisp'],
    spiceLevel: 1,
    intro: [
      'Guilin rice noodles are round rice noodles served dry-tossed with braised beef, crisp pork, peanuts, pickled long beans, scallion and a spoonful of dark braising sauce. A small bowl of clear broth comes on the side, to be added only after the first few bites.',
      'The local order is “lucai fen” — braised meat noodles. The noodles are soft but springy, the beef is sliced thin, and the crisp pork adds a shattering texture. Mix everything from the bottom, then add chili oil and a little broth to loosen the bowl.',
      'This is breakfast food, and the best shops sell out before lunch. Look for a counter with several meats, a pot of braising sauce and a stack of bowls rather than a glossy menu. Ask for extra peanuts or pickles if you like contrast.'
    ],
    story: [
      'Guangxi is a rice-growing region, and rice noodles are eaten across the province from morning to midnight. Guilin’s version is milder and more beefy than Liuzhou’s famous luosifen, which is built on fermented bamboo and a much louder aroma.',
      'The dish spread with migrants and railway workers, and it is now sold in cities across China. Outside Guilin, the noodles are often thicker and the braising sauce sweeter; in Guilin, the balance is drier, saltier and more focused on the beef.'
    ],
    heroImage: '/images/guilin-city.jpg',
    heroAlt: 'A bowl of Guilin rice noodles with braised beef and peanuts',
    heroCreditFile: 'guilin-city.jpg',
    restaurantSlugs: [],
    variations: [
      {
        region: 'Guilin',
        description: 'Dry-tossed rice noodles with braised beef, crisp pork, peanuts and pickles; broth on the side.'
      },
      {
        region: 'Liuzhou',
        description: 'Luosifen: rice noodles in a sour, spicy broth with fermented bamboo shoots and a powerful aroma.'
      },
      {
        region: 'Nanning',
        description: 'Laoyoufen: rice noodles in a tangy, chili-heavy broth with beef and pickled vegetables.'
      }
    ],
    dietary: ['Contains beef', 'May contain pork'],
    allergens: ['Peanut', 'Soy', 'Gluten'],
    faq: [
      {
        q: 'Are Guilin rice noodles served dry or with soup?',
        a: 'The classic version is dry-tossed with sauce and a separate bowl of broth. You can add the broth at the end or order a soup version.'
      },
      {
        q: 'What is the difference from luosifen?',
        a: 'Luosifen comes from Liuzhou and is defined by fermented bamboo shoots and a sour, spicy broth. Guilin rice noodles are milder and beefier.'
      },
      {
        q: 'Is it spicy?',
        a: 'The base bowl is not. Chili oil and pickled chili are added at the table, so you control the heat.'
      }
    ],
    updatedAt: '2026-12-08',
    dataStatus: 'editorial'
  },
  {
    slug: 'crossing-the-bridge-noodles',
    name: 'Crossing-the-Bridge Noodles',
    nameZh: '过桥米线',
    pinyin: 'Guòqiáo mǐxiàn',
    literal: 'crossing-the-bridge rice noodles',
    aliases: ['Guoqiao mixian', 'Crossing the bridge rice noodles'],
    originProvince: 'yunnan',
    originCity: 'kunming',
    type: 'Noodles',
    flavor: ['Savory', 'Rich', 'Mild', 'Fresh'],
    spiceLevel: 1,
    intro: [
      'Crossing-the-bridge noodles arrive as a ritual: a bowl of extremely hot broth, a plate of raw meat slices, vegetables, quail egg and rice noodles. The diner adds the ingredients in order, and the heat of the broth cooks them at the table.',
      'A layer of oil on the surface keeps the broth hot, so the bowl can look calm while it is close to boiling. Add the quail egg first, then the raw meat, then the vegetables and finally the noodles. Wait a minute before eating so the meat is cooked through.',
      'The broth is usually chicken or pork, rich but not spicy. Chili, vinegar and herbs are added to taste. In Kunming, the dish is often sold as a set with several small plates; the pleasure is in the assembly as much as the soup.'
    ],
    story: [
      'The dish is associated with Mengzi in southern Yunnan. A popular legend tells of a wife who carried noodles across a bridge to her scholar husband and kept the broth hot with a layer of oil; the story is romantic, but the cooking logic is real.',
      'Yunnan’s rice noodle culture is regional and diverse. Crossing-the-bridge noodles became the province’s best-known export, while Dai noodle dishes, mushroom broths and rice noodles with fermented toppings remain more local.'
    ],
    heroImage: '/images/kunming-city.jpg',
    heroAlt: 'Crossing-the-bridge rice noodle sets on a table in Kunming',
    heroCreditFile: 'kunming-city.jpg',
    restaurantSlugs: [],
    variations: [
      {
        region: 'Mengzi',
        description: 'The classic set with chicken broth, raw meat slices, quail egg and rice noodles.'
      },
      {
        region: 'Kunming',
        description: 'Often a larger set with more vegetables, ham and side dishes; broth can be chicken or pork.'
      },
      {
        region: 'Mushroom season',
        description: 'Summer versions add wild Yunnan mushrooms to the broth, creating a deeper, earthier flavor.'
      }
    ],
    dietary: ['Contains meat', 'Contains egg'],
    allergens: ['Egg', 'Soy'],
    faq: [
      {
        q: 'Does the raw meat really cook in the broth?',
        a: 'Yes. The broth is kept near boiling and covered with oil; the meat is sliced paper-thin so it cooks in seconds. Add it first and wait before eating.'
      },
      {
        q: 'How do I eat crossing-the-bridge noodles?',
        a: 'Add the egg, then the raw meat, then the vegetables and noodles. Stir gently, wait a minute, and season with chili or vinegar at the end.'
      },
      {
        q: 'Is it spicy?',
        a: 'The broth is mild. Chili oil is served separately, so you can keep the bowl clean and savory or add heat yourself.'
      }
    ],
    updatedAt: '2026-12-08',
    dataStatus: 'editorial'
  },
  {
    slug: 'lanzhou-beef-noodles',
    name: 'Lanzhou Beef Noodles',
    nameZh: '兰州牛肉面',
    pinyin: 'Lánzhōu niúròu miàn',
    literal: 'Lanzhou beef noodles',
    aliases: ['Lanzhou lamian', 'Lanzhou beef lamian'],
    originProvince: 'gansu',
    originCity: 'lanzhou',
    type: 'Noodles',
    flavor: ['Beefy', 'Clean', 'Savory', 'Slightly spicy'],
    spiceLevel: 1,
    intro: [
      'Lanzhou beef noodles are hand-pulled wheat noodles in a clear beef broth with white radish, red chili oil, green herbs and sliced beef. Locals describe the standard as “one clear, two white, three red, four green, five yellow”: clear broth, white radish, red chili, green herbs and yellow noodles.',
      'The noodles are pulled to order, and the shape is part of the order. You can ask for hair-thin, thin, medium, flat, leek-leaf or wide noodles. The cook stretches and folds the dough in front of you, then drops it into boiling water for a few seconds.',
      'Eat it quickly. The noodles soften as they sit, and the chili oil should be stirred through rather than left on top. Add a splash of black vinegar if you want a sharper finish; the broth itself is beefy and clean, not milky or heavy.'
    ],
    story: [
      'Lanzhou sits on the Yellow River at the edge of the Hexi Corridor, a crossroads of Han, Hui and Tibetan foodways. The modern beef noodle shop is often traced to the early twentieth century, when clear broth and hand-pulled noodles became a local breakfast and lunch staple.',
      'Outside Gansu, the dish is usually sold as “Lanzhou lamian.” Some shops are run by families from Qinghai and use a slightly different broth and noodle style. In Lanzhou itself, the name is simply “beef noodles,” and the best shops often specialize in nothing else.'
    ],
    heroImage: '/images/lanzhou-city.jpg',
    heroAlt: 'A bowl of Lanzhou beef noodles with sliced beef',
    heroCreditFile: 'lanzhou-city.jpg',
    restaurantSlugs: [],
    variations: [
      {
        region: 'Lanzhou',
        description: 'Clear beef broth, white radish, chili oil, herbs and hand-pulled noodles in the shape you choose.'
      },
      {
        region: 'Qinghai',
        description: 'Often a slightly darker, spicier broth; many “Lanzhou lamian” shops outside Gansu follow this style.'
      },
      {
        region: 'Overseas',
        description: 'Frequently adapted with beef slices, bok choy and a less clear broth; the noodle-pulling may still be done to order.'
      }
    ],
    dietary: ['Contains beef', 'Contains gluten'],
    allergens: ['Gluten', 'Soy'],
    faq: [
      {
        q: 'How do I order the noodle shape?',
        a: 'Ask for thin (细), medium (二细), flat (宽) or leek-leaf (韭叶). Hair-thin (毛细) is delicate and cooks very fast.'
      },
      {
        q: 'Is Lanzhou beef noodles spicy?',
        a: 'The broth is mild; the red chili oil is the heat. Ask for less chili oil or none if you want the clear broth on its own.'
      },
      {
        q: 'Is it the same as Japanese ramen?',
        a: 'No. Ramen is a Japanese noodle tradition with different broths and alkaline noodles. Lanzhou beef noodles are Chinese hand-pulled wheat noodles in a clear beef broth.'
      }
    ],
    updatedAt: '2026-12-08',
    dataStatus: 'editorial'
  },
  {
    slug: 'xinjiang-lamb-skewers',
    name: 'Xinjiang Lamb Skewers',
    nameZh: '新疆羊肉串',
    pinyin: 'Xīnjiāng yángròu chuàn',
    literal: 'Xinjiang lamb skewers',
    aliases: ['Lamb kebabs', 'Yangrou chuan', 'Xinjiang kebabs'],
    originProvince: 'xinjiang',
    originCity: 'urumqi',
    type: 'Grill',
    flavor: ['Cumin', 'Smoky', 'Salty', 'Gamey'],
    spiceLevel: 2,
    intro: [
      'Xinjiang lamb skewers are chunks of lamb and fat threaded onto metal skewers and grilled over charcoal. The cook dusts them with cumin, chili and salt as they turn, so the fat renders, the edges crisp and the spice catches in the smoke.',
      'The cut matters. Many vendors alternate lean meat with pieces of fat so the skewer stays juicy; others use shoulder or leg only. Ask for lean (瘦) or fatty (肥) if you have a preference, and eat the skewer while it is hot enough to burn your fingers.',
      'Order five to ten skewers per person as a snack, or build a meal with naan, onion salad and a cold drink. In Urumqi, skewers are sold from street carts and restaurants alike; the best sign is a crowd waiting near the charcoal.'
    ],
    story: [
      'Lamb, cumin and charcoal are older than the modern street-food trade. Xinjiang sits on the Silk Road, and the region’s Uyghur cooking combines Central Asian grilling with Chinese ingredients and cooking techniques.',
      'The skewer became a nationwide Chinese street food in the 1980s and 1990s, often sold under the Xinjiang name even when the recipe was local. In Xinjiang, the seasoning is usually simpler: cumin, chili and salt, with the lamb doing most of the work.'
    ],
    heroImage: '/images/urumqi-city.jpg',
    heroAlt: 'Xinjiang lamb skewers grilling over charcoal in Urumqi',
    heroCreditFile: 'urumqi-city.jpg',
    restaurantSlugs: [],
    variations: [
      {
        region: 'Urumqi',
        description: 'Charcoal-grilled lamb with cumin, chili and salt; often served with naan and onion salad.'
      },
      {
        region: 'Kashgar',
        description: 'A stronger cumin profile and larger chunks, often grilled over very high heat.'
      },
      {
        region: 'Eastern China',
        description: 'Street vendors often add more sugar, chili and sesame; the skewers are smaller and sweeter.'
      }
    ],
    dietary: ['Contains lamb', 'Halal-style'],
    allergens: ['None major'],
    faq: [
      {
        q: 'Are Xinjiang lamb skewers spicy?',
        a: 'Usually mildly spicy. The heat comes from chili powder, which can be reduced; cumin and salt are the main flavors.'
      },
      {
        q: 'Which cut of lamb is used?',
        a: 'Shoulder and leg are common, often with pieces of fat threaded between the lean meat to keep it moist.'
      },
      {
        q: 'Are they halal?',
        a: 'Most Uyghur-run skewer stalls and restaurants are halal, but ask before ordering if this matters to you.'
      }
    ],
    updatedAt: '2026-12-08',
    dataStatus: 'editorial'
  },
  {
    slug: 'yanbian-cold-noodles',
    name: 'Yanbian Cold Noodles',
    nameZh: '延边冷面',
    pinyin: 'Yánbiān lěngmiàn',
    literal: 'Yanbian cold noodles',
    aliases: ['Yanji cold noodles', 'Naengmyeon', 'Korean cold noodles'],
    originProvince: 'jilin',
    originCity: 'yanji',
    type: 'Noodles',
    flavor: ['Sweet', 'Sour', 'Cold', 'Savory'],
    spiceLevel: 2,
    intro: [
      'Yanbian cold noodles are a Korean-Chinese bowl built for hot weather and heavy meals. Springy buckwheat or starch noodles sit in a chilled beef broth with sliced beef, a boiled egg, cucumber, pear and a spoonful of red chili paste. The broth is sweet, sour and deeply cold, often with ice floating in it.',
      'There are two common styles. Water cold noodles (mul-naengmyeon) arrive in broth; mixed cold noodles (bibim-naengmyeon) are dressed with a spicy sauce and no broth. In Yanji, the water version is the classic, and it is often eaten after barbecue rather than as a standalone dinner.',
      'The bowl comes with scissors. Cut the noodles a few times so they are easier to lift, then add vinegar and mustard gradually. The first taste should be bracing and sour; the beef and egg bring it back to savory.'
    ],
    story: [
      'Yanbian is a Korean Autonomous Prefecture in Jilin, and its food is Korean-Chinese: Korean techniques and flavors adapted to local beef, buckwheat and vegetables. Cold noodles are a summer staple, but restaurants serve them year-round alongside barbecue and stone-bowl rice.',
      'The dish is related to Korean naengmyeon but not identical. Yanbian versions tend to use a beefier broth, a sweeter-sour balance and local buckwheat; Pyongyang and Seoul versions differ in noodle texture, broth and toppings. The border has kept the styles close but distinct.'
    ],
    heroImage: '/images/yanji-city.jpg',
    heroAlt: 'A bowl of Yanbian cold noodles with egg, beef and iced broth',
    heroCreditFile: 'yanji-city.jpg',
    restaurantSlugs: [],
    variations: [
      {
        region: 'Yanbian',
        description: 'Chilled beef broth, buckwheat noodles, beef, egg, pear and cucumber; vinegar and mustard at the table.'
      },
      {
        region: 'Pyongyang',
        description: 'Often a cleaner, less sweet broth and a finer noodle; toppings are simpler.'
      },
      {
        region: 'Seoul',
        description: 'Frequently served with a spicy sauce or a sweeter broth; noodle texture can be chewier.'
      }
    ],
    dietary: ['Contains beef', 'Contains egg'],
    allergens: ['Egg', 'Soy', 'Sesame', 'Gluten'],
    faq: [
      {
        q: 'Are Yanbian cold noodles sweet?',
        a: 'The broth has a sweet-sour balance, but it should also taste beefy and savory. Vinegar and mustard let you sharpen it at the table.'
      },
      {
        q: 'How do I eat them?',
        a: 'Cut the noodles with the scissors provided, add vinegar and mustard to taste, and mix. If you ordered the spicy version, toss everything before eating.'
      },
      {
        q: 'What is the difference from Korean naengmyeon?',
        a: 'They are closely related. Yanbian versions often use a beefier broth and local buckwheat, while Korean versions vary by region and can be soupier or saucier.'
      }
    ],
    updatedAt: '2026-12-08',
    dataStatus: 'editorial'
  },
  {
    slug: 'shengjianbao',
    name: 'Shengjian Bao',
    nameZh: '生煎包',
    pinyin: 'Shēngjiānbāo',
    literal: 'pan-fried buns',
    aliases: ['Shengjian', 'Shanghai pan-fried pork buns'],
    originProvince: 'shanghai',
    originCity: 'shanghai',
    type: 'Dumplings',
    flavor: ['Savory', 'Crisp', 'Juicy', 'Slightly sweet'],
    spiceLevel: 0,
    intro: [
      'Shengjian bao are small pork buns cooked in a heavy skillet: crisp, sesame-studded bottoms, fluffy steamed tops and a pocket of hot soup inside. They are a Shanghai breakfast and snack food, sold by the plate from shops that often do nothing else.',
      'The two broad styles are “clear water” and “mixed water.” Clear-water buns use a straightforward pork filling and rely on the pork juices; mixed-water buns add more gelatin or broth, making them juicier and more prone to squirting. Both should have a thick, crunchy base.',
      'Bite a small hole first and let the steam out before eating. Order four to six per person, add black vinegar or chili oil, and pair them with soy milk or a light soup. They are best straight from the pan, not after a long walk.'
    ],
    story: [
      'Shengjian grew out of Shanghai’s teahouse and street-snack culture, where buns were fried in large flat pans and sold by weight. The dish spread across Jiangnan and is now a standard breakfast item in Shanghai and Suzhou.',
      'It is often confused with xiaolongbao, but the dough and cooking method are different. Xiaolongbao are thin-skinned and steamed; shengjian are yeast-raised, pan-fried and defined by the crisp bottom. The soup inside is a bonus, not the only point.'
    ],
    heroImage: '/images/shanghai-city.jpg',
    heroAlt: 'Shengjian bao pan-fried pork buns with sesame on top',
    heroCreditFile: 'shanghai-city.jpg',
    restaurantSlugs: [],
    variations: [
      {
        region: 'Shanghai',
        description: 'Yeast-raised buns with pork and soup, pan-fried in a heavy skillet until the bottom is crisp.'
      },
      {
        region: 'Suzhou',
        description: 'Often smaller and slightly sweeter, with a thinner top and a very crisp base.'
      },
      {
        region: 'Frozen and overseas',
        description: 'Sold frozen or in chain shops; convenient, but the bottom rarely has the same crunch.'
      }
    ],
    dietary: ['Contains pork', 'Contains gluten'],
    allergens: ['Gluten', 'Soy', 'Sesame'],
    faq: [
      {
        q: 'How do I eat shengjian without burning myself?',
        a: 'Bite a small hole in the top, let the steam escape, then sip the soup before eating the rest. Do not bite straight through the middle.'
      },
      {
        q: 'What is the difference from xiaolongbao?',
        a: 'Shengjian are larger, yeast-raised and pan-fried, with a crisp bottom. Xiaolongbao are thin-skinned and steamed.'
      },
      {
        q: 'Are shengjian a breakfast food?',
        a: 'Yes. They are commonly eaten for breakfast or as a mid-morning snack, though shops sell them all day.'
      }
    ],
    updatedAt: '2026-12-08',
    dataStatus: 'editorial'
  },
  {
    slug: 'chongqing-hotpot',
    name: 'Chongqing Hotpot',
    nameZh: '重庆火锅',
    pinyin: 'Chóngqìng huǒguō',
    literal: 'Chongqing fire pot',
    aliases: ['Chongqing hot pot', 'Beef tallow hotpot', 'Chongqing huoguo'],
    originProvince: 'chongqing',
    originCity: 'chongqing',
    type: 'Hotpot',
    flavor: ['Spicy', 'Numbing', 'Beefy', 'Rich'],
    spiceLevel: 5,
    intro: [
      'Chongqing hotpot is a bubbling pot of beef tallow, dried chili, Sichuan pepper, ginger, garlic and fermented bean paste. Diners cook raw ingredients at the table and dip them in a small bowl of sesame oil and garlic before eating.',
      'The broth is the point: intense, beefy, numbing and red. Beef tallow gives it body and carries the aroma of the chili, which is why the pot thickens as it cools. A divided pot with a mild broth is acceptable, but the spicy side is the reason to be there.',
      'Cook in the right order. Tripe needs about fifteen seconds, thin beef slices only a few, and vegetables go later so they do not sweeten the broth too soon. Ask for “微辣” if you want less heat; it will still be spicy.'
    ],
    story: [
      'Chongqing hotpot is often traced to the city’s riverport workers in the early twentieth century, who cooked cheap offal in a spicy broth at communal stalls. The beef tallow, chili and Sichuan pepper combination became the local signature.',
      'Chengdu hotpot is the closest relative, but Chongqing’s version is usually beefier, hotter and less sweet. The city’s steep geography and late-night culture turned hotpot into a social ritual that can last for hours.'
    ],
    heroImage: '/images/chongqing-city.jpg',
    heroAlt: 'A bubbling Chongqing hotpot filled with chili and spices',
    heroCreditFile: 'chongqing-city.jpg',
    restaurantSlugs: [],
    variations: [
      {
        region: 'Chongqing',
        description: 'Beef tallow broth with dried chili, Sichuan pepper and a sesame-oil dipping sauce.'
      },
      {
        region: 'Chengdu',
        description: 'Often a clearer vegetable oil broth, slightly sweeter and less beefy, with a wider range of offal.'
      },
      {
        region: 'Northern China',
        description: 'Copper-pot mutton hotpot is a different tradition: clear broth, boiled lamb and sesame dipping sauce.'
      }
    ],
    dietary: ['Contains beef tallow', 'Contains meat'],
    allergens: ['Soy', 'Sesame', 'Gluten'],
    faq: [
      {
        q: 'How do I order a milder hotpot?',
        a: 'Ask for a divided pot (鸳鸯锅) with a mild broth, or request “微辣.” The mild side is still flavorful, just without the full chili load.'
      },
      {
        q: 'What is the most important ingredient to order?',
        a: 'Tripe is the classic, along with thin-sliced beef, meatballs and lotus root. Ask the server for cooking times; tripe is easy to overcook.'
      },
      {
        q: 'Is the broth safe to drink?',
        a: 'It is very salty, fatty and spicy, and it has cooked raw ingredients. It is not usually drunk as soup; use it for cooking and dip in sesame oil.'
      }
    ],
    updatedAt: '2026-12-08',
    dataStatus: 'editorial'
  },
  {
    slug: 'pineapple-bun',
    name: 'Pineapple Bun',
    nameZh: '菠萝包',
    pinyin: 'Bōluóbāo',
    literal: 'pineapple bun',
    aliases: ['Bo lo bao', 'Pineapple bun with butter', 'Bo lo yau'],
    originProvince: 'hong-kong',
    originCity: 'hong-kong',
    type: 'Bakery',
    flavor: ['Sweet', 'Buttery', 'Crisp', 'Soft'],
    spiceLevel: 0,
    intro: [
      'A pineapple bun is a soft milk bread roll topped with a crackly sweet crust scored into a diamond pattern. It contains no pineapple; the name comes from the golden, textured top, which is supposed to resemble the fruit’s skin.',
      'The pleasure is the contrast between the soft, slightly sweet bun and the thin cookie-like crust. The best versions are eaten warm, when the top is crisp and the inside is still fluffy. Split it through the middle and add a thick slice of cold butter for the classic “bo lo yau.”',
      'Hong Kong bakeries sell them all day, but the quality varies. Look for a shiny, uneven crust and a bun that feels light rather than dense. If the top is soft or the bun is cold, it has been sitting too long.'
    ],
    story: [
      'Pineapple buns emerged from Hong Kong’s bakery and cha chaan teng culture, where cheap bread, butter and tea formed the backbone of everyday eating. The topping is a simple mixture of flour, sugar, butter and egg, pressed onto the dough before baking.',
      'The bun is now a symbol of Hong Kong comfort food. Variations include butter-filled, custard-filled and red-bean-filled versions, but the plain warm bun with butter remains the benchmark. Taiwanese pineapple cakes are a completely different pastry.'
    ],
    heroImage: '/images/hong-kong-city.jpg',
    heroAlt: 'A pineapple bun with a crackly sugar top in Hong Kong',
    heroCreditFile: 'hong-kong-city.jpg',
    restaurantSlugs: [],
    variations: [
      {
        region: 'Hong Kong',
        description: 'Soft milk bun with a crackly sugar crust; commonly split and filled with cold butter.'
      },
      {
        region: 'Macau',
        description: 'Often similar, with Portuguese-influenced bakeries adding custard or coconut fillings.'
      },
      {
        region: 'Taiwan',
        description: 'Pineapple cake is a different pastry: a shortbread shell filled with pineapple jam, not a bun.'
      }
    ],
    dietary: ['Vegetarian', 'Contains gluten', 'Contains dairy', 'Contains egg'],
    allergens: ['Gluten', 'Dairy', 'Egg'],
    faq: [
      {
        q: 'Does a pineapple bun contain pineapple?',
        a: 'No. The name refers to the cracked, golden top. Some modern versions add pineapple filling, but the traditional bun does not.'
      },
      {
        q: 'What is bo lo yau?',
        a: 'It is a pineapple bun split and filled with a thick slice of cold butter. The butter softens against the warm bun.'
      },
      {
        q: 'When is the best time to eat one?',
        a: 'In the morning or early afternoon, when bakeries are pulling fresh trays from the oven. Ask for a warm one if possible.'
      }
    ],
    updatedAt: '2026-12-08',
    dataStatus: 'editorial'
  },
  {
    slug: 'macanese-egg-tart',
    name: 'Macanese Egg Tart',
    nameZh: '葡式蛋挞',
    pinyin: 'Pútà shì dàntà',
    literal: 'Portuguese-style egg tart',
    aliases: ['Portuguese egg tart', 'Pastel de nata', 'Macau egg tart'],
    originProvince: 'macau',
    originCity: 'macau',
    type: 'Bakery',
    flavor: ['Sweet', 'Custard', 'Caramel', 'Buttery'],
    spiceLevel: 0,
    intro: [
      'A Macanese egg tart has a flaky puff-pastry shell and a rich custard filling with a caramelized, slightly burnt top. It is served warm, often in a paper cup, and eaten in two or three bites while the pastry is still crisp.',
      'The custard is smoother and richer than a Hong Kong egg tart, and the top is deliberately darker. The pastry is laminated, so the layers should shatter rather than crumble. A good tart smells of butter and caramel, not just sugar.',
      'Macau bakeries sell them by the box, and the queues are part of the experience. Eat one fresh, then buy a box for later; a brief reheat in a low oven brings back some of the crispness. They do not improve after a day in the fridge.'
    ],
    story: [
      'The tart descends from the Portuguese pastel de nata, brought to Macau through Portuguese trade and settlement. The local version became sweeter and more custardy, with a darker caramelized top.',
      'Andrew Stow’s bakery in Coloane is often credited with popularizing the modern Macanese egg tart in the 1990s. Since then it has become one of the city’s signature foods, sold everywhere from small bakeries to airport shops.'
    ],
    heroImage: '/images/macau-city.jpg',
    heroAlt: 'A box of Portuguese custard tarts from a Macau bakery',
    heroCreditFile: 'macau-city.jpg',
    restaurantSlugs: [],
    variations: [
      {
        region: 'Macau',
        description: 'Puff pastry, rich custard and a caramelized top; sold warm in bakeries across the city.'
      },
      {
        region: 'Hong Kong',
        description: 'Often a shortcrust pastry with a smooth yellow custard and no burnt top.'
      },
      {
        region: 'Portugal',
        description: 'Pastel de nata: similar custard and puff pastry, often served with cinnamon and powdered sugar.'
      }
    ],
    dietary: ['Vegetarian', 'Contains gluten', 'Contains dairy', 'Contains egg'],
    allergens: ['Gluten', 'Dairy', 'Egg'],
    faq: [
      {
        q: 'What is the difference from a Hong Kong egg tart?',
        a: 'Macanese tarts use flaky puff pastry and a caramelized top; Hong Kong tarts often use shortcrust pastry and a smooth, pale custard.'
      },
      {
        q: 'Why is the top burnt?',
        a: 'The custard is baked at high heat so the surface caramelizes. A slight bitterness balances the sweetness; it should not taste acrid.'
      },
      {
        q: 'How should I store them?',
        a: 'Eat them the same day. If you must keep them, refrigerate and reheat briefly in a low oven to crisp the pastry.'
      }
    ],
    updatedAt: '2026-12-08',
    dataStatus: 'editorial'
  },
  {
    slug: 'braised-haggis',
    name: 'Braised Lamb Offal',
    nameZh: '羊杂碎',
    pinyin: 'Yángzá suì',
    literal: 'lamb offal pieces',
    aliases: ['Lamb offal stew', 'Braised haggis', 'Yangza sui'],
    originProvince: 'inner-mongolia',
    originCity: 'hohhot',
    type: 'Stew',
    flavor: ['Savory', 'Gamey', 'Spicy', 'Rich'],
    spiceLevel: 2,
    intro: [
      'Braised lamb offal is a bowl of lamb liver, lung, tripe, heart and intestine simmered in a spiced broth. In Inner Mongolia it is breakfast or late-night food, served with chili oil, coriander and scallion, and often with bread or noodles on the side.',
      'The offal is cleaned carefully, blanched and then simmered with ginger, scallion, star anise and other aromatics. Each part has a different texture: tripe is chewy, liver is soft, intestine is rich and fatty. A mixed bowl is the best introduction.',
      'This is not a mild dish. The lamb flavor is direct, the broth is meaty, and chili and vinegar are there to cut through the richness. Ask for a mixed bowl or choose specific parts if you already know what you like.'
    ],
    story: [
      'Inner Mongolia’s pastoral food culture uses the whole animal, and offal is part of the everyday repertoire rather than a specialty. Hohhot’s breakfast shops serve lamb offal alongside shaomai, milk tea and noodles.',
      'Similar soups exist across northwest China. Xi’an’s yangza tang is darker and more heavily spiced; Beijing’s baodu is quickly boiled tripe dipped in sesame sauce. The Inner Mongolian version is closer to a hearty lamb broth.'
    ],
    heroImage: '/images/braised-haggis.jpg',
    heroAlt: 'Close-up of braised lamb offal with tripe in a dark sauce',
    heroCreditFile: 'braised-haggis.jpg',
    restaurantSlugs: [],
    variations: [
      {
        region: 'Hohhot',
        description: 'Mixed lamb offal in a peppery broth, served with bread or noodles and chili oil.'
      },
      {
        region: 'Xi’an',
        description: 'Yangza tang: a darker, more heavily spiced offal soup often eaten with flatbread.'
      },
      {
        region: 'Beijing',
        description: 'Baodu: tripe blanched quickly and dipped in sesame sauce, with a very different texture.'
      }
    ],
    dietary: ['Contains lamb offal'],
    allergens: ['None major'],
    faq: [
      {
        q: 'What parts are in the bowl?',
        a: 'Typically liver, lung, tripe, heart and intestine. Ask the shop to mix them or choose the parts you prefer.'
      },
      {
        q: 'Is it spicy?',
        a: 'The broth is savory and peppery; chili oil is added at the table. You can ask for less or none.'
      },
      {
        q: 'Is it eaten for breakfast?',
        a: 'Yes. In Hohhot it is a common breakfast dish, served with bread, shaomai or milk tea.'
      }
    ],
    updatedAt: '2026-12-08',
    dataStatus: 'editorial'
  }
];

export function getDish(slug: string): Dish | undefined {
  return dishes.find((dish) => dish.slug === slug);
}

export function dishesForProvince(provinceSlug: string): Dish[] {
  return dishes.filter((dish) => dish.originProvince === provinceSlug);
}

export function dishesForCity(citySlug: string): Dish[] {
  return dishes.filter((dish) => dish.originCity === citySlug);
}
