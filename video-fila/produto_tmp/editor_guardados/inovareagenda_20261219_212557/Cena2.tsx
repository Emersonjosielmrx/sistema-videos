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

export const Cena2: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Transições da cena (241 frames)
  const fadeIn = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [230, 241], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = Math.min(fadeIn, fadeOut);

  // Câmera / fundo movimento contínuo
  const bgScale = interpolate(frame, [0, 241], [1.1, 1.25], {
    extrapolateRight: 'clamp',
  });

  // Movimento 3D dinâmico do Celular (quebra o molde 2D plano enlatado)
  const phoneBob = Math.sin(frame * 0.05) * 8;
  const phoneRotateY = interpolate(frame, [0, 241], [-12, -5]);
  const phoneRotateX = interpolate(frame, [0, 241], [4, 1.5]);
  const phoneRotateZ = -1.5;

  // Entrada dos balões sincronizada com a fala:
  // Mensagem 1 (Cliente): frame 15 (11.78s)
  const msg1Spring = spring({
    frame: Math.max(0, frame - 15),
    fps,
    config: {damping: 12, mass: 0.5, stiffness: 150},
  });

  // Mensagem 2 (Empresa): frame 64 (13.4s)
  // Digitando ativo de frame 42 a 63
  const isTyping1 = frame >= 42 && frame < 64;
  const msg2Spring = spring({
    frame: Math.max(0, frame - 64),
    fps,
    config: {damping: 12, mass: 0.5, stiffness: 150},
  });

  // Mensagem 3 (Cliente): frame 105 (14.8s)
  const msg3Spring = spring({
    frame: Math.max(0, frame - 105),
    fps,
    config: {damping: 12, mass: 0.5, stiffness: 150},
  });

  // Mensagem 4 (Empresa): frame 156 (16.5s)
  // Digitando ativo de frame 138 a 155
  const isTyping2 = frame >= 138 && frame < 156;
  const msg4Spring = spring({
    frame: Math.max(0, frame - 156),
    fps,
    config: {damping: 12, mass: 0.5, stiffness: 150},
  });

  // Selo externo flutuante "Sem Conflito" aos 16.5s (fora do chat)
  const badgeSuccessSpring = spring({
    frame: Math.max(0, frame - 160),
    fps,
    config: {damping: 10, mass: 0.5, stiffness: 140},
  });

  // Altura suficiente para acomodar todas as mensagens sem cortes
  const scrollOffset = 0;

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        fontFamily,
        opacity,
      }}
    >
      {/* Imagem de Fundo com Blur e Pan */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          transform: `scale(${bgScale})`,
          filter: 'blur(16px)',
        }}
      >
        <Img
          src={staticFile('img_2.jpg')}
          style={{width: '100%', height: '100%', objectFit: 'cover'}}
        />
      </div>

      {/* Véu Escuro para Máximo Contraste */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 50%, rgba(15, 23, 42, 0.88) 0%, rgba(11, 13, 19, 0.96) 80%)',
        }}
      />

      {/* Top Header Badge (y >= 150) */}
      <div
        style={{
          position: 'absolute',
          top: 168,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 30,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '8px 24px',
            borderRadius: 24,
            background: 'rgba(31, 41, 55, 0.94)',
            border: '1.5px solid rgba(245, 158, 11, 0.6)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)',
          }}
        >
          <span style={{fontSize: 28}}>💬</span>
          <span
            style={{
              fontSize: 32,
              fontWeight: 800,
              color: '#F9FAFB',
              letterSpacing: 1.2,
              textTransform: 'uppercase',
            }}
          >
            Como Funciona • IA no WhatsApp
          </span>
        </div>
      </div>

      {/* 3D Celular Mockup (Largura 840px >= 75%, y 230 a 1370) */}
      <div
        style={{
          position: 'absolute',
          top: 230,
          left: 120,
          width: 840,
          height: 1140,
          perspective: 1200,
          zIndex: 20,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            transform: `rotateY(${phoneRotateY}deg) rotateX(${phoneRotateX}deg) rotateZ(${phoneRotateZ}deg) translateY(${phoneBob}px)`,
            transformStyle: 'preserve-3d',
            background: '#111827',
            borderRadius: 44,
            border: '4px solid #374151',
            boxShadow:
              '0 35px 85px rgba(0, 0, 0, 0.9), 0 0 45px rgba(245, 158, 11, 0.18)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* WhatsApp Header */}
          <div
            style={{
              height: 110,
              background: '#1F2937',
              borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 24px',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
              {/* Avatar IA */}
              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #F59E0B, #D97706)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 28,
                  fontWeight: 900,
                  color: '#121216',
                  boxShadow: '0 4px 12px rgba(245, 158, 11, 0.4)',
                }}
              >
                IA
              </div>
              <div style={{display: 'flex', flexDirection: 'column'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                  <span
                    style={{fontSize: 34, fontWeight: 800, color: '#FFFFFF'}}
                  >
                    Inovare Agenda
                  </span>
                  <span
                    style={{fontSize: 22, color: '#22C55E', fontWeight: 900}}
                  >
                    ✓
                  </span>
                </div>
                <span
                  style={{fontSize: 32, color: '#10B981', fontWeight: 600}}
                >
                  Online • Agendamento IA
                </span>
              </div>
            </div>

            {/* Selo Pequeno Simulação (Obrigatório) */}
            <div
              style={{
                background: 'rgba(255, 255, 255, 0.12)',
                padding: '4px 12px',
                borderRadius: 8,
                fontSize: 32,
                fontWeight: 700,
                color: '#9CA3AF',
                letterSpacing: 0.5,
              }}
            >
              Simulação
            </div>
          </div>

          {/* WhatsApp Chat Body */}
          <div
            style={{
              flex: 1,
              background: '#0B141A',
              padding: '24px 24px',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Selo Gráfico Flutuante de Confirmação Sem Conflito (Fora dos balões) */}
            {frame >= 160 && (
              <div
                style={{
                  position: 'absolute',
                  top: 14,
                  left: 24,
                  right: 24,
                  zIndex: 25,
                  display: 'flex',
                  justifyContent: 'center',
                  transform: `scale(${badgeSuccessSpring})`,
                  opacity: Math.min(1, Math.max(0, (frame - 159) / 6)),
                }}
              >
                <div
                  style={{
                    background: 'rgba(5, 46, 22, 0.94)',
                    border: '1.5px solid #22C55E',
                    padding: '8px 20px',
                    borderRadius: 20,
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.7), 0 0 15px rgba(34, 197, 94, 0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <span style={{fontSize: 24}}>⚡</span>
                  <span
                    style={{
                      fontSize: 30,
                      fontWeight: 800,
                      color: '#4ADE80',
                      letterSpacing: 0.5,
                    }}
                  >
                    Horário Bloqueado Sem Conflito
                  </span>
                </div>
              </div>
            )}

            {/* Mensagens animadas com scroll suave */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
                transform: `translateY(${scrollOffset}px)`,
                transition: 'transform 0.2s ease-out',
                marginTop: frame >= 160 ? 40 : 0,
              }}
            >
              {/* Balão 1: Cliente */}
              {frame >= 15 && (
                <div
                  style={{
                    alignSelf: 'flex-start',
                    maxWidth: '82%',
                    background: '#202C33',
                    borderRadius: '18px 18px 18px 4px',
                    padding: '16px 22px',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
                    transform: `scale(${msg1Spring})`,
                    transformOrigin: 'bottom left',
                  }}
                >
                  <p
                    style={{
                      margin: 0,
                      fontSize: 34,
                      fontWeight: 600,
                      color: '#E9EDEF',
                      lineHeight: 1.3,
                    }}
                  >
                    Tem horário disponível amanhã às 14h?
                  </p>
                  <div
                    style={{
                      textAlign: 'right',
                      marginTop: 4,
                      fontSize: 32,
                      color: '#8696A0',
                    }}
                  >
                    13:58 ✓✓
                  </div>
                </div>
              )}

              {/* Digitando 1 */}
              {isTyping1 && (
                <div
                  style={{
                    alignSelf: 'flex-end',
                    background: '#005C4B',
                    borderRadius: 18,
                    padding: '10px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <span
                    style={{fontSize: 32, fontWeight: 700, color: '#E9EDEF'}}
                  >
                    IA digitando...
                  </span>
                  <span style={{fontSize: 26}}>⚡</span>
                </div>
              )}

              {/* Balão 2: Empresa (IA) */}
              {frame >= 64 && (
                <div
                  style={{
                    alignSelf: 'flex-end',
                    maxWidth: '88%',
                    background: '#005C4B',
                    borderRadius: '18px 18px 4px 18px',
                    padding: '16px 22px',
                    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.4)',
                    borderLeft: '4px solid #F59E0B',
                    transform: `scale(${msg2Spring})`,
                    transformOrigin: 'bottom right',
                  }}
                >
                  <p
                    style={{
                      margin: 0,
                      fontSize: 34,
                      fontWeight: 600,
                      color: '#E9EDEF',
                      lineHeight: 1.3,
                    }}
                  >
                    Esse horário já foi preenchido. Tenho livre às{' '}
                    <strong style={{color: '#FDE047'}}>15h</strong> ou{' '}
                    <strong style={{color: '#FDE047'}}>16h</strong>.
                  </p>
                  <div
                    style={{
                      textAlign: 'right',
                      marginTop: 4,
                      fontSize: 32,
                      color: '#8696A0',
                    }}
                  >
                    13:59
                  </div>
                </div>
              )}

              {/* Balão 3: Cliente */}
              {frame >= 105 && (
                <div
                  style={{
                    alignSelf: 'flex-start',
                    maxWidth: '82%',
                    background: '#202C33',
                    borderRadius: '18px 18px 18px 4px',
                    padding: '16px 22px',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
                    transform: `scale(${msg3Spring})`,
                    transformOrigin: 'bottom left',
                  }}
                >
                  <p
                    style={{
                      margin: 0,
                      fontSize: 34,
                      fontWeight: 600,
                      color: '#E9EDEF',
                      lineHeight: 1.3,
                    }}
                  >
                    Pode ser às 15h, por favor.
                  </p>
                  <div
                    style={{
                      textAlign: 'right',
                      marginTop: 4,
                      fontSize: 32,
                      color: '#8696A0',
                    }}
                  >
                    14:00 ✓✓
                  </div>
                </div>
              )}

              {/* Digitando 2 */}
              {isTyping2 && (
                <div
                  style={{
                    alignSelf: 'flex-end',
                    background: '#005C4B',
                    borderRadius: 18,
                    padding: '10px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <span
                    style={{fontSize: 32, fontWeight: 700, color: '#E9EDEF'}}
                  >
                    Confirmando na agenda...
                  </span>
                  <span style={{fontSize: 26}}>📅</span>
                </div>
              )}

              {/* Balão 4: Empresa (IA - Resposta Humanizada e Elegante) */}
              {frame >= 156 && (
                <div
                  style={{
                    alignSelf: 'flex-end',
                    maxWidth: '88%',
                    background: '#005C4B',
                    borderRadius: '18px 18px 4px 18px',
                    padding: '16px 22px',
                    boxShadow:
                      '0 6px 18px rgba(0, 0, 0, 0.5), 0 0 20px rgba(34, 197, 94, 0.25)',
                    borderLeft: '4px solid #22C55E',
                    transform: `scale(${msg4Spring})`,
                    transformOrigin: 'bottom right',
                  }}
                >
                  <p
                    style={{
                      margin: 0,
                      fontSize: 34,
                      fontWeight: 600,
                      color: '#FFFFFF',
                      lineHeight: 1.35,
                    }}
                  >
                    Perfeito! Seu horário está confirmado para amanhã às{' '}
                    <strong style={{color: '#86EFAC'}}>15h</strong>.
                  </p>
                  <div
                    style={{
                      textAlign: 'right',
                      marginTop: 4,
                      fontSize: 32,
                      color: '#8696A0',
                    }}
                  >
                    14:00 ✓✓
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
