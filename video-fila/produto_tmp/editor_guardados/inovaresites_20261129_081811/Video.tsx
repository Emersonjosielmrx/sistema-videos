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
import {Karaoke} from '../../lib/karaoke';
import {Cena0} from './Cena0';
import {Cena1} from './Cena1';
import {Cena2} from './Cena2';
import {Cena3} from './Cena3';
import {Cena4} from './Cena4';
import briefing from '../../../trabalhos/inovaresites_20261129_081811/public/briefing.json';

const {fontFamily} = loadFont('normal', {
  weights: ['600', '700', '800', '900'],
  ignoreTooManyRequestsWarning: true,
});

const DURACAO_S = 31.65;
const TOTAL_FRAMES = Math.ceil(DURACAO_S * 30); // 950 frames

// Trilha sonora com ducking inteligente: ~0.10 com voz, ~0.22 sem voz, fade in/out
const getTrilhaVolume = (frame: number) => {
  // Fade in nos primeiros 15 frames
  if (frame < 15) {
    return interpolate(frame, [0, 15], [0, 0.1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }

  // Fade out nos últimos 30 frames
  if (frame > TOTAL_FRAMES - 30) {
    return interpolate(frame, [TOTAL_FRAMES - 30, TOTAL_FRAMES], [0.22, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }

  // Intervalos de fala em frames (com base em briefing.palavras):
  // Fala 0: ~10 a 105
  // Pausa 1: 105 a 160
  // Fala 1: ~160 a 350
  // Pausa 2: 350 a 390
  // Fala 2: ~390 a 590
  // Pausa 3: 590 a 620
  // Fala 3: ~620 a 835
  // Pausa 4: 835 a 845
  // Fala 4: ~845 a 895
  // Outro final: 895 a 950
  const isPause =
    (frame >= 105 && frame <= 160) ||
    (frame >= 350 && frame <= 390) ||
    (frame >= 590 && frame <= 620) ||
    frame >= 895;

  return isPause ? 0.22 : 0.1;
};

const Main: React.FC = () => {
  const frame = useCurrentFrame();

  // Palavras para a legenda Karaokê (apenas cenas 0 a 3, sem cartão final)
  const palavrasRaw = briefing.palavras.filter((p) => p.cena !== 4);
  const palavrasKaraoke: {p: string; ini: number; fim: number}[] = [];
  for (let i = 0; i < palavrasRaw.length; i++) {
    const curr = palavrasRaw[i];
    const next = palavrasRaw[i + 1];
    // Garante que "a empresa." não fique órfão no fim da Cena 1
    if (curr.cena === 1 && curr.p === 'a' && next && next.p === 'empresa.') {
      palavrasKaraoke.push({
        p: 'a empresa.',
        ini: curr.ini,
        fim: next.fim,
      });
      i++;
      continue;
    }
    // Adiciona ponto de interrogação na pergunta da Cena 0
    const texto = curr.cena === 0 && curr.p === 'despesa' ? 'despesa?' : curr.p;
    palavrasKaraoke.push({
      p: texto,
      ini: curr.ini,
      fim: curr.fim,
    });
  }

  // Barra de progresso fina no topo (y=152)
  const progressWidth = interpolate(frame, [0, TOTAL_FRAMES - 1], [0, 960], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'relative',
        width: 1080,
        height: 1920,
        backgroundColor: '#18181B',
        overflow: 'hidden',
        fontFamily,
      }}
    >
      {/* 1. Áudio da Narração (completo desde o início) */}
      <Audio src={staticFile('narracao.mp3')} />

      {/* 2. Trilha Musical de Fundo com volume dinâmico */}
      <Audio src={staticFile('trilha.mp3')} volume={getTrilhaVolume} />

      {/* 3. Sequências das Cenas com cross-fade nas bordas */}
      {/* Cena 0: Pergunta (0.00s a 4.88s | frames 0 a 146) com saída zoom-through */}
      <Sequence from={0} durationInFrames={146}>
        <div
          style={{
            width: '100%',
            height: '100%',
            transform: `scale(${interpolate(frame, [136, 146], [1, 1.16], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })})`,
            opacity: interpolate(frame, [136, 146], [1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <Cena0 fontFamily={fontFamily} />
        </div>
      </Sequence>

      {/* Cena 1: Dono - O Problema (4.53s a 12.39s | frames 136 a 372) com entrada whip-up + scale */}
      <Sequence from={136} durationInFrames={236}>
        <div
          style={{
            width: '100%',
            height: '100%',
            opacity: interpolate(frame, [136, 144], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            transform: `translateY(${interpolate(frame, [136, 146], [90, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })}px) scale(${interpolate(frame, [136, 146], [0.94, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })})`,
          }}
        >
          <Cena1 fontFamily={fontFamily} />
        </div>
      </Sequence>

      {/* Cena 2: Dono - A Solução (12.04s a 20.23s | frames 361 a 607) com punch-in dinâmico */}
      <Sequence from={361} durationInFrames={246}>
        <div
          style={{
            width: '100%',
            height: '100%',
            opacity: interpolate(frame, [361, 368], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            transform: `scale(${interpolate(frame, [361, 370], [1.06, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })})`,
          }}
        >
          <Cena2 fontFamily={fontFamily} />
        </div>
      </Sequence>

      {/* Cena 3: Dono - O Resultado (19.88s a 28.06s | frames 596 a 841) com snap zoom / whip pan */}
      <Sequence from={596} durationInFrames={245}>
        <div
          style={{
            width: '100%',
            height: '100%',
            opacity: interpolate(frame, [596, 604], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            transform: `scale(${interpolate(frame, [596, 608], [1.08, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })}) translateX(${interpolate(frame, [596, 608], [-50, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })}px)`,
          }}
        >
          <Cena3 fontFamily={fontFamily} />
        </div>
      </Sequence>

      {/* Cena 4: Cartão Final (27.71s a 31.65s | frames 831 a 950) */}
      <Sequence from={831} durationInFrames={119}>
        <div
          style={{
            width: '100%',
            height: '100%',
            opacity: interpolate(frame, [831, 841], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <Cena4 fontFamily={fontFamily} />
        </div>
      </Sequence>

      {/* 4. Barra de Progresso Fina no Topo (y=152, dentro da Safe Zone) */}
      <div
        style={{
          position: 'absolute',
          top: 152,
          left: 60,
          width: 960,
          height: 5,
          background: 'rgba(255, 255, 255, 0.18)',
          borderRadius: 4,
          overflow: 'hidden',
          zIndex: 80,
          boxShadow: '0 2px 8px rgba(0,0,0,0.5)',
        }}
      >
        <div
          style={{
            width: progressWidth,
            height: '100%',
            background: 'linear-gradient(90deg, #EC4899 0%, #F472B6 100%)',
            borderRadius: 4,
            boxShadow: '0 0 10px #EC4899',
          }}
        />
      </div>

      {/* 5. Legenda Karaokê Oficial (apenas cenas 1 a 3; oculta na cena 0 para não duplicar o card e no cartão final) */}
      {frame >= 146 && frame < 831 && (
        <Karaoke
          palavras={palavrasKaraoke}
          fontFamily={fontFamily}
          destaque="#EC4899"
          textoDestaque="#FFFFFF"
          tamanho={46}
          base={360}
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
      durationInFrames={TOTAL_FRAMES}
    />
  );
};
