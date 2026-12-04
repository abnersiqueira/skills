# The tells

Consolidated from unslop (heydamir), frontend-design (Anthropic), Impeccable (pbakaus),
Hallmark (Together AI) and taste-skill, plus what shows up in vibecoded shadcn apps. Each tell is
a default, not a sin: it is fine when the direction chose it for a reason you can write down. The
lint id is in brackets when `taste-lint.mjs` catches it.

## Color and surface

- Purple, violet, indigo or fuchsia gradients on backgrounds, buttons or logos [`purple-gradient`]
- Gradient text in headlines [`gradient-text`]
- Colored glows: `shadow-purple-500/50`, `0 0 40px rgba(…)`, neon borders [`glow`]
- Blurred color blobs and orbs floating behind content (`absolute … rounded-full blur-3xl`) [`blob`]
- Glass cards everywhere: `bg-white/10 backdrop-blur` on content, not on chrome [`glass-content`]
- Hue-to-hue gradients on surfaces; radial "spotlight" washes behind the hero
- Ten slightly different grays or lavenders for text; text colors as raw hex [`raw-color`]
- One soft shadow `shadow-lg` / `rgba(0,0,0,.1)` under every card, all the same
- Hairline border plus a wide soft shadow on the same element
- The 2025-26 "tasteful AI" clusters (frontend-design calibration): warm cream `#F4F1EA` + high-contrast serif + terracotta `#D97757`; near-black + one acid green or vermilion; broadsheet hairlines with zero radius; `#0B0B0B`/`#111` standing in for black everywhere

## Type

- Inter (or Geist, or system) because nobody chose, at 400/600/700 everywhere [`default-font` info]
- `font-bold`/`font-extrabold`/`font-black` headings carrying all the hierarchy [`heavy-weight`]
- Uppercase tracked eyebrow labels above every heading: `uppercase tracking-widest text-xs` [`tracked-caps`]
- One word of the headline in a different color, italic or gradient
- Default italic serif hero ("thin serif + italic accent")
- Same letter-spacing at every size; negative tracking on small text
- Numbers without `tabular-nums`; mixed formats (`$48,210` next to `$124,860.40`)
- No type scale: 12 sizes within 2px of each other

## Icons and decoration

- Emoji as icons, bullets or label decoration [`emoji`]
- Rounded-square tinted icon tile above every feature heading
- Icons in their own colors, several icon sets, mixed sizes and strokes
- Sparkle ✨ for anything AI; "New ✨", "Beta 🚀", "PRO" badges
- Decorative `01 / 02 / 03` numbering when the content is not a sequence [`fake-sequence` info]
- `→` appended to every link and button [`arrow-cta` info]
- Meta strings joined with middle dots `A · B · C` everywhere [`dot-meta` info]
- Holographic brains, robots, floating cubes, glowing grids, abstract 3D blobs as "visuals"

## Layout

- Centered hero + two equal buttons + three equal icon cards + logo strip + testimonials + pricing + FAQ + email footer, in that order
- Every section the same height, the same padding, the same centered max-width column
- Bento grid of empty tiles; fake product UI made of gray bars
- Cards nested in cards; everything in a card
- An app shrunk into a narrow centered column instead of real app proportions
- Off-scale values: `mt-[13px]`, `py-[11px]`, `gap-[18px]` [`off-grid`]
- One radius on everything (`rounded-2xl`) regardless of size; inner radius larger than outer
- Pills for everything

## Copy

- Hype: unlock, supercharge, seamless, elevate, effortless, revolutionize, game-changing, magic, next-gen, AI-powered; in pt-BR: desbloqueie, potencialize, turbine, revolucione, sem esforço, mágico, de outro nível, alavanque [`hype`]
- Greeting headlines: "Welcome back, Abner! 👋", "Olá, Abner! 👋" [`greeting`]
- Exclamation marks in interface text [`exclamation`]
- Unverifiable claims: "Loved by 10,000+ teams", "10x faster", "99.9% satisfação"
- `Search anything...`, `Submit`, `Get Started` as the only verb in the product
- Placeholder data: `John Doe`, `João da Silva`, `123,456`, `Lorem ipsum`, `[X]`
- Headline that fits any product ("The future of work, today")

## Motion

- `transition-all` [`transition-all`]
- `animate-pulse` / `animate-ping` / `animate-bounce` on things that are not live or loading [`loop-motion`]
- `hover:scale-105` on cards; anything that moves more than a few px on hover [`hover-scale`]
- Every section fading and sliding up on scroll; staggered cards flying in from different sides
- Bouncy springs on menus; `ease-in` on entrances [`ease-in-ui`]; 500ms+ durations on UI feedback
- Entrances from `scale(0)` / `scale-0` instead of 0.95 + opacity [`scale-zero`]
- Animation on keyboard-triggered or 100+/day actions (palette toggle, shortcuts, list navigation)
- Popover or menu scaling from its center instead of its trigger; ungated hover motion
- `user-scalable=no` / `maximum-scale=1` to stop the iOS input zoom (fix the 16px font instead) [`zoom-lock`]
- Animating `width`, `height`, `top`, `left`, `margin` or large blurs
- Typing caret blinking on static copy; shimmer on headings; breathing glows

## Operate surfaces specifically

- Sidebar with emoji, colored icons, uneven row heights, section labels in tracked caps
- Stat cards with sparklines, icons and percentage pills all fighting; four equal stat cards as the whole dashboard
- Rainbow bars inside one series; glowing chart bars; legends nobody needs
- Status shown only by color; no empty, loading or error states
- Primary action buried in a `…` menu; three primary buttons in one toolbar
- A toast for everything, including success of a click the user can already see
