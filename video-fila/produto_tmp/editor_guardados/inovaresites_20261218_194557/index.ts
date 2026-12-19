import React from 'react';
import {Composition} from 'remotion';
import {Main} from './Video';

export const RemotionRoot: React.FC = () => {
  return React.createElement(Composition, {
    id: "Main",
    component: Main,
    durationInFrames: 903,
    fps: 30,
    width: 1080,
    height: 1920,
  });
};

