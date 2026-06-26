# Performance

## Implemented

- Astro static output.
- Modular motion engine loaded after initial paint.
- Signature preloader uses weighted readiness stages for DOM, fonts, critical images, motion readiness, and final layout.
- First-visit signature preloader uses a 2.8s minimum cinematic duration with a 5s fallback ceiling.
- Signature preloader is shown only once per session through `sessionStorage`.
- Signature preloader has a maximum fallback timeout so it cannot get stuck on a failed asset.
- Signature scroll reveals are limited to the hero-to-content transition, About introduction, Projects opening, and final contact sign-off.
- Premium menu visual uses lightweight SVG signature and monogram assets instead of a portrait image.
- One GSAP registration point in `src/scripts/gsap.ts`.
- ScrollTrigger setup uses a development-only marker switch.
- Lenis smooth scrolling is enabled only for desktop fine-pointer contexts.
- Lenis is integrated through the GSAP ticker.
- GSAP Flip is used only for stable project and skill filtering transitions.
- GSAP contexts and cleanup functions are used to avoid duplicated triggers in development refreshes.
- GSAP effects are disabled or simplified for reduced-motion users.
- Custom cursor and magnetic buttons are disabled on touch, mobile, tablet coarse-pointer, and reduced-motion contexts.
- Pinned horizontal storytelling is desktop-only.
- Parallax is limited to high-value visual layers.
- Non-critical decorative motion avoids blocking content and interaction.
- About page portrait includes explicit width and height.
- About page portrait uses async decoding.
- Project visuals are CSS placeholders rather than heavy media.
- Sitemap generated at build time.
- No runtime backend or database calls.

## Current Asset Strategy

- Profile image: `public/images/najhan-profile.png`
- About editorial portrait: `public/images/portrait/ahmad-najhan.jpg`
- Signature branding: `public/images/branding/*.svg`
- Project visuals: lightweight placeholders until real screenshots are available.
- Open Graph image: SVG placeholder.

## Recommended Asset Upgrades

- Add optimized WebP or AVIF versions of the profile image.
- Add an optimized WebP or AVIF version of the About editorial portrait when an encoder is available.
- Add final project screenshots in WebP or AVIF.
- Keep image dimensions stable to avoid layout shift.
- Lazy-load non-critical screenshots once real project images are added.
- Keep the profile image eager only when used above the fold.

## Motion Files

- `src/scripts/gsap.ts`
- `src/scripts/motion-settings.ts`
- `src/scripts/motion.ts`
- `src/scripts/smooth-scroll.ts`
- `src/scripts/parallax.ts`
- `src/scripts/scroll-reveal.ts`
- `src/scripts/cursor.ts`
- `src/scripts/magnetic.ts`
- `src/scripts/project-story.ts`
- `src/scripts/skills-motion.ts`
- `src/scripts/page-transition.ts`
- `src/scripts/preloader.ts`
- `src/scripts/signature-animate.ts`
- `src/scripts/signature-scroll.ts`
- `src/scripts/menu.ts`

## Build Output

Production output is generated into:

```text
dist
```

Cloudflare Pages should deploy only that directory.
