import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Composition,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';

import {Karaoke} from '../../lib/karaoke';
import {BRIEFING, CORES, KARAOKE_PALAVRAS} from './constants';
import {ProgressBar} from './ProgressBar';
import {Cena0Pergunta} from './Cena0Pergunta';
import {Cena1Dono} from './Cena1Dono';
import {Cena2Conversa} from './Cena2Conversa';
import {Cena3Resultado} from './Cena3Resultado';
import {Cena4Cartao} from './Cena4Cartao';

const {fontFamily} = loadFont('normal', {
  weights: ['700', '900'],
  subsets: ['latin'],
});

const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();

  // Curva de volume da trilha: ~0.10 durante narração, ~0.20 no cartão final, fade in e fade out
  const volumeTrilha = (f: number) => {
    // Fade in inicial (0 a 15 quadros)
    if (f < 15) {
      return interpolate(f, [0, 15], [0, 0.1], {extrapolateRight: 'clamp'});
    }
    // Cartão final (frame 780 em diante)
    if (f >= 780) {
      if (f > 865) {
        // Fade out final
        return interpolate(f, [865, 898], [0.2, 0], {extrapolateRight: 'clamp'});
      }
      return 0.2;
    }
    return 0.1;
  };

  return (
    <AbsoluteFill style={{backgroundColor: CORES.fundoCard, fontFamily}}>
      {/* Áudio Oficial do Vídeo (Narração completa sincronizada) */}
      <Audio src={staticFile('narracao.mp3')} />

      {/* Trilha Sonora com ducking inteligente */}
      <Audio src={staticFile('trilha.mp3')} volume={volumeTrilha} />

      {/* CENA 0: Pergunta (0.00s a 4.75s -> frames 0 a 142) */}
      <Sequence from={0} durationInFrames={142} name="Cena 0 - Pergunta">
        <Cena0Pergunta fontFamily={fontFamily} />
      </Sequence>

      {/* CENA 1: Dono (4.75s a 11.98s -> frames 142 a 359) */}
      <Sequence from={142} durationInFrames={217} name="Cena 1 - Dono">
        <Cena1Dono fontFamily={fontFamily} />
      </Sequence>

      {/* CENA 2: Conversa WhatsApp 3D (11.98s a 19.25s -> frames 359 a 577) */}
      <Sequence from={359} durationInFrames={218} name="Cena 2 - Conversa">
        <Cena2Conversa fontFamily={fontFamily} />
      </Sequence>

      {/* CENA 3: Resultado / Checklist (19.25s a 25.99s -> frames 577 a 779) */}
      <Sequence from={577} durationInFrames={202} name="Cena 3 - Resultado">
        <Cena3Resultado fontFamily={fontFamily} />
      </Sequence>

      {/* CENA 4: Cartão Final CTA (25.99s a 29.93s -> frames 779 a 898) */}
      <Sequence from={779} durationInFrames={119} name="Cena 4 - Cartão Final">
        <Cena4Cartao fontFamily={fontFamily} />
      </Sequence>

      {/* Barra de Progresso no topo da Safe Zone */}
      <ProgressBar />

      {/* Legenda Karaokê Oficial (Cenas 0 a 3 apenas; estritamente oculta no cartão final frame >= 779) */}
      {frame < 779 && (
        <Karaoke
          palavras={KARAOKE_PALAVRAS}
          fontFamily={fontFamily}
          destaque={CORES.marca}
          textoDestaque="#FFFFFF"
          tamanho={46}
          base={360}
          maxLetras={44}
        />
      )}
    </AbsoluteFill>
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
      durationInFrames={BRIEFING.totalFrames}
    />
  );
};
