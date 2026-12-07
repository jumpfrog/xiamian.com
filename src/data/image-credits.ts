import commonsCredits from './commons-credits.json';

export type ImageCredit = {
  title: string;
  artist: string;
  license: string;
  source: string;
};

export const imageCredits: Record<string, ImageCredit> = {
  ...(commonsCredits as Record<string, ImageCredit>),
  'sichuan-hero.jpg': {
    title: 'Hot pot 2',
    artist: '3steph14',
    license: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Hot_pot_2.jpg'
  },
  'mapo-tofu.jpg': {
    title: 'Authentic Mapo Tofu',
    artist: 'Sichuanfoodlover',
    license: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Authentic_Mapo_Tofu.jpg'
  },
  'chengdu-hero.jpg': {
    title: 'Authentic Mapo Tofu',
    artist: 'Sichuanfoodlover',
    license: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Authentic_Mapo_Tofu.jpg'
  },
  'dan-dan.jpg': {
    title: 'Dan Dan Noodles',
    artist: 'Fumikas Sagisavas',
    license: 'CC0',
    source: 'https://commons.wikimedia.org/wiki/File:Dan_Dan_Noodles.jpg'
  },
  'zhong-dumplings.jpg': {
    title: 'Chengdu Zhong Dumpling (Zhong Jiaozi)',
    artist: '유신예',
    license: 'CC0',
    source: 'https://commons.wikimedia.org/wiki/File:Chengdu_Zhong_Dumpling(Zhong_Jiaozi).jpg'
  },
  'fuqi-feipian.jpg': {
    title: 'Fuqi Feipian',
    artist: 'ZhengZhou',
    license: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Fuqi_Feipian.jpg'
  },
  'chen-mapotofu.jpg': {
    title: 'Chen Mapo Tofu',
    artist: 'ZhengZhou',
    license: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Chen_Mapo_Tofu.jpg'
  },
  'shaanxi-hero.jpg': {
    title: 'Biang Biang noodles, May 2019',
    artist: '颜邯',
    license: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Biang_Biang_noodles,_May_2019.jpg'
  },
  'biang-biang.jpg': {
    title: 'Biang Biang Mian',
    artist: 'Gary Soup',
    license: 'CC BY 2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Biang_Biang_Mian.jpg'
  },
  'xian-hero.jpg': {
    title: 'Roujiamo',
    artist: 'Gary Soup',
    license: 'CC BY 2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Roujiamo.jpg'
  },
  'roujiamo.jpg': {
    title: 'Roujiamo',
    artist: 'Gary Soup',
    license: 'CC BY 2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Roujiamo.jpg'
  },
  'liangpi.jpg': {
    title: 'Shanxi Liangpi',
    artist: 'ウィキ太郎 (Wiki Taro)',
    license: 'Public domain',
    source: 'https://commons.wikimedia.org/wiki/File:Shanxi_Liangpi_%E9%99%95%E8%A5%BF_%E5%87%89%E7%9A%AE.jpg'
  },
  'yangrou-paomo.jpg': {
    title: 'Yangrou Paomo',
    artist: 'Danielinblue',
    license: 'CC BY-SA 3.0',
    source: 'https://commons.wikimedia.org/wiki/File:Yangrou_Paomo.JPG'
  },
  'guangdong-hero.jpg': {
    title: 'Dim Sum Breakfast',
    artist: 'afterdog',
    license: 'CC0',
    source: 'https://commons.wikimedia.org/wiki/File:Dim_Sum_Breakfast.jpg'
  },
  'har-gow.jpg': {
    title: 'Three dim sum in steamer basket',
    artist: 'Mshuang2',
    license: 'CC0',
    source: 'https://commons.wikimedia.org/wiki/File:Three_dim_sum_in_steamer_basket.jpg'
  },
  'siu-mai.jpg': {
    title: 'Prawn-and-pork-siu-mai',
    artist: 'Sara McCleary',
    license: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Prawn-and-pork-siu-mai.jpg'
  },
  'roast-goose.jpg': {
    title: 'Cantonese roast goose served in Guangzhou',
    artist: 'Guangzhou Private Tours by Janvi',
    license: 'CC BY 4.0',
    source:
      'https://commons.wikimedia.org/wiki/File:Cantonese_roast_goose_served_in_Guangzhou,_China,_June_2026.jpg'
  },
  'guangzhou-hero.jpg': {
    title: 'Cantonese roast goose served in Guangzhou',
    artist: 'Guangzhou Private Tours by Janvi',
    license: 'CC BY 4.0',
    source:
      'https://commons.wikimedia.org/wiki/File:Cantonese_roast_goose_served_in_Guangzhou,_China,_June_2026.jpg'
  },
  'wonton-noodles.jpg': {
    title: 'Wonton Noodle - Kaiping',
    artist: 'DragonSamYU',
    license: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Wonton_Noodle_-_Kaiping_-_20181028.jpg'
  },
  'char-siu.jpg': {
    title: 'Char siu pieces',
    artist: 'Michael',
    license: 'Public domain',
    source: 'https://commons.wikimedia.org/wiki/File:Char_siu_pieces.jpg'
  }
};

export function creditFor(file: string): ImageCredit | undefined {
  return imageCredits[file];
}
