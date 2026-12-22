import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {Raiz} from './videos/futebolcom_ia2_20261221_234047/Video';

export const Root = () => {
  return React.createElement(Composition, {
    id: 'Main',
    component: Raiz,
    durationInFrames: Math.ceil(35.06 * 30),
    fps: 30,
    width: 1080,
    height: 1920,
  });
};

registerRoot(Root);
