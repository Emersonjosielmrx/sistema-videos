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

export const Cena2: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // B-roll video zoom contínuo
  const videoScale = interpolate(frame, [0, 222], [1.05, 1.18], {
    extrapolateRight: 'clamp',
  });

  // Rotação 3D suave do celular
  const rotateY = interpolate(frame, [0, 222], [-4, 3], {
    extrapolateRight: 'clamp',
  });
  const floatPhoneY = Math.sin(frame * 0.07) * 7;

  // Badge "COMO FUNCIONA" entra no frame 5
  const badgeSpring = spring({
    frame: frame - 5,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  // Mensagem 1 do cliente entra no frame 10 (~11.5s)
  const msg1Spring = spring({
    frame: frame - 10,
    fps,
    config: {damping: 12, stiffness: 150},
  });

  // Indicador de digitação da IA (frames 25 a 45)
  const typingDots = (Math.floor(frame / 6) % 3) + 1;

  // Mensagem 2 da IA entra no frame 45 (~12.6s, fala "atualiza o calendário direto na conversa")
  const msg2Spring = spring({
    frame: frame - 45,
    fps,
    config: {damping: 11, stiffness: 140},
  });

  // Card de calendário ao vivo entra no frame 75 (~13.6s, fala "liberando o horário antigo")
  const calSpring = spring({
    frame: frame - 75,
    fps,
    config: {damping: 12, stiffness: 130},
  });

  // Card inferior de segurança / zero conflitos entra no frame 135 (~15.6s, fala "sem duplo agendamento")
  const securitySpring = spring({
    frame: frame - 135,
    fps,
    config: {damping: 12, stiffness: 130},
  });

  const pulseBadge = 1 + Math.sin(frame * 0.15) * 0.03;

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
      {/* Vídeo B-roll de fundo (barbeiro cortando cabelo) com desfoque e véu escuro */}
      <div
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          transform: `scale(${videoScale})`,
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
            filter: 'brightness(0.35) blur(6px)',
          }}
        />
        {/* Camada gradiente escura para máximo contraste */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0.70) 50%, rgba(15,23,42,0.92) 100%)',
          }}
        />
      </div>

      {/* Badges superiores: COMO FUNCIONA + SIMULAÇÃO (y = 160) */}
      <div
        style={{
          position: 'absolute',
          top: 160,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          transform: `scale(${badgeSpring})`,
          opacity: Math.min(1, badgeSpring),
          zIndex: 40,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 24px',
            borderRadius: 999,
            backgroundColor: 'rgba(245, 158, 11, 0.18)',
            border: '2px solid #F59E0B',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <span style={{fontSize: 28}}>⚡</span>
          <span
            style={{
              fontSize: 32,
              fontWeight: 900,
              color: '#F59E0B',
              letterSpacing: 1.5,
              textTransform: 'uppercase',
            }}
          >
            COMO FUNCIONA
          </span>
        </div>

        {/* Selo Simulação Obrigatório */}
        <div
          style={{
            padding: '10px 22px',
            borderRadius: 999,
            backgroundColor: 'rgba(255, 255, 255, 0.12)',
            border: '1.5px solid rgba(255, 255, 255, 0.3)',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.5)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <span
            style={{
              fontSize: 32,
              fontWeight: 800,
              color: '#E2E8F0',
              letterSpacing: 1,
            }}
          >
            Simulação
          </span>
        </div>
      </div>

      {/* Celular 3D com Mockup de WhatsApp (y = 235 a 1040) */}
      <div
        style={{
          position: 'absolute',
          top: 235,
          left: 60,
          right: 60,
          perspective: 1200,
          zIndex: 30,
        }}
      >
        <div
          style={{
            width: '100%',
            backgroundColor: '#111827',
            border: '2.5px solid rgba(245, 158, 11, 0.45)',
            borderRadius: 36,
            padding: '24px 28px',
            boxShadow:
              '0 24px 60px rgba(0, 0, 0, 0.9), 0 0 35px rgba(245, 158, 11, 0.2)',
            transform: `rotateY(${rotateY}deg) translateY(${floatPhoneY}px)`,
            transformOrigin: 'center center',
          }}
        >
          {/* Header da conversa WhatsApp */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingBottom: 18,
              borderBottom: '1.5px solid rgba(255, 255, 255, 0.12)',
              marginBottom: 20,
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 16,
                  backgroundColor: '#F59E0B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 14px rgba(245, 158, 11, 0.4)',
                }}
              >
                <span style={{fontSize: 28, fontWeight: 900, color: '#121216'}}>
                  IA
                </span>
              </div>
              <div>
                <div
                  style={{
                    fontSize: 36,
                    fontWeight: 900,
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  Agenda IA • Barbearia
                  <span
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: 6,
                      backgroundColor: '#10B981',
                      display: 'inline-block',
                      boxShadow: '0 0 8px #10B981',
                    }}
                  />
                </div>
                <div
                  style={{
                    fontSize: 28,
                    color: '#34D399',
                    fontWeight: 700,
                  }}
                >
                  Online 24h • Atendimento Automático
                </div>
              </div>
            </div>
          </div>

          {/* Área de Mensagens */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
            }}
          >
            {/* Mensagem 1: Cliente solicitando remarcação */}
            {frame >= 10 && (
              <div
                style={{
                  alignSelf: 'flex-start',
                  maxWidth: '85%',
                  backgroundColor: '#1E293B',
                  border: '1.5px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '20px 20px 20px 4px',
                  padding: '16px 22px',
                  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.4)',
                  transform: `scale(${msg1Spring})`,
                  opacity: Math.min(1, msg1Spring),
                }}
              >
                <div
                  style={{
                    fontSize: 26,
                    fontWeight: 800,
                    color: '#94A3B8',
                    marginBottom: 4,
                  }}
                >
                  Lucas (Cliente)
                </div>
                <div
                  style={{
                    fontSize: 34,
                    fontWeight: 600,
                    color: '#FFFFFF',
                    lineHeight: 1.3,
                  }}
                >
                  "Preciso trocar meu corte das 14h para hoje às 16h!"
                </div>
                <div
                  style={{
                    fontSize: 22,
                    color: '#64748B',
                    textAlign: 'right',
                    marginTop: 4,
                  }}
                >
                  11:42
                </div>
              </div>
            )}

            {/* Digitando... (Indicador animado com 3 pontos pulsando) */}
            {frame >= 16 && frame < 45 && (
              <div
                style={{
                  alignSelf: 'flex-end',
                  backgroundColor: 'rgba(30, 41, 59, 0.95)',
                  border: '1.5px solid rgba(245, 158, 11, 0.45)',
                  padding: '12px 22px',
                  borderRadius: 18,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.4)',
                }}
              >
                <span style={{fontSize: 28, color: '#F59E0B', fontWeight: 800}}>
                  Agenda IA digitando
                </span>
                <div style={{display: 'flex', gap: 6, alignItems: 'center'}}>
                  {[0, 1, 2].map((dot) => {
                    const bounce = Math.sin((frame - 16) * 0.4 + dot * 1.1) * 5;
                    return (
                      <div
                        key={dot}
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: 5,
                          backgroundColor: '#F59E0B',
                          transform: `translateY(${bounce}px)`,
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            )}

            {/* Mensagem 2: Resposta Instantânea da IA com Remarcação e Liberação */}
            {frame >= 45 && (
              <div
                style={{
                  alignSelf: 'flex-end',
                  maxWidth: '88%',
                  backgroundColor: '#064E3B',
                  border: '2px solid #10B981',
                  borderRadius: '20px 20px 4px 20px',
                  padding: '18px 24px',
                  boxShadow: '0 8px 24px rgba(16, 185, 129, 0.3)',
                  transform: `scale(${msg2Spring})`,
                  opacity: Math.min(1, msg2Spring),
                }}
              >
                <div
                  style={{
                    fontSize: 26,
                    fontWeight: 800,
                    color: '#34D399',
                    marginBottom: 4,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <span>✓✓ Resposta Automática</span>
                </div>
                <div
                  style={{
                    fontSize: 34,
                    fontWeight: 700,
                    color: '#FFFFFF',
                    lineHeight: 1.3,
                  }}
                >
                  "Feito! Seu corte foi remarcado para as{' '}
                  <span style={{color: '#FCD34D', fontWeight: 900}}>16:00</span>
                  . O horário antigo das 14h já foi{' '}
                  <span style={{color: '#6EE7B7', fontWeight: 900}}>
                    liberado na agenda!
                  </span>
                  "
                </div>
              </div>
            )}

            {/* Banner de Sincronização de Calendário ao Vivo */}
            {frame >= 75 && (
              <div
                style={{
                  marginTop: 6,
                  backgroundColor: 'rgba(15, 23, 42, 0.96)',
                  border: '2px solid #F59E0B',
                  borderRadius: 20,
                  padding: '16px 22px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  boxShadow:
                    '0 10px 30px rgba(0,0,0,0.7), 0 0 20px rgba(245, 158, 11, 0.25)',
                  transform: `scale(${calSpring * pulseBadge})`,
                  opacity: Math.min(1, calSpring),
                }}
              >
                <div style={{fontSize: 36}}>📅</div>
                <div>
                  <div
                    style={{
                      fontSize: 34,
                      fontWeight: 900,
                      color: '#F59E0B',
                    }}
                  >
                    CALENDÁRIO ATUALIZADO
                  </div>
                  <div
                    style={{
                      fontSize: 30,
                      fontWeight: 700,
                      color: '#E2E8F0',
                    }}
                  >
                    16:00 Confirmado • 14:00 Liberado para outros
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Card Inferior: Sem Duplo Agendamento (y = 1085 a 1240) */}
      {frame >= 135 && (
        <div
          style={{
            position: 'absolute',
            top: 1085,
            left: 60,
            right: 60,
            zIndex: 35,
            transform: `translateY(${interpolate(
              securitySpring,
              [0, 1],
              [30, 0]
            )}px)`,
            opacity: Math.min(1, securitySpring),
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(15, 23, 42, 0.95)',
              border: '2px solid #10B981',
              borderRadius: 24,
              padding: '20px 30px',
              display: 'flex',
              alignItems: 'center',
              gap: 20,
              boxShadow:
                '0 16px 40px rgba(0, 0, 0, 0.8), 0 0 25px rgba(16, 185, 129, 0.3)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: 18,
                backgroundColor: 'rgba(16, 185, 129, 0.2)',
                border: '2px solid #10B981',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 36,
                color: '#10B981',
                fontWeight: 900,
              }}
            >
              ✓
            </div>
            <div>
              <div
                style={{
                  fontSize: 38,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  textTransform: 'uppercase',
                  letterSpacing: 0.5,
                }}
              >
                SEM DUPLO AGENDAMENTO
              </div>
              <div
                style={{
                  fontSize: 32,
                  fontWeight: 700,
                  color: '#34D399',
                  marginTop: 4,
                }}
              >
                Reagenda direto no WhatsApp sem conflito
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
