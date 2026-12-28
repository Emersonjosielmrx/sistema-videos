import {Composition} from 'remotion';
import {Raiz} from './Video';
import briefing from '../../../trabalhos/inovareagenda_20261227_053901/public/briefing.json';

export const Main = () => {
  return (
    <Composition
      id="Main"
      component={Raiz}
      durationInFrames={Math.ceil(briefing.duracao_s * 30)}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
