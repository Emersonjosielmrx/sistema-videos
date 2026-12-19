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

export const Cena1: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Duração da cena: ~205 frames (4.39s a 11.23s)
  // Zoom suave no apresentador (1.00 -> 1.06)
  const videoScale = interpolate(frame, [0, 205], [1.0, 1.06], {
    extrapolateRight: 'clamp',
  });

  // Badge "O PROBLEMA" entra nos primeiros frames (~0.2s / frame 6)
  const badgeSpring = spring({
    frame: frame - 6,
    fps,
    config: {damping: 12, mass: 0.6, stiffness: 140},
  });

  // Título 1: "CLIENTE PEDIA MUDANÇA" (~1.1s / frame 33)
  const t1Spring = spring({
    frame: frame - 33,
    fps,
    config: {damping: 12, mass: 0.7, stiffness: 150},
  });

  // Título 2: "PARAVA O ATENDIMENTO" (~3.84s / frame 115)
  const t2Spring = spring({
    frame: frame - 115,
    fps,
    config: {damping: 11, mass: 0.7, stiffness: 160},
  });

  // Alerta de interrupção pulsante no frame 115 em diante
  const alertPulse =
    frame > 115 ? Math.sin((frame - 115) * 0.22) * 0.05 : 0;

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
      {/* Vídeo do Dono em tela cheia com zoom sutil */}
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
          src={staticFile('dono_1.mp4')}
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

      {/* Área Superior Dedicada (y=160 a y=390) — ROSTO 100% LIVRE ABAIXO */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 165,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
        }}
      >
        {/* Badge "O PROBLEMA" */}
        <div
          style={{
            transform: `scale(${badgeSpring})`,
            opacity: interpolate(badgeSpring, [0, 1], [0, 1]),
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 26px',
            borderRadius: 999,
            background: 'rgba(31, 41, 55, 0.92)',
            border: '2px solid #EF4444',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.7)',
          }}
        >
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              backgroundColor: '#EF4444',
            }}
          />
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: '#F87171',
              letterSpacing: 2,
              textTransform: 'uppercase',
            }}
          >
            O Problema
          </span>
        </div>

        {/* Bloco de Texto Superior Dinâmico (Entra conforme a fala) */}
        <div
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* Fase 1: 5.49s ("quando o cliente precisava mudar o horário") */}
          {frame < 115 ? (
            <div
              style={{
                transform: `scale(${t1Spring}) translateY(${interpolate(t1Spring, [0, 1], [25, 0])}px)`,
                opacity: interpolate(t1Spring, [0, 1], [0, 1]),
                background: 'rgba(17, 24, 39, 0.90)',
                padding: '12px 32px',
                borderRadius: 20,
                border: '1.5px solid rgba(255, 255, 255, 0.15)',
                boxShadow: '0 12px 35px rgba(0, 0, 0, 0.75)',
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 48,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  textTransform: 'uppercase',
                  textAlign: 'center',
                  textWrap: 'balance',
                }}
              >
                Mudar horário no estúdio
              </span>
            </div>
          ) : (
            /* Fase 2: 8.23s ("eu parava o atendimento para responder") */
            <div
              style={{
                transform: `scale(${t2Spring + alertPulse}) translateY(${interpolate(t2Spring, [0, 1], [25, 0])}px)`,
                opacity: interpolate(t2Spring, [0, 1], [0, 1]),
                background: 'rgba(17, 24, 39, 0.94)',
                padding: '14px 32px',
                borderRadius: 20,
                border: '2px solid #EF4444',
                boxShadow: '0 14px 40px rgba(239, 68, 68, 0.4)',
                display: 'flex',
                alignItems: 'center',
                gap: 16,
              }}
            >
              {/* Ícone de pausa / interrupção */}
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  backgroundColor: '#EF4444',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="#FFFFFF"
                >
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
              </div>
              <span
                style={{
                  fontFamily,
                  fontSize: 46,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  textTransform: 'uppercase',
                  letterSpacing: -0.5,
                  textWrap: 'balance',
                }}
              >
                Parava o atendimento
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
