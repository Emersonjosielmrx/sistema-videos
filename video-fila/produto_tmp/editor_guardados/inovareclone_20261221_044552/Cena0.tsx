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

export const Cena0: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Zoom dinâmico rápido e dinâmico de impacto no início (0-3s / 0-146 frames)
  const scale = interpolate(frame, [0, 20, 146], [1.0, 1.14, 1.20], {
    extrapolateRight: 'clamp',
  });

  const badgeSpring = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 160},
  });

  const alertPulse = 1 + Math.sin(frame * 0.35) * 0.05;
  const dotOpacity = 0.4 + 0.6 * Math.abs(Math.sin(frame * 0.3));

  const text1Spring = spring({
    frame: frame - 10,
    fps,
    config: {damping: 13, stiffness: 140},
  });

  const text2Spring = spring({
    frame: frame - 60,
    fps,
    config: {damping: 12, stiffness: 150},
  });

  const exitOpacity = interpolate(frame, [136, 146], [1, 0], {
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
          transform: `scale(${scale})`,
          transformOrigin: '50% 50%',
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
          height: 600,
          background:
            'linear-gradient(180deg, rgba(15, 23, 42, 0.95) 0%, rgba(15, 23, 42, 0.7) 70%, rgba(15, 23, 42, 0) 100%)',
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
          transform: `translateY(${(1 - badgeSpring) * -24}px) scale(${
            (0.85 + badgeSpring * 0.15) * alertPulse
          })`,
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '12px 28px',
            backgroundColor: 'rgba(139, 92, 246, 0.25)',
            border: '2px solid rgba(139, 92, 246, 0.6)',
            borderRadius: 30,
            backdropFilter: 'blur(12px)',
            boxShadow: '0 8px 24px rgba(139, 92, 246, 0.3)',
          }}
        >
          <div
            style={{
              width: 16,
              height: 16,
              borderRadius: '50%',
              backgroundColor: '#EF4444',
              opacity: dotOpacity,
              boxShadow: '0 0 12px #EF4444',
            }}
          />
          <span style={{fontSize: 26}}>🔥</span>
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
            Estoque novo, ninguém sabe?
          </span>
        </div>
      </div>

      {/* Cartão de Dúvida Principal */}
      <div
        style={{
          position: 'absolute',
          bottom: 480,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20,
        }}
      >
        <div
          style={{
            opacity: text1Spring,
            transform: `translateY(${(1 - text1Spring) * 40}px) scale(${
              0.85 + text1Spring * 0.15
            })`,
            backgroundColor: 'rgba(15, 23, 42, 0.88)',
            border: '2px solid rgba(255, 255, 255, 0.15)',
            borderRadius: 24,
            padding: '24px 36px',
            boxShadow: '0 16px 40px rgba(0,0,0,0.8)',
            textAlign: 'center',
            maxWidth: 960,
          }}
        >
          <span
            style={{
              fontFamily,
              color: '#F8FAFC',
              fontSize: 42,
              fontWeight: 900,
              lineHeight: 1.2,
              textTransform: 'uppercase',
              textShadow: '0 4px 12px rgba(0,0,0,0.9)',
            }}
          >
            Chegou mercadoria nova
          </span>
        </div>

        <div
          style={{
            opacity: text2Spring,
            transform: `translateY(${(1 - text2Spring) * 40}px) scale(${
              0.85 + text2Spring * 0.15
            })`,
            backgroundColor: 'rgba(139, 92, 246, 0.92)',
            border: '2px solid rgba(255, 255, 255, 0.3)',
            borderRadius: 24,
            padding: '24px 36px',
            boxShadow: '0 16px 40px rgba(139, 92, 246, 0.5)',
            textAlign: 'center',
            maxWidth: 960,
          }}
        >
          <span
            style={{
              fontFamily,
              color: '#FFFFFF',
              fontSize: 42,
              fontWeight: 900,
              lineHeight: 1.2,
              textTransform: 'uppercase',
              textShadow: '0 4px 12px rgba(0,0,0,0.6)',
            }}
          >
            E seus clientes nem ficam sabendo?
          </span>
        </div>
      </div>
    </div>
  );
};

