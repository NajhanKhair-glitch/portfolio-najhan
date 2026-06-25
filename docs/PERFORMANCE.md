# Performance

## Implemented

- Astro static output.
- Modular motion engine loaded after initial paint.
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
- Profile image includes explicit width and height.
- Profile image uses async decoding.
- Project visuals are CSS placeholders rather than heavy media.
- Sitemap generated at build time.
- No runtime backend or database calls.

## Current Asset Strategy

- Profile image: `public/images/najhan-profile.png`
- Project visuals: lightweight placeholders until real screenshots are available.
- Open Graph image: SVG placeholder.

## Recommended Asset Upgrades

- Add optimized WebP or AVIF versions of the profile image.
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

## Build Output

Production output is generated into:

```text
dist
```

Cloudflare Pages should deploy only that directory.
