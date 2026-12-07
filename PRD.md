# 虾面 Xiamian · 产品需求文档（PRD）

| 项目 | 内容 |
| --- | --- |
| 文档版本 | v0.2 |
| 日期 | 2026-12-07 |
| 状态 | Draft / 待评审 |
| 产品 | 虾面 Xiamian（xiamian.com） |
| 一句话 | 英文优先的中国美食指南：按省、市探索地方菜，学家常做法，找值得去的店。 |
| 获客渠道 | 自然搜索（SEO）为唯一主动获客渠道 |
| 收入来源 | Google AdSense |
| 托管方案 | Cloudflare Pages 免费计划，纯静态文件 |

> 优先级说明：**P0** = MVP 上线必须；**P1** = 上线后 3 个月内；**P2** = 后续版本。
>
> v0.2 变更：确认 SEO-only 获客、AdSense 单一收入、Cloudflare Pages 免费静态托管、移动优先；新增技术方案、广告位/移动端规范与 AdSense 上线清单。

## 0. 摘要

- **产品**：英文中国美食指南，首页 → 省 → 市负责浏览；菜品页与餐厅页负责“怎么做、去哪吃”。
- **流量**：自然搜索是唯一主动获客渠道；不投付费广告，不把社交媒体当流量来源。
- **收入**：MVP 只接 Google AdSense；无 affiliate、赞助、付费排名。
- **技术**：Astro 静态生成 + Pagefind 站内搜索 + Cloudflare Pages 免费计划；只部署静态文件。
- **图片**：MVP 随站点部署；文件数/构建时间接近上限时迁 Cloudflare R2。
- **规模**：MVP 5 省、6 城、30 菜、20 食谱、75 餐厅；30+ 页后申请 AdSense。
- **体验门槛**：移动优先；360px 起；广告不伤 CWV；LCP ≤ 2.5s、CLS ≤ 0.1、INP ≤ 200ms。
- **迁移**：月页面浏览 300k–500k 或出现明确动态需求时再评估 VPS；静态产物可直接搬。

---

## 1. 产品概述

### 1.1 背景

英文互联网上的中国美食信息高度碎片化：

- 食谱散落在个人博客、视频平台和美食媒体，步骤、单位、食材替换标准不统一。
- 餐厅信息集中在点评和地图产品，按热度排序，很少回答“这家店最该点什么”。
- 省、市、菜系之间缺少结构化关系，用户很难理解“去四川吃什么”和“四川菜为什么这样”。
- 面向海外厨房的食谱常常忽略食材可得性，用户照着做失败率高。

虾面要解决的不是“再做一个食谱站”，而是把**地理、菜品、做法、店铺**组织成一条可执行的决策路径。

### 1.2 产品定位

**China, one dish at a time.**

每个核心页面回答三个问题：

1. **What is it?** 这道菜是什么、来自哪里、为什么特别。
2. **How do I cook it?** 海外厨房能复现的做法，含图片、视频、替换建议。
3. **Where do I eat it?** 值得专程去的城市和店，以及进店该点什么。

### 1.3 差异化

| 差异点 | 说明 |
| --- | --- |
| 地理骨架 + 菜品原子 | 首页 → 省 → 市负责浏览；菜品页是 SEO 和实用价值的基本单元。 |
| 可复现食谱 | 食材按海外可得性给出替换；公制/英制切换；步骤配图；整道菜经过实测。 |
| 菜品级餐厅推荐 | 不是“城市餐厅榜单”，而是“这道菜去哪吃、点什么、什么时候验证过”。 |
| 可信度是功能 | 显示验证日期、来源、编辑理由；无付费排名；可一键报错。 |
| 英文优先，中文在场 | 所有实体保留中文名、拼音和点菜用语，方便问路、点单和搜索。 |

### 1.4 产品原则

1. **一页三答**：任何核心页面都要覆盖“是什么、怎么做、去哪吃”中的至少两项。
2. **深度优先于广度**：宁可少发一个城市，也不发没有编辑价值的薄页面。
3. **图片和视频服务于决策**：展示成品、步骤、店面和招牌菜，不做纯装饰图库。
4. **编辑独立**：推荐基于实地体验或可核实来源，不接受未披露的付费排名。
5. **为海外用户写**：默认读者不在中国、不熟悉中餐术语、厨房设备有限。
6. **移动优先**：先设计 360–430px 手机体验，再扩展到桌面；不以桌面稿缩放适配。
7. **静态优先**：MVP 只生产静态 HTML/CSS/JS，不依赖数据库、服务端运行时或登录系统。

### 1.5 商业与渠道约束

| 约束 | 决策 | 对产品的影响 |
| --- | --- | --- |
| 流量 | 只做自然搜索，不投付费广告，不把社交媒体当获客渠道 | 选题、内链、技术 SEO、内容更新比“增长黑客”更重要 |
| 收入 | 只接 Google AdSense，MVP 不接 affiliate、赞助或付费排名 | 页面必须有足够内容供广告审核；广告位不能伤害体验与 CWV |
| 托管 | Cloudflare Pages 免费计划，只上传静态文件 | 无数据库、无服务端搜索、无账号；搜索用构建时索引，表单走第三方 |
| 迁移 | 有访问量后迁 VPS | 现在就要保持静态产物可移植，不绑定 Cloudflare 专有运行时 |
| 终端 | 手机优先 | 移动端广告、图片、字体、导航和 Core Web Vitals 是上线门槛 |

**收入模型（规划假设，不是承诺）**

AdSense 收入 ≈ 可展示页面浏览量 × 每页广告展示数 × 广告可见率 × CTR × CPC；实际通常用 RPM（每千次页面浏览收入）估算。

| 月页面浏览 | 假设 RPM | 月收入（估算） |
| --- | --- | --- |
| 30,000 | $3–5 | $90–150 |
| 100,000 | $4–7 | $400–700 |
| 300,000 | $5–8 | $1,500–2,400 |
| 500,000 | $6–10 | $3,000–5,000 |

英文美食内容的 RPM 受国家、季节、广告位和页面类型影响很大；以上只用于资源规划。SEO 通常需要 3–6 个月起步、6–12 个月才形成稳定流量，不能按“上线即收入”做预算。

---

## 2. 目标与范围

### 2.1 产品目标

**业务目标（上线 12 个月）**

- 建立“英文世界了解中国地方菜”的搜索心智，形成省/市/菜品的长尾入口。
- 跑通可复制的内容生产流水线：编辑、食谱测试、拍摄、本地核验。
- 通过 Google AdSense 审核，并让广告收入覆盖内容与托管成本。
- 在不牺牲 Core Web Vitals 和移动体验的前提下，把 RPM 稳定在可接受区间。

**用户目标**

- 旅行者能在 10 分钟内决定“这个城市吃什么、去哪家、点什么”。
- 家庭厨师能在一页内判断“我能不能做、要买什么、失败点在哪”。
- 美食爱好者能按地理层级理解一个地区的味型和代表菜。

**内容目标（MVP）**

- 5 个省页、6 个城市页、30 个菜品页、20 篇实测食谱、75 家餐厅。
- 每个页面达到发布门槛，不靠模板化空话凑数。
- 若团队少于 4 人，可缩减为 3 省、4 城、20 菜、12 食谱、40 餐厅，先验证模板与内容成本。

### 2.2 首版成功标准（上线 90 天，建议值）

| 指标 | 目标 |
| --- | --- |
| 可索引页面 | 120–150 |
| 搜索引擎收录率 | ≥ 70% |
| 自然搜索访问 | 5,000–10,000 / 月 |
| 至少 1 个关键词进入 Google 前 10 | ≥ 10 个 |
| AdSense 审核 | 上线后 60 天内通过 |
| 广告可见率（Active View） | ≥ 50% |
| 月 AdSense 收入（90 天） | ≥ $100（验证模型，不设高目标） |
| 移动端 CWV 通过率（p75） | ≥ 75% 的 URL |
| 食谱行动率（打印/保存/开始做） | ≥ 6% |
| 城市页地图或导航点击率 | ≥ 8% |
| 餐厅信息 6 个月内验证率 | ≥ 90% |
| 移动端流量占比 | ≥ 65% |

以上为假设目标，上线后按真实基线校准。

### 2.3 MVP 范围

| 范围内（P0） | 范围外（暂不做） |
| --- | --- |
| 首页、省索引、省页、城市页 | 用户账号与跨设备收藏 |
| 菜品页、食谱模块、餐厅页 | UGC 评论、评分、投稿 |
| 静态站内搜索（Pagefind）、城市页筛选 | 在线预订、下单、支付 |
| 食谱打印、保存到本地 | 中文全站、原生 App |
| 报错与纠错入口 | 自建视频托管、实时营业状态 |
| SEO、结构化数据、站点地图 | 全量餐厅目录、全城市覆盖 |
| AdSense、ads.txt、Cookie 同意、隐私/条款/联系页 | 付费排名、竞价广告、affiliate |
| Cloudflare Pages 静态部署、移动端适配 | 服务端搜索、数据库、登录系统；Newsletter（P1）、社媒运营、付费投放 |

---

## 3. 用户与场景

### 3.1 用户画像

| 画像 | 特征 | 核心需求 | 主要入口 |
| --- | --- | --- | --- |
| Emma，34，伦敦家庭厨师 | 每周做 2–3 次亚洲菜；厨房设备普通；附近有亚洲超市 | 可靠的步骤、份量、替代食材、视频确认状态 | Google 搜索 “XXX recipe” |
| Alex，29，在华外籍/短期旅行者 | 周末去一个城市；会基本中文；在意时间和体验 | 这个城市必吃哪 5 道、哪家店、英文菜单、营业时间 | “what to eat in Chengdu” |
| Priya，41，美食文化读者 | 不一定下厨或旅行；喜欢故事和地区差异 | 按省浏览、理解味型、收藏和分享 | Google 搜索长尾文章、Newsletter（P1） |

### 3.2 Jobs to Be Done

| 场景 | 用户想法 | 产品回应 |
| --- | --- | --- |
| 看到一道没听过的菜 | “这是什么？我能做吗？” | 菜品页给出定义、味型、难度、食谱和替代食材。 |
| 计划去一个中国城市 | “时间有限，吃什么才不浪费？” | 城市页给出按优先级排序的菜品和餐厅，附地图与点单建议。 |
| 在家复现 | “本地买不到正宗食材怎么办？” | 食材替换表、设备替代、失败点提示。 |
| 已在一家店门口 | “该点什么？有没有英文菜单？” | 餐厅页的 must-order、价格带、英文菜单状态、营业时间。 |
| 想系统了解中国菜 | “四川、湖南、云南到底差在哪？” | 省页的味型标签、代表菜、城市入口和饮食文化短文。 |

### 3.3 核心旅程

| 意图 | 典型路径 | 成功信号 |
| --- | --- | --- |
| 找城市美食 | 首页/搜索 → 城市页 → 菜品 → 餐厅 → 地图 | 点击地图/导航、收藏餐厅 |
| 学做一道菜 | 搜索 → 菜品页 → 食谱 → 单位切换 → 打印 | 打印、保存、视频播放 |
| 按地区探索 | 首页 → 省页 → 城市页 → 菜品页 | 浏览深度 ≥ 3 页 |
| 临时决策 | 移动端搜索 “best noodles in Xi’an” → 城市页 → 餐厅 | 5 分钟内完成选择 |

---

## 4. 信息架构

### 4.1 层级结构

```text
Home
├── Provinces index
│   └── Province
│       └── City
│           ├── Top dishes
│           ├── Where to eat
│           └── One-day eating plan (P1)
├── Dishes index
│   └── Dish
│       ├── Recipe
│       └── Where to eat
├── Restaurants index (P1)
│   └── Restaurant
├── Collections (P1)
├── Search
└── Trust & legal
    ├── About / Methodology / Corrections
    ├── Privacy / Cookies / Terms / Disclaimer
    └── Contact
```

### 4.2 关键设计决策

1. **地理是浏览骨架，菜品是内容原子。** 省/市页负责“在哪儿吃什么”，菜品页负责“是什么、怎么做、去哪吃”。
2. **菜品有独立 canonical URL。** 即使起源于某地，也不把菜品正文重复放在城市页里；城市页只放摘要和入口。
3. **省/市页是策展页，不是目录页。** 每个推荐都带编辑理由，不做“附近餐厅”式罗列。
4. **餐厅页独立存在。** 同一家店可同时被城市页和多个菜品页引用，避免内容重复。
5. **行政区模型要能处理直辖市和自治区。** 省级包括省、自治区、直辖市；直辖市的“城市”层可以是自身或区，MVP 先按“城市 = 用户理解的旅行目的地”处理。
6. **静态优先。** 所有页面在构建时生成 HTML；MVP 不依赖数据库、服务端搜索、登录或实时 API。
7. **移动优先。** 页面先在 360–430px 宽度设计并验收，再增强桌面布局。
8. **SEO 是唯一主动获客渠道。** 每个模板都必须有唯一 title/description/H1、canonical、内链和结构化数据；不为社交分享做专门功能。

### 4.3 URL 规范

| 页面 | URL 示例 | 说明 |
| --- | --- | --- |
| 首页 | `/` | |
| 省索引 | `/provinces/` | 按区域分组的省列表 |
| 省页 | `/provinces/sichuan/` | 省份 slug 用英文/拼音 |
| 城市页 | `/provinces/sichuan/chengdu/` | 城市嵌套在省下，强化层级 |
| 菜品索引 | `/dishes/` | 可按菜系/味型筛选（P1） |
| 菜品页 | `/dishes/dan-dan-noodles/` | 独立 canonical |
| 食谱打印 | `/dishes/dan-dan-noodles/print/` | P1，打印专用 |
| 餐厅索引 | `/restaurants/` | P1 |
| 餐厅页 | `/restaurants/{restaurant-slug}/` | 用城市前缀或唯一 slug，避免重名 |
| 集合页 | `/collections/spicy-food-in-china/` | P1 |
| 搜索 | `/search/?q=` | 结果页可分享；`noindex` |
| 方法论 | `/about/methodology/` | 信任页面 |
| 纠错 | `/corrections/` | 报错入口与处理说明 |
| 关于 | `/about/` | 团队、编辑标准、联系方式 |
| 隐私/ Cookie | `/privacy/`、`/cookies/` | AdSense/CMP 必需 |
| 条款 | `/terms/` | 使用条款 |
| 免责声明 | `/disclaimer/` | 价格、营业时间、过敏原、旅行建议 |
| 联系 | `/contact/` | 广告、纠错、合作 |
| 广告文件 | `/ads.txt` | AdSense 授权卖方 |
| 站点文件 | `/robots.txt`、`/sitemap.xml` | 静态生成 |

### 4.4 全局导航

- **Header**：Logo；Explore（Provinces / Cities / Dishes）；Recipes；Restaurants（P1）；Search；About。
- **移动端**：保留搜索入口和 Explore；不要把所有入口塞进汉堡菜单。
- **Footer**：热门省份、热门城市、方法论、纠错、About、Privacy、Terms、Disclaimer、Contact、Newsletter（P1）。
- **面包屑**：所有层级页必须显示 `Home > Province > City > Dish` 路径；菜品页面包屑按起源地展示，但同时提供“Also popular in”链接。
- **广告披露**：广告位统一标注 “Advertisement”；隐私页说明 AdSense、Cookie 和第三方广告。

### 4.5 实体关系

- Province `1:N` City
- City `N:M` Dish（编辑策展，不以“起源地”为唯一依据）
- Dish `1:0..1` Recipe
- Dish `N:M` Restaurant（带 `must_order` 标记和排序）
- Restaurant `N:1` City
- Media `N:M` 任意实体
- Collection `N:M` Dish / City / Restaurant（P1）

---

## 5. 内容模型

所有内容进入结构化内容层（Markdown/MDX + frontmatter，或可导出静态文件的 headless CMS），禁止用富文本页面硬编码。英文为主，中文名、拼音、中文地址为必填辅助字段。

### 5.1 Province（省/省级行政区）

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| slug | 是 | 例：`sichuan` |
| name_en / name_zh / pinyin | 是 | 例：Sichuan / 四川 / Sìchuān |
| region | 是 | 华北、东北、华东、华中、华南、西南、西北 |
| hero_image / hero_credit | 是 | 原创或已授权；含摄影师与许可 |
| intro | 是 | 150–250 词，讲清饮食身份，不写百科套话 |
| cuisine_tags | 是 | 例：麻辣、发酵、酸辣、烟熏 |
| signature_dishes | 是 | 6–12 道，按编辑推荐排序 |
| featured_cities | 是 | 2–10 个城市，含一句话理由 |
| food_culture | 否 | 300–500 词，解释地理、移民、气候与味型 |
| best_season | 否 | 适合去吃的季节/节庆 |
| faq | 否 | 3–5 个真实搜索问题 |
| seo_title / seo_description | 是 | 模板 + 人工改写 |
| last_reviewed_at | 是 | 编辑复核日期 |

### 5.2 City（城市）

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| slug / name_en / name_zh / pinyin | 是 | 例：`chengdu` / Chengdu / 成都 / Chéngdū |
| province_id | 是 | 关联省页 |
| hero_image / hero_credit | 是 | |
| intro | 是 | 200–300 词，回答“为什么为吃来这座城” |
| quick_facts | 是 | 建议停留天数、人均预算、辣度、英文友好度、最佳季节 |
| top_dishes | 是 | 5–8 道，带排序和“为什么先吃它” |
| restaurant_ids | 是 | 3 家起，按编辑推荐排序 |
| neighborhoods | 是 | 吃什么、住在哪、适合步行/打车 |
| recipes | 否 | 关联可在本地复现的菜品 |
| one_day_plan | 否 | P1：早/午/下午/晚/夜宵 + 地图 |
| practical_tips | 否 | 点单、排队、支付、营业时间、辣度沟通 |
| faq | 否 | 3–5 个 |
| map_center / map_links | 是 | 经纬度 + Google/Apple Maps 外链 |
| last_verified_at | 是 | 餐厅与实用信息复核日期 |

### 5.3 Dish（菜品）

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| slug / name_en / name_zh / pinyin | 是 | 例：`dan-dan-noodles` / Dan Dan Noodles / 担担面 / Dàndàn miàn |
| literal_translation | 否 | 例：“carrying-pole noodles”，帮助记忆 |
| aliases | 否 | 常见英文拼写、方言名、旧译名 |
| origin | 是 | 省/市；可多值 |
| dish_type | 是 | 面食、饺子、烧烤、火锅、甜品、早餐等 |
| flavor_profile | 是 | 麻、辣、酸、甜、咸鲜、烟熏等 |
| spice_level | 是 | 0–5，附一句解释 |
| intro | 是 | 100–150 词，读完知道“是什么、为什么特别” |
| story | 否 | 150–300 词，历史/移民/地方差异 |
| media | 是 | 1 张主图 + 步骤图/视频 |
| recipe_id | 否 | 没有实测食谱时留空，页面显示“restaurant-only”状态 |
| restaurant_picks | 否 | 按城市分组的餐厅推荐 |
| variations | 否 | 地区变体、家庭做法差异 |
| dietary_tags / allergens | 否 | 素食友好、含花生、含麸质等 |
| faq | 否 | 3–5 个 |
| seo_title / seo_description | 是 | |
| last_reviewed_at | 是 | |

### 5.4 Recipe（食谱）

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| dish_id | 是 | 1:1 关联菜品 |
| yield | 是 | 2/4/6 人份，可切换 |
| prep_time / cook_time / total_time | 是 | 分钟 |
| difficulty | 是 | Easy / Medium / Advanced |
| ingredients | 是 | 数量、公制、英制、英文名、中文名、备注、替换建议 |
| equipment | 是 | 炒锅、蒸锅、温度计等；给替代方案 |
| steps | 是 | 5–12 步，每步一张图；含失败点提示 |
| video | 否 | YouTube 嵌入，必须有英文字幕 |
| tested_by / test_date / test_notes | 是 | 至少 1 次实测；记录调整 |
| tips / make_ahead / storage | 否 | 提前准备、保存、复热 |
| nutrition | 否 | 可选，不承诺医疗/健康功效 |
| print_layout | 是 | 只保留食材、步骤、备注，无广告 |

### 5.5 Restaurant（餐厅）

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| slug / name_en / name_zh | 是 | 中文名必填，英文名为常用译名或音译 |
| city_id | 是 | |
| address_en / address_zh | 是 | 英文地址可复制给司机 |
| geo | 是 | 经纬度 |
| cuisine / specialties | 是 | 菜系与招牌菜 |
| price_range | 是 | ¥ / ¥¥ / ¥¥¥ / ¥¥¥¥，附人均参考 |
| hours / closed_days | 是 | 结构化营业时间 |
| why_recommended | 是 | 40–80 词，必须具体：手艺、食材、做法、场景 |
| must_order | 是 | 1–3 道菜，关联 Dish |
| english_menu | 是 | Yes / Partial / No / Unknown |
| reservation / queue | 否 | 是否需预订、排队时段 |
| payment / phone / website | 否 | |
| sources | 是 | 至少 2 个可核实来源，或一次实地探访记录 |
| verified_by / last_verified_at | 是 | 谁、何时、怎么验证 |
| status | 是 | Open / Temporarily closed / Permanently closed / Needs review |
| disclosure | 否 | MVP 仅 AdSense；如未来有合作必须披露 |

### 5.6 Media（图片/视频）

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| type | 是 | image / video |
| url / local_path | 是 | 不 hotlink 第三方图 |
| credit / license | 是 | 摄影师、来源、授权范围 |
| alt_text | 是 | 英文，描述画面与用途 |
| caption | 否 | 补充信息，不重复 alt |
| width / height / duration | 是 | 避免 CLS |
| focal_point | 否 | 移动端裁切参考 |

### 5.7 Collection（集合，P1）

用于“按馋点浏览”和长尾 SEO：

- `/collections/spicy-food-in-china/`
- `/collections/chinese-breakfasts/`
- `/collections/vegetarian-friendly-chinese-dishes/`
- `/collections/noodle-dishes/`

每个集合至少 8 个条目、150 词编辑导语，不允许纯标签聚合。

### 5.8 SEO 字段（所有可索引实体）

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| primary_keyword | 是 | 一个页面只服务一个主搜索意图 |
| secondary_keywords | 否 | 3–8 个变体/长尾词，不堆砌 |
| search_intent | 是 | informational / recipe / commercial / local |
| seo_title / seo_description | 是 | 唯一；描述含实体名 + 用户收益 |
| canonical | 是 | 绝对 URL；筛选/排序参数 canonical 到主页面 |
| og_image | 是 | 1200×630；与页面主图一致或专用 |
| noindex | 是 | 搜索页、草稿、薄页面、法律页按需设置 |
| author / reviewer | 是 | E-E-A-T 署名；食谱需测试者 |
| published_at / updated_at | 是 | 显示 Updated；sitemap 用真实更新时间 |
| internal_links | 是 | 至少 2 条上下文内链 |

### 5.9 内容标准

- **双语命名**：所有菜品、城市、餐厅、地址保留中文；英文名后附拼音。
- **不用“正宗”做绝对判断**：用“one version of”“commonly made with”“in Chengdu, it is usually…”描述差异。
- **过敏原提示**：含花生、芝麻、麸质、 shellfish 等必须标注；页面底部有通用免责声明。
- **价格与营业时间**：显示“Last verified”日期；不要承诺实时准确。
- **AI 使用**：可用于资料整理和初稿，但食谱必须人工实测，事实必须人工核实；不生成虚构餐厅、菜品或评价。
- **图片版权**：优先原创；第三方图必须有明确授权；视频优先自有或已获嵌入许可。
- **AdSense 内容政策**：不发布薄内容、纯聚合页、自动生成页、误导性标题或侵犯版权的内容；不为“提高广告展示”而拆分页面。
- **广告资格**：只有达到发布门槛、且有编辑正文的页面才展示广告；法律页、搜索页、404 不展示广告。

### 5.10 发布门槛（防止薄页面）

| 页面 | 最低要求 |
| --- | --- |
| 省页 | 6 道菜 + 2 个城市 + 250 词 + 1 张原创主图 |
| 城市页 | 5 道菜 + 3 家餐厅 + 300 词 + 1 张原创主图 + 1 家已验证餐厅 |
| 菜品页 | 150 词 + 1 张图 + 至少 1 个食谱或 1 家餐厅推荐 |
| 食谱 | 已实测 + 5 步以上 + 至少 1 张步骤图 + 替换建议 |
| 餐厅页 | 40 词推荐理由 + 1 道关联菜 + 地址/营业时间/价格 + 验证日期 |
| 集合页 | 8 个条目 + 150 词导语 |

**广告资格门槛（与发布门槛分开）**

| 条件 | 要求 |
| --- | --- |
| 正文 | ≥ 300 词编辑内容，不是模板拼接 |
| 媒体 | ≥ 1 张原创/授权图片；食谱至少 1 张步骤图 |
| 内链 | ≥ 2 条上下文内链 |
| 页面类型 | 仅省/市/菜品/食谱/餐厅/集合；不含搜索、404、法律页 |
| 广告位 | 每页最多 3 个；移动端不遮挡正文 |

未达标的内容留在草稿，不发布、不进 sitemap、不展示广告。

---

## 6. 页面需求

### 6.1 首页

**目标**：让用户在 10 秒内理解“这里能做什么”，并把他们送到省、市或菜品。

**模块顺序**

1. Header + 搜索。
2. Hero：H1、副标题、搜索框、背景图/短视频。
3. 省份探索：按区域分组的省卡片，含中文名、代表菜、主图。
4. Start with a dish：6–8 道菜卡片，含地区、辣度、是否有食谱。
5. Cook this week：3 个食谱，含时间、难度。
6. Just verified：3 家餐厅，含城市、must-order、验证日期。
7. How Xiamian works：三步说明。
8. Newsletter（P1，可先隐藏）。
9. Footer。

**关键交互**

- 搜索框支持菜名、城市、省份、拼音；输入 2 个字符后出现分组建议。
- 省卡片 hover/focus 显示代表菜；移动端直接显示。
- 所有卡片键盘可达，图片有 alt。
- 首屏不显示广告；广告只可出现在首屏以下，避免推高 LCP 和误点击。

**验收标准**

- 移动端 LCP ≤ 2.5s（p75），CLS ≤ 0.1。
- 移动端首屏高度不超过 2 个屏幕；搜索框在 360px 宽度可用。
- 主要入口：省/市 ≤ 2 次点击到达；菜品 ≤ 3 次点击到达。
- 没有空 section；内容不足时隐藏而不是占位。
- 结构化数据：`WebSite` + `SearchAction` + `Organization`。

### 6.2 省索引页

**目标**：提供全国视角，帮助用户按区域或菜系偏好选择目的地。

**模块**

- H1 “Explore Chinese Food by Province”。
- 按区域分组的省列表/卡片。
- 筛选：区域、味型（辣、酸、甜、烟熏等）。
- 每个省卡：英文名 + 中文名 + 一句饮食身份 + 代表菜缩略图。

**说明**

- MVP 可使用列表/网格，不依赖中国地图；地图涉及边界与合规风险，且对移动端可用性帮助有限。
- 未发布的省不显示“Coming soon”占位，避免点击空页。

### 6.3 省页

**目标**：回答“这个省吃什么、为什么这样吃、先去哪个城市”。

**模块顺序**

1. 面包屑。
2. Hero：省名英文/中文、拼音、一句话饮食身份、主图。
3. Intro：150–250 词。
4. 味型标签：麻辣、酸辣、发酵、烟熏、甜味等。
5. Signature dishes：6–12 道，按推荐排序。
6. Cities to eat in：城市卡，含“为什么去”和 2–3 道代表菜。
7. Cook at home：该省可复现的食谱。
8. Food culture（可选）：地理、气候、移民、节庆。
9. FAQ：3–5 个。
10. Related provinces。

**验收标准**

- 至少 6 道菜、2 个城市；否则不发布。
- 每个城市卡必须有一句具体理由，不能只写“known for food”。
- 所有菜品卡链接到菜品页；城市卡链接到城市页。
- 结构化数据：`BreadcrumbList` + `ItemList`。

### 6.4 城市页

**目标**：这是产品最核心的“决策页”——用户看完就能决定吃什么、去哪家。

**模块顺序**

1. 面包屑。
2. Hero：城市名、省名、H1“What to Eat in {City}”、主图、最后验证日期。
3. Quick facts：建议停留、人均、辣度、英文友好度、最佳季节。
4. **Top dishes**：5–8 道，排序 + 每道一句“为什么先吃它”。
5. **Where to eat**：餐厅卡片；支持按菜品、街区、价格、英文菜单筛选。
6. Map：懒加载；默认不加载第三方地图脚本。
7. Cook {City} at home：关联食谱。
8. One-day eating plan（P1）：早/午/下午/晚/夜宵 + 路线。
9. Practical tips：点单、排队、支付、营业时间、辣度沟通。
10. FAQ。
11. Report an issue。
12. 广告位：导语后 1 个、Top dishes 后 1 个、文末 1 个；移动端随正文流，不做悬浮遮挡。

**餐厅卡片字段**

- 店名（英文 + 中文）
- 推荐理由（40–80 词）
- Must-order（1–3 道菜，链接菜品页）
- 街区、价格带、英文菜单状态
- 营业时间摘要
- Last verified

**关键交互**

- 筛选状态写入 URL，可分享/回退。
- 地图点击后才加载；同时提供 Google Maps / Apple Maps 外链。
- 餐厅卡片可展开看完整理由，不跳页也能比较。
- “Last verified”可点击查看验证说明。

**验收标准**

- 至少 5 道菜 + 3 家餐厅 + 300 词；否则不发布。
- 移动端首屏能看到 H1、城市名、Top 3 菜品入口。
- 移动端筛选器以抽屉/底部面板呈现，不横向溢出；地图默认显示“打开地图”按钮。
- 筛选结果为空时有明确空状态和重置按钮。
- 所有营业时间/价格带“Last verified”。
- 结构化数据：`BreadcrumbList` + `ItemList`；餐厅用 `Restaurant`。

### 6.5 菜品页

**目标**：同时服务“我想做”和“我想吃”的两类意图，是 SEO 的主力页面。

**模块顺序**

1. 面包屑（按起源地）。
2. Hero：英文名、中文名、拼音、发音提示、一句话定义、主图、标签（辣度/类型/是否有食谱）。
3. Quick facts：起源、味型、辣度、难度、时间、过敏原。
4. What is it：100–150 词。
5. Where to eat：按城市分组的餐厅推荐；先选城市，再看店。
6. Cook it：食谱模块（如有）。
7. Regional variations：地区变体。
8. Substitutions：海外食材替换。
9. FAQ。
10. Related dishes。
11. 广告位：What is it 后 1 个、食谱结束后 1 个、文末 1 个；不在步骤中间插广告。

**无食谱状态**

如果这道菜不适合家庭复现（如需要挂炉、整鸭、专业设备），页面显示：

- “Restaurant-only dish” 说明。
- 为什么不适合在家做。
- 最值得去吃的城市和店。
- 替代的“home-friendly”同类菜链接。

**验收标准**

- 有食谱时，`Recipe` 结构化数据通过 Google Rich Results 测试。
- 食材支持 2/4/6 人份切换，单位支持公制/英制。
- 打印视图只保留食谱内容，不打印导航和广告。
- 视频使用 facade（点击后加载），有英文字幕。
- 无食谱时页面仍然完整，不出现空白 tab。
- 移动端食材表转为卡片/两列，不出现横向滚动；步骤图宽度不超过视口。

### 6.6 食谱模块

**目标**：让海外家庭厨房能成功复现，而不是“看起来像”。

**结构**

- 顶部：份量、准备/烹饪/总时间、难度、设备。
- 食材： checkbox、数量、公制/英制、中文名、备注、替换。
- 步骤：编号、文字、步骤图、失败点提示。
- 视频：嵌入 + 章节（P1）。
- Tips：提前准备、保存、复热。
- 来源与测试：谁测试、何时、调整记录。
- 打印/保存。

**关键规则**

- 替换建议必须具体：例如“Shaoxing wine → dry sherry + 1 tsp sugar”，而不是“用别的酒”。
- 不把“适量”“少许”作为唯一计量；给出克数/毫升/茶匙。
- 辣椒、花椒、盐等给出范围，并说明如何逐步调整。
- 不承诺健康功效；营养信息可选。
- 食谱步骤中间不插广告；广告只在食材前或步骤结束后。
- 打印视图不加载 AdSense、分析脚本和视频 iframe。

### 6.7 餐厅页

**目标**：回答“为什么去、点什么、怎么去、现在去合适吗”。

**模块**

1. Hero：店名、中文名、城市、菜系、价格带、主图。
2. Why we recommend：40–80 词，具体到做法/食材/场景。
3. What to order：1–3 道 must-order，链接菜品页。
4. Photos：店面、招牌菜、菜单/环境。
5. Practical info：英文/中文地址、地图、营业时间、电话、英文菜单、预订、排队。
6. Last verified + 验证说明。
7. Report an issue。
8. Nearby alternatives。
9. 广告位：仅文末 1 个；页面不足 300 词或信息待复核时不展示广告。

**状态处理**

- 临时停业：顶部 banner，保留页面，提供替代店。
- 永久停业：banner + 替代店；90 天后评估 410 或保留并 `noindex`。
- 信息待复核：显示“Needs review”，不显示为推荐。

### 6.8 搜索

**目标**：让用户用英文、拼音或中文快速到达实体页。

**P0**

- 全站搜索：省、市、菜品、餐厅。
- 输入 2 字符后出现分组建议。
- 结果页支持按类型筛选。
- 无结果时推荐热门菜品/城市，不显示空白。

**P1**

- 拼音与常见错拼容错。
- “按馋点”筛选：辣、麻、酸、甜、面、饺子、素食友好。
- 最近浏览/本地保存。

**验收标准**

- 搜索响应 < 200ms（静态索引）。
- 中文、英文、拼音都能命中同一实体。
- 结果页 URL 可分享。
- 搜索结果页 `noindex, follow`，不展示广告。

### 6.9 关于 / 方法论 / 纠错 / 法律页

**目标**：建立 E-E-A-T，解释“凭什么信你”。

**内容**

- 我们如何测试食谱：至少一次实测、记录调整、拍摄成品。
- 我们如何选餐厅：实地探访或至少 2 个可核实来源；不接受付费排名。
- 我们如何赚钱：目前只使用 Google AdSense；广告不影响编辑推荐；不接付费排名。
- 团队与贡献者：姓名、角色、相关经历。
- 纠错流程：用户提交 → 编辑核实 → 更新页面 → 记录变更。
- Privacy Policy：说明 AdSense、Cookie、日志、第三方广告和用户权利。
- Cookie Policy：列出必要/广告/分析 Cookie；与 CMP 一致。
- Terms：使用条款、知识产权、免责声明。
- Disclaimer：价格、营业时间、过敏原、旅行/健康建议不构成保证。
- Contact：邮箱、纠错表单、广告/合作联系。

**验收标准**

- 每个页面 footer 可到达方法论、纠错、Privacy、Terms、Disclaimer、Contact。
- 纠错表单收集页面 URL、问题类型、说明、可选截图/邮箱。
- 承诺 3 个工作日内响应，不承诺一定修改。
- 法律页 `noindex, follow`，不展示广告；但必须可被 AdSense 审核访问。

### 6.10 全局组件

| 组件 | 要求 |
| --- | --- |
| Header | 搜索、Explore、Recipes、Restaurants（P1）、About；移动端不隐藏搜索 |
| Footer | 热门省份/城市、方法论、纠错、About、Privacy、Terms、Disclaimer、Contact、Newsletter（P1） |
| Breadcrumb | 所有层级页；含 `BreadcrumbList` |
| Search | 全局可用；支持键盘上下选择 |
| Save | P1；localStorage，无需账号 |
| Share | 原生分享 + 复制链接 |
| Report issue | 每个城市/餐厅/食谱页都有 |
| Newsletter | P1；首页、城市页、footer；双重确认；不作为流量来源 |
| Cookie consent | Google 认证 CMP；默认拒绝非必要；与 AdSense 隐私信息一致 |
| AdSlot | 固定高度容器；标注 Advertisement；懒加载；不遮挡正文 |
| Mobile nav | 抽屉式导航；搜索优先；焦点锁定与 Esc 关闭 |
| Skip link | 键盘用户可直接跳到正文 |
| Language note | 英文站，中文名/拼音作为辅助，不做半翻译 |

### 6.11 广告位规范（AdSense）

**原则**：广告是收入来源，但不能成为 SEO 与移动体验的敌人。MVP 关闭 Auto ads，使用手动广告位。

| 位置 | 桌面 | 移动 | 说明 |
| --- | --- | --- | --- |
| 首屏 | 禁止 | 禁止 | 不把广告放在 H1 之前或首屏正中 |
| 导语后 | 1 个 | 1 个 | 正文首段之后；与内容有明确间隔 |
| 内容中段 | 1 个 | 1 个 | 城市页 Top dishes 后 / 菜品页 What is it 后 |
| 文末 | 1 个 | 1 个 | 相关推荐之前或之后，避免误点 |
| 侧栏 | P1 | 无 | 桌面可选；移动端不做悬浮侧栏 |
| 锚定/插屏 | 禁止 | 禁止 | 不遮挡内容、不诱导点击 |

**技术与政策要求**

- 每个广告容器有固定 `min-height`，避免 CLS；下方内容不被推挤。
- 广告脚本异步加载；首屏以下广告懒加载；不阻塞 LCP。
- 广告位标注 “Advertisement”；与编辑内容视觉区分。
- 每页最多 3 个广告；搜索结果、404、法律页、薄页面不展示。
- 不诱导点击、不把广告伪装成导航/下载按钮、不在广告旁放误导图片。
- 启用 `ads.txt`；发布商 ID 由运营提供，代码中不硬编码测试 ID。
- EEA/UK/瑞士：启用 Google 认证 CMP；未同意前不加载个性化广告 Cookie。
- 监控无效流量；不自己点击广告，不鼓励他人点击。

### 6.12 移动端规范

**目标**：手机是主战场，不是桌面版的缩小版。

| 项目 | 要求 |
| --- | --- |
| 设计宽度 | 360px 起；重点验收 390px、430px、768px |
| 正文 | 16px 起；行高 1.6–1.75；每行 35–50 个英文字符 |
| 点击目标 | ≥ 44×44px；相邻链接间距 ≥ 8px |
| 导航 | 顶部搜索常驻；菜单用抽屉；不依赖 hover |
| 图片 | `srcset` + `sizes`；首图 `fetchpriority=high`；其余懒加载 |
| 表格 | 食材/价格/营业时间在窄屏转为卡片，不横向滚动 |
| 地图 | 默认“Open in Google Maps / Apple Maps”按钮；不自动加载重地图 |
| 广告 | 随内容流；固定高度；不覆盖按钮/正文；最多 3 个 |
| 表单 | 原生键盘类型；大输入框；错误信息在字段附近 |
| 字体 | 自托管 WOFF2；`font-display: swap`；最多 2 个字重 |
| 动效 | 尊重 `prefers-reduced-motion`；不做自动播放视频 |
| 验收设备 | 真实 iPhone Safari + Android Chrome；4G 限速 |

**移动端验收门槛**

- 无横向滚动；360px 下所有按钮可点。
- 首屏 LCP ≤ 2.5s、CLS ≤ 0.1、INP ≤ 200ms（p75）。
- 广告加载前后无布局跳动；广告不遮挡正文超过 20% 视口。
- 食谱在手机上可单手完成“看食材 → 看步骤 → 打印/保存”。
- 搜索、筛选、地图外链在 4G 网络下可用。

---

## 7. 功能需求清单

| ID | 功能 | 优先级 | 验收要点 |
| --- | --- | --- | --- |
| FR-01 | 省/市层级浏览 | P0 | 首页 → 省 → 市 ≤ 2 次点击；面包屑正确 |
| FR-02 | 省页聚合 | P0 | 代表菜、城市、食谱、FAQ 均可配置 |
| FR-03 | 城市页决策模块 | P0 | Top dishes 排序、餐厅筛选、地图外链、验证日期 |
| FR-04 | 菜品页 | P0 | 双语名、味型、餐厅推荐、食谱/无食谱状态 |
| FR-05 | 食谱模块 | P0 | 份量切换、单位切换、打印、结构化数据 |
| FR-06 | 餐厅页 | P0 | 推荐理由、must-order、营业时间、状态、验证 |
| FR-07 | 静态站内搜索 | P0 | Pagefind 构建索引；英/中/拼音命中；无服务端 |
| FR-08 | 城市页筛选 | P0 | 菜品/街区/价格/英文菜单；URL 可分享 |
| FR-09 | 地图与导航 | P0 | 懒加载；Google/Apple Maps 外链 |
| FR-10 | 食谱打印 | P0 | 干净排版；不打印导航/广告 |
| FR-11 | 报错/纠错 | P0 | 页面级入口；工单记录；3 个工作日响应 |
| FR-12 | SEO 元数据 | P0 | 每页唯一 title/description/H1/canonical |
| FR-13 | 结构化数据 | P0 | Recipe/Restaurant/Video/Breadcrumb/FAQ/ItemList |
| FR-14 | Sitemap/robots | P0 | 按类型分 sitemap；草稿不进 sitemap |
| FR-15 | 媒体管线 | P0 | 原创/授权、alt、响应式、AVIF/WebP |
| FR-16 | 内容工作流 | P0 | 草稿/审核/发布/待复核；预览；版本 |
| FR-17 | 新鲜度管理 | P0 | 6 个月提醒；过期显示 Needs review |
| FR-18 | 数据分析 | P0 | Cloudflare Web Analytics + GSC + AdSense；无暗模式 |
| FR-19 | 可访问性 | P0 | WCAG 2.2 AA；键盘、对比度、字幕 |
| FR-20 | 性能预算 | P0 | LCP/INP/CLS 达标；含广告后的 CLS；视频 facade |
| FR-21 | AdSense 接入 | P0 | 广告脚本、ads.txt、发布商 ID、广告位配置 |
| FR-22 | 同意管理 | P0 | Google 认证 CMP；EEA/UK 未同意不加载个性化广告 |
| FR-23 | 广告位与 CLS | P0 | 固定高度；最多 3 个；不遮挡正文；不诱导 |
| FR-24 | 法律与信任页 | P0 | Privacy/Cookies/Terms/Disclaimer/Contact/About |
| FR-25 | 移动优先响应式 | P0 | 360px 起；无横向滚动；44px 点击目标；真实设备验收 |
| FR-26 | 静态表单 | P0 | 纠错/联系走第三方表单或 mailto；无服务端 |
| FR-27 | Cloudflare Pages 部署 | P0 | 纯静态产物；自定义域名；SSL；预览环境 |
| FR-28 | SEO 关键词与内链 | P0 | 每页主关键词/意图；≥2 条上下文内链 |
| FR-29 | 本地保存 | P1 | localStorage；无账号；可清除 |
| FR-30 | 一日吃法 | P1 | 5 个时段 + 地图 + 预算 |
| FR-31 | 按馋点集合 | P1 | 8+ 条目；独立 canonical；内链 |
| FR-32 | 拼音/错拼搜索 | P1 | “gongbao” 命中宫保鸡丁 |
| FR-33 | Newsletter | P1 | 仅留存；双重确认；不作流量来源 |
| FR-34 | 图片外置（R2） | P1 | 文件数/体积接近 Cloudflare Pages 限制时启用 |
| FR-35 | VPS 迁移就绪 | P2 | 静态产物可直接由 Nginx/Caddy 服务 |
| FR-36 | 中文界面 | P2 | 全站本地化，不做机器直译 |

---

## 8. 关键流程

### 8.1 旅行者：从搜索到进店

1. Google 搜索 “what to eat in Chengdu”。
2. 落地城市页，首屏看到 H1、Top 3 菜品、最后验证日期。
3. 浏览 Top 5 菜品，点进“担担面”菜品页。
4. 在“Where to eat”选择春熙路附近，查看 2 家店。
5. 打开餐厅页，确认 must-order、营业时间、英文菜单。
6. 点击 Google Maps 导航。

**成功信号**：地图/导航点击、餐厅页停留 > 60s、返回城市页继续浏览。

### 8.2 家庭厨师：从菜名到出锅

1. 搜索 “dan dan noodles recipe”。
2. 落地菜品页，看到“有实测食谱”标签。
3. 切换 4 人份、英制单位。
4. 查看食材替换（绍兴酒、芽菜、花椒）。
5. 播放 30 秒步骤视频确认状态。
6. 打印食谱或保存到本地。

**成功信号**：打印/保存、视频播放 ≥ 25%、步骤区滚动 ≥ 75%。

### 8.3 浏览者：从首页到地区理解

1. 首页点击“Sichuan”。
2. 省页读 150 词导语，扫味型标签和代表菜。
3. 点击“Chengdu”城市卡。
4. 城市页看 Top dishes 和街区建议。
5. 继续浏览相关菜品/邻近城市。

**成功信号**：浏览深度 ≥ 3 页、继续浏览相关城市/菜品。

### 8.4 搜索落地：从 SERP 到广告曝光

1. 用户从 Google 结果页进入城市/菜品页。
2. 页面在构建时已输出完整正文；不等待 JS 才显示内容。
3. 首屏无广告；用户滚动到正文后，固定高度广告容器进入视口。
4. EEA/UK 用户先看到 CMP；拒绝则只加载非个性化广告或不加载广告。
5. 广告异步填充；不推动正文；用户继续阅读/点击餐厅/打印食谱。

**成功信号**：广告可见率 ≥ 50%、CLS ≤ 0.1、页面停留/滚动深度不因广告下降。

### 8.5 移动端：单手完成一次决策

1. 用户在手机上从 Google 进入城市页。
2. 首屏看到 H1、城市名、Top 3 菜品和“Open map”按钮。
3. 用底部筛选抽屉按“English menu / ¥¥ / neighborhood”筛选。
4. 点开餐厅卡片，查看 must-order 和营业时间。
5. 点击 Google Maps/Apple Maps 外链，跳转原生地图。

**成功信号**：地图点击、餐厅页停留、无横向滚动、CWV 通过。

### 8.6 异常流程

| 场景 | 行为 |
| --- | --- |
| 城市未发布 | 不展示入口；直接访问返回 404 + 推荐最近城市 |
| 菜品无食谱 | 显示 restaurant-only 说明 + 去哪吃 + 同类可做菜 |
| 餐厅停业 | 顶部 banner + 替代店；不直接 404 |
| 餐厅信息过期 | 显示 Needs review；仍可查看但弱化推荐 |
| 搜索无结果 | 推荐热门城市/菜品 + 拼写建议 |
| 图片加载失败 | 显示有 alt 的占位图，不阻塞布局 |
| 视频不可用 | 显示文字步骤 + “Watch on YouTube”链接 |
| 用户报错 | 记录 URL/类型/说明；3 个工作日内核实 |
| 广告未填充 | 保留容器高度或收起，不留下大块空白；不重复刷新 |
| CMP 拒绝 | 只加载非个性化广告或不加载；正文不受影响 |
| Cloudflare 构建失败 | 保留上一版部署；构建日志告警；不发布半成品 |

---

## 9. SEO 与增长

> 自然搜索是唯一主动获客渠道。SEO 不是“上线后优化”，而是页面模板、内容模型和发布流程的一部分。

### 9.1 搜索意图与关键词地图

| 页面 | 主意图 | 示例查询 | 内容要求 |
| --- | --- | --- | --- |
| 省页 | informational | “Sichuan food guide”, “what to eat in Sichuan” | 菜系身份、代表菜、城市入口 |
| 城市页 | commercial / local | “what to eat in Chengdu”, “Chengdu food guide” | Top 菜、餐厅、街区、预算 |
| 菜品页 | informational / recipe | “dan dan noodles recipe”, “what is dan dan noodles” | 定义、食谱、替换、去哪吃 |
| 餐厅页 | branded / local | “{restaurant} menu”, “{restaurant} review” | 推荐理由、must-order、营业信息 |
| 集合页 | informational | “spicy Chinese food”, “Chinese breakfast” | 编辑导语、8+ 条目、内链 |

规则：

- 一个页面只服务一个主搜索意图；建新页前先查是否已有页面覆盖。
- 先用 Google Search Console 的真实 query 找长尾，再扩内容；不凭感觉堆关键词。
- 不创建“同义词换皮”页面；重复意图合并到同一 canonical。
- 城市页优先抢 “what to eat in {city}” 和 “{city} food guide”，不要一开始就抢 “best restaurants in China” 这类过大词。

### 9.2 内容集群与内链

- 集群结构：`Province hub → City pages → Dish pages → Restaurant pages`。
- 每个城市页至少链接 5 道菜；每道菜至少链接 2 家餐厅；每家餐厅链接 must-order 菜品。
- 每个已发布页面距离首页 ≤ 3 次点击；禁止 orphan page。
- 城市页与菜品页之间使用上下文内链，不做纯 footer 链接堆。
- 发布新页时同步更新至少 2 个已有页面的入链；发布检查。

### 9.3 页面标题模板

| 页面 | Title 模板 | H1 |
| --- | --- | --- |
| 省页 | `{Province} Food Guide: What to Eat & Where to Try It — Xiamian` | `{Province} Food Guide` |
| 城市页 | `What to Eat in {City}: {N} Dishes & Restaurants Worth It — Xiamian` | `What to Eat in {City}` |
| 菜品页 | `{Dish} ({Chinese}): Recipe, Video & Where to Eat — Xiamian` | `{Dish} ({Chinese})` |
| 餐厅页 | `{Restaurant}: What to Order & Why It’s Worth It — Xiamian` | `{Restaurant}` |
| 集合页 | `{Theme} in China: {N} Dishes to Try — Xiamian` | `{Theme} in China` |

规则：

- 每页唯一 title/description/H1；描述 140–160 字符。
- 不堆关键词；不写“best”除非有编辑依据。
- 标题优先包含实体名（城市/菜品）+ 用户收益，不写品牌口号。

### 9.4 结构化数据

| 页面 | Schema |
| --- | --- |
| 全站 | `Organization`、`WebSite` + `SearchAction` |
| 省/市 | `BreadcrumbList`、`ItemList` |
| 菜品（有食谱） | `Recipe`、`VideoObject`（如有）、`FAQPage`（如有） |
| 餐厅 | `Restaurant`（`LocalBusiness` 子类型）、`BreadcrumbList` |
| 集合 | `ItemList`、`BreadcrumbList` |

注意：

- 没有真实评分就不要加 `aggregateRating`。
- `Recipe` 的图片、时间、份量必须与页面一致。
- 视频必须有可访问的 transcript 或字幕。

### 9.5 技术 SEO

- 构建时输出完整 HTML；正文不依赖客户端渲染。
- 每页 canonical；筛选/排序参数 canonical 到主页面；搜索页 `noindex`。
- 分类型 sitemap：pages、provinces、cities、dishes、restaurants、collections；`lastmod` 用真实更新时间。
- 草稿、未达标、重复页面 `noindex`；不提交 sitemap。
- 图片：描述性文件名、alt、`srcset`、AVIF/WebP、懒加载（hero 除外）。
- 404/410 策略：永久停业餐厅先 banner + 替代，90 天后评估 410。
- 用 `_redirects` 管理旧 URL；避免重定向链。
- 不做机器翻译的英文页面；所有英文经母语编辑。
- 提交 Google Search Console 与 Bing Webmaster；监控索引覆盖、CWV、查询和 CTR。
- 初期不需要 `hreflang`；英文站只有一套语言版本。

### 9.6 E-E-A-T

- 作者/测试者署名与简介；至少一位英文母语编辑。
- 食谱显示测试日期、测试次数、调整记录。
- 餐厅显示最后验证日期、验证方式、来源。
- 方法论页解释选店与测试标准；纠错页记录变更。
- 引用来源；不复制他人食谱全文；改编注明灵感来源。
- 不用虚构评分/评论；不把广告主写成“编辑推荐”。

### 9.7 冷启动（SEO-only）

1. **种子内容**：先做 1 个省 + 2 个城市 + 15 道菜 + 30 家店，验证模板和内容成本。
2. **长尾优先**：`city + dish + where to eat`、`dish + recipe + substitutions`。
3. **外链/数字 PR**：本地美食媒体、厨师、旅游/文化网站、资源页；不做付费链接。
4. **内容刷新**：每 6 个月更新价格、营业时间、Top dishes；用 GSC 低 CTR 页面改标题/摘要。
5. **内链**：新页发布即接入省/市/菜集群；不让页面靠 sitemap 孤零零被发现。
6. **不做**：批量 AI 页面、购买链接、无编辑审核的城市模板、把社交媒体当流量渠道。

SEO 节奏预期：

- 0–3 个月：收录与模板验证，流量很小。
- 3–6 个月：长尾词开始起量，重点看 query 与 CTR。
- 6–12 个月：内容集群形成复利，开始接近 AdSense 收入目标。
- 不在 90 天内用“流量没爆”判断项目失败；用收录率、排名词数、内容产出与 CWV 判断。

### 9.8 SEO 与 AdSense 的冲突管理

- 广告只在正文之后出现；不在 H1 前、不在首屏正中。
- 每页最多 3 个广告；移动端广告不遮挡正文超过 20% 视口。
- 固定广告容器高度；广告加载不推动内容；监控 CLS。
- 薄页面、法律页、搜索页、404 不展示广告。
- 不为了广告收入拆分页面或制造“翻页”；不做诱导点击。
- 每月按页面类型看 RPM 与 CWV；如果某类页面 RPM 低且体验差，减少广告位。

### 9.9 索引与质量监控

| 频率 | 检查 |
| --- | --- |
| 每周 | GSC 索引覆盖、查询、CTR、CWV；AdSense 政策中心 |
| 每月 | orphan pages、404、重定向链、重复 title、薄页面、sitemap diff |
| 每季度 | 关键词地图复盘、内容合并/删除、内链审计 |
| 每 6 个月 | 餐厅/城市信息复核；食谱复测 |

构建失败、sitemap 异常、AdSense 政策警告必须有告警。

---

## 10. 技术方案（静态优先）

### 10.1 技术约束

- 托管：Cloudflare Pages 免费计划，部署产物只有静态 HTML/CSS/JS/图片。
- 运行时：MVP 不使用数据库、服务端搜索、登录、Cloudflare Functions/Workers 或实时 API。
- 内容：所有页面在构建时生成；用户打开页面不等待接口返回正文。
- 广告：AdSense 客户端脚本；同意管理在浏览器端完成。
- 迁移：静态产物必须能原样搬到 VPS（Nginx/Caddy），不绑定 Cloudflare 专有运行时。
- 终端：移动优先；先保证 360–430px 体验，再增强桌面。

### 10.2 参考 yiyouke.com 的静态方案

可公开查看的静态产物仓库：`https://github.com/jumpfrog/yiyouke.com`

| 观察 | 结论 |
| --- | --- |
| README 标明 “Generated static output”，约 13,341 个 HTML 页面、12,470 个 sitemap URL | 静态生成可以支撑万级页面，不必须上 VPS |
| HTML 资源路径为 `/_astro/...` | 使用 Astro 构建 |
| 图片域名 `img.yiyouke.com`，README 说明使用 Cloudflare R2 | HTML 与图片分离，避免 Pages 文件数/体积压力 |
| `robots.txt` 含 Cloudflare Managed content；站点在 Cloudflare 后面 | 静态站 + Cloudflare 是可行组合 |
| 直接抓取首页返回 403 | 有 Bot 防护；做 SEO 时要确认 Googlebot 可正常抓取，别误伤搜索爬虫 |

虾面不需要一上线就做 1.3 万页。参考它的**架构**，不要参考它的**页面数量**；继续执行发布门槛，避免薄页面。

### 10.3 推荐技术栈

| 层 | 选择 | 理由 |
| --- | --- | --- |
| 静态生成 | Astro | 内容优先、默认零 JS、支持 Content Collections、图片优化、sitemap、结构化数据；与 yiyouke.com 产物一致 |
| 内容 | Markdown/MDX + YAML/JSON 数据 | Git 可审阅；构建时校验；不依赖数据库 |
| Schema | Zod | 构建时校验必填字段、URL、日期、关联关系 |
| 搜索 | Pagefind | 构建时生成静态索引；纯前端搜索；无需服务端 |
| 样式 | 原生 CSS + design tokens | 轻量、可控；避免重型 UI 框架 |
| 交互 | 原生 JS / Astro islands | 只在搜索、筛选、食谱缩放等必要处加载 JS |
| 图片 | Astro `<Image>` / sharp | 构建时输出 AVIF/WebP、响应式尺寸 |
| 托管 | Cloudflare Pages | 免费、全球 CDN、自动 SSL、Git 部署 |
| 图片外置 | Cloudflare R2（P1） | 文件数/体积接近 Pages 限制时启用；自定义域名 `img.xiamian.com` |
| 表单 | Formspree / Tally / Google Forms | 静态站无服务端；纠错/联系可用第三方或 mailto |
| 分析 | Cloudflare Web Analytics + GSC + AdSense | 免费、轻量；SEO 与收入数据分开看 |
| 广告 | Google AdSense + Google 认证 CMP | 唯一收入来源；合规与同意管理 |

**不选**：

- WordPress/数据库：需要 PHP/MySQL，违背静态-only 与免费托管约束。
- Next.js 全栈/SSR：MVP 不需要服务端能力，JS 与运维复杂度更高。
- 自建搜索服务器：Pagefind 足够；等有明确需求再上 VPS。
- Cloudflare Functions 做表单/搜索：保持“只上传静态文件”，避免未来迁移绑定。

### 10.4 架构图

```text
Markdown/MDX + YAML/JSON data
        │
        ▼
Astro build
  ├── Zod content validation
  ├── image optimization (AVIF/WebP)
  ├── sitemap + robots + structured data
  └── Pagefind static search index
        │
        ▼
dist/  (HTML, CSS, JS, images, search index)
        │
        ├── Cloudflare Pages  → HTML/CSS/JS
        └── Cloudflare R2     → images (P1, optional)
                │
                ▼
        Browser (mobile-first)
                ├── AdSense (after consent)
                ├── Cloudflare Web Analytics
                └── Google Search Console
```

### 10.5 建议目录结构

```text
src/
  content/
    provinces/*.md
    cities/*.md
    dishes/*.md
    recipes/*.md
    restaurants/*.md
  components/
  layouts/
  pages/
  lib/
    schema.ts
    seo.ts
  styles/
public/
  images/            # MVP：构建前优化后的图片
  fonts/
  ads.txt
  robots.txt
scripts/
  validate-content.ts
  check-links.ts
```

### 10.6 构建与发布

**方式 A：Cloudflare Pages Git 集成（推荐）**

1. 内容提交到 GitHub。
2. Cloudflare Pages 监听 `main`，执行 `npm run build`。
3. 输出目录 `dist/`。
4. 预览部署用于审阅；生产部署走合并。
5. 自定义域名 + 自动 SSL；`www` 301 到 canonical 域名。

**方式 B：本地构建 + Direct Upload（只上传静态文件）**

1. 本地/CI 执行 `npm run build`。
2. 用 Wrangler 或 Cloudflare 控制台上传 `dist/`。
3. 不消耗 Pages 构建次数，适合内容更新频率低或构建时间长的阶段。

**Cloudflare Pages 免费计划关键限制（上线前复核）**

| 限制 | 数值 | 对虾面的影响 |
| --- | --- | --- |
| 构建次数 | 500 次/月 | 每次内容提交都触发构建，需合并提交/批量发布 |
| 并发构建 | 1 | 多人同时发布要排队 |
| 单次构建时长 | 20 分钟 | 页数/图片优化过多可能超时；需要缓存或拆批 |
| 文件数 | 20,000/站点 | 图片变体是主要风险；接近上限时迁 R2 |
| 单文件大小 | 25 MiB | 图片/视频不会接近；不要把视频放仓库 |
| 静态请求/带宽 | 不限量（合理使用） | 适合 SEO 流量增长 |
| 自定义域名 | 100/项目 | 足够 |

参考：Cloudflare Pages Limits（`https://developers.cloudflare.com/pages/platform/limits/`）。

**发布文件**

- `_headers`：缓存策略、安全头、预览环境 `X-Robots-Tag: noindex`。
- `_redirects`：旧 URL、尾斜杠、`www`、停业餐厅跳转。
- `404.html`：静态 404，`noindex`。
- `robots.txt`：允许 Googlebot；指向 sitemap；不误伤搜索爬虫。
- `sitemap.xml` + 分类型 sitemap。
- `ads.txt`：AdSense 发布商 ID。

### 10.7 静态化后的功能实现

| 需求 | 静态实现 | 限制/替代 |
| --- | --- | --- |
| 站内搜索 | Pagefind 构建索引；前端查询 | 无实时个性化；索引随构建更新 |
| 城市页筛选 | URL 参数 + 预生成 JSON + 前端筛选 | 筛选页 `noindex`；主页面 canonical |
| 食谱份量/单位 | 前端 JS 按比例换算 | 不写数据库；打印用 CSS |
| 纠错/联系表单 | Formspree/Tally/Google Forms + honeypot | 第三方依赖；隐私页披露 |
| Newsletter | Buttondown/Mailchimp 嵌入（P1） | 仅留存，不作流量来源 |
| 地图 | Google/Apple Maps 外链；可选静态地图图 | 不做重型嵌入地图 |
| 餐厅营业时间 | 构建时数据 + Last verified | 不承诺实时；过期显示 Needs review |
| 广告 | AdSense 脚本 + 手动广告位 | 需 CMP、ads.txt、政策审核 |
| 分析 | Cloudflare Web Analytics + GSC | 无服务端日志；用 GSC 看 SEO |
| 评论/账号 | MVP 不做 | 避免审核、隐私与后端成本 |

### 10.8 图片与媒体策略

- MVP 图片随站点部署；每道菜 1 张主图 + 3–5 张步骤图；每家餐厅 1–2 张。
- 构建时生成 2–3 个宽度，不生成过多变体；优先 AVIF，WebP 兜底。
- 预算：hero ≤ 200KB，内容图 ≤ 150KB；单页初始传输（不含广告）≤ 1MB。
- 视频不托管在 Pages；用 YouTube facade，点击后加载；提供文字步骤。
- 当部署文件数接近 15,000 或构建时间接近 20 分钟，迁 R2：`img.xiamian.com`，HTML 里用绝对图片 URL。
- R2 只存图片，不存 HTML；HTML 仍在 Pages，保持迁移简单。

### 10.9 AdSense 集成

1. **申请前**：至少 30 个高质量可索引页面 + Privacy/Terms/Disclaimer/Contact/About + 原创图片 + 清晰导航。
2. **申请**：AdSense 账号与 `xiamian.com` 域名；等待审核；不要在审核前堆广告。
3. **接入**：AdSense 脚本异步加载；生产环境使用真实 `ca-pub-...`；测试用测试 ID。
4. **ads.txt**：根目录，内容形如 `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`。
5. **同意管理**：EEA/UK/瑞士启用 Google 认证 CMP（Google Privacy & Messaging 或 Cookiebot/Usercentrics）；未同意不加载个性化广告。
6. **广告位**：按 6.11；MVP 关闭 Auto ads；手动放置；每页最多 3 个。
7. **政策**：无内容页、法律页、搜索页、404 不展示广告；不诱导点击；不自己点击。
8. **监控**：AdSense 政策中心、无效流量、RPM、Active View；异常时先降广告位再排查。

参考：Google AdSense CMP 要求（`https://support.google.com/adsense/answer/13554116`）。

### 10.10 分析、监控与质量门禁

- Cloudflare Web Analytics：页面浏览、来源、设备；无 Cookie 优先。
- Google Search Console：索引、查询、CTR、CWV、手动操作。
- AdSense：展示、点击、RPM、Active View、政策。
- 构建门禁：Zod schema、死链检查、HTML 校验、Lighthouse CI、结构化数据测试。
- 上线后监控：首页、sitemap、关键城市页的 uptime；构建失败告警。
- 预览环境必须 `noindex`；生产环境才允许索引。

### 10.11 VPS 迁移路径

**触发条件（满足其一再考虑）**

- 月页面浏览 > 300k–500k，AdSense 收入足以覆盖 VPS 与运维。
- 需要静态站无法提供的功能：账号、实时搜索、餐厅数据库、预订、A/B 测试。
- Cloudflare Pages 文件数/构建限制成为内容增长瓶颈。
- 广告或第三方脚本导致需要更细的服务端控制。

**迁移方式**

1. 继续用 Astro 构建 `dist/`。
2. VPS 用 Caddy/Nginx 直接服务静态文件；Cloudflare DNS/CDN 可保留。
3. URL、sitemap、canonical 不变；只切 DNS/源站。
4. 先灰度/低 TTL；验证 404、重定向、HTTPS、缓存。
5. 不重写页面；不把静态页改成 SSR，除非有明确收益。

**原则**：VPS 是规模/功能选择，不是“免费额度用完了”的自动下一步。Cloudflare Pages 免费计划本身可以承载很大静态流量。

---

## 11. 非功能需求

| 类别 | 要求 |
| --- | --- |
| 性能 | 移动端 p75：LCP ≤ 2.5s、INP ≤ 200ms、CLS ≤ 0.1；自有 JS ≤ 150KB gzip（不含 AdSense/分析）；单页初始传输（不含广告）≤ 1MB |
| 移动优先 | 360px 起；16px 正文；44×44px 点击目标；无横向滚动；真实 iPhone/Android 验收 |
| 广告体验 | 每页 ≤ 3 个广告；固定高度；移动端不遮挡正文 > 20% 视口；广告不推高 CLS |
| SEO | 构建时输出完整 HTML；唯一 title/description/H1/canonical；sitemap/robots/结构化数据 |
| 静态托管 | Cloudflare Pages 免费计划；构建 < 20 分钟；文件数 < 20,000；无 Functions/Workers |
| 可访问性 | WCAG 2.2 AA；键盘可达；对比度；字幕；`prefers-reduced-motion` |
| 响应式 | 360px、390px、430px、768px、1024px+；移动端优先，不做桌面缩放 |
| 可用性 | 99.9% 月度可用性；CDN；上一版可回滚；静态页可降级 |
| 安全 | 安全响应头；无账号系统；表单防滥用；嵌入内容 sandbox；依赖定期更新；CSP 兼容 AdSense |
| 隐私 | GDPR/CCPA；Google 认证 CMP；分析默认匿名；非必要 cookie 默认关闭；Privacy/Cookies 页 |
| 浏览器 | 最近 2 个版本的 Chrome/Safari/Firefox/Edge；iOS Safari 重点 |
| 国际化 | 英文（US）默认；公制/英制切换；人民币价格 + 约合美元；日期用 `Verified Nov 2026` |
| 内容运营 | 内容预览、定时发布、版本历史、角色权限、过期提醒 |
| 监控 | 构建失败、sitemap 异常、关键页 5xx、AdSense 政策警告告警 |
| 合规 | ads.txt、CMP、广告标识、MVP 仅 AdSense（无 affiliate/赞助）、免责声明 |

---

## 12. 数据与指标

### 12.1 北极星指标

**Monthly Organic Pageviews（月度自然搜索页面浏览）**

定义：来自 Google/Bing 等自然搜索、且满足以下任一条件的页面浏览：

- 停留 ≥ 30 秒，或
- 滚动 ≥ 50%，或
- 发生食谱/餐厅/地图等有效行动。

选择原因：AdSense 收入由可展示的页面浏览驱动；但只算“engaged pageview”，避免用弹窗/拆分页面刷 PV。

**护栏指标**

- AdSense RPM（每千次页面浏览收入）。
- 广告可见率（Active View）。
- 移动端 CWV 通过率。
- 每页广告数 ≤ 3。
- 薄页面/无广告资格页面占比 = 0（不发布）。

### 12.2 漏斗

`SERP 曝光 → 自然点击 → 落地页 → 深度阅读 → 广告可见 → 有效行动/回访`

按页面类型拆：

- 城市页：SERP → 城市页 → 餐厅卡/地图点击。
- 菜品页：SERP → 菜品页 → 食谱打印/视频/餐厅点击。
- 餐厅页：SERP/内链 → 餐厅页 → 地图/官网点击。

### 12.3 AdSense 收入模型

**公式**

`月收入 ≈ 月页面浏览 × 每页广告展示数 × 广告可见率 × CTR × CPC`

实操用 RPM 近似：

`月收入 ≈ 月页面浏览 / 1000 × RPM`

| 页面类型 | 预期广告位 | 说明 |
| --- | --- | --- |
| 城市页 | 2–3 | 商业意图强，RPM 通常高于食谱 |
| 菜品页 | 2–3 | 食谱意图强，注意不要打断步骤 |
| 餐厅页 | 1 | 页面可能较短，仅文末 |
| 省页 | 1–2 | 导航意图，RPM 中等 |
| 首页/搜索/法律页 | 0 | 不做广告，保护体验与政策合规 |

### 12.4 事件埋点

| 事件 | 触发 | 关键属性 |
| --- | --- | --- |
| `page_view` | 页面加载 | page_type, entity_id, province, city |
| `search` | 提交搜索 | query, result_count, clicked_type |
| `filter_apply` | 城市页筛选 | filter_type, value |
| `recipe_start` | 点击“Start cooking” | dish_id, servings, unit |
| `recipe_print` | 点击打印 | dish_id |
| `recipe_save` | 保存到本地 | dish_id |
| `video_play` | 视频开始 | dish_id, provider |
| `video_25/75` | 播放进度 | dish_id |
| `restaurant_card_click` | 点击餐厅卡 | restaurant_id, city |
| `map_click` | 地图/导航 | restaurant_id, provider |
| `outbound_click` | 官网/预订 | restaurant_id, target |
| `report_issue` | 提交纠错 | page_url, issue_type |
| `newsletter_signup` | 订阅成功 | source_page |
| `consent_update` | CMP 选择 | consent_state, region |
| `ad_slot_visible` | 广告容器进入视口 | page_type, slot_id |
| `ad_slot_click` | 广告点击（如可得） | page_type, slot_id |
| `build_deploy` | 部署完成 | commit, pages, duration |

### 12.5 报表

| 维度 | 指标 |
| --- | --- |
| SEO | 可索引页、收录率、自然点击、Top queries、CTR、平均排名 |
| 内容 | 页面数、食谱测试覆盖率、餐厅验证率、内容刷新数 |
| 移动端 | 移动流量占比、CWV 通过率、横向滚动/点击错误 |
| 广告 | 展示、可见率、CTR、RPM、每页广告数、政策警告 |
| 收入 | 月收入、RPM、按页面类型收入、按国家收入 |
| 质量 | 404、死链、过期页面、报错处理时长、构建失败 |

### 12.6 90 天看板

- 每周：GSC 点击/曝光、收录页数、Top 10 词数、CWV。
- 每周：AdSense 申请状态、政策中心、RPM/Active View。
- 每月：自然页面浏览、收入、移动端占比、内容产出。
- 每月：每页类型 RPM，决定是否调整广告位。

---

## 13. 内容运营

### 13.1 角色

| 角色 | 职责 |
| --- | --- |
| Editor-in-chief | 选题、编辑标准、最终发布 |
| Recipe tester | 实测食谱、记录调整、拍摄步骤 |
| Local scout | 城市餐厅探访、拍照、核实营业信息 |
| Photographer/videographer | 主图、步骤图、短视频 |
| SEO editor | 关键词地图、内链、结构化数据、页面质量、GSC 复盘 |
| English copy editor | 英文母语级润色、术语统一 |
| AdSense reviewer | 广告资格、政策、CMP、ads.txt、广告位体验 |

### 13.2 工作流

`关键词/选题 → 资料研究 → 拍摄/探访 → 初稿 → 食谱实测 → 事实核查 → 英文编辑 → SEO 检查 → 广告资格/移动端 QA → 发布 → 6 个月复核`

**发布前必须回答**

- 这个页面服务哪个主关键词/意图？
- 它比现有排名页多提供什么：实测食谱、菜品级选店、验证日期、中文点菜信息？
- 是否有至少 2 条上下文内链和 1 张原创图？
- 手机 360px 是否可用？广告是否遮挡正文？
- 是否达到广告资格门槛？

### 13.3 节奏（MVP 期建议）

- 每周 4 道菜（含 2–3 篇实测食谱）。
- 每 1–2 周 1 个城市页。
- 每周 9–10 家餐厅核验/新增。
- Newsletter 不排入 MVP 核心节奏；P1 再启动。

按 2 名编辑 + 1 名食谱测试 + 1 名兼职摄影估算。

### 13.4 AdSense 申请节奏

- 第 1–4 周：先发 10–15 个高质量页面，不申请。
- 第 5–8 周：累计 30+ 可索引页面，完成 Privacy/Terms/Disclaimer/Contact/About，提交 AdSense。
- 审核期间：继续发内容；不在未审核页堆广告。
- 通过后：先开 1–2 个广告位，观察 2 周 CWV/RPM/政策，再逐步增加。
- 被拒：按政策邮件修内容/导航/法律页，不反复提交；至少补 10 个原创页面后再申请。

### 13.5 新鲜度 SLA

- 餐厅：每 6 个月复核；用户报错 3 个工作日内响应。
- 城市页：每 6 个月复核 Top dishes 与实用信息。
- 食谱：每年复核一次食材/步骤；重大改动显示“Updated”。
- 过期内容：显示 `Needs review`，不静默保留旧信息。

### 13.6 版权与归因

- 图片/视频优先原创；第三方必须书面授权或使用可商用许可。
- 食谱改编注明灵感来源，不复制受版权保护的全文。
- 餐厅照片如来自店家，注明并提供授权记录。
- 用户提交的纠错不自动获得版权；如需使用照片，单独取得许可。

### 13.7 内容刷新与淘汰

- 每季度用 GSC 找“有曝光、低 CTR”页面，改标题/首段/内链。
- 每 6 个月复核价格、营业时间、Top dishes；过期信息不静默保留。
- 对无流量、无内链、无编辑价值的页面：合并、重写或 `noindex`，不靠数量堆收录。
- 不为 AdSense 收入拆分页面；长文优于多页薄文。

---

## 14. 里程碑

| 阶段 | 时间 | 交付物 | 退出标准 |
| --- | --- | --- | --- |
| Phase 0 | 第 1–2 周 | PRD 定稿、Astro + Cloudflare Pages 骨架、移动设计系统、内容 schema、广告位规范、法律页模板、试点城市（成都） | 手机原型可评审；Lighthouse 移动端基线达标；内容模型冻结 |
| MVP | 第 3–10 周 | 5 省、6 城、30 菜、20 食谱、75 餐厅；Pagefind 搜索/打印/纠错/SEO/AdSense 接入 | 全部 P0 验收；核心页面达到发布门槛；30+ 页提交 AdSense |
| AdSense 审核 | 第 8–12 周 | Privacy/Terms/Disclaimer/Contact/About、ads.txt、CMP、广告位 | 审核通过或拿到明确整改项；无政策阻断 |
| Phase 1 | 第 3–6 个月 | 15 省、20 城、100 菜、60 食谱、300 餐厅；一日吃法、集合、拼音搜索；R2 评估 | 自然流量与 RPM 达标；移动端 CWV 稳定；内容流水线稳定 |
| Phase 2 | 第 6–12 个月 | 34 省页、50 城、300 菜、200 食谱、800 餐厅；AdSense 优化、VPS 迁移评估 | 月页面浏览达到 VPS 评估线；收入覆盖成本；内容规模可持续 |

---

## 15. 风险与对策

| 风险 | 影响 | 对策 |
| --- | --- | --- |
| 只依赖 SEO | 算法更新/收录慢会直接断流 | 内容质量门禁、E-E-A-T、长尾集群、6 个月内容刷新；不把社媒当备胎但不依赖付费流量 |
| AdSense 审核被拒 | 无法产生收入 | 先做 30+ 原创页、法律页与清晰导航；按政策整改；不反复提交 |
| AdSense 政策/无效流量 | 封号或扣款 | 不自己点击、不诱导点击、不把广告伪装成内容；监控政策中心 |
| 广告拖慢移动端 | CWV 下降、排名与体验受损 | 手动广告位、固定高度、异步/懒加载、每页 ≤3；每月看 CWV 与 RPM |
| CMP 配置错误 | EEA/UK 合规风险、广告不展示 | 用 Google 认证 CMP；上线前测试接受/拒绝两条路径 |
| 餐厅信息过期 | 信任受损、用户白跑 | 验证日期、6 个月复核、报错入口、停业状态 |
| 薄页面/程序化 SEO | 收录差、品牌低质 | 发布门槛、人工编辑、未达标 noindex |
| 图片/视频成本高 | 内容速度慢 | 批量拍摄、1 主图 + 步骤图、视频 facade、授权素材 |
| 食谱失败 | 差评、信任受损 | 实测、替换建议、失败点提示、过敏原提示 |
| SEO 竞争激烈/AI 摘要 | 点击率下降 | 城市+菜品长尾、第一手实测、结构化数据、品牌搜索；不买链接 |
| Cloudflare 免费额度 | 构建排队/文件数上限 | 批量发布、Direct Upload、图片压缩、接近 15k 文件迁 R2 |
| 图片文件数膨胀 | 部署失败/构建超时 | 2–3 个尺寸、限制每页图片数、R2 外置；构建时检查文件数 |
| 地图/区域表述敏感 | 合规/舆论风险 | MVP 不用中国地图；区域范围与文案经编辑/法务审核 |
| 品牌混淆 | 用户把 Xiamian 当成厦门/虾面菜 | 品牌测试；统一 tagline；视觉与域名强化 |
| 依赖 YouTube/Google | 部分地区不可用 | 视频保留文字步骤；地图提供 Apple Maps 备选 |
| AI 内容失控 | 事实错误、版权风险 | 人工实测/核实；AI 仅辅助；来源记录 |
| 只做 AdSense 收入单一 | RPM 波动/政策变化 | 接受单一收入模型；用内容规模、目标国家流量和 RPM 优化对冲；MVP 不引入 affiliate/赞助 |

---

## 16. 待确认问题

| 问题 | 为什么重要 | 建议默认值 |
| --- | --- | --- |
| 是否已有 AdSense 账号/发布商 ID？ | 决定接入时间与审核策略 | 没有就先用 30+ 页申请；有则先核对政策与域名 |
| AdSense 主要目标国家？ | 影响 RPM、语言与内容选题 | 美国/英国/加拿大/澳大利亚优先；英文美食搜索量大、RPM 较高 |
| CMP 用哪家？ | 影响 EEA/UK 合规与广告展示 | 先用 Google Privacy & Messaging；需要更细控制再评估 Cookiebot/Usercentrics |
| Cloudflare Pages 用 Git 还是 Direct Upload？ | 影响发布流程与构建次数 | MVP 用 Git 集成；构建次数紧张时改 Direct Upload |
| 图片从第一天就上 R2 吗？ | 影响部署复杂度 | MVP 先随站点部署；接近 15k 文件或 20 分钟构建再迁 R2 |
| VPS 迁移触发线？ | 避免过早运维或被动扩容 | 月页面浏览 300k–500k，或需要动态功能/收入覆盖运维 |
| 分析用 Cloudflare 还是 GA4？ | 影响脚本重量与隐私 | 先 Cloudflare Web Analytics + GSC；GA4 仅在需要深度行为分析时加 |
| 内容是自产还是众包？ | 影响成本、质量、版权 | 自产 + 少量本地签约作者；UGC 暂不做 |
| 首发 5 省/6 城选哪些？ | 决定冷启动与供应链 | 四川/重庆/陕西/广东/湖南；成都/重庆/西安/广州/汕头/长沙 |
| “虾面/Xiamian”品牌是否确定？ | 与厦门、虾面菜品易混淆 | 保留 Xiamian，但加 descriptor “Chinese Food, by Region”，做小范围品牌测试 |
| 省/市范围是否含港澳台？ | 涉及内容策略与合规 | 由编辑/法务明确范围；MVP 先做无争议且内容准备充分的目的地 |
| 是否做中文版？ | 影响 i18n 架构与成本 | 英文优先，中文名/拼音常驻；中文版 P2 |
| 是否做账号？ | 影响收藏、留存、开发量 | MVP 不做；localStorage 保存，P2 再评估 |
| 视频自制还是嵌入？ | 成本与可控性 | MVP 嵌入 YouTube（英文字幕），保留文字步骤；P2 评估自托管 |
| 地图用哪家？ | 受众与地区可用性 | Google Maps 外链为主，Apple Maps 备选；不做重型嵌入地图 |
| 餐厅数据是否采买？ | 信息覆盖与更新成本 | 先自采 + 公开信息双源核验；采买数据仅作线索，不直接发布 |
| Newsletter 做不做？ | 与“只做 SEO”是否冲突 | P1 可选，只做留存，不作为流量来源 |

---

## 附录 A：首页英文文案

**H1**

> China, one dish at a time.

**Subhead**

> Find the dish. Learn to cook it. Know exactly where to eat it.

**Search placeholder**

> Search a dish, city, or province — try “Lanzhou beef noodles”

**Section titles**

- Pick a province
- Start with a dish
- Cook this week
- Just verified
- How Xiamian works

**How it works**

1. **Choose a place.** Browse by province and city, or search for a dish you keep hearing about.
2. **Learn the dish.** Get the story, a tested home-kitchen recipe, step photos, and the substitutions that actually work.
3. **Eat the real thing.** Find dish-specific restaurant picks, what to order, and when we last checked.

**Newsletter（P1，可选）**

> One dish, one city, every other week. No spam, just dinner plans.

---

## 附录 B：城市页示例结构（成都）

> 仅展示信息结构，不在此文档中虚构具体餐厅。

**H1**：What to Eat in Chengdu

**Quick facts**

- Suggested stay: 2–3 days
- Budget: ¥¥
- Heat level: 3/5 (numbing heat, not just chili)
- English menus: hit or miss
- Best season: spring and autumn

**Top dishes**

1. Dan Dan Noodles（担担面）— the sesame-chili-numbing baseline.
2. Zhong Dumplings（钟水饺）— sweet soy and chili oil.
3. Long Chao Shou（龙抄手）— pork wontons in clear or red-oil broth.
4. Fuqi Feipian（夫妻肺片）— sliced beef and offal in chili oil.
5. Sweet Water Noodles（甜水面）— thick noodles, sweet soy, garlic, chili.

**Where to eat**

- Group by neighborhood: Chunxi Road, Yulin, Wenshu Monastery.
- Each card: why we recommend, must-order, price, English menu, hours, last verified.

**Cook at home**

- Dan Dan Noodles
- Mapo Tofu

**One-day plan（P1）**

- Breakfast → lunch → afternoon snack → dinner → late-night.

**FAQ**

- Is Chengdu food always very spicy?
- Which neighborhood should I stay in for food?
- Do I need to speak Chinese to eat well in Chengdu?

**Last verified**：Nov 2026

---

## 附录 C：发布检查清单

- [ ] 唯一 title / meta description / H1
- [ ] 英文名 + 中文名 + 拼音（菜品/城市/省）
- [ ] 至少 1 张原创或已授权图片，alt 完整
- [ ] 内链：向上到省/市，向下到菜/店，横向到相关页
- [ ] 来源与 Last verified 日期
- [ ] 结构化数据通过 Rich Results 测试
- [ ] 移动端 360px / 390px / 768px 检查
- [ ] 键盘可操作、对比度、字幕
- [ ] 食谱已实测（如适用）
- [ ] 无死链、无空 section、无占位文案
- [ ] 报错入口可用
- [ ] 分析事件已埋点
- [ ] 过敏原/价格/营业时间免责声明
- [ ] 达到广告资格门槛；广告位固定高度、标注 Advertisement
- [ ] 移动端 LCP/CLS/INP 达标；广告加载后无跳动
- [ ] 构建产物为纯静态；无 Functions/数据库依赖

---

## 附录 D：AdSense 上线检查清单

- [ ] AdSense 账号已通过，域名与 `xiamian.com` 一致
- [ ] `ads.txt` 在根目录，发布商 ID 正确
- [ ] Privacy、Cookies、Terms、Disclaimer、Contact、About 可访问
- [ ] EEA/UK/瑞士 CMP 已启用并测试“接受/拒绝”两条路径
- [ ] 广告只出现在有编辑正文的页面；法律/搜索/404 无广告
- [ ] 每页 ≤ 3 个广告；无首屏广告、无悬浮遮挡
- [ ] 广告容器有固定高度；CLS 测试通过
- [ ] 广告标注 “Advertisement”；不与导航/按钮混淆
- [ ] 不自己点击广告；不诱导用户点击
- [ ] AdSense 政策中心无警告；无效流量监控已开

---

## 附录 E：移动端验收清单

- [ ] 360px / 390px / 430px 无横向滚动
- [ ] 正文 ≥ 16px；点击目标 ≥ 44×44px
- [ ] 首屏可见 H1 + 核心行动（搜索/地图/Top 3）
- [ ] 图片有 `srcset`/`sizes`；首图不懒加载
- [ ] 广告不遮挡正文；加载前后不跳动
- [ ] 食谱食材/步骤在手机上可读、可打印
- [ ] 地图外链可打开原生 Google/Apple Maps
- [ ] 搜索/筛选可用键盘与触摸操作
- [ ] iOS Safari + Android Chrome 真机通过
- [ ] 4G 限速下 LCP ≤ 2.5s、INP ≤ 200ms、CLS ≤ 0.1

---

## 附录 F：参考

- Cloudflare Pages Limits：`https://developers.cloudflare.com/pages/platform/limits/`
- Google AdSense CMP 要求：`https://support.google.com/adsense/answer/13554116`
- yiyouke.com 静态产物仓库：`https://github.com/jumpfrog/yiyouke.com`
- Astro 文档：`https://docs.astro.build/`
- Pagefind 文档：`https://pagefind.app/`

