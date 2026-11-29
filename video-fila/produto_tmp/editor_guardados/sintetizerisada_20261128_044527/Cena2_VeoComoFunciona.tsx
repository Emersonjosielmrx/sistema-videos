import React from 'react';
import {
  interpolate,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {THEME} from './types';

interface Props {
  fontFamily: string;
}

export const Cena2_VeoComoFunciona: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Movimento de câmera contínuo (Ken Burns) no b-roll com correção de luminosidade
  const zoom = interpolate(frame, [0, 258], [1.02, 1.15], {
    extrapolateRight: 'clamp',
  });
  const panY = interpolate(frame, [0, 258], [0, -28], {
    extrapolateRight: 'clamp',
  });
  const panX = interpolate(frame, [0, 258], [0, 16], {
    extrapolateRight: 'clamp',
  });

  // Selo "COMO FUNCIONA"
  const badgeSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  // Entrada do Celular 3D (~12.8s -> frame 10)
  const phoneSpring = spring({
    frame: frame - 10,
    fps,
    config: {damping: 13, stiffness: 110},
  });

  // Entrada dos horários escalonada (ao falar "mostra só os horários livres" frame 55-85)
  const slot1Spring = spring({
    frame: frame - 55,
    fps,
    config: {damping: 14, stiffness: 140},
  });
  const slot2Spring = spring({
    frame: frame - 70,
    fps,
    config: {damping: 14, stiffness: 140},
  });
  const slot3Spring = spring({
    frame: frame - 85,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // Transição do Título para fase 2 aos 17.0s (frame relativo 138), sincronizada com "e a vaga ocupada some"
  const fase2Spring = spring({
    frame: frame - 138,
    fps,
    config: {damping: 13, stiffness: 130},
  });

  // Animação de colapso da vaga ocupada (14:00 disputada na Cena 0) iniciando aos 17.0s (frame relativo 138 a 162)
  const vagaColapso = interpolate(frame, [138, 162], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Entrada e micro-movimento contínuo na tag "VAGA RESERVADA SUMIU PARA OS OUTROS" (~17.8s -> frame 160)
  const tagSpring = spring({
    frame: frame - 160,
    fps,
    config: {damping: 12, stiffness: 140},
  });
  const tagPulse = 1 + 0.04 * Math.sin((frame - 160) * 0.22);

  // Flutuação 3D suave do celular
  const floatY = Math.sin(frame * 0.08) * 8;
  const pulseGreen = 1 + 0.06 * Math.sin(frame * 0.18);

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
      {/* Vídeo b-roll comercial com barbearia e movimento contínuo ativo */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`,
          transformOrigin: 'center center',
          filter: 'brightness(1.12) contrast(1.08) saturate(1.12)',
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

        {/* Overlay translúcido protetor suave */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(11, 13, 19, 0.72) 0%, rgba(15, 23, 42, 0.44) 40%, rgba(11, 13, 19, 0.82) 100%)',
          }}
        />
      </div>

      {/* Selo Rótulo: COMO FUNCIONA (y=155) */}
      <div
        style={{
          position: 'absolute',
          top: 155,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${badgeSpring})`,
          opacity: Math.min(1, badgeSpring),
          zIndex: 40,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '6px 20px',
            backgroundColor: THEME.cardBg,
            border: `1.5px solid ${THEME.marca}`,
            borderRadius: 24,
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.8)',
          }}
        >
          <span style={{fontSize: 32}}>⚡</span>
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: THEME.marca,
              textTransform: 'uppercase',
              letterSpacing: 1.2,
            }}
          >
            Como Funciona
          </span>
        </div>
      </div>

      {/* Título Dinâmico Superior (y=210) sincronizado exatamente com a fala */}
      <div
        style={{
          position: 'absolute',
          top: 210,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 40,
        }}
      >
        {frame < 138 ? (
          <div
            style={{
              backgroundColor: 'rgba(15, 23, 42, 0.95)',
              border: `1.5px solid ${THEME.cardBorder}`,
              borderRadius: 20,
              padding: '10px 28px',
              boxShadow: '0 12px 30px rgba(0,0,0,0.85)',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 40,
                fontWeight: 900,
                color: THEME.textLight,
                textTransform: 'uppercase',
                letterSpacing: 1,
              }}
            >
              Horários livres no WhatsApp
            </span>
          </div>
        ) : (
          <div
            style={{
              transform: `scale(${Math.min(1, fase2Spring)})`,
              opacity: Math.min(1, fase2Spring),
              backgroundColor: 'rgba(15, 23, 42, 0.96)',
              border: `1.5px solid ${THEME.marca}`,
              borderRadius: 20,
              padding: '10px 28px',
              boxShadow: '0 12px 35px rgba(255, 169, 77, 0.35)',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 40,
                fontWeight: 900,
                color: THEME.marca,
                textTransform: 'uppercase',
                letterSpacing: 1,
              }}
            >
              A vaga ocupada some para os outros
            </span>
          </div>
        )}
      </div>

      {/* Smartphone 3D nativo WhatsApp Business (y=305 a 1220) */}
      <div
        style={{
          position: 'absolute',
          top: 305,
          left: 110,
          right: 110,
          perspective: 1000,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 35,
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 820,
            transform: `translateY(${floatY}px) rotateY(-8deg) rotateX(4deg) scale(${Math.min(1, phoneSpring)})`,
            opacity: Math.min(1, phoneSpring),
            backgroundColor: '#0B141A',
            border: '2px solid rgba(255, 255, 255, 0.22)',
            borderRadius: 36,
            padding: '22px 26px',
            boxShadow: '0 30px 70px rgba(0, 0, 0, 0.92)',
          }}
        >
          {/* Header oficial estilo WhatsApp Business */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
              backgroundColor: '#1F2C34',
              borderRadius: 20,
              padding: '12px 18px',
              marginBottom: 16,
            }}
          >
            {/* Perfil Business */}
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 26,
                  backgroundColor: THEME.marca,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 28,
                  fontWeight: 900,
                  color: '#111827',
                  border: '2px solid #25D366',
                }}
              >
                IA
              </div>
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <span
                    style={{
                      fontFamily,
                      fontSize: 34,
                      fontWeight: 800,
                      color: THEME.textLight,
                    }}
                  >
                    Agenda IA
                  </span>
                  <span style={{fontSize: 26, color: '#25D366'}}>✓</span>
                </div>
                <div
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 600,
                    color: '#34D399',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <span
                    style={{
                      display: 'inline-block',
                      width: 10,
                      height: 10,
                      borderRadius: 5,
                      backgroundColor: '#25D366',
                      transform: `scale(${pulseGreen})`,
                    }}
                  />
                  Online 24h
                </div>
              </div>
            </div>

            {/* Selo Simulação obrigatório */}
            <div
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 600,
                color: THEME.textMuted,
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                padding: '4px 14px',
                borderRadius: 10,
              }}
            >
              Simulação
            </div>
          </div>

          {/* Balão nativo de mensagem da IA no WhatsApp */}
          <div
            style={{
              backgroundColor: '#202C33',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '6px 20px 20px 20px',
              padding: '16px 20px',
              marginBottom: 16,
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.4)',
            }}
          >
            <div
              style={{
                fontFamily,
                fontSize: 34,
                fontWeight: 700,
                color: THEME.textLight,
                lineHeight: 1.3,
              }}
            >
              Olá! Estes são os horários disponíveis hoje:
            </div>
            <div
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 600,
                color: '#53BDEB',
                textAlign: 'right',
                marginTop: 6,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: 4,
              }}
            >
              <span style={{color: THEME.textMuted}}>14:00</span>
              <span>✓✓</span>
            </div>
          </div>

          {/* Botões interativos de horários no WhatsApp Business */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            {/* Vaga 14:00 (Conflito da Cena 0): Reservada e SOME aos 17.0s */}
            {vagaColapso > 0.01 && (
              <div
                style={{
                  height: `${vagaColapso * 70}px`,
                  opacity: vagaColapso,
                  transform: `translateX(${(1 - vagaColapso) * 80}px) scale(${0.92 + 0.08 * vagaColapso})`,
                  overflow: 'hidden',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  backgroundColor:
                    frame < 115
                      ? 'rgba(32, 44, 51, 0.95)'
                      : 'rgba(255, 169, 77, 0.28)',
                  border:
                    frame < 115
                      ? '1.5px solid rgba(37, 211, 102, 0.6)'
                      : '2px solid #FFA94D',
                  borderRadius: 16,
                  padding: '14px 22px',
                  boxShadow: '0 6px 18px rgba(0, 0, 0, 0.5)',
                }}
              >
                <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                  <span style={{fontSize: 32}}>📅</span>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 36,
                      fontWeight: 800,
                      color: '#FFFFFF',
                    }}
                  >
                    14:00
                  </span>
                </div>
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 700,
                    color: frame < 115 ? '#25D366' : '#FFA94D',
                  }}
                >
                  {frame < 115 ? 'Disponível ✓' : 'Reservado!'}
                </span>
              </div>
            )}

            {/* Vaga 15:00 — Entra aos ~14.7s e permanece disponível */}
            {frame >= 70 && (
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  backgroundColor: 'rgba(32, 44, 51, 0.95)',
                  border: '1.5px solid rgba(37, 211, 102, 0.6)',
                  borderRadius: 16,
                  padding: '14px 22px',
                  boxShadow: '0 6px 18px rgba(0, 0, 0, 0.5)',
                  transform: `scale(${Math.min(1, slot2Spring)})`,
                  opacity: Math.min(1, slot2Spring),
                }}
              >
                <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                  <span style={{fontSize: 32}}>📅</span>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 36,
                      fontWeight: 800,
                      color: '#FFFFFF',
                    }}
                  >
                    15:00
                  </span>
                </div>
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 700,
                    color: '#25D366',
                  }}
                >
                  Disponível ✓
                </span>
              </div>
            )}

            {/* Vaga 16:00 — Entra aos ~15.2s e permanece disponível */}
            {frame >= 85 && (
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  backgroundColor: 'rgba(32, 44, 51, 0.95)',
                  border: '1.5px solid rgba(37, 211, 102, 0.6)',
                  borderRadius: 16,
                  padding: '14px 22px',
                  boxShadow: '0 6px 18px rgba(0, 0, 0, 0.5)',
                  transform: `scale(${Math.min(1, slot3Spring)})`,
                  opacity: Math.min(1, slot3Spring),
                }}
              >
                <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                  <span style={{fontSize: 32}}>📅</span>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 36,
                      fontWeight: 800,
                      color: '#FFFFFF',
                    }}
                  >
                    16:00
                  </span>
                </div>
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 700,
                    color: '#25D366',
                  }}
                >
                  Disponível ✓
                </span>
              </div>
            )}
          </div>

          {/* Destaque animado com pulso contínuo: VAGA RESERVADA SUMIU PARA OS OUTROS (~17.8s) */}
          {frame >= 160 && (
            <div
              style={{
                marginTop: 18,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
                backgroundColor: 'rgba(255, 169, 77, 0.22)',
                border: `2px solid ${THEME.marca}`,
                borderRadius: 16,
                padding: '12px 20px',
                transform: `scale(${Math.min(1, tagSpring) * tagPulse})`,
                opacity: Math.min(1, tagSpring),
                boxShadow: '0 10px 28px rgba(255, 169, 77, 0.35)',
              }}
            >
              <span style={{fontSize: 32}}>⚡</span>
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: THEME.marca,
                  textTransform: 'uppercase',
                  letterSpacing: 0.5,
                }}
              >
                Vaga reservada sumiu para os outros
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
