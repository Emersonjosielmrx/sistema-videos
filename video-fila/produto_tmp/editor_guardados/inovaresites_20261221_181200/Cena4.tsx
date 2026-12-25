import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

type Props = {
  fontFamily: string;
};

export const Cena4: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Background zoom motion (1.0 -> 1.15)
  const bgScale = interpolate(frame, [0, 119], [1.0, 1.15], {
    extrapolateRight: 'clamp',
  });

  // Smooth entrance crossfade
  const sceneOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Staggered entrances
  const logoSpring = spring({
    frame: frame - 4,
    fps,
    config: {damping: 13, stiffness: 120},
  });

  const valueCardSpring = spring({
    frame: frame - 14,
    fps,
    config: {damping: 13, stiffness: 120},
  });

  const ctaSpring = spring({
    frame: frame - 24,
    fps,
    config: {damping: 12, stiffness: 120},
  });

  const arrobaSpring = spring({
    frame: frame - 34,
    fps,
    config: {damping: 13, stiffness: 120},
  });

  // Alive pulse for CTA button
  const ctaPulse = 1 + Math.sin(frame / 6) * 0.035;

  // Shimmer effect across CTA button (cycles every 45 frames = 1.5s)
  const shimmerProgress = (frame % 45) / 45;
  const sheenLeft = interpolate(shimmerProgress, [0, 1], [-100, 200]);

  // Subtle floating motion on logo
  const logoFloat = Math.sin(frame / 10) * 4;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#18181B',
        overflow: 'hidden',
        opacity: sceneOpacity,
      }}
    >
      {/* Background Image with push-in */}
      <AbsoluteFill
        style={{
          transform: `scale(${bgScale})`,
          filter: 'brightness(0.28) saturate(1.1)',
        }}
      >
        <Img
          src={staticFile('img_4.jpg')}
          style={{width: '100%', height: '100%', objectFit: 'cover'}}
        />
      </AbsoluteFill>

      {/* Atmospheric Brand Glow */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 40%, rgba(236, 72, 153, 0.22) 0%, rgba(24, 24, 27, 0.88) 60%, rgba(10, 10, 14, 0.98) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Modern cyber dot grid */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage:
            'radial-gradient(rgba(236, 72, 153, 0.1) 1.5px, transparent 1.5px)',
          backgroundSize: '40px 40px',
          opacity: 0.7,
          pointerEvents: 'none',
        }}
      />

      {/* 1. BRAND HEADER (y = 230 to 420) */}
      <div
        style={{
          position: 'absolute',
          top: 230,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `scale(${Math.max(0, logoSpring)}) translateY(${logoFloat}px)`,
          opacity: Math.min(1, Math.max(0, logoSpring)),
          zIndex: 20,
        }}
      >
        {/* Brand Icon */}
        <div
          style={{
            width: 86,
            height: 86,
            borderRadius: 24,
            background:
              'linear-gradient(135deg, #EC4899 0%, #DB2777 50%, #18181B 100%)',
            border: '2px solid rgba(255, 255, 255, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 30px rgba(236, 72, 153, 0.6)',
            marginBottom: 12,
          }}
        >
          <span style={{fontSize: 44}}>🚀</span>
        </div>

        <h1
          style={{
            fontFamily,
            fontSize: 60,
            fontWeight: 900,
            color: '#FFFFFF',
            letterSpacing: 3,
            margin: 0,
            textTransform: 'uppercase',
            textShadow: '0 4px 16px rgba(0, 0, 0, 0.9)',
          }}
        >
          INOVARE SITES
        </h1>

        <span
          style={{
            fontFamily,
            fontSize: 34,
            fontWeight: 800,
            color: '#EC4899',
            letterSpacing: 3,
            textTransform: 'uppercase',
            marginTop: 6,
          }}
        >
          LANDING PAGE & VÍDEO DEMO
        </span>
      </div>

      {/* 2. VALUE PROPOSITION CARD (y = 520 to 860) */}
      <div
        style={{
          position: 'absolute',
          top: 520,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${Math.max(0, valueCardSpring)})`,
          opacity: Math.min(1, Math.max(0, valueCardSpring)),
          zIndex: 20,
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 900,
            padding: '32px 36px',
            borderRadius: 24,
            background: 'rgba(24, 24, 27, 0.94)',
            border: '1.5px solid rgba(236, 72, 153, 0.4)',
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.8)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 14,
          }}
        >
          <span
            style={{
              fontFamily,
              fontSize: 44,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: 1,
              lineHeight: 1.2,
            }}
          >
            PÁGINA DE VENDAS PRONTA
          </span>

          <span
            style={{
              fontFamily,
              fontSize: 42,
              fontWeight: 900,
              color: '#EC4899',
              letterSpacing: 1,
              lineHeight: 1.2,
            }}
          >
            E VÍDEO DE DEMONSTRAÇÃO
          </span>

          <div
            style={{
              width: 120,
              height: 3,
              borderRadius: 2,
              background: 'rgba(236, 72, 153, 0.5)',
              margin: '4px 0',
            }}
          />

          <span
            style={{
              fontFamily,
              fontSize: 34,
              fontWeight: 600,
              color: '#E4E4E7',
              lineHeight: 1.3,
            }}
          >
            Apresente seu produto e transforme visita da feira em cliente.
          </span>
        </div>
      </div>

      {/* 3. CTA BUTTON (y = 980 to 1140) */}
      <div
        style={{
          position: 'absolute',
          top: 980,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${Math.max(0, ctaSpring) * ctaPulse})`,
          opacity: Math.min(1, Math.max(0, ctaSpring)),
          zIndex: 25,
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 860,
            padding: '24px 32px',
            borderRadius: 28,
            background:
              'linear-gradient(135deg, #F43F5E 0%, #EC4899 50%, #D946EF 100%)',
            boxShadow:
              '0 14px 44px rgba(236, 72, 153, 0.65), 0 0 24px rgba(236, 72, 153, 0.4)',
            border: '2px solid rgba(255, 255, 255, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Continuous Light Sheen passing across button */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: `${sheenLeft}%`,
              width: '60px',
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.6) 50%, transparent 100%)',
              transform: 'skewX(-25deg)',
              pointerEvents: 'none',
            }}
          />

          <span style={{fontSize: 46}}>💬</span>
          <span
            style={{
              fontFamily,
              fontSize: 48,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: 2,
              textTransform: 'uppercase',
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.4)',
            }}
          >
            CHAME NO DIRECT
          </span>
        </div>
      </div>

      {/* 4. SOCIAL HANDLE (y = 1260 to 1400) */}
      <div
        style={{
          position: 'absolute',
          top: 1260,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          transform: `scale(${Math.max(0, arrobaSpring)})`,
          opacity: Math.min(1, Math.max(0, arrobaSpring)),
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 14,
            padding: '14px 34px',
            borderRadius: 999,
            background: 'rgba(24, 24, 27, 0.95)',
            border: '1.5px solid rgba(236, 72, 153, 0.55)',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.75)',
          }}
        >
          <span
            style={{
              fontFamily,
              fontSize: 40,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: 1,
            }}
          >
            @inovaresites
          </span>
        </div>

        <span
          style={{
            fontFamily,
            fontSize: 32,
            fontWeight: 600,
            color: '#A1A1AA',
            letterSpacing: 1,
          }}
        >
          Envie uma mensagem e comece hoje
        </span>
      </div>
    </AbsoluteFill>
  );
};
