# LSAT Formal Logic Trainer

A small gamified web app for drilling LSAT conditional-reasoning skills: translating English into formal notation, contrapositives, chaining conditionals, and spotting common fallacies (affirming the consequent, denying the antecedent, etc.).

Pure static HTML/CSS/JS — no build step, no backend. Progress (XP, level, streak, badges, per-module accuracy) is saved in the browser's `localStorage`.

## Modules

- **Translation** — turn phrases like "only if," "unless," "all/no," and "if and only if" into `A → B` notation.
- **Contrapositive Gym** — pick the valid contrapositive among converse/inverse traps.
- **Chain Reactions** — link multiple conditionals into a valid conclusion (and recognize when nothing connects).
- **Fallacy Spotting** — classify arguments as valid (modus ponens/tollens) or a named fallacy (affirming the consequent, denying the antecedent, mistaken reversal).

Question content is adapted from a consolidated LSAT formal-logic study guide (Pope exercises, BARBRI cheat sheet, Miami.edu English-to-Logic guide, 7Sage/PowerScore/LSAT Hacks examples).

## Gamification

- XP per correct answer, with a combo multiplier for consecutive correct answers (resets on a miss).
- Levels (100 XP per level) with a progress bar.
- Daily practice streak.
- Badges for accuracy milestones, combo streaks, and consistency.
- Per-module accuracy tracking.

## Running locally

Just open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

then visit `http://localhost:8000`.

## Deploying to GitHub Pages

1. Push this folder to a GitHub repo.
2. In the repo, go to **Settings → Pages**.
3. Under "Build and deployment," set Source to **Deploy from a branch**, pick your default branch and `/ (root)`.
4. Your app will be live at `https://<username>.github.io/<repo-name>/`.

## Files

- `index.html` — page structure and header (XP bar, streak, combo, accuracy).
- `style.css` — dark, gamified styling.
- `script.js` — question bank, gamification logic, rendering, localStorage persistence.

## Extending it

The question bank lives in `QUESTION_BANK` at the top of `script.js` — each module is an array of `{ difficulty, prompt, choices, correct, explanation }` objects, so adding questions is just appending to the array. `MODULE_META` controls the card title/icon/tagline, and `BADGES` defines achievement conditions as small predicate functions over the saved state.

Natural next additions: a quantifier logic module (some/most/all inference rules), a spaced-repetition queue that resurfaces missed question types after 1/3/7 days, and a timed "boss battle" mode mixing all four modules.
