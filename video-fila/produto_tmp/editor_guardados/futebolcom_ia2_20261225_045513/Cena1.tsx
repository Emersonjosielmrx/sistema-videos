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

export const Cena1: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Duration is 243 frames (4.58s to 12.68s = 8.10s)
  // Digital Punch-in (hard cut)
  const videoScale = frame < 120
    ? interpolate(frame, [0, 120], [1.14, 1.20], {extrapolateRight: 'clamp'})
    : interpolate(frame, [120, 243], [1.30, 1.40], {extrapolateRight: 'clamp'});

  // Crossfade in at start (0-10 frames) and out at end (233-243 frames)
  const sceneOpacity = interpolate(frame, [0, 10, 233, 243], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  // Top Badge (y=165)
  const badgeSpring = spring({
    frame: frame - 4,
    fps,
    config: {damping: 14, mass: 0.8, stiffness: 120}
  });

  // Card at top (y=240)
  const cardSpring = spring({
    frame: frame - 10,
    fps,
    config: {damping: 14, mass: 0.8, stiffness: 110}
  });

  // Highlight "PERDIA VENDAS NO WHATSAPP" (word "perdia" starts at 5.48s -> in scene frame: (5.48 - 4.58)*30 = 27)
  const perdiaSpring = spring({
    frame: frame - 27,
    fps,
    config: {damping: 12, mass: 0.6, stiffness: 140}
  });

  // Underline expansion
  const underlineWidth = interpolate(frame, [27, 48], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  // Tag "Demora para responder" (starts at 8.32s -> in scene frame: (8.32 - 4.58)*30 = 112)
  const demoraSpring = spring({
    frame: frame - 112,
    fps,
    config: {damping: 12, mass: 0.6, stiffness: 130}
  });

  // Tag "Formas de pagamento" (starts at 10.70s -> in scene frame: (10.70 - 4.58)*30 = 183)
  const pagtoSpring = spring({
    frame: frame - 183,
    fps,
    config: {damping: 12, mass: 0.6, stiffness: 130}
  });

  // Continuous light sweep on top card
  const shineProgress = (frame % 90) / 90;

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
      {/* Fullscreen Video of Owner with subtle push-in */}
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
          src={staticFile('dono_1.mp4')}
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
            background: 'rgba(15, 2, 6, 0.88)',
            border: '1.5px solid #E11D48',
            padding: '10px 26px',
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
            O GARGALO DO NEGÓCIO • CASO REAL
          </span>
        </div>
      </div>

      {/* Top Floating Card (y=245 to 420) - OWNER'S FACE IS COMPLETELY CLEAR BELOW */}
      {cardSpring > 0.01 && (
        <div
          style={{
            position: 'absolute',
            top: 245,
            left: 60,
            right: 60,
            transform: `translateY(${(1 - cardSpring) * 35}px) scale(${cardSpring})`,
            opacity: cardSpring,
            background: 'rgba(15, 2, 6, 0.88)',
            backdropFilter: 'blur(16px)',
            border: '1.5px solid rgba(225, 29, 72, 0.45)',
            borderRadius: 26,
            padding: '20px 28px',
            boxShadow: '0 15px 40px rgba(0, 0, 0, 0.85)',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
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
              fontSize: 34,
              fontWeight: 700,
              letterSpacing: '0.5px'
            }}
          >
            GARGALO NAS VENDAS:
          </span>

          {/* Big kinetic text */}
          <div style={{position: 'relative'}}>
            <span
              style={{
                color: '#FFFFFF',
                fontSize: 52,
                fontWeight: 900,
                lineHeight: 1.15,
                textShadow: '0 4px 14px rgba(0,0,0,0.9)'
              }}
            >
              PERDIA VENDAS NO WHATSAPP
            </span>
            {/* Animated underline */}
            <div
              style={{
                marginTop: 6,
                height: 4,
                width: `${underlineWidth}%`,
                background: 'linear-gradient(90deg, #E11D48, #FACC15)',
                borderRadius: 2
              }}
            />
          </div>

          {/* Tags row */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              flexWrap: 'wrap',
              marginTop: 4
            }}
          >
            {demoraSpring > 0.01 && (
              <div
                style={{
                  transform: `scale(${demoraSpring})`,
                  opacity: demoraSpring,
                  background: 'rgba(250, 204, 21, 0.15)',
                  border: '1px solid #FACC15',
                  borderRadius: 12,
                  padding: '6px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8
                }}
              >
                <span style={{fontSize: 32}}>⏱️</span>
                <span
                  style={{
                    color: '#FACC15',
                    fontSize: 32,
                    fontWeight: 700
                  }}
                >
                  Demora nas respostas
                </span>
              </div>
            )}

            {pagtoSpring > 0.01 && (
              <div
                style={{
                  transform: `scale(${pagtoSpring})`,
                  opacity: pagtoSpring,
                  background: 'rgba(225, 29, 72, 0.2)',
                  border: '1px solid #E11D48',
                  borderRadius: 12,
                  padding: '6px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8
                }}
              >
                <span style={{fontSize: 32}}>💳</span>
                <span
                  style={{
                    color: '#FFFFFF',
                    fontSize: 32,
                    fontWeight: 700
                  }}
                >
                  Formas de pagamento
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
