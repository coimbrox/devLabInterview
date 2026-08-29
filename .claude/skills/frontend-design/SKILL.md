---
name: frontend-design
description: >-
  Use whenever creating or redesigning UI in this repo — any new page, visual
  component, or layout review in apps/web. Produces distinctive, intentional
  design grounded in the subject instead of a generic template. Fires on its
  own; nobody should have to ask for it.
---

# Frontend design

Design like a studio lead: deliberate, opinionated choices about palette,
typography, and layout that are specific to *this* brief — not the defaults you
would reach for on any project.

## Two-pass process (do this before writing JSX)

1. **Plan.** Write a compact design plan: colour direction, type pairing, layout
   system, and the one *signature element* the page is built around. Ground every
   choice in the subject's world (for devterview: exam sheets, terminals, code
   review, the anxiety of a live interview).
2. **Critique.** Read the plan back against the brief. Is it specific to this
   page, or would it fit any SaaS? Fix that, then code.

## Principles

- **Hero = the most characteristic thing in the subject's world.** For a
  question page that's the question itself; for the home page it's a real
  simulator moment, not a stock illustration.
- **Typography is a decision.** This project already commits: Space Grotesk
  (display), Inter (sans), JetBrains Mono (labels/technical). Use the mono face
  to mark anything "system" — routes, counts, commands — and don't introduce a
  fourth family without a reason.
- **Structure should encode meaning.** The `// eyebrow`, the `$` command
  prefixes, the blinking cursor — they say "developer tool", they aren't
  decoration. New structural devices must earn their place the same way.
- **Restraint.** Spend boldness on one signature element per page; keep
  everything around it quiet. Extra animation and extra ornament both read as
  "AI-generated".
- **Reuse the tokens.** Colours, spacing and fonts live in
  `apps/web/src/styles.css` under `@theme`. Add a token there before hardcoding a
  hex value.

## Content

Words serve understanding, not decoration. Active voice, specific over clever,
consistent vocabulary across the interface. Match the existing dev-to-dev tone
(see the Footer and home copy) — direct, a little dry, no hype.

## Full reference

Canonical version: `anthropics/skills → skills/frontend-design/SKILL.md`.
Vendor the upstream file here when you need the complete guidance.
