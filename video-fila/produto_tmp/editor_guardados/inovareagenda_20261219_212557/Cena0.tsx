import React from 'react';
import {
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Img,
} from 'remotion';

type Props = {
  fontFamily: string;
};

export const Cena0: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Background camera push-in contínuo (Ken Burns)
  const bgScale = interpolate(frame, [0, 116], [1.08, 1.25], {
    extrapolateRight: 'clamp',
  });
  const bgTranslateY = interpolate(frame, [0, 116], [0, -32], {
    extrapolateRight: 'clamp',
  });

  // Zoom contínuo na composição para garantir movimento contínuo (zero estática entre 1.94s e 3.10s)
  const containerZoom = interpolate(frame, [0, 116], [1.0, 1.05], {
    extrapolateRight: 'clamp',
  });

  // Gancho inicial punch-in (0.0s - 0.4s)
  const hookPunch = spring({
    frame,
    fps,
    config: {damping: 12, mass: 0.6, stiffness: 140},
  });

  // Card de alerta entrada com pop aos 0.3s (frame 9)
  const cardSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: {damping: 10, mass: 0.7, stiffness: 120},
  });

  // Sutil oscilação de alerta no card (shake)
  const shake =
    frame >= 10 && frame <= 28
      ? Math.sin((frame - 10) * 1.5) * 6 * (1 - (frame - 10) / 18)
      : 0;

  // Pulsação contínua de alerta (urgência visual sem parar)
  const alertPulse = 1 + Math.sin(frame * 0.22) * 0.04;
  const badgeGlow = 0.4 + Math.sin(frame * 0.25) * 0.3;

  // Kinetic text sync (words from briefing):
  // "Dois" (0.318s / frame 9) - "clientes" (0.594s / frame 18)
  // "marcaram" (1.075s / frame 32)
  // "no mesmo" (1.64s / frame 49) - "horário" (1.977s / frame 59)
  const word1Spring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: {damping: 12, mass: 0.5, stiffness: 160},
  });

  const word2Spring = spring({
    frame: Math.max(0, frame - 32),
    fps,
    config: {damping: 12, mass: 0.5, stiffness: 160},
  });

  const word3Spring = spring({
    frame: Math.max(0, frame - 52),
    fps,
    config: {damping: 11, mass: 0.6, stiffness: 140},
  });

  // Leve flutuação do texto para manter movimento ativo até a transição
  const textFloat = frame >= 59 ? Math.sin((frame - 59) * 0.12) * 4 : 0;

  // Saída suave no final
  const fadeOut = interpolate(frame, [104, 116], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        fontFamily,
        opacity: fadeOut,
      }}
    >
      {/* Background Image com Motion Pan/Push */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          transform: `scale(${bgScale}) translateY(${bgTranslateY}px)`,
          transformOrigin: 'center center',
        }}
      >
        <Img
          src={staticFile('img_0.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      {/* Overlays de Contraste e Atmosfera */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 40%, rgba(15, 23, 42, 0.72) 0%, rgba(11, 13, 19, 0.94) 85%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(15, 23, 42, 0.88) 0%, rgba(15, 23, 42, 0.3) 35%, rgba(11, 13, 19, 0.85) 75%, rgba(11, 13, 19, 0.98) 100%)',
        }}
      />

      {/* Top Header Badge (y >= 150) */}
      <div
        style={{
          position: 'absolute',
          top: 172,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          transform: `scale(${hookPunch})`,
          opacity: Math.min(1, frame / 8),
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 24px',
            borderRadius: 30,
            background: 'rgba(31, 41, 55, 0.92)',
            border: '1.5px solid rgba(245, 158, 11, 0.5)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.5)',
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              backgroundColor: '#F59E0B',
              boxShadow: '0 0 10px #F59E0B',
            }}
          />
          <span
            style={{
              fontSize: 32,
              fontWeight: 800,
              color: '#F3F4F6',
              letterSpacing: 1.5,
              textTransform: 'uppercase',
            }}
          >
            Inovare Agenda • IA
          </span>
        </div>
      </div>

      {/* Visual Hook: Card de Alerta Conflito de Horário Ampliado (Gancho 0.3s) */}
      <div
        style={{
          position: 'absolute',
          top: 275,
          left: 50,
          right: 50,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `scale(${cardSpring * containerZoom}) translateY(${shake}px)`,
          opacity: Math.min(1, Math.max(0, (frame - 7) / 6)),
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 980,
            background: 'rgba(15, 23, 42, 0.96)',
            borderRadius: 32,
            border: '2.5px solid rgba(239, 68, 68, 0.85)',
            boxShadow: `0 24px 60px rgba(0, 0, 0, 0.85), 0 0 ${25 + Math.sin(frame * 0.25) * 15}px rgba(239, 68, 68, ${badgeGlow})`,
            padding: '30px 36px',
            backdropFilter: 'blur(16px)',
          }}
        >
          {/* Card Top Header - Tarja Vermelha Viva de Alto Contraste (AAA) */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 24,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                background: 'linear-gradient(135deg, #DC2626 0%, #EF4444 100%)',
                padding: '10px 22px',
                borderRadius: 16,
                boxShadow: '0 4px 16px rgba(239, 68, 68, 0.55)',
                transform: `scale(${alertPulse})`,
                transformOrigin: 'left center',
              }}
            >
              <span style={{fontSize: 34}}>⚠️</span>
              <span
                style={{
                  fontSize: 34,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  letterSpacing: 1.2,
                  textTransform: 'uppercase',
                }}
              >
                Conflito Detectado
              </span>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                background: 'rgba(255, 255, 255, 0.1)',
                padding: '8px 16px',
                borderRadius: 12,
              }}
            >
              <span style={{fontSize: 24}}>💬</span>
              <span
                style={{
                  fontSize: 32,
                  fontWeight: 800,
                  color: '#E5E7EB',
                }}
              >
                WhatsApp
              </span>
            </div>
          </div>

          {/* Conflict Simulation Row 1 - Mariana Costa */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'rgba(31, 41, 55, 0.9)',
              padding: '20px 26px',
              borderRadius: 20,
              borderLeft: '8px solid #EF4444',
              marginBottom: 16,
              boxShadow: '0 8px 20px rgba(0,0,0,0.4)',
            }}
          >
            <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
              <span style={{fontSize: 36, fontWeight: 900, color: '#FFFFFF'}}>
                Cliente 1: Mariana Costa
              </span>
              <span style={{fontSize: 32, fontWeight: 600, color: '#9CA3AF'}}>
                Horário solicitado no WhatsApp
              </span>
            </div>
            <div
              style={{
                background: 'linear-gradient(135deg, #DC2626 0%, #EF4444 100%)',
                color: '#FFFFFF',
                padding: '12px 28px',
                borderRadius: 16,
                fontSize: 44,
                fontWeight: 900,
                letterSpacing: 1,
                boxShadow: '0 6px 18px rgba(239, 68, 68, 0.5)',
                transform: `scale(${alertPulse})`,
              }}
            >
              14:00
            </div>
          </div>

          {/* Conflict Simulation Row 2 - Lucas Ramos (Mesmo Horário!) */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'rgba(31, 41, 55, 0.9)',
              padding: '20px 26px',
              borderRadius: 20,
              borderLeft: '8px solid #F59E0B',
              boxShadow: '0 8px 20px rgba(0,0,0,0.4)',
            }}
          >
            <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
              <span style={{fontSize: 36, fontWeight: 900, color: '#FFFFFF'}}>
                Cliente 2: Lucas Ramos
              </span>
              <span style={{fontSize: 32, fontWeight: 600, color: '#FCD34D'}}>
                Mesmo horário solicitado!
              </span>
            </div>
            <div
              style={{
                background: 'linear-gradient(135deg, #DC2626 0%, #EF4444 100%)',
                color: '#FFFFFF',
                padding: '12px 28px',
                borderRadius: 16,
                fontSize: 44,
                fontWeight: 900,
                letterSpacing: 1,
                boxShadow: '0 6px 18px rgba(239, 68, 68, 0.5)',
                transform: `scale(${alertPulse})`,
              }}
            >
              14:00
            </div>
          </div>
        </div>
      </div>

      {/* Kinetic Big Typography (y=890 a y=1340) — Movimento Contínuo sem congelar */}
      <div
        style={{
          position: 'absolute',
          top: 920,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 22,
          textAlign: 'center',
          transform: `scale(${containerZoom}) translateY(${textFloat}px)`,
        }}
      >
        {/* Word 1: DOIS CLIENTES */}
        <div
          style={{
            transform: `scale(${word1Spring})`,
            opacity: Math.min(1, Math.max(0, (frame - 7) / 6)),
          }}
        >
          <span
            style={{
              fontSize: 68,
              fontWeight: 900,
              color: '#FFFFFF',
              textTransform: 'uppercase',
              letterSpacing: 2,
              textShadow: '0 6px 20px rgba(0,0,0,0.95)',
            }}
          >
            Dois Clientes
          </span>
        </div>

        {/* Word 2: MARCARAM NO */}
        {frame >= 28 && (
          <div
            style={{
              transform: `scale(${word2Spring})`,
              opacity: Math.min(1, Math.max(0, (frame - 30) / 6)),
            }}
          >
            <span
              style={{
                fontSize: 56,
                fontWeight: 800,
                color: '#E5E7EB',
                textTransform: 'uppercase',
                letterSpacing: 1.5,
                textShadow: '0 4px 16px rgba(0,0,0,0.9)',
              }}
            >
              Marcaram no
            </span>
          </div>
        )}

        {/* Word 3: MESMO HORÁRIO? (Highlighted in Amber Brand Pill) */}
        {frame >= 48 && (
          <div
            style={{
              transform: `scale(${word3Spring * (1 + Math.sin(frame * 0.15) * 0.025)})`,
              opacity: Math.min(1, Math.max(0, (frame - 50) / 6)),
              background: '#F59E0B',
              padding: '14px 40px',
              borderRadius: 24,
              boxShadow:
                '0 14px 40px rgba(245, 158, 11, 0.5), 0 6px 16px rgba(0,0,0,0.8)',
            }}
          >
            <span
              style={{
                fontSize: 70,
                fontWeight: 900,
                color: '#121216',
                textTransform: 'uppercase',
                letterSpacing: 1,
              }}
            >
              Mesmo Horário?
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
