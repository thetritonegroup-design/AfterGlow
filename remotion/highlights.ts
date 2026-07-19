/**
 * Highlighter targets.
 *
 * The boxes below come straight from Tesseract OCR run on the rendered
 * article (`tesseract assets-src/article-source.png ... tsv`, preserved in
 * `assets-src/ocr_out.tsv`). Coordinates are in the natural pixel space of
 * `public/article.png` (see constants.ts).
 *
 * A phrase is a list of segments in reading order — "Going Viral" wraps across
 * two headline lines, so it needs two segments; "Claude Code" sits on a single
 * line of the standfirst, so one segment covers both words.
 *
 * Each segment is padded slightly beyond the tight glyph box so the marker
 * overshoots the letters the way a hand-drawn highlight does, and the band is
 * centred on the text body rather than the full ascender-to-descender height.
 */
export type Box = { x: number; y: number; w: number; h: number };

export type Phrase = {
  id: string;
  /** Segments in left-to-right / top-to-bottom reading order. */
  segments: Box[];
  /** Marker colour (kept translucent so the ink reads through it). */
  color: string;
  /** rough.js seed — fixed so the wobble is identical on every frame. */
  seed: number;
  /** Frame the sweep starts and ends on. */
  startFrame: number;
  endFrame: number;
};

// Raw OCR word boxes (left, top, width, height) for reference:
//   Claude -> 882,696,149,39      Code  -> 1049,696,110,39
//   Going  -> 1670,278,285,106    Viral.-> 887,401,246,83

/** Build a marker band centred on the vertical middle of a set of glyph boxes. */
const band = (
  left: number,
  right: number,
  glyphTop: number,
  glyphHeight: number,
  bandHeight: number,
  centerBias = 0.5
): Box => {
  const overshoot = 10;
  const center = glyphTop + glyphHeight * centerBias;
  return {
    x: left - overshoot,
    y: center - bandHeight / 2,
    w: right - left + overshoot * 2,
    h: bandHeight,
  };
};

export const PHRASES: Phrase[] = [
  {
    id: 'claude-code',
    // "Claude Code" — one line of the standfirst, glyphs 696..(696+39).
    segments: [band(882, 1049 + 110, 696, 39, 52, 0.5)],
    color: 'rgba(255, 214, 51, 0.9)',
    seed: 41,
    startFrame: 40,
    endFrame: 82,
  },
  {
    id: 'going-viral',
    // "Going" ends headline line 1, "Viral." opens line 2.
    segments: [
      band(1670, 1670 + 285, 278, 106, 74, 0.6),
      band(887, 887 + 246, 401, 83, 74, 0.62),
    ],
    color: 'rgba(255, 214, 51, 0.9)',
    seed: 7,
    startFrame: 90,
    endFrame: 138,
  },
];
