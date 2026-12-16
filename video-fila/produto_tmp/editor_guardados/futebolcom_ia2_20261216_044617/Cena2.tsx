import React from 'react';
import {
  Img,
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

export const Cena2: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const totalFrames = 221;

  // Corte com aproximação (punch-in zoom de 1.18x -> 1.23x) quebrando a monotonia entre Cena 1 e Cena 2
  const cameraScale = interpolate(frame, [0, totalFrames], [1.18, 1.23], {
    extrapolateRight: 'clamp',
  });

  // Header aos ~11.07s (frame 0)
  const headerSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  // Mockup entrance spring aos ~0.3s (frame 8)
  const mockupSpring = spring({
    frame: frame - 8,
    fps,
    config: {damping: 13, stiffness: 120},
  });

  // Etapas sincronizadas rigorosamente com a locução:
  // Etapa 1: "Agora o cliente vê fotos no celular" (frames 0 a 105)
  // Etapa 2: "a IA esclarece dúvidas" (frames 105 a 160)
  // Etapa 3: "e envia tudo estruturado" (frames 160 a 221)
  const isStep1Active = frame < 105;
  const isStep2Active = frame >= 105 && frame < 160;
  const isStep3Active = frame >= 160;

  const isStep1Done = frame >= 105;
  const isStep2Done = frame >= 160;

  // Micro-interação contínua de pulso no passo ativo
  const pulseActive = 1.0 + Math.sin(frame / 7) * 0.04;
  const floatPhone = Math.sin(frame / 10) * 8;

  // Scroll suave dos pratos na fase 1
  const menuScroll = interpolate(frame, [0, 105], [0, -70], {
    extrapolateRight: 'clamp',
  });

  // Estilos consistentes e contrastantes para as etapas
  const getStepStyle = (isActive: boolean, isDone: boolean) => {
    if (isActive) {
      return {
        bg: 'rgba(49, 6, 15, 0.96)',
        border: '2.5px solid #FACC15',
        titleColor: '#FACC15',
        subColor: '#FFFFFF',
        shadow: '0 8px 25px rgba(250, 204, 21, 0.45)',
        scale: pulseActive,
      };
    }
    if (isDone) {
      return {
        bg: 'rgba(20, 4, 8, 0.88)',
        border: '1.5px solid rgba(250, 204, 21, 0.5)',
        titleColor: '#FACC15',
        subColor: 'rgba(255, 255, 255, 0.85)',
        shadow: 'none',
        scale: 1.0,
      };
    }
    return {
      bg: 'rgba(15, 23, 42, 0.75)',
      border: '1.5px solid rgba(255, 255, 255, 0.22)',
      titleColor: 'rgba(255, 255, 255, 0.70)',
      subColor: 'rgba(255, 255, 255, 0.50)',
      shadow: 'none',
      scale: 0.96,
    };
  };

  const style1 = getStepStyle(isStep1Active, isStep1Done);
  const style2 = getStepStyle(isStep2Active, isStep2Done);
  const style3 = getStepStyle(isStep3Active, false);

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        backgroundColor: '#000000',
      }}
    >
      {/* Vídeo do Dono com punch-in zoom e enquadramento dinâmico à esquerda (rosto 100% livre) */}
      <div
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          transform: `scale(${cameraScale}) translateX(-230px) translateY(15px)`,
          transformOrigin: '30% 40%',
        }}
      >
        <OffthreadVideo
          src={staticFile('dono_1.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />

        {/* Gradiente superior sutil para alto contraste dos cards */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 380,
            background:
              'linear-gradient(180deg, rgba(15, 2, 5, 0.85) 0%, rgba(15, 2, 5, 0.5) 60%, transparent 100%)',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* ÁREA SUPERIOR: Stepper com alto contraste e foco no item ativo */}
      <div
        style={{
          position: 'absolute',
          top: 160,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
          zIndex: 30,
        }}
      >
        {/* Header Pill: COMO FUNCIONA */}
        <div
          style={{
            transform: `scale(${Math.max(0, headerSpring)})`,
            opacity: headerSpring,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              backgroundColor: 'rgba(20, 4, 8, 0.94)',
              border: '1.5px solid #FACC15',
              padding: '6px 22px',
              borderRadius: 20,
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.6)',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 900,
                color: '#FACC15',
                letterSpacing: 1,
                textTransform: 'uppercase',
              }}
            >
              ⚡ COMO FUNCIONA
            </span>
          </div>
        </div>

        {/* Stepper com 3 Etapas Sequenciais */}
        <div
          style={{
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          {/* Etapa 1: FOTOS NO CELULAR */}
          <div
            style={{
              flex: 1,
              backgroundColor: style1.bg,
              border: style1.border,
              borderRadius: 16,
              padding: '10px 6px',
              textAlign: 'center',
              boxShadow: style1.shadow,
              transform: `scale(${style1.scale})`,
              transition: 'all 0.25s ease',
            }}
          >
            <div
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 900,
                color: style1.titleColor,
                lineHeight: 1.15,
                textTransform: 'uppercase',
              }}
            >
              {isStep1Done ? '✓ 1. FOTOS' : '1. FOTOS'}
            </div>
            <div
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 700,
                color: style1.subColor,
                lineHeight: 1.15,
                marginTop: 2,
              }}
            >
              NO CELULAR
            </div>
          </div>

          {/* Etapa 2: IA TIRA DÚVIDAS */}
          <div
            style={{
              flex: 1,
              backgroundColor: style2.bg,
              border: style2.border,
              borderRadius: 16,
              padding: '10px 6px',
              textAlign: 'center',
              boxShadow: style2.shadow,
              transform: `scale(${style2.scale})`,
              transition: 'all 0.25s ease',
            }}
          >
            <div
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 900,
                color: style2.titleColor,
                lineHeight: 1.15,
                textTransform: 'uppercase',
              }}
            >
              {isStep2Done ? '✓ 2. IA TIRA' : '2. IA TIRA'}
            </div>
            <div
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 700,
                color: style2.subColor,
                lineHeight: 1.15,
                marginTop: 2,
              }}
            >
              DÚVIDAS
            </div>
          </div>

          {/* Etapa 3: PEDIDO ESTRUTURADO */}
          <div
            style={{
              flex: 1,
              backgroundColor: style3.bg,
              border: style3.border,
              borderRadius: 16,
              padding: '10px 6px',
              textAlign: 'center',
              boxShadow: style3.shadow,
              transform: `scale(${style3.scale})`,
              transition: 'all 0.25s ease',
            }}
          >
            <div
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 900,
                color: style3.titleColor,
                lineHeight: 1.15,
                textTransform: 'uppercase',
              }}
            >
              3. PEDIDO
            </div>
            <div
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 700,
                color: style3.subColor,
                lineHeight: 1.15,
                marginTop: 2,
              }}
            >
              ESTRUTURADO
            </div>
          </div>
        </div>
      </div>

      {/* APOIO VISUAL / MOTION GRAPHICS: Mockup de Smartphone animado demonstrando o produto (posicionado à direita, rosto 100% livre) */}
      <div
        style={{
          position: 'absolute',
          right: 20,
          top: 460,
          width: 410,
          height: 840,
          zIndex: 25,
          transform: `perspective(900px) rotateY(-8deg) rotateX(2deg) translateY(${floatPhone}px) scale(${Math.max(0, mockupSpring)})`,
          opacity: mockupSpring,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(11, 20, 27, 0.96)',
            borderRadius: 36,
            border: '3px solid rgba(255, 255, 255, 0.22)',
            boxShadow:
              '0 30px 70px rgba(0, 0, 0, 0.9), 0 0 35px rgba(225, 29, 72, 0.2)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Top Notch / Header do Celular */}
          <div
            style={{
              backgroundColor: '#1F2C34',
              padding: '12px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1.5px solid rgba(255, 255, 255, 0.12)',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <div
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: '50%',
                  backgroundColor: '#25D366',
                }}
              />
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: '#FFFFFF',
                }}
              >
                Cardápio Digital
              </span>
            </div>
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 900,
                color: '#FACC15',
              }}
            >
              📱 IA
            </span>
          </div>

          {/* Conteúdo Dinâmico por Etapa */}
          <div
            style={{
              flex: 1,
              padding: '14px',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* FASE 1: O cliente vê fotos no celular (frames 0 a 105) */}
            {isStep1Active && (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                  transform: `translateY(${menuScroll}px)`,
                }}
              >
                <div
                  style={{
                    backgroundColor: 'rgba(250, 204, 21, 0.15)',
                    border: '1.5px solid #FACC15',
                    borderRadius: 14,
                    padding: '8px 12px',
                    textAlign: 'center',
                  }}
                >
                  <span
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 800,
                      color: '#FACC15',
                    }}
                  >
                    FOTOS NO CELULAR 📸
                  </span>
                </div>

                {/* Card do Prato 1 */}
                <div
                  style={{
                    backgroundColor: 'rgba(30, 41, 59, 0.95)',
                    borderRadius: 18,
                    border: '1.5px solid rgba(255, 255, 255, 0.12)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      height: 140,
                      background: 'linear-gradient(135deg, #7F1D1D 0%, #31060F 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative',
                    }}
                  >
                    <span style={{fontSize: 72}}>🍕</span>
                    <div
                      style={{
                        position: 'absolute',
                        top: 8,
                        right: 8,
                        backgroundColor: '#E11D48',
                        padding: '3px 8px',
                        borderRadius: 6,
                        fontFamily,
                        fontSize: 32,
                        fontWeight: 900,
                        color: '#FFFFFF',
                      }}
                    >
                      FOTO
                    </div>
                  </div>
                  <div style={{padding: '10px 12px'}}>
                    <div
                      style={{
                        fontFamily,
                        fontSize: 32,
                        fontWeight: 800,
                        color: '#FFFFFF',
                      }}
                    >
                      Pizza de Calabresa
                    </div>
                  </div>
                </div>

                {/* Card do Prato 2 */}
                <div
                  style={{
                    backgroundColor: 'rgba(30, 41, 59, 0.95)',
                    borderRadius: 18,
                    border: '1.5px solid rgba(255, 255, 255, 0.12)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      height: 140,
                      background: 'linear-gradient(135deg, #78350F 0%, #1E1B4B 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative',
                    }}
                  >
                    <span style={{fontSize: 72}}>🍔</span>
                    <div
                      style={{
                        position: 'absolute',
                        top: 8,
                        right: 8,
                        backgroundColor: '#E11D48',
                        padding: '3px 8px',
                        borderRadius: 6,
                        fontFamily,
                        fontSize: 32,
                        fontWeight: 900,
                        color: '#FFFFFF',
                      }}
                    >
                      FOTO
                    </div>
                  </div>
                  <div style={{padding: '10px 12px'}}>
                    <div
                      style={{
                        fontFamily,
                        fontSize: 32,
                        fontWeight: 800,
                        color: '#FFFFFF',
                      }}
                    >
                      Burger Gourmet
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* FASE 2: A IA esclarece dúvidas (frames 105 a 160) */}
            {isStep2Active && (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 16,
                  height: '100%',
                  justifyContent: 'center',
                }}
              >
                <div
                  style={{
                    backgroundColor: 'rgba(225, 29, 72, 0.2)',
                    border: '1.5px solid #E11D48',
                    borderRadius: 14,
                    padding: '8px 12px',
                    textAlign: 'center',
                  }}
                >
                  <span
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 800,
                      color: '#FFFFFF',
                    }}
                  >
                    IA RESPONDE NA HORA ⚡
                  </span>
                </div>

                {/* Pergunta do Cliente */}
                <div
                  style={{
                    alignSelf: 'flex-start',
                    maxWidth: '85%',
                    backgroundColor: '#1E293B',
                    padding: '14px 18px',
                    borderRadius: '18px 18px 18px 4px',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                  }}
                >
                  <span
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 700,
                      color: '#F8FAFC',
                      lineHeight: 1.25,
                    }}
                  >
                    A pizza tem borda recheada?
                  </span>
                </div>

                {/* Resposta Inteligente da IA */}
                <div
                  style={{
                    alignSelf: 'flex-end',
                    maxWidth: '92%',
                    backgroundColor: '#0F172A',
                    padding: '16px 18px',
                    borderRadius: '18px 18px 4px 18px',
                    border: '2px solid #E11D48',
                    boxShadow: '0 8px 20px rgba(225, 29, 72, 0.35)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      marginBottom: 6,
                    }}
                  >
                    <span style={{fontSize: 32}}>🤖</span>
                    <span
                      style={{
                        fontFamily,
                        fontSize: 32,
                        fontWeight: 900,
                        color: '#FACC15',
                      }}
                    >
                      IA ATENDIMENTO:
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 700,
                      color: '#FFFFFF',
                      lineHeight: 1.25,
                    }}
                  >
                    Sim! Borda de catupiry ou cheddar. Deseja pedir? 🍕
                  </span>
                </div>
              </div>
            )}

            {/* FASE 3: Envia tudo estruturado (frames 160 a 221) */}
            {isStep3Active && (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 16,
                  height: '100%',
                  justifyContent: 'center',
                }}
              >
                <div
                  style={{
                    backgroundColor: 'rgba(16, 185, 129, 0.2)',
                    border: '2px solid #10B981',
                    borderRadius: 14,
                    padding: '10px 14px',
                    textAlign: 'center',
                  }}
                >
                  <span
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 900,
                      color: '#10B981',
                    }}
                  >
                    ✅ PEDIDO ESTRUTURADO
                  </span>
                </div>

                {/* Resumo Pronto para o WhatsApp */}
                <div
                  style={{
                    backgroundColor: '#1E293B',
                    padding: '18px 20px',
                    borderRadius: 20,
                    border: '1.5px solid rgba(255, 255, 255, 0.15)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                  }}
                >
                  <div
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 800,
                      color: '#FACC15',
                    }}
                  >
                    📋 Detalhes do Pedido:
                  </div>
                  <div
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 700,
                      color: '#FFFFFF',
                    }}
                  >
                    • 1x Pizza Calabresa
                  </div>
                  <div
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 700,
                      color: '#FFFFFF',
                    }}
                  >
                    • Borda: Catupiry
                  </div>
                  <div
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 800,
                      color: '#10B981',
                    }}
                  >
                    • Pronto no WhatsApp
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
