import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {Main} from './videos/followupia_ia_20261220_192058/Video';

export const Root = () => {
  return React.createElement(Composition, {
    id: 'Main',
    component: Main,
    durationInFrames: Math.ceil(41.71 * 30),
    fps: 30,
    width: 1080,
    height: 1920,
  });
};

registerRoot(Root);
