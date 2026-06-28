# Afterglow

A dice game for two. Three dice decide the act, the way, and how long — and the
intensity builds with every roll.

## Run it locally

You'll need [Node.js](https://nodejs.org) installed (version 18 or newer).

```bash
npm install      # one time, downloads Vite
npm run dev      # starts the dev server and opens the browser
```

The app will open at `http://localhost:5173`. Edits to any file refresh live.

## Build for deployment

```bash
npm run build    # outputs a static site to /dist
npm run preview  # preview the built site locally
```

The contents of `/dist` are plain static files — drop them on any static host
(Netlify, Vercel, GitHub Pages, Cloudflare Pages, etc.).

## Project structure

```
afterglow/
├── index.html        # markup + screen layout
├── src/
│   ├── styles.css    # all styling (neon theme, dice, timer, slider)
│   └── main.js       # game logic: dice, escalation, timer, turns
│                     #   ACTS[] and STYLES[] near the top are the prompt
│                     #   libraries — edit those to change the content
├── package.json
└── vite.config.js
```

## Editing the prompts

Open `src/main.js`. Near the top you'll find two arrays:

- `ACTS` — what to do (dice 1). Each entry has a heat rating `h` from 1 (sweet)
  to 5 (most intense). The heat controls when it shows up in the build.
- `STYLES` — how to do it (dice 2), same heat scale.

Add, remove, or reword entries freely. Keep the `h` value so escalation keeps
working.

## Notes

Everything runs in the browser. No account, no backend, nothing is stored or
sent anywhere.
