import React, {useMemo} from 'react';
import rough from 'roughjs';
import {IMAGE_HEIGHT, IMAGE_WIDTH} from './constants';
import type {Box, Phrase} from './highlights';

/**
 * A rough.js highlighter sweep for a single phrase.
 *
 * Each segment is drawn once as a hachure-filled rough rectangle (fixed seed,
 * so the wobble never flickers between frames) and then revealed left-to-right
 * by a clip rectangle whose width grows with progress. Segments reveal in
 * reading order: a phrase's total progress is distributed across its segments
 * by their share of the combined width, so "Going" fills before "Viral."
 *
 * The whole SVG shares the image's natural coordinate space, so it can sit in
 * the same transformed wrapper as the article and stay locked to the text.
 */

const generator = rough.generator();

const useRoughPaths = (seg: Box, color: string, seed: number) =>
  useMemo(() => {
    const drawable = generator.rectangle(seg.x, seg.y, seg.w, seg.h, {
      fill: color,
      fillStyle: 'hachure',
      hachureAngle: 0, // horizontal marker strokes
      hachureGap: 7,
      fillWeight: 9,
      stroke: 'none',
      roughness: 1.35,
      bowing: 1.1,
      seed,
    });
    return generator.toPaths(drawable);
  }, [seg.x, seg.y, seg.w, seg.h, color, seed]);

const Segment: React.FC<{
  seg: Box;
  reveal: number;
  color: string;
  seed: number;
  clipId: string;
}> = ({seg, reveal, color, seed, clipId}) => {
  const paths = useRoughPaths(seg, color, seed);
  return (
    <g clipPath={`url(#${clipId})`}>
      <defs>
        <clipPath id={clipId}>
          <rect
            x={seg.x - 12}
            y={seg.y - 12}
            width={Math.max(0, seg.w + 24) * reveal}
            height={seg.h + 24}
          />
        </clipPath>
      </defs>
      {paths.map((p, i) => (
        <path
          key={i}
          d={p.d}
          stroke={p.stroke}
          strokeWidth={p.strokeWidth}
          strokeLinecap="round"
          fill={p.fill ?? 'none'}
        />
      ))}
    </g>
  );
};

export const HighlightPhrase: React.FC<{phrase: Phrase; progress: number}> = ({
  phrase,
  progress,
}) => {
  const total = phrase.segments.reduce((sum, s) => sum + s.w, 0);

  // Walk the segments, converting the phrase-wide progress into each
  // segment's own 0..1 reveal based on how much width precedes it.
  let consumed = 0;
  const reveals = phrase.segments.map((s) => {
    const start = consumed / total;
    const end = (consumed + s.w) / total;
    consumed += s.w;
    const local = (progress - start) / (end - start);
    return Math.min(1, Math.max(0, local));
  });

  return (
    <svg
      width={IMAGE_WIDTH}
      height={IMAGE_HEIGHT}
      viewBox={`0 0 ${IMAGE_WIDTH} ${IMAGE_HEIGHT}`}
      style={{position: 'absolute', top: 0, left: 0}}
    >
      {phrase.segments.map((seg, i) => (
        <Segment
          key={`${phrase.id}-${i}`}
          seg={seg}
          reveal={reveals[i]}
          color={phrase.color}
          seed={phrase.seed + i}
          clipId={`clip-${phrase.id}-${i}`}
        />
      ))}
    </svg>
  );
};
