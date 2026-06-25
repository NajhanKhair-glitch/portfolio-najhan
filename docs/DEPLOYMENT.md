# Deployment

This portfolio is configured as a static Astro site and can be hosted on Cloudflare Pages for free.

Official references:

- Astro Cloudflare deployment guide: https://docs.astro.build/en/guides/deploy/cloudflare/
- Cloudflare Pages build configuration: https://developers.cloudflare.com/pages/configuration/build-configuration/

## Cloudflare Pages Settings

- Framework preset: `Astro`
- Build command: `npm run build`
- Output directory: `dist`
- Root directory: repository root
- Node version: `22.12.0` or newer

The site uses `output: 'static'`, so it does not need the `@astrojs/cloudflare` adapter.

## Deployment Steps

1. Push the project to GitHub.
2. Open Cloudflare Dashboard.
3. Go to Workers & Pages.
4. Create a new Pages project.
5. Connect the GitHub repository.
6. Select the Astro preset.
7. Set the build command to `npm run build`.
8. Set the output directory to `dist`.
9. Deploy the free `pages.dev` site.
10. Add a custom domain later if needed.

## Updating the Site

1. Edit content in `src/content`.
2. Replace images in `public/images`.
3. Add or replace the resume PDF at `public/documents/resume-najhan.pdf`.
4. Update skill percentages only in `src/content/skills.ts`.
5. Run `npm run build`.
6. Run `npm run lint`.
7. Commit and push to GitHub.
8. Cloudflare Pages will rebuild and redeploy automatically.

## Image Replacement

- Profile image path: `public/images/najhan-profile.png`
- Project image placeholder folder: `public/images/projects/`
- Open Graph image path: `public/og/default-og.svg`

When final images are ready, prefer optimized WebP or AVIF variants and keep PNG/JPG fallbacks only where needed.

## Resume PDF

The download path is:

```text
public/documents/resume-najhan.pdf
```

If the file is absent, the Resume page is designed to show a placeholder rather than a broken file state.

## Custom Domain

After the `pages.dev` deployment is working:

1. Open the Pages project in Cloudflare.
2. Go to Custom domains.
3. Add the domain or subdomain.
4. Follow Cloudflare DNS verification.
5. Update `site.url` in `src/content/site.ts`.
6. Update `site` in `astro.config.mjs`.
7. Rebuild and redeploy so canonical URLs, Open Graph URLs, and sitemap URLs match the domain.
