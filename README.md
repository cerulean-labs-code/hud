# H.U.D. Tracker

A simple daily checklist for tasks and chores, built for phones and dressed up like
a video game menu.

**Try it:** <https://hud.daveberzack.com>

Planning a day should be quick. Keep your regular chores as **routines** and switch
on the ones you want today, then add any one-off tasks on top. Tap a task to mark it
done, and reset when you're ready for a new day.

## Features

- **Today's list** of one-off tasks and routines together, with new tasks at the top.
- **Routines** you keep from day to day without retyping them.
- **Show or hide** any task for the day.
- **Categories**, chosen when you add a task. They show as collapsible sections on the
  edit screen, and set the order of the day.
- **Reorder** tasks and categories with up and down buttons.
- **Finished tasks** slide to the bottom, and back again if you uncheck them.
- **Hide the header** for more room; a divider line then opens the edit screen.
- **One-tap reset**, which removes finished one-off tasks and unchecks the rest.
  Unfinished one-offs carry over. Tap again while the button fills to cancel.
- **Copy to clipboard**, as a plain text list of all your tasks.
- **Themes**, each with its own look, background and completion animation:
  cyber, vanilla, dark, quest, arcade, noir, dojo, bling and sunset.
- **Installable and offline.** It's a progressive web app (PWA), so it can live on
  your home screen.
- **Built-in guide**, behind the ? button on the edit screen.

## Your data

Tasks and your theme choice are saved in the browser's `localStorage`. There is no
account, server or sync, so each device keeps its own list, and clearing the site's
data erases it.

## Built with

React, TypeScript and Vite, with `vite-plugin-pwa` for installing and offline use.

## Develop

    npm install
    npm run dev      # local dev server
    npm test         # list logic tests
    npm run build    # type-check and build into dist/

## Deploy

Pushing to `main` builds and publishes to GitHub Pages. Once, in the repository's
Settings → Pages, set **Source** to **GitHub Actions**.

## Install on Android

Open <https://hud.daveberzack.com> in Chrome, then menu (⋮) → **Add to Home screen** → **Install**.

## Adding a skin

Copy `src/themes/vanilla.tsx` and `vanilla.css`, give the theme a new `id` and
`name`, and scope its CSS to `:root[data-theme='<id>']`. Then add it to the list in
`src/themes/index.ts`, and it appears on the style screen.

Rows expose `data-done`, `data-on-list`, `data-saved` and `data-just-completed`
for styling and animation. A theme can also provide an `Effects` component (the
background) and a `CompleteEffect` component (shown when a task is marked done).
