import React from 'react';
import {Composition} from 'remotion';
import {Principal, Dados} from '../comum/Comum';
import dados from './dados.json';

const V: React.FC = () => <Principal dados={dados as Dados} />;
export const Raiz: React.FC = () => (
  <Composition id="Main" component={V} fps={30} width={1080} height={1920} durationInFrames={(dados as Dados).total} />
);
