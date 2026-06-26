# Accessibility

## Implemented

- Semantic page regions: header, nav, main, footer, sections, articles, forms.
- Skip-to-content link.
- Active navigation uses `aria-current="page"`.
- Premium menu button uses `aria-controls` and `aria-expanded`.
- Premium full-screen menu can be closed with Escape.
- Premium full-screen menu is inert when closed.
- Premium full-screen menu traps focus while open and returns focus to the trigger when closed.
- Premium menu visual is decorative and uses signature, monogram, grid, and text labels instead of a portrait.
- About page editorial portrait includes descriptive alt text.
- Signature preloader uses visible text status, visible percentage progress, and does not trap keyboard users.
- Signature watermark reveals are decorative except for the final sign-off, which includes visible text labels.
- Visible global `:focus-visible` ring.
- Buttons and links remain keyboard reachable.
- Contact form fields have labels.
- Contact form provides an accessible live status/error message.
- Copy email action uses an `aria-live` status region.
- Skill progress indicators use `role="progressbar"` with `aria-valuemin`, `aria-valuemax`, and `aria-valuenow`.
- Percentages remain visible as text.
- Project placeholders use accessible image labels.
- Decorative graphics are hidden from assistive technology.
- Reduced-motion users avoid Lenis, animated cursor, magnetic effects, parallax, pinned horizontal sections, count-up values, reveal motion, and signature stroke drawing.
- Desktop-only custom cursor never blocks clicks because it uses `pointer-events: none`.
- Motion hooks are progressive enhancement; content remains visible without JavaScript.
- No critical information is hover-only.

## Manual QA Checklist

- Tab through every page from the browser address bar.
- Confirm the skip link appears on focus and moves to main content.
- Confirm each page has one primary `h1`.
- Confirm premium menu opens, closes, traps focus, returns focus, and closes on Escape.
- Confirm all focus rings are visible against the dark background.
- Confirm `/skills` progress values are readable without animation.
- Confirm contact form shows a status message when message text is missing.
- Confirm no phone number, home address, or referee information appears.
- Confirm the DevCon story becomes normal vertical content on mobile and reduced-motion systems.
- Confirm the first-load signature preloader shows a static signature for reduced-motion users.
- Confirm signature watermarks do not overlap important readable text on desktop, tablet, or mobile.

## Future Improvements

- Run Lighthouse accessibility checks before launch.
- Run a screen reader smoke test on the final deployed URL.
- Add real project screenshots with descriptive alt text once screenshots are available.
