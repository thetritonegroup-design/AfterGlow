import React from 'react';
import {Composition} from 'remotion';
import {ArticleReveal} from './ArticleReveal';
import {
  DURATION_IN_FRAMES,
  FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from './constants';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ArticleReveal"
      component={ArticleReveal}
      durationInFrames={DURATION_IN_FRAMES}
      fps={FPS}
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
    />
  );
};
