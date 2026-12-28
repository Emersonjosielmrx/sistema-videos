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

export const Cena3: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Duration is 196 frames (19.33s to 25.85s = 6.52s)
  // Digital Punch-in (1.14x to 1.20x) to differentiate visually from Cena 1
  const videoScale = interpolate(frame, [0, 196], [1.25, 1.4], {
    extrapolateRight: 'clamp'
  });

  // Crossfade in at start and out at end
  const sceneOpacity = interpolate(frame, [0, 10, 186, 196], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  // Top Badge (y=155)
  const badgeSpring = spring({
    frame: frame - 4,
    fps,
    config: {damping: 14, mass: 0.8, stiffness: 120}
  });

  // Top Card (y=215, raised to guarantee generous headroom over presenter's hair)
  const cardSpring = spring({
    frame: frame - 10,
    fps,
    config: {damping: 14, mass: 0.8, stiffness: 110}
  });

  // Highlight "PEDIDO DIRETO NO WHATSAPP" (word "envia" starts at 22.35s-22.89s -> enters at frame 86 so it's present at q11)
  const pedidoSpring = spring({
    frame: frame - 86,
    fps,
    config: {damping: 12, mass: 0.6, stiffness: 140}
  });

  // Confirmation chip (starts at 23.69s -> in scene frame: (23.69 - 19.33)*30 = 130)
  const confirmSpring = spring({
    frame: frame - 130,
    fps,
    config: {damping: 12, mass: 0.6, stiffness: 140}
  });

  // Light sweep progress
  const shineProgress = (frame % 80) / 80;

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
      {/* Fullscreen Video of Owner with push-in */}
      <div
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          transform: `scale(${videoScale})`,
          transformOrigin: 'center center'
        }}
      >
        <OffthreadVideo
          src={staticFile('dono_3.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
        />
        {/* Subtle top and bottom vignetting to guarantee text contrast */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 480,
            background:
              'linear-gradient(180deg, rgba(15, 2, 6, 0.88) 0%, rgba(15, 2, 6, 0.65) 50%, rgba(15, 2, 6, 0) 100%)'
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 500,
            background:
              'linear-gradient(0deg, rgba(15, 2, 6, 0.92) 0%, rgba(15, 2, 6, 0.65) 55%, rgba(15, 2, 6, 0) 100%)'
          }}
        />
      </div>

      {/* Top Badge (y=155) */}
      <div
        style={{
          position: 'absolute',
          top: 155,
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
            background: 'rgba(15, 2, 8, 0.88)',
            border: '1.5px solid #10B981',
            padding: '8px 24px',
            borderRadius: 24,
            boxShadow: '0 6px 22px rgba(0, 0, 0, 0.8)',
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
              color: '#10B981',
              fontSize: 34,
              fontWeight: 800,
              letterSpacing: '1px',
              textTransform: 'uppercase'
            }}
          >
            O RESULTADO • OPERAÇÃO OTIMIZADA
          </span>
        </div>
      </div>

      {/* Top Floating Card (y=215, raised by 30px with ample headroom over presenter's head) */}
      {cardSpring > 0.01 && (
        <div
          style={{
            position: 'absolute',
            top: 215,
            left: 60,
            right: 60,
            transform: `translateY(${(1 - cardSpring) * 35}px) scale(${cardSpring})`,
            opacity: cardSpring,
            background: 'rgba(15, 2, 8, 0.88)',
            backdropFilter: 'blur(16px)',
            border: '1.5px solid rgba(16, 185, 129, 0.45)',
            borderRadius: 24,
            padding: '16px 24px',
            boxShadow: '0 15px 40px rgba(0, 0, 0, 0.85)',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Moving Light Shimmer */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: `${shineProgress * 150 - 50}%`,
              width: '25%',
              background:
                'linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)',
              transform: 'skewX(-25deg)',
              pointerEvents: 'none'
            }}
          />

          {/* Subtitle / Context */}
          <span
            style={{
              color: '#CBD5E1',
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: '0.5px'
            }}
          >
            FACILIDADE PARA O CLIENTE:
          </span>

          {/* Text: Vê no celular / Pedido no WhatsApp */}
          <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
            <span
              style={{
                color: '#FFFFFF',
                fontSize: 46,
                fontWeight: 900,
                lineHeight: 1.15,
                textShadow: '0 4px 14px rgba(0,0,0,0.9)'
              }}
            >
              CARDÁPIO COM FOTOS NO CELULAR
            </span>

            {pedidoSpring > 0.01 && (
              <div
                style={{
                  transform: `translateY(${(1 - pedidoSpring) * 20}px) scale(${pedidoSpring})`,
                  opacity: pedidoSpring,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  marginTop: 2
                }}
              >
                <span
                  style={{
                    color: '#FACC15',
                    fontSize: 48,
                    fontWeight: 900,
                    lineHeight: 1.15,
                    textShadow: '0 4px 14px rgba(0,0,0,0.9)'
                  }}
                >
                  PEDIDO DIRETO NO WHATSAPP
                </span>
              </div>
            )}
          </div>

          {/* Confirmation Chip */}
          {confirmSpring > 0.01 && (
            <div
              style={{
                transform: `scale(${confirmSpring})`,
                opacity: confirmSpring,
                alignSelf: 'flex-start',
                background: 'rgba(6, 78, 59, 0.85)',
                border: '1.5px solid #10B981',
                borderRadius: 14,
                padding: '6px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                marginTop: 2
              }}
            >
              <span style={{fontSize: 34, color: '#10B981'}}>✓</span>
              <span
                style={{
                  color: '#A7F3D0',
                  fontSize: 34,
                  fontWeight: 800
                }}
              >
                Pedido recebido no WhatsApp!
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
