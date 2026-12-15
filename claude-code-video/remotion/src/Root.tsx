import { registerRoot, Composition } from 'remotion';
import { Main } from './videos/advance_novoestrela_20261215_070115/Video';

export const Root = () => {
  return (
    <Composition
      id="Main"
      component={Main}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={Math.ceil(34.36 * 30)}
    />
  );
};

registerRoot(Root);
