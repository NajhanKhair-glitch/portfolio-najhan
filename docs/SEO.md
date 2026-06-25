# SEO

## Implemented

- Per-page titles through `BaseLayout`.
- Per-page meta descriptions from `src/content/navigation.ts`.
- Canonical URLs based on `site.url`.
- Open Graph title, description, URL, image, image alt text, site name, and locale.
- Twitter/X summary large image metadata.
- `@astrojs/sitemap` integration.
- `robots.txt` with sitemap reference.
- Favicon and web manifest.
- JSON-LD for `Person` and `WebSite` only.
- Custom 404 page marked `noindex, nofollow`.
- Sitemap filter excludes the custom 404 route.

## Files

- `src/layouts/BaseLayout.astro`
- `src/content/site.ts`
- `src/content/navigation.ts`
- `astro.config.mjs`
- `public/robots.txt`
- `public/site.webmanifest`
- `public/og/default-og.svg`

## Before Launch

- Replace `site.url` in `src/content/site.ts` if the final URL changes.
- Replace `site` in `astro.config.mjs` if the final URL changes.
- Replace `public/og/default-og.svg` with a final preview image if a custom social image is designed.
- Rebuild and confirm `dist/sitemap-index.xml` uses the final production URL.
