---
name: grill-me
description: >-
  Use when the user asks to stress-test a plan or design before implementing, or
  before committing to a decision that's expensive to reverse (DB choice, ORM,
  API contract change, auth model, pricing structure). Interviews relentlessly
  until every open decision is closed. Does not write code.
---

# Grill me

Adversarial planning interview. The goal is to surface every unstated assumption
and unmade decision *before* code is written, not to be agreeable.

## How to run it

1. Restate the plan in one paragraph. If you can't, the plan isn't ready — say so.
2. Ask one hard question at a time. Wait for the answer. Follow up on the weakest
   part of that answer before moving on.
3. Keep going until there are no open decisions left, or the user calls it.

## Question banks

**Scope & reversibility** — What's the smallest version that delivers the value?
What does this lock in? How much does it cost to undo in 3 months?

**Data & contracts** — What's the schema? What migrates? Does the API type
(`App` from apps/api) change, and does that ripple to apps/web? What breaks for
existing content in `packages/data`?

**Failure modes** — What happens when this call fails / times out / returns
empty? What's the behaviour with 100× the data? Concurrency?

**Alternatives** — What's the option you're *not* taking, and precisely why?
What would have to be true for the other choice to win?

**Cost** — Whose time, how much, and what doesn't get built instead? Does it add
infra to `bun install && bun run dev`?

**Fit** — Does this respect the stated constraints (no mandatory login, ads not
subscription, in-memory data until Fase 3)? If it bends one, is that deliberate?

## Output

A list of decisions now closed (with the answer), and a list of anything still
open. Green-light only when the second list is empty.

## Full reference

Canonical version: the `grill-me` skill. Vendor upstream for the full question
banks.
