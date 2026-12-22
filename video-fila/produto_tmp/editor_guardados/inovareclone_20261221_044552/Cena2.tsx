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

export const Cena2: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const videoScale = interpolate(frame, [0, 243], [1.04, 1.15], {
    extrapolateRight: 'clamp',
  });

  const badgeSpring = spring({
    frame: frame - 3,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  const card2Spring = spring({
    frame: frame - 15,
    fps,
    config: {damping: 13, stiffness: 135},
  });

  const card3Spring = spring({
    frame: frame - 110,
    fps,
    config: {damping: 13, stiffness: 135},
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
          src={staticFile('dono_2.mp4')}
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
            backgroundColor: 'rgba(139, 92, 246, 0.25)',
            border: '2px solid rgba(139, 92, 246, 0.6)',
            borderRadius: 30,
            backdropFilter: 'blur(12px)',
            boxShadow: '0 8px 24px rgba(139, 92, 246, 0.3)',
          }}
        >
          <span style={{fontSize: 24}}>🤖</span>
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
            Como Funciona
          </span>
        </div>
      </div>

      {/* Cards de Benefícios / IA (Simplificados para dar respiro visual e focar no apresentador) */}
      <div
        style={{
          position: 'absolute',
          bottom: 460,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          alignItems: 'center',
        }}
      >
        <div
          style={{
            opacity: card2Spring,
            transform: `translateY(${(1 - card2Spring) * 30}px)`,
            backgroundColor: 'rgba(15, 23, 42, 0.92)',
            border: '2px solid rgba(139, 92, 246, 0.5)',
            borderRadius: 22,
            padding: '20px 30px',
            boxShadow: '0 12px 36px rgba(0,0,0,0.8)',
            width: '100%',
            maxWidth: 960,
            display: 'flex',
            alignItems: 'center',
            gap: 20,
          }}
        >
          <span style={{fontSize: 34}}>🗣️</span>
          <span
            style={{
              fontFamily,
              color: '#FFFFFF',
              fontSize: 32,
              fontWeight: 800,
              textTransform: 'uppercase',
            }}
          >
            Fala em português com posturas automáticas
          </span>
        </div>

        <div
          style={{
            opacity: card3Spring,
            transform: `translateY(${(1 - card3Spring) * 30}px)`,
            backgroundColor: 'rgba(139, 92, 246, 0.92)',
            border: '2px solid rgba(255, 255, 255, 0.3)',
            borderRadius: 22,
            padding: '20px 30px',
            boxShadow: '0 12px 36px rgba(139, 92, 246, 0.4)',
            width: '100%',
            maxWidth: 960,
            display: 'flex',
            alignItems: 'center',
            gap: 20,
          }}
        >
          <span style={{fontSize: 34}}>📢</span>
          <span
            style={{
              fontFamily,
              color: '#FFFFFF',
              fontSize: 32,
              fontWeight: 800,
              textTransform: 'uppercase',
            }}
          >
            Apresenta novidades para os clientes
          </span>
        </div>
      </div>
    </div>
  );
};
