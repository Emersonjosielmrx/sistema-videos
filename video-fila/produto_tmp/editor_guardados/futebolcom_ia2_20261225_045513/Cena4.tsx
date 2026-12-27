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

export const Cena4: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Duration is 116 frames (25.50s to 29.35s = 3.85s)
  // Dynamic Background zoom-in
  const bgScale = interpolate(frame, [0, 116], [1.1, 1.3], {
    extrapolateRight: 'clamp'
  });
  const bgPanY = interpolate(frame, [0, 116], [0, -35], {
    extrapolateRight: 'clamp'
  });

  // Crossfade in at start (0-8 frames)
  const sceneOpacity = interpolate(frame, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  // Elements entrance springs with staggered timing (stagger 10-15 frames)
  // Top Badge (y=175)
  const topBadgeSpring = spring({
    frame: frame - 1,
    fps,
    config: {damping: 14, mass: 0.8, stiffness: 130}
  });

  // Brand Name (y=265)
  const brandSpring = spring({
    frame: frame - 10,
    fps,
    config: {damping: 12, mass: 0.7, stiffness: 130}
  });

  // Product Sentence (y=375)
  const sentenceSpring = spring({
    frame: frame - 20,
    fps,
    config: {damping: 12, mass: 0.7, stiffness: 130}
  });

  // Benefit Cards enter in staggered succession
  const card1Spring = spring({
    frame: frame - 30,
    fps,
    config: {damping: 12, mass: 0.6, stiffness: 140}
  });
  const card2Spring = spring({
    frame: frame - 45,
    fps,
    config: {damping: 12, mass: 0.6, stiffness: 140}
  });
  const card3Spring = spring({
    frame: frame - 60,
    fps,
    config: {damping: 12, mass: 0.6, stiffness: 140}
  });

  // CTA Button & Account @ enter together, slightly later
  const buttonSpring = spring({
    frame: frame - 75,
    fps,
    config: {damping: 11, mass: 0.6, stiffness: 140}
  });

  const arrobaSpring = spring({
    frame: frame - 75,
    fps,
    config: {damping: 11, mass: 0.6, stiffness: 140}
  });

  // Continuous micro-animation on CTA button (breathing scale pulse 1.0 to 1.1)
  const buttonPulse = 1 + 0.08 * Math.sin(frame * 0.2);

  // Continuous shimmer light reflection sweeping through CTA button
  const shimmerProgress = (frame % 36) / 36;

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
      {/* Dynamic Background with living video, blur and deep wine overlay */}
      <div
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          transform: `scale(${bgScale}) translateY(${bgPanY}px)`,
          transformOrigin: 'center center'
        }}
      >
        <OffthreadVideo
          src={staticFile('video_2.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'blur(16px)'
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 50% 40%, rgba(49, 6, 15, 0.72) 0%, rgba(15, 2, 6, 0.95) 85%)'
          }}
        />
      </div>

      {/* Floating Ambient Glowing Orbs with continuous movement */}
      {[0, 1, 2].map((idx) => {
        const floatY = Math.sin((frame + idx * 35) * 0.07) * 25;
        const floatX = Math.cos((frame + idx * 30) * 0.06) * 20;
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: 160 + idx * 280 + floatX,
              top: 320 + idx * 290 + floatY,
              width: 240,
              height: 240,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(225, 29, 72, 0.28) 0%, rgba(225, 29, 72, 0) 70%)',
              filter: 'blur(40px)',
              pointerEvents: 'none'
            }}
          />
        );
      })}

      {/* Top Context Badge (y=175) */}
      <div
        style={{
          position: 'absolute',
          top: 175,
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
            background: 'rgba(20, 2, 8, 0.88)',
            border: '1.5px solid #E11D48',
            padding: '10px 28px',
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
              backgroundColor: '#FACC15',
              boxShadow: '0 0 10px #FACC15'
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
            SOLUÇÃO COMPLETA PARA RESTAURANTES
          </span>
        </div>
      </div>

      {/* Brand Name (y=265) */}
      {brandSpring > 0.01 && (
        <div
          style={{
            position: 'absolute',
            top: 265,
            left: 60,
            right: 60,
            textAlign: 'center',
            transform: `translateY(${(1 - brandSpring) * 35}px) scale(${brandSpring})`,
            opacity: brandSpring
          }}
        >
          <span
            style={{
              color: '#FFFFFF',
              fontSize: 72,
              fontWeight: 900,
              letterSpacing: '-1px',
              textShadow: '0 0 35px rgba(225, 29, 72, 0.8), 0 4px 18px rgba(0,0,0,0.9)'
            }}
          >
            Cardápio Digital
          </span>
        </div>
      )}

      {/* Summary Sentence from Facts (y=375) */}
      {sentenceSpring > 0.01 && (
        <div
          style={{
            position: 'absolute',
            top: 375,
            left: 80,
            right: 80,
            textAlign: 'center',
            transform: `translateY(${(1 - sentenceSpring) * 25}px) scale(${sentenceSpring})`,
            opacity: sentenceSpring
          }}
        >
          <span
            style={{
              color: '#E2E8F0',
              fontSize: 38,
              fontWeight: 700,
              lineHeight: 1.3,
              textShadow: '0 3px 12px rgba(0,0,0,0.85)'
            }}
          >
            Cardápio com pedido no WhatsApp e atendimento com IA
          </span>
        </div>
      )}

      {/* Feature Cards Stack (y=505 to 970) */}
      <div
        style={{
          position: 'absolute',
          top: 505,
          left: 90,
          right: 90,
          display: 'flex',
          flexDirection: 'column',
          gap: 18
        }}
      >
        {/* Card 1 */}
        {card1Spring > 0.01 && (
          <div
            style={{
              transform: `translateY(${(1 - card1Spring) * 30}px) scale(${card1Spring})`,
              opacity: card1Spring,
              background: 'rgba(20, 2, 8, 0.88)',
              border: '1.5px solid rgba(225, 29, 72, 0.45)',
              borderRadius: 22,
              padding: '20px 26px',
              boxShadow: '0 12px 30px rgba(0, 0, 0, 0.7)',
              display: 'flex',
              alignItems: 'center',
              gap: 20
            }}
          >
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: 16,
                background: 'linear-gradient(135deg, #E11D48, #9F1239)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 34
              }}
            >
              📱
            </div>
            <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
              <span style={{color: '#FFFFFF', fontSize: 36, fontWeight: 800}}>
                Cardápio com fotos no celular
              </span>
              <span style={{color: '#CBD5E1', fontSize: 32, fontWeight: 500}}>
                O cliente vê o cardápio com fotos no celular
              </span>
            </div>
          </div>
        )}

        {/* Card 2 */}
        {card2Spring > 0.01 && (
          <div
            style={{
              transform: `translateY(${(1 - card2Spring) * 30}px) scale(${card2Spring})`,
              opacity: card2Spring,
              background: 'rgba(20, 2, 8, 0.88)',
              border: '1.5px solid rgba(16, 185, 129, 0.45)',
              borderRadius: 22,
              padding: '20px 26px',
              boxShadow: '0 12px 30px rgba(0, 0, 0, 0.7)',
              display: 'flex',
              alignItems: 'center',
              gap: 20
            }}
          >
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: 16,
                background: 'linear-gradient(135deg, #10B981, #047857)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 34
              }}
            >
              💬
            </div>
            <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
              <span style={{color: '#FFFFFF', fontSize: 36, fontWeight: 800}}>
                Pedido direto pelo WhatsApp
              </span>
              <span style={{color: '#CBD5E1', fontSize: 32, fontWeight: 500}}>
                O cliente faz o pedido direto pelo WhatsApp
              </span>
            </div>
          </div>
        )}

        {/* Card 3 */}
        {card3Spring > 0.01 && (
          <div
            style={{
              transform: `translateY(${(1 - card3Spring) * 30}px) scale(${card3Spring})`,
              opacity: card3Spring,
              background: 'rgba(20, 2, 8, 0.88)',
              border: '1.5px solid rgba(250, 204, 21, 0.45)',
              borderRadius: 22,
              padding: '20px 26px',
              boxShadow: '0 12px 30px rgba(0, 0, 0, 0.7)',
              display: 'flex',
              alignItems: 'center',
              gap: 20
            }}
          >
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: 16,
                background: 'linear-gradient(135deg, #FACC15, #D97706)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 34
              }}
            >
              ⚡
            </div>
            <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
              <span style={{color: '#FFFFFF', fontSize: 36, fontWeight: 800}}>
                Atendimento com IA na hora
              </span>
              <span style={{color: '#CBD5E1', fontSize: 32, fontWeight: 500}}>
                Com a IA respondendo dúvidas na hora
              </span>
            </div>
          </div>
        )}
      </div>

      {/* CTA Button (y=1050) - Exact match to convite_voz */}
      {buttonSpring > 0.01 && (
        <div
          style={{
            position: 'absolute',
            top: 1050,
            left: 70,
            right: 70,
            display: 'flex',
            justifyContent: 'center',
            transform: `translateY(${(1 - buttonSpring) * 40}px) scale(${buttonSpring * buttonPulse})`,
            opacity: buttonSpring
          }}
        >
          <div
            style={{
              background: 'linear-gradient(90deg, #E11D48 0%, #BE123C 100%)',
              border: '2.5px solid rgba(255, 255, 255, 0.45)',
              borderRadius: 28,
              padding: '22px 48px',
              boxShadow: '0 15px 45px rgba(225, 29, 72, 0.75)',
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Shimmer Light Bar */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: `${shimmerProgress * 200 - 50}%`,
                width: '30%',
                background:
                  'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
                transform: 'skewX(-25deg)',
                pointerEvents: 'none'
              }}
            />

            <span style={{fontSize: 44}}>👉</span>
            <span
              style={{
                color: '#FFFFFF',
                fontSize: 46,
                fontWeight: 900,
                letterSpacing: '1px',
                textTransform: 'uppercase',
                textShadow: '0 3px 10px rgba(0,0,0,0.5)'
              }}
            >
              CHAME A GENTE NO DIRECT
            </span>
          </div>
        </div>
      )}

      {/* Account @ (y=1350) - Enters together with CTA button, safely above y=1580 */}
      {arrobaSpring > 0.01 && (
        <div
          style={{
            position: 'absolute',
            top: 1350,
            left: 60,
            right: 60,
            display: 'flex',
            justifyContent: 'center',
            transform: `translateY(${(1 - arrobaSpring) * 40}px) scale(${arrobaSpring})`,
            opacity: arrobaSpring
          }}
        >
          <div
            style={{
              background: 'rgba(20, 2, 8, 0.88)',
              border: '1.5px solid #FACC15',
              padding: '12px 32px',
              borderRadius: 24,
              boxShadow: '0 8px 25px rgba(0, 0, 0, 0.7)',
              display: 'flex',
              alignItems: 'center',
              gap: 12
            }}
          >
            <span style={{fontSize: 36}}>📸</span>
            <span
              style={{
                color: '#FACC15',
                fontSize: 44,
                fontWeight: 800,
                letterSpacing: '1px',
                textShadow: '0 3px 12px rgba(0,0,0,0.8)'
              }}
            >
              @futebolcom.ia2
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
