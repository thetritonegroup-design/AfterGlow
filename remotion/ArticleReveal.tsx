import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {Highlighter} from './Highlighter';
import ocr from './ocr-regions.json';

export type Box = {x: number; y: number; width: number; height: number};

// Natural pixel dimensions of the OCR'd source image.
const IMG_W = ocr.image.width;
const IMG_H = ocr.image.height;

// How wide the article sits on the 1920×1080 stage. The rest is white padding.
const ARTICLE_W = 1360;
const ARTICLE_H = (ARTICLE_W * IMG_H) / IMG_W;

const phraseByText = (text: string): Box =>
  ocr.phrases.find((p) => p.text === text)!.box as Box;

export const ArticleReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames, fps} = useVideoConfig();

  // --- Blur: fully blurred at the top, resolving to sharp across the 1st second.
  const blur = interpolate(frame, [0, fps], [22, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // --- Push-in: gradual, understated scale over the full runtime.
  const scale = interpolate(frame, [0, durationInFrames], [1, 1.08], {
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.ease),
  });

  // --- 3D swing: a single gentle sweep from left to right, ~15° of total
  // travel on every axis (yaw leads, with a little pitch and roll for life).
  const swing = interpolate(frame, [0, durationInFrames], [0, 1], {
    easing: Easing.inOut(Easing.ease),
  });
  const rotateY = interpolate(swing, [0, 1], [-7.5, 7.5]); // left → right
  const rotateX = interpolate(swing, [0, 1], [7.5, -7.5]); // top eases forward
  const rotateZ = interpolate(swing, [0, 1], [-7.5, 7.5]); // subtle roll

  // --- Highlighter sweeps: only after the article is crisp (~1s in), staggered.
  const sweep = (start: number, dur: number) =>
    interpolate(frame, [start, start + dur], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.quad),
    });
  const claudeProgress = sweep(fps + 6, fps * 0.85);
  const viralProgress = sweep(fps + 32, fps * 0.85);

  return (
    <AbsoluteFill style={{backgroundColor: '#ffffff'}}>
      {/* Perspective stage so the 3D rotation reads with depth. */}
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          perspective: 1700,
        }}
      >
        <div
          style={{
            width: ARTICLE_W,
            height: ARTICLE_H,
            position: 'relative',
            transformStyle: 'preserve-3d',
            transform: `scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`,
            filter: `blur(${blur}px)`,
          }}
        >
          <Img
            src={staticFile(ocr.image.src)}
            style={{width: '100%', height: '100%', display: 'block'}}
          />

          {/* Marker overlay, tracked exactly onto the article. `multiply` keeps
              the stroke visually beneath the black text on the white page. */}
          <svg
            viewBox={`0 0 ${IMG_W} ${IMG_H}`}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              mixBlendMode: 'multiply',
              pointerEvents: 'none',
            }}
          >
            <Highlighter
              id="claude"
              box={phraseByText('Claude Code')}
              progress={claudeProgress}
              seed={7}
            />
            <Highlighter
              id="viral"
              box={phraseByText('Going Viral.')}
              progress={viralProgress}
              seed={19}
            />
          </svg>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
