import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  DURATION_IN_FRAMES,
  FPS,
  IMAGE_HEIGHT,
  IMAGE_WIDTH,
} from './constants';
import {PHRASES} from './highlights';
import {HighlightPhrase} from './HighlightPhrase';

/**
 * Fit the article into a padded region of the frame so there is generous white
 * space on every side. The push-in scales up from this base fit.
 */
const fitScale = (frameW: number, frameH: number) => {
  // Fit the article into a generously padded region, then pull in a little
  // more (the 0.88) so the gentle 3D swing and push-in never nudge a corner
  // past the frame edge — there is always clear white around the article.
  const marginX = 440;
  const marginY = 150;
  const base = Math.min(
    (frameW - 2 * marginX) / IMAGE_WIDTH,
    (frameH - 2 * marginY) / IMAGE_HEIGHT
  );
  return base * 0.88;
};

export const ArticleReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  // Linear 0..1 across the whole clip, used to drive the slow swing.
  const p = interpolate(frame, [0, DURATION_IN_FRAMES - 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // --- Gradual, understated push-in ---------------------------------------
  // Ease-out so the move is quickest early and settles by the end.
  const pushIn = interpolate(frame, [0, DURATION_IN_FRAMES - 1], [1, 1.075], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.ease),
  });
  const scale = fitScale(width, height) * pushIn;

  // --- Gentle 3D swing, left to right, ~15deg total per axis ---------------
  // A single eased pass (-1 -> +1). The axes are phase-offset a little so the
  // article turns organically rather than pivoting rigidly on one hinge.
  const swing = (phase: number) => Math.sin((p - 0.5) * Math.PI + phase);
  const rotateY = 7.5 * swing(0); // the dominant left-to-right turn
  const rotateX = -7.5 * swing(0.35); // a touch of vertical tumble
  const rotateZ = 6 * swing(-0.25); // subtle in-plane sway

  // --- Open fully blurred, resolve to sharp across the first second --------
  const blur = interpolate(frame, [0, FPS], [70, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.ease),
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#ffffff'}}>
      {/* Perspective lives on a static parent so the 3D reads as real depth. */}
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          perspective: 2600,
        }}
      >
        <div
          style={{
            width: IMAGE_WIDTH,
            height: IMAGE_HEIGHT,
            position: 'relative',
            transform: `scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`,
            transformStyle: 'preserve-3d',
            filter: `blur(${blur}px)`,
          }}
        >
          {/* Highlighter marks sit BENEATH the article. Because the PNG is
              transparent where the page was white, the marker reads through
              from behind the dark ink instead of painting over it. */}
          {PHRASES.map((phrase) => {
            const progress = interpolate(
              frame,
              [phrase.startFrame, phrase.endFrame],
              [0, 1],
              {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
            );
            if (progress <= 0) return null;
            return (
              <HighlightPhrase
                key={phrase.id}
                phrase={phrase}
                progress={progress}
              />
            );
          })}

          <Img
            src={staticFile('article.png')}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: IMAGE_WIDTH,
              height: IMAGE_HEIGHT,
            }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
