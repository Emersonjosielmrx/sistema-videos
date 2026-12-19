import {registerRoot, Composition} from 'remotion';
import React from 'react';
import {Main} from './Video';
import {briefing} from './dados';

const Root: React.FC = () => {
  return React.createElement(Composition, {
    id: 'Main',
    component: Main,
    fps: 30,
    width: 1080,
    height: 1920,
    durationInFrames: Math.ceil(briefing.duracao_s * 30),
  });
};

registerRoot(Root);
