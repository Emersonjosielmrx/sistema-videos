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
import {Karaoke, PalavraK} from '../../lib/karaoke';
import {Cena0} from './Cena0';
import {Cena1} from './Cena1';
import {Cena2} from './Cena2';
import {Cena3} from './Cena3';
import {Cena4} from './Cena4';

const {fontFamily} = loadFont();

// Palavras oficiais do briefing com marcação de quebra de cena
const rawPalavras = [
  {p: "Cliente", ini: 0.318, fim: 0.715, cena: 0},
  {p: "muda", ini: 0.727, fim: 1.051, cena: 0},
  {p: "o", ini: 1.063, fim: 1.099, cena: 0},
  {p: "horário", ini: 1.111, fim: 1.544, cena: 0},
  {p: "em", ini: 1.556, fim: 1.64, cena: 0},
  {p: "cima", ini: 1.652, fim: 1.953, cena: 0},
  {p: "da", ini: 1.965, fim: 2.109, cena: 0},
  {p: "hora", ini: 2.121, fim: 2.373, cena: 0},
  {p: "no", ini: 2.385, fim: 2.494, cena: 0},
  {p: "seu", ini: 2.506, fim: 2.71, cena: 0},
  {p: "estúdio?", ini: 2.722, fim: 3.263, cena: 0},
  {p: "No", ini: 4.388, fim: 4.588, cena: 1},
  {p: "meu", ini: 4.588, fim: 4.848, cena: 1},
  {p: "estúdio,", ini: 4.848, fim: 5.408, cena: 1},
  {p: "quando", ini: 5.488, fim: 5.688, cena: 1},
  {p: "o", ini: 5.688, fim: 5.848, cena: 1},
  {p: "cliente", ini: 5.848, fim: 6.248, cena: 1},
  {p: "precisava", ini: 6.248, fim: 6.728, cena: 1},
  {p: "mudar", ini: 6.728, fim: 7.088, cena: 1},
  {p: "o", ini: 7.088, fim: 7.388, cena: 1},
  {p: "horário,", ini: 7.388, fim: 7.788, cena: 1},
  {p: "eu", ini: 8.228, fim: 8.508, cena: 1},
  {p: "parava", ini: 8.508, fim: 8.888, cena: 1},
  {p: "o", ini: 8.888, fim: 9.048, cena: 1},
  {p: "atendimento", ini: 9.048, fim: 9.668, cena: 1},
  {p: "para", ini: 9.668, fim: 9.908, cena: 1},
  {p: "responder.", ini: 9.908, fim: 10.428, cena: 1},
  {p: "A", ini: 11.371, fim: 11.467, cena: 2},
  {p: "Agenda", ini: 11.479, fim: 11.864, cena: 2},
  {p: "IA", ini: 11.876, fim: 13.138, cena: 2},
  {p: "recebe", ini: 13.15, fim: 13.571, cena: 2},
  {p: "o", ini: 13.583, fim: 13.619, cena: 2},
  {p: "pedido", ini: 13.631, fim: 14.063, cena: 2},
  {p: "no", ini: 14.075, fim: 14.172, cena: 2},
  {p: "WhatsApp,", ini: 14.184, fim: 14.809, cena: 2},
  {p: "mostra", ini: 15.049, fim: 15.385, cena: 2},
  {p: "os", ini: 15.398, fim: 15.422, cena: 2},
  {p: "horários", ini: 15.434, fim: 15.914, cena: 2},
  {p: "livres", ini: 15.926, fim: 16.251, cena: 2},
  {p: "e", ini: 16.263, fim: 16.395, cena: 2},
  {p: "reagenda", ini: 16.443, fim: 16.948, cena: 2},
  {p: "sozinha,", ini: 16.96, fim: 17.489, cena: 2},
  {p: "sem", ini: 17.573, fim: 17.765, cena: 2},
  {p: "conflito.", ini: 17.777, fim: 18.366, cena: 2},
  {p: "Hoje", ini: 19.298, fim: 19.818, cena: 3},
  {p: "o", ini: 19.958, fim: 19.978, cena: 3},
  {p: "cliente", ini: 19.978, fim: 20.518, cena: 3},
  {p: "reagenda", ini: 20.518, fim: 21.038, cena: 3},
  {p: "sozinho", ini: 21.038, fim: 21.738, cena: 3},
  {p: "no", ini: 21.738, fim: 21.878, cena: 3},
  {p: "WhatsApp,", ini: 21.878, fim: 22.458, cena: 3},
  {p: "sem", ini: 22.458, fim: 23.118, cena: 3},
  {p: "conflito,", ini: 23.118, fim: 23.898, cena: 3},
  {p: "e", ini: 23.898, fim: 24.198, cena: 3},
  {p: "eu", ini: 24.198, fim: 24.378, cena: 3},
  {p: "sigo", ini: 24.378, fim: 24.698, cena: 3},
  {p: "focado", ini: 24.698, fim: 25.418, cena: 3},
  {p: "no", ini: 25.418, fim: 25.658, cena: 3},
  {p: "meu", ini: 25.658, fim: 25.838, cena: 3},
  {p: "estúdio.", ini: 25.838, fim: 26.258, cena: 3},
];

// Prepara as palavras do karaokê (garantindo quebras limpas entre cenas e removendo a cena final)
const karaokePalavras: PalavraK[] = rawPalavras.map((w, idx, arr) => {
  const isFirstOfScene = idx === 0 || arr[idx - 1].cena !== w.cena;
  const isLastOfScene = idx === arr.length - 1 || arr[idx + 1].cena !== w.cena;
  return {
    p: w.p,
    ini: w.ini,
    fim: w.fim,
    quebraAntes: isFirstOfScene,
    quebraApos: isLastOfScene,
  };
});

// Componente de Transição Suave
const TransitionWrapper: React.FC<{
  children: React.ReactNode;
  fadeInFrames?: number;
  fadeOutFrames?: number;
  totalDuration: number;
}> = ({children, fadeInFrames = 10, fadeOutFrames = 10, totalDuration}) => {
  const frame = useCurrentFrame();
  const fadeIn =
    fadeInFrames > 0
      ? interpolate(frame, [0, fadeInFrames], [0, 1], {
          extrapolateRight: 'clamp',
        })
      : 1;
  const fadeOut =
    fadeOutFrames > 0
      ? interpolate(frame, [totalDuration - fadeOutFrames, totalDuration], [1, 0], {
          extrapolateLeft: 'clamp',
        })
      : 1;
  const opacity = Math.min(fadeIn, fadeOut);
  return <div style={{width: '100%', height: '100%', opacity}}>{children}</div>;
};

// Barra de Progresso Superior (Reels safe zone y >= 150)
const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, 920], [0, 1], {
    extrapolateRight: 'clamp',
  });
  return (
    <div
      style={{
        position: 'absolute',
        top: 152,
        left: 60,
        right: 60,
        height: 5,
        borderRadius: 3,
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        zIndex: 100,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: `${progress * 100}%`,
          height: '100%',
          backgroundColor: '#F59E0B',
          borderRadius: 3,
          boxShadow: '0 0 12px #F59E0B',
        }}
      />
    </div>
  );
};

export const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();

  // Volume da trilha sonora: ~0.10 com voz, com fades de entrada e saída
  const trilhaVolume = (f: number) => {
    const fadeIn = interpolate(f, [0, 15], [0, 0.10], {
      extrapolateRight: 'clamp',
    });
    const fadeOut = interpolate(f, [905, 920], [0.10, 0], {
      extrapolateLeft: 'clamp',
    });
    return Math.min(fadeIn, fadeOut);
  };

  return (
    <div
      style={{
        width: 1080,
        height: 1920,
        backgroundColor: '#0B0D13',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Áudio: Narração completa montada no tempo certo */}
      <Audio src={staticFile('narracao.mp3')} />

      {/* Áudio: Trilha sonora de fundo */}
      <Audio src={staticFile('trilha.mp3')} volume={trilhaVolume} />

      {/* Cena 0: Pergunta & Gancho (0.00s a 4.74s | frames 0 a 142) */}
      <Sequence from={0} durationInFrames={142}>
        <TransitionWrapper fadeInFrames={0} fadeOutFrames={10} totalDuration={142}>
          <Cena0 fontFamily={fontFamily} />
        </TransitionWrapper>
      </Sequence>

      {/* Cena 1: Dono & O Problema (4.39s a 11.23s | frames 132 a 337, dur: 205) */}
      <Sequence from={132} durationInFrames={205}>
        <TransitionWrapper fadeInFrames={10} fadeOutFrames={10} totalDuration={205}>
          <Cena1 fontFamily={fontFamily} />
        </TransitionWrapper>
      </Sequence>

      {/* Cena 2: Conversa WhatsApp 3D (10.88s a 19.65s | frames 326 a 590, dur: 264) */}
      <Sequence from={326} durationInFrames={264}>
        <TransitionWrapper fadeInFrames={10} fadeOutFrames={10} totalDuration={264}>
          <Cena2 fontFamily={fontFamily} />
        </TransitionWrapper>
      </Sequence>

      {/* Cena 3: Dono & O Resultado (19.30s a 27.06s | frames 579 a 812, dur: 233) */}
      <Sequence from={579} durationInFrames={233}>
        <TransitionWrapper fadeInFrames={10} fadeOutFrames={10} totalDuration={233}>
          <Cena3 fontFamily={fontFamily} />
        </TransitionWrapper>
      </Sequence>

      {/* Cena 4: Cartão Final & CTA (26.71s a 30.65s | frames 801 a 920, dur: 119) */}
      <Sequence from={801} durationInFrames={119}>
        <TransitionWrapper fadeInFrames={0} fadeOutFrames={0} totalDuration={119}>
          <Cena4 fontFamily={fontFamily} />
        </TransitionWrapper>
      </Sequence>

      {/* Barra de Progresso Fina no Topo */}
      <ProgressBar />

      {/* Legenda Karaokê Oficial (não renderizada no cartão final a partir do frame 801) */}
      {frame < 801 && (
        <Karaoke
          palavras={karaokePalavras}
          fontFamily={fontFamily}
          destaque="#F59E0B"
          textoDestaque="#121216"
          tamanho={44}
          base={360}
          maxLetras={28}
        />
      )}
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
      durationInFrames={920}
    />
  );
};
