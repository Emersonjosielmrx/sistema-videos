import React from 'react';
import {
  interpolate,
  spring,
  staticFile,
  Img,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

interface Props {
  fontFamily: string;
}

export const Cena2: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Duração da cena: ~264 frames (10.88s a 19.65s)
  // Movimento de câmera e rotação 3D contínua do celular (> 12% movimento)
  const rotY = interpolate(frame, [0, 264], [-8, 6], {
    extrapolateRight: 'clamp',
  });
  const phoneScale = interpolate(frame, [0, 264], [0.98, 1.04], {
    extrapolateRight: 'clamp',
  });
  const bgScale = interpolate(frame, [0, 264], [1.02, 1.15], {
    extrapolateRight: 'clamp',
  });

  // Entrada do celular
  const phoneEnter = spring({
    frame: frame - 2,
    fps,
    config: {damping: 14, mass: 0.8, stiffness: 120},
  });

  // Badge Superior "COMO FUNCIONA" (~frame 6)
  const badgeSpring = spring({
    frame: frame - 6,
    fps,
    config: {damping: 12, mass: 0.6, stiffness: 140},
  });

  // Mensagem 1: Cliente ("Oi! Preciso mudar meu horário de hoje.") ~frame 15 (11.37s)
  const msg1Spring = spring({
    frame: frame - 15,
    fps,
    config: {damping: 12, mass: 0.6, stiffness: 150},
  });

  // "Digitando..." 1: de frame 45 a 70
  const isTyping1 = frame >= 45 && frame < 72;

  // Mensagem 2: Empresa ("Sem problema! Tenho vaga amanhã...") ~frame 72 (13.2s)
  const msg2Spring = spring({
    frame: frame - 72,
    fps,
    config: {damping: 12, mass: 0.7, stiffness: 150},
  });

  // Mensagem 3: Cliente ("Pode ser amanhã às 15h.") ~frame 128 (15.1s)
  const msg3Spring = spring({
    frame: frame - 128,
    fps,
    config: {damping: 12, mass: 0.6, stiffness: 150},
  });

  // "Digitando..." 2: de frame 148 a 168
  const isTyping2 = frame >= 148 && frame < 168;

  // Mensagem 4: Empresa ("Perfeito! Seu horário foi reagendado...") ~frame 168 (16.5s)
  const msg4Spring = spring({
    frame: frame - 168,
    fps,
    config: {damping: 12, mass: 0.7, stiffness: 150},
  });

  // Selo "SEM CONFLITO" ~frame 200 (17.57s)
  const conflitoSpring = spring({
    frame: frame - 200,
    fps,
    config: {damping: 11, mass: 0.8, stiffness: 160},
  });

  // Animação de pontinhos do digitando
  const typingDot = Math.floor((frame % 30) / 10);

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        backgroundColor: '#0B0D13',
      }}
    >
      {/* Imagem de Fundo com Ken Burns */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          transform: `scale(${bgScale})`,
          transformOrigin: 'center center',
        }}
      >
        <Img
          src={staticFile('img_2.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.35) contrast(1.1)',
          }}
        />
      </div>

      {/* Gradiente escuro e iluminação âmbar da marca */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 45%, rgba(245, 158, 11, 0.15) 0%, rgba(15, 23, 42, 0.85) 60%, rgba(11, 13, 19, 0.98) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Topo Seguro: Badge "COMO FUNCIONA" (y=160) */}
      <div
        style={{
          position: 'absolute',
          top: 160,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 20,
        }}
      >
        <div
          style={{
            transform: `scale(${badgeSpring})`,
            opacity: interpolate(badgeSpring, [0, 1], [0, 1]),
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 28px',
            borderRadius: 999,
            background: 'rgba(31, 41, 55, 0.92)',
            border: '2px solid #F59E0B',
            boxShadow: '0 8px 24px rgba(245, 158, 11, 0.35)',
          }}
        >
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              backgroundColor: '#10B981',
              boxShadow: '0 0 10px #10B981',
            }}
          />
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: '#FBBF24',
              letterSpacing: 2,
              textTransform: 'uppercase',
            }}
          >
            Como Funciona
          </span>
        </div>
      </div>

      {/* Celular 3D com Interface de WhatsApp Realista */}
      <div
        style={{
          position: 'absolute',
          top: 240,
          left: 110,
          width: 860,
          height: 1120,
          perspective: 1200,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 10,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            transform: `scale(${phoneEnter * phoneScale}) rotateY(${rotY}deg) rotateX(4deg)`,
            opacity: interpolate(phoneEnter, [0, 1], [0, 1]),
            transformStyle: 'preserve-3d',
            borderRadius: 48,
            background: '#0B141B', // WhatsApp Dark Background
            border: '8px solid #1F2937',
            boxShadow:
              '0 30px 80px rgba(0, 0, 0, 0.9), 0 0 30px rgba(245, 158, 11, 0.2)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          {/* Header do WhatsApp */}
          <div
            style={{
              height: 115,
              background: '#1F2C34',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 24px',
              borderBottom: '1.5px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
              {/* Avatar da Agenda IA */}
              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: '50%',
                  backgroundColor: '#F59E0B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(245, 158, 11, 0.4)',
                }}
              >
                <svg
                  width="34"
                  height="34"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#121216"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </div>

              <div style={{display: 'flex', flexDirection: 'column'}}>
                <span
                  style={{
                    fontFamily,
                    fontSize: 34,
                    fontWeight: 800,
                    color: '#E9EDEF',
                  }}
                >
                  Agenda IA
                </span>
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 600,
                    color: '#25D366',
                  }}
                >
                  online 24h
                </span>
              </div>
            </div>

            {/* Selo Simulação Obrigatório */}
            <div
              style={{
                padding: '6px 16px',
                borderRadius: 8,
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 700,
                  color: '#94A3B8',
                  textTransform: 'uppercase',
                }}
              >
                Simulação
              </span>
            </div>
          </div>

          {/* Área das Mensagens com Scroll / Layout Dinâmico */}
          <div
            style={{
              flex: 1,
              padding: '24px 20px',
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
              overflow: 'hidden',
              background: '#0B141B',
            }}
          >
            {/* Mensagem 1: Cliente */}
            {frame >= 15 && (
              <div
                style={{
                  transform: `scale(${msg1Spring}) translateY(${interpolate(msg1Spring, [0, 1], [30, 0])}px)`,
                  opacity: interpolate(msg1Spring, [0, 1], [0, 1]),
                  alignSelf: 'flex-start',
                  maxWidth: '82%',
                  background: '#202C33',
                  padding: '16px 22px',
                  borderRadius: '18px 18px 18px 4px',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.4)',
                }}
              >
                <div
                  style={{
                    fontFamily,
                    fontSize: 34,
                    fontWeight: 600,
                    color: '#E9EDEF',
                    lineHeight: 1.3,
                  }}
                >
                  Oi! Preciso mudar meu horário de hoje.
                </div>
                <div
                  style={{
                    textAlign: 'right',
                    fontFamily,
                    fontSize: 32,
                    color: '#8696A0',
                    marginTop: 6,
                  }}
                >
                  14:32
                </div>
              </div>
            )}

            {/* Indicador de Digitando 1 */}
            {isTyping1 && (
              <div
                style={{
                  alignSelf: 'flex-end',
                  background: 'rgba(0, 92, 75, 0.7)',
                  padding: '12px 20px',
                  borderRadius: '18px 18px 4px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 600,
                    color: '#E9EDEF',
                  }}
                >
                  Digitando
                </span>
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 800,
                    color: '#F59E0B',
                  }}
                >
                  {typingDot === 0 ? '.' : typingDot === 1 ? '..' : '...'}
                </span>
              </div>
            )}

            {/* Mensagem 2: Empresa (Agenda IA) com contraste vibrante do WhatsApp e selo de IA */}
            {frame >= 72 && (
              <div
                style={{
                  transform: `scale(${msg2Spring}) translateY(${interpolate(msg2Spring, [0, 1], [30, 0])}px)`,
                  opacity: interpolate(msg2Spring, [0, 1], [0, 1]),
                  alignSelf: 'flex-end',
                  maxWidth: '92%',
                  background: '#008069',
                  border: '2.5s solid #25D366',
                  padding: '18px 24px',
                  borderRadius: '20px 20px 4px 20px',
                  boxShadow: '0 8px 30px rgba(0, 128, 105, 0.6), 0 0 20px rgba(37, 211, 102, 0.4)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 8,
                  }}
                >
                  <span
                    style={{
                      fontFamily,
                      fontSize: 30,
                      fontWeight: 900,
                      color: '#FFFFFF',
                      backgroundColor: 'rgba(0, 0, 0, 0.25)',
                      padding: '4px 12px',
                      borderRadius: 8,
                      letterSpacing: 0.5,
                    }}
                  >
                    🤖 Agenda IA • Resposta Automática
                  </span>
                </div>
                <div
                  style={{
                    fontFamily,
                    fontSize: 36,
                    fontWeight: 700,
                    color: '#FFFFFF',
                    lineHeight: 1.35,
                  }}
                >
                  Sem problema! Tenho vaga amanhã às 10h ou às 15h. Qual prefere?
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    gap: 8,
                    marginTop: 8,
                  }}
                >
                  <span
                    style={{
                      fontFamily,
                      fontSize: 32,
                      color: '#E2E8F0',
                    }}
                  >
                    14:32
                  </span>
                  <span style={{fontSize: 28, color: '#53BDEB', fontWeight: 900}}>✓✓</span>
                </div>
              </div>
            )}

            {/* Mensagem 3: Cliente */}
            {frame >= 128 && (
              <div
                style={{
                  transform: `scale(${msg3Spring}) translateY(${interpolate(msg3Spring, [0, 1], [30, 0])}px)`,
                  opacity: interpolate(msg3Spring, [0, 1], [0, 1]),
                  alignSelf: 'flex-start',
                  maxWidth: '82%',
                  background: '#202C33',
                  padding: '16px 22px',
                  borderRadius: '18px 18px 18px 4px',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.4)',
                }}
              >
                <div
                  style={{
                    fontFamily,
                    fontSize: 34,
                    fontWeight: 600,
                    color: '#E9EDEF',
                    lineHeight: 1.3,
                  }}
                >
                  Pode ser amanhã às 15h.
                </div>
                <div
                  style={{
                    textAlign: 'right',
                    fontFamily,
                    fontSize: 32,
                    color: '#8696A0',
                    marginTop: 6,
                  }}
                >
                  14:33
                </div>
              </div>
            )}

            {/* Indicador de Digitando 2 */}
            {isTyping2 && (
              <div
                style={{
                  alignSelf: 'flex-end',
                  background: 'rgba(0, 92, 75, 0.7)',
                  padding: '12px 20px',
                  borderRadius: '18px 18px 4px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 600,
                    color: '#E9EDEF',
                  }}
                >
                  Confirmando
                </span>
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 800,
                    color: '#F59E0B',
                  }}
                >
                  {typingDot === 0 ? '.' : typingDot === 1 ? '..' : '...'}
                </span>
              </div>
            )}

            {/* Mensagem 4: Empresa (Confirmação Automática) com tom verde vibrante WhatsApp */}
            {frame >= 168 && (
              <div
                style={{
                  transform: `scale(${msg4Spring}) translateY(${interpolate(msg4Spring, [0, 1], [30, 0])}px)`,
                  opacity: interpolate(msg4Spring, [0, 1], [0, 1]),
                  alignSelf: 'flex-end',
                  maxWidth: '92%',
                  background: '#008069',
                  border: '2.5px solid #25D366',
                  padding: '18px 24px',
                  borderRadius: '20px 20px 4px 20px',
                  boxShadow: '0 8px 30px rgba(0, 128, 105, 0.6), 0 0 20px rgba(37, 211, 102, 0.4)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 8,
                  }}
                >
                  <span
                    style={{
                      fontFamily,
                      fontSize: 30,
                      fontWeight: 900,
                      color: '#FFFFFF',
                      backgroundColor: 'rgba(0, 0, 0, 0.25)',
                      padding: '4px 12px',
                      borderRadius: 8,
                      letterSpacing: 0.5,
                    }}
                  >
                    ✨ IA • Reagendado com Sucesso
                  </span>
                </div>
                <div
                  style={{
                    fontFamily,
                    fontSize: 36,
                    fontWeight: 700,
                    color: '#FFFFFF',
                    lineHeight: 1.35,
                  }}
                >
                  Perfeito! Seu horário foi reagendado para amanhã às 15h.
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginTop: 10,
                  }}
                >
                  <span
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 900,
                      color: '#FBBF24',
                    }}
                  >
                    ✓ Sem conflito de horário
                  </span>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    <span
                      style={{
                        fontFamily,
                        fontSize: 32,
                        color: '#E2E8F0',
                      }}
                    >
                      14:33
                    </span>
                    <span style={{fontSize: 28, color: '#53BDEB', fontWeight: 900}}>✓✓</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Selo Conclusivo Flutuante: "SEM CONFLITO DE AGENDA" aos 17.57s (frame 200) */}
      {frame >= 200 && (
        <div
          style={{
            position: 'absolute',
            bottom: 450,
            left: 80,
            right: 80,
            display: 'flex',
            justifyContent: 'center',
            zIndex: 30,
            transform: `scale(${conflitoSpring}) translateY(${interpolate(conflitoSpring, [0, 1], [30, 0])}px)`,
            opacity: interpolate(conflitoSpring, [0, 1], [0, 1]),
          }}
        >
          <div
            style={{
              padding: '16px 36px',
              borderRadius: 24,
              background: 'rgba(17, 24, 39, 0.96)',
              border: '2px solid #10B981',
              boxShadow: '0 12px 35px rgba(16, 185, 129, 0.4)',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                backgroundColor: '#10B981',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <span
              style={{
                fontFamily,
                fontSize: 36,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: 0.5,
                textTransform: 'uppercase',
              }}
            >
              Sem conflito de agenda
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
