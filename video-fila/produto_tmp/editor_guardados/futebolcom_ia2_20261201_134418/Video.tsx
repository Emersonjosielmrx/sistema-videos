import React from 'react';
import {Composition, Sequence, useCurrentFrame, interpolate, staticFile, Audio} from 'remotion';
import {Karaoke} from '../../lib/karaoke';
import {BRIEFING, FONT} from './constants';
import {Cena0} from './Cena0';
import {Cena1} from './Cena1';
import {Cena2} from './Cena2';
import {Cena3} from './Cena3';
import {Cena4} from './Cena4';

// Barra de progresso no topo (y >= 150)
const BarraProgresso: React.FC<{duracaoFrames: number}> = ({duracaoFrames}) => {
  const frame = useCurrentFrame();
  const progresso = Math.min(1, Math.max(0, frame / duracaoFrames));
  return (
    <div
      style={{
        position: 'absolute',
        top: 150,
        left: 60,
        right: 60,
        height: 6,
        background: 'rgba(255, 255, 255, 0.15)',
        borderRadius: 3,
        overflow: 'hidden',
        zIndex: 100,
      }}
    >
      <div
        style={{
          width: `${progresso * 100}%`,
          height: '100%',
          background: `linear-gradient(90deg, ${BRIEFING.cores.marca}, ${BRIEFING.cores.apoio})`,
          borderRadius: 3,
          boxShadow: `0 0 10px ${BRIEFING.cores.marca}`,
        }}
      />
    </div>
  );
};

// ==========================================
// COMPOSIÇÃO RAIZ (Main)
// ==========================================
export const Raiz: React.FC = () => {
  const duracaoFrames = Math.ceil(BRIEFING.duracao_s * 30); // 874 frames

  return (
    <Composition
      id="Main"
      component={() => {
        return (
          <div
            style={{
              position: 'relative',
              width: 1080,
              height: 1920,
              backgroundColor: BRIEFING.cores.fundo_escuro,
            }}
          >
            {/* Áudio: Narração completa oficial */}
            <Audio src={staticFile('narracao.mp3')} />

            {/* Áudio: Trilha com volume controlado (0.10 com voz, 0.22 no cartão final) */}
            <Audio
              src={staticFile('trilha.mp3')}
              volume={(f) => {
                const fadeIn = interpolate(f, [0, 15], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
                const fadeOut = interpolate(
                  f,
                  [duracaoFrames - 15, duracaoFrames],
                  [1, 0],
                  {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  }
                );
                const volBase = interpolate(f, [740, 770], [0.10, 0.22], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
                return volBase * fadeIn * fadeOut;
              }}
            />

            {/* Barra de Progresso no topo */}
            <BarraProgresso duracaoFrames={duracaoFrames} />

            {/* Cenas sequenciais */}
            {/* Cena 0: 0.00s a 4.38s (0 a 131 frames) */}
            <Sequence from={0} durationInFrames={131}>
              <Cena0 />
            </Sequence>

            {/* Cena 1: 4.03s a 10.35s (121 a 310 frames, dur: 189) */}
            <Sequence from={121} durationInFrames={189}>
              <Cena1 />
            </Sequence>

            {/* Cena 2: 10.00s a 18.67s (300 a 560 frames, dur: 260) */}
            <Sequence from={300} durationInFrames={260}>
              <Cena2 />
            </Sequence>

            {/* Cena 3: 18.32s a 25.63s (550 a 769 frames, dur: 219) */}
            <Sequence from={550} durationInFrames={219}>
              <Cena3 />
            </Sequence>

            {/* Cena 4: 25.28s a 29.13s (758 a 874 frames, dur: 116) */}
            <Sequence from={758} durationInFrames={116}>
              <Cena4 />
            </Sequence>

            {/* Legenda Karaokê Oficial Sincronizada (cobre cenas 0 a 4 com término exato) */}
            <Karaoke
              palavras={BRIEFING.palavras}
              fontFamily={FONT}
              destaque={BRIEFING.cores.destaque}
              textoDestaque="#FFFFFF"
              tamanho={44}
              base={360}
              maxLetras={40}
            />
          </div>
        );
      }}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={duracaoFrames}
    />
  );
};
