import React from 'react';
import {
  Audio,
  Composition,
  interpolate,
  Sequence,
  staticFile,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke} from '../../lib/karaoke';
import {PALAVRAS_KARAOKE} from './dados';
import {ProgressBar} from './ProgressBar';
import {Cena0} from './Cena0';
import {Cena1} from './Cena1';
import {Cena2} from './Cena2';
import {Cena3} from './Cena3';
import {Cena4} from './Cena4';

const {fontFamily} = loadFont();

// Duração exata do briefing: 29.19 s -> 876 frames a 30 fps
export const TOTAL_FRAMES = 876;

const MainVideo: React.FC = () => {
  return (
    <div
      style={{
        position: 'relative',
        width: 1080,
        height: 1920,
        backgroundColor: '#0B0D13',
        overflow: 'hidden',
        fontFamily,
      }}
    >
      {/* 1. Áudios Globais */}
      {/* Narração Completa Oficial */}
      <Audio src={staticFile('narracao.mp3')} />

      {/* Trilha Sonora com curva de volume (0.10 durante narração, fade in/out) */}
      <Audio
        src={staticFile('trilha.mp3')}
        volume={(f) => {
          if (f < 15) {
            return interpolate(f, [0, 15], [0, 0.1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
          }
          if (f > 846) {
            return interpolate(f, [846, 876], [0.1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
          }
          return 0.1;
        }}
      />

      {/* 2. Barra de Progresso Fina no Topo (y >= 150) */}
      <ProgressBar color="#F59E0B" />

      {/* 3. Cenas com Transição Escalonada (respeitando briefing.json) */}
      {/* Cena 0: Pergunta & Gancho (0.0s a 3.87s / f: 0 a 116) */}
      <Sequence from={0} durationInFrames={116}>
        <Cena0 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 1: Dono Falando (3.52s a 11.63s / f: 106 a 349) */}
      <Sequence from={106} durationInFrames={243}>
        <Cena1 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 2: Conversa WhatsApp 3D (11.28s a 19.29s / f: 338 a 579) */}
      <Sequence from={338} durationInFrames={241}>
        <Cena2 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 3: Resultado & Cards (18.94s a 25.59s / f: 568 a 768) */}
      <Sequence from={568} durationInFrames={200}>
        <Cena3 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 4: Cartão Final & CTA (25.24s a 29.19s / f: 757 a 876) */}
      <Sequence from={757} durationInFrames={119}>
        <Cena4 fontFamily={fontFamily} />
      </Sequence>

      {/* 4. Legenda Karaokê Oficial (base y=1560, zonas seguras respeitadas) */}
      <Karaoke
        palavras={PALAVRAS_KARAOKE}
        fontFamily={fontFamily}
        destaque="#F59E0B"
        textoDestaque="#121216"
        tamanho={46}
        base={360}
        maxLetras={50}
      />
    </div>
  );
};

export const Raiz: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={MainVideo}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={TOTAL_FRAMES}
    />
  );
};
