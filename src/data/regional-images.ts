export type RegionalHero = {
  heroImage: string;
  heroAlt: string;
  heroCreditFile: string;
};

const provinceHeroAlts: Record<string, string> = {
  beijing: 'Sliced Peking duck with pancakes, scallion and cucumber',
  tianjin: 'A jianbing crepe being spread on a hot griddle in Tianjin',
  hebei: 'A donkey burger with sliced meat stuffed into a crisp flatbread',
  shanxi: 'A bowl of Shanxi knife-cut noodles in a dark savory sauce',
  'inner-mongolia': 'Milk tea with bowls of dairy snacks and millet in Inner Mongolia',
  liaoning: 'Mud brazier barbecue with plates of sliced meat in Shenyang',
  jilin: 'A bowl of Yanji-style cold noodles with egg, beef and iced broth',
  heilongjiang: 'Links of Harbin red sausage stacked at a market stall',
  shanghai: 'Shengjian bao pork buns with sesame and scallion on a plate',
  jiangsu: 'Sliced Nanjing salted duck arranged on a plate',
  zhejiang: 'Dongpo pork with chestnuts in a dark soy glaze',
  anhui: 'Fermented mandarin fish in a chili-red sauce',
  fujian: 'Buddha jumps over the wall served in a sealed clay pot',
  jiangxi: 'A bowl of Nanchang rice noodles with peanuts and scallion',
  shandong: 'Braised sea cucumber with scallion in a glossy brown sauce',
  henan: 'A bowl of Henan-style hulatang pepper and beef soup',
  hubei: 'A bowl of Wuhan hot dry noodles tossed in sesame sauce',
  hunan: 'Changsha stinky tofu piled on a griddle with chili and scallion',
  guangxi: 'A bowl of Guilin rice noodles with beef, peanuts and pickled beans',
  hainan: 'Hainanese chicken rice with sliced poached chicken and rice',
  'hong-kong': 'Golden pineapple buns on a plate in Hong Kong',
  macau: 'Portuguese egg tarts with caramelized tops from Macau',
  taiwan: 'A bowl of Taiwanese beef noodle soup with greens',
  chongqing: 'A bowl of Chongqing xiaomian noodles in red chili oil',
  guizhou: 'A sour-soup beef hotpot with sliced meat and vegetables',
  yunnan: 'A bowl of Yunnan crossing-the-bridge rice noodles',
  tibet: 'Steamed Tibetan momos with a bowl of red dipping sauce',
  gansu: 'A bowl of Lanzhou beef noodles with beef and scallion',
  qinghai: 'A plate of long-life noodles at a restaurant in Xining',
  ningxia: 'A bowl of Ningxia sagebrush noodles in a dark broth',
  xinjiang: 'Xinjiang big plate chicken with potatoes and hand-pulled noodles'
};

const cityHeroAlts: Record<string, string> = {
  beijing: 'A chef carving a whole Peking duck at a Beijing restaurant',
  tianjin: 'Jianbing guozi folded around a crisp youtiao on a plate',
  shijiazhuang: 'Donkey burgers in Hejian-style flatbread',
  taiyuan: 'A bowl of sliced Shanxi noodles with vegetables and dark vinegar',
  hohhot: 'Milk tea and small bowls of dairy snacks in Hohhot',
  shenyang: 'Jijia noodles and chenmian served on a tray in Shenyang',
  changchun: 'The Guilin Road food street in Changchun',
  harbin: 'Chunbing pancakes with fillings on a table in Harbin',
  nanjing: 'Duck blood vermicelli soup beside sliced Nanjing salted duck',
  suzhou: 'A bowl of Suzhou-style noodle soup with dark soy broth',
  yangzhou: 'A plate of Yangzhou fried rice with shrimp and egg',
  hangzhou: 'A bowl of Dongpo pork with chestnuts in Hangzhou',
  hefei: 'Anhui-style stinky tofu stir-fried with green peppers',
  fuzhou: 'Fuzhou fishball soup with scallion',
  xiamen: 'A bowl of seafood shacha noodles in Xiamen',
  quanzhou: 'A bowl of rice vermicelli soup with toppings in Quanzhou',
  nanchang: 'A clay-pot soup and rice noodles on a table in Nanchang',
  jinan: 'A plate of Jinan braised meat with rice and pickles',
  qingdao: 'A wok of stir-fried seafood with shell-on shrimp in Qingdao',
  zhengzhou: 'A bowl of Zhengzhou hulatang pepper soup',
  luoyang: 'Luoyang peony-style yancai with a flower-shaped garnish',
  kaifeng: 'Steamed Kaifeng soup dumplings in a bamboo steamer',
  wuhan: 'A bowl of Wuhan hot dry noodles with sesame paste and scallion',
  changsha: 'Black Changsha stinky tofu on a red plate',
  nanning: 'A bowl of Nanning laoyoufen noodles with beef and pickles',
  guilin: 'A bowl of Guilin rice noodles with braised beef and peanuts',
  haikou: 'A bowl of breakfast noodles with preserved vegetables in Haikou',
  guiyang: 'A tray of siwawa wrappers and fillings in Guiyang',
  kunming: 'Crossing-the-bridge rice noodle sets on a table in Kunming',
  dali: 'A plate of Yunnan chicken with crisp rice chips in Dali',
  lhasa: 'Tibetan momos and thukpa soup on a table in Lhasa',
  lanzhou: 'A bowl of Lanzhou beef noodles with sliced beef',
  xining: 'A plate of Gan lamian noodles with greens in Xining',
  yinchuan: 'A bowl of Ningxia sagebrush noodles with greens',
  urumqi: 'Xinjiang lamb skewers grilling over charcoal in Urumqi',
  'hong-kong': 'A pineapple bun with a crackly sugar top in Hong Kong',
  macau: 'A box of Portuguese custard tarts from a Macau bakery',
  taipei: 'A bowl of Taipei beef noodle soup with beef and greens',
  yanji: 'A bowl of Yanbian cold noodles with egg, beef and iced broth',
  shanghai: 'Shengjian bao pan-fried pork buns with sesame on top',
  chongqing: 'A bubbling Chongqing hotpot filled with chili and spices'
};

function resolveHero(slug: string, suffix: 'hero' | 'city', alts: Record<string, string>) {
  const alt = alts[slug];
  if (!alt) return undefined;
  const file = `${slug}-${suffix}.jpg`;
  return {
    heroImage: `/images/${file}`,
    heroAlt: alt,
    heroCreditFile: file
  };
}

export function provinceHero(slug: string): RegionalHero | undefined {
  return resolveHero(slug, 'hero', provinceHeroAlts);
}

export function cityHero(slug: string): RegionalHero | undefined {
  return resolveHero(slug, 'city', cityHeroAlts);
}
