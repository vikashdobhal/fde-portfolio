---
name: motion
description: Rules for GSAP, ScrollTrigger, Lenis and canvas animation. Use when adding, changing or debugging motion.
---
# Motion

- Use `useGSAP` with a `scope` so animations clean up on unmount.
- Wrap scroll effects in `gsap.matchMedia()` with `(prefers-reduced-motion: no-preference)`. The markup and CSS alone must be the reduced-motion version.
- Lenis is started once, in `SmoothScroll.tsx`. Do not start another.
- Animate transform, opacity and stroke offset. The hero name animates font width on purpose: twelve letters only, and only while they are moving.
- Canvas loops stop when off screen or when the tab is hidden, and cap device pixel ratio at 2.
- Never hide content waiting for a scroll trigger to reveal it.
