import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {CORES} from './types';

interface Props {
  fontFamily: string;
}

export const Cena3: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Slow push-in suave no fundo e nos elementos gráficos (sem deslocar o cabeçalho contra a barra de progresso)
  const bgScale = interpolate(frame, [0, 228], [1.0, 1.08], {
    extrapolateRight: 'clamp',
  });
  const boardScale = interpolate(frame, [0, 228], [1.0, 1.03], {
    extrapolateRight: 'clamp',
  });

  // Molas das linhas da tabela - transição limpa via slide horizontal (X) sem redução de escala vertical
  const headerSpring = spring({
    frame: frame - 2,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // Stagger rápido em cascata (0.2s–0.3s) para preencher a grade desde o início sem buraco vazio em q10
  const slot1Spring = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: {damping: 14, stiffness: 170},
  });

  const slot2Spring = spring({
    frame: Math.max(0, frame - 15),
    fps,
    config: {damping: 14, stiffness: 170},
  });

  const slot3Spring = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: {damping: 14, stiffness: 170},
  });

  const slot4Spring = spring({
    frame: Math.max(0, frame - 33),
    fps,
    config: {damping: 14, stiffness: 170},
  });

  // Animações contínuas de micro-movimento
  const pulse = 1 + Math.sin(frame / 8) * 0.035;
  const floatY = Math.sin(frame / 12) * 4;

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        backgroundColor: '#07090E',
      }}
    >
      {/* Fundo Tecnológico Imersivo com Push-in Contínuo */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${bgScale})`,
          transformOrigin: 'center center',
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(255, 169, 77, 0.18) 0%, rgba(15, 23, 42, 0.95) 55%, #07090E 100%)',
        }}
      />

      {/* Grid Pattern Técnico em Tela Cheia */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          opacity: 0.7,
        }}
      />

      {/* Ícone de Calendário Decorativo de Fundo */}
      <div
        style={{
          position: 'absolute',
          top: 140,
          right: 30,
          width: 160,
          height: 160,
          opacity: 0.08,
          transform: `translateY(${floatY * 2}px) rotate(12deg)`,
          pointerEvents: 'none',
        }}
      >
        <svg width="160" height="160" viewBox="0 0 24 24" fill="none">
          <path
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      {/* Topo Seguro (y=175, garantindo 23px livres abaixo da barra de progresso em y=152): Pílula Laranja SÓLIDA Consistente durante TODA a Cena */}
      <div
        style={{
          position: 'absolute',
          top: 175,
          left: 50,
          right: 50,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          transform: `scale(${headerSpring})`,
          zIndex: 40,
        }}
      >
        {/* Pílula "O RESULTADO" - fundo sólido laranja fixo e texto escuro uniforme durante toda a transição */}
        <div
          style={{
            padding: '7px 28px',
            borderRadius: 22,
            backgroundColor: CORES.marca,
            boxShadow: '0 6px 20px rgba(255, 169, 77, 0.4)',
          }}
        >
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: CORES.textoSobreMarca,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}
          >
            O RESULTADO
          </span>
        </div>

        {/* Título Superior */}
        <div
          style={{
            padding: '8px 28px',
            borderRadius: 18,
            background: 'rgba(11, 13, 19, 0.94)',
            border: `1.5px solid ${CORES.borda}`,
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.7)',
          }}
        >
          <span
            style={{
              fontFamily,
              fontSize: 40,
              fontWeight: 900,
              color: CORES.branco,
              textTransform: 'uppercase',
              letterSpacing: '-0.01em',
            }}
          >
            GRADE CHEIA E ROTINA LIVRE
          </span>
        </div>
      </div>

      {/* Composição em Tela Cheia: Painel de Grade de Horários Amplo e Estruturado */}
      <div
        style={{
          position: 'absolute',
          top: 350,
          left: 60,
          right: 60,
          transform: `scale(${boardScale})`,
          transformOrigin: 'center 400px',
          zIndex: 30,
        }}
      >
        <div
          style={{
            width: '100%',
            borderRadius: 26,
            background: 'rgba(15, 23, 42, 0.96)',
            border: '2px solid rgba(255, 169, 77, 0.4)',
            boxShadow:
              '0 25px 65px rgba(0, 0, 0, 0.95), inset 0 0 0 1px rgba(255, 255, 255, 0.1)',
            padding: '20px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            boxSizing: 'border-box',
          }}
        >
          {/* Cabeçalho da Grade */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingBottom: 14,
              borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  backgroundColor: 'rgba(255, 169, 77, 0.2)',
                  border: `2px solid ${CORES.marca}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    stroke={CORES.marca}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div style={{display: 'flex', flexDirection: 'column', gap: 2}}>
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 900,
                    color: CORES.branco,
                  }}
                >
                  GRADE DE HORÁRIOS
                </span>
                <span
                  style={{
                    fontFamily,
                    fontSize: 26,
                    fontWeight: 600,
                    color: '#CBD5E1',
                  }}
                >
                  Atualização automática via IA
                </span>
              </div>
            </div>

            {/* Live Status Badge */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 16px',
                borderRadius: 20,
                background: 'rgba(16, 185, 129, 0.2)',
                border: '1.5px solid #10B981',
              }}
            >
              <div
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: '50%',
                  backgroundColor: '#10B981',
                  boxShadow: '0 0 8px #10B981',
                  transform: `scale(${pulse})`,
                }}
              />
              <span
                style={{
                  fontFamily,
                  fontSize: 24,
                  fontWeight: 800,
                  color: '#10B981',
                  textTransform: 'uppercase',
                }}
              >
                IA ATIVA 24H
              </span>
            </div>
          </div>

          {/* Abas dos Dias com HOJE em Destaque */}
          <div style={{display: 'flex', gap: 10, padding: '2px 0'}}>
            {['SEG', 'TER'].map((dia) => (
              <div
                key={dia}
                style={{
                  padding: '7px 20px',
                  borderRadius: 12,
                  background: 'rgba(255, 255, 255, 0.10)',
                  fontFamily,
                  fontSize: 26,
                  fontWeight: 700,
                  color: '#CBD5E1',
                }}
              >
                {dia}
              </div>
            ))}
            <div
              style={{
                flex: 1,
                padding: '7px 22px',
                borderRadius: 12,
                background: `linear-gradient(135deg, ${CORES.marca} 0%, #EA580C 100%)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                boxShadow: '0 4px 16px rgba(255, 169, 77, 0.4)',
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 26,
                  fontWeight: 900,
                  color: CORES.textoSobreMarca,
                  textTransform: 'uppercase',
                }}
              >
                HOJE • GRADE CHEIA
              </span>
            </div>
            {['QUI', 'SEX'].map((dia) => (
              <div
                key={dia}
                style={{
                  padding: '7px 20px',
                  borderRadius: 12,
                  background: 'rgba(255, 255, 255, 0.10)',
                  fontFamily,
                  fontSize: 26,
                  fontWeight: 700,
                  color: '#CBD5E1',
                }}
              >
                {dia}
              </div>
            ))}
          </div>

          {/* Linhas da Grade de Horários — Cada uma com altura padrão FIXA e transição limpa via Slide X */}
          <div style={{display: 'flex', flexDirection: 'column', gap: 18, marginTop: 8}}>
            {/* Slot 1: 09:00 */}
            {frame >= 6 && (
              <div
                style={{
                  transform: `translateX(${interpolate(slot1Spring, [0, 1], [-25, 0])}px)`,
                  opacity: interpolate(frame - 6, [0, 5], [0, 1], {
                    extrapolateRight: 'clamp',
                  }),
                  minHeight: 112,
                  padding: '16px 22px',
                  borderRadius: 16,
                  background: 'rgba(11, 13, 19, 0.90)',
                  border: '1.5px solid rgba(255, 255, 255, 0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  boxSizing: 'border-box',
                }}
              >
                <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                  <div
                    style={{
                      padding: '6px 14px',
                      borderRadius: 10,
                      background: 'rgba(255, 169, 77, 0.18)',
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 900,
                      color: CORES.marca,
                    }}
                  >
                    09:00
                  </div>
                  <div style={{display: 'flex', flexDirection: 'column', gap: 2}}>
                    <span
                      style={{
                        fontFamily,
                        fontSize: 32,
                        fontWeight: 800,
                        color: CORES.branco,
                      }}
                    >
                      Cliente Confirmado
                    </span>
                    <span
                      style={{
                        fontFamily,
                        fontSize: 26,
                        fontWeight: 600,
                        color: '#CBD5E1',
                      }}
                    >
                      Agendado pelo WhatsApp IA
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    padding: '6px 16px',
                    borderRadius: 18,
                    background: 'rgba(16, 185, 129, 0.2)',
                    border: '1.5px solid #10B981',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M20 6L9 17l-5-5"
                      stroke="#10B981"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 24,
                      fontWeight: 800,
                      color: '#10B981',
                    }}
                  >
                    CONFIRMADO
                  </span>
                </div>
              </div>
            )}

            {/* Slot 2: 11:30 */}
            {frame >= 15 && (
              <div
                style={{
                  transform: `translateX(${interpolate(slot2Spring, [0, 1], [-25, 0])}px)`,
                  opacity: interpolate(frame - 15, [0, 5], [0, 1], {
                    extrapolateRight: 'clamp',
                  }),
                  minHeight: 112,
                  padding: '16px 22px',
                  borderRadius: 16,
                  background: 'rgba(11, 13, 19, 0.90)',
                  border: `1.5px solid ${CORES.borda}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  boxSizing: 'border-box',
                }}
              >
                <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                  <div
                    style={{
                      padding: '6px 14px',
                      borderRadius: 10,
                      background: 'rgba(255, 169, 77, 0.18)',
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 900,
                      color: CORES.marca,
                    }}
                  >
                    11:30
                  </div>
                  <div style={{display: 'flex', flexDirection: 'column', gap: 2}}>
                    <span
                      style={{
                        fontFamily,
                        fontSize: 32,
                        fontWeight: 800,
                        color: CORES.branco,
                      }}
                    >
                      Agendamento Automático
                    </span>
                    <span
                      style={{
                        fontFamily,
                        fontSize: 26,
                        fontWeight: 600,
                        color: '#CBD5E1',
                      }}
                    >
                      Sem conflito de horário
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    padding: '6px 16px',
                    borderRadius: 18,
                    background: 'rgba(16, 185, 129, 0.2)',
                    border: '1.5px solid #10B981',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M20 6L9 17l-5-5"
                      stroke="#10B981"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 24,
                      fontWeight: 800,
                      color: '#10B981',
                    }}
                  >
                    CONFIRMADO
                  </span>
                </div>
              </div>
            )}

            {/* Slot 3: 14:00 — Altura padrão 88px mantida integralmente, fonte grande, sem scale reduzida */}
            {frame >= 24 && (
              <div
                style={{
                  transform: `translateX(${interpolate(slot3Spring, [0, 1], [-25, 0])}px)`,
                  opacity: interpolate(frame - 24, [0, 5], [0, 1], {
                    extrapolateRight: 'clamp',
                  }),
                  minHeight: 112,
                  padding: '16px 22px',
                  borderRadius: 16,
                  background: 'rgba(11, 13, 19, 0.90)',
                  border: '1.5px solid rgba(255, 255, 255, 0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  boxSizing: 'border-box',
                }}
              >
                <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                  <div
                    style={{
                      padding: '6px 14px',
                      borderRadius: 10,
                      background: 'rgba(255, 169, 77, 0.18)',
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 900,
                      color: CORES.marca,
                    }}
                  >
                    14:00
                  </div>
                  <div style={{display: 'flex', flexDirection: 'column', gap: 2}}>
                    <span
                      style={{
                        fontFamily,
                        fontSize: 32,
                        fontWeight: 800,
                        color: CORES.branco,
                      }}
                    >
                      Horário Preenchido Sozinho
                    </span>
                    <span
                      style={{
                        fontFamily,
                        fontSize: 26,
                        fontWeight: 600,
                        color: '#CBD5E1',
                      }}
                    >
                      Sem duplo agendamento
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    padding: '6px 16px',
                    borderRadius: 18,
                    background: 'rgba(16, 185, 129, 0.2)',
                    border: '1.5px solid #10B981',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M20 6L9 17l-5-5"
                      stroke="#10B981"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 24,
                      fontWeight: 800,
                      color: '#10B981',
                    }}
                  >
                    CONFIRMADO
                  </span>
                </div>
              </div>
            )}

            {/* Slot 4: 16:30 */}
            {frame >= 33 && (
              <div
                style={{
                  transform: `translateX(${interpolate(slot4Spring, [0, 1], [-25, 0])}px)`,
                  opacity: interpolate(frame - 33, [0, 5], [0, 1], {
                    extrapolateRight: 'clamp',
                  }),
                  minHeight: 112,
                  padding: '16px 22px',
                  borderRadius: 16,
                  background: 'rgba(11, 13, 19, 0.90)',
                  border: `2px solid ${CORES.marca}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  boxShadow: '0 8px 24px rgba(255, 169, 77, 0.25)',
                  boxSizing: 'border-box',
                }}
              >
                <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                  <div
                    style={{
                      padding: '6px 14px',
                      borderRadius: 10,
                      background: CORES.marca,
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 900,
                      color: CORES.textoSobreMarca,
                    }}
                  >
                    16:30
                  </div>
                  <div style={{display: 'flex', flexDirection: 'column', gap: 2}}>
                    <span
                      style={{
                        fontFamily,
                        fontSize: 32,
                        fontWeight: 800,
                        color: CORES.marca,
                      }}
                    >
                      Rodando 24 Horas Sozinho
                    </span>
                    <span
                      style={{
                        fontFamily,
                        fontSize: 24,
                        fontWeight: 600,
                        color: CORES.cinzaClaro,
                      }}
                    >
                      Reagenda e confirma direto
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    padding: '6px 16px',
                    borderRadius: 18,
                    background: 'rgba(16, 185, 129, 0.2)',
                    border: '1.5px solid #10B981',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M20 6L9 17l-5-5"
                      stroke="#10B981"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 24,
                      fontWeight: 800,
                      color: '#10B981',
                    }}
                  >
                    CONFIRMADO
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Seção inferior removida para despoluir a cena e dar foco total à grade preenchida */}
    </div>
  );
};
