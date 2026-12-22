import React from 'react';
import {
  interpolate,
  Img,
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

  const scale = interpolate(frame, [0, 119], [1.0, 1.06], {
    extrapolateRight: 'clamp',
  });

  const cardSpring = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  const floatY = Math.sin(frame * 0.12) * 8;
  const pulseScale = 1 + Math.sin(frame * 0.15) * 0.03;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#0F172A',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${scale})`,
          transformOrigin: '50% 50%',
        }}
      >
        <Img
          src={staticFile('img_4.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.65) contrast(1.1)',
          }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 50%, rgba(15, 23, 42, 0.4) 0%, rgba(15, 23, 42, 0.88) 100%)',
        }}
      />

      {/* Cartão de CTA Final simulando o Instagram Direct */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: 60,
        }}
      >
        <div
          style={{
            opacity: cardSpring,
            transform: `translateY(${(1 - cardSpring) * 40 + floatY}px) scale(${
              (0.9 + cardSpring * 0.1) * pulseScale
            })`,
            backgroundColor: '#FFFFFF',
            border: '3px solid rgba(139, 92, 246, 0.6)',
            borderRadius: 36,
            padding: '44px 50px',
            boxShadow: '0 30px 70px rgba(0,0,0,0.5)',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 20,
            maxWidth: 920,
            width: '100%',
          }}
        >
          {/* Mockup Topo Instagram Direct Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              backgroundColor: '#F3F4F6',
              padding: '12px 28px',
              borderRadius: 24,
              width: '100%',
              justifyContent: 'center',
              marginBottom: 4,
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background:
                  'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                fontSize: 18,
                fontWeight: 900,
              }}
            >
              ✉️
            </div>
            <span
              style={{
                fontFamily,
                color: '#1F2937',
                fontSize: 26,
                fontWeight: 800,
              }}
            >
              Instagram Direct
            </span>
          </div>

          <span
            style={{
              fontFamily,
              color: '#0F172A',
              fontSize: 48,
              fontWeight: 900,
              lineHeight: 1.15,
              textTransform: 'uppercase',
            }}
          >
            Chame a gente no direct
          </span>

          {/* Botão de Ação Estilizado */}
          <div
            style={{
              backgroundColor: '#8B5CF6',
              color: '#FFFFFF',
              padding: '18px 40px',
              borderRadius: 30,
              fontSize: 30,
              fontWeight: 950,
              letterSpacing: '0.04em',
              boxShadow: '0 10px 30px rgba(139, 92, 246, 0.5)',
              textTransform: 'uppercase',
              marginTop: 6,
            }}
          >
            @inovareclone
          </div>
        </div>
      </div>
    </div>
  );
};

