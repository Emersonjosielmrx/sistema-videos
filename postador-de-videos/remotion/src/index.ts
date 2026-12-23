import {registerRoot, Composition} from 'remotion';
import {Main} from './videos/sintetizerisada_20261223_134744/Video';
import briefing from './videos/sintetizerisada_20261223_134744/brief.json';

export const Root = () => {
  return (
    React.createElement(Composition, {
      id: "Main",
      component: Main,
      fps: 30,
      width: 1080,
      height: 1920,
      durationInFrames: Math.ceil(briefing.duracao_s * 30)
    })
  );
};

registerRoot(Root);
