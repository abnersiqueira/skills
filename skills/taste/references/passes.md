# Mode: refine

Fixes an existing screen in ordered passes, like a designer's redline. Same order as unslop
(heydamir, CC BY 4.0), tuned with the values in [apple-web.md](apple-web.md). Keep features,
content and section order. Change how every size, color, word and motion is decided.

## Before the passes

1. Run `audit` (or reuse one from this session). Screenshot first.
2. Decide the depth honestly:
   - **Heavy** (many tells across color, type, icons, copy): all passes.
   - **Light** (designed, a few tells left): fix only the findings, keep palette, type and layout. Bigger ideas go into the report as suggestions.
   - **Clean**: say so, propose at most three refinements with exact values, stop.
3. Direction: reuse DESIGN.md's; if missing, write the five lines (see [direction.md](direction.md)) and confirm.
4. Operate surfaces: change tokens and shared components first (`globals.css`, `components/ui/*`), so every screen improves at once and nothing gets a one-off look.

## The passes (finish each across the whole screen before the next)

1. **Spacing.** 4px grid; one-off values replaced; equal things equal; grouping by space; one left edge; sidebar rows 32–36.
2. **Color.** One tinted neutral ramp; three text roles; one accent with a job; hairlines at 8%; remove gradients, glows, blobs, colored shadows; semantic colors desaturated.
3. **Icons.** Emoji → one line icon set at 16/18px, stroke 1.5, text-role color; drop icons that add nothing; categories get a small dot.
4. **Copy.** Specific headline from facts already on the page; verbs that name the action; no exclamation, greeting, hype or unverifiable claims (list them for the user); short labels without trailing periods; realistic data. pt-BR: "Salvar alterações", not "Enviar"; "Publicar fluxo", not "Salvar".
5. **Type.** Family for the character (keep a real brand font); the scale and size-specific tracking; 400/500/600; sentence case; tabular numbers; `text-wrap: balance`.
6. **Layout.** Real app proportions for apps; persuade heroes compose the statement and a dominant image on one continuous stage (an asymmetric scene where the image bleeds, a scene, or text over a real product view), so the copy never sits in a column beside a boxed photo or card; one alignment axis per section; one primary + one secondary action; vary section rhythm; break the three-equal-cards row.
7. **Shape and depth.** Radius by size and concentric; layered neutral shadows (light) or surface steps (dark); glass only on chrome; no border + shadow pairs.
8. **The moment.** Replace filler visuals with something true: a real product view with plausible data, a carefully drawn chart, a rendered object from the world. Build it in code when possible; with an image tool, generate a scene; otherwise leave a sized slot with the prompt.
9. **Motion.** Read [motion.md](motion.md). Run its gate first (frequency, purpose); remove loops, `transition-all`, `scale(0)` and `ease-in` entrances, hover-scale, scroll fade-ins on every section, animation on keyboard actions; add press feedback, named transitions, origin-aware menus, springs for anything draggable, one entrance at most; reduced-motion, reduced-transparency and hover gating.
10. **Signature.** Place the signature detail where it belongs and nowhere else.

When almost every line changes, plan all passes, then write the new file in one go, as long as
every pass is applied.

## After

Run the `review` gate in [rubric.md](rubric.md): screenshots, lint, template swap, squint, remove
one accessory. Report to the user: the direction, a few lines per pass about what changed (with
values), before/after screenshots, claims you removed or need confirmed, and what you suggest but
did not do.
