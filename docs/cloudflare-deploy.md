# Cloudflare Workers + R2 deployment

## Architecture

- Production page origin: `https://xiamian.com`
- Production image origin: `https://img.xiamian.com`
- Cloudflare Worker `xiamian-com` (Workers Static Assets): HTML, sitemap, page metadata and Pagefind search assets
- Cloudflare R2: original JPEGs and responsive WebP images
- R2 object prefix: `images/`

The page build never serves images from the Worker. Astro keeps logical paths such as
`/images/dan-dan.jpg` and `/images/optimized/dan-dan-960.webp`. During a Pages build,
`PUBLIC_IMAGE_BASE_URL` maps those paths to the R2 custom domain.

## 1. Create the R2 bucket

In the Cloudflare dashboard:

1. Open **R2 Object Storage**.
2. Create a bucket named `xiamian-images`.
3. Open the bucket settings and connect the custom domain `img.xiamian.com`.
4. Do not use an `r2.dev` hostname in production.

The bucket name is configurable with `R2_BUCKET`. The image origin is configurable with
`PUBLIC_IMAGE_BASE_URL`.

## 2. Upload images

Authenticate Wrangler once:

```powershell
npx wrangler login
```

Preview the upload without sending anything:

```powershell
npm run images:upload -- --dry-run
```

Upload the images:

```powershell
npm run images:upload
```

The script maps:

```text
public/images/dan-dan.jpg
  -> r2://xiamian-images/images/dan-dan.jpg

public/images/optimized/dan-dan-960.webp
  -> r2://xiamian-images/images/optimized/dan-dan-960.webp
```

It uploads both original JPEGs and generated responsive WebP files, skips objects that
already exist, and sets:

```text
Cache-Control: public, max-age=2592000
Content-Disposition: inline
```

Useful overrides:

```powershell
$env:R2_BUCKET = 'xiamian-images'
$env:CLOUDFLARE_ACCOUNT_ID = '<account-id>'
$env:R2_CONCURRENCY = '12'
npm run images:upload -- --overwrite
```

`CLOUDFLARE_API_TOKEN` can be used instead of the Wrangler login token. The account is
detected automatically when the credentials can access exactly one Cloudflare account.

Verify one object after the upload:

```powershell
curl.exe -I https://img.xiamian.com/images/dan-dan.jpg
curl.exe -I https://img.xiamian.com/images/optimized/dan-dan-960.webp
```

## 3. Deploy the static site

The site is served by the existing Worker `xiamian-com`, not by Cloudflare Pages.
`wrangler.jsonc` in the repository root pins the deployment:

```jsonc
{
  "name": "xiamian-com",
  "compatibility_date": "2026-12-01",
  "assets": {
    "directory": "./dist",
    "not_found_handling": "404-page"
  },
  "routes": [
    { "pattern": "xiamian.com", "custom_domain": true }
  ]
}
```

Deploy from the repository root:

```powershell
npm run build:pages
npx wrangler deploy
```

`PUBLIC_IMAGE_BASE_URL` defaults to `https://img.xiamian.com` in the build script. Set it
only when the image host changes.

`npm run build:pages` performs these checks:

- Generates responsive WebP files.
- Builds all static pages.
- Removes `dist/images`.
- Builds the Pagefind index.
- Fails if local `/images/` paths remain in HTML.
- Fails if no R2 image URLs are present.

## 4. Main domain

Use `https://xiamian.com` as the canonical production origin. The Astro `site` setting,
canonical tags, Open Graph URLs, sitemap and robots file already use that origin.

The Worker custom domain `xiamian.com -> xiamian-com` is declared in `wrangler.jsonc`, so
each deploy reasserts it. If `www.xiamian.com` is also enabled, add a Cloudflare Redirect
Rule that sends it to the apex domain:

```text
https://www.xiamian.com/* -> https://xiamian.com/:splat
Status: 301
```

Do not implement the cross-domain canonical redirect with `_redirects`; workers static
assets do not apply that file. Use a Cloudflare Redirect Rule or Bulk Redirect.

## 5. Local preview

The normal build keeps images inside `dist` and works offline:

```powershell
npm run check
npm run build
npm run preview
```

The production build points at `https://img.xiamian.com`, so it needs R2 to be live before it
can be previewed visually:

```powershell
npm run build:pages
npm run preview
```

## 6. Content updates

When images change:

```powershell
npm run images
npm run images:upload
```

Then commit the source data and changed source images, run `npm run build:pages` and
`npx wrangler deploy`. Pushing to GitHub does not deploy by itself unless Workers Builds
is connected to the repository. The upload script skips untouched R2 objects by key. Use
`--overwrite` only when replacing an existing image at the same URL.
