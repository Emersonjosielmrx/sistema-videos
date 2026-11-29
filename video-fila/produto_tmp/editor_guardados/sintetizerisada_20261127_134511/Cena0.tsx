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

  // Movimento de câmera contínuo (push-in suave)
  const bgScale = interpolate(frame, [0, 180], [1.06, 1.20], {
    extrapolateRight: 'clamp',
  });
  const bgTranslateY = interpolate(frame, [0, 180], [0, -30], {
    extrapolateRight: 'clamp',
  });

  // Microinterações temporais dinâmicas:
  // Primeira mensagem aos 0.5s (frame 15)
  // Segunda mensagem aos 1.8s (frame 54)
  // Alerta de conflito aos 3.2s (frame 96) quando a locução crava a pergunta
  const phoneEntrance = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  const card1Entrance = spring({
    frame: frame - 15,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  const card2Entrance = spring({
    frame: frame - 54,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  const conflictAlertEntrance = spring({
    frame: frame - 96,
    fps,
    config: {damping: 10, stiffness: 160},
  });

  const title2Entrance = spring({
    frame: frame - 96,
    fps,
    config: {damping: 13, stiffness: 130},
  });

  // Pulso e glow contínuo do alerta de conflito para sustentar tensão
  const alertPulse = 1 + Math.sin(frame * 0.22) * 0.04;
  const alertGlow = 0.45 + Math.sin(frame * 0.22) * 0.25;
  const alertBlur = 15 + Math.sin(frame * 0.22) * 10;

  // Flutuação suave do celular mockup
  const floatY = Math.sin(frame * 0.07) * 8;

  // Transição do título inicial para a pergunta final
  const title1Opacity = interpolate(frame, [90, 100], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#0B0D13', overflow: 'hidden'}}>
      {/* Imagem de Fundo com Movimento */}
      <AbsoluteFill
        style={{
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
            filter: 'brightness(0.72) saturate(1.25) contrast(1.05)',
          }}
        />
      </AbsoluteFill>

      {/* Gradiente Contextual Sutil de Profundidade e Contraste */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(255, 169, 77, 0.12) 0%, rgba(15, 23, 42, 0.65) 55%, rgba(11, 13, 19, 0.94) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Barra de Gancho Superior (Safe Zone y >= 160) */}
      <div
        style={{
          position: 'absolute',
          top: 165,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 30,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 24px',
            backgroundColor: '#0F172A',
            border: '1.5px solid rgba(255, 169, 77, 0.45)',
            borderRadius: 999,
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.7)',
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              backgroundColor: '#FFA94D',
              boxShadow: '0 0 12px #FFA94D',
              transform: `scale(${1 + Math.sin(frame * 0.2) * 0.3})`,
            }}
          />
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: '#FFA94D',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}
          >
            Agenda IA • Conflito de Horário
          </span>
        </div>
      </div>

      {/* Título Cinético Superior (y: 250 a 480) */}
      <div
        style={{
          position: 'absolute',
          top: 250,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          zIndex: 25,
        }}
      >
        {/* Título Fase 1 (0.0s a 3.2s) */}
        {frame < 105 && (
          <div
            style={{
              opacity: title1Opacity,
              transform: `translateY(${interpolate(frame, [0, 15], [20, 0], {
                extrapolateRight: 'clamp',
              })}px)`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <div
              style={{
                fontFamily,
                fontSize: 50,
                fontWeight: 900,
                color: '#FFFFFF',
                lineHeight: 1.15,
                textTransform: 'uppercase',
                textShadow: '0 4px 16px rgba(0,0,0,0.9)',
                textWrap: 'balance',
              }}
            >
              Dois Clientes Pedem
            </div>
            <div
              style={{
                backgroundColor: '#FFA94D',
                color: '#1F2937',
                padding: '8px 26px',
                borderRadius: 16,
                fontFamily,
                fontSize: 54,
                fontWeight: 900,
                textTransform: 'uppercase',
                boxShadow: '0 8px 25px rgba(255, 169, 77, 0.45)',
                display: 'inline-block',
              }}
            >
              O Mesmo Horário
            </div>
          </div>
        )}

        {/* Título Fase 2 (3.3s a 5.99s) */}
        {frame >= 90 && (
          <div
            style={{
              opacity: title2Entrance,
              transform: `scale(${0.9 + title2Entrance * 0.1})`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <div
              style={{
                backgroundColor: '#0B0F19',
                border: '2px solid #EF4444',
                padding: '14px 36px',
                borderRadius: 22,
                boxShadow: '0 12px 35px rgba(239, 68, 68, 0.4)',
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 56,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  textTransform: 'uppercase',
                  textShadow: '0 4px 12px rgba(0,0,0,0.8)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                }}
              >
                <span style={{color: '#EF4444'}}>QUEM</span> FICA COM A VAGA?
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Mockup do Celular com WhatsApp em Conflito (y: 500 a 1280) */}
      <div
        style={{
          position: 'absolute',
          top: 500,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          zIndex: 20,
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 860,
            opacity: phoneEntrance,
            transform: `translateY(${(1 - phoneEntrance) * 40 + floatY}px)`,
            backgroundColor: '#0B131C',
            border: '2.5px solid rgba(255, 255, 255, 0.16)',
            borderRadius: 36,
            padding: '24px 28px',
            boxShadow:
              '0 25px 50px rgba(0, 0, 0, 0.85), 0 0 30px rgba(37, 211, 102, 0.1)',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          {/* Header do WhatsApp Mockup */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingBottom: 16,
              borderBottom: '1.5px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <div
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: '50%',
                  backgroundColor: '#25D366',
                  boxShadow: '0 0 10px #25D366',
                }}
              />
              <span
                style={{
                  fontFamily,
                  fontSize: 34,
                  fontWeight: 800,
                  color: '#FFFFFF',
                }}
              >
                WhatsApp • Agenda
              </span>
            </div>
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 700,
                color: '#94A3B8',
              }}
            >
              14:00 Hoje
            </span>
          </div>

          {/* Indicador prévio enquanto a mensagem chega aos 0.5s */}
          {frame < 15 && (
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 18px',
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                borderRadius: 16,
                alignSelf: 'flex-start',
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  backgroundColor: '#25D366',
                  transform: `scale(${1 + Math.sin(frame * 0.4) * 0.25})`,
                }}
              />
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 600,
                  color: '#94A3B8',
                }}
              >
                Mariana digitando...
              </span>
            </div>
          )}

          {/* Mensagem 1 (Mariana Costa) - Entra aos 0.5s (frame 15) */}
          {frame >= 14 && (
            <div
              style={{
                opacity: card1Entrance,
                transform: `translateX(${(1 - card1Entrance) * -40}px)`,
                backgroundColor: '#005C4B',
                borderRadius: '20px 20px 20px 4px',
                padding: '18px 24px',
                boxShadow: '0 8px 20px rgba(0, 0, 0, 0.4)',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                maxWidth: '85%',
                alignSelf: 'flex-start',
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: '#A7F3D0',
                }}
              >
                Mariana Costa
              </span>
              <div
                style={{
                  fontFamily,
                  fontSize: 34,
                  fontWeight: 700,
                  color: '#FFFFFF',
                  lineHeight: 1.25,
                }}
              >
                Tem vaga hoje às{' '}
                <span
                  style={{
                    color: '#FFA94D',
                    fontWeight: 900,
                    backgroundColor: 'rgba(0, 0, 0, 0.35)',
                    padding: '2px 8px',
                    borderRadius: 6,
                  }}
                >
                  14:00?
                </span>
              </div>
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
                    fontSize: 32,
                    fontWeight: 600,
                    color: '#D1FAE5',
                  }}
                >
                  13:59
                </span>
              </div>
            </div>
          )}

          {/* Mensagem 2 (Lucas Silva) - Entra aos 1.8s (frame 54) */}
          {frame >= 53 && (
            <div
              style={{
                opacity: card2Entrance,
                transform: `translateX(${(1 - card2Entrance) * 40}px)`,
                backgroundColor: '#005C4B',
                borderRadius: '20px 20px 4px 20px',
                padding: '18px 24px',
                boxShadow: '0 8px 20px rgba(0, 0, 0, 0.4)',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                maxWidth: '85%',
                alignSelf: 'flex-end',
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: '#A7F3D0',
                }}
              >
                Lucas Silva
              </span>
              <div
                style={{
                  fontFamily,
                  fontSize: 34,
                  fontWeight: 700,
                  color: '#FFFFFF',
                  lineHeight: 1.25,
                }}
              >
                Quero marcar hoje às{' '}
                <span
                  style={{
                    color: '#FFA94D',
                    fontWeight: 900,
                    backgroundColor: 'rgba(0, 0, 0, 0.35)',
                    padding: '2px 8px',
                    borderRadius: 6,
                  }}
                >
                  14:00!
                </span>
              </div>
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
                    fontSize: 32,
                    fontWeight: 600,
                    color: '#D1FAE5',
                  }}
                >
                  14:00
                </span>
              </div>
            </div>
          )}

          {/* Badge Central de Conflito - Entra aos 3.2s (frame 96) */}
          {frame >= 95 && (
            <div
              style={{
                opacity: conflictAlertEntrance,
                transform: `scale(${conflictAlertEntrance * alertPulse})`,
                backgroundColor: '#1E1012',
                border: '2px solid #EF4444',
                borderRadius: 20,
                padding: '16px 24px',
                boxShadow: `0 10px 30px rgba(239, 68, 68, ${alertGlow}), 0 0 ${alertBlur}px rgba(239, 68, 68, 0.45)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 16,
                marginTop: 4,
              }}
            >
              <span
                style={{
                  fontSize: 36,
                  transform: `scale(${1 + Math.sin(frame * 0.28) * 0.1})`,
                  display: 'inline-block',
                }}
              >
                ⚠️
              </span>
              <div style={{display: 'flex', flexDirection: 'column'}}>
                <span
                  style={{
                    fontFamily,
                    fontSize: 34,
                    fontWeight: 900,
                    color: '#F87171',
                    textTransform: 'uppercase',
                  }}
                >
                  Conflito Detectado
                </span>
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 700,
                    color: '#E2E8F0',
                  }}
                >
                  Dois clientes pedindo 14:00
                </span>
              </div>
            </div>
          )}

          {/* Selo Simulação Obrigatório */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              paddingTop: 8,
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '6px 18px',
                backgroundColor: 'rgba(15, 23, 42, 0.9)',
                borderRadius: 12,
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 600,
                  color: '#94A3B8',
                }}
              >
                Simulação de atendimento
              </span>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
