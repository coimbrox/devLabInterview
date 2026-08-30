---
name: revenue-centric-design
description: >-
  Use when working on anything that affects conversion, onboarding, pricing,
  retention, or positioning — landing page, home hero, CTA copy, a future pricing
  page, the simulator activation flow. Framework-level; run marclou-review after
  it as the tactical checklist. Author restriction: never apply to gambling or
  casino products.
---

# Revenue-centric design

Design decisions judged by their effect on the business model. For devterview
the model is **organic traffic + ads**, not subscriptions — so "free, no
mandatory signup" *is* the strategy, and anything that adds friction to reach
content is working against revenue, not for it.

## Order of work

1. Name the metric this change should move: pageviews, session length,
   simulator start→complete rate, or return visits.
2. Apply the framework below.
3. Run **marclou-review** as the tactical pass before publishing.

## Framework

- **Match intent.** Someone landing on `/temas/react` from search wants React
  interview questions *now*. The page must deliver value above the fold before
  asking for anything.
- **One primary action per page.** Home → start a simulation. Tema/stack → open a
  question or a simulator. Don't split attention across three equal CTAs.
- **Friction audit.** Every field, click, and interstitial between arrival and
  value is a leak. The MVP's "no login" rule exists for this reason — protect it.
- **Ads as tenant, not landlord.** `<AdSlot />` never sits between a question and
  its answer, never causes layout shift, never outweighs the content block. If an
  ad placement would hurt session length, it loses.
- **Retention hooks that fit the model.** "Try the next seniority", "related
  stack", trilhas — internal links that extend the session beat any external
  capture.
- **Positioning.** The promise is "you'll have already thought about the question
  before it's asked." Copy that drifts from that (generic "ace your interview")
  converts worse.

## Before any direct-monetisation work (Stripe, paid tier)

Stop and evaluate: does a paid tier cannibalise the organic traffic that funds
the ad model? That checkpoint is roadmap Fase 6 — don't pre-empt it.

## Full reference

Canonical version ships `references/` (~101 principles, large). Vendor those
files under `.claude/skills/revenue-centric-design/references/` and consult them
progressively rather than loading all at once.
