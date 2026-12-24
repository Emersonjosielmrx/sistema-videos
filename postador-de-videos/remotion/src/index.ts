import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {Raiz} from './videos/inovarecrm_20261224_145918/Video';
import briefing from './videos/inovarecrm_20261224_145918/briefing.json';

export const Root = () => {
  return (
    React.createElement(Composition, {
      id: "Raiz",
      component: Raiz,
      fps: 30,
      width: 1080,
      height: 1920,
      durationInFrames: Math.ceil(briefing.duracao_s * 30)
    })
  );
};

registerRoot(Root);
