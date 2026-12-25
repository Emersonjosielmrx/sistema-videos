import {registerRoot, Composition} from 'remotion';
import {Raiz} from './Video';
import briefing from './briefing.json';

export const Root = () => {
  return (
    React.createElement(Composition, {
      id: "Main",
      component: Raiz,
      fps: 30,
      width: 1080,
      height: 1920,
      durationInFrames: Math.ceil(briefing.duracao_s * 30)
    })
  );
};

registerRoot(Root);
