import React from 'react';
import {
  Audio,
  Composition,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke} from './karaoke';
import {briefingData} from './briefingData';
import {Cena0} from './Cena0';
import {Cena1} from './Cena1';
import {Cena2} from './Cena2';
import {Cena3} from './Cena3';
import {Cena4} from './Cena4';

const {fontFamily} = loadFont();

const Main: React.FC = () => {
  const frame = useCurrentFrame();

  // Volume da trilha de fundo com ducking e fade-in/fade-out
  const trilhaVolume = interpolate(
    frame,
    [0, 25, 858, 900, 911, 917],
    [0, 0.08, 0.08, 0.14, 0.14, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Barra de progresso contínua no topo (y=152px)
  const progressPercent = Math.min(100, Math.max(0, (frame / 917) * 100));

  const karaokePalavras = briefingData.palavras;

  return (
    <div
      style={{
        position: 'relative',
        width: 1080,
        height: 1920,
        backgroundColor: '#0F172A',
        overflow: 'hidden',
        fontFamily,
      }}
    >
      {/* Áudio principal (Locução / Narração) */}
      <Audio src={staticFile('narracao.mp3')} />

      {/* Trilha musical com volume calibrado */}
      <Audio src={staticFile('trilha.mp3')} volume={trilhaVolume} />

      {/* CENAS COM OVERLAP SUAVE */}
      {/* Cena 0: Pergunta / Gancho (0.0s a 4.88s -> 146 frames) */}
      <Sequence from={0} durationInFrames={146}>
        <Cena0 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 1: O Problema (4.53s a 12.64s -> 243 frames, start 136) */}
      <Sequence from={136} durationInFrames={243}>
        <Cena1 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 2: Como Funciona (12.29s a 20.39s -> 243 frames, start 369) */}
      <Sequence from={369} durationInFrames={243}>
        <Cena2 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 3: O Resultado (20.04s a 26.96s -> 214 frames, start 601) */}
      <Sequence from={601} durationInFrames={214}>
        <Cena3 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 4: Cartão Final / CTA (26.61s a 30.56s -> 119 frames, start 798) */}
      <Sequence from={798} durationInFrames={119}>
        <Cena4 fontFamily={fontFamily} />
      </Sequence>

      {/* Barra de Progresso Fina no Topo Seguro (y=152px) */}
      <div
        style={{
          position: 'absolute',
          top: 152,
          left: 60,
          right: 60,
          height: 4,
          backgroundColor: 'rgba(255, 255, 255, 0.18)',
          borderRadius: 4,
          overflow: 'hidden',
          zIndex: 80,
          boxShadow: '0 1px 4px rgba(0, 0, 0, 0.5)',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progressPercent}%`,
            background:
              'linear-gradient(90deg, #8B5CF6 0%, #A78BFA 100%)',
            boxShadow: '0 0 10px rgba(139, 92, 246, 0.8)',
            borderRadius: 4,
          }}
        />
      </div>

      {/* Legenda Karaokê Pronta */}
      {frame < 798 && (
        <Karaoke
          palavras={karaokePalavras}
          fontFamily={fontFamily}
          destaque="#8B5CF6"
          textoDestaque="#FFFFFF"
          tamanho={44}
          base={360}
          maxLetras={28}
          pausaQuebra={0.6}
        />
      )}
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
      durationInFrames={917}
    />
  );
};
