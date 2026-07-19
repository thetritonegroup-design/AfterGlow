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

## Article reveal video (Remotion)

Alongside the game, this repo contains a short [Remotion](https://www.remotion.dev)
composition that animates a NYT-style article screenshot.

```bash
npm run video          # open Remotion Studio to preview/scrub
npm run video:render   # render to out/article-reveal.mp4
```

- **`ArticleReveal`** — 1920×1080, 5 seconds, 30 fps, on a white backdrop.
- Opens fully blurred and resolves to sharp across the first second, with a
  gradual push-in and a gentle 3D swing (~15° total per axis, left to right)
  running throughout.
- Once sharp, a [rough.js](https://roughjs.com) highlighter sweeps
  left-to-right beneath the phrases **"Claude Code"** and **"Going Viral."**
  Because `public/article.png` is transparent where the page was white, the
  marker reads through from behind the dark ink rather than covering it.

### How the assets were made

`assets-src/` holds the provenance for `public/article.png`:

- `article.html` — the article, reconstructed as an HTML page.
- `article-source.png` — that page rendered to a PNG (the "supplied image").
- `ocr_out.tsv` — Tesseract OCR output locating every word; the boxes for the
  highlighted phrases are transcribed into `remotion/highlights.ts`.

```bash
# OCR was produced with the Tesseract CLI:
tesseract assets-src/article-source.png assets-src/ocr_out tsv
```

Remotion source lives in `remotion/` (entry `remotion/index.ts`, wired up in
`remotion.config.ts`), kept separate from the Vite game in `src/`.
