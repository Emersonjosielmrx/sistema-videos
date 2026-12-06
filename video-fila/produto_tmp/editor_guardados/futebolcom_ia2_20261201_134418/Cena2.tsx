import React from 'react';
import {useCurrentFrame, useVideoConfig, interpolate, spring, staticFile, Img} from 'remotion';
import {BRIEFING, FONT} from './constants';

export const Cena2: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Movimento de câmera dinâmico no background b-roll do salão de mesas
  const scale = interpolate(frame, [0, 260], [2.7, 2.9], {
    extrapolateRight: 'clamp',
  });
  const panX = interpolate(frame, [0, 260], [0, -20], {
    extrapolateRight: 'clamp',
  });

  // Leve rotação de perspectiva no smartphone
  const rotY = interpolate(frame, [0, 260], [3, -2], {
    extrapolateRight: 'clamp',
  });

  // Entrada do smartphone
  const phoneSpring = spring({
    frame,
    fps,
    config: {damping: 13, mass: 0.85},
  });

  // Fase 1: Seleção de opções no cardápio (sincronizada com a fala)
  const opt1Active = frame >= 45;
  const opt2Active = frame >= 75;
  const opt3Active = frame >= 100;

  // Fase 2: Transição para o WhatsApp a partir do frame 125 (~14.2s em "e manda pelo WhatsApp")
  const transicaoWhatsApp = interpolate(frame, [120, 135], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Animações de mensagens do WhatsApp
  const msg1Spring = spring({
    frame: frame - 128,
    fps,
    config: {damping: 12, mass: 0.8},
  });

  const isTyping = frame >= 142 && frame < 165;

  const msg2Spring = spring({
    frame: frame - 165,
    fps,
    config: {damping: 12, mass: 0.8},
  });

  const msg3Spring = spring({
    frame: frame - 195,
    fps,
    config: {damping: 12, mass: 0.8},
  });

  // Badge IA aos ~16.1s (frame 185)
  const iaBadgeSpring = spring({
    frame: frame - 185,
    fps,
    config: {damping: 11, mass: 0.8},
  });

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        fontFamily: FONT,
      }}
    >
      {/* Background B-roll focado nas mesas e clientes da lanchonete (sem o apresentador) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
        }}
      >
        <Img
          src={staticFile('img_2.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '10% 40%',
            transform: `scale(${scale}) translateX(${panX}px)`,
            filter: 'blur(10px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(20,3,7,0.92) 0%, rgba(49,6,15,0.86) 50%, rgba(15,2,6,0.96) 100%)',
          }}
        />
      </div>

      {/* Rótulo Topo: COMO FUNCIONA (Safe zone: y = 175) */}
      <div
        style={{
          position: 'absolute',
          top: 175,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 10,
        }}
      >
        <div
          style={{
            background: 'rgba(20, 3, 7, 0.95)',
            border: `2px solid ${BRIEFING.cores.apoio}`,
            borderRadius: 24,
            padding: '10px 28px',
            boxShadow: '0 8px 24px rgba(250, 204, 21, 0.35)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <span style={{fontSize: 32}}>📱</span>
          <span
            style={{
              fontSize: 34,
              fontWeight: 900,
              color: BRIEFING.cores.apoio,
              letterSpacing: 1.5,
              textTransform: 'uppercase',
            }}
          >
            Como Funciona
          </span>
        </div>
      </div>

      {/* Mockup de Smartphone 9:16 com Demonstração Visual do Cardápio Interativo */}
      <div
        style={{
          position: 'absolute',
          top: 240,
          left: 175,
          width: 730,
          perspective: 1200,
          zIndex: 10,
          transform: `scale(${phoneSpring})`,
        }}
      >
        <div
          style={{
            width: '100%',
            height: 1050,
            background: '#0B1014',
            borderRadius: 42,
            border: '5px solid #2A3942',
            boxShadow: '0 25px 65px rgba(0, 0, 0, 0.95), 0 0 35px rgba(225, 29, 72, 0.25)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            transform: `rotateY(${rotY}deg)`,
            position: 'relative',
          }}
        >
          {/* Barra de Status Oficial do Celular */}
          <div
            style={{
              background: '#1F2C34',
              padding: '8px 22px 4px 22px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              color: '#8696A0',
              fontSize: 32,
              fontWeight: 700,
              zIndex: 20,
            }}
          >
            <span>20:14</span>
            <div style={{display: 'flex', gap: 10, alignItems: 'center'}}>
              <span>📶 5G</span>
              <span>🔋 98%</span>
            </div>
          </div>

          {/* FASE 1: Tela do CARDÁPIO DIGITAL com Fotos e Seleção de Opções (0 a 125 frames) */}
          <div
            style={{
              position: 'absolute',
              top: 48,
              left: 0,
              right: 0,
              bottom: 0,
              display: 'flex',
              flexDirection: 'column',
              background: '#0F172A',
              opacity: 1 - transicaoWhatsApp,
              pointerEvents: transicaoWhatsApp >= 0.5 ? 'none' : 'auto',
              transform: `translateY(${transicaoWhatsApp * -40}px)`,
              transition: 'opacity 0.2s',
            }}
          >
            {/* Header do Cardápio */}
            <div
              style={{
                background: `linear-gradient(90deg, ${BRIEFING.cores.marca}, #9F1239)`,
                padding: '14px 22px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                <span style={{fontSize: 34}}>🍔</span>
                <span
                  style={{
                    fontSize: 34,
                    fontWeight: 900,
                    color: '#FFFFFF',
                    letterSpacing: 1,
                  }}
                >
                  CARDÁPIO DIGITAL
                </span>
              </div>
              <span
                style={{
                  background: BRIEFING.cores.apoio,
                  color: '#000000',
                  fontSize: 32,
                  fontWeight: 900,
                  padding: '4px 12px',
                  borderRadius: 10,
                }}
              >
                FOTOS REAIS
              </span>
            </div>

            {/* Showcase Visual do Lanche com Visual Apetitoso ('Show, Don't Tell') */}
            <div
              style={{
                padding: '18px 22px',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
                overflow: 'hidden',
              }}
            >
              {/* Card Ilustrado do Burger Gourmet */}
              <div
                style={{
                  background: 'linear-gradient(145deg, #1E293B, #0F172A)',
                  borderRadius: 22,
                  border: '2px solid rgba(225, 29, 72, 0.4)',
                  padding: '16px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                  boxShadow: '0 10px 25px rgba(0,0,0,0.6)',
                }}
              >
                {/* Visual Apetitoso estilizado do Burger Gourmet */}
                <div
                  style={{
                    width: 140,
                    height: 140,
                    borderRadius: 20,
                    background: 'radial-gradient(circle, #78350F 0%, #451A03 100%)',
                    border: '3px solid #F59E0B',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 8px 20px rgba(245, 158, 11, 0.35)',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <span style={{fontSize: 76}}>🍔</span>
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      background: 'rgba(0,0,0,0.7)',
                      color: '#FDE047',
                      fontSize: 32,
                      fontWeight: 900,
                      textAlign: 'center',
                      padding: '2px 0',
                    }}
                  >
                    ARTESANAL
                  </div>
                </div>

                {/* Detalhes do produto */}
                <div style={{display: 'flex', flexDirection: 'column', gap: 6, flex: 1}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                    <span
                      style={{
                        background: '#EF4444',
                        color: '#FFFFFF',
                        fontSize: 32,
                        fontWeight: 900,
                        padding: '2px 8px',
                        borderRadius: 6,
                      }}
                    >
                      MAIS PEDIDO
                    </span>
                  </div>
                  <div style={{fontSize: 36, fontWeight: 900, color: '#FFFFFF'}}>
                    Burger da Casa
                  </div>
                  <div style={{fontSize: 32, color: '#94A3B8', fontWeight: 600}}>
                    Blend suculento, brioche e cheddar
                  </div>
                </div>
              </div>

              {/* Seção Interativa: Cliente selecionando as opções */}
              <div
                style={{
                  background: 'rgba(30, 41, 59, 0.7)',
                  borderRadius: 18,
                  padding: '14px 18px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                  border: '1.5px solid rgba(255,255,255,0.08)',
                }}
              >
                <div
                  style={{
                    fontSize: 32,
                    fontWeight: 900,
                    color: BRIEFING.cores.apoio,
                    letterSpacing: 1,
                    textTransform: 'uppercase',
                  }}
                >
                  ⚙️ Selecione as opções:
                </div>

                {/* Opção 1: Molho Especial */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    background: opt1Active ? 'rgba(16, 185, 129, 0.18)' : 'rgba(15, 23, 42, 0.5)',
                    border: opt1Active ? '2px solid #10B981' : '1.5px solid #334155',
                    borderRadius: 12,
                    padding: '8px 14px',
                    transition: 'all 0.2s',
                  }}
                >
                  <span style={{fontSize: 32, color: opt1Active ? '#10B981' : '#64748B'}}>
                    {opt1Active ? '☑️' : '⬜'}
                  </span>
                  <span
                    style={{
                      fontSize: 34,
                      fontWeight: 700,
                      color: opt1Active ? '#FFFFFF' : '#CBD5E1',
                    }}
                  >
                    Molho especial à parte
                  </span>
                </div>

                {/* Opção 2: Sem Cebola */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    background: opt2Active ? 'rgba(250, 204, 21, 0.18)' : 'rgba(15, 23, 42, 0.5)',
                    border: opt2Active ? '2px solid #FACC15' : '1.5px solid #334155',
                    borderRadius: 12,
                    padding: '8px 14px',
                    transition: 'all 0.2s',
                  }}
                >
                  <span style={{fontSize: 32, color: opt2Active ? '#FACC15' : '#64748B'}}>
                    {opt2Active ? '☑️' : '⬜'}
                  </span>
                  <span
                    style={{
                      fontSize: 34,
                      fontWeight: 700,
                      color: opt2Active ? '#FFFFFF' : '#CBD5E1',
                    }}
                  >
                    Observação: Sem cebola
                  </span>
                </div>

                {/* Opção 3: Batata Rústica */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    background: opt3Active ? 'rgba(16, 185, 129, 0.18)' : 'rgba(15, 23, 42, 0.5)',
                    border: opt3Active ? '2px solid #10B981' : '1.5px solid #334155',
                    borderRadius: 12,
                    padding: '8px 14px',
                    transition: 'all 0.2s',
                  }}
                >
                  <span style={{fontSize: 32, color: opt3Active ? '#10B981' : '#64748B'}}>
                    {opt3Active ? '☑️' : '⬜'}
                  </span>
                  <span
                    style={{
                      fontSize: 34,
                      fontWeight: 700,
                      color: opt3Active ? '#FFFFFF' : '#CBD5E1',
                    }}
                  >
                    Acompanha Batata Rústica
                  </span>
                </div>
              </div>

              {/* Botão de Envio animado */}
              <div
                style={{
                  background: 'linear-gradient(90deg, #25D366, #128C7E)',
                  borderRadius: 16,
                  padding: '16px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 12,
                  boxShadow: '0 8px 24px rgba(37, 211, 102, 0.4)',
                }}
              >
                <span style={{fontSize: 34}}>📲</span>
                <span
                  style={{
                    fontSize: 34,
                    fontWeight: 900,
                    color: '#FFFFFF',
                    textTransform: 'uppercase',
                  }}
                >
                  Enviar para o WhatsApp
                </span>
              </div>
            </div>
          </div>

          {/* FASE 2: Tela do WHATSAPP com IA (a partir de ~frame 125) */}
          <div
            style={{
              position: 'absolute',
              top: 48,
              left: 0,
              right: 0,
              bottom: 0,
              display: 'flex',
              flexDirection: 'column',
              background: '#0B141A',
              opacity: transicaoWhatsApp,
              pointerEvents: transicaoWhatsApp >= 0.5 ? 'auto' : 'none',
              transform: `translateY(${(1 - transicaoWhatsApp) * 40}px)`,
              transition: 'opacity 0.2s',
            }}
          >
            {/* Header do WhatsApp */}
            <div
              style={{
                background: '#1F2C34',
                padding: '12px 18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid #2A3942',
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 22,
                    background: BRIEFING.cores.marca,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 22,
                    fontWeight: 900,
                    color: '#FFFFFF',
                  }}
                >
                  CD
                </div>
                <div>
                  <div style={{fontSize: 34, fontWeight: 800, color: '#E9EDEF'}}>
                    Cardápio Digital
                  </div>
                  <div style={{fontSize: 32, color: '#25D366', fontWeight: 600}}>
                    ● Online • Atendimento IA
                  </div>
                </div>
              </div>
              <div
                style={{
                  fontSize: 32,
                  color: '#8696A0',
                  background: 'rgba(255, 255, 255, 0.08)',
                  padding: '4px 12px',
                  borderRadius: 10,
                }}
              >
                Simulação
              </div>
            </div>

            {/* Mensagens Sincronizadas com IA */}
            <div
              style={{
                padding: '16px 18px',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              {/* Mensagem 1 - Cliente */}
              {frame >= 128 && (
                <div
                  style={{
                    alignSelf: 'flex-start',
                    maxWidth: '92%',
                    background: '#202C33',
                    borderRadius: '16px 16px 16px 4px',
                    padding: '12px 18px',
                    transform: `scale(${msg1Spring})`,
                    opacity: msg1Spring,
                  }}
                >
                  <div style={{fontSize: 34, color: '#E9EDEF', lineHeight: 1.3}}>
                    Boa noite! Esse lanche acompanha molho especial?
                  </div>
                  <div
                    style={{
                      fontSize: 32,
                      color: '#8696A0',
                      textAlign: 'right',
                      marginTop: 2,
                    }}
                  >
                    20:14
                  </div>
                </div>
              )}

              {/* Digitando IA */}
              {isTyping && (
                <div
                  style={{
                    alignSelf: 'flex-end',
                    background: '#005C4B',
                    borderRadius: '16px 16px 4px 16px',
                    padding: '10px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <span style={{fontSize: 32, color: '#D9FDD3', fontWeight: 600}}>
                    🤖 IA digitando...
                  </span>
                </div>
              )}

              {/* Mensagem 2 - Empresa com IA */}
              {frame >= 165 && (
                <div
                  style={{
                    alignSelf: 'flex-end',
                    maxWidth: '94%',
                    background: '#005C4B',
                    borderRadius: '16px 16px 4px 16px',
                    padding: '12px 18px',
                    transform: `scale(${msg2Spring})`,
                    opacity: msg2Spring,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      marginBottom: 4,
                    }}
                  >
                    <span
                      style={{
                        background: BRIEFING.cores.apoio,
                        color: '#000000',
                        fontSize: 32,
                        fontWeight: 900,
                        padding: '2px 8px',
                        borderRadius: 6,
                      }}
                    >
                      IA
                    </span>
                    <span style={{fontSize: 32, color: '#D9FDD3', fontWeight: 700}}>
                      Resposta na hora
                    </span>
                  </div>
                  <div style={{fontSize: 34, color: '#E9EDEF', lineHeight: 1.3}}>
                    Olá! Sim, acompanha o molho da casa. Você pode ver as fotos e montar o pedido no cardápio.
                  </div>
                  <div
                    style={{
                      fontSize: 32,
                      color: '#8696A0',
                      textAlign: 'right',
                      marginTop: 2,
                    }}
                  >
                    20:14 ✓✓
                  </div>
                </div>
              )}

              {/* Mensagem 3 - Cliente com Pedido Enviado */}
              {frame >= 195 && (
                <div
                  style={{
                    alignSelf: 'flex-start',
                    maxWidth: '94%',
                    background: '#202C33',
                    borderRadius: '16px 16px 16px 4px',
                    padding: '12px 18px',
                    border: `2px solid ${BRIEFING.cores.apoio}`,
                    transform: `scale(${msg3Spring})`,
                    opacity: msg3Spring,
                  }}
                >
                  <div style={{fontSize: 34, color: '#E9EDEF', lineHeight: 1.3}}>
                    Perfeito! Acabei de enviar o pedido selecionado pelo cardápio. ✅
                  </div>
                  <div
                    style={{
                      fontSize: 32,
                      color: '#8696A0',
                      textAlign: 'right',
                      marginTop: 2,
                    }}
                  >
                    20:15
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Badge Flutuante IA (frame >= 185) */}
      {frame >= 185 && (
        <div
          style={{
            position: 'absolute',
            top: 1320,
            left: 100,
            right: 100,
            display: 'flex',
            justifyContent: 'center',
            transform: `scale(${iaBadgeSpring})`,
            zIndex: 10,
          }}
        >
          <div
            style={{
              background: 'rgba(20, 4, 8, 0.95)',
              border: `2px solid ${BRIEFING.cores.apoio}`,
              borderRadius: 22,
              padding: '12px 28px',
              boxShadow: '0 10px 30px rgba(250, 204, 21, 0.4)',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <span style={{fontSize: 34}}>⚡</span>
            <div style={{display: 'flex', flexDirection: 'column'}}>
              <span
                style={{
                  fontSize: 34,
                  fontWeight: 900,
                  color: BRIEFING.cores.apoio,
                }}
              >
                APOIO DA INTELIGÊNCIA ARTIFICIAL
              </span>
              <span style={{fontSize: 32, color: '#FFFFFF', fontWeight: 600}}>
                Responde dúvidas e orienta o cliente
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
