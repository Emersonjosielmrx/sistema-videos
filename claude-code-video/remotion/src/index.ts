import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {Main} from './videos/globosolarenergiag_20261220_062047/Video';

export const Root = () => {
  return React.createElement(Composition, {
    id: 'Main',
    component: Main,
    durationInFrames: 787,
    fps: 30,
    width: 1080,
    height: 1920,
  });
};

registerRoot(Root);
