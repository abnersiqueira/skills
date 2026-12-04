---
name: taste
description: >-
  Apple-grade art direction and finish for web UI. Removes AI-looking design (purple gradients,
  glows, gradient text, emoji icons, tracked caps eyebrows, three equal cards, hype copy,
  transition-all) and gives the product its own character. Modes: direction (new project or
  redesign, writes DESIGN.md), audit (rank what is generic, no edits), refine (fix a screen in
  ordered passes), review (screenshot gate before done), learn (turn corrections into rules). Use
  for landing pages and product screens when UI looks generic, AI-made, cheap, "cara de IA",
  "sem personalidade", or should feel like Apple, Linear or Stripe.
---

# Taste

Slop is what a model produces when nobody made a decision. Every value took the default: the
default font, the default radius on everything, the default purple, the default three cards, the
default "Unlock the power of". Taste is the opposite: every size, color, word and motion was
chosen for this product and can be defended in one sentence.

The bar is Apple-grade craft, not Apple's look. Copying apple.com (huge centered product shot,
black page, SF Pro) is just another template. What we take from Apple is the discipline:

- **Purpose.** Every element costs attention. Cut what does not earn it before polishing what stays.
- **Simplicity is not minimalism.** Hierarchy comes from order, space and contrast, not from removing things until it is empty.
- **Quiet chrome, rich content.** Navigation, buttons, borders and surfaces stay neutral. Color, material and detail go into one or two moments of real content.
- **Craft is in the 1px.** Aligned edges, concentric radii, size-specific tracking, tabular numbers, a hover that answers in under 100ms. Nothing random.
- **Motion is physics, not decoration.** It starts from where the thing is, can be interrupted, and explains a change. Nothing loops for attention.
- **Delight is the sum, never a layer added at the end.**

## Modes

Read the request and pick one. Say which in the first line: `Taste: <mode> · <surface> · <stack>`.

| Mode | When | Edits code | Read |
|---|---|---|---|
| `direction` | New project, new page, or a full redesign | DESIGN.md only, then build | [direction.md](references/direction.md), [apple-web.md](references/apple-web.md), [motion.md](references/motion.md), [gallery.md](references/gallery.md) |
| `audit` | "What's wrong with this", before any refine | No | [tells.md](references/tells.md), [rubric.md](references/rubric.md) |
| `refine` | Make an existing screen stop looking generic | Yes | [passes.md](references/passes.md), [apple-web.md](references/apple-web.md), [motion.md](references/motion.md) |
| `review` | Before saying any UI work is done (always runs at the end of `direction` and `refine`) | No | [rubric.md](references/rubric.md), [motion.md](references/motion.md) §8 |
| `learn` | End of a session where the user corrected design choices | DESIGN.md only, after approval | [learn.md](references/learn.md) |

No mode named and an existing screen in front of you: run `audit`, then offer `refine`.
No mode named and nothing exists yet: run `direction`.

## Surface decides how loud

| Surface | Examples | Rule |
|---|---|---|
| **Operate** | dashboard, atendimento/inbox, flow builder, CRM, settings, tables | Dense, calm, fast. Keep the product's component kit. Personality lives in type, the neutral tint, one accent, data and one signature detail. No hero visuals, no entrance choreography. |
| **Persuade** | landing, pricing, product page, campaign | One idea carries the page. One hero moment (a real product view, a scene, a type treatment), quiet chrome around it, sections with different rhythms. |
| **Read** | docs, help, blog | Measure 60 to 75ch, generous leading, strong headings, no decoration. |

Operate surfaces are where "Apple-grade" matters most and where it is most often skipped. A
product screen used eight hours a day deserves more craft than a landing page, not less.

## Precedence

1. The user's words in this request.
2. The repo: tokens and components in code, then DESIGN.md. Real brand assets (logo, a documented color, a licensed typeface) are kept.
3. WCAG 2.2 AA is a floor: contrast, visible focus, `prefers-reduced-motion`, targets.
4. This skill.

**Slop is not a source of truth.** A purple-to-blue gradient, Inter-by-default, `rounded-2xl shadow-lg`
on everything or a sparkle logo tile in the theme file is not brand. It is a default someone did
not change. Say so and replace it, unless the user says it is the brand.

### Working with the other design skills

- **uxlab** owns the product-screen pipeline: states, flows, accessibility gate, component reuse. **taste owns the visual direction and the finish.** On a product screen run uxlab for structure and states and taste for how it looks; when uxlab's "no per-screen visual world" and taste disagree, the answer is: one product-wide direction in DESIGN.md (taste `direction`), applied consistently on every screen (uxlab). Never a new look per screen.
- **unslop** (heydamir) is the reference pass list for heavy slop; `refine` follows the same order of passes, written for taste. Install unslop itself if you want its full playbooks.
- **design-analysis** measures; use it in `audit` and `review` when a URL or a dev server is available.
- **Emil Kowalski's skills** (github.com/emilkowalski/skills, MIT) are the motion and physical-feel authority, distilled in [motion.md](references/motion.md): the gate (does it animate at all), springs and gestures, materials, the three reduced-* signals, Apple's eight principles. When the task is only motion, hand off by the table at the end of that file (`animate`, `review-animations`, `improve-animations`, `choreograph`, `gestures`, `mobile-native`, `animation-performance`, `break-ui`). Where motion.md and an older vendored copy disagree (uxlab's `vendor/apple-design` is a 2026-09-25 snapshot), motion.md wins.
- **frontend-design** (Anthropic) agrees with this skill on direction. Its warning about AI clusters (cream + serif + terracotta, black + acid green, broadsheet hairlines, SaaS card kit) is in [tells.md](references/tells.md).
- Do not run antiwebslop alongside this skill: same job, overlapping lint, a mandatory WIP banner.

## Non-negotiables (every mode)

0. **Read [personal.md](references/personal.md)** (the owner's cross-project taste) and the project's DESIGN.md before anything else.
1. **Look at it.** If the app runs, screenshot it at 1440 and 390, light and dark when both exist, before judging and after changing (with uxlab installed: `pw.sh validate shots <url>`, Playwright in a clean Chrome; see uxlab's gate). Judge pixels, not class names. Without a browser, say the review was code-only.
2. **Lint it.** `node <skill-dir>/scripts/taste-lint.mjs <paths>`. Fix every `error`; fix or justify every `warn` in one line. `info` is a prompt to think, not a rule.
3. **Direction before edits** on anything bigger than a component: five lines (product, character, world, moment, signature) from [direction.md](references/direction.md). Stop and confirm it with the user unless they said to just do it.
4. **Never invent facts.** No fake logos, testimonials, user counts, "10x faster", invented metrics or names. Missing content becomes `TODO(content): …`.
5. **Template swap test** at the end: replace the product name with a competitor's. If the screen still fits, the direction is not strong enough. Push copy, the moment and the signature, not more decoration.
6. **Remove one accessory.** Before handing over, find the one element that is there for decoration and delete it.

## What to tell the user

Talk about their screen, not this process. Lead with what is generic and why in plain sentences
(“the hero is the stock SaaS template: centered headline, two equal buttons, three icon cards”),
then what you changed or propose with exact values. Show before and after screenshots when you
have them. Never paste this skill's checklists back to the user. Keep design terms in English
(hero, CTA, eyebrow, badge, tracking, leading) inside Portuguese replies.
