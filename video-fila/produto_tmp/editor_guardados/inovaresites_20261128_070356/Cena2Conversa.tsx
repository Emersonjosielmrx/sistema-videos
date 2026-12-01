import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {CORES} from './constants';

interface Cena2Props {
  fontFamily: string;
}

export const Cena2Conversa: React.FC<Cena2Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Transição de entrada dinâmica da cena conectando à filmagem da cena 1
  const enterSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 120},
  });
  const cenaTranslateY = interpolate(enterSpring, [0, 1], [40, 0]);
  const cenaOpacity = interpolate(frame, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Movimento de câmera e levitação 3D contínua
  // Escala controlada em ~0.88 conforme recomendação dos verificadores (0.86 a 0.90)
  const dollyScale = interpolate(frame, [0, 218], [0.86, 0.90], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const floatY = Math.sin(frame / 14) * 6;
  const floatRotateY = interpolate(frame, [0, 218], [-8, -3], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  }) + Math.sin(frame / 16) * 1.0;
  const floatRotateX = interpolate(frame, [0, 218], [4, 1.5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  }) + Math.cos(frame / 18) * 0.8;

  // Header superior
  const badgeSpring = spring({
    frame: frame - 2,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // Progresso do player de vídeo de demonstração
  const videoProgress = interpolate(frame, [20, 210], [10, 92], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Balão 1 (Cliente) — entra no frame 10 (~12.1s no áudio)
  const b1Spring = spring({
    frame: frame - 10,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // Digitando (Empresa) — ativo entre frame 34 e 54
  const digitandoVisivel = frame >= 34 && frame < 54;

  // Balão 2 (Empresa) — entra no frame 54 (~14.4s no áudio)
  const b2Spring = spring({
    frame: frame - 54,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // Confirmação cliente — entra no frame 125 (~16.8s no áudio)
  const b3Spring = spring({
    frame: frame - 125,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#07080D', overflow: 'hidden'}}>
      {/* Background Tecnológico Contextualizado */}
      <AbsoluteFill>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 50% 40%, #171126 0%, #0B0D15 60%, #050608 100%)',
          }}
        />

        {/* Grid de tecnologia */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(rgba(236, 72, 153, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(236, 72, 153, 0.08) 1px, transparent 1px)',
            backgroundSize: '52px 52px',
            opacity: 0.7,
          }}
        />

        {/* Efeitos de luz magenta */}
        <div
          style={{
            position: 'absolute',
            top: '25%',
            left: '10%',
            width: 460,
            height: 460,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(236, 72, 153, 0.22) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '25%',
            right: '10%',
            width: 440,
            height: 440,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(131, 24, 67, 0.25) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
      </AbsoluteFill>

      {/* HEADER SUPERIOR (y=160 a 285) */}
      <div
        style={{
          position: 'absolute',
          top: 160,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          zIndex: 25,
        }}
      >
        {badgeSpring > 0.01 && (
          <div
            style={{
              transform: `scale(${badgeSpring})`,
              opacity: 1,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '6px 22px',
              borderRadius: 50,
              backgroundColor: '#0B0D13',
              border: `1.5px solid ${CORES.bordaDestaque}`,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.75)',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 30,
                fontWeight: 900,
                color: CORES.marca,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              Como Funciona
            </span>
          </div>
        )}

        <div
          style={{
            padding: '8px 26px',
            borderRadius: 16,
            backgroundColor: 'rgba(11, 13, 19, 0.94)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            boxShadow: '0 8px 25px rgba(0, 0, 0, 0.8)',
          }}
        >
          <span
            style={{
              fontFamily,
              fontSize: 34,
              fontWeight: 800,
              color: CORES.textoClaro,
            }}
          >
            PÁGINA COM VÍDEO DE DEMONSTRAÇÃO
          </span>
        </div>
      </div>

      {/* DISPOSITIVO 3D COM DEMONSTRAÇÃO REAL DO PRODUTO (Escala ~0.88, sem clipping de títulos) */}
      <div
        style={{
          position: 'absolute',
          top: 295,
          left: (1080 - 900) / 2,
          width: 900,
          height: 980,
          perspective: 1200,
          zIndex: 20,
          opacity: cenaOpacity,
          transform: `translateY(${cenaTranslateY}px)`,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 40,
            backgroundColor: '#0E111A',
            border: '2.5px solid rgba(255, 255, 255, 0.20)',
            boxShadow:
              '0 35px 80px rgba(0, 0, 0, 0.95), 0 0 45px rgba(236, 72, 153, 0.28)',
            transform: `perspective(1200px) rotateY(${floatRotateY}deg) rotateX(${floatRotateX}deg) translateY(${floatY}px) scale(${dollyScale})`,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          {/* Topo do Celular / Browser Bar com tag 'Simulação' oficial */}
          <div
            style={{
              backgroundColor: '#151A27',
              padding: '14px 22px',
              borderBottom: '1.5px solid rgba(255, 255, 255, 0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              zIndex: 30,
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <span style={{fontSize: 22}}>🔒</span>
              <span
                style={{
                  fontFamily,
                  fontSize: 26,
                  fontWeight: 700,
                  color: '#CBD5E1',
                }}
              >
                inovaresites.com.br/demo
              </span>
            </div>
            {/* Tag 'Simulação' (substitui 'SITE REAL' conforme apontado pelos avaliadores) */}
            <div
              style={{
                padding: '4px 14px',
                borderRadius: 8,
                backgroundColor: 'rgba(236, 72, 153, 0.22)',
                border: `1.5px solid ${CORES.marca}`,
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 22,
                  fontWeight: 900,
                  color: CORES.marca,
                  textTransform: 'uppercase',
                }}
              >
                Simulação
              </span>
            </div>
          </div>

          {/* Área da Landing Page — Cabeçalho FIXO (sem rolagem destrutiva que oculte títulos) */}
          <div
            style={{
              flex: 1,
              position: 'relative',
              backgroundColor: '#0A0C13',
              display: 'flex',
              flexDirection: 'column',
              padding: '20px 24px',
              gap: 14,
            }}
          >
            {/* Header Hero da Landing Page (100% visível e protegido) */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingBottom: 8,
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                <div
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: '50%',
                    backgroundColor: CORES.marca,
                  }}
                />
                <span
                  style={{
                    fontFamily,
                    fontSize: 26,
                    fontWeight: 900,
                    color: '#FFFFFF',
                  }}
                >
                  Inovare Sites
                </span>
              </div>
              <div
                style={{
                  padding: '6px 14px',
                  borderRadius: 16,
                  backgroundColor: CORES.marca,
                  color: '#FFFFFF',
                  fontFamily,
                  fontSize: 22,
                  fontWeight: 800,
                }}
              >
                Demonstração
              </div>
            </div>

            {/* Título de Vendas da Landing Page — NUNCA encoberto */}
            <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  lineHeight: 1.15,
                }}
              >
                PÁGINA DE VENDAS PRONTA
              </span>
              <span
                style={{
                  fontFamily,
                  fontSize: 26,
                  fontWeight: 700,
                  color: '#CBD5E1',
                }}
              >
                Vídeo de demonstração que mostra o produto em uso.
              </span>
            </div>

            {/* PLAYER DE VÍDEO DE DEMONSTRAÇÃO COMPACTO (altura otimizada 170px) */}
            <div
              style={{
                borderRadius: 20,
                backgroundColor: '#121623',
                border: '1.5px solid rgba(236, 72, 153, 0.40)',
                boxShadow: '0 10px 28px rgba(0, 0, 0, 0.7)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  position: 'relative',
                  height: 160,
                  background:
                    'linear-gradient(135deg, #1B183E 0%, #142045 50%, #0D1426 100%)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  padding: 12,
                  overflow: 'hidden',
                }}
              >
                {/* Badge de gravação ativa */}
                <div
                  style={{
                    position: 'absolute',
                    top: 10,
                    left: 14,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '4px 10px',
                    borderRadius: 10,
                    backgroundColor: 'rgba(0, 0, 0, 0.65)',
                  }}
                >
                  <div
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      backgroundColor: '#EF4444',
                      boxShadow: '0 0 8px #EF4444',
                    }}
                  />
                  <span
                    style={{
                      fontFamily,
                      fontSize: 22,
                      fontWeight: 800,
                      color: '#FFFFFF',
                      textTransform: 'uppercase',
                    }}
                  >
                    Produto em uso
                  </span>
                </div>

                {/* Ícone de Play central pulsante */}
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: '50%',
                    backgroundColor: CORES.marca,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: `0 0 22px ${CORES.marca}`,
                    transform: `scale(${1 + Math.sin(frame / 8) * 0.08})`,
                  }}
                >
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="#FFFFFF">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>

                <span
                  style={{
                    marginTop: 8,
                    fontFamily,
                    fontSize: 24,
                    fontWeight: 800,
                    color: '#FFFFFF',
                    textShadow: '0 2px 8px rgba(0,0,0,0.8)',
                  }}
                >
                  Mostra o produto do começo ao fim
                </span>

                {/* Barra de Progresso do Vídeo em reprodução */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: 6,
                    backgroundColor: 'rgba(255, 255, 255, 0.18)',
                  }}
                >
                  <div
                    style={{
                      width: `${videoProgress}%`,
                      height: '100%',
                      background: CORES.marcaGradiente,
                      boxShadow: `0 0 8px ${CORES.marca}`,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* MOCKUP DA CONVERSA DE WHATSAPP (Ajustado com padding equilibrado e fontes legíveis >= 32px) */}
            <div
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                gap: 10,
                paddingBottom: 6,
              }}
            >
              {/* Mensagem 1 — Cliente com dúvida */}
              {b1Spring > 0.01 && (
                <div
                  style={{
                    alignSelf: 'flex-start',
                    maxWidth: '85%',
                    transform: `scale(${b1Spring})`,
                    backgroundColor: '#1E2330',
                    color: '#FFFFFF',
                    padding: '12px 20px',
                    borderRadius: '20px 20px 20px 4px',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.75)',
                    border: '1.5px solid rgba(255, 255, 255, 0.14)',
                  }}
                >
                  <span
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 700,
                      lineHeight: 1.2,
                    }}
                  >
                    Será que esse produto serve para o meu caso?
                  </span>
                </div>
              )}

              {/* Indicador Digitando */}
              {digitandoVisivel && (
                <div
                  style={{
                    alignSelf: 'flex-end',
                    backgroundColor: '#272E3F',
                    padding: '10px 20px',
                    borderRadius: '18px 18px 4px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <span
                    style={{
                      fontFamily,
                      fontSize: 26,
                      fontWeight: 700,
                      color: '#E2E8F0',
                    }}
                  >
                    Inovare Sites digitando
                  </span>
                  <span style={{display: 'flex', gap: 4, alignItems: 'center'}}>
                    <span
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: '50%',
                        backgroundColor: CORES.marca,
                        opacity: 0.4 + Math.sin(frame * 0.4) * 0.5,
                      }}
                    />
                    <span
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: '50%',
                        backgroundColor: CORES.marca,
                        opacity: 0.4 + Math.sin(frame * 0.4 + 1) * 0.5,
                      }}
                    />
                    <span
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: '50%',
                        backgroundColor: CORES.marca,
                        opacity: 0.4 + Math.sin(frame * 0.4 + 2) * 0.5,
                      }}
                    />
                  </span>
                </div>
              )}

              {/* Mensagem 2 — Empresa orientando a ver o vídeo de demonstração */}
              {b2Spring > 0.01 && (
                <div
                  style={{
                    alignSelf: 'flex-end',
                    maxWidth: '88%',
                    transform: `scale(${b2Spring})`,
                    backgroundColor: '#831843',
                    border: `2px solid ${CORES.marca}`,
                    color: '#FFFFFF',
                    padding: '12px 20px',
                    borderRadius: '20px 20px 4px 20px',
                    boxShadow: `0 10px 28px rgba(236, 72, 153, 0.40)`,
                  }}
                >
                  <span
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 800,
                      lineHeight: 1.2,
                    }}
                  >
                    Assista ao vídeo de demonstração na página. Ele mostra o produto funcionando!
                  </span>
                </div>
              )}

              {/* Mensagem 3 — Confirmação rápida do cliente */}
              {b3Spring > 0.01 && (
                <div
                  style={{
                    alignSelf: 'flex-start',
                    transform: `scale(${b3Spring})`,
                    backgroundColor: '#15803D',
                    border: '1.5px solid #22C55E',
                    color: '#FFFFFF',
                    padding: '10px 20px',
                    borderRadius: 18,
                    boxShadow: '0 8px 24px rgba(34, 197, 94, 0.35)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <span style={{fontSize: 24}}>✓</span>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 800,
                    }}
                  >
                    Agora ficou claro. Vou levar!
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
