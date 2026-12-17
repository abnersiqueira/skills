# skills

A design kit for coding agents, and `skillsctl`, which keeps it installed and in sync across Claude Code, Codex, OpenCode and Pi.

## The kit

Four parts, each with one job. uxlab leads a design task; the others come in where it calls them.

| Part | Owns | Where it lives |
|---|---|---|
| [craft](https://github.com/diego3g/craft) | Optional. Its own screen-design flow (brief, states, options, critique), run when you ask for it by name | Plugin, `diego3g/craft` |
| [uxlab](https://github.com/abnersiqueira/uxlab) | The design flow for product screens, start to finish: the visual direction (real references it finds itself, variations to pick from), the build, the six-lens `improve` relay, the gate and its browser checks | Plugin, `abnersiqueira/uxlab` |
| [taste](skills/taste/SKILL.md) | The visual finish: direction for sites, `audit`, `refine`, `review`, `learn` | Plugin from this repo |
| [Emil Kowalski's skills](https://github.com/emilkowalski/skills) | Motion, gestures, worst-case data, the details people feel | Installed with `npx skills`; twelve of them are pinned inside uxlab |

Every check that needs a browser runs through uxlab's `scripts/pw.sh`: Playwright with the installed Chrome, in a clean context, with its tools in `~/.cache/uxlab/tools`. Nothing is added to your project.

## Install

### Requirements

- Claude Code (plugins and marketplaces). The other agents are optional.
- Node.js 18+ and Google Chrome, for the browser checks. `ffmpeg` for the layout-shift video.
- Python 3, for `skillsctl`.

### 1. Plugins (Claude Code)

```text
/plugin marketplace add diego3g/craft
/plugin install craft@craft

/plugin marketplace add abnersiqueira/uxlab
/plugin install uxlab@uxlab

/plugin marketplace add abnersiqueira/skills
/plugin install taste@skills
```

### 2. Emil Kowalski's skills

```sh
npx skills@latest add emilkowalski/skills -g
```

Choose every skill. The ones uxlab already carries (`animate`, `emil-design-eng`, `mobile-native`, `improve-animations`, `find-animation-opportunities`, `apple-design`, `animation-vocabulary`, `fix-layout-shift`, `interrupt-ui`, `learn-taste`, `ui-research`) are archived by `skillsctl` in the next step, so each one exists once. uxlab also carries his `prototype`, under the name `prototype-picker`, so an installed `prototype` stays.

### 3. skillsctl (every agent, and self-repair)

```sh
git clone https://github.com/abnersiqueira/skills.git ~/Documents/github/skills
git clone https://github.com/abnersiqueira/uxlab.git ~/Documents/github/uxlab
python3 -I ~/Documents/github/skills/bin/skillsctl install
```

`install` links taste and the uxlab hub into Codex (`~/.codex/skills`) and Pi (`~/.pi/agent/skills`), and OpenCode reads `~/.claude/skills`. Claude Code gets both from their plugins, so no link is made there. It also renders `~/.codex/AGENTS.md` and `~/.codex/agents/` from your Claude Code instructions and uxlab's agents, and links `skillsctl` into `~/.local/bin`.

Then add the self-repair hook to `~/.claude/settings.json` under `hooks.SessionStart`:

```json
{ "hooks": [{ "type": "command", "command": "python3 -I ~/Documents/github/skills/bin/skillsctl check --fix --quiet 2>/dev/null || true", "timeout": 10 }] }
```

It prints nothing when everything is in place, and one line when it repaired something.

### 4. Browser tools (optional ahead of time)

```sh
~/Documents/github/uxlab/scripts/pw.sh setup
```

Otherwise the first browser check installs them.

### Only some of it

- **Claude Code only:** step 1 is enough. Add step 2 for motion and the polish pass.
- **Without plugins** (Codex, OpenCode or Pi only): steps 2 and 3.

## How to use the kit

| Situation | Run |
|---|---|
| New product, no DESIGN.md | `/uxlab:init`: it drafts DESIGN.md from the code and locks a style (uxlab `visual-design` → `style-archetypes`, 62 archetypes) |
| A new screen, or a redesign | `/uxlab:plan` (it captures references, asks how many variations you want, and writes the visual thesis) → `/uxlab:build` → `/uxlab:harden` → `/uxlab:ship` |
| "Melhorar" a screen that exists | `/uxlab:improve`: clarity → patterns → hierarchy → words and states → motion → access, each fixing before the next |
| Existing app, weekly or before a launch | `/uxlab:build` in Polish mode: `break-ui` → layout shift → `mobile-native` → `review-animations` → `emil-design-eng` → `taste refine` → `/uxlab:ship` |
| Options for a screen, or "I don't like it" | `/uxlab:plan`, and answer the variations question with a number |
| Motion feels slow, janky or missing | `remove-animations` → `improve-animations` → `find-animation-opportunities` (you pick) → `animate` → `animation-performance` |
| Drawers, sheets, swipe | `pick-ui-library` → `gestures` → `mobile-native` → `animation-performance` |
| Something moves after it loads | `/uxlab:harden layout-shift` |
| Accessibility check | `/uxlab:harden` or `/uxlab:ship` (axe WCAG 2.2, keyboard walk, rendered contrast) |
| End of a session where you corrected the design | `/taste learn`: the corrections become DESIGN.md rules |
| Landing page or marketing site | `/taste direction`, then `/taste refine` and `/taste review` |

You can also describe the job in your own words; each part's skills say when they apply, and the agent picks them up. Three habits make the kit work:

- **Lock the style before the first screen.** A closed vocabulary (four font roles, palette roles, two or three radii, one shadow, one image treatment) keeps every screen from inventing its own look.
- **Apply each step's fixes before the next step.** The next skill then reviews what will actually ship.
- **Finish with the gate.** `/uxlab:ship` gives the verdict from real screenshots, axe and the keyboard walk; its report cites `file:line` and separates what was measured from what was only read in code.

### Validate by hand

```sh
PW=~/Documents/github/uxlab/scripts/pw.sh
$PW validate shots    http://localhost:3000 --name home   # 1440 and 390, light and dark
$PW validate a11y     http://localhost:3000               # axe WCAG 2.2 A/AA + accessibility tree
$PW validate keys     http://localhost:3000               # focus order and visible focus
$PW validate contrast http://localhost:3000               # rendered text contrast
$PW validate login    http://localhost:3000               # sign in once; then add --auth .uxlab/auth.json
```

All options are in [uxlab's README](https://github.com/abnersiqueira/uxlab#validation).

## Keep it current

```text
/plugin marketplace update            then /plugin update for craft, uxlab and taste
```

```sh
npx skills@latest update -g           # Emil's installed skills
skillsctl sync                        # compare uxlab's pinned skills with their upstream
skillsctl sync <name> --apply         # refresh one, then review `git diff`
skillsctl check --fix                 # repair links and archive anything that came back
```

## skillsctl

`bin/skillsctl` (Python 3, standard library only).

```sh
skillsctl status              # links per agent, vendored and archived counts
skillsctl check               # report drift (exit 1 when something is off)
skillsctl check --fix         # repair it
skillsctl sync [name…]        # compare vendored skills with their upstream git source
skillsctl sync name --apply   # refresh a vendored copy
skillsctl restore [name…]     # bring archived skills back as installed skills
```

`check --fix` is idempotent and covers what updates break:

- **Absorbed skills coming back** (`npx skills add`, a reinstall): archived again, removed from `~/.agents/.skill-lock.json` so `npx skills update` skips them, and denied in OpenCode (`permission.skill.<name>: deny`).
- **Plugin updates:** links into `~/.claude/plugins/cache/` follow the version Claude Code reports as active.
- **Duplicates:** a skill a plugin already gives an agent is not linked there too; a skill found in two folders one agent scans is removed from one.
- **Codex:** `~/.codex/AGENTS.md` and `~/.codex/agents/` are re-rendered when their sources change.

Everything moved is kept in `~/.local/state/skillsctl/` with a manifest. Agent folders and the files rendered for Codex are set in `config/agents.json`.

## Adding a skill

Create `skills/<name>/SKILL.md` (lowercase, hyphenated name matching the folder, description under 1024 characters for OpenCode), run `skillsctl install`, commit. To ship it to Claude Code as a plugin, give it a `.claude-plugin/plugin.json` like taste's and list it in `.claude-plugin/marketplace.json`.

## License

MIT (`LICENSE`). taste credits the work it learned from in its own `SKILL.md`; uxlab carries its own license and `NOTICE`.
