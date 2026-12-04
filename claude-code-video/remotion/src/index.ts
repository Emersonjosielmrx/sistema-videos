import {registerRoot} from 'remotion';
import {Raiz} from './videos/msenergycap_20261204_182103/Video';
import React from 'react';

export const Root = () => {
  return React.createElement(Raiz, null);
};

registerRoot(Root);
