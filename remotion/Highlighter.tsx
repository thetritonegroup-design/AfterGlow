import {useMemo} from 'react';
import rough from 'roughjs';
import type {Box} from './ArticleReveal';

type Props = {
  /** The OCR-derived box in the image's natural pixel space. */
  box: Box;
  /** 0 → not drawn, 1 → fully swept. Reveals left-to-right. */
  progress: number;
  /** Stable seed so rough.js draws the identical marker on every frame. */
  seed: number;
  /** A unique id used for the reveal clip path. */
  id: string;
  color?: string;
  /** Extra pixels added around the glyph box so the marker overshoots the text. */
  padX?: number;
  padY?: number;
};

/**
 * A single highlighter sweep. The rough.js drawing is generated once (fixed
 * seed → deterministic across the whole render), and the left-to-right motion
 * comes purely from growing a clip-path rectangle. The marker sits UNDER the
 * article text via `mix-blend-mode: multiply` on the parent overlay, so the
 * yellow multiplies to yellow over the white page but leaves the black
 * glyphs untouched.
 */
export const Highlighter: React.FC<Props> = ({
  box,
  progress,
  seed,
  id,
  color = '#FFE95C',
  padX = 8,
  padY = 9,
}) => {
  const x = box.x - padX;
  const y = box.y - padY;
  const w = box.width + padX * 2;
  const h = box.height + padY * 2;

  // Build the hand-drawn marker band once. `toPaths()` gives plain SVG path
  // data we can render server-side without a live canvas.
  const paths = useMemo(() => {
    const gen = rough.generator();
    const drawable = gen.rectangle(x, y, w, h, {
      fill: color,
      fillStyle: 'zigzag',
      fillWeight: Math.max(4, h * 0.16),
      hachureGap: Math.max(6, h * 0.14),
      hachureAngle: -8,
      roughness: 1.35,
      stroke: color,
      strokeWidth: 1.2,
      seed,
    });
    return gen.toPaths(drawable);
  }, [x, y, w, h, color, seed]);

  const clipId = `hl-clip-${id}`;
  const revealWidth = w * Math.max(0, Math.min(1, progress));

  return (
    <g clipPath={`url(#${clipId})`}>
      <defs>
        <clipPath id={clipId}>
          <rect x={x} y={y} width={revealWidth} height={h} />
        </clipPath>
      </defs>
      {paths.map((p, i) => (
        <path
          key={i}
          d={p.d}
          stroke={p.stroke}
          strokeWidth={p.strokeWidth}
          fill={p.fill ?? 'none'}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </g>
  );
};
