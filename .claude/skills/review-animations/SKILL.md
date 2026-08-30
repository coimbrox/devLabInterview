---
name: review-animations
description: >-
  Use after any diff that adds or changes animation in apps/web. Runs as a
  focused code review of the motion only — it does not write code. Use right
  after the `animate` skill: build, then review before merging.
---

# Review animations

A checklist review. Read the diff, judge the motion against each point, report
pass/fail with the specific line. Do not rewrite — hand findings back.

## Checklist

1. **Reason to exist.** Would a user miss this animation if it were removed? If
   not, cut it.
2. **Reduced motion.** Is it disabled (or reduced to a fade) under
   `prefers-reduced-motion: reduce`? Anything that bypasses the global rule in
   `styles.css` is a fail.
3. **Properties.** Only `transform` / `opacity` animated? Flag any `width`,
   `height`, `top`, `left`, `margin`, `filter` on a hot path.
4. **Timing.** Durations in the 120–400ms band, matched to the change size?
   Easing directional (out for enter, in for exit)? No linear except fades.
5. **Interruptibility.** Rapid interaction (clicking through the quiz) — do
   animations stack, lag, or fight state? Latest state must win.
6. **Idle.** Nothing loops or pulses while the user is idle (cursor blink
   excepted).
7. **Layout stability.** No CLS — the animation must not shift neighbouring
   content or cause a scroll jump.
8. **Jank.** 60fps on a mid device? Watch for animating a large blurred/shadowed
   box, or many elements at once.

## Output

For each item: ✓ / ✗ / n/a, plus `file:line` and a one-line reason for every ✗.
End with a go / no-go.

## Full reference

Canonical version: `emilkowalski/skills` (animation review). Vendor upstream for
the complete rubric.
