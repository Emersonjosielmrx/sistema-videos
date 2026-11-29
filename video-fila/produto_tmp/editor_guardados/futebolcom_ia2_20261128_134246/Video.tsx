import React, {useMemo} from 'react';
import {
  Audio,
  Composition,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import {Karaoke, PalavraK} from '../../lib/karaoke';
import {Cena0} from './Cena0';
import {Cena1} from './Cena1';
import {Cena2} from './Cena2';
import {Cena3} from './Cena3';
import {Cena4} from './Cena4';
import {BRIEFING, CORES, fontFamily} from './shared';

const PALAVRAS_RAW: Array<PalavraK & {cena: number}> = [
  {p: 'Cansado', ini: 0.316, fim: 0.768, cena: 0},
  {p: 'de', ini: 0.779, fim: 0.883, cena: 0},
  {p: 'fila', ini: 0.895, fim: 1.231, cena: 0},
  {p: 'e', ini: 1.242, fim: 1.288, cena: 0},
  {p: 'de', ini: 1.3, fim: 1.393, cena: 0},
  {p: 'pedido', ini: 1.404, fim: 1.786, cena: 0},
  {p: 'bagunçado', ini: 1.798, fim: 2.4, cena: 0},
  {p: 'na', ini: 2.411, fim: 2.527, cena: 0},
  {p: 'hora', ini: 2.538, fim: 2.77, cena: 0},
  {p: 'do', ini: 2.782, fim: 2.863, cena: 0},
  {p: 'almoço?', ini: 2.874, fim: 4.45, cena: 0, quebraApos: true},

  {p: 'No', ini: 5.258, fim: 5.838, cena: 1},
  {p: 'horário', ini: 5.838, fim: 6.158, cena: 1},
  {p: 'do', ini: 6.158, fim: 6.338, cena: 1},
  {p: 'almoço,', ini: 6.338, fim: 7.218, cena: 1},
  {p: 'eu', ini: 7.678, fim: 7.778, cena: 1},
  {p: 'anotava', ini: 7.778, fim: 8.238, cena: 1},
  {p: 'pedido', ini: 8.238, fim: 8.698, cena: 1},
  {p: 'de', ini: 8.698, fim: 8.958, cena: 1},
  {p: 'prato', ini: 8.958, fim: 9.298, cena: 1},
  {p: 'feito', ini: 9.298, fim: 9.758, cena: 1},
  {p: 'um', ini: 10.138, fim: 10.398, cena: 1},
  {p: 'por', ini: 10.398, fim: 10.658, cena: 1},
  {p: 'um', ini: 10.658, fim: 11.238, cena: 1},
  {p: 'e', ini: 11.878, fim: 12.038, cena: 1},
  {p: 'a', ini: 12.038, fim: 12.178, cena: 1},
  {p: 'fila', ini: 12.178, fim: 12.358, cena: 1},
  {p: 'crescia.', ini: 12.358, fim: 12.478, cena: 1, quebraApos: true},

  {p: 'Agora', ini: 13.351, fim: 14.091, cena: 2},
  {p: 'o', ini: 14.091, fim: 14.351, cena: 2},
  {p: 'trabalhador', ini: 14.351, fim: 14.931, cena: 2},
  {p: 'abre', ini: 14.931, fim: 15.331, cena: 2},
  {p: 'o', ini: 15.331, fim: 15.511, cena: 2},
  {p: 'cardápio', ini: 15.511, fim: 15.931, cena: 2},
  {p: 'com', ini: 15.931, fim: 16.151, cena: 2},
  {p: 'fotos', ini: 16.151, fim: 16.451, cena: 2},
  {p: 'no', ini: 16.451, fim: 16.611, cena: 2},
  {p: 'celular', ini: 16.611, fim: 16.991, cena: 2},
  {p: 'e', ini: 16.991, fim: 17.311, cena: 2},
  {p: 'pede', ini: 17.311, fim: 17.551, cena: 2},
  {p: 'direto', ini: 17.551, fim: 17.911, cena: 2},
  {p: 'pelo', ini: 17.911, fim: 18.051, cena: 2},
  {p: 'WhatsApp.', ini: 18.051, fim: 18.551, cena: 2, quebraApos: true},

  {p: 'O', ini: 19.721, fim: 20.281, cena: 3},
  {p: 'pedido', ini: 20.281, fim: 20.681, cena: 3},
  {p: 'chega', ini: 20.681, fim: 20.961, cena: 3},
  {p: 'pronto', ini: 20.961, fim: 21.381, cena: 3},
  {p: 'no', ini: 21.381, fim: 21.541, cena: 3},
  {p: 'meu', ini: 21.541, fim: 21.641, cena: 3},
  {p: 'WhatsApp,', ini: 21.641, fim: 22.221, cena: 3},
  {p: 'sem', ini: 22.801, fim: 23.081, cena: 3},
  {p: 'fila,', ini: 23.081, fim: 23.681, cena: 3},
  {p: 'e', ini: 23.681, fim: 23.941, cena: 3},
  {p: 'a', ini: 23.941, fim: 24.141, cena: 3},
  {p: 'cozinha', ini: 24.141, fim: 24.461, cena: 3, quebraAntes: true},
  {p: 'trabalha', ini: 24.461, fim: 24.861, cena: 3},
  {p: 'com', ini: 24.861, fim: 25.061, cena: 3},
  {p: 'mais', ini: 25.061, fim: 25.641, cena: 3},
  {p: 'calma.', ini: 25.641, fim: 26.001, cena: 3, quebraApos: true},

  {p: 'Chame', ini: 26.942, fim: 27.278, cena: 4, quebraAntes: true},
  {p: 'a', ini: 27.29, fim: 27.347, cena: 4},
  {p: 'gente', ini: 27.359, fim: 27.671, cena: 4},
  {p: 'no', ini: 27.683, fim: 27.776, cena: 4},
  {p: 'direct.', ini: 27.787, fim: 28.377, cena: 4, quebraApos: true},
];

const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();

  // Volume da trilha: ~0.10 com voz, sobe para ~0.22 no cartão final, fade out no final
  const volumeTrilha = useMemo(() => {
    if (frame < 15) {
      return interpolate(frame, [0, 15], [0, 0.1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    if (frame < 790) {
      return 0.1;
    }
    if (frame < 815) {
      return interpolate(frame, [790, 815], [0.1, 0.22], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    if (frame < 885) {
      return 0.22;
    }
    return interpolate(frame, [885, 910], [0.22, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }, [frame]);

  // Barra de progresso contínua no topo seguro (y = 150)
  const progressWidth = interpolate(frame, [0, 910], [0, 960], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'relative',
        width: 1080,
        height: 1920,
        backgroundColor: CORES.fundoEscuro,
        overflow: 'hidden',
      }}
    >
      {/* Áudio da Narração Oficial (contínuo do início ao fim) */}
      <Audio src={staticFile('narracao.mp3')} volume={1} />

      {/* Trilha de Fundo Oficial (com ducking automático) */}
      <Audio src={staticFile('trilha.mp3')} volume={volumeTrilha} />

      {/* Cena 0: Pergunta (0.00s a 4.86s | frames 0 a 145) */}
      <Sequence from={0} durationInFrames={145}>
        <Cena0 />
      </Sequence>

      {/* Cena 1: Dono - O Problema (4.51s a 12.69s | frames 135 a 380) */}
      <Sequence from={135} durationInFrames={245}>
        <Cena1 />
      </Sequence>

      {/* Cena 2: Dono - Como Funciona (12.34s a 19.35s | frames 370 a 580) */}
      <Sequence from={370} durationInFrames={210}>
        <Cena2 />
      </Sequence>

      {/* Cena 3: Dono - O Resultado (19.00s a 26.80s | frames 570 a 804) */}
      <Sequence from={570} durationInFrames={234}>
        <Cena3 />
      </Sequence>

      {/* Cena 4: Cartão Final (26.45s a 30.30s | frames 794 a 910) */}
      <Sequence from={794} durationInFrames={116}>
        <Cena4 />
      </Sequence>

      {/* Barra de Progresso Superior Fina (y = 150) */}
      <div
        style={{
          position: 'absolute',
          top: 150,
          left: 60,
          width: 960,
          height: 4,
          borderRadius: 2,
          backgroundColor: 'rgba(255, 255, 255, 0.15)',
          zIndex: 80,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: progressWidth,
            height: '100%',
            backgroundColor: CORES.marca,
            boxShadow: `0 0 10px ${CORES.marca}`,
          }}
        />
      </div>

      {/* Legenda Karaokê Oficial posicionada na faixa segura (base em y = 1500) */}
      <Karaoke
        palavras={PALAVRAS_RAW}
        fontFamily={fontFamily}
        destaque={CORES.destaque}
        textoDestaque="#FFFFFF"
        tamanho={44}
        base={420}
        maxLetras={36}
      />
    </div>
  );
};

export const Raiz: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={MainVideo}
      fps={BRIEFING.fps}
      width={1080}
      height={1920}
      durationInFrames={Math.ceil(BRIEFING.duracao_s * BRIEFING.fps)}
    />
  );
};
