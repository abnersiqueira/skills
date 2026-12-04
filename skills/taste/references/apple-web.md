# Apple-grade craft for the web: values

Defaults to start from when the project has no real system. Each one is a starting point the
direction may move; none is a look to copy. Written for Tailwind v4 (`@theme`, oklch) and shadcn
tokens; v3 projects use the same values in `tailwind.config` and `hsl()` channels.

## Type

**Family.** One family for the interface, chosen for the character, plus at most one partner
(a mono for figures, or a display face for large headlines only).

| Character | Interface family (free) | Partner |
|---|---|---|
| precise, calm, engineered | `Inter Display` + `Inter` with `font-feature-settings: "cv11","ss01"`, or `Geist` | `Geist Mono` / `JetBrains Mono` |
| warm, human, conversational | `Figtree`, `Onest`, `Plus Jakarta Sans` | a soft serif for display only: `Newsreader`, `Fraunces` (opsz) |
| editorial, confident | `Instrument Sans` | `Instrument Serif` display |
| technical, sharp | `IBM Plex Sans` | `IBM Plex Mono` |
| system-native (Apple feel on Apple devices) | `-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui` | `ui-monospace, "SF Mono"` |

Inter is allowed when chosen on purpose (Display cut for large sizes, the stylistic sets on), not as
the untouched default. Never more than two families.

**Scale** (px, ratio ~1.2 for UI, ~1.25 to 1.333 for marketing). Tracking changes with size, like
SF Pro's optical tracking tables:

| Role | Size / line-height | Weight | Tracking |
|---|---|---|---|
| Display (persuade only) | 56–80 / 1.05 | 600 | -0.03em |
| H1 | 40 / 1.1 | 600 | -0.022em |
| H2 | 28 / 1.2 | 600 | -0.016em |
| H3 / panel title | 20 / 1.3 | 600 | -0.01em |
| Body large | 17 / 1.5 | 400 | -0.005em |
| Body (persuade, read) | 16 / 1.55 | 400 | 0 |
| UI body (operate) | 14 / 1.45 | 400 | 0 |
| Label, meta | 13 / 1.4 | 500 | 0 |
| Caption (floor) | 12 / 1.35 | 400–500 | +0.01em |

- Weights 400, 500, 600. 700 only for a single display word if the family needs it. Never 800–900.
- Hierarchy from size and color first, weight second.
- `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs.
- `font-variant-numeric: tabular-nums` on every figure that can change or align in a column.
- Sentence case. No tracked uppercase labels; if a tiny overline is truly needed, 12px, 500, +0.04em, sentence case.
- Measure 60–75ch for reading text.
- Use `-webkit-font-smoothing: antialiased` on dark surfaces only.

## Color

**One neutral ramp, tinted toward the world** (chroma 0.003–0.012 in oklch; the hue is the
world's). Example, cool graphite (hue 260):

```css
@theme {
  --color-gray-0:  oklch(0.995 0.002 260);  /* page (light) */
  --color-gray-50: oklch(0.982 0.003 260);  /* raised / sidebar */
  --color-gray-100:oklch(0.962 0.004 260);  /* hover, wells */
  --color-gray-200:oklch(0.922 0.005 260);  /* hairline solid fallback */
  --color-gray-400:oklch(0.708 0.008 260);  /* muted icons */
  --color-gray-500:oklch(0.556 0.009 260);  /* muted text (≥4.5:1 on 0) */
  --color-gray-700:oklch(0.373 0.010 260);  /* secondary text */
  --color-gray-900:oklch(0.205 0.010 260);  /* primary text */
  --color-gray-950:oklch(0.145 0.008 260);  /* page (dark) */
}
```

Warm (paper, ink): hue 70–85, chroma ≤0.010. Green-gray (fieldwork, health): hue 160.
Surfaces in operate apps stay near zero chroma: the tint should be felt, not seen.

- Three text roles: primary (gray-900), secondary (gray-700), muted (gray-500). Dark mode: 0.96 / 0.78 / 0.62 lightness.
- **One accent** with a job: the primary action, selection, the one number that matters. Contrast ≥4.5:1 with its text. As text on light surfaces use a darker step of it.
- Hairlines: the text color at 8% (`color-mix(in oklch, var(--foreground) 8%, transparent)`), 1px. Dark: white at 10%.
- Semantic colors carry meaning only and are desaturated to sit in the palette (success oklch ~0.6 0.13 150, warning ~0.75 0.14 75, danger ~0.58 0.19 27). Always paired with an icon or a word.
- shadcn mapping: the brand color goes to `--primary`, never to `--accent` (which is a neutral hover tint).
- Dark mode is its own palette: more distance between surface steps (page 0.145, raised 0.185, overlay 0.225), not an inversion.

## Shape and depth

- **Radius by size**, concentric: inner = outer − padding (min 4). Controls 8, inputs 8, cards 12, panels/sheets 16, dialogs 20, large marketing media 24–28. Pills only for tags and segmented toggles. In shadcn: `--radius: 0.75rem` and let sm/md/lg derive.
- **Light theme depth:** layered neutral shadows, small and tight, tinted with the ramp, never colored.
  ```css
  --shadow-raised: 0 0 0 1px oklch(0.2 0.01 260 / .06), 0 1px 2px oklch(0.2 0.01 260 / .06), 0 2px 4px oklch(0.2 0.01 260 / .04);
  --shadow-overlay: 0 0 0 1px oklch(0.2 0.01 260 / .06), 0 8px 16px -4px oklch(0.2 0.01 260 / .10), 0 24px 48px -12px oklch(0.2 0.01 260 / .14);
  ```
  The 1px ring in the shadow replaces the border: do not add both.
- **Dark theme depth:** surface steps plus a top hairline highlight (`inset 0 1px 0 oklch(1 0 0 / .06)`), almost no shadow.
- **Materials (glass) only on the floating control layer**: sticky header, toolbar, sidebar over content, popover, sheet. Never on cards or content. Never glass on glass.
  ```css
  .material { background: color-mix(in oklch, var(--background) 72%, transparent);
              backdrop-filter: blur(20px) saturate(180%); }
  @media (prefers-reduced-transparency: reduce) { .material { background: var(--background); backdrop-filter: none; } }
  ```
  Scroll edge: a sticky header gets no border until content scrolls under it; then a hairline or a soft mask fades in.

## Space and layout

- 4px grid. Steps: 4 8 12 16 20 24 32 40 48 64 80 96 128.
- Inside a group < between groups. Section labels sit closer to their items (8) than to the section above (24).
- Operate density: rows 32–36 (nav) / 40–44 (tables), panel padding 16, cards 20–24, page edge 24–32. Sidebar 240–280. Content capped at 1440–1600 but the shell fills the viewport.
- Persuade: section padding varies with content (96–160), not one value for all. Content width 1120–1280; text columns 560–680.
- Alignment: one left edge per column, numbers right-aligned, icons in one column with a fixed 8–10 gap.

## Motion

One easing family, few durations. The gate, physics and review rules are in [motion.md](motion.md);
this section holds only the tokens.

```css
@theme {
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);       /* entrances, most UI */
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);   /* things moving on screen */
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);    /* sheets and drawers (iOS-like) */
  --dur-press: 120ms; --dur-hover: 150ms; --dur-enter: 220ms; --dur-sheet: 320ms;
}
```

- Press: `active:scale-[0.97]`, 100–160ms, on pointer-down. Hover: color/background only, 150ms, gated by `(hover: hover) and (pointer: fine)`.
- Menus and popovers: fade + 4px rise + scale 0.97→1 from the trigger (`transform-origin` at the trigger), 160–200ms; exit faster than enter.
- Springs (Motion): `{ type: "spring", bounce: 0, duration: 0.35 }` by default; bounce 0.15–0.25 only after a flick or a drag release.
- Gesture-driven things (sheets, drawers, carousels) use springs, start from the current value, are interruptible, and inherit release velocity.
- Name the properties: `transition-colors`, `transition-[transform,opacity]`. Never `transition-all`. Never animate layout properties.
- One entrance on load at most, for the main content: 8px rise + fade, 40ms stagger, max 5 items.
- Numbers that change tween (`@number-flow/react`). Live status may pulse; nothing else loops.
- Sheets and drawers: `--ease-drawer`, 320–500ms, exit along the entry path, spring with release velocity when dragged.
- Tooltips: delay on the first, instant (no animation) on the next ones while one is open.
- `prefers-reduced-motion`: replace movement with a short cross-fade; keep feedback. Also honor `prefers-reduced-transparency` (solid surfaces) and `prefers-contrast: more` (border, near-solid).

## Detail checklist that separates "fine" from "made"

- Focus ring: 2px accent at 2px offset, `:focus-visible` only.
- Disabled is 50% opacity of the real control plus `cursor-not-allowed`, not a gray box.
- Skeletons match the real layout's shapes; no shimmer gradients on dark themes.
- Empty states: title says what belongs here, one line on why, one action.
- Keyboard shortcuts shown as small keycaps (`kbd`, mono 12px, hairline, radius 4).
- Avatars and logos get a 1px inner hairline so they don't bleed into the surface.
- Images get `outline: 1px solid oklch(0 0 0 / .06); outline-offset: -1px` on light themes.
- Scrollbars untouched except on dark custom surfaces (thin, neutral).
- Selection color (`::selection`) uses the accent at 25%.
- Icons: one set (lucide, or the project's), 16 or 18px, stroke 1.5, colored by text role.
