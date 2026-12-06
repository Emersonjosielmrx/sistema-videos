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

import {loadFont} from '@remotion/google-fonts/Montserrat';

const {fontFamily} = loadFont();

export const Cena0Pergunta: React.FC<{
  foto: string;
  fala: string;
  corMarca: string;
}> = ({foto, fala, corMarca}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Motion for background image: smooth Ken Burns zoom and slight pan
  const scale = interpolate(frame, [0, 170], [1.04, 1.18], {
    extrapolateRight: 'clamp',
  });
  const translateY = interpolate(frame, [0, 170], [0, -20], {
    extrapolateRight: 'clamp',
  });

  // Top Hook Badge animation
  const badgeSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.8 },
  });
  const badgeY = interpolate(badgeSpring, [0, 1], [-60, 0]);

  // Main Card Animation (spring entrance at ~0.3s / frame 10)
  const cardSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 12, mass: 0.9 },
  });
  const cardScale = interpolate(cardSpring, [0, 1], [0.85, 1]);
  const cardOpacity = interpolate(cardSpring, [0, 1], [0, 1]);
  const cardY = interpolate(cardSpring, [0, 1], [40, 0]);

  // Highlight pulse animation
  const pulse = Math.sin(frame / 12) * 0.05 + 1;

  // Words timing highlight inside scene
  // "histórico" starts at 1.304s (frame 39)
  const isHistoricoActive = frame >= 39;
  const historicoSpring = spring({
    frame: frame - 39,
    fps,
    config: { damping: 12 },
  });
  const historicoScale = isHistoricoActive ? interpolate(historicoSpring, [0, 1], [0.9, 1]) : 1;

  return (
    <AbsoluteFill style={{ backgroundColor: '#0F172A', overflow: 'hidden' }}>
      {/* Background Image with Ken Burns */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          transform: `scale(${scale}) translateY(${translateY}px)`,
        }}
      >
        <Img
          src={staticFile(foto)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      {/* Dark Vignette & Gradient Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 50% 40%, rgba(15, 23, 42, 0.65) 0%, rgba(15, 23, 42, 0.94) 85%)`,
        }}
      />

      {/* Top Hook Badge (Gancho Tela) */}
      <div
        style={{
          position: 'absolute',
          top: 160,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `translateY(${badgeY}px)`,
          opacity: badgeSpring,
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '10px 24px',
            borderRadius: 30,
            backgroundColor: corMarca,
            boxShadow: `0 8px 24px rgba(2, 132, 199, 0.4), 0 0 15px rgba(2, 132, 199, 0.6)`,
            border: '1.5px solid rgba(255, 255, 255, 0.3)',
          }}
        >
          <span style={{ fontSize: 24, lineHeight: 1 }}>📌</span>
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: 0.5,
              textTransform: 'uppercase',
            }}
          >
            Histórico do cliente organizado
          </span>
        </div>
      </div>

      {/* Main Kinetic Content & Question Card */}
      <div
        style={{
          position: 'absolute',
          top: 260,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 32,
          zIndex: 20,
        }}
      >
        {/* Kinetic Title */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 12,
          }}
        >
          <div
            style={{
              fontFamily,
              fontSize: 36,
              fontWeight: 700,
              color: '#94A3B8',
              letterSpacing: 2,
              textTransform: 'uppercase',
            }}
          >
            DÚVIDA DO CLIENTE
          </div>

          <div
            style={{
              fontFamily,
              fontSize: 54,
              fontWeight: 900,
              color: '#FFFFFF',
              lineHeight: 1.15,
              maxWidth: 900,
              textShadow: '0 4px 20px rgba(0,0,0,0.8)',
            }}
          >
            GUARDA O{' '}
            <span
              style={{
                display: 'inline-block',
                backgroundColor: corMarca,
                color: '#FFFFFF',
                padding: '4px 16px',
                borderRadius: 14,
                transform: `scale(${historicoScale})`,
                boxShadow: `0 4px 20px ${corMarca}88`,
              }}
            >
              HISTÓRICO
            </span>{' '}
            COMPLETO?
          </div>
        </div>

        {/* WhatsApp Chat Simulation Card */}
        {cardSpring > 0.01 && (
          <div
            style={{
              width: '100%',
              maxWidth: 880,
              backgroundColor: '#1E293B',
              borderRadius: 24,
              padding: 24,
              border: '1.5px solid rgba(255, 255, 255, 0.15)',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7)',
              transform: `scale(${cardScale}) translateY(${cardY}px)`,
              opacity: cardOpacity,
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            {/* Contact Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                paddingBottom: 16,
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: '50%',
                  backgroundColor: '#0284C7',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 28,
                  fontWeight: 'bold',
                  color: '#FFFFFF',
                  boxShadow: '0 4px 12px rgba(2, 132, 199, 0.4)',
                }}
              >
                👤
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span
                  style={{
                    fontFamily,
                    fontSize: 34,
                    fontWeight: 800,
                    color: '#F8FAFC',
                  }}
                >
                  Cliente Interessado
                </span>
                <span
                  style={{
                    fontFamily,
                    fontSize: 26,
                    color: '#22C55E',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      backgroundColor: '#22C55E',
                      boxShadow: '0 0 8px #22C55E',
                    }}
                  />
                  Online no Chatwoot
                </span>
              </div>
            </div>

            {/* Chat Message Bubble */}
            <div
              style={{
                backgroundColor: '#0F172A',
                borderLeft: `5px solid ${corMarca}`,
                borderRadius: '0px 18px 18px 18px',
                padding: '20px 24px',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 38,
                  fontWeight: 700,
                  color: '#FFFFFF',
                  lineHeight: 1.3,
                }}
              >
                "O sistema guarda o histórico completo de cada contato que fala conosco?"
              </span>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <span
                  style={{
                    fontFamily,
                    fontSize: 22,
                    color: '#64748B',
                  }}
                >
                  09:41
                </span>
                <span style={{ fontSize: 18, color: corMarca }}>✓✓</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Decorative accent graphics */}
      <div
        style={{
          position: 'absolute',
          bottom: 420,
          right: -40,
          width: 250,
          height: 250,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${corMarca}44 0%, transparent 70%)`,
          transform: `scale(${pulse})`,
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
