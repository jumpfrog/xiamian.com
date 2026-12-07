# Xiamian

`xiamian.com` is a static, English-language guide to Chinese food by province, city and dish.
This prototype includes 3 provinces, 3 cities, 13 dishes, 4 draft recipes and 12 restaurant
listings marked for review.

## Stack

- Astro 7 static output
- Pagefind static search index
- Cloudflare Pages compatible static files
- No database, login, server functions or runtime API

## Run locally

```powershell
npm install
npm run dev
```

Production build and local preview:

```powershell
npm run check
npm run build
npm run preview
```

Pagefind is generated during `npm run build`. Full-site search does not work in plain
`npm run dev`; the search page shows a development notice and curated browse links.

## Cloudflare Pages

- Build command: `npm run build`
- Build output directory: `dist`
- Node version: 22 or newer (see `.nvmrc`)

Only static assets are deployed. `public/_headers` adds baseline security and cache headers.

## Content status

- Restaurant records use `dataStatus: 'seed'` and `status: 'needs-review'`.
- No restaurant hours or exact addresses are presented as verified.
- All four recipes are labelled as untested prototype drafts.
- Recipe videos are external references to YouTube/Bilibili, not self-hosted media. A
  click-to-load player is ready for specific video IDs; prototype entries link to search
  results so no unverified video or creator is presented as an editorial pick.
- `ads.txt` is intentionally absent until a real AdSense publisher ID is available.
- Legal and utility pages use `noindex, follow`.

## Key data files

- `src/data/provinces.ts`
- `src/data/cities.ts`
- `src/data/dishes.ts`
- `src/data/restaurants.ts`
- `src/data/image-credits.ts`

## Before launch

1. Replace seed restaurant records with verified details and review dates.
2. Kitchen-test recipes and update testing fields.
3. Configure the AdSense publisher ID, `ads.txt`, consent management and final ad slots.
4. Review privacy, cookie and terms pages against the live hosting and advertising setup.
5. Run a mobile Lighthouse/CWV pass and replace representative images with verified venue or
   editorial photography where required.
