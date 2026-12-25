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

export const Cena3: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Subtle continuous push-in zoom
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

  // Calm comprehension status (frame 27 - 145)
  const calmStatusSpring = spring({
    frame: frame - 27,
    fps,
    config: {damping: 13, stiffness: 120},
  });

  // Conversion transformation (starts at frame 154 = ~26.36s "visita da feira")
  const visitSpring = spring({
    frame: frame - 154,
    fps,
    config: {damping: 12, stiffness: 120},
  });
  const arrowSpring = spring({
    frame: frame - 172,
    fps,
    config: {damping: 10, stiffness: 140},
  });
  const clientSpring = spring({
    frame: frame - 189, // ~27.54s "vira cliente de verdade"
    fps,
    config: {damping: 11, stiffness: 130},
  });

  const glowPulse = Math.sin(frame / 8) * 0.2 + 0.8;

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
          src={staticFile('dono_3.mp4')}
          muted
          style={{
            width: '1080px',
            height: '1920px',
            objectFit: 'cover',
          }}
        />
      </AbsoluteFill>

      {/* Top vignette */}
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
            border: '1.5px solid rgba(16, 185, 129, 0.7)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.8)',
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 5,
              background: '#10B981',
              boxShadow: '0 0 10px #10B981',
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
            ETAPA 03 • O RESULTADO
          </span>
        </div>
      </div>

      {/* Phase 1: Proposta compreendida com calma (Frames 27 - 150) */}
      {frame >= 25 && frame < 152 && (
        <div
          style={{
            position: 'absolute',
            top: 250,
            left: 60,
            right: 60,
            display: 'flex',
            justifyContent: 'center',
            transform: `scale(${Math.max(0, calmStatusSpring)})`,
            opacity: Math.min(1, Math.max(0, calmStatusSpring)),
            zIndex: 18,
          }}
        >
          <div
            style={{
              width: '90%',
              padding: '16px 24px',
              borderRadius: 18,
              background: 'rgba(24, 24, 27, 0.95)',
              border: '1.5px solid rgba(236, 72, 153, 0.6)',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.7)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 14,
            }}
          >
            <span style={{fontSize: 34}}>⏱️</span>
            <span
              style={{
                fontFamily,
                fontSize: 34,
                fontWeight: 700,
                color: '#FFFFFF',
              }}
            >
              Proposta compreendida com calma
            </span>
          </div>
        </div>
      )}

      {/* Phase 2: Conversion Funnel (Frame 152 onwards) */}
      {frame >= 150 && (
        <div
          style={{
            position: 'absolute',
            top: 240,
            left: 60,
            right: 60,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
            zIndex: 18,
          }}
        >
          {/* Main Transformation Banner */}
          <div
            style={{
              width: '95%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
            }}
          >
            {/* Left: Visita da Feira */}
            <div
              style={{
                flex: 1,
                padding: '12px 14px',
                borderRadius: 14,
                background: 'rgba(30, 32, 40, 0.95)',
                border: '1.5px solid rgba(255, 255, 255, 0.15)',
                boxShadow: '0 8px 20px rgba(0, 0, 0, 0.6)',
                textAlign: 'center',
                transform: `scale(${Math.max(0, visitSpring)})`,
                opacity: Math.min(1, Math.max(0, visitSpring)),
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: '#CBD5E1',
                  textTransform: 'uppercase',
                }}
              >
                Visita da Feira
              </span>
            </div>

            {/* Neon Arrow */}
            <div
              style={{
                transform: `scale(${Math.max(0, arrowSpring)})`,
                opacity: Math.min(1, Math.max(0, arrowSpring)),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 40,
                  fontWeight: 900,
                  color: '#EC4899',
                  textShadow: `0 0 ${16 * glowPulse}px #EC4899`,
                }}
              >
                ➔
              </span>
            </div>

            {/* Right: Cliente Real */}
            <div
              style={{
                flex: 1,
                padding: '12px 14px',
                borderRadius: 14,
                background:
                  'linear-gradient(135deg, #EC4899 0%, #DB2777 100%)',
                boxShadow: `0 8px 24px rgba(236, 72, 153, ${0.5 * glowPulse})`,
                textAlign: 'center',
                transform: `scale(${Math.max(0, clientSpring)})`,
                opacity: Math.min(1, Math.max(0, clientSpring)),
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 33,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  textTransform: 'uppercase',
                  letterSpacing: 1,
                }}
              >
                Cliente Real ✓
              </span>
            </div>
          </div>

          {/* Sub-badge: Briefing fact */}
          {frame >= 189 && (
            <div
              style={{
                padding: '8px 20px',
                borderRadius: 999,
                background: 'rgba(16, 185, 129, 0.15)',
                border: '1px solid rgba(16, 185, 129, 0.5)',
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 700,
                  color: '#34D399',
                }}
              >
                Transforme visita em cliente
              </span>
            </div>
          )}
        </div>
      )}
    </AbsoluteFill>
  );
};
