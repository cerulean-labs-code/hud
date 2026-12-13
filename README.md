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

Copy `src/themes/vanilla.tsx` and `vanilla.css`, give the theme a new `id` and
`name`, and scope its CSS to `:root[data-theme='<id>']`. Then add it to the list in
`src/themes/index.ts`, and it appears on the style screen.

Rows expose `data-done`, `data-on-list`, `data-saved` and `data-just-completed`
for styling and animation. A theme can also provide an `Effects` component (the
background) and a `CompleteEffect` component (shown when a task is marked done).
