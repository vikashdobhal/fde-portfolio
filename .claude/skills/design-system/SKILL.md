---
name: design-system
description: Colours, type, spacing and voice for the topographic map theme. Use when designing or styling any part of this portfolio.
---
# Design system

**Concept:** a living survey map. The owner works from Dehradun, in the Himalayan foothills, and "forward deployed" is a field term. Contours, a ridge route and a map legend carry the idea.

## Tokens (`src/app/globals.css`)
| Token | Role |
| --- | --- |
| `--paper` | Lichen map ground |
| `--ink` | Text on paper |
| `--ink-soft` | Secondary text on paper |
| `--forest` | Dark sections |
| `--contour` | Contour lines, decoration only |
| `--flag` | Survey-flag orange. Large shapes and buttons with ink text, never small text on paper |

Use tokens, never raw hex values in modules.

## Type
- Display: Anybody, a variable face with a width axis. Width is the expressive tool: wide for emphasis, narrow for tension.
- Everything else: Hanken Grotesk. Body lines stay under 65 characters.

## Rules
- One loud moment per screen. The rest stays quiet.
- Number things only when order matters, as in the route.
- Sentence case. Plain verbs. No invented metrics, clients or quotes.
- The portrait source is 400x400, so never show it wider than 400 CSS pixels.
