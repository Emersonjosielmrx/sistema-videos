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

export const Cena0: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Movimento contínuo de push-in no vídeo de fundo da barbearia
  const bgScale = interpolate(frame, [0, 168], [1.1, 1.2], {
    extrapolateRight: 'clamp',
  });

  // Badge topo: gancho da dúvida do profissional
  const badgeSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 120},
  });
  const badgeFloat = Math.sin(frame * 0.1) * 3;

  // 1º Bloco: "Vou conseguir trabalhar..." (entra aos ~0.3s -> frame 9)
  const text1Spring = spring({
    frame: frame - 9,
    fps,
    config: {damping: 13, stiffness: 140},
  });

  // 2º Bloco focal: "...SEM PARAR TODA HORA..." (entra aos ~1.5s -> frame 45)
  const text2Spring = spring({
    frame: frame - 45,
    fps,
    config: {damping: 12, stiffness: 150},
  });

  // Pulso ativo no destaque focal
  const pillPulse =
    frame > 45 ? 1 + Math.sin((frame - 45) * 0.15) * 0.025 : 1;

  // 3º Bloco: "...PARA RESPONDER MENSAGEM?" (entra aos ~2.8s -> frame 84) - corrigido "PARA"
  const text3Spring = spring({
    frame: frame - 84,
    fps,
    config: {damping: 13, stiffness: 130},
  });

  // Notificação 1 do WhatsApp (entra aos 0.8s -> frame 24) com efeito pop/spring
  const notif1Spring = spring({
    frame: frame - 24,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  // Notificação 2 do WhatsApp empilhando (entra aos 2.2s -> frame 66)
  const notif2Spring = spring({
    frame: frame - 66,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  // Transição de saída suave nos últimos 10 frames
  const exitOpacity = interpolate(frame, [158, 168], [1, 0], {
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
      {/* Vídeo real do dono em cena na barbearia desde o frame 0 (enquadrado para deixar o rosto 100% livre) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${bgScale}) translateY(140px)`,
          transformOrigin: '50% 50%',
        }}
      >
        <OffthreadVideo
          src={staticFile('dono_1.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.68) contrast(1.1)',
          }}
        />
      </div>

      {/* Degradê cinematográfico escuro na parte superior garantindo contraste total dos cartões */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 720,
          background:
            'linear-gradient(180deg, rgba(15, 23, 42, 0.94) 0%, rgba(15, 23, 42, 0.82) 75%, rgba(15, 23, 42, 0) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Topo Seguro (y=168 a 220): Badge do Gancho */}
      <div
        style={{
          position: 'absolute',
          top: 168,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          opacity: badgeSpring,
          transform: `translateY(${(1 - badgeSpring) * -20 + badgeFloat}px)`,
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 26px',
            borderRadius: 999,
            background: 'rgba(15, 23, 42, 0.94)',
            border: '2px solid rgba(245, 158, 11, 0.6)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.75)',
          }}
        >
          <span style={{fontSize: 32}}>✂️</span>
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
            Barbeiro sem parar o corte
          </span>
        </div>
      </div>

      {/* Centro Superior (y=235 a 450): Pergunta em Tipografia Cinética */}
      <div
        style={{
          position: 'absolute',
          top: 235,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          textAlign: 'center',
          zIndex: 20,
        }}
      >
        {/* Bloco 1: Vou conseguir trabalhar */}
        {frame >= 8 && (
          <div
            style={{
              opacity: text1Spring,
              transform: `scale(${interpolate(text1Spring, [0, 1], [0.88, 1])}) translateY(${(1 - text1Spring) * 15}px)`,
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 48,
                fontWeight: 900,
                color: '#FFFFFF',
                textTransform: 'uppercase',
                letterSpacing: 1.2,
                textShadow: '0 4px 18px rgba(0,0,0,0.95)',
                lineHeight: 1.15,
              }}
            >
              VOU CONSEGUIR TRABALHAR
            </span>
          </div>
        )}

        {/* Bloco 2: SEM PARAR TODA HORA */}
        {frame >= 43 && (
          <div
            style={{
              opacity: text2Spring,
              transform: `scale(${interpolate(text2Spring, [0, 1], [0.8, 1]) * pillPulse}) translateY(${(1 - text2Spring) * 20}px)`,
            }}
          >
            <div
              style={{
                padding: '10px 32px',
                borderRadius: 20,
                backgroundColor: '#F59E0B',
                boxShadow:
                  '0 10px 30px rgba(245, 158, 11, 0.45), 0 4px 12px rgba(0,0,0,0.8)',
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 50,
                  fontWeight: 900,
                  color: '#121216',
                  textTransform: 'uppercase',
                  letterSpacing: 1.2,
                  lineHeight: 1.1,
                }}
              >
                SEM PARAR TODA HORA
              </span>
            </div>
          </div>
        )}

        {/* Bloco 3: PARA RESPONDER MENSAGEM? (corrigido PRA -> PARA) */}
        {frame >= 80 && (
          <div
            style={{
              opacity: text3Spring,
              transform: `scale(${interpolate(text3Spring, [0, 1], [0.88, 1])}) translateY(${(1 - text3Spring) * 15}px)`,
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 44,
                fontWeight: 900,
                color: '#F1F5F9',
                textTransform: 'uppercase',
                letterSpacing: 1,
                textShadow: '0 4px 20px rgba(0,0,0,0.95)',
                lineHeight: 1.15,
              }}
            >
              PARA RESPONDER MENSAGEM?
            </span>
          </div>
        )}
      </div>

      {/* Pilha de Notificações Simuladas (y=465 a 670) — Perfeitamente acima do barbeiro, sem cobrir o rosto! */}
      <div
        style={{
          position: 'absolute',
          top: 465,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
          zIndex: 20,
        }}
      >
        {/* Notificação 1: Entra aos 0.8s */}
        {frame >= 24 && (
          <div
            style={{
              width: 920,
              opacity: notif1Spring,
              transform: `scale(${interpolate(notif1Spring, [0, 1], [0.88, 1])}) translateY(${(1 - notif1Spring) * 15}px)`,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: '12px 24px',
                borderRadius: 18,
                backgroundColor: 'rgba(15, 23, 42, 0.96)',
                border: '2px solid rgba(239, 68, 68, 0.55)',
                boxShadow:
                  '0 10px 28px rgba(0, 0, 0, 0.8), 0 0 16px rgba(239, 68, 68, 0.2)',
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 16,
                  backgroundColor: '#22C55E',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 30,
                  flexShrink: 0,
                  boxShadow: '0 4px 12px rgba(34, 197, 94, 0.4)',
                }}
              >
                💬
              </div>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  textAlign: 'left',
                  flex: 1,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    width: '100%',
                    marginBottom: 2,
                  }}
                >
                  <span
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 800,
                      color: '#F87171',
                      letterSpacing: 0.5,
                    }}
                  >
                    Mensagens acumuladas
                  </span>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 30,
                      fontWeight: 600,
                      color: '#94A3B8',
                    }}
                  >
                    Agora
                  </span>
                </div>
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 700,
                    color: '#F1F5F9',
                  }}
                >
                  Cliente aguardando resposta no WhatsApp
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Notificação 2: Entra aos 2.2s (empilha e mantém dinamismo contínuo) */}
        {frame >= 66 && (
          <div
            style={{
              width: 920,
              opacity: notif2Spring,
              transform: `scale(${interpolate(notif2Spring, [0, 1], [0.88, 1])}) translateY(${(1 - notif2Spring) * 15}px)`,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: '12px 24px',
                borderRadius: 18,
                backgroundColor: 'rgba(15, 23, 42, 0.96)',
                border: '2px solid rgba(245, 158, 11, 0.55)',
                boxShadow:
                  '0 10px 28px rgba(0, 0, 0, 0.8), 0 0 16px rgba(245, 158, 11, 0.2)',
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 16,
                  backgroundColor: '#22C55E',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 30,
                  flexShrink: 0,
                  boxShadow: '0 4px 12px rgba(34, 197, 94, 0.4)',
                }}
              >
                💬
              </div>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  textAlign: 'left',
                  flex: 1,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    width: '100%',
                    marginBottom: 2,
                  }}
                >
                  <span
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 800,
                      color: '#FDE68A',
                      letterSpacing: 0.5,
                    }}
                  >
                    WhatsApp da Barbearia
                  </span>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 30,
                      fontWeight: 600,
                      color: '#94A3B8',
                    }}
                  >
                    Novo
                  </span>
                </div>
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 700,
                    color: '#F1F5F9',
                  }}
                >
                  Cliente querendo agendar horário
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
