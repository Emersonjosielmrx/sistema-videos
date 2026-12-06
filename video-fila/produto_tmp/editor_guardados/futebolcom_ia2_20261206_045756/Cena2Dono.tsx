import React from 'react';
import {
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';
import {PizzaGraphic} from './PizzaGraphic';

type Props = {
  fontFamily: string;
};

export const Cena2Dono: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Movimento contínuo de câmera
  const videoScale = interpolate(frame, [0, 212], [1.04, 1.08], {
    extrapolateRight: 'clamp',
  });

  // Deslocamento lateral suave do apresentador para a direita,
  // abrindo o terço esquerdo da tela para o mockup do smartphone
  const shiftX = interpolate(frame, [0, 24], [0, 150], {
    extrapolateRight: 'clamp',
  });

  const isFase2 = frame >= 126;

  // Animação das abas superiores
  const spTab = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 130},
  });

  const spCard2 = spring({
    frame: Math.max(0, frame - 126),
    fps,
    config: {damping: 11, stiffness: 150},
  });

  // Mockup do smartphone: pop-up dinâmico na lateral esquerda
  const spPhone = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: {damping: 14, stiffness: 140},
  });
  const phoneFloat = Math.sin(frame * 0.08) * 8;

  // Rolagem suave do cardápio demonstrando as fotos das pizzas (frames 45 a 105)
  const menuScroll = interpolate(frame, [45, 105], [0, -90], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Animações da Fase 2 (IA respondendo na hora)
  const spMsgCliente = spring({
    frame: Math.max(0, frame - 128),
    fps,
    config: {damping: 12, stiffness: 160},
  });
  const spMsgIA = spring({
    frame: Math.max(0, frame - 142),
    fps,
    config: {damping: 11, stiffness: 160},
  });
  const spBadgeIA = spring({
    frame: Math.max(0, frame - 156),
    fps,
    config: {damping: 12, stiffness: 150},
  });

  // Brilho pulsante na IA
  const iaGlow = Math.sin(frame * 0.25) * 0.5 + 0.5;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        fontFamily,
      }}
    >
      {/* Vídeo do dono com enquadramento seguro, deslocado para a direita */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate(${shiftX}px, 45px) scale(${videoScale})`,
          transformOrigin: 'top center',
        }}
      >
        <OffthreadVideo
          src={staticFile('dono_2.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      {/* Vinheta suave de topo para legibilidade */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 380,
          background:
            'linear-gradient(180deg, rgba(15, 23, 42, 0.78) 0%, rgba(15, 23, 42, 0) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Abas Tecnológicas Duplas: COMO FUNCIONA (y=165) */}
      <div
        style={{
          position: 'absolute',
          top: 165,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          gap: 12,
          transform: `scale(${spTab})`,
          opacity: spTab,
          zIndex: 30,
        }}
      >
        {/* Aba 1: Fotos */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '8px 18px',
            borderRadius: 20,
            background: !isFase2 ? 'rgba(225, 29, 72, 0.95)' : 'rgba(15, 23, 42, 0.75)',
            border: !isFase2 ? '1.5px solid rgba(255, 255, 255, 0.4)' : '1px solid rgba(255, 255, 255, 0.15)',
            boxShadow: !isFase2 ? '0 6px 20px rgba(225, 29, 72, 0.5)' : 'none',
          }}
        >
          <span style={{fontSize: 28}}>📸</span>
          <span
            style={{
              fontSize: 32,
              fontWeight: 800,
              color: !isFase2 ? '#FFFFFF' : '#94A3B8',
              letterSpacing: 1,
              textTransform: 'uppercase',
            }}
          >
            1. FOTOS NO CARDÁPIO
          </span>
        </div>

        {/* Aba 2: IA */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '8px 18px',
            borderRadius: 20,
            background: isFase2 ? '#FACC15' : 'rgba(15, 23, 42, 0.75)',
            border: isFase2 ? '1.5px solid #FFFFFF' : '1px solid rgba(255, 255, 255, 0.15)',
            boxShadow: isFase2 ? `0 6px 20px rgba(250, 204, 21, ${0.5 + iaGlow * 0.3})` : 'none',
          }}
        >
          <span style={{fontSize: 28}}>🤖</span>
          <span
            style={{
              fontSize: 32,
              fontWeight: 900,
              color: isFase2 ? '#111111' : '#94A3B8',
              letterSpacing: 1,
              textTransform: 'uppercase',
            }}
          >
            2. IA RESPONDE
          </span>
        </div>
      </div>

      {/* Card Cinético Descritivo (y=224) */}
      <div
        style={{
          position: 'absolute',
          top: 224,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 30,
        }}
      >
        {!isFase2 ? (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '10px 28px',
              borderRadius: 20,
              background: 'rgba(15, 23, 42, 0.92)',
              border: '1.5px solid rgba(255, 255, 255, 0.2)',
              boxShadow: '0 8px 24px rgba(0,0,0,0.7)',
            }}
          >
            <span style={{fontSize: 34}}>🍕</span>
            <span
              style={{
                fontSize: 34,
                fontWeight: 800,
                color: '#FFFFFF',
                letterSpacing: 1,
                textTransform: 'uppercase',
              }}
            >
              CLIENTE VÊ AS FOTOS DAS PIZZAS
            </span>
          </div>
        ) : (
          <div
            style={{
              transform: `scale(${spCard2})`,
              opacity: spCard2,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '10px 30px',
              borderRadius: 20,
              background: 'rgba(15, 23, 42, 0.92)',
              border: '1.5px solid #FACC15',
              boxShadow: `0 8px 26px rgba(250, 204, 21, ${0.4 + iaGlow * 0.3})`,
            }}
          >
            <span style={{fontSize: 34}}>⚡</span>
            <span
              style={{
                fontSize: 34,
                fontWeight: 900,
                color: '#FACC15',
                letterSpacing: 1.2,
                textTransform: 'uppercase',
              }}
            >
              A IA RESPONDE DÚVIDAS NA HORA
            </span>
          </div>
        )}
      </div>

      {/* Mockup Flutuante de Smartphone na Lateral Esquerda (y=300 a 1220, x=50 a 530) */}
      {/* Demonstra o produto em ação (Show, Don't Tell) sem cobrir o apresentador */}
      <div
        style={{
          position: 'absolute',
          top: 300,
          left: 50,
          width: 480,
          height: 920,
          transform: `translateY(${(1 - spPhone) * 120 + phoneFloat}px) scale(${spPhone}) rotate(-1.5deg)`,
          opacity: spPhone,
          borderRadius: 44,
          background: 'rgba(15, 23, 42, 0.96)',
          border: '3.5px solid rgba(255, 255, 255, 0.28)',
          boxShadow:
            '0 25px 65px rgba(0, 0, 0, 0.9), 0 0 35px rgba(225, 29, 72, 0.35)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          zIndex: 25,
        }}
      >
        {/* Ilha do celular / Câmera */}
        <div
          style={{
            alignSelf: 'center',
            width: 120,
            height: 18,
            borderRadius: 9,
            background: '#020617',
            marginTop: 10,
            marginBottom: 6,
          }}
        />

        {/* FASE 1: Cardápio Digital com Foto Real Apetitosa da Pizza */}
        {!isFase2 ? (
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              padding: '0 20px 20px',
              overflow: 'hidden',
            }}
          >
            {/* Header do App Cardápio */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px 14px',
                borderRadius: 16,
                background: 'rgba(30, 41, 59, 0.95)',
                marginBottom: 12,
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                <span style={{fontSize: 32}}>🍕</span>
                <span style={{fontSize: 32, fontWeight: 900, color: '#FFFFFF'}}>
                  Cardápio Digital
                </span>
              </div>
              <span
                style={{
                  fontSize: 32,
                  fontWeight: 800,
                  color: '#FACC15',
                  background: 'rgba(250, 204, 21, 0.22)',
                  padding: '3px 10px',
                  borderRadius: 10,
                }}
              >
                Celular
              </span>
            </div>

            {/* Container com Rolagem Animada */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
                transform: `translateY(${menuScroll}px)`,
              }}
            >
              {/* Card de Produto 1: Pizza Calabresa Especial com Foto */}
              <div
                style={{
                  background: 'rgba(30, 41, 59, 0.95)',
                  border: '1.5px solid rgba(255, 255, 255, 0.16)',
                  borderRadius: 24,
                  padding: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.5)',
                }}
              >
                {/* Imagem Apetitosa da Pizza com Badge de Foto */}
                <div
                  style={{
                    position: 'relative',
                    width: 220,
                    height: 220,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 12,
                  }}
                >
                  <PizzaGraphic size={210} />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: -4,
                      background: '#FACC15',
                      color: '#0F172A',
                      fontSize: 32,
                      fontWeight: 900,
                      padding: '4px 14px',
                      borderRadius: 12,
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.6)',
                      letterSpacing: 0.5,
                      textTransform: 'uppercase',
                    }}
                  >
                    📸 FOTOS
                  </div>
                </div>

                {/* Título e Ingredientes */}
                <span
                  style={{
                    fontSize: 34,
                    fontWeight: 800,
                    color: '#FFFFFF',
                    textAlign: 'center',
                    marginBottom: 4,
                  }}
                >
                  Calabresa Especial
                </span>
                <span
                  style={{
                    fontSize: 32,
                    fontWeight: 600,
                    color: '#CBD5E1',
                    textAlign: 'center',
                    marginBottom: 12,
                  }}
                >
                  Mussarela, calabresa e orégano
                </span>

                {/* Botão de Pedido */}
                <div
                  style={{
                    width: '100%',
                    padding: '12px 0',
                    borderRadius: 14,
                    background: '#16A34A',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 10,
                    boxShadow: '0 4px 14px rgba(22, 163, 74, 0.5)',
                  }}
                >
                  <span style={{fontSize: 32}}>💬</span>
                  <span
                    style={{
                      fontSize: 32,
                      fontWeight: 800,
                      color: '#FFFFFF',
                      letterSpacing: 0.5,
                    }}
                  >
                    Pedir no WhatsApp
                  </span>
                </div>
              </div>

              {/* Card de Produto 2: Outro item visível na rolagem */}
              <div
                style={{
                  background: 'rgba(30, 41, 59, 0.95)',
                  border: '1.5px solid rgba(255, 255, 255, 0.16)',
                  borderRadius: 20,
                  padding: '12px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <span style={{fontSize: 40}}>🍕</span>
                <div style={{display: 'flex', flexDirection: 'column'}}>
                  <span style={{fontSize: 32, fontWeight: 800, color: '#FFFFFF'}}>
                    Marguerita Suprema
                  </span>
                  <span style={{fontSize: 32, fontWeight: 600, color: '#94A3B8'}}>
                    Molho artesanal e manjericão
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* FASE 2: Simulação da IA Respondendo Dúvidas na Hora */
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              padding: '0 20px 20px',
              overflow: 'hidden',
            }}
          >
            {/* Header do Chat da IA */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 14px',
                borderRadius: 16,
                background: 'rgba(30, 41, 59, 0.9)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 25,
                  background: '#E11D48',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 32,
                }}
              >
                🤖
              </div>
              <div style={{display: 'flex', flexDirection: 'column'}}>
                <span style={{fontSize: 32, fontWeight: 800, color: '#FFFFFF'}}>
                  Atendimento com IA
                </span>
                <span style={{fontSize: 32, fontWeight: 700, color: '#22C55E'}}>
                  Online • Responde na hora
                </span>
              </div>
            </div>

            {/* Mensagem do Cliente */}
            <div
              style={{
                transform: `translateX(${(1 - spMsgCliente) * 40}px) scale(${spMsgCliente})`,
                opacity: spMsgCliente,
                alignSelf: 'flex-end',
                maxWidth: '92%',
                background: 'rgba(51, 65, 85, 0.95)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: '18px 18px 4px 18px',
                padding: '12px 16px',
                marginBottom: 14,
                boxShadow: '0 6px 18px rgba(0, 0, 0, 0.4)',
              }}
            >
              <span style={{fontSize: 32, fontWeight: 700, color: '#FFFFFF'}}>
                "Tem borda recheada?"
              </span>
            </div>

            {/* Balão da IA Respondendo Imediatamente */}
            {frame >= 142 && (
              <div
                style={{
                  transform: `translateX(${(1 - spMsgIA) * -40}px) scale(${spMsgIA})`,
                  opacity: spMsgIA,
                  alignSelf: 'flex-start',
                  maxWidth: '96%',
                  background: 'rgba(6, 78, 59, 0.95)',
                  border: '1.5px solid #22C55E',
                  borderRadius: '18px 18px 18px 4px',
                  padding: '12px 16px',
                  marginBottom: 16,
                  boxShadow: `0 8px 24px rgba(6, 78, 59, 0.6), 0 0 16px rgba(34, 197, 94, 0.35)`,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    marginBottom: 6,
                  }}
                >
                  <span style={{fontSize: 32}}>⚡</span>
                  <span
                    style={{
                      fontSize: 32,
                      fontWeight: 900,
                      color: '#FACC15',
                      letterSpacing: 0.5,
                    }}
                  >
                    IA RESPONDE NA HORA:
                  </span>
                </div>
                <span style={{fontSize: 32, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.3}}>
                  "Temos sim! Borda de catupiry e cheddar." 🍕
                </span>
              </div>
            )}

            {/* Selo de Eficiência no Rodapé do Mockup */}
            {frame >= 156 && (
              <div
                style={{
                  marginTop: 'auto',
                  transform: `scale(${spBadgeIA})`,
                  opacity: spBadgeIA,
                  padding: '12px 16px',
                  borderRadius: 14,
                  background: 'rgba(250, 204, 21, 0.2)',
                  border: '1.5px solid #FACC15',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                }}
              >
                <span style={{fontSize: 32}}>⚡</span>
                <span
                  style={{
                    fontSize: 32,
                    fontWeight: 900,
                    color: '#FACC15',
                    letterSpacing: 0.5,
                    textTransform: 'uppercase',
                  }}
                >
                  Responde dúvidas na hora
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
