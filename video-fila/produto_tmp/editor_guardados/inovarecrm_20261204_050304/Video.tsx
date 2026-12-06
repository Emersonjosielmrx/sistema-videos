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
import {Karaoke} from '../../lib/karaoke';
import briefing from '../../../../remotion/trabalhos/inovarecrm_20261204_050304/public/briefing.json';

import {Cena0Pergunta} from './Cena0Pergunta';
import {Cena1DonoProblema} from './Cena1DonoProblema';
import {Cena2DonoComoFunciona} from './Cena2DonoComoFunciona';
import {Cena3DonoResultado} from './Cena3DonoResultado';
import {Cena4Cartao} from './Cena4Cartao';

const {fontFamily} = loadFont();

// Duracao total em segundos e frames
const duracao_s = briefing.duracao_s; // 30.31
const totalFrames = Math.ceil(duracao_s * 30); // 910 frames

// Barra de progresso discreta no topo (y = 150)
const BarraProgresso: React.FC<{cor: string}> = ({cor}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const progress = (frame / durationInFrames) * 100;

  return (
    <div
      style={{
        position: 'absolute',
        top: 150,
        left: 60,
        right: 60,
        height: 6,
        background: 'rgba(255, 255, 255, 0.2)',
        borderRadius: 3,
        overflow: 'hidden',
        zIndex: 100,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          width: `${progress}%`,
          height: '100%',
          background: `linear-gradient(90deg, ${cor} 0%, #38BDF8 100%)`,
          boxShadow: `0 0 10px ${cor}`,
        }}
      />
    </div>
  );
};

export const VideoConteudo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Volume da trilha sonora com ducking durante narração
  // Narração ocorre de ~0.3s a 4.2s, 6.0s a 11.0s, 12.1s a 18.7s, 19.6s a 25.9s, 26.8s a 28.4s
  const currentTime = frame / fps;
  const isSpeaking =
    (currentTime >= 0.2 && currentTime <= 4.4) ||
    (currentTime >= 5.8 && currentTime <= 11.2) ||
    (currentTime >= 11.9 && currentTime <= 18.9) ||
    (currentTime >= 19.4 && currentTime <= 26.1) ||
    (currentTime >= 26.6 && currentTime <= 28.6);

  const trilhaVolume = isSpeaking ? 0.1 : 0.22;

  // Fade out no final do video
  const fadeOut = interpolate(
    frame,
    [totalFrames - 15, totalFrames],
    [1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  return (
    <AbsoluteFill style={{backgroundColor: '#0F172A', opacity: fadeOut}}>
      {/* 1. Áudio da narração completa */}
      <Audio src={staticFile('narracao.mp3')} />

      {/* 2. Trilha sonora de fundo */}
      <Audio
        src={staticFile('trilha.mp3')}
        volume={trilhaVolume}
        loop
      />

      {/* 3. Cenas com Sequence no tempo correto */}
      {/* Cena 0: Pergunta (0s a 5.63s -> 0 a 169 frames) */}
      <Sequence from={0} durationInFrames={169}>
        <Cena0Pergunta
          foto={briefing.cenas[0].foto!}
          fala={briefing.cenas[0].fala}
          corMarca={briefing.cores.marca}
        />
      </Sequence>

      {/* Cena 1: Dono Problema (5.28s a 11.84s -> frame 158 a 355, dur: 197 frames) */}
      <Sequence from={Math.floor(5.28 * 30)} durationInFrames={197}>
        <Cena1DonoProblema
          videoSrc={briefing.cenas[1].video!}
          corMarca={briefing.cores.marca}
        />
      </Sequence>

      {/* Cena 2: Dono Como Funciona (11.49s a 19.67s -> frame 344 a 590, dur: 246 frames) */}
      <Sequence from={Math.floor(11.49 * 30)} durationInFrames={246}>
        <Cena2DonoComoFunciona
          videoSrc={briefing.cenas[2].video!}
          corMarca={briefing.cores.marca}
        />
      </Sequence>

      {/* Cena 3: Dono Resultado (19.32s a 26.72s -> frame 579 a 802, dur: 223 frames) */}
      <Sequence from={Math.floor(19.32 * 30)} durationInFrames={223}>
        <Cena3DonoResultado
          videoSrc={briefing.cenas[3].video!}
          corMarca={briefing.cores.marca}
        />
      </Sequence>

      {/* Cena 4: Cartão Final (26.37s a 30.31s -> frame 791 a 910, dur: 119 frames) */}
      <Sequence from={Math.floor(26.37 * 30)} durationInFrames={119}>
        <Cena4Cartao
          foto={briefing.cenas[4].foto!}
          marca={briefing.marca}
          produto={briefing.produto}
          convite={briefing.convite}
          arroba={briefing.arroba}
          corMarca={briefing.cores.marca}
          corDestaque={briefing.cores.destaque}
        />
      </Sequence>

      {/* Legenda Karaokê Oficial (Apenas Cenas 0 a 3, desativada no Cartão Final) */}
      {currentTime < 26.2 && (
        <Karaoke
          palavras={briefing.palavras}
          fontFamily={fontFamily}
          destaque={briefing.cores.destaque}
          tamanho={44}
          base={360}
        />
      )}

      {/* Barra de progresso do vídeo */}
      <BarraProgresso cor={briefing.cores.marca} />
    </AbsoluteFill>
  );
};

export const Raiz: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={VideoConteudo}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={totalFrames}
    />
  );
};
