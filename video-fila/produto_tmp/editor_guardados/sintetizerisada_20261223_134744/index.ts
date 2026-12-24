import {registerRoot, Composition} from 'remotion';
import {Main} from './Video';
import briefing from '../../../trabalhos/sintetizerisada_20261223_134744/public/briefing.json';

const Root: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={Main}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={Math.ceil(briefing.duracao_s * 30)}
    />
  );
};

registerRoot(Root);
