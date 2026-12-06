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

export const Cena4: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const totalFrames = 115; // 25.16s a 29.0s (3.84s)

  // Zoom contínuo no fundo da cena inteira (1.05 -> 1.18)
  const bgScale = interpolate(frame, [0, totalFrames], [1.05, 1.18], {
    extrapolateRight: 'clamp',
  });

  // Entradas imediatas no início da locução "Chame a gente no direct":
  // 1. Tag de categoria (frame 0)
  const tagSpring = spring({frame, fps, config: {damping: 14, stiffness: 140}});

  // 2. Marca (frame 0)
  const brandSpring = spring({frame, fps, config: {damping: 12, stiffness: 130}});

  // 3. Frase resumo do produto (frame 0)
  const descSpring = spring({frame, fps, config: {damping: 12, stiffness: 130}});

  // 4. Card de Benefícios completo e legível desde o frame 0
  const cardSpring = spring({frame, fps, config: {damping: 13, stiffness: 130}});

  // 5. Botão CTA Principal entrando IMEDIATAMENTE com pop/bounce na fala "Chame a gente no direct"
  const ctaSpring = spring({frame, fps, config: {damping: 10, stiffness: 160}});

  // 6. Arroba Oficial sincronizado desde o primeiro instante (frame 2)
  const arrobaSpring = spring({frame: frame - 2, fps, config: {damping: 12, stiffness: 140}});

  // Pulso contínuo de escala no botão CTA (1.00 para 1.05)
  const buttonPulse = 1.0 + Math.sin((frame * Math.PI) / 10) * 0.04;

  // Efeito contínuo de brilho / sweep correndo pelo botão a cada 30 frames (1 segundo) até o fim
  const shimmerCycle = frame % 30;
  const shimmerX = interpolate(shimmerCycle, [0, 20], [-150, 250], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Pulso sutil no halo luminoso do CTA
  const glowPulse = 0.5 + Math.sin(frame / 6) * 0.2;

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        backgroundColor: '#31060F',
      }}
    >
      {/* Fundo com zoom contínuo e véu escuro protetor */}
      <div
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          transform: `scale(${bgScale})`,
          transformOrigin: 'center center',
        }}
      >
        <Img
          src={staticFile('img_4.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'blur(10px)',
          }}
        />
        {/* Véu escuro da marca para contraste absoluto */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at center, rgba(49, 6, 15, 0.85) 0%, rgba(15, 2, 5, 0.96) 80%, rgba(5, 0, 2, 0.98) 100%)',
          }}
        />
      </div>

      {/* Container Central posicionado estritamente dentro da Safe Zone (termina em y=1510, antes de 1580) */}
      <div
        style={{
          position: 'absolute',
          top: 185,
          bottom: 410,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 20,
        }}
      >
        {/* Bloco Superior: Tag + Marca + Resumo */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '100%',
          }}
        >
          {/* Tag de Público */}
          <div
            style={{
              transform: `scale(${Math.max(0, tagSpring)})`,
              opacity: tagSpring,
              marginBottom: 14,
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(250, 204, 21, 0.15)',
                border: '1.5px solid #FACC15',
                padding: '8px 24px',
                borderRadius: 24,
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: '#FACC15',
                  letterSpacing: 1,
                  textTransform: 'uppercase',
                }}
              >
                RESTAURANTES, LANCHONETES & DELIVERY
              </span>
            </div>
          </div>

          {/* Nome da Marca Grande */}
          <div
            style={{
              transform: `scale(${Math.max(0, brandSpring)})`,
              opacity: brandSpring,
              textAlign: 'center',
              marginBottom: 12,
            }}
          >
            <h1
              style={{
                margin: 0,
                fontFamily,
                fontSize: 68,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: 0.5,
                textTransform: 'uppercase',
                textShadow: '0 8px 30px rgba(225, 29, 72, 0.55)',
              }}
            >
              CARDÁPIO DIGITAL
            </h1>
          </div>

          {/* Frase Fato Autorizada */}
          <div
            style={{
              transform: `scale(${Math.max(0, descSpring)})`,
              opacity: descSpring,
              textAlign: 'center',
              maxWidth: 900,
            }}
          >
            <p
              style={{
                margin: 0,
                fontFamily,
                fontSize: 36,
                fontWeight: 600,
                color: '#E2E8F0',
                lineHeight: 1.35,
              }}
            >
              Cardápio digital no WhatsApp com atendimento por IA
            </p>
          </div>
        </div>

        {/* Bloco Intermediário: Card com 3 Benefícios Reais 100% Claros e Contrastantes desde o Frame 0 */}
        <div
          style={{
            width: '100%',
            maxWidth: 940,
            backgroundColor: 'rgba(15, 2, 5, 0.92)',
            borderRadius: 24,
            border: '2px solid rgba(225, 29, 72, 0.4)',
            padding: '24px 32px',
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.75)',
            transform: `scale(${Math.max(0, cardSpring)})`,
            opacity: cardSpring,
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
          }}
        >
          {/* Item 1: Fotos dos pratos direto no celular */}
          <div
            style={{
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
                fontSize: 26,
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
                fontSize: 34,
                fontWeight: 700,
                color: '#FFFFFF',
              }}
            >
              Fotos dos pratos direto no celular
            </span>
          </div>

          {/* Item 2: Pedido chega pronto no WhatsApp */}
          <div
            style={{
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
                fontSize: 26,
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
                fontSize: 34,
                fontWeight: 700,
                color: '#FFFFFF',
              }}
            >
              Pedido chega pronto no WhatsApp
            </span>
          </div>

          {/* Item 3: IA tira dúvidas dos clientes na hora (100% contraste branco) */}
          <div
            style={{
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
                fontSize: 26,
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
                fontSize: 34,
                fontWeight: 700,
                color: '#FFFFFF',
              }}
            >
              IA tira dúvidas dos clientes na hora
            </span>
          </div>
        </div>

        {/* Bloco Inferior: Botão CTA com Entrada Imediata + Shimmer Sweep Contínuo + Arroba */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '100%',
            gap: 18,
          }}
        >
          {/* Botão de Ação: "CHAME NO DIRECT" */}
          <div
            style={{
              transform: `scale(${Math.max(0, ctaSpring) * buttonPulse})`,
              opacity: ctaSpring,
              width: '100%',
              maxWidth: 900,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                position: 'relative',
                width: '100%',
                padding: '22px 36px',
                borderRadius: 28,
                background: 'linear-gradient(135deg, #E11D48 0%, #BE123C 100%)',
                boxShadow: `0 18px 45px rgba(225, 29, 72, 0.65), 0 0 25px rgba(225, 29, 72, ${glowPulse})`,
                textAlign: 'center',
                overflow: 'hidden',
                border: '2px solid rgba(255, 255, 255, 0.35)',
              }}
            >
              {/* Efeito Sheen / Sweep contínuo correndo pelo botão a cada 1.0s */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  width: 140,
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.5) 50%, transparent 100%)',
                  transform: `translateX(${shimmerX}%) skewX(-25deg)`,
                  pointerEvents: 'none',
                }}
              />

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 16,
                }}
              >
                <span
                  style={{
                    fontFamily,
                    fontSize: 48,
                    fontWeight: 900,
                    color: '#FFFFFF',
                    letterSpacing: 1.5,
                    textTransform: 'uppercase',
                  }}
                >
                  CHAME NO DIRECT
                </span>
                <span style={{fontSize: 44, color: '#FFFFFF'}}>➜</span>
              </div>
            </div>
          </div>

          {/* Card do Arroba Oficial */}
          <div
            style={{
              transform: `scale(${Math.max(0, arrobaSpring)})`,
              opacity: arrobaSpring,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                backgroundColor: 'rgba(10, 1, 3, 0.94)',
                border: '1.5px solid rgba(255, 255, 255, 0.2)',
                padding: '10px 30px',
                borderRadius: 24,
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.8)',
              }}
            >
              {/* Ícone Instagram SVG */}
              <svg width="34" height="34" viewBox="0 0 24 24" fill="#FFFFFF">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
              <span
                style={{
                  fontFamily,
                  fontSize: 38,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  letterSpacing: 0.5,
                }}
              >
                @futebolcom.ia2
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
