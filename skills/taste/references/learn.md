# Mode: learn

Adapted from Emil Kowalski's `learn-taste` (MIT). Every design correction the user makes is taste
the agent did not have. Write it down where the next agent reads it, or the same mistake comes back.

## Rules

1. Only the user's taste: every rule traces to something they said, edited, picked or rejected. Never add "good practice" of your own.
2. Never invent the why. If they gave none, propose one marked *inferred* and ask.
3. Propose, then stop. Write only what they approve.
4. A check beats a sentence: if a violation is findable by matching code, propose a rule for `taste-lint.mjs` (a `--extra` JSON file in the repo, see the script header) or a token restriction, plus a one-line rule.
5. Write for an agent that was not here: name the component class, the value, the token, the file.

## Steps

1. **Collect** from the whole conversation: explicit corrections, silent edits (files changed outside your edits), repeated nudges (record where they landed), reverts and rejected variants, confirmed non-obvious choices.
2. **Filter**: would a fresh agent building a *different* component make the same mistake? No → skip. Already covered by DESIGN.md → rewrite that rule stricter instead of duplicating. Contradicts → show both.
3. **Generalize** to the class level ("raised surfaces use `--shadow-raised`, never a border"), not the instance ("the pricing card…") and not the universe ("never borders").
4. **Place**: DESIGN.md under Surfaces · Color · Typography · Spacing & layout · Motion · Interaction · Copy, each entry with `Why:` and an HTML comment holding the date and the user's words.
5. **Report** as a table (you said · rule · why · where), then questions, conflicts, check candidates, skipped. End with: "Diga `grava tudo` ou `grava 1, 3`."

Cross-project taste (the user says it applies everywhere) goes into this skill's
[personal.md](personal.md), which every mode reads.
