# HUD

A daily checklist PWA. Data is stored in the browser's `localStorage`.

## Develop

    npm install
    npm run dev      # local dev server
    npm test         # list logic tests
    npm run build    # type-check and build into dist/

## Deploy

Pushing to `main` builds and publishes to GitHub Pages. Once, in the repository's
Settings → Pages, set **Source** to **GitHub Actions**.

## Install on Android

Open the Pages URL in Chrome, then menu (⋮) → **Add to Home screen** → **Install**.

## Adding a skin

Copy `src/themes/plain.tsx` and `plain.css`, give the theme a new `id`, and scope
its CSS to `:root[data-theme='<id>']`. Then select it in `src/App.tsx`.

Rows expose `data-done`, `data-on-list`, `data-saved` and `data-just-completed`
for styling and animation. A theme can also provide an `Effects` component (the
background) and a `CompleteEffect` component (shown when a task is marked done).

The active skin is `cyberpunk`.
