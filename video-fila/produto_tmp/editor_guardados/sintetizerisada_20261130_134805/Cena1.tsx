import React from 'react';
import {
  interpolate,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {CORES} from './types';

interface Props {
  fontFamily: string;
}

export const Cena1: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Transição de entrada suave (zoom-in rápido nos primeiros 8 frames) + enquadramento mais baixo para headroom folgado
  const introZoom = interpolate(frame, [0, 8], [1.08, 0.96], {
    extrapolateRight: 'clamp',
  });
  const videoScale =
    frame < 8
      ? introZoom
      : interpolate(frame, [8, 230], [0.96, 1.02], {
          extrapolateRight: 'clamp',
        });
  const videoTranslateY = interpolate(frame, [0, 230], [92, 102], {
    extrapolateRight: 'clamp',
  });

  // Entrada do rótulo "O RECEIO"
  const rotuloSpring = spring({
    frame: Math.max(0, frame - 3),
    fps,
    config: {damping: 14, stiffness: 150},
  });

  // Entrada do card superior fixo (sem troca brusca no meio da frase)
  const cardSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: {damping: 13, stiffness: 140},
  });

  const pulse = 1 + Math.sin(frame / 9) * 0.06;
  const clockRotate = (frame * 6) % 360;

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        backgroundColor: CORES.fundoEscuro,
      }}
    >
      {/* Vídeo do Dono em Tela Cheia com Enquadramento Descido para Respiro Seguro de Headroom */}
      <div
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          transform: `scale(${videoScale}) translateY(${videoTranslateY}px)`,
          transformOrigin: 'center 40%',
        }}
      >
        <OffthreadVideo
          src={staticFile('dono_1.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      {/* Gradiente sutil no topo para resguardo de leitura */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 420,
          background:
            'linear-gradient(180deg, rgba(11, 13, 19, 0.90) 0%, rgba(11, 13, 19, 0.40) 75%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Rótulo da Cena (O RECEIO) no topo seguro (y=170) */}
      <div
        style={{
          position: 'absolute',
          top: 170,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${rotuloSpring})`,
          opacity: interpolate(frame, [0, 8], [0, 1], {
            extrapolateRight: 'clamp',
          }),
          zIndex: 40,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '7px 26px',
            borderRadius: 22,
            background: CORES.marca,
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)',
          }}
        >
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: CORES.textoSobreMarca,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}
          >
            O RECEIO
          </span>
        </div>
      </div>

      {/* Card de Contexto Superior Único e Compacto (y: 232 a 320) - Headroom livre > 180px acima da cabeça */}
      <div
        style={{
          position: 'absolute',
          top: 232,
          left: 60,
          right: 60,
          transform: `scale(${cardSpring})`,
          opacity: interpolate(frame, [6, 14], [0, 1], {
            extrapolateRight: 'clamp',
          }),
          zIndex: 40,
        }}
      >
        <div
          style={{
            padding: '14px 28px',
            borderRadius: 18,
            background: 'rgba(11, 13, 19, 0.95)',
            border: `1.5px solid ${CORES.borda}`,
            boxShadow: '0 12px 32px rgba(0, 0, 0, 0.85)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 88,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Rótulo fixo durante toda a fala da cena 1 com micro-ícone animado de relógio/alerta */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                backgroundColor: 'rgba(255, 169, 77, 0.18)',
                border: `1.5px solid ${CORES.marca}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${pulse})`,
                flexShrink: 0,
              }}
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke={CORES.marca} strokeWidth="2.4" />
                <line
                  x1="12"
                  y1="12"
                  x2="12"
                  y2="7"
                  stroke={CORES.marca}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  transform={`rotate(${clockRotate} 12 12)`}
                />
              </svg>
            </div>
            <span
              style={{
                fontFamily,
                fontSize: 36,
                fontWeight: 900,
                color: CORES.branco,
                textTransform: 'uppercase',
                textAlign: 'center',
                letterSpacing: '-0.01em',
              }}
            >
              MEDO DE BAGUNÇAR OS HORÁRIOS
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
