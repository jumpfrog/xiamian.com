# Xiamian

`xiamian.com` is a static, English-language guide to Chinese food by province, city and dish.
The current edition covers all 34 province-level regions, 44 city guides, 29 dishes, 4
recipes and 12 restaurant notes whose verification status is stated on each page.

## Stack

- Astro 7 static output
- Pagefind static search index
- Cloudflare Workers static assets compatible output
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
npm run audit:content
npm run preview
```

Pagefind is generated during `npm run build`. Full-site search does not work in plain
`npm run dev`; the search page shows a development notice and curated browse links.
`npm run audit:content` checks total content length and pairwise 5-gram similarity across
province, city and dish pages; `npm run build:pages` runs it automatically before deployment.

## Cloudflare Workers + R2

- Main site: `https://xiamian.com`
- Image origin: `https://img.xiamian.com`
- R2 bucket: `xiamian-images`
- Deploy command: `npm run build:pages` then `npx wrangler deploy`
- Build output directory: `dist`
- Node version: 22 or newer (see `.nvmrc`)

HTML, search assets and metadata deploy to the `xiamian-com` Worker. Photographs deploy
separately to R2 under the same `/images/...` paths used by the source.
`npm run build:pages` removes `dist/images` and fails if any HTML still points at local
image files. `npm run images` generates responsive WebP variants and the
`src/data/image-dimensions.json` size table used for layout stability.

For the bucket, custom domain, upload and Worker setup, see
[`docs/cloudflare-deploy.md`](docs/cloudflare-deploy.md).

Local preview remains self-contained:

```powershell
npm run build
npm run preview
```

Do not use `npm run build:pages` for an offline preview; that build expects the R2 image
domain to be live.

## Content status

- Restaurant records use `dataStatus: 'seed'` and `status: 'needs-review'`.
- No restaurant hours or exact addresses are presented as verified.
- All four recipes are labelled as untested editorial drafts.
- Recipe videos are external references to YouTube/Bilibili, not self-hosted media. A
  click-to-load player is ready for specific video IDs; entries without a confirmed video link to search
  results so no unverified video or creator is presented as an editorial pick.
- Google AdSense publisher ID `ca-pub-9830503460778652` is configured in
  `src/data/site.ts`; `public/ads.txt` contains the matching authorised-seller record.
- Auto ads load only in production on eligible editorial pages. Add a Google-certified CMP
  in AdSense before serving personalised ads in the EEA, UK or Switzerland.
- Legal and utility pages use `noindex, follow`.
- Regional photography is imported from Wikimedia Commons with the licence checked against
  CC0, public domain, CC BY and CC BY-SA only. Attribution is stored in
  `src/data/commons-credits.json` and shown on every page that uses a photo.

## Key data files

- `src/data/provinces.ts`
- `src/data/cities.ts`
- `src/data/dishes.ts`
- `src/data/restaurants.ts`
- `src/data/image-credits.ts`
- `src/data/commons-credits.json`
- `src/data/regional-images.ts`
- `src/data/dish-links.ts`
- `src/data/image-dimensions.json`

To add regional photos, update `scripts/commons-image-plan.json`, preview with
`node scripts/import-commons-images.mjs --preview`, then apply with
`node scripts/import-commons-images.mjs --apply` and run `npm run images`.

## Before launch

1. Replace unverified restaurant records with verified details and review dates.
2. Kitchen-test recipes and update testing fields.
3. Configure consent management and, if using manual units, set `PUBLIC_ADSENSE_SLOT`.
4. Review privacy, cookie and terms pages against the live hosting and advertising setup.
5. Run a mobile Lighthouse/CWV pass and replace representative images with verified venue or
   editorial photography where required.
