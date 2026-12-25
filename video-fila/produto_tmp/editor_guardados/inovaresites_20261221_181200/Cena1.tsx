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

export const Cena1: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Subtle continuous push-in zoom on presenter
  const videoScale = interpolate(frame, [0, 246], [1.0, 1.05], {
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

  // Cards cascade entrance when dono says "vários cartões na mão" (~7.98s = frame 73)
  const card1Spring = spring({
    frame: frame - 73,
    fps,
    config: {damping: 12, stiffness: 110},
  });
  const card2Spring = spring({
    frame: frame - 83,
    fps,
    config: {damping: 12, stiffness: 110},
  });
  const card3Spring = spring({
    frame: frame - 93,
    fps,
    config: {damping: 12, stiffness: 110},
  });

  // Problem Alert entrance when dono says "sem uma forma clara de apresentar" (~9.80s = frame 127)
  const alertSpring = spring({
    frame: frame - 127,
    fps,
    config: {damping: 13, stiffness: 120},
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
          src={staticFile('dono_1.mp4')}
          muted
          style={{
            width: '1080px',
            height: '1920px',
            objectFit: 'cover',
          }}
        />
      </AbsoluteFill>

      {/* Top subtle vignette to guarantee readability of UI (strictly above y=450, leaving face clean) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 460,
          background:
            'linear-gradient(to bottom, rgba(15, 17, 23, 0.92) 0%, rgba(15, 17, 23, 0.7) 65%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Category Tag (y = 175) */}
      <div
        style={{
          position: 'absolute',
          top: 175,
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
              background: '#EF4444',
              boxShadow: '0 0 10px #EF4444',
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
            ETAPA 01 • O PROBLEMA
          </span>
        </div>
      </div>

      {/* Business Cards Stack (Frames 73 - 127) */}
      {frame >= 70 && frame < 132 && (
        <div
          style={{
            position: 'absolute',
            top: 250,
            left: 60,
            right: 60,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
            zIndex: 15,
          }}
        >
          {/* Card 1 */}
          <div
            style={{
              transform: `translateY(${interpolate(card1Spring, [0, 1], [-20, 0])}px) rotate(-2deg)`,
              opacity: Math.min(1, Math.max(0, card1Spring)),
              width: '85%',
              padding: '12px 20px',
              borderRadius: 14,
              background: 'rgba(30, 32, 40, 0.95)',
              border: '1.5px solid rgba(255, 255, 255, 0.15)',
              boxShadow: '0 8px 20px rgba(0, 0, 0, 0.6)',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <span style={{fontSize: 32}}>📇</span>
            <span
              style={{
                fontFamily,
                fontSize: 34,
                fontWeight: 700,
                color: '#E4E4E7',
              }}
            >
              Vários cartões na mão
            </span>
          </div>

          {/* Card 2 */}
          <div
            style={{
              transform: `translateY(${interpolate(card2Spring, [0, 1], [-20, 0])}px) rotate(1.5deg)`,
              opacity: Math.min(1, Math.max(0, card2Spring)),
              width: '85%',
              padding: '12px 20px',
              borderRadius: 14,
              background: 'rgba(30, 32, 40, 0.95)',
              border: '1.5px solid rgba(255, 255, 255, 0.15)',
              boxShadow: '0 8px 20px rgba(0, 0, 0, 0.6)',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <span style={{fontSize: 32}}>📇</span>
            <span
              style={{
                fontFamily,
                fontSize: 34,
                fontWeight: 700,
                color: '#E4E4E7',
              }}
            >
              Contatos acumulados da feira
            </span>
          </div>
        </div>
      )}

      {/* Problem Alert Card (From Frame 127 onwards) */}
      {frame >= 127 && (
        <div
          style={{
            position: 'absolute',
            top: 250,
            left: 60,
            right: 60,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            transform: `scale(${Math.max(0, alertSpring)})`,
            opacity: Math.min(1, Math.max(0, alertSpring)),
            zIndex: 18,
          }}
        >
          <div
            style={{
              width: '92%',
              padding: '16px 24px',
              borderRadius: 18,
              background: 'rgba(24, 24, 27, 0.96)',
              border: '2px solid rgba(239, 68, 68, 0.8)',
              boxShadow: '0 12px 32px rgba(239, 68, 68, 0.35)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 8,
              textAlign: 'center',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <span style={{fontSize: 36}}>⚠️</span>
              <span
                style={{
                  fontFamily,
                  fontSize: 36,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  textTransform: 'uppercase',
                  letterSpacing: 1,
                }}
              >
                SEM FORMA CLARA
              </span>
            </div>
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 600,
                color: '#F87171',
              }}
            >
              de apresentar o produto depois
            </span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
