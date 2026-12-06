import React from 'react';
import {
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';

type Props = {
  fontFamily: string;
};

export const Cena1Dono: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Transição dinâmica de entrada (whip pan dinâmico conectando ao hook) + zoom contínuo
  const entradaProgress = spring({
    frame,
    fps,
    config: {damping: 18, stiffness: 170},
  });
  const entradaX = interpolate(entradaProgress, [0, 1], [180, 0]);
  const entradaOpacity = interpolate(frame, [0, 6], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const videoScale = interpolate(frame, [0, 246], [1.04, 1.08], {
    extrapolateRight: 'clamp',
  });

  // Badge topo: O PROBLEMA
  const badgeSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 130},
  });

  // Transições das fases
  const spFase2 = spring({
    frame: Math.max(0, frame - 66),
    fps,
    config: {damping: 12, stiffness: 150},
  });
  const spFase3 = spring({
    frame: Math.max(0, frame - 131),
    fps,
    config: {damping: 12, stiffness: 150},
  });
  const spFase4 = spring({
    frame: Math.max(0, frame - 191),
    fps,
    config: {damping: 12, stiffness: 150},
  });

  // Loading dots
  const dotPulse = Math.sin(frame * 0.3) * 0.5 + 0.5;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        fontFamily,
        opacity: entradaOpacity,
        transform: `translateX(${entradaX}px)`,
      }}
    >
      {/* Vídeo do dono em tela cheia com leve deslocamento para respiro superior */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translateY(45px) scale(${videoScale})`,
          transformOrigin: 'top center',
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

      {/* Vinheta suave de topo para legibilidade */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 380,
          background:
            'linear-gradient(180deg, rgba(15, 23, 42, 0.78) 0%, rgba(15, 23, 42, 0) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Header Alerta: O PROBLEMA (y=165) */}
      <div
        style={{
          position: 'absolute',
          top: 165,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${badgeSpring})`,
          opacity: badgeSpring,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '8px 24px',
            borderRadius: 24,
            background: 'rgba(225, 29, 72, 0.95)',
            border: '1.5px solid rgba(255, 255, 255, 0.35)',
            boxShadow: '0 6px 20px rgba(225, 29, 72, 0.5)',
          }}
        >
          <span style={{fontSize: 32}}>⚠️</span>
          <span
            style={{
              fontSize: 32,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: 1.5,
              textTransform: 'uppercase',
            }}
          >
            O PROBLEMA: ATENDIMENTO MANUAL
          </span>
        </div>
      </div>

      {/* Card Cinético Superior (y=222) */}
      <div
        style={{
          position: 'absolute',
          top: 222,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        {frame < 66 && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '12px 30px',
              borderRadius: 20,
              background: 'rgba(15, 23, 42, 0.92)',
              border: '1.5px solid rgba(255, 255, 255, 0.18)',
              boxShadow: '0 8px 26px rgba(0,0,0,0.7)',
            }}
          >
            <span style={{fontSize: 34}}>🌙</span>
            <span
              style={{
                fontSize: 36,
                fontWeight: 800,
                color: '#FFFFFF',
                letterSpacing: 1,
                textTransform: 'uppercase',
              }}
            >
              À NOITE NA PIZZARIA
            </span>
          </div>
        )}

        {frame >= 66 && frame < 131 && (
          <div
            style={{
              transform: `scale(${spFase2})`,
              opacity: spFase2,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '12px 30px',
              borderRadius: 20,
              background: 'rgba(225, 29, 72, 0.95)',
              border: '1.5px solid rgba(255, 255, 255, 0.3)',
              boxShadow: '0 8px 26px rgba(225, 29, 72, 0.6)',
            }}
          >
            <span style={{fontSize: 34}}>⏳</span>
            <span
              style={{
                fontSize: 34,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: 1,
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
              }}
            >
              TRAVA NO ATENDIMENTO
            </span>
          </div>
        )}

        {frame >= 131 && frame < 191 && (
          <div
            style={{
              transform: `scale(${spFase3})`,
              opacity: spFase3,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '12px 28px',
              borderRadius: 20,
              background: 'rgba(15, 23, 42, 0.92)',
              border: '1.5px solid rgba(250, 204, 21, 0.5)',
              boxShadow: '0 8px 26px rgba(0,0,0,0.7)',
            }}
          >
            <span style={{fontSize: 34}}>📋</span>
            <span
              style={{
                fontSize: 34,
                fontWeight: 800,
                color: '#FFFFFF',
                letterSpacing: 1,
                textTransform: 'uppercase',
              }}
            >
              DÚVIDAS DE SABORES E INGREDIENTES
            </span>
          </div>
        )}

        {frame >= 191 && (
          <div
            style={{
              transform: `scale(${spFase4})`,
              opacity: spFase4,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '12px 30px',
              borderRadius: 20,
              background: 'rgba(15, 23, 42, 0.92)',
              border: '1.5px solid rgba(37, 211, 102, 0.6)',
              boxShadow: '0 8px 26px rgba(0,0,0,0.7)',
            }}
          >
            <span style={{fontSize: 34}}>💬</span>
            <span
              style={{
                fontSize: 34,
                fontWeight: 800,
                color: '#25D366',
                letterSpacing: 1,
                textTransform: 'uppercase',
              }}
            >
              MENSAGENS NO WHATSAPP
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
