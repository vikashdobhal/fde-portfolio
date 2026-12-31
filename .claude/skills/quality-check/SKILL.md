---
name: quality-check
description: Pre-release checks for accessibility, responsive layout, performance and truthfulness. Use after visible changes or before a release.
---
# Quality check

1. Run `npm run lint`, `npm run typecheck` and `npm run build`. All must pass.
2. View at 390, 768 and 1440px. No sideways scroll, clipped text or overlap.
3. Tab through the page. Focus is visible, in order, and the skip link works.
4. Turn on reduced motion. All content is present and nothing moves by itself.
5. Text contrast is at least 4.5:1, or 3:1 for large text.
6. Check that every external link loads.
7. Compare every claim with `src/content/site.ts`. Remove anything unsupported.
