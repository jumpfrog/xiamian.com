# SEO landing page plan

Research date: 7 December 2026
Scope: English-language, search-only acquisition, AdSense revenue.

## 1. What the keyword data says

The raw Google/Bing autocomplete export is in `docs/keyword-research-raw.txt`. The useful
signals for a travel-and-cooking guide are:

| Cluster | Example queries found | Intent | Landing page |
| --- | --- | --- | --- |
| Province cuisine | `sichuan cuisine`, `guangdong cuisine characteristics`, `fujian cuisine dishes`, `is yunnan food spicy` | Learn what a regional cuisine is | `/provinces/{province}/` |
| City food | `what to eat in chengdu`, `chengdu food list`, `xian food guide`, `what to eat in guangzhou for breakfast` | Decide what to order in a city | `/provinces/{province}/{city}/` |
| Dish reference | `dan dan noodles recipe`, `what is mapo tofu`, `biang biang noodles` | Identify or cook one dish | `/dishes/{dish}/` |
| Hub / comparison | `chinese food by province`, `chinese food by region`, `what is each chinese province known for` | Compare regions before choosing a trip | `/provinces/` + `/guides/chinese-food-by-province/` |
| Practical modifiers | `{city} food street`, `{city} halal food`, `{city} vegetarian`, `{city} food price` | Solve one trip problem | City page sections first; dedicated guides later |
| Restaurant research | `best restaurants in {city}`, `{city} michelin` | Pick a specific table | `/restaurants/{slug}/` (verified only) |

The autocomplete set is heavily polluted by local restaurant searches (`sichuan food near
me`, `xian food bar`). Those are not our audience. We deliberately target the
informational and trip-planning variants instead.

## 2. Competitive gap

The pages ranking for `what to eat in {city}` are mostly:

- listicles with 10–15 dish names and one generic sentence each;
- tour-operator pages that describe the tour rather than the food;
- Reddit threads and YouTube videos with no structured reference;
- restaurant directories with no explanation of the local repertoire.

The gap Xiamian can own:

1. **Dish-level explanation** — Chinese name, pinyin, what it tastes like, how to order it.
2. **A short, opinionated order** — what to eat first, what to skip if you are full.
3. **Food areas, not just restaurants** — neighborhoods and markets that stay useful even
   when a specific shop closes.
4. **Cross-links between province, city and dish** — a reader can move from "Hunan cuisine"
   to "Changsha" to "stinky tofu" without going back to search.
5. **Honest verification status** — no invented addresses, hours or ratings.

## 3. Page architecture

```text
/
├── provinces/                          hub: Chinese food by province
│   └── {province}/                     province landing page
│       └── {city}/                     city landing page
├── dishes/                             dish hub
│   └── {dish}/                         dish reference + recipe
├── restaurants/                        restaurant notes hub
│   └── {restaurant}/                   one verified restaurant
└── guides/
    └── chinese-food-by-province/       editorial comparison hub
```

Rules:

- One canonical URL per entity. Province pages never duplicate the city body.
- City pages live under the province path to reinforce the hierarchy.
- Dish pages own the recipe and "what is this dish" content; province and city pages only
  summarise and link.
- Restaurant pages are published only when an editor has verified the listing. Until then,
  city pages use food areas instead of fake restaurant cards.

## 4. Landing page briefs

### Province page — `/provinces/{province}/`

- Primary keyword: `{province} food` / `{province} cuisine`.
- Title: `{Province} Food Guide: What to Eat & Local Dishes`.
- Must contain: two unique intro paragraphs, 4–6 dish highlights, the cities worth visiting,
  a "how to order" note, seasonality and three province-specific FAQs.
- Links out: every published city, every published dish, the province hub and two
  neighbouring provinces.

### City page — `/provinces/{province}/{city}/`

- Primary keyword: `what to eat in {city}`.
- Title: `What to Eat in {City}: {N} Dishes & Food Areas`.
- Must contain: two unique intro paragraphs, 5–6 must-eat items with a reason for each,
  three food areas, four practical tips and three city-specific FAQs.
- Links out: the parent province, every dish with a page, nearby cities.

### Hub — `/provinces/` and `/guides/chinese-food-by-province/`

- Primary keyword: `chinese food by province`.
- Groups all 34 province-level regions by macro-region, with a one-line flavour summary
  each. This is the page that earns links and passes authority down.

## 5. Anti-duplication rules

Google does not penalise a shared template. It penalises pages that add no unique value.
These rules are enforced before publishing:

| Rule | Threshold |
| --- | --- |
| Total main content per province or city page | ≥ 450 words |
| Unique editorial text (intros, dish notes, FAQs, tips) | ≥ 150 words |
| Shared boilerplate share of visible text | ≤ 20% |
| Pairwise 5-gram Jaccard similarity, same template family | < 0.25 (warn at 0.15) |
| Entity-specific terms per page | ≥ 8 (dish, market, neighbourhood, ingredient) |
| Identical FAQ answers across pages | 0 |

Additional rules:

- No page may be produced by swapping only the place name in a template sentence.
- At least two of the three FAQs must be answerable only for that place.
- Intro paragraphs must name local dishes, ingredients or neighbourhoods, not just climate
  and geography.
- "Best season" and "suggested stay" may repeat in structure but not in wording.

`scripts/audit-content.mjs` measures both total main-content words and the narrower
"editorial" text used for similarity (intros, dish notes, practical tips, FAQs). The
editorial measure is intentionally strict: it excludes shared labels and navigation so that
two pages cannot look unique just because they wrap the same copy in different chrome.

## 6. Rollout

| Phase | Pages | Why |
| --- | --- | --- |
| 1 (shipped) | 34 province pages + 43 city pages | Covers every province-level region, one city per province, plus major food cities |
| 2 | 40–60 dish pages | Dish queries convert to recipes and restaurant clicks |
| 3 | Modifier guides (`spicy`, `breakfast`, `street food`, `halal`) | Long-tail problem solving |
| 4 | Verified restaurant pages | Only after on-the-ground checks |

City pages not in phase 1 remain unlinked until they have enough unique material. Publishing
an empty city page is worse than not publishing it.

## 7. Measurement

- Google Search Console: impressions and average position for the province and city clusters.
- Indexation: every published page must be in the sitemap and return 200.
- Quality guard: no page may be indexed with fewer than 300 words of main content.
- Review cadence: refresh province pages when a new city or dish page is added; refresh city
  pages when restaurant verification changes.
