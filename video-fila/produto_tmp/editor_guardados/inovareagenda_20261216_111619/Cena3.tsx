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

export const Cena3: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Enquadramento dinâmico com zoom digital sutil alternando o plano para sustentar retenção
  const baseScale = interpolate(frame, [0, 187], [1.08, 1.13], {
    extrapolateRight: 'clamp',
  });
  // Punch-in adicional suave no momento do comparativo financeiro (frame >= 188)
  const financePunch = interpolate(frame, [188, 205], [0, 0.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const videoScale = baseScale + financePunch;

  // Badge topo: O Resultado
  const badgeSpring = spring({
    frame: frame - 3,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  // Fase 1: "Atendimento sem interrupção" aos 21.5s (local frame 18)
  const phase1Spring = spring({
    frame: frame - 18,
    fps,
    config: {damping: 13, stiffness: 130},
  });

  // Fase 2: "Funciona 24 horas" aos 23.6s (local frame 80)
  const isPhase2 = frame >= 80 && frame < 188;
  const phase2Spring = spring({
    frame: frame - 80,
    fps,
    config: {damping: 13, stiffness: 130},
  });

  // Pulso contínuo do status 24h
  const dotPulse =
    frame >= 80 ? 1 + Math.sin((frame - 80) * 0.2) * 0.25 : 1;

  // Fase 3: Comparativo de Custo aos 27.2s (local frame 188)
  const isPhase3 = frame >= 188;
  const phase3Spring = spring({
    frame: frame - 188,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // Transição de saída suave nos últimos 8 frames
  const exitOpacity = interpolate(frame, [238, 246], [1, 0], {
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
      {/* Vídeo do dono com variedade de plano e punch-in no resultado financeiro */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${videoScale})`,
          transformOrigin: '50% 45%',
        }}
      >
        <OffthreadVideo
          src={staticFile('dono_3.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      {/* Degradê superior escuro protetor de legibilidade */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 490,
          background:
            'linear-gradient(180deg, rgba(15, 23, 42, 0.94) 0%, rgba(15, 23, 42, 0.7) 70%, rgba(15, 23, 42, 0) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Topo Seguro (y=165 a 215): Badge Contextual */}
      <div
        style={{
          position: 'absolute',
          top: 165,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          opacity: badgeSpring,
          transform: `translateY(${(1 - badgeSpring) * -20}px)`,
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 24px',
            borderRadius: 999,
            backgroundColor: 'rgba(15, 23, 42, 0.94)',
            border: '2px solid rgba(245, 158, 11, 0.6)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.75)',
          }}
        >
          <span style={{fontSize: 32}}>⭐</span>
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: '#F59E0B',
              letterSpacing: 1.5,
              textTransform: 'uppercase',
            }}
          >
            O Resultado • Eficiência Total
          </span>
        </div>
      </div>

      {/* Bloco Focal Único (y=235 a 360) — Alterna de acordo com o momento da fala */}

      {/* Fase 1: Atendimento sem interrupção (local frames 16 a 79) */}
      {frame >= 16 && !isPhase2 && !isPhase3 && (
        <div
          style={{
            position: 'absolute',
            top: 235,
            left: 60,
            right: 60,
            display: 'flex',
            justifyContent: 'center',
            opacity: phase1Spring,
            transform: `scale(${interpolate(phase1Spring, [0, 1], [0.9, 1])}) translateY(${(1 - phase1Spring) * 15}px)`,
            zIndex: 10,
          }}
        >
          <div
            style={{
              padding: '14px 34px',
              borderRadius: 20,
              backgroundColor: 'rgba(15, 23, 42, 0.96)',
              border: '2px solid rgba(245, 158, 11, 0.55)',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.75)',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 42,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: 0.5,
                textTransform: 'uppercase',
              }}
            >
              ✂️ ATENDIMENTO SEM INTERRUPÇÃO
            </span>
          </div>
        </div>
      )}

      {/* Fase 2: Funciona 24 Horas (local frames 80 a 187) */}
      {isPhase2 && (
        <div
          style={{
            position: 'absolute',
            top: 235,
            left: 60,
            right: 60,
            display: 'flex',
            justifyContent: 'center',
            opacity: phase2Spring,
            transform: `scale(${interpolate(phase2Spring, [0, 1], [0.9, 1])}) translateY(${(1 - phase2Spring) * 15}px)`,
            zIndex: 10,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              padding: '14px 32px',
              borderRadius: 20,
              backgroundColor: 'rgba(15, 23, 42, 0.96)',
              border: '2px solid #22C55E',
              boxShadow: '0 8px 26px rgba(34, 197, 94, 0.35)',
            }}
          >
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: '50%',
                backgroundColor: '#22C55E',
                boxShadow: '0 0 14px #22C55E',
                transform: `scale(${dotPulse})`,
              }}
            />
            <span
              style={{
                fontFamily,
                fontSize: 36,
                fontWeight: 900,
                color: '#F1F5F9',
                letterSpacing: 0.5,
              }}
            >
              AGENDA FUNCIONA 24 HORAS
            </span>
          </div>
        </div>
      )}

      {/* Fase 3: Comparativo de Custo Redesenhado no Padrão SaaS (local frames 188 a 245) */}
      {isPhase3 && (
        <div
          style={{
            position: 'absolute',
            top: 232,
            left: 60,
            right: 60,
            display: 'flex',
            justifyContent: 'center',
            gap: 20,
            opacity: phase3Spring,
            transform: `scale(${interpolate(phase3Spring, [0, 1], [0.88, 1])}) translateY(${(1 - phase3Spring) * 15}px)`,
            zIndex: 10,
          }}
        >
          {/* Card Esquerda: Recepção Humana (padrão SaaS neutro fosco) */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '16px 20px',
              borderRadius: 20,
              backgroundColor: 'rgba(15, 23, 42, 0.96)',
              border: '1.5px solid rgba(148, 163, 184, 0.35)',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.75)',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 700,
                color: '#94A3B8',
                marginBottom: 6,
              }}
            >
              Recepção Humana
            </span>
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: 6,
                padding: '4px 14px',
                borderRadius: 12,
                backgroundColor: 'rgba(239, 68, 68, 0.16)',
                border: '1px solid rgba(239, 68, 68, 0.4)',
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 36,
                  fontWeight: 900,
                  color: '#FFFFFF',
                }}
              >
                R$ 2.500
              </span>
              <span
                style={{
                  fontFamily,
                  fontSize: 28,
                  fontWeight: 600,
                  color: '#FCA5A5',
                }}
              >
                /mês
              </span>
            </div>
          </div>

          {/* Card Direita: Agenda IA 24h (destaque premium SaaS) */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '16px 20px',
              borderRadius: 20,
              background:
                'linear-gradient(135deg, rgba(245, 158, 11, 0.22) 0%, rgba(217, 119, 6, 0.32) 100%)',
              backgroundColor: 'rgba(15, 23, 42, 0.96)',
              border: '2px solid #F59E0B',
              boxShadow:
                '0 10px 30px rgba(245, 158, 11, 0.35), 0 0 20px rgba(245, 158, 11, 0.2)',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 800,
                color: '#FDE68A',
                marginBottom: 6,
              }}
            >
              Agenda IA 24h
            </span>
            <div
              style={{
                padding: '4px 14px',
                borderRadius: 12,
                backgroundColor: 'rgba(245, 158, 11, 0.3)',
                border: '1px solid rgba(245, 158, 11, 0.6)',
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 36,
                  fontWeight: 900,
                  color: '#FBBF24',
                }}
              >
                A partir de R$ 199
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
