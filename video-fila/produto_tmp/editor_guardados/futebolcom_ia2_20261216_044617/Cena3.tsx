import React from 'react';
import {
  interpolate,
  OffthreadVideo,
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

  const totalFrames = 202;

  // Zoom contínuo na câmera (1.00 -> 1.05)
  const cameraScale = interpolate(frame, [0, totalFrames], [1.0, 1.05], {
    extrapolateRight: 'clamp',
  });

  // Header aos ~18.43s (frame 0 da cena)
  const headerSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  // Card principal entra aos 18.786s (frame 11 da cena)
  const cardSpring = spring({
    frame: frame - 11,
    fps,
    config: {damping: 12, stiffness: 120},
  });

  // Fase 2: 21.806s (frame 101 da cena): "e a equipe cuida do preparo com tranquilidade"
  const isPhase2 = frame >= 101;
  const innerPop = isPhase2
    ? spring({
        frame: frame - 101,
        fps,
        from: 0.92,
        to: 1.0,
        config: {damping: 12, stiffness: 220},
      })
    : 1;

  // Micro-interação de pulso no check de sucesso
  const pulseCheck = 1.0 + Math.sin(frame / 9) * 0.04;

  // Shimmer / varredura de brilho dinâmico pelo card a cada 40 frames (~1.3s)
  const shimmerCycle = frame % 40;
  const shimmerX = interpolate(shimmerCycle, [0, 22], [-150, 250], {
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
        backgroundColor: '#000000',
      }}
    >
      {/* Vídeo do Dono com zoom contínuo e enquadramento com respiro generoso (+65px para afastar o cabelo do card) */}
      <div
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          transform: `scale(${cameraScale}) translateY(65px)`,
          transformOrigin: '50% 40%',
        }}
      >
        <OffthreadVideo
          src={staticFile('dono_1.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />

        {/* Gradiente superior para contraste ideal */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 380,
            background:
              'linear-gradient(180deg, rgba(15, 2, 5, 0.85) 0%, rgba(15, 2, 5, 0.5) 60%, transparent 100%)',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* ÁREA SUPERIOR LIVRE (y: 160 a 335) - Apresentador começa abaixo de y=380 */}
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
          zIndex: 20,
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
            transform: `scale(${Math.max(0, cardSpring)})`,
            opacity: cardSpring,
            minHeight: 80,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
          }}
        >
          {/* Brilho dinâmico correndo pelo card a cada 40 frames */}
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
                transform: `scale(${innerPop * pulseCheck})`,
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
    </div>
  );
};
