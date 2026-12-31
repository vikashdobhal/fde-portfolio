---
name: build-section
description: Steps for adding or changing a page section in this Next.js portfolio. Use when creating a component or editing section markup.
---
# Build a section

1. Put words and links in `src/content/site.ts`. Components do not hold facts.
2. Create `src/components/Name.tsx` and `Name.module.css`.
3. Keep it a server component. Add `"use client"` only to the smallest part that needs the browser.
4. Use a real `<section>` with a heading and `aria-labelledby`.
5. Lay out for 390px first, then widen. The page must never scroll sideways.
6. Give every control a visible focus style and a target of at least 44px.
7. Add it to `src/app/page.tsx`, and to `nav` in `site.ts` if visitors should jump to it.
8. Run `npm run lint` and `npm run typecheck`.
