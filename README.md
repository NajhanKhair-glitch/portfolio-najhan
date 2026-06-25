# Ahmad Najhan Portfolio

Premium personal portfolio for Ahmad Najhan bin Khairman, built with Astro, TypeScript, Tailwind CSS, GSAP, GSAP ScrollTrigger, and Lucide icons.

The site is statically generated and prepared for Cloudflare Pages.

## Tech Stack

- Astro static output
- TypeScript strict mode
- Tailwind CSS through Vite
- GSAP and ScrollTrigger for progressive motion
- Lucide icons
- Astro sitemap integration
- Cloudflare Pages compatible `dist` build output

## Routes

- `/`
- `/about`
- `/projects`
- `/projects/[slug]`
- `/skills`
- `/experience`
- `/resume`
- `/contact`
- `/404`

## Commands

```sh
npm install
npm run dev
npm run build
npm run lint
npm run preview
```

For this Codex workspace, start the dev server in background mode:

```sh
npm run astro -- dev --background
```

Then manage it with:

```sh
npm run astro -- dev status
npm run astro -- dev logs
npm run astro -- dev stop
```

## Editing Content

All editable portfolio content lives in `src/content`.

- `src/content/site.ts`: profile, contact, biography, languages, homepage copy, resume path
- `src/content/projects.ts`: verified project and future project entries
- `src/content/skills.ts`: skill categories, values, labels, evidence
- `src/content/experience.ts`: education, organisation experience, achievement
- `src/content/navigation.ts`: route labels and page metadata

Do not add phone number, home address, referee names, referee emails, or referee phone numbers.

See `docs/CONTENT_GUIDE.md` for exact editing instructions.

## Deployment

Cloudflare Pages settings:

- Framework preset: Astro
- Build command: `npm run build`
- Output directory: `dist`
- Node version: `22.12.0` or newer

See `docs/DEPLOYMENT.md`.

## Final Checks

Before publishing:

```sh
npm run build
npm run lint
```

Run `npm run test` only if a test script is added later.
