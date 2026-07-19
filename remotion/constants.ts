/**
 * Shared constants for the article-reveal composition.
 *
 * The source article was reconstructed as an HTML page and rendered to
 * `public/article.png` with a transparent background (see `assets-src/`).
 * Because the PNG is transparent wherever the original was white, we can lay
 * the highlighter marks *beneath* the image and still have them read through
 * behind the dark text — exactly the "under the ink" look of a real marker.
 *
 * All highlighter geometry lives in the natural pixel space of that PNG, so
 * these two numbers are the coordinate system every OCR box is expressed in.
 */
export const IMAGE_WIDTH = 3000;
export const IMAGE_HEIGHT = 2480;

export const FPS = 30;
export const DURATION_IN_FRAMES = 5 * FPS; // 5 seconds
export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;
