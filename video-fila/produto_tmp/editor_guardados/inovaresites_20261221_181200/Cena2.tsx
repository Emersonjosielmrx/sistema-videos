import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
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

  // Subtle continuous camera push-in
  const videoScale = interpolate(frame, [0, 245], [1.0, 1.05], {
    extrapolateRight: 'clamp',
  });

  // Smooth entrance crossfade
  const sceneOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Badge entrance
  const badgeSpring = spring({
    frame: frame - 5,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  // Card 1: "landing page pronta" (~16.68s = local frame 98)
  const card1Spring = spring({
    frame: frame - 98,
    fps,
    config: {damping: 12, stiffness: 120},
  });

  // Card 2: "vídeo demo" (~18.28s = local frame 146)
  const card2Spring = spring({
    frame: frame - 146,
    fps,
    config: {damping: 12, stiffness: 120},
  });

  // Card 3: "proposta comercial" (~19.66s = local frame 187)
  const card3Spring = spring({
    frame: frame - 187,
    fps,
    config: {damping: 12, stiffness: 120},
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#000000',
        overflow: 'hidden',
        opacity: sceneOpacity,
      }}
    >
      {/* Offthread Video of Dono */}
      <AbsoluteFill
        style={{
          transform: `scale(${videoScale})`,
          transformOrigin: '50% 40%',
        }}
      >
        <OffthreadVideo
          src={staticFile('dono_2.mp4')}
          muted
          style={{
            width: '1080px',
            height: '1920px',
            objectFit: 'cover',
          }}
        />
      </AbsoluteFill>

      {/* Top vignette to frame UI cleanly */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 460,
          background:
            'linear-gradient(to bottom, rgba(15, 17, 23, 0.94) 0%, rgba(15, 17, 23, 0.72) 65%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Category Tag (y = 170) */}
      <div
        style={{
          position: 'absolute',
          top: 170,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${Math.max(0, badgeSpring)})`,
          opacity: Math.min(1, Math.max(0, badgeSpring)),
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 24px',
            borderRadius: 999,
            background: 'rgba(24, 24, 27, 0.94)',
            border: '1.5px solid rgba(236, 72, 153, 0.65)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.8)',
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 5,
              background: '#EC4899',
              boxShadow: '0 0 10px #EC4899',
            }}
          />
          <span
            style={{
              fontFamily,
              fontSize: 34,
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: 2,
              textTransform: 'uppercase',
            }}
          >
            ETAPA 02 • COMO FUNCIONA
          </span>
        </div>
      </div>

      {/* Steps List (y = 230 - 430) */}
      <div
        style={{
          position: 'absolute',
          top: 232,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          zIndex: 18,
        }}
      >
        {/* Step 1: Landing Page Pronta */}
        {frame >= 95 && (
          <div
            style={{
              width: '92%',
              padding: '10px 20px',
              borderRadius: 14,
              background: 'rgba(24, 24, 27, 0.95)',
              border: '1.5px solid #EC4899',
              boxShadow: '0 8px 24px rgba(236, 72, 153, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              transform: `scale(${Math.max(0, card1Spring)}) translateY(${interpolate(
                card1Spring,
                [0, 1],
                [-15, 0]
              )}px)`,
              opacity: Math.min(1, Math.max(0, card1Spring)),
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <span style={{fontSize: 28}}>🌐</span>
              <span
                style={{
                  fontFamily,
                  fontSize: 33,
                  fontWeight: 800,
                  color: '#FFFFFF',
                }}
              >
                Landing page pronta que vende
              </span>
            </div>
            <span
              style={{
                fontFamily,
                fontSize: 26,
                fontWeight: 900,
                color: '#10B981',
                background: 'rgba(16, 185, 129, 0.15)',
                padding: '4px 10px',
                borderRadius: 8,
              }}
            >
              ✓
            </span>
          </div>
        )}

        {/* Step 2: Vídeo Demo */}
        {frame >= 143 && (
          <div
            style={{
              width: '92%',
              padding: '10px 20px',
              borderRadius: 14,
              background: 'rgba(24, 24, 27, 0.95)',
              border: '1.5px solid #EC4899',
              boxShadow: '0 8px 24px rgba(236, 72, 153, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              transform: `scale(${Math.max(0, card2Spring)}) translateY(${interpolate(
                card2Spring,
                [0, 1],
                [-15, 0]
              )}px)`,
              opacity: Math.min(1, Math.max(0, card2Spring)),
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <span style={{fontSize: 28}}>▶️</span>
              <span
                style={{
                  fontFamily,
                  fontSize: 33,
                  fontWeight: 800,
                  color: '#FFFFFF',
                }}
              >
                Vídeo de demonstração ativo
              </span>
            </div>
            <span
              style={{
                fontFamily,
                fontSize: 26,
                fontWeight: 900,
                color: '#10B981',
                background: 'rgba(16, 185, 129, 0.15)',
                padding: '4px 10px',
                borderRadius: 8,
              }}
            >
              ✓
            </span>
          </div>
        )}

        {/* Step 3: Proposta Comercial */}
        {frame >= 184 && (
          <div
            style={{
              width: '92%',
              padding: '10px 20px',
              borderRadius: 14,
              background: 'rgba(24, 24, 27, 0.95)',
              border: '1.5px solid #EC4899',
              boxShadow: '0 8px 24px rgba(236, 72, 153, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              transform: `scale(${Math.max(0, card3Spring)}) translateY(${interpolate(
                card3Spring,
                [0, 1],
                [-15, 0]
              )}px)`,
              opacity: Math.min(1, Math.max(0, card3Spring)),
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <span style={{fontSize: 28}}>💼</span>
              <span
                style={{
                  fontFamily,
                  fontSize: 33,
                  fontWeight: 800,
                  color: '#FFFFFF',
                }}
              >
                Proposta comercial reforçada
              </span>
            </div>
            <span
              style={{
                fontFamily,
                fontSize: 26,
                fontWeight: 900,
                color: '#10B981',
                background: 'rgba(16, 185, 129, 0.15)',
                padding: '4px 10px',
                borderRadius: 8,
              }}
            >
              ✓
            </span>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
