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
      testedBy: 'Prototype draft — not yet kitchen-tested',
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
      testedBy: 'Prototype draft — not yet kitchen-tested',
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
      'The classic version is oil-splashed: aromatics are piled on the noodles and hot oil is poured over, releasing a sharp, toasted chili fragrance. It is simple, dramatic and very filling.'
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
      testedBy: 'Prototype draft — not yet kitchen-tested',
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
      'In Guangzhou, it is often eaten for breakfast or a late snack. The best versions are light, savory and clean-tasting, with no heavy sauce.'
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
      testedBy: 'Prototype draft — not yet kitchen-tested',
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
