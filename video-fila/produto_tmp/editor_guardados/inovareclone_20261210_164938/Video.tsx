import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Composition,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke, PalavraK} from '../../lib/karaoke';
import briefing from '../../../trabalhos/inovareclone_20261210_164938/public/briefing.json';
import {Cena0} from './Cena0';
import {Cena1} from './Cena1';
import {Cena2} from './Cena2';
import {Cena3} from './Cena3';
import {Cena4} from './Cena4';

const {fontFamily} = loadFont();
const FPS = 30;
const DURACAO_FRAMES = Math.ceil(briefing.duracao_s * FPS);
const COR_MARCA = briefing.cores.marca;

// Filtra palavras fora do cartão final (cena 4) e força quebra entre cenas
const PALAVRAS_KARAOKE: PalavraK[] = briefing.palavras
  .filter((w) => w.cena !== 4)
  .map((w, idx, arr) => ({
    p: w.p,
    ini: w.ini,
    fim: w.fim,
    quebraAntes: idx > 0 && w.cena !== arr[idx - 1].cena,
    quebraApos: idx + 1 < arr.length && w.cena !== arr[idx + 1].cena,
    fimBloco: idx === arr.length - 1 ? 27.55 : undefined,
  }));

const Principal: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  // Barra de progresso no topo (y=152)
  const progresso = interpolate(frame, [0, DURACAO_FRAMES], [0, 100], {
    extrapolateRight: 'clamp',
  });

  // Volume dinâmico da trilha: ~0.10 com fala, ~0.22 sem fala, fade in/out
  const volumeTrilha = (f: number) => {
    const seg = f / fps;
    const fadeIn = interpolate(seg, [0, 0.5], [0, 1], {extrapolateRight: 'clamp'});
    const fadeOut = interpolate(seg, [briefing.duracao_s - 0.8, briefing.duracao_s], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const falando = briefing.palavras.some((w) => seg >= w.ini - 0.15 && seg <= w.fim + 0.15);
    const base = falando ? 0.1 : 0.22;
    return base * fadeIn * fadeOut;
  };

  // Frames de cada cena
  const c0Ini = 0;
  const c0Dur = Math.round(4.28 * FPS); // 128

  const c1Ini = Math.round(3.93 * FPS); // 118
  const c1Dur = Math.round((12.12 - 3.93) * FPS); // 246

  const c2Ini = Math.round(11.77 * FPS); // 353
  const c2Dur = Math.round((21.9 - 11.77) * FPS); // 304

  const c3Ini = Math.round(21.55 * FPS); // 647
  const c3Dur = Math.round((28.0 - 21.55) * FPS); // 194

  const c4Ini = Math.round(27.65 * FPS); // 830
  const c4Dur = DURACAO_FRAMES - c4Ini; // 118

  return (
    <AbsoluteFill style={{backgroundColor: briefing.cores.fundo_escuro, fontFamily}}>
      <Audio src={staticFile('narracao.mp3')} volume={1} />
      <Audio src={staticFile('trilha.mp3')} volume={volumeTrilha} />

      <Sequence from={c0Ini} durationInFrames={c0Dur}>
        <Cena0 fontFamily={fontFamily} duracaoFrames={c0Dur} />
      </Sequence>

      <Sequence from={c1Ini} durationInFrames={c1Dur}>
        <Cena1 fontFamily={fontFamily} duracaoFrames={c1Dur} />
      </Sequence>

      <Sequence from={c2Ini} durationInFrames={c2Dur}>
        <Cena2 fontFamily={fontFamily} duracaoFrames={c2Dur} />
      </Sequence>

      <Sequence from={c3Ini} durationInFrames={c3Dur}>
        <Cena3 fontFamily={fontFamily} duracaoFrames={c3Dur} />
      </Sequence>

      <Sequence from={c4Ini} durationInFrames={c4Dur}>
        <Cena4 fontFamily={fontFamily} duracaoFrames={c4Dur} />
      </Sequence>

      {/* Barra de progresso fina no topo (y=152) */}
      <div
        style={{
          position: 'absolute',
          top: 152,
          left: 60,
          right: 60,
          height: 6,
          borderRadius: 999,
          backgroundColor: 'rgba(255,255,255,0.2)',
          zIndex: 95,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${progresso}%`,
            height: '100%',
            backgroundColor: COR_MARCA,
            borderRadius: 999,
          }}
        />
      </div>

      {/* Legenda Karaokê (oculta no cartão final) */}
      {t < 27.6 && (
        <Karaoke
          palavras={PALAVRAS_KARAOKE}
          fontFamily={fontFamily}
          destaque={COR_MARCA}
          textoDestaque="#FFFFFF"
          tamanho={46}
          base={360}
          maxLetras={28}
        />
      )}
    </AbsoluteFill>
  );
};

export const Raiz: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={Principal}
      fps={FPS}
      width={1080}
      height={1920}
      durationInFrames={DURACAO_FRAMES}
    />
  );
};
