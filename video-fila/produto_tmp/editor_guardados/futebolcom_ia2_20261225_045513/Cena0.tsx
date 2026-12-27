import React from 'react';
import {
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

export const Cena0: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Background Push-in with human movement
  const bgScale = interpolate(frame, [0, 148], [1.15, 1.3], {
    extrapolateRight: 'clamp'
  });

  // Urgency pulse at the hook (first 2 seconds)
  const alertPulse = frame < 45 ? 1 + 0.04 * Math.sin(frame * 0.45) : 1;
  const alertFlash = frame < 30 ? 0.35 * (1 + Math.sin(frame * 0.6)) : 0;

  // Fade out transition at the end
  const sceneOpacity = interpolate(frame, [136, 148], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  // Top Badge (y=165)
  const topBadgeSpring = spring({
    frame: frame - 6,
    fps,
    config: {damping: 14, mass: 0.8, stiffness: 120}
  });

  // Kinetic Typography
  // Phrase 1: "DEMORA PARA RESPONDER" (starts at f=9 = 0.31s)
  const phrase1Spring = spring({
    frame: frame - 9,
    fps,
    config: {damping: 12, mass: 0.7, stiffness: 130}
  });

  // Phrase 2: "SOBRE PAGAMENTO?" (starts at f=43 = 1.44s)
  const phrase2Spring = spring({
    frame: frame - 43,
    fps,
    config: {damping: 12, mass: 0.7, stiffness: 130}
  });

  // Phrase 3: "E O CLIENTE DESISTE!" (starts at f=86 = 2.88s)
  const phrase3Spring = spring({
    frame: frame - 86,
    fps,
    config: {damping: 10, mass: 0.6, stiffness: 150}
  });
  const phrase3Pulse = frame >= 86 ? 1 + 0.04 * Math.sin((frame - 86) * 0.35) : 1;

  // Mockup elements
  // Chat Card entry (f=15)
  const cardSpring = spring({
    frame: frame - 15,
    fps,
    config: {damping: 14, mass: 0.8, stiffness: 110}
  });

  // Chat Bubble 1 (Client: f=24 = 0.80s)
  const bubble1Spring = spring({
    frame: frame - 24,
    fps,
    config: {damping: 12, mass: 0.6, stiffness: 140}
  });

  // Waiting Indicator (f=60 = 2.00s)
  const waitSpring = spring({
    frame: frame - 60,
    fps,
    config: {damping: 12, mass: 0.6, stiffness: 140}
  });

  // Abandonment Card (f=95 = 3.17s)
  const abandonSpring = spring({
    frame: frame - 95,
    fps,
    config: {damping: 10, mass: 0.5, stiffness: 160}
  });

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
      {/* Dynamic Background Video (Owner in diner) with push-in and dark wine overlay */}
      <div
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          transform: `scale(${bgScale})`,
          transformOrigin: 'center center'
        }}
      >
        <OffthreadVideo
          src={staticFile('dono_1.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(15, 2, 6, 0.88) 0%, rgba(30, 4, 10, 0.75) 45%, rgba(15, 2, 6, 0.94) 100%)'
          }}
        />
        {/* Subtle urgency alert glow at hook */}
        {alertFlash > 0.01 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(225, 29, 72, 0.12)',
              opacity: alertFlash,
              pointerEvents: 'none'
            }}
          />
        )}
      </div>

      {/* Subtle Floating Ambient Particles */}
      {[0, 1, 2, 3].map((idx) => {
        const floatY = Math.sin((frame + idx * 30) * 0.05) * 20;
        const floatX = Math.cos((frame + idx * 25) * 0.04) * 15;
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: 140 + idx * 240 + floatX,
              top: 300 + idx * 220 + floatY,
              width: 160,
              height: 160,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(225, 29, 72, 0.18) 0%, rgba(225, 29, 72, 0) 70%)',
              filter: 'blur(30px)',
              pointerEvents: 'none'
            }}
          />
        );
      })}

      {/* Top Context Badge (y=165) */}
      <div
        style={{
          position: 'absolute',
          top: 165,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${topBadgeSpring})`,
          opacity: topBadgeSpring
        }}
      >
        <div
          style={{
            background: 'rgba(20, 2, 6, 0.85)',
            border: '1.5px solid #E11D48',
            padding: '10px 28px',
            borderRadius: 24,
            boxShadow: '0 6px 20px rgba(0, 0, 0, 0.6)',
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
              backgroundColor: '#E11D48',
              boxShadow: '0 0 10px #E11D48'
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
            ATENDIMENTO & DELIVERY
          </span>
        </div>
      </div>

      {/* Kinetic Typography Blocks (y=245 to 530) */}
      <div
        style={{
          position: 'absolute',
          top: 250,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
          textAlign: 'center'
        }}
      >
        {/* Phrase 1: "OI, ACEITA PIX?" */}
        {phrase1Spring > 0.01 && (
          <div
            style={{
              transform: `translateY(${(1 - phrase1Spring) * 35}px) scale(${phrase1Spring})`,
              opacity: phrase1Spring,
              color: '#FFFFFF',
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 1.15,
              textShadow: '0 4px 16px rgba(0, 0, 0, 0.9)'
            }}
          >
            OI, ACEITA PIX?
          </div>
        )}

        {/* Phrase 2: "ALGUÉM AÍ?" */}
        {phrase2Spring > 0.01 && (
          <div
            style={{
              transform: `translateY(${(1 - phrase2Spring) * 30}px) scale(${phrase2Spring})`,
              opacity: phrase2Spring,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 14,
              flexWrap: 'wrap'
            }}
          >
            <span
              style={{
                background: '#E11D48',
                color: '#FFFFFF',
                fontSize: 56,
                fontWeight: 900,
                padding: '8px 24px',
                borderRadius: 16,
                boxShadow: '0 0 25px rgba(225, 29, 72, 0.65)',
                letterSpacing: '0.5px'
              }}
            >
              ALGUÉM AÍ?
            </span>
          </div>
        )}

        {/* Phrase 3: "E O CLIENTE DESISTE!" */}
        {phrase3Spring > 0.01 && (
          <div
            style={{
              transform: `translateY(${(1 - phrase3Spring) * 35}px) scale(${phrase3Spring * phrase3Pulse})`,
              opacity: phrase3Spring,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              background: 'rgba(225, 29, 72, 0.22)',
              border: '2px solid #E11D48',
              padding: '8px 24px',
              borderRadius: 18,
              boxShadow: '0 8px 30px rgba(225, 29, 72, 0.4)'
            }}
          >
            <span style={{fontSize: 48}}>⚠️</span>
            <span
              style={{
                color: '#FACC15',
                fontSize: 54,
                fontWeight: 900,
                textShadow: '0 4px 16px rgba(0,0,0,0.9)',
                letterSpacing: '1px'
              }}
            >
              E O CLIENTE DESISTE!
            </span>
          </div>
        )}
      </div>

      {/* Center Simulated Chat Mockup (y=570 to 1270) */}
      {cardSpring > 0.01 && (
        <div
          style={{
            position: 'absolute',
            top: 800,
            left: 70,
            right: 70,
            transform: `translateY(${(1 - cardSpring) * 60}px) scale(${cardSpring})`,
            opacity: cardSpring,
            background: 'rgba(15, 2, 6, 0.90)',
            backdropFilter: 'blur(16px)',
            border: '2px solid rgba(225, 29, 72, 0.4)',
            borderRadius: 32,
            padding: '28px 32px',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.85)',
            display: 'flex',
            flexDirection: 'column',
            gap: 22
          }}
        >
          {/* Mockup Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingBottom: 18,
              borderBottom: '1px solid rgba(255, 255, 255, 0.12)'
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #E11D48, #9F1239)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  fontSize: 26,
                  fontWeight: 900
                }}
              >
                🍽️
              </div>
              <div style={{display: 'flex', flexDirection: 'column'}}>
                <span style={{color: '#FFFFFF', fontSize: 34, fontWeight: 800}}>
                  Restaurante & Delivery
                </span>
                <span style={{color: '#F87171', fontSize: 32, fontWeight: 600}}>
                  ● Atendimento Manual Lento
                </span>
              </div>
            </div>
            {/* Tag Simulação Obrigatória */}
            <div
              style={{
                background: 'rgba(255, 255, 255, 0.12)',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                padding: '6px 14px',
                borderRadius: 10,
                color: '#CBD5E1',
                fontSize: 32,
                fontWeight: 700
              }}
            >
              Simulação
            </div>
          </div>

          {/* Chat Bubble 1: Cliente perguntando (f=24) */}
          {bubble1Spring > 0.01 && (
            <div
              style={{
                alignSelf: 'flex-start',
                maxWidth: '85%',
                transform: `translateX(${(1 - bubble1Spring) * -40}px)`,
                opacity: bubble1Spring,
                background: 'rgba(255, 255, 255, 0.12)',
                border: '1px solid rgba(255, 255, 255, 0.18)',
                borderRadius: '20px 20px 20px 4px',
                padding: '18px 24px',
                display: 'flex',
                flexDirection: 'column',
                gap: 8
              }}
            >
              <span style={{color: '#94A3B8', fontSize: 32, fontWeight: 700}}>
                Cliente:
              </span>
              <span
                style={{
                  color: '#FFFFFF',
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
                20:14
              </span>
            </div>
          )}

          {/* Waiting Indicator (f=60) */}
          {waitSpring > 0.01 && (
            <div
              style={{
                alignSelf: 'center',
                transform: `scale(${waitSpring})`,
                opacity: waitSpring,
                background: 'rgba(250, 204, 21, 0.12)',
                border: '1.5px dashed #FACC15',
                borderRadius: 18,
                padding: '14px 24px',
                display: 'flex',
                alignItems: 'center',
                gap: 14
              }}
            >
              <div
                style={{
                  transform: `rotate(${frame * 6}deg)`,
                  fontSize: 34
                }}
              >
                ⏱️
              </div>
              <span
                style={{
                  color: '#FACC15',
                  fontSize: 34,
                  fontWeight: 700
                }}
              >
                Aguardando resposta do restaurante...
              </span>
            </div>
          )}

          {/* Lost Sale Alert (f=95) */}
          {abandonSpring > 0.01 && (
            <div
              style={{
                transform: `translateY(${(1 - abandonSpring) * 30}px) scale(${abandonSpring})`,
                opacity: abandonSpring,
                background: 'rgba(225, 29, 72, 0.22)',
                border: '2px solid #E11D48',
                borderRadius: 20,
                padding: '18px 24px',
                display: 'flex',
                alignItems: 'center',
                gap: 16
              }}
            >
              <span style={{fontSize: 38}}>❌</span>
              <div style={{display: 'flex', flexDirection: 'column'}}>
                <span
                  style={{
                    color: '#FFFFFF',
                    fontSize: 34,
                    fontWeight: 800,
                    lineHeight: 1.25
                  }}
                >
                  Cliente desistiu da compra
                </span>
                <span style={{color: '#FFA4B2', fontSize: 32, fontWeight: 500}}>
                  Demora na resposta causou a perda do pedido.
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
