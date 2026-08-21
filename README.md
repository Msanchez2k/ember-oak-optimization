# Ember & Oak — Performance Optimization Case Study

Portfolio project: a before/after site speed audit, built to demonstrate diagnosing and fixing real-world performance problems — not a mockup, an actual measured improvement.

Both versions are the same fictional restaurant landing page. `/before` reproduces common mistakes seen on real client sites (huge unoptimized photos, a bloated CSS framework used for a handful of classes, render-blocking scripts, no lazy loading). `/after` is the same page, rebuilt with fixes for each of those issues — no visual redesign, same content, same layout intent.

## Results (Lighthouse, mobile, throttled network)

| Metric | Before | After | Change |
|---|---|---|---|
| Performance score | 38 | 84 | **+46 points** |
| Largest Contentful Paint | 82.9 s | 3.6 s | **-95%** |
| Total Blocking Time | 1,560 ms | 0 ms | **-100%** |
| Total page weight | 15.5 MB | 449 KB | **-97%** |
| First Contentful Paint | 3.9 s | 2.8 s | -28% |

Full reports: [`lighthouse-before.report.html`](./lighthouse-before.report.html) · [`lighthouse-after.report.html`](./lighthouse-after.report.html)

## What was wrong (`/before`)

- **Unoptimized images** — original camera-resolution JPGs (2–4.7 MB each) served at display size, no compression.
- **Unused CSS** — the full Bootstrap + Font Awesome bundles loaded from a CDN for ~5 utility classes.
- **Render-blocking resources** — jQuery and a decorative animation library loaded synchronously in `<head>`, plus a `@import`-based font load with no `font-display`.
- **Main-thread blocking** — a synchronous "legacy analytics" snippet holding the thread for 400ms on every load, modeling a common real-world mistake (unoptimized third-party tracking scripts).
- **No lazy loading** on below-the-fold images.

## What was fixed (`/after`)

- Images converted to **WebP**, resized to their actual display dimensions, with explicit `width`/`height` to reserve layout space.
- Removed Bootstrap and Font Awesome entirely — replaced with a small hand-written stylesheet covering only what the page needs.
- Removed jQuery and the animation library; the one interactive bit (mobile nav toggle) is 6 lines of vanilla JS, loaded with `defer`.
- Fonts loaded with `preconnect` + `display=swap`, only the weights actually used.
- Hero image preloaded with `fetchpriority="high"`; below-the-fold images use `loading="lazy"`.
- Responsive layout (CSS Grid + a mobile nav) — the "before" version had no mobile breakpoints at all.

## Reproducing the measurement

```bash
npx serve before -l 8081
npx serve after -l 8082
npx lighthouse http://localhost:8081 --only-categories=performance --chrome-flags="--headless"
npx lighthouse http://localhost:8082 --only-categories=performance --chrome-flags="--headless"
```

All content and photography are placeholders for demo purposes.
