# Mode: direction

For a new project, a new page, or a redesign. Output: a `## Direction` section at the top of the
project's DESIGN.md (create the file if missing) and, once confirmed, the build.

## 1. Read what exists

Product facts from the README, routes, copy, PRODUCT.md. Real brand assets: logo files, a
documented color, a licensed typeface. Tokens in code (`globals.css`, `tailwind.config`,
`components.json`). Note which of them are slop (see [tells.md](tells.md)); those are not inherited.

Ask the user only what the code cannot tell you, in one message, at most three questions: who it
is for, the one thing a visitor or operator must do here, and whether real photos, screenshots or
numbers exist. Missing answers become stated assumptions.

## 2. Write the five lines

- **Product.** What it does for whom, in one plain sentence.
- **Character.** Two or three concrete words, e.g. `exact, calm, a little warm`. Banned because they describe every template: clean, modern, sleek, minimal, premium, elegant, futuristic, moderno, clean, sofisticado.
- **World.** The place or material the product belongs to. A WhatsApp service desk lives near conversation, paper tickets, a shift at a call center at 9am; a PBX/telephony portal near switchboards, cables, dial tones, a technician's label maker. The world sets the neutral tint, the accent and the moment.
- **Moment.** One or two places where color, material and detail are allowed to be rich, chosen from what the product actually shows: the conversation thread, a call flow diagram, a proposal document rendered like a real printed proposal.
- **Signature.** One small detail only this product would have, used consistently. A message delivery tick that becomes the brand mark; extension numbers set in mono keycaps; a dial-tone wave as the loading state. One, not five.

Then the system, short:

```md
## Direction
Product: …
Character: …
World: …
Moment: …
Signature: …

Type: <interface family> + <partner>; scale 13/14/16/20/28/40; weights 400/500/600
Neutrals: <ramp name>, hue <n>, chroma <n>
Accent: <oklch>, job: <primary action | selection | key figure>
Radius: controls 8 / cards 12 / panels 16
Depth: <light: layered neutral shadows | dark: surface steps + top highlight>
Motion: ease-out (0.23,1,0.32,1); 120/150/220/320ms; springs bounce 0; what never animates (keyboard actions, 100+/day)
Never: <3 things this product will never do, e.g. gradients, emoji, tracked caps>
```

Use [apple-web.md](apple-web.md) for the values and [gallery.md](gallery.md) to borrow qualities
(composition, restraint, how the moment is placed), never subjects or layouts.

## 3. Review the plan against the default

Before writing code, answer honestly: if another model got a similar prompt, would it land on the
same palette, font and layout? Run the prompt in your head ("a SaaS for WhatsApp support"). Every
part that matches the default gets revised; say what changed and why. Check it against the
calibration clusters in [tells.md](tells.md) too.

## 4. Confirm

Show the five lines and the system to the user and stop, unless they said to just do it. A wrong
direction means redoing every screen.

For real uncertainty between two directions, build the hero (persuade) or one key screen
(operate) in two or three directions with the `prototype` skill and let the user flip through them.
Directions must differ at thumbnail size: type, density, where the moment sits. Not three shades of
the same thing.

## 5. Build

- Tokens first (CSS variables / `@theme`), then one screen end to end, then screenshot and run `review` before building the rest. The first screen sets the bar; fixing it after ten screens is expensive.
- Persuade: build the hero alone, review it cold, then the rest. Sections get different rhythms (a dense one, an airy one, a full-bleed one), not one template repeated.
- Operate: start from the screen the persona uses most (the inbox, the flow editor), not the settings page.
- Record every decision that a future agent could get wrong in DESIGN.md. Make sure CLAUDE.md or AGENTS.md says: `Before building or changing UI, read DESIGN.md.`
