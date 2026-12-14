import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Composition,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke, PalavraK} from '../../lib/karaoke';
import {Cena0Pergunta} from './Cena0Pergunta';
import {Cena1Dono} from './Cena1Dono';
import {Cena2Conversa} from './Cena2Conversa';
import {Cena3Dono} from './Cena3Dono';
import {Cena4Cartao} from './Cena4Cartao';
import briefing from './briefing.json';

const {fontFamily} = loadFont();

// Mapeamento dos cortes de transição para manter a legenda estável até o corte de cada cena
const sceneEndMap: Record<number, number> = {
  0: 4.30,
  1: 12.10,
  2: 21.90,
  3: 29.35,
  4: 31.80,
};

// Palavras filtradas e preparadas para o Karaoke
// Respeita interrogação na Cena 0 e inclui a fala final da Cena 4 sincronizada
const palavrasKaraoke: PalavraK[] = briefing.palavras.map((w, idx, arr) => {
  const prox = arr[idx + 1];
  const isFimCena = prox && prox.cena !== w.cena;
  const isQuebraIA = w.cena === 2 && w.p === 'IA';
  const isQuebraDetalhe = w.cena === 3 && w.p === 'detalhe';
  let textoPalavra = w.p;
  if (w.cena === 0 && w.p.toLowerCase() === 'conversa') {
    textoPalavra = 'conversa?';
  } else if (w.cena === 2 && w.p === 'IA') {
    textoPalavra = 'IA,';
  } else if (w.cena === 4 && w.p.toLowerCase() === 'direct') {
    textoPalavra = 'direct.';
  }
  return {
    p: textoPalavra,
    ini: w.ini,
    fim: w.fim,
    quebraAntes: isQuebraDetalhe,
    quebraApos: Boolean(isFimCena || isQuebraIA),
    fimBloco: isFimCena ? sceneEndMap[w.cena] : (w.cena === 4 ? 31.80 : undefined),
  };
});

const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  // Curva de volume da trilha musical (fade in, ~0.10 com voz, ~0.20 sem voz, fade out)
  const volumeTrilha = interpolate(
    frame,
    [0, 15, 940, 965, 990, durationInFrames - 1],
    [0, 0.1, 0.1, 0.18, 0.08, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  // Barra de progresso contínua no topo (y=150)
  const progressWidth = interpolate(
    frame,
    [0, durationInFrames - 1],
    [0, 960],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  return (
    <AbsoluteFill style={{backgroundColor: '#0F172A'}}>
      {/* Áudio Oficial: Narração + Trilha */}
      <Audio src={staticFile('narracao.mp3')} />
      <Audio src={staticFile('trilha.mp3')} volume={volumeTrilha} />

      {/* Cenas em Sequência com sobreposição suave de transição */}
      {/* Cena 0: 0.0s a 4.69s (frames 0 a 141) */}
      <Sequence from={0} durationInFrames={141}>
        <Cena0Pergunta fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 1: 4.34s a 12.52s (frames 130 a 375, duração 246 frames) */}
      <Sequence from={130} durationInFrames={246}>
        <Cena1Dono fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 2: 12.17s a 22.36s (frames 365 a 671, duração 306 frames) */}
      <Sequence from={365} durationInFrames={306}>
        <Cena2Conversa fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 3: 22.01s a 29.78s (frames 660 a 893, duração 234 frames) */}
      <Sequence from={660} durationInFrames={234}>
        <Cena3Dono fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 4: 29.43s a 33.37s (frames 883 a 1002, duração 119 frames) */}
      <Sequence from={883} durationInFrames={119}>
        <Cena4Cartao fontFamily={fontFamily} />
      </Sequence>

      {/* Barra de Progresso Fina no Topo (y=150) */}
      <div
        style={{
          position: 'absolute',
          top: 150,
          left: 60,
          width: 960,
          height: 4,
          borderRadius: 2,
          background: 'rgba(255, 255, 255, 0.15)',
          overflow: 'hidden',
          zIndex: 80,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            width: progressWidth,
            height: '100%',
            background: 'linear-gradient(90deg, #0284C7, #38BDF8)',
            boxShadow: '0 0 8px #38BDF8',
          }}
        />
      </div>

      {/* Karaokê Dinâmico Oficial (Oculto na Cena 0 para evitar duplicidade com o título; ativo na fala final) */}
      {frame >= 130 && (
        <Karaoke
          palavras={palavrasKaraoke}
          fontFamily={fontFamily}
          destaque="#0284C7"
          textoDestaque="#FFFFFF"
          base={410}
          tamanho={46}
        />
      )}
    </AbsoluteFill>
  );
};

export const Raiz: React.FC = () => {
  const duracao_s = briefing.duracao_s; // 33.37
  const durationInFrames = Math.ceil(duracao_s * 30); // 1002 frames

  return (
    <Composition
      id="Main"
      component={MainVideo}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={durationInFrames}
    />
  );
};
