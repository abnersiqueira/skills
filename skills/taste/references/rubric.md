# Rubric: audit and review

Score each dimension 0–4 from what you see in screenshots, backed by evidence (a value, a
file:line, a lint hit). 0 = template default, 2 = competent and generic, 3 = deliberate, 4 = this
product only. Report the total out of 40 and the three lowest dimensions first.

| # | Dimension | 4 looks like | Typical 1 |
|---|---|---|---|
| 1 | Direction | Five lines exist and every screen follows them; passes the template swap test | Could be any SaaS |
| 2 | Hierarchy | Squint test: the most important thing wins; one primary action per view | Everything same weight, three primaries |
| 3 | Type | Chosen family, a scale of ≤7 sizes, size-specific tracking, tabular numbers | Default font, 12 sizes, bold everywhere |
| 4 | Color | One tinted neutral ramp, three text roles, one accent with a job, semantic colors quiet | Purple gradient, glows, ten grays |
| 5 | Space and alignment | 4px grid, grouping by space, one left edge, equal things equal | Arbitrary px, ragged columns |
| 6 | Shape and depth | Concentric radii by size, depth matches theme, glass only on chrome | `rounded-2xl shadow-lg` on all |
| 7 | Content and copy | Specific headline, real-looking data, verbs that name the action, no hype | "Unlock…", John Doe, Submit |
| 8 | The moment | One rich, real piece of content carries the screen | Blobs, empty bento, fake gray UI |
| 9 | Motion and feedback | Press feedback on pointer-down, motion earns a named purpose, named transitions, interruptible, origin-aware, nothing looping, reduced-motion handled ([motion.md](motion.md)) | transition-all, pulse, hover-scale |
| 10 | States and edges | Loading, empty, error, long text, 0/1/many, 390px, dark mode all designed | Only the happy path at 1440 |

## Severity for findings

- **P0** breaks use or the floor: contrast below AA, no focus, broken at 390px, invented claims.
- **P1** reads as AI-made at first glance: any `error` from the lint, the hero template, emoji icons, gradient text.
- **P2** generic but harmless: default font, one radius everywhere, same section rhythm.
- **P3** finish: tracking, tabular numbers, hairline on images, keycaps.

## Audit output (to the user)

1. One line: the verdict in plain words ("competent shadcn default with a purple landing on top").
2. Score table (dimension, score, one-line evidence).
3. Findings P0 → P3, each with where it lives (`file:line` or screen region) and the exact fix.
4. The direction you would take, in five lines, as a proposal.
5. Question: refine now, or direction first?

## Review gate (before saying done)

Run silently; tell the user only what failed and what you did about it.

- Screenshots at 1440 and 390 (and dark) look intentional, no dead bands, no overflow.
- Lint: 0 errors, warns justified.
- Template swap test passes.
- Squint test: the intended thing wins.
- One accessory removed.
- A fresh look: if the harness allows a subagent, give it only the screenshots and the five
  direction lines and ask "what here looks generated or unfinished?". Fix what it finds, two rounds max.
- Score did not drop on any dimension compared with the audit.
