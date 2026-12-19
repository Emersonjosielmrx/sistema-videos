import React from 'react';
import {
  interpolate,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

interface Props {
  fontFamily: string;
}

export const Cena3: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Duração da cena: ~233 frames (19.30s a 27.06s)
  // Zoom suave no apresentador (1.00 -> 1.07)
  const videoScale = interpolate(frame, [0, 233], [1.0, 1.07], {
    extrapolateRight: 'clamp',
  });

  // Badge "O RESULTADO" entra nos primeiros frames (~0.2s / frame 6)
  const badgeSpring = spring({
    frame: frame - 6,
    fps,
    config: {damping: 12, mass: 0.6, stiffness: 140},
  });

  // Passo 1: "REAGENDA SOZINHO NO WHATSAPP" (~frame 20 / 20.0s)
  const step1Spring = spring({
    frame: frame - 20,
    fps,
    config: {damping: 12, mass: 0.7, stiffness: 150},
  });

  // Passo 2: "SEM CONFLITO DE AGENDA" (~frame 95 / 22.46s)
  const step2Spring = spring({
    frame: frame - 95,
    fps,
    config: {damping: 12, mass: 0.7, stiffness: 150},
  });

  // Passo 3: "FOCO TOTAL NO ATENDIMENTO" (~frame 147 / 24.20s)
  const step3Spring = spring({
    frame: frame - 147,
    fps,
    config: {damping: 12, mass: 0.7, stiffness: 150},
  });

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        backgroundColor: '#0B0D13',
      }}
    >
      {/* Vídeo do Dono com zoom suave */}
      <div
        style={{
          position: 'absolute',
          width: '1080px',
          height: '1920px',
          transform: `scale(${videoScale})`,
          transformOrigin: '50% 45%',
        }}
      >
        <OffthreadVideo
          src={staticFile('dono_3.mp4')}
          muted
          style={{
            width: '1080px',
            height: '1920px',
            objectFit: 'cover',
          }}
        />
      </div>

      {/* Gradiente escuro no topo para dar contraste absoluto às informações sem encobrir o rosto */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 480,
          background:
            'linear-gradient(180deg, rgba(11, 13, 19, 0.95) 0%, rgba(11, 13, 19, 0.75) 60%, rgba(11, 13, 19, 0) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Sombra sutil na parte inferior para o karaokê */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 520,
          background:
            'linear-gradient(0deg, rgba(11, 13, 19, 0.96) 0%, rgba(11, 13, 19, 0.75) 60%, rgba(11, 13, 19, 0) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Faixa Superior Dedicada (y=160 a y=390) — ROSTO 100% LIVRE ABAIXO */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 165,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
        }}
      >
        {/* Badge "O RESULTADO" */}
        <div
          style={{
            transform: `scale(${badgeSpring})`,
            opacity: interpolate(badgeSpring, [0, 1], [0, 1]),
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 28px',
            borderRadius: 999,
            background: 'rgba(31, 41, 55, 0.94)',
            border: '2px solid #10B981',
            boxShadow: '0 8px 25px rgba(16, 185, 129, 0.4)',
          }}
        >
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              backgroundColor: '#10B981',
              boxShadow: '0 0 10px #10B981',
            }}
          />
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: '#34D399',
              letterSpacing: 2,
              textTransform: 'uppercase',
            }}
          >
            O Resultado
          </span>
        </div>

        {/* Linha Dinâmica de Benefícios Comprovados na Locução */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
            width: '100%',
          }}
        >
          {/* Card 1: Reagenda Sozinho (~20.0s / frame 20) */}
          {frame >= 20 && (
            <div
              style={{
                transform: `scale(${step1Spring}) translateY(${interpolate(step1Spring, [0, 1], [20, 0])}px)`,
                opacity: interpolate(step1Spring, [0, 1], [0, 1]),
                background:
                  frame < 95
                    ? 'rgba(17, 24, 39, 0.95)'
                    : 'rgba(17, 24, 39, 0.85)',
                border:
                  frame < 95
                    ? '2px solid #F59E0B'
                    : '1.5px solid rgba(255, 255, 255, 0.15)',
                padding: '10px 24px',
                borderRadius: 16,
                boxShadow: '0 8px 25px rgba(0, 0, 0, 0.6)',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 34,
                  fontWeight: 900,
                  color: frame < 95 ? '#FBBF24' : '#E5E7EB',
                  textTransform: 'uppercase',
                }}
              >
                ✓ Reagenda sozinho no WhatsApp
              </span>
            </div>
          )}

          {/* Cards em Cascata: Fila horizontal compacta para etapas 2 e 3 sem invadir o rosto */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            {/* Card 2: Sem Conflito (~22.5s / frame 95) */}
            {frame >= 95 && (
              <div
                style={{
                  transform: `scale(${step2Spring}) translateY(${interpolate(step2Spring, [0, 1], [20, 0])}px)`,
                  opacity: interpolate(step2Spring, [0, 1], [0, 1]),
                  background:
                    frame < 147
                      ? 'rgba(17, 24, 39, 0.96)'
                      : 'rgba(17, 24, 39, 0.85)',
                  border:
                    frame < 147
                      ? '2px solid #10B981'
                      : '1.5px solid rgba(255, 255, 255, 0.15)',
                  padding: '10px 20px',
                  borderRadius: 16,
                  boxShadow: '0 8px 25px rgba(0, 0, 0, 0.6)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 800,
                    color: frame < 147 ? '#34D399' : '#D1D5DB',
                    textTransform: 'uppercase',
                  }}
                >
                  ✓ Sem conflito
                </span>
              </div>
            )}

            {/* Card 3: Foco no Estúdio (~24.2s / frame 147) */}
            {frame >= 147 && (
              <div
                style={{
                  transform: `scale(${step3Spring}) translateY(${interpolate(step3Spring, [0, 1], [20, 0])}px)`,
                  opacity: interpolate(step3Spring, [0, 1], [0, 1]),
                  background: 'rgba(17, 24, 39, 0.96)',
                  border: '2px solid #F59E0B',
                  padding: '10px 20px',
                  borderRadius: 16,
                  boxShadow: '0 8px 25px rgba(245, 158, 11, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 800,
                    color: '#FBBF24',
                    textTransform: 'uppercase',
                  }}
                >
                  ✓ Foco no estúdio
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
