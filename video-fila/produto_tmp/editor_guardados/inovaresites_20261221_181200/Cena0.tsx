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

export const Cena0: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Background zoom motion (1.05 -> 1.22)
  const bgScale = interpolate(frame, [0, 177], [1.05, 1.22], {
    extrapolateRight: 'clamp',
  });

  // Ambient glow pulse
  const glowPulse = Math.sin(frame / 12) * 0.15 + 0.85;

  // Staggered springs for elements
  const badgeSpring = spring({
    frame: frame - 8,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  const hookBadgeSpring = spring({
    frame: frame - 45, // ~1.5s
    fps,
    config: {damping: 14, stiffness: 120},
  });

  // Part 1 typography animations (0 - 2.4s, frames 0 - 72)
  const part1Fade = interpolate(frame, [65, 75], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const part1Scale = interpolate(frame, [65, 75], [1, 0.9], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const t1Spring = spring({
    frame: frame - 10,
    fps,
    config: {damping: 12, stiffness: 100},
  });
  const t2Spring = spring({
    frame: frame - 28,
    fps,
    config: {damping: 12, stiffness: 100},
  });
  const t3Spring = spring({
    frame: frame - 50, // "na feira"
    fps,
    config: {damping: 11, stiffness: 120},
  });

  // Part 2 typography animations (from 2.4s, frame 72 onwards)
  const part2Spring = spring({
    frame: frame - 72,
    fps,
    config: {damping: 13, stiffness: 110},
  });

  const p2Word1Spring = spring({
    frame: frame - 75,
    fps,
    config: {damping: 12, stiffness: 100},
  });
  const p2Word2Spring = spring({
    frame: frame - 98,
    fps,
    config: {damping: 12, stiffness: 100},
  });
  const p2Word3Spring = spring({
    frame: frame - 116, // "continuar"
    fps,
    config: {damping: 10, stiffness: 130},
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#18181B', overflow: 'hidden'}}>
      {/* Background Image with push-in */}
      <AbsoluteFill
        style={{
          transform: `scale(${bgScale})`,
          filter: 'brightness(0.32) saturate(1.2)',
        }}
      >
        <Img
          src={staticFile('img_0.jpg')}
          style={{width: '100%', height: '100%', objectFit: 'cover'}}
        />
      </AbsoluteFill>

      {/* Dynamic atmospheric gradient & lighting */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(236, 72, 153, 0.22) 0%, rgba(24, 24, 27, 0.82) 65%, rgba(10, 10, 14, 0.98) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Animated subtle grid/scanner lines */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage:
            'radial-gradient(rgba(236, 72, 153, 0.12) 1.5px, transparent 1.5px)',
          backgroundSize: '48px 48px',
          opacity: 0.6,
          pointerEvents: 'none',
        }}
      />

      {/* Top Category Badge (y = 175) */}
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
            padding: '12px 26px',
            borderRadius: 999,
            background: 'rgba(24, 24, 27, 0.92)',
            border: '1.5px solid rgba(236, 72, 153, 0.6)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.7)',
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 6,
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
            FEIRAS & EVENTOS
          </span>
        </div>
      </div>

      {/* Hook Badge "Feira sem retorno de clientes?" entering at frame 45 (y = 265) */}
      {frame >= 45 && (
        <div
          style={{
            position: 'absolute',
            top: 265,
            left: 60,
            right: 60,
            display: 'flex',
            justifyContent: 'center',
            transform: `scale(${Math.max(0, hookBadgeSpring)})`,
            opacity: Math.min(1, Math.max(0, hookBadgeSpring)),
            zIndex: 20,
          }}
        >
          <div
            style={{
              padding: '10px 24px',
              borderRadius: 16,
              background: 'rgba(236, 72, 153, 0.16)',
              border: '1.5px solid rgba(236, 72, 153, 0.5)',
              backdropFilter: 'blur(8px)',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 34,
                fontWeight: 700,
                color: '#F472B6',
                letterSpacing: 1,
              }}
            >
              Feira sem retorno de clientes?
            </span>
          </div>
        </div>
      )}

      {/* PART 1: KINETIC TYPOGRAPHY (Frames 0 - 72) */}
      {frame < 80 && (
        <div
          style={{
            position: 'absolute',
            top: 420,
            left: 60,
            right: 60,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 20,
            opacity: part1Fade,
            transform: `scale(${part1Scale})`,
            zIndex: 10,
          }}
        >
          {/* Visual Icon with pulse ring */}
          <div
            style={{
              width: 110,
              height: 110,
              borderRadius: 55,
              background:
                'linear-gradient(135deg, rgba(236, 72, 153, 0.3) 0%, rgba(24, 24, 27, 0.9) 100%)',
              border: '2px solid rgba(236, 72, 153, 0.6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `0 0 ${25 * glowPulse}px rgba(236, 72, 153, 0.5)`,
              marginBottom: 10,
            }}
          >
            <span style={{fontSize: 52}}>🤝</span>
          </div>

          <div
            style={{
              transform: `translateY(${interpolate(t1Spring, [0, 1], [40, 0])}px)`,
              opacity: Math.min(1, Math.max(0, t1Spring)),
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 54,
                fontWeight: 800,
                color: '#E4E4E7',
                letterSpacing: 1,
                lineHeight: 1.15,
              }}
            >
              VOCÊ CONHECE
            </span>
          </div>

          <div
            style={{
              transform: `translateY(${interpolate(t2Spring, [0, 1], [40, 0])}px)`,
              opacity: Math.min(1, Math.max(0, t2Spring)),
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 60,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: 1,
                lineHeight: 1.15,
              }}
            >
              MUITA GENTE
            </span>
          </div>

          <div
            style={{
              transform: `scale(${Math.max(0, t3Spring)}) translateY(${interpolate(
                t3Spring,
                [0, 1],
                [30, 0]
              )}px)`,
              opacity: Math.min(1, Math.max(0, t3Spring)),
              marginTop: 10,
            }}
          >
            <div
              style={{
                padding: '16px 40px',
                borderRadius: 20,
                background:
                  'linear-gradient(135deg, #EC4899 0%, #DB2777 100%)',
                boxShadow: '0 12px 36px rgba(236, 72, 153, 0.6)',
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 72,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  letterSpacing: 2,
                  textTransform: 'uppercase',
                }}
              >
                NA FEIRA
              </span>
            </div>
          </div>
        </div>
      )}

      {/* PART 2: KINETIC TYPOGRAPHY (Frames 72 - 177) */}
      {frame >= 70 && (
        <div
          style={{
            position: 'absolute',
            top: 400,
            left: 60,
            right: 60,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 22,
            transform: `scale(${Math.max(0, part2Spring)})`,
            opacity: Math.min(1, Math.max(0, part2Spring)),
            zIndex: 10,
          }}
        >
          {/* Animated Question Radar */}
          <div
            style={{
              width: 110,
              height: 110,
              borderRadius: 55,
              background: 'rgba(24, 24, 27, 0.95)',
              border: '2.5px solid #EC4899',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `0 0 ${30 * glowPulse}px rgba(236, 72, 153, 0.7)`,
              marginBottom: 10,
            }}
          >
            <span style={{fontSize: 56}}>❓</span>
          </div>

          <div
            style={{
              transform: `translateY(${interpolate(p2Word1Spring, [0, 1], [30, 0])}px)`,
              opacity: Math.min(1, Math.max(0, p2Word1Spring)),
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 48,
                fontWeight: 700,
                color: '#D4D4D8',
                letterSpacing: 1,
              }}
            >
              MAS COMO FAZER
            </span>
          </div>

          <div
            style={{
              transform: `translateY(${interpolate(p2Word2Spring, [0, 1], [30, 0])}px)`,
              opacity: Math.min(1, Math.max(0, p2Word2Spring)),
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 58,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: 1,
              }}
            >
              ESSA CONVERSA
            </span>
          </div>

          <div
            style={{
              transform: `scale(${Math.max(0, p2Word3Spring)})`,
              opacity: Math.min(1, Math.max(0, p2Word3Spring)),
              marginTop: 10,
            }}
          >
            <div
              style={{
                padding: '16px 42px',
                borderRadius: 22,
                background: 'rgba(236, 72, 153, 0.22)',
                border: '2.5px solid #EC4899',
                boxShadow: '0 14px 40px rgba(236, 72, 153, 0.55)',
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 70,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  letterSpacing: 3,
                  textTransform: 'uppercase',
                  textShadow: '0 0 20px rgba(236, 72, 153, 0.9)',
                }}
              >
                CONTINUAR?
              </span>
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
