import {Composition} from 'remotion';
import {ArticleReveal} from './ArticleReveal';

// Full HD, 5 seconds at 30fps.
const FPS = 30;
const DURATION_SECONDS = 5;

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ArticleReveal"
      component={ArticleReveal}
      durationInFrames={FPS * DURATION_SECONDS}
      fps={FPS}
      width={1920}
      height={1080}
    />
  );
};
