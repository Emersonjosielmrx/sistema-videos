import {registerRoot} from 'remotion';
import {Main} from './videos/globosolarenergiag_20261204_122104/Video';
import React from 'react';

export const Root = () => {
  return React.createElement(Main, null);
};

registerRoot(Root);
