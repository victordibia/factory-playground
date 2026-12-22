# The Board

A small web app that friends build together by steering coding agents from chat, via Factory. Deployed to GitHub Pages.

Live site: https://victordibia.github.io/factory-playground/ (it redirects to https://victordibia.com/factory-playground/, because the account's user site uses the custom domain victordibia.com).

The Board is a page of small widgets: a clock, a counter, a quote of the day, a dice roller and a New Year countdown. Each widget is a few lines of code, so it is easy to ask for a new one or a change to an existing one.

## Ask for a change

In the **Build together** room, write:

```
@factory work on <idea>
```

For example, `@factory work on a widget that counts down to New Year's Day` or `@factory work on making the counter remember its value`. Factory runs a coding agent, opens a pull request, and the tests run on it. When the pull request is merged, the site deploys and the room shows "deploying to production: succeeded".

## Name

The project that maintains this playground was renamed from Factory to Ozi on 2026-12-21.

## How it is built

There is no build step and there are no dependencies.

| File | What it holds |
|---|---|
| `index.html` | The page shell |
| `styles.css` | Styles, with light and dark themes as color tokens |
| `app.js` | Rendering: the list of widgets (`WIDGETS`) and how each one fills its card |
| `widgets.js` | Pure logic (formatting, the counter, the quote picker, theme choice, the New Year countdown), no DOM |
| `test/widgets.test.js` | Tests for `widgets.js` |

To add a widget: put its logic in `widgets.js` with a test, then add an entry to `WIDGETS` in `app.js`.

## Run it locally

Open the page through any static server, since ES modules do not load from `file://`:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000/.

## Test

```
node --test
```

Node 20 or later. Nothing to install.

## Deploy

- `.github/workflows/ci.yml` runs the tests on every pull request and on pushes to `main`.
- `.github/workflows/pages.yml` runs the tests again and deploys to GitHub Pages on every push to `main`, through the `github-pages` environment. It publishes the top-level `*.html`, `*.js` and `*.css` files, plus an `assets/` folder if one exists.

Rules for coding agents working here are in [AGENTS.md](AGENTS.md).
