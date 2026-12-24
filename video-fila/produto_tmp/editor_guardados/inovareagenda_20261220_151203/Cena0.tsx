import React from 'react';
import {
  interpolate,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

interface Props {
  fontFamily: string;
}

export const Cena0: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Ken Burns zoom contínuo com push-in de ~10% (1.05 -> 1.16)
  const bgScale = interpolate(frame, [0, 124], [1.05, 1.16], {
    extrapolateRight: 'clamp',
  });
  const bgTranslateY = interpolate(frame, [0, 124], [0, -35], {
    extrapolateRight: 'clamp',
  });

  // Badge inicial entra imediatamente no frame 0
  const badgeSpring = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  // Título e Pergunta de Gancho: entram imediatamente no frame 0
  const titleSpring = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 130},
  });

  // Card de notificação WhatsApp entra imediatamente no frame 0 (0.0s)
  const cardSpring = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 120},
  });

  // Status de prejuízo entra aos ~1.0s (frame 30)
  const alertSpring = spring({
    frame: frame - 30,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // Micro-movimento contínuo de flutuação e pulso (evita congelamento entre q02 e q03)
  const floatY = Math.sin(frame * 0.08) * 8;
  const cardPulse = 1 + Math.sin(frame * 0.1) * 0.018;
  const alertPulse = 1 + Math.sin((frame - 30) * 0.14) * 0.02;

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        backgroundColor: '#0F172A',
        fontFamily,
      }}
    >
      {/* Vídeo de fundo com movimento real de atendimento e Ken Burns contínuo de 10% */}
      <div
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          transform: `scale(${bgScale}) translateY(${bgTranslateY}px)`,
          transformOrigin: 'center center',
        }}
      >
        <OffthreadVideo
          src={staticFile('video_2.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
        {/* Véu gradiente escuro de alto contraste para destacar a tipografia */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(15,23,42,0.88) 0%, rgba(15,23,42,0.68) 35%, rgba(15,23,42,0.92) 80%, rgba(15,23,42,0.98) 100%)',
          }}
        />
      </div>

      {/* Badge de Alerta Superior (y >= 150) */}
      <div
        style={{
          position: 'absolute',
          top: 165,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${badgeSpring})`,
          opacity: Math.min(1, badgeSpring),
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 28px',
            borderRadius: 999,
            backgroundColor: 'rgba(245, 158, 11, 0.18)',
            border: '2px solid #F59E0B',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <span style={{fontSize: 28}}>⚠️</span>
          <span
            style={{
              fontSize: 32,
              fontWeight: 900,
              color: '#F59E0B',
              letterSpacing: 1.5,
              textTransform: 'uppercase',
            }}
          >
            BARBEARIAS & SALÕES
          </span>
        </div>
      </div>

      {/* Tipografia Cinética de Impacto: Gancho Imediato no Frame 0 (Alto Contraste e Pergunta Completa) */}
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
          zIndex: 25,
          transform: `scale(${titleSpring})`,
          opacity: Math.min(1, titleSpring),
        }}
      >
        {/* Linha 1: PERDENDO CLIENTE (com destaque de alto contraste imediato) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            flexWrap: 'wrap',
          }}
        >
          <span
            style={{
              fontSize: 74,
              fontWeight: 900,
              color: '#FFFFFF',
              lineHeight: 1.05,
              textTransform: 'uppercase',
              textShadow:
                '0 4px 18px rgba(0,0,0,0.95), 0 2px 4px rgba(0,0,0,0.85)',
            }}
          >
            PERDENDO
          </span>
          <div
            style={{
              backgroundColor: '#F59E0B',
              padding: '4px 24px',
              borderRadius: 16,
              boxShadow: '0 10px 32px rgba(245, 158, 11, 0.5)',
            }}
          >
            <span
              style={{
                fontSize: 74,
                fontWeight: 900,
                color: '#121216',
                lineHeight: 1.05,
                textTransform: 'uppercase',
                letterSpacing: 1,
              }}
            >
              CLIENTE
            </span>
          </div>
        </div>

        {/* Linha 2: QUE PEDE PARA TROCAR O DIA? (Sem ponto de interrogação no meio) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            flexWrap: 'wrap',
          }}
        >
          <span
            style={{
              fontSize: 38,
              fontWeight: 800,
              color: '#E2E8F0',
              textTransform: 'uppercase',
              letterSpacing: 2,
              textShadow: '0 3px 12px rgba(0,0,0,0.9)',
            }}
          >
            QUE PEDE PARA
          </span>
          <div
            style={{
              padding: '6px 22px',
              borderRadius: 14,
              backgroundColor: 'rgba(31, 41, 55, 0.92)',
              border: '2px solid rgba(245, 158, 11, 0.6)',
              boxShadow: '0 6px 20px rgba(0, 0, 0, 0.6)',
            }}
          >
            <span
              style={{
                fontSize: 42,
                fontWeight: 900,
                color: '#F59E0B',
                textTransform: 'uppercase',
                letterSpacing: 1,
              }}
            >
              TROCAR O DIA?
            </span>
          </div>
        </div>
      </div>

      {/* Card Flutuante de Simulação de Notificação WhatsApp (Imediato no Frame 0) */}
      <div
        style={{
          position: 'absolute',
          top: 440,
          left: 60,
          right: 60,
          transform: `translateY(${
            interpolate(cardSpring, [0, 1], [60, 0]) + floatY
          }px) scale(${cardPulse})`,
          opacity: Math.min(1, cardSpring),
          zIndex: 30,
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(15, 23, 42, 0.94)',
            border: '2px solid rgba(245, 158, 11, 0.35)',
            borderRadius: 28,
            padding: '24px 28px',
            boxShadow:
              '0 20px 50px rgba(0, 0, 0, 0.8), 0 0 30px rgba(245, 158, 11, 0.15)',
            backdropFilter: 'blur(12px)',
          }}
        >
          {/* Header da notificação */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingBottom: 16,
              borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
              marginBottom: 16,
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  backgroundColor: '#25D366',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(37, 211, 102, 0.35)',
                }}
              >
                {/* WhatsApp SVG Icon */}
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </div>
              <div>
                <div
                  style={{
                    fontSize: 34,
                    fontWeight: 800,
                    color: '#FFFFFF',
                  }}
                >
                  WhatsApp • Remarcação
                </div>
                <div
                  style={{
                    fontSize: 32,
                    color: '#94A3B8',
                    fontWeight: 600,
                  }}
                >
                  Notificação recebida
                </div>
              </div>
            </div>
            <span
              style={{
                fontSize: 32,
                color: '#94A3B8',
                fontWeight: 600,
              }}
            >
              Agora
            </span>
          </div>

          {/* Mensagem do cliente */}
          <div
            style={{
              backgroundColor: 'rgba(30, 41, 59, 0.85)',
              padding: '18px 22px',
              borderRadius: 18,
              borderLeft: '4px solid #F59E0B',
              marginBottom: 16,
            }}
          >
            <div
              style={{
                fontSize: 32,
                fontWeight: 800,
                color: '#F59E0B',
                marginBottom: 6,
              }}
            >
              João Carlos (Cliente)
            </div>
            <div
              style={{
                fontSize: 34,
                fontWeight: 600,
                color: '#FFFFFF',
                lineHeight: 1.3,
              }}
            >
              "Opa, preciso remarcar meu corte de hoje das 14h pra outro dia... Tem horário?"
            </div>
          </div>

          {/* Alerta de prejuízo perfeitamente alinhado e contido no card */}
          {frame >= 30 && (
            <div
              style={{
                boxSizing: 'border-box',
                width: '100%',
                maxWidth: '100%',
                transform: `translateY(${interpolate(
                  alertSpring,
                  [0, 1],
                  [16, 0]
                )}px) scale(${alertPulse})`,
                opacity: Math.min(1, alertSpring),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
                padding: '12px 20px',
                borderRadius: 16,
                backgroundColor: 'rgba(239, 68, 68, 0.22)',
                border: '1.5px solid #EF4444',
                overflow: 'hidden',
              }}
            >
              <span style={{fontSize: 32, flexShrink: 0}}>❌</span>
              <span
                style={{
                  fontSize: 32,
                  fontWeight: 800,
                  color: '#FCA5A5',
                  letterSpacing: 0.3,
                  whiteSpace: 'nowrap',
                }}
              >
                Horário vago • Prejuízo no faturamento
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
