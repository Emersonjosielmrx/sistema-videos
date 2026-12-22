import React from 'react';
import {
  interpolate,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

type Props = {
  fontFamily: string;
};

export const Cena1: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const videoScale = interpolate(frame, [0, 243], [1.0, 1.06], {
    extrapolateRight: 'clamp',
  });

  const badgeSpring = spring({
    frame: frame - 3,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  const block1Spring = spring({
    frame: frame - 15,
    fps,
    config: {damping: 13, stiffness: 130},
  });

  const isBlock1Active = frame >= 15 && frame < 120;

  const cardASpring = spring({
    frame: frame - 120,
    fps,
    config: {damping: 14, stiffness: 135},
  });

  const cardBSpring = spring({
    frame: frame - 170,
    fps,
    config: {damping: 14, stiffness: 135},
  });

  const badgeFloat = Math.sin(frame * 0.1) * 3;

  const exitOpacity = interpolate(frame, [233, 243], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#0F172A',
        overflow: 'hidden',
        opacity: exitOpacity,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${videoScale})`,
          transformOrigin: '50% 60%',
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

      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 520,
          background:
            'linear-gradient(180deg, rgba(15, 23, 42, 0.94) 0%, rgba(15, 23, 42, 0.75) 70%, rgba(15, 23, 42, 0) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Badge Topo */}
      <div
        style={{
          position: 'absolute',
          top: 180,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          opacity: badgeSpring,
          transform: `translateY(${(1 - badgeSpring) * -20 + badgeFloat}px)`,
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '12px 28px',
            backgroundColor: 'rgba(239, 68, 68, 0.25)',
            border: '2px solid rgba(239, 68, 68, 0.6)',
            borderRadius: 30,
            backdropFilter: 'blur(12px)',
            boxShadow: '0 8px 24px rgba(239, 68, 68, 0.3)',
          }}
        >
          <span style={{fontSize: 24}}>⚠️</span>
          <span
            style={{
              fontFamily,
              color: '#FFFFFF',
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
            }}
          >
            O Problema
          </span>
        </div>
      </div>

      {/* Bloco 1 (Até 120): Chega produto novo na loja, mas sem tempo */}
      {isBlock1Active && (
        <div
          style={{
            position: 'absolute',
            bottom: 480,
            left: 60,
            right: 60,
            display: 'flex',
            justifyContent: 'center',
            opacity: block1Spring,
            transform: `translateY(${(1 - block1Spring) * 30}px)`,
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(15, 23, 42, 0.92)',
              border: '2px solid rgba(255, 255, 255, 0.15)',
              borderRadius: 24,
              padding: '28px 36px',
              boxShadow: '0 16px 40px rgba(0,0,0,0.85)',
              textAlign: 'center',
              maxWidth: 960,
            }}
          >
            <span
              style={{
                fontFamily,
                color: '#F8FAFC',
                fontSize: 40,
                fontWeight: 900,
                lineHeight: 1.25,
                textTransform: 'uppercase',
                textShadow: '0 4px 12px rgba(0,0,0,0.9)',
              }}
            >
              Chega produto novo na loja, mas eu não tinha tempo de gravar para avisar os clientes!
            </span>
          </div>
        </div>
      )}

      {/* Bloco 2: Cards empilhados mostrando o dilema */}
      {frame >= 120 && (
        <div
          style={{
            position: 'absolute',
            bottom: 440,
            left: 60,
            right: 60,
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            alignItems: 'center',
          }}
        >
          <div
            style={{
              opacity: cardASpring,
              transform: `translateY(${(1 - cardASpring) * 30}px)`,
              backgroundColor: 'rgba(15, 23, 42, 0.92)',
              border: '2px solid rgba(239, 68, 68, 0.4)',
              borderRadius: 22,
              padding: '22px 32px',
              boxShadow: '0 12px 36px rgba(0,0,0,0.8)',
              width: '100%',
              maxWidth: 960,
              display: 'flex',
              alignItems: 'center',
              gap: 20,
            }}
          >
            <span style={{fontSize: 36}}>📦</span>
            <span
              style={{
                fontFamily,
                color: '#FFFFFF',
                fontSize: 34,
                fontWeight: 800,
                textTransform: 'uppercase',
              }}
            >
              Estoque novo parado na caixa
            </span>
          </div>

          <div
            style={{
              opacity: cardBSpring,
              transform: `translateY(${(1 - cardBSpring) * 30}px)`,
              backgroundColor: 'rgba(239, 68, 68, 0.92)',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              borderRadius: 22,
              padding: '22px 32px',
              boxShadow: '0 12px 36px rgba(239, 68, 68, 0.4)',
              width: '100%',
              maxWidth: 960,
              display: 'flex',
              alignItems: 'center',
              gap: 20,
            }}
          >
            <span style={{fontSize: 36}}>⏳</span>
            <span
              style={{
                fontFamily,
                color: '#FFFFFF',
                fontSize: 34,
                fontWeight: 800,
                textTransform: 'uppercase',
              }}
            >
              Sem tempo para gravar no Instagram
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
