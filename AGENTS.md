# Rules for agents

This repository is The Board, a static web app with no build step. Friends steer coding agents to change it; every merge to `main` deploys to GitHub Pages.

## Keep it dependency-free

- No npm packages, no CDN scripts, no frameworks, no build tools. Plain HTML, CSS and ES modules.
- Do not add a `node_modules` folder, a lockfile or `dependencies` to `package.json`.
- Files the page loads must sit at the top level (`*.html`, `*.js`, `*.css`) or in `assets/`. The deploy publishes only those.

## Add a test for logic

- Put logic in `widgets.js` (or another DOM-free module) as pure functions, and keep DOM code in `app.js`.
- Every new or changed function with logic gets a test in `test/` using `node:test` and `node:assert/strict`.
- The check is `node --test`. It must pass before you open a pull request.

## Keep accessibility

- Each widget is a `<section>` with an `<h2>` title, as `renderBoard` in `app.js` already does.
- Every control is a real `<button>` or form element with a visible label or an `aria-label`.
- Everything works with the keyboard, and focus stays visible.
- Use the color tokens in `styles.css`; check text contrast in both the light and dark themes.
- Do not put `aria-live` on anything that updates every second.

## Keep changes small

- One idea per pull request. Explain in the description what changed and how you checked it.
- Do not edit the workflows in `.github/workflows/` unless the request is about CI or deployment.
- Never commit secrets, tokens or personal data.
