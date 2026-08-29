---
name: animate
description: >-
  Use when implementing any new animation, transition, or microinteraction in
  apps/web — quiz step changes, result reveals, hover/press feedback, an OG-image
  preview, page transitions. Builds motion that already meets the review-animations
  bar. Pair with review-animations afterwards (build, then review).
---

# Animate

Motion is a feature, not a garnish. Every animation needs a reason a user would
notice if it were gone.

## Rules

- **Respect `prefers-reduced-motion`.** `styles.css` already zeroes out durations
  under that query — don't reintroduce motion that bypasses it. Test with the OS
  setting on.
- **Duration & easing.** UI feedback 120–200ms, element enter/exit 200–300ms,
  larger layout moves up to ~400ms. Use ease-out for enters, ease-in for exits.
  Nothing linear except opacity-only fades.
- **Animate compositor-friendly properties** — `transform` and `opacity`. Avoid
  animating `width`, `height`, `top`, `left`, or anything that triggers layout.
- **One thing at a time.** A step change in the simulator is *one* transition
  (old out / new in), not five staggered ones. Stagger only a genuine list.
- **No idle motion.** Nothing should loop or pulse while the user isn't acting.
  The wordmark cursor blink is the deliberate exception, and it's CSS steps().
- **Interruptible.** Fast clicks through the quiz must not queue or stack
  animations — the latest state wins immediately.

## Where motion belongs in this app

Quiz question transitions, the score/result reveal, correct/incorrect feedback,
hover/press on cards and buttons, and (Fase 2) OG-image and blog transitions.
Content pages (tema/stack/pergunta) stay still — they're for reading.

## Full reference

Canonical version: `emilkowalski/skills` (animations skill). Vendor the upstream
files here for the complete guidance and examples.
