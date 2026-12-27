import React from 'react';
import {
  Img,
  interpolate,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig
} from 'remotion';

interface Props {
  fontFamily: string;
}

export const Cena2: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Duration is 221 frames (12.33s to 19.68s = 7.35s)
  // Continuous Ken Burns slow zoom and pan on background video
  const bgScale = interpolate(frame, [0, 221], [1.02, 1.10], {
    extrapolateRight: 'clamp'
  });
  const bgPanX = interpolate(frame, [0, 221], [0, -25], {
    extrapolateRight: 'clamp'
  });

  // Crossfade in at start and out at end
  const sceneOpacity = interpolate(frame, [0, 10, 211, 221], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  // Top Badge (y=165)
  const badgeSpring = spring({
    frame: frame - 4,
    fps,
    config: {damping: 14, mass: 0.8, stiffness: 120}
  });

  // Title at y=240
  const titleSpring = spring({
    frame: frame - 10,
    fps,
    config: {damping: 12, mass: 0.7, stiffness: 130}
  });

  // Smartphone 3D Mockup Entry (y=320)
  const phoneSpring = spring({
    frame: frame - 6,
    fps,
    config: {damping: 14, mass: 0.8, stiffness: 110}
  });

  // Micro floating animation for the 3D phone
  const phoneFloatY = Math.sin(frame * 0.08) * 8;
  const phoneRotY = -7 + Math.sin(frame * 0.06) * 1.5;

  // Chat message 1 (Customer: ready from start)
  const msg1Spring = spring({
    frame: frame - 4,
    fps,
    config: {damping: 12, mass: 0.6, stiffness: 140}
  });

  // Chat message 2 (AI Card reply: synced to speech "A IA esclarece" at 12.82s = frame 15)
  const msg2Spring = spring({
    frame: frame - 16,
    fps,
    config: {damping: 12, mass: 0.6, stiffness: 140}
  });

  // Chat message 3 (Link text: f=108 = ~15.9s)
  const msg3Spring = spring({
    frame: frame - 108,
    fps,
    config: {damping: 12, mass: 0.6, stiffness: 140}
  });

  // Digital Menu Card popup (f=128 = ~16.6s)
  const menuSpring = spring({
    frame: frame - 128,
    fps,
    config: {damping: 12, mass: 0.7, stiffness: 130}
  });
  const menuPulse = frame >= 128 ? 1 + 0.02 * Math.sin((frame - 128) * 0.25) : 1;

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        opacity: sceneOpacity,
        fontFamily
      }}
    >
      {/* Background Video (Customer in restaurant) with slow Ken Burns zoom & pan */}
      <div
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          transform: `scale(${bgScale}) translateX(${bgPanX}px)`,
          transformOrigin: 'center center'
        }}
      >
        <OffthreadVideo
          src={staticFile('video_2.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
        />
        {/* Dark wine and charcoal gradient overlay to emphasize mockup */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(15, 2, 6, 0.92) 0%, rgba(20, 4, 10, 0.78) 45%, rgba(15, 2, 6, 0.94) 100%)'
          }}
        />
      </div>

      {/* Top Badge (y=165) */}
      <div
        style={{
          position: 'absolute',
          top: 165,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${badgeSpring})`,
          opacity: badgeSpring
        }}
      >
        <div
          style={{
            background: 'rgba(20, 2, 8, 0.88)',
            border: '1.5px solid #E11D48',
            padding: '10px 26px',
            borderRadius: 24,
            boxShadow: '0 6px 20px rgba(0, 0, 0, 0.7)',
            display: 'flex',
            alignItems: 'center',
            gap: 12
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              backgroundColor: '#10B981',
              boxShadow: '0 0 10px #10B981'
            }}
          />
          <span
            style={{
              color: '#FACC15',
              fontSize: 34,
              fontWeight: 800,
              letterSpacing: '1px',
              textTransform: 'uppercase'
            }}
          >
            ATENDIMENTO RÁPIDO COM IA
          </span>
        </div>
      </div>

      {/* Title at y=235 */}
      {titleSpring > 0.01 && (
        <div
          style={{
            position: 'absolute',
            top: 235,
            left: 60,
            right: 60,
            textAlign: 'center',
            transform: `translateY(${(1 - titleSpring) * 25}px) scale(${titleSpring})`,
            opacity: titleSpring
          }}
        >
          <span
            style={{
              color: '#FFFFFF',
              fontSize: 48,
              fontWeight: 900,
              lineHeight: 1.2,
              textShadow: '0 4px 16px rgba(0,0,0,0.9)'
            }}
          >
            RESPOSTA IMEDIATA NO WHATSAPP
          </span>
        </div>
      )}

      {/* 3D Smartphone Mockup (y=310 to 1320) */}
      {phoneSpring > 0.01 && (
        <div
          style={{
            position: 'absolute',
            top: 310 + phoneFloatY,
            left: 90,
            width: 900,
            transform: `perspective(1200px) rotateY(${phoneRotY}deg) rotateX(2deg) scale(${phoneSpring})`,
            opacity: phoneSpring,
            background: '#0B0F19',
            borderRadius: 36,
            border: '3.5px solid #334155',
            boxShadow:
              '0 30px 70px rgba(0, 0, 0, 0.9), inset 0 0 0 1px rgba(255, 255, 255, 0.1)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          {/* Smartphone Header / WhatsApp Top Bar */}
          <div
            style={{
              background: '#075E54',
              padding: '16px 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 4px 14px rgba(0, 0, 0, 0.4)'
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <span style={{color: '#FFFFFF', fontSize: 32}}>←</span>
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: '50%',
                  background: '#E11D48',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  fontSize: 26,
                  fontWeight: 900
                }}
              >
                🍕
              </div>
              <div style={{display: 'flex', flexDirection: 'column'}}>
                <span style={{color: '#FFFFFF', fontSize: 34, fontWeight: 800}}>
                  Cardápio Digital
                </span>
                <span style={{color: '#A7F3D0', fontSize: 32, fontWeight: 500}}>
                  ● Online • Atendimento com IA
                </span>
              </div>
            </div>

            {/* Selo Simulação Obrigatório */}
            <div
              style={{
                background: 'rgba(255, 255, 255, 0.2)',
                border: '1px solid rgba(255, 255, 255, 0.35)',
                padding: '6px 14px',
                borderRadius: 8,
                color: '#FFFFFF',
                fontSize: 32,
                fontWeight: 700
              }}
            >
              Simulação
            </div>
          </div>

          {/* Smartphone Chat Body */}
          <div
            style={{
              background: '#0D141F',
              padding: '24px 24px',
              minHeight: 580,
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
              position: 'relative'
            }}
          >
            {/* Bubble 1: Cliente perguntando (f=15) */}
            {msg1Spring > 0.01 && (
              <div
                style={{
                  alignSelf: 'flex-start',
                  maxWidth: '82%',
                  transform: `translateX(${(1 - msg1Spring) * -30}px)`,
                  opacity: msg1Spring,
                  background: '#FFFFFF',
                  borderRadius: '18px 18px 18px 4px',
                  padding: '16px 20px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6
                }}
              >
                <span
                  style={{
                    color: '#0F172A',
                    fontSize: 34,
                    fontWeight: 600,
                    lineHeight: 1.3
                  }}
                >
                  "Boa noite! Vocês aceitam cartão de crédito ou débito?"
                </span>
                <span
                  style={{
                    alignSelf: 'flex-end',
                    color: '#64748B',
                    fontSize: 32
                  }}
                >
                  20:15
                </span>
              </div>
            )}

            {/* Bubble 2: IA Respondendo na hora (f=53) */}
            {msg2Spring > 0.01 && (
              <div
                style={{
                  alignSelf: 'flex-end',
                  maxWidth: '88%',
                  transform: `translateX(${(1 - msg2Spring) * 30}px)`,
                  opacity: msg2Spring,
                  background: '#d9fdd3',
                  borderRadius: '18px 18px 4px 18px',
                  padding: '16px 20px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8
                }}
              >
                <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                  <span
                    style={{
                      background: '#075E54',
                      color: '#FFFFFF',
                      fontSize: 32,
                      fontWeight: 800,
                      padding: '2px 8px',
                      borderRadius: 6
                    }}
                  >
                    IA
                  </span>
                  <span style={{color: '#075E54', fontSize: 32, fontWeight: 700}}>
                    Resposta Imediata
                  </span>
                </div>
                <span
                  style={{
                    color: '#0F172A',
                    fontSize: 34,
                    fontWeight: 700,
                    lineHeight: 1.3
                  }}
                >
                  "Sim! Aceitamos cartão de crédito, débito e Pix na hora! 💳"
                </span>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    gap: 6
                  }}
                >
                  <span style={{color: '#4B5563', fontSize: 32}}>20:15</span>
                  <span style={{color: '#3B82F6', fontSize: 32}}>✓✓</span>
                </div>
              </div>
            )}

            {/* Bubble 3: IA apresentando o cardápio (f=116) */}
            {msg3Spring > 0.01 && (
              <div
                style={{
                  alignSelf: 'flex-end',
                  maxWidth: '88%',
                  transform: `translateX(${(1 - msg3Spring) * 30}px)`,
                  opacity: msg3Spring,
                  background: '#DCF8C6',
                  borderRadius: '18px 18px 4px 18px',
                  padding: '14px 20px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6
                }}
              >
                <span
                  style={{
                    color: '#0F172A',
                    fontSize: 34,
                    fontWeight: 700
                  }}
                >
                  "Confira nosso cardápio digital com fotos:"
                </span>
              </div>
            )}

            {/* Menu Popup Interativo (f=134) */}
            {menuSpring > 0.01 && (
              <div
                style={{
                  alignSelf: 'center',
                  width: '96%',
                  transform: `translateY(${(1 - menuSpring) * 40}px) scale(${menuSpring * menuPulse})`,
                  opacity: menuSpring,
                  background: '#1E293B',
                  border: '2px solid #E11D48',
                  borderRadius: 22,
                  boxShadow: '0 12px 35px rgba(225, 29, 72, 0.4)',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                {/* Menu Header */}
                <div
                  style={{
                    background: 'linear-gradient(90deg, #E11D48, #BE123C)',
                    padding: '12px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <span style={{color: '#FFFFFF', fontSize: 34, fontWeight: 900}}>
                    Cardápio Exclusivo
                  </span>
                  <span
                    style={{
                      background: '#FACC15',
                      color: '#000000',
                      fontSize: 32,
                      fontWeight: 800,
                      padding: '4px 12px',
                      borderRadius: 8
                    }}
                  >
                    Fotos no Celular
                  </span>
                </div>

                {/* Menu Items List with Real Appetizing Photos */}
                <div style={{padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 14}}>
                  {/* Item 1: Burger */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 16,
                      background: 'rgba(255, 255, 255, 0.08)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      borderRadius: 16,
                      padding: '10px 14px'
                    }}
                  >
                    <div
                      style={{
                        width: 86,
                        height: 86,
                        borderRadius: 14,
                        overflow: 'hidden',
                        flexShrink: 0,
                        border: '2px solid rgba(225, 29, 72, 0.6)',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.4)'
                      }}
                    >
                      <Img
                        src={staticFile('foto_burger.jpg')}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover'
                        }}
                      />
                    </div>
                    <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
                      <span style={{color: '#FFFFFF', fontSize: 35, fontWeight: 800}}>
                        Burger Artesanal da Casa
                      </span>
                      <span style={{color: '#FACC15', fontSize: 32, fontWeight: 700}}>
                        ⭐ Mais Pedido • Foto Real
                      </span>
                    </div>
                  </div>

                  {/* Item 2: Pizza */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 16,
                      background: 'rgba(255, 255, 255, 0.08)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      borderRadius: 16,
                      padding: '10px 14px'
                    }}
                  >
                    <div
                      style={{
                        width: 86,
                        height: 86,
                        borderRadius: 14,
                        overflow: 'hidden',
                        flexShrink: 0,
                        border: '2px solid rgba(225, 29, 72, 0.6)',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.4)'
                      }}
                    >
                      <Img
                        src={staticFile('foto_pizza.jpg')}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover'
                        }}
                      />
                    </div>
                    <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
                      <span style={{color: '#FFFFFF', fontSize: 35, fontWeight: 800}}>
                        Pizza Especial da Casa
                      </span>
                      <span style={{color: '#FACC15', fontSize: 32, fontWeight: 700}}>
                        🍕 Forno a Lenha • Foto Real
                      </span>
                    </div>
                  </div>

                  {/* Delivery App Action Button */}
                  <div
                    style={{
                      background: 'linear-gradient(90deg, #E11D48, #BE123C)',
                      borderRadius: 12,
                      padding: '10px',
                      textAlign: 'center',
                      boxShadow: '0 4px 12px rgba(225, 29, 72, 0.4)'
                    }}
                  >
                    <span style={{color: '#FFFFFF', fontSize: 32, fontWeight: 800, letterSpacing: '0.5px'}}>
                      ✓ Fazer Pedido no WhatsApp
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
