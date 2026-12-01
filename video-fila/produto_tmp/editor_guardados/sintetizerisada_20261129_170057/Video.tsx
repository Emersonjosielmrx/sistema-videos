import {loadFont} from '@remotion/google-fonts/Montserrat';
import React from 'react';
import {
  Audio,
  Composition,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import {Karaoke} from '../../lib/karaoke';
import {Cena0} from './Cena0';
import {Cena1} from './Cena1';
import {Cena2} from './Cena2';
import {Cena3} from './Cena3';
import {Cena4} from './Cena4';
import {briefingData, karaokePalavras} from './dados';

const {fontFamily} = loadFont();

// Barra de Progresso Fina no Topo (y=150)
const ProgressBar: React.FC<{totalFrames: number}> = ({totalFrames}) => {
  const frame = useCurrentFrame();
  const progress = Math.min(1, Math.max(0, frame / totalFrames));

  return (
    <div
      style={{
        position: 'absolute',
        top: 150,
        left: 60,
        right: 60,
        height: 6,
        borderRadius: 3,
        background: 'rgba(255, 255, 255, 0.16)',
        zIndex: 100,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: `${progress * 100}%`,
          height: '100%',
          background: 'linear-gradient(90deg, #FFA94D, #FFC078)',
          boxShadow: '0 0 12px rgba(255, 169, 77, 0.8)',
          borderRadius: 3,
        }}
      />
    </div>
  );
};

const Main: React.FC = () => {
  const frame = useCurrentFrame();
  const totalFrames = Math.ceil(briefingData.duracao_s * 30);

  return (
    <div
      style={{
        position: 'relative',
        width: 1080,
        height: 1920,
        backgroundColor: '#0F172A',
        overflow: 'hidden',
      }}
    >
      {/* 1. Áudios */}
      {/* Narração Completa (narradora + dono) */}
      <Audio src={staticFile('narracao.mp3')} />

      {/* Trilha Sonora com volume dinâmico (fade in/out, ~0.10 com fala, ~0.20 sem fala) */}
      <Audio
        src={staticFile('trilha.mp3')}
        volume={(f) => {
          const t = f / 30;
          // Períodos de fala ativa
          const isSpeech =
            (t >= 0.3 && t <= 3.5) ||
            (t >= 5.3 && t <= 11.3) ||
            (t >= 12.0 && t <= 19.1) ||
            (t >= 20.5 && t <= 28.0) ||
            (t >= 28.2 && t <= 30.0);
          const targetVol = isSpeech ? 0.10 : 0.20;

          // Fade in (0..20 frames) e fade out final (920..952 frames)
          const fadeIn = interpolate(f, [0, 20], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const fadeOut = interpolate(f, [totalFrames - 30, totalFrames], [1, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          return targetVol * fadeIn * fadeOut;
        }}
      />

      {/* 2. Barra de Progresso Fina no Topo */}
      <ProgressBar totalFrames={totalFrames} />

      {/* 3. Sequências das Cenas (Tempo Fixo com overlaps de transição de ~0.35s) */}
      {/* Cena 0: Pergunta (0.00s a 4.86s, 146 frames) */}
      <Sequence from={0} durationInFrames={146}>
        <Cena0 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 1: Dono - O problema (4.51s a 11.98s, 224 frames) */}
      <Sequence from={135} durationInFrames={224}>
        <Cena1 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 2: Conversa - Como funciona (11.63s a 20.25s, 259 frames) */}
      <Sequence from={349} durationInFrames={259}>
        <Cena2 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 3: Dono - O resultado (19.90s a 28.09s, 246 frames) */}
      <Sequence from={597} durationInFrames={246}>
        <Cena3 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 4: Cartão Final (27.74s a 31.73s, 120 frames) */}
      <Sequence from={832} durationInFrames={120}>
        <Cena4 fontFamily={fontFamily} />
      </Sequence>

      {/* 4. Legenda Karaokê Oficial (sem legenda na cena 0 e no cartão final — base em y=1520) */}
      <Sequence from={0} durationInFrames={836}>
        <Karaoke
          palavras={karaokePalavras}
          fontFamily={fontFamily}
          destaque={briefingData.cores.destaque}
          textoDestaque={briefingData.cores.texto_sobre_marca}
          tamanho={44}
          base={400}
          maxLetras={46}
        />
      </Sequence>
    </div>
  );
};

export const Raiz: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={Main}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={Math.ceil(briefingData.duracao_s * 30)}
    />
  );
};
