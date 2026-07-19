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

## Remotion composition — `ArticleReveal`

A short motion piece (5s, 1920×1080, 30fps) that reveals the article headline
in `public/article.png` on a white stage: it opens fully blurred and resolves
sharp over the first second, applies a gradual push-in while swinging gently in
3D (~15° on each axis), then draws left-to-right highlighter sweeps — rendered
with [rough.js](https://roughjs.com) — beneath "Claude Code" and "Going Viral."

The marker positions are not hand-tuned. `remotion/ocr-regions.json` holds
word boxes located by running the **Tesseract CLI** over the image:

```bash
tesseract public/article.png out --psm 6 tsv   # then read the word boxes
```

Because the source is black text on white, the highlighter is layered above the
image but composited with `mix-blend-mode: multiply`, so the stroke reads as if
it sits *under* the text.

```bash
npm install          # pulls in Remotion, React and roughjs (see package-lock.json)
npm run remotion     # opens Remotion Studio to preview/scrub the composition
npm run render       # renders out/article-reveal.mp4
```

```
remotion/
├── index.ts          # registerRoot entry point
├── Root.tsx          # <Composition> registration
├── ArticleReveal.tsx # the composition: blur, push-in, 3D swing, marker overlay
├── Highlighter.tsx   # rough.js highlighter with a left-to-right clip reveal
├── ocr-regions.json  # Tesseract-derived phrase boxes (image-natural pixels)
└── assets/ocr_out.tsv# raw Tesseract TSV output, kept for reference
```
