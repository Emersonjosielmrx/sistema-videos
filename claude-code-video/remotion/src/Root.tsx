import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {Raiz} from './videos/msenergycap_20261221_120046/Video';

export const Root = () => {
  return React.createElement(Composition, {
    id: 'Main',
    component: Raiz,
    durationInFrames: Math.ceil(25.5 * 30),
    fps: 30,
    width: 1080,
    height: 1920,
  });
};

registerRoot(Root);
