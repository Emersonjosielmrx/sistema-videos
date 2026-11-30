import React from 'react';
import {
  Audio,
  Composition,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke} from '../../lib/karaoke';
import {ProgressBar} from './ProgressBar';
import {Cena0} from './Cena0';
import {Cena1} from './Cena1';
import {Cena2} from './Cena2';
import {Cena3} from './Cena3';
import {Cena4} from './Cena4';
import {PALAVRAS_KARAOKE} from './palavras';

const {fontFamily} = loadFont();

const VideoPrincipal: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  return (
    <div
      style={{
        position: 'relative',
        width: 1080,
        height: 1920,
        backgroundColor: '#000000',
        overflow: 'hidden',
      }}
    >
      {/* Áudio Completo: Narração inteira */}
      <Audio src={staticFile('narracao.mp3')} />

      {/* Trilha Sonora com Ducking e Fade in/out */}
      <Audio
        src={staticFile('trilha.mp3')}
        volume={(f) => {
          const isCartao = f >= 755;
          const baseVol = isCartao ? 0.22 : 0.1;
          const fadeIn = interpolate(f, [0, 15], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const fadeOut = interpolate(
            f,
            [durationInFrames - 25, durationInFrames],
            [1, 0],
            {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
          );
          return baseVol * fadeIn * fadeOut;
        }}
      />

      {/* Barra de Progresso no topo (y=150) */}
      <ProgressBar cor="#E11D48" brilho="#FACC15" />

      {/* Cena 0: Pergunta / Gancho (0.0s a 4.8s = 144 frames) */}
      <Sequence from={0} durationInFrames={144}>
        <Cena0 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 1: O Problema / Dono 1 (4.8s a 11.07s = 188 frames) */}
      <Sequence from={144} durationInFrames={188}>
        <Cena1 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 2: Como Funciona / Dono 2 (11.07s a 18.43s = 221 frames) */}
      <Sequence from={332} durationInFrames={221}>
        <Cena2 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 3: O Resultado / Dono 3 (18.43s a 25.16s = 202 frames) */}
      <Sequence from={553} durationInFrames={202}>
        <Cena3 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 4: Cartão Final / CTA Vivo (25.16s a 29.0s = 115 frames) */}
      <Sequence from={755} durationInFrames={115}>
        <Cena4 fontFamily={fontFamily} />
      </Sequence>

      {/* Legenda Karaokê com destaque em pílula #E11D48 (elevada para base=440 para garantir margem de segurança y <= 1480, estritamente acima de 1580) */}
      {frame < 755 && (
        <Karaoke
          palavras={PALAVRAS_KARAOKE}
          fontFamily={fontFamily}
          destaque="#E11D48"
          textoDestaque="#FFFFFF"
          tamanho={46}
          base={440}
        />
      )}
    </div>
  );
};

export const Raiz: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={VideoPrincipal}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={870}
    />
  );
};
