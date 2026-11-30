import React from 'react';
import {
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

export const Cena3: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const totalFrames = 202; // 18.43s a 25.16s (6.73s)

  // Fase 1: 18.43s a 21.80s (frames 0 a 101) - "A mensagem já chega organizada no WhatsApp"
  // Fase 2: 21.80s a 25.16s (frames 101 a 202) - "e a equipe cuida do preparo com tranquilidade."
  const isPhase2 = frame >= 101;

  // Câmera dinâmica contínua: push-in constante no B-roll cinematográfico
  const bgScale1 = interpolate(frame, [0, 101], [1.05, 1.15], {
    extrapolateRight: 'clamp',
  });
  const bgScale2 = interpolate(frame, [101, totalFrames], [1.08, 1.18], {
    extrapolateRight: 'clamp',
  });

  // Entrada do cabeçalho superior no frame 0
  const headerSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  // Mockup da mensagem organizada entrando no início da fala (frame 8)
  const mockupSpring = spring({
    frame: frame - 8,
    fps,
    config: {damping: 12, stiffness: 120},
  });

  // Transição para a Fase 2 (equipe na cozinha) aos 21.80s (frame 101)
  const phase2Transition = spring({
    frame: frame - 101,
    fps,
    config: {damping: 13, stiffness: 140},
  });

  // Bullets de benefício da tranquilidade na Fase 2
  const b1Spring = spring({frame: frame - 106, fps, config: {damping: 12, stiffness: 130}});
  const b2Spring = spring({frame: frame - 120, fps, config: {damping: 12, stiffness: 130}});

  // Microinterações de pulso
  const pulseCheck = 1.0 + Math.sin(frame / 9) * 0.04;
  const floatPhone = Math.sin(frame / 11) * 6;

  // Shimmer correndo no card superior a cada 38 frames
  const shimmerCycle = frame % 38;
  const shimmerX = interpolate(shimmerCycle, [0, 20], [-150, 250], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        backgroundColor: '#0A0103',
      }}
    >
      {/* FUNDO CINEMATOGRÁFICO B-ROLL (Equipe e Preparo na Cozinha - eliminando quebra de camisa e monotonia) */}
      {!isPhase2 ? (
        <div
          style={{
            position: 'absolute',
            width: 1080,
            height: 1920,
            transform: `scale(${bgScale1})`,
            transformOrigin: '50% 50%',
          }}
        >
          <Img
            src={staticFile('foto_chef_pizza.jpg')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
          {/* Véu escuro da marca para dar legibilidade máxima aos elementos da interface */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle at center, rgba(30, 4, 10, 0.75) 0%, rgba(15, 2, 5, 0.90) 65%, rgba(5, 0, 2, 0.96) 100%)',
            }}
          />
        </div>
      ) : (
        <div
          style={{
            position: 'absolute',
            width: 1080,
            height: 1920,
            transform: `scale(${bgScale2})`,
            transformOrigin: '50% 50%',
          }}
        >
          <Img
            src={staticFile('foto_equipe_cozinha.jpg')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
          {/* Véu escuro protetor */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle at center, rgba(20, 3, 7, 0.70) 0%, rgba(10, 1, 3, 0.88) 65%, rgba(5, 0, 2, 0.95) 100%)',
            }}
          />
        </div>
      )}

      {/* ÁREA SUPERIOR (y: 165 a 335) - Safe Zone rigorosa */}
      <div
        style={{
          position: 'absolute',
          top: 165,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          zIndex: 30,
        }}
      >
        {/* Pill de Categoria: O RESULTADO */}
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
              backgroundColor: '#10B981',
              padding: '6px 22px',
              borderRadius: 20,
              boxShadow: '0 4px 15px rgba(16, 185, 129, 0.4)',
              transform: `scale(${pulseCheck})`,
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: 1,
                textTransform: 'uppercase',
              }}
            >
              ✅ O RESULTADO
            </span>
          </div>
        </div>

        {/* Card Dinâmico Superior com Shimmer (Fase 1: PEDIDO ORGANIZADO | Fase 2: EQUIPE TRANQUILA) */}
        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            width: '100%',
            maxWidth: 960,
            backgroundColor: 'rgba(20, 4, 8, 0.94)',
            borderRadius: 20,
            border: isPhase2
              ? '2px solid rgba(250, 204, 21, 0.7)'
              : '2px solid rgba(16, 185, 129, 0.7)',
            padding: '12px 24px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.8)',
            minHeight: 80,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
          }}
        >
          {/* Brilho dinâmico correndo pelo card */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              width: 120,
              background:
                'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.35), transparent)',
              transform: `translateX(${shimmerX}%) skewX(-20deg)`,
              pointerEvents: 'none',
            }}
          />

          {!isPhase2 ? (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
              }}
            >
              <span style={{fontSize: 38}}>📋</span>
              <span
                style={{
                  fontFamily,
                  fontSize: 42,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  textTransform: 'uppercase',
                  letterSpacing: 0.5,
                }}
              >
                PEDIDO ORGANIZADO NO WHATSAPP
              </span>
            </div>
          ) : (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                transform: `scale(${phase2Transition * pulseCheck})`,
              }}
            >
              <span style={{fontSize: 40}}>🍽️</span>
              <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                <span
                  style={{
                    fontFamily,
                    fontSize: 40,
                    fontWeight: 900,
                    color: '#FACC15',
                    textTransform: 'uppercase',
                    letterSpacing: 0.5,
                  }}
                >
                  EQUIPE FOCADA NO PREPARO
                </span>
                <span style={{fontSize: 32}}>✨</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ÁREA CENTRAL DINÂMICA: QUEBRA O MOLDE COM ELEMENTOS VISUAIS ESPECÍFICOS */}
      {!isPhase2 ? (
        /* FASE 1: Mockup animado do WhatsApp mostrando o pedido formatado e pronto */
        <div
          style={{
            position: 'absolute',
            top: 480,
            left: 90,
            right: 90,
            height: 740,
            backgroundColor: 'rgba(11, 20, 27, 0.96)',
            borderRadius: 36,
            border: '3px solid rgba(255, 255, 255, 0.22)',
            boxShadow:
              '0 30px 70px rgba(0, 0, 0, 0.85), 0 0 40px rgba(16, 185, 129, 0.2)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            transform: `translateY(${floatPhone}px) scale(${Math.max(0, mockupSpring)})`,
            opacity: mockupSpring,
            zIndex: 25,
          }}
        >
          {/* Header do WhatsApp */}
          <div
            style={{
              backgroundColor: '#1F2C34',
              padding: '16px 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1.5px solid rgba(255, 255, 255, 0.12)',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  backgroundColor: '#25D366',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width="26" height="26" viewBox="0 0 24 24" fill="#FFFFFF">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.173.086.275.072.376-.044.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.203c.043.072.043.419-.101.824z" />
                </svg>
              </div>
              <div>
                <div
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 800,
                    color: '#FFFFFF',
                  }}
                >
                  WhatsApp • Pedido Formatado
                </div>
                <div
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 600,
                    color: '#25D366',
                  }}
                >
                  ● Pronto para a cozinha
                </div>
              </div>
            </div>
            <div
              style={{
                backgroundColor: '#10B981',
                padding: '6px 14px',
                borderRadius: 16,
                fontFamily,
                fontSize: 32,
                fontWeight: 900,
                color: '#FFFFFF',
              }}
            >
              ✓ ORGANIZADO
            </div>
          </div>

          {/* Mensagem Formatada com o Pedido Estruturado */}
          <div
            style={{
              padding: '24px 28px',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              justifyContent: 'center',
              flex: 1,
            }}
          >
            <div
              style={{
                backgroundColor: '#1E293B',
                border: '2px solid rgba(16, 185, 129, 0.6)',
                borderRadius: 22,
                padding: '20px 24px',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                boxShadow: '0 12px 30px rgba(0, 0, 0, 0.7)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.15)',
                  paddingBottom: 8,
                }}
              >
                <span
                  style={{
                    fontFamily,
                    fontSize: 34,
                    fontWeight: 900,
                    color: '#FACC15',
                  }}
                >
                  NOVO PEDIDO #1042
                </span>
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 800,
                    color: '#4ADE80',
                  }}
                >
                  ✓ ESTRUTURADO
                </span>
              </div>
              <div
                style={{
                  fontFamily,
                  fontSize: 34,
                  fontWeight: 700,
                  color: '#FFFFFF',
                  lineHeight: 1.3,
                }}
              >
                • 1x Pizza Calabresa (Borda Catupiry)
              </div>
              <div
                style={{
                  fontFamily,
                  fontSize: 34,
                  fontWeight: 700,
                  color: '#FFFFFF',
                  lineHeight: 1.3,
                }}
              >
                • 1x Burger Gourmet Artesanal
              </div>
              <div
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 700,
                  color: '#94A3B8',
                  marginTop: 4,
                }}
              >
                Tudo respondido pela IA e enviado direto no WhatsApp
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* FASE 2: B-roll da equipe na cozinha preparando pedidos com foco e tranquilidade */
        <div
          style={{
            position: 'absolute',
            top: 500,
            left: 60,
            right: 60,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 20,
            zIndex: 25,
          }}
        >
          {/* Card de Benefício 1 */}
          <div
            style={{
              width: '100%',
              maxWidth: 900,
              backgroundColor: 'rgba(15, 23, 42, 0.94)',
              border: '2px solid rgba(250, 204, 21, 0.6)',
              borderRadius: 24,
              padding: '20px 28px',
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.8)',
              transform: `translateY(${interpolate(b1Spring, [0, 1], [30, 0], {
                extrapolateRight: 'clamp',
              })}px) scale(${Math.max(0, b1Spring)})`,
              opacity: b1Spring,
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                backgroundColor: '#10B981',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 28,
                color: '#FFFFFF',
                fontWeight: 900,
                flexShrink: 0,
              }}
            >
              ✓
            </div>
            <span
              style={{
                fontFamily,
                fontSize: 36,
                fontWeight: 800,
                color: '#FFFFFF',
              }}
            >
              Sem confusão de mensagens soltas
            </span>
          </div>

          {/* Card de Benefício 2 */}
          <div
            style={{
              width: '100%',
              maxWidth: 900,
              backgroundColor: 'rgba(15, 23, 42, 0.94)',
              border: '2px solid rgba(16, 185, 129, 0.6)',
              borderRadius: 24,
              padding: '20px 28px',
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.8)',
              transform: `translateY(${interpolate(b2Spring, [0, 1], [30, 0], {
                extrapolateRight: 'clamp',
              })}px) scale(${Math.max(0, b2Spring)})`,
              opacity: b2Spring,
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                backgroundColor: '#10B981',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 28,
                color: '#FFFFFF',
                fontWeight: 900,
                flexShrink: 0,
              }}
            >
              ✓
            </div>
            <span
              style={{
                fontFamily,
                fontSize: 36,
                fontWeight: 800,
                color: '#FFFFFF',
              }}
            >
              Cozinha cuidando do preparo com agilidade
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
