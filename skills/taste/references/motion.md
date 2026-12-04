# Motion, materials and physical feel

Distilled from Emil Kowalski's `apple-design`, `emil-design-eng`, `animate` and `mobile-native`
(github.com/emilkowalski/skills, MIT, commit 0f2e23b), which in turn summarize Apple's WWDC talks
*Designing Fluid Interfaces* (2018), *The Details of UI Typography* (2020) and *Principles of Great
Design* (2026). Rewritten for this skill's modes and values; the full originals stay available as
standalone skills (`apple-design`, `emil-design-eng`, `animate`, `gestures`, `choreograph`,
`review-animations`, `animation-performance`, `mobile-native`) and in uxlab's `vendor/`. Read this
file in `refine` (pass 9), in `review`, and whenever a task adds or judges motion. Values for
tokens live in [apple-web.md](apple-web.md).

An interface feels alive when motion **starts from the current on-screen value, inherits the
user's velocity, projects momentum forward, and can be grabbed and reversed at any instant.**
Springs do this by nature; fixed-duration keyframes cannot.

## 1. Gate: should it move at all?

Answer in order, before choosing a curve. Zero lines of animation is a valid outcome.

| How often the user sees it | Decision |
|---|---|
| 100+ times a day (keyboard shortcut, command palette, list navigation) | No animation, ever. Raycast has none on open/close, and that is right |
| Tens of times a day (hover, row select) | Near-imperceptible or nothing |
| Occasional (modal, drawer, toast, menu) | Standard motion |
| Rare or first time (onboarding, success, empty state) | The delight budget lives here |

Then name the purpose in one word: **feedback** (the UI heard me), **spatial consistency** (where it
came from, where it went), **state** (a change made legible), **continuity** (content that would
otherwise teleport), **explanation** (marketing and onboarding only), **delight** (rare tier only).
No name, no animation. Data the user reads or acts on (a chart in a finance screen) does not move
for style; decorative mouse-tracking belongs on a landing page.

## 2. Ingredients

**Properties.** `transform` and `opacity`. `clip-path` is the sanctioned third (reveals, tab color
transitions, hold-to-confirm fills). Height only for accordions. Never margin, padding, top, left,
width.

**Entry shape.** Never from `scale(0)`; start at `scale(0.95)` with `opacity: 0`. Popovers, menus
and tooltips scale from their trigger (`transform-origin: var(--transform-origin)` in Base UI /
Radix `--radix-*-transform-origin`); modals stay centered. Exit the way it entered: a panel that
slid in from the right leaves to the right.

**Curve and time.** Entering or exiting: strong ease-out. Moving on screen: strong ease-in-out.
Hover color: `ease`. Constant motion (progress, marquee): linear. Never `ease-in` on UI: it delays
the first frames, the exact moment the eye is watching; ease-out at 200ms feels faster than
ease-in at 200ms.

```css
--ease-out:    cubic-bezier(0.23, 1, 0.32, 1);
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);   /* iOS-like sheet */
```

| Element | Duration |
|---|---|
| Press feedback | 100–160ms |
| Tooltip, small popover | 125–200ms |
| Dropdown, select | 150–250ms |
| Modal, drawer, sheet, toast | 200–500ms |

UI under 300ms unless it is a modal, drawer, sheet or toast. Exit faster than enter (enter 250,
exit 200). Slow where the user is deciding (hold-to-delete: 2s linear fill), fast where the system
answers (release: 200ms ease-out). Stagger 30–80ms between items, non-uniform, never blocking input.

**Tooling, cheapest first.** CSS transition (state you toggle) → `@starting-style` (mount) → CSS
animation (predetermined, stays smooth while the page loads) → WAAPI (programmatic, no library) →
Motion (springs, layout, exit, gestures). A toast, drawer or command menu is a component, not an
animation: use a library (`sonner`, `vaul`, `cmdk`), never a hand-rolled div.

**Transitions, not keyframes, for anything a user can trigger twice in a second.** Transitions
retarget from the current value; keyframes restart from zero.

**Hover is gated.** `@media (hover: hover) and (pointer: fine)` (Tailwind v4 `hover:` already is;
v3 needs `future.hoverOnlyWhenSupported`). Touch gets press feedback through `:active`.

**Blur as a bridge.** When a crossfade still looks like two objects overlapping after tuning,
add `filter: blur(2px)` for the duration. Keep under 20px; heavy blur is expensive in Safari.

## 3. Physical motion (anything the user can touch)

Apple's rules, in the order they matter:

1. **Respond on pointer-down.** Highlight on press, commit on release. No debounce or timer on the input path. Feedback during a drag is 1:1 with the pointer the whole way, not an animation at the end.
2. **Direct manipulation.** Pointer Events with `setPointerCapture`; keep the offset from where the user grabbed (never snap the element's center to the finger); ignore extra touches once a drag started.
3. **Interruptible always.** Never lock input during a transition. Animate from the live on-screen value, never the target. On reversal, carry velocity through (a spring that retargets), no hard cut.
4. **Springs for touch.** Two parameters, as Apple ships them: damping ratio (1.0 = no overshoot) and response (seconds). Default damping 1.0, response 0.3–0.4. Add bounce (damping ~0.8) only when the gesture itself carried momentum (a flick, a throw). Motion mapping: `{ type: "spring", bounce: 0, duration: 0.4 }` by default, `bounce: 0.15–0.25` after a release. Overshoot on a menu that merely appeared feels wrong.
5. **Velocity handoff.** At release, start the spring at the finger's velocity so there is no seam between drag and animation.
6. **Project momentum.** Do not snap to the nearest point from the release position; project where the gesture is heading and snap to the nearest point to that:
   `projected = position + (v / 1000) * rate / (1 - rate)`, rate 0.998 (0.99 for snappier). A quick flick dismisses even a short drag (Sonner: velocity over ~0.11 px/ms).
7. **Rubber-band edges.** Past a boundary, resist progressively: `(over * dim * 0.55) / (dim + 0.55 * |over|)`. A hard stop reads as frozen.
8. **Detect in parallel.** Track all plausible gestures from the first move, commit after ~10px of hysteresis, cancel losers once intent is clear. Final-state events (`swipeleft`) throw away the continuous tracking.
9. **Symmetry and hints.** Enter and exit along the same path; the in-between frames should point at the outcome (a sheet grows toward the finger).

## 4. Materials and depth

- Translucency is for the floating control layer only (header, toolbar, sidebar over content, popover, sheet). Content scrolls under it. Never glass on cards, never glass on glass.
- Weight encodes hierarchy: bigger surfaces read thicker (stronger blur, deeper shadow); structural regions heavier, interactive elements lighter.
- Over blur, flat gray text fails. Raise contrast and weight one step, add a hair of tracking, put color on a solid layer.
- Dim to focus (modal: scrim, background pushed back), separate to keep flow (parallel panel: translucency and offset, no scrim). Stacked sheets dim and push back each parent.
- Scroll edge instead of a hard divider: no border under a sticky header until content passes under it, then a hairline or soft mask fades in.
- Materialize, do not just fade: on enter and exit animate blur radius and scale together.
- Bright top edge (1px, white at 40% over light glass) reads as light catching the material.

## 5. Three accessibility signals, all required

| Signal | Behavior |
|---|---|
| `prefers-reduced-motion: reduce` | Slides, springs and parallax become short opacity cross-fades. Drop overshoot. Keep color and opacity changes that explain state. Fewer and gentler, not zero |
| `prefers-reduced-transparency: reduce` | Surfaces go solid: raise background opacity, drop `backdrop-filter` |
| `prefers-contrast: more` | Near-solid backgrounds with a defined contrasting border |

Also: no full-viewport moving backgrounds, no slow loops near 0.2 Hz, ease dark/light theme
changes instead of flashing, fade large surfaces during big repositions and back in when settled.

## 6. Type and touch details Apple sweats (web translation)

- Tracking is size-specific: tighten as size grows (`-0.02em` display), near 0 for body, slightly positive for captions. Leading shrinks as size grows. Hierarchy from weight, size and leading together.
- Spacing in `rem`/`em` so the layout scales with the user's text size.
- System font first when nothing demands a brand face; it ships optical sizing for free.
- Mobile: `100dvh` for app shells, `100svh` for heroes; inputs at 16px minimum (the cause of the zoom-on-focus; never `user-scalable=no`, never `maximum-scale=1`); `-webkit-tap-highlight-color: transparent` once press feedback exists; `touch-action: manipulation` on tap targets; `overscroll-behavior: none` on `html, body` for app shells; `viewport-fit=cover` plus `env(safe-area-inset-*)`; `user-select: none` on buttons, not body text; `theme-color` per scheme. Test on a real phone, not device emulation.

## 7. Apple's eight principles as review questions

Purpose (does this earn the user's attention?), Agency (can they undo; confirm only the
irreversible), Responsibility (privacy asked at the moment of need; AI output that can harm gets a
guard), Familiarity (same look, same behavior, same place; break a pattern only with proof),
Flexibility (devices, abilities, personalize when no layout fits all), Simplicity (not minimalism:
common path first, advanced one level deeper, hierarchy by order, space, contrast), Craft (every
spacing and timing defensible), Delight (the sum of the other seven, never confetti on top).
Wayfinding on every screen: where am I, where can I go, what is here, how do I get out. Name nav
items for their contents ("Propostas"), not umbrellas ("Home").

## 8. Reviewing motion

Output a table, one row per issue, never a prose list:

| Before | After | Why |
|---|---|---|
| `transition: all 300ms` | `transition: transform 200ms var(--ease-out)` | name the properties |
| `ease-in` on a dropdown | `var(--ease-out)` | ease-in delays the first frames |

Check in slow motion (2–5x duration or DevTools Animations panel, frame by frame): do colors
cross-fade or show two objects, is `transform-origin` right, do opacity, transform and color move
in sync. Look again the next day. Never-ship list (each is a lint rule or a review block):
`transition: all`, `scale(0)` entrance, `ease-in` on UI, animation on a 100+/day action, UI over
300ms without a reason, centered origin on a trigger-anchored popover, keyframes on rapid toggles,
animating layout properties, ungated hover, missing reduced-motion, everything entering at once.

Perf: CSS `transform`/`opacity` animations stay smooth while the page loads; main-thread JS
(Motion `layout`/`layoutId`, `onUpdate`, drag inertia, values driven per frame) can drop frames.
Motion before 14.2 runs `x`/`y`/`scale` on the main thread: use a full `transform` string or
upgrade. Do not drive a child's transform from a CSS variable on the parent (recalculates every
child). `will-change` only after measuring a problem.

## Which Emil skill when

| Need | Skill |
|---|---|
| Build one animation from scratch | `animate` |
| Critique existing motion | `review-animations` |
| Audit every animation in a codebase, get plans | `improve-animations` |
| Find where motion would help (and where not) | `find-animation-opportunities` |
| Remove motion the app does not need | `remove-animations` |
| Several elements animating together | `choreograph` |
| Drag, swipe, sheets | `gestures` |
| Dropped frames | `animation-performance` |
| Feels like a website on a phone | `mobile-native` |
| Worst-case data (long names, empty, huge counts) | `break-ui` |
| Pick a library instead of hand-rolling | `pick-ui-library` |
| Several variants to compare | `prototype` |
