import React from 'react';
import {
  interpolate,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

interface Props {
  fontFamily: string;
}

export const Cena1: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Punch-in ágil típico de Reels aos 7.6s (frame local 114) na virada para "e acabava perdendo..."
  // Antes do frame 114: enquadramento aberto com push suave (1.00 -> 1.05)
  // A partir do frame 114: corte seco para punch-in fechado (1.15 -> 1.20)
  const isPunchIn = frame >= 114;
  const videoScale = isPunchIn
    ? interpolate(frame, [114, 232], [1.15, 1.20], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : interpolate(frame, [0, 114], [1.00, 1.05], {
        extrapolateRight: 'clamp',
      });

  const transformOrigin = isPunchIn ? '50% 38%' : '50% 45%';

  // Badge "O PROBLEMA" entra no frame 6
  const badgeSpring = spring({
    frame: frame - 6,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  // Card 1: "Pedidos esquecidos" entra no frame 20 (~4.45s, fala começa em 4.56s)
  const card1Spring = spring({
    frame: frame - 20,
    fps,
    config: {damping: 12, stiffness: 130},
  });

  // Card 2: "Perda de clientes fiéis" entra no frame 114 (~7.6s, sincronizado com o corte punch-in)
  const card2Spring = spring({
    frame: frame - 114,
    fps,
    config: {damping: 10, stiffness: 220},
  });

  // Transição rápida de saída do card 1 para o card 2 exatamente no corte
  const card1Exit = interpolate(frame, [110, 114], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Micro-animação de pulso no indicador de aviso
  const pulseWarning = 1 + Math.sin(frame * 0.16) * 0.04;

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        backgroundColor: '#0F172A',
        fontFamily,
      }}
    >
      {/* Vídeo do Dono em tela cheia com push-in e punch-in */}
      <div
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          transform: `scale(${videoScale})`,
          transformOrigin,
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
        {/* Vinheta superior e inferior para legibilidade, mantendo o centro do rosto totalmente limpo */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0.40) 18%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 70%, rgba(15,23,42,0.60) 85%, rgba(15,23,42,0.92) 100%)',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* Rótulo superior: O PROBLEMA (y = 160) */}
      <div
        style={{
          position: 'absolute',
          top: 160,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${badgeSpring})`,
          opacity: Math.min(1, badgeSpring),
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 26px',
            borderRadius: 999,
            backgroundColor: 'rgba(15, 23, 42, 0.94)',
            border: '2px solid #EF4444',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.7)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <span style={{fontSize: 28}}>⚠️</span>
          <span
            style={{
              fontSize: 32,
              fontWeight: 900,
              color: '#FCA5A5',
              letterSpacing: 2,
              textTransform: 'uppercase',
            }}
          >
            O PROBLEMA
          </span>
        </div>
      </div>

      {/* Faixa Superior de Destaque Limpa (y = 235 a 300) - Rosto do dono totalmente livre */}
      <div
        style={{
          position: 'absolute',
          top: 235,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 25,
        }}
      >
        {/* Bloco 1: Remarcações esquecidas no WhatsApp (Frames 20 a 114) */}
        {frame >= 20 && frame < 114 && (
          <div
            style={{
              transform: `translateY(${interpolate(
                card1Spring,
                [0, 1],
                [18, 0]
              )}px)`,
              opacity: Math.min(1, card1Spring) * card1Exit,
              backgroundColor: 'rgba(15, 23, 42, 0.92)',
              border: '2px solid rgba(245, 158, 11, 0.55)',
              borderRadius: 999,
              padding: '12px 32px',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.7)',
              backdropFilter: 'blur(8px)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <span style={{fontSize: 30}}>📲</span>
            <span
              style={{
                fontSize: 34,
                fontWeight: 800,
                color: '#FFFFFF',
                letterSpacing: 0.5,
              }}
            >
              Remarcações esquecidas no WhatsApp
            </span>
          </div>
        )}

        {/* Bloco 2: Perda de clientes fiéis (Frames 114 a 232) */}
        {frame >= 114 && (
          <div
            style={{
              transform: `translateY(${interpolate(
                card2Spring,
                [0, 1],
                [18, 0]
              )}px) scale(${1 + Math.sin(frame * 0.12) * 0.015})`,
              opacity: interpolate(frame, [114, 116], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              backgroundColor: 'rgba(15, 23, 42, 0.96)',
              border: '2px solid rgba(239, 68, 68, 0.85)',
              borderRadius: 999,
              padding: '12px 32px',
              boxShadow:
                '0 8px 28px rgba(0, 0, 0, 0.85), 0 0 24px rgba(239, 68, 68, 0.35)',
              backdropFilter: 'blur(10px)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <span style={{fontSize: 30}}>⚠️</span>
            <span
              style={{
                fontSize: 34,
                fontWeight: 900,
                color: '#FCA5A5',
                letterSpacing: 0.5,
              }}
            >
              Perda de clientes fiéis na barbearia
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
