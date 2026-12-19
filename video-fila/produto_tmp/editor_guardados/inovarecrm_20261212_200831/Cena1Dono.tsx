import React from 'react';
import {
  AbsoluteFill,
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

export const Cena1Dono: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Push-in contínuo em toda a cena + punch-in digital na troca de pensamento (~frame 110)
  const baseScale = interpolate(frame, [0, 246], [1.0, 1.09], {
    extrapolateRight: 'clamp',
  });
  const punchIn = interpolate(frame, [105, 125], [0, 0.08], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const videoScale = baseScale + punchIn;

  // Badge "O PROBLEMA"
  const badgeSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  // Momento 1: "uma conversa terminava no atendimento"
  const card1Spring = spring({
    frame: frame - 15,
    fps,
    config: {damping: 13, stiffness: 130},
  });

  // Transição fluida sequencial (sem sobreposição): card 1 sai em 115-123, card 2 entra em 124
  const card1ExitOpacity = interpolate(frame, [115, 123], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const card1ExitY = interpolate(frame, [115, 123], [0, -26], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const card2Spring = spring({
    frame: frame - 124,
    fps,
    config: {damping: 13, stiffness: 145},
  });

  // Pulso no indicador de alerta
  const alertPulse = Math.sin(frame / 6) * 0.2 + 0.8;

  // Transição de saída aos frames 235-246
  const sceneOpacity = interpolate(frame, [235, 246], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{opacity: sceneOpacity, backgroundColor: '#0F172A'}}>
      {/* Vídeo do Dono com ajuste de posição vertical (translateY 35px) para respiro perfeito */}
      <AbsoluteFill
        style={{
          transform: `translateY(35px) scale(${videoScale})`,
          transformOrigin: '50% 45%',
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
      </AbsoluteFill>

      {/* Gradiente escuro no topo para dar contraste (y: 0 a 350) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 380,
          background:
            'linear-gradient(180deg, rgba(15, 23, 42, 0.95) 0%, rgba(15, 23, 42, 0.75) 55%, rgba(15, 23, 42, 0) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Faixa Superior Livre (y: 150 a 300) — Respiro > 50px acima da cabeça */}
      <AbsoluteFill style={{padding: '0 60px', pointerEvents: 'none'}}>
        {/* Badge de Contexto (y=155) */}
        <div
          style={{
            position: 'absolute',
            top: 155,
            left: 60,
            right: 60,
            display: 'flex',
            justifyContent: 'center',
            opacity: badgeSpring,
            transform: `translateY(${interpolate(badgeSpring, [0, 1], [-15, 0])}px)`,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '6px 20px',
              borderRadius: 20,
              background: '#0F172A',
              border: '1.5px solid rgba(239, 68, 68, 0.65)',
              boxShadow: '0 6px 20px rgba(0, 0, 0, 0.7)',
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: '#EF4444',
                opacity: alertPulse,
                boxShadow: '0 0 10px #EF4444',
              }}
            />
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 800,
                color: '#FCA5A5',
                letterSpacing: 1.2,
                textTransform: 'uppercase',
              }}
            >
              O PROBLEMA
            </span>
          </div>
        </div>

        {/* Card Dinâmico no Alto (y=205 a 275) com transição suave slide vertical + fade */}
        {card1ExitOpacity > 0.01 && (
          <div
            style={{
              position: 'absolute',
              top: 205,
              left: 60,
              right: 60,
              display: 'flex',
              justifyContent: 'center',
              opacity: card1Spring * card1ExitOpacity,
              transform: `translateY(${interpolate(card1Spring, [0, 1], [15, 0]) + card1ExitY}px) scale(${interpolate(card1Spring, [0, 1], [0.96, 1])})`,
            }}
          >
            <div
              style={{
                background: '#0F172A',
                border: '1.5px solid rgba(255, 255, 255, 0.18)',
                borderRadius: 18,
                padding: '10px 24px',
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.85)',
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 34,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  textTransform: 'uppercase',
                }}
              >
                CONVERSA TERMINAVA NO ATENDIMENTO
              </span>
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  background: '#DC2626',
                  padding: '6px 16px',
                  borderRadius: 10,
                  boxShadow: '0 4px 14px rgba(220, 38, 38, 0.5)',
                  whiteSpace: 'nowrap',
                }}
              >
                Sem retorno
              </span>
            </div>
          </div>
        )}
        {frame >= 124 && (
          <div
            style={{
              position: 'absolute',
              top: 205,
              left: 60,
              right: 60,
              display: 'flex',
              justifyContent: 'center',
              opacity: card2Spring,
              transform: `translateY(${interpolate(card2Spring, [0, 1], [28, 0])}px) scale(${interpolate(card2Spring, [0, 1], [0.95, 1])})`,
            }}
          >
            <div
              style={{
                background: '#0F172A',
                border: '1.5px solid rgba(239, 68, 68, 0.7)',
                borderRadius: 18,
                padding: '10px 24px',
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                boxShadow: '0 10px 30px rgba(239, 68, 68, 0.25)',
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 34,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  textTransform: 'uppercase',
                }}
              >
                NINGUÉM LEMBRAVA DE ACOMPANHAR
              </span>
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  background: '#DC2626',
                  padding: '6px 16px',
                  borderRadius: 10,
                  boxShadow: '0 4px 14px rgba(220, 38, 38, 0.5)',
                  whiteSpace: 'nowrap',
                }}
              >
                Sem histórico
              </span>
            </div>
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
