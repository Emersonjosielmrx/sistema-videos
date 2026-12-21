import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {Raiz} from './videos/advance_novoestrela_20261221_144047/Video';

export const Root = () => {
  return React.createElement(Composition, {
    id: 'Main',
    component: Raiz,
    durationInFrames: 792,
    fps: 30,
    width: 1080,
    height: 1920,
  });
};

registerRoot(Root);
