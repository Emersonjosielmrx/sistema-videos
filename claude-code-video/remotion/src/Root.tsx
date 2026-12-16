import { registerRoot, Composition } from 'remotion';
import { VideoMain } from './videos/globosolarenergiag_20261216_090053/Video';

export const Root = () => {
  return (
    <Composition
      id="Main"
      component={VideoMain}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={Math.ceil(28.05 * 30)}
    />
  );
};

registerRoot(Root);
