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

  // Enquadramento mais fechado no apresentador desde o início (1.26 -> 1.34) para quebrar o padrão visual
  const videoScale = interpolate(frame, [0, 243], [1.26, 1.34], {
    extrapolateRight: 'clamp',
  });

  // Badge "O RESULTADO" entra no frame 6
  const badgeSpring = spring({
    frame: frame - 6,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  // Benefício 1: Horários Salvos entra no frame 16 (~18.7s) e sai aos ~21.5s (frame 100)
  const card1Spring = spring({
    frame: frame - 16,
    fps,
    config: {damping: 12, stiffness: 130},
  });
  const card1Exit = interpolate(frame, [96, 104], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const card1Float = Math.sin(frame * 0.08) * 4;

  // Benefício 2: Recepção IA 24h entra no frame 105 (~21.7s)
  const card2Spring = spring({
    frame: frame - 105,
    fps,
    config: {damping: 12, stiffness: 130},
  });

  // Microinteração de pulso no card "24 HORAS" aos 24.07s (frame local 176) quando a locução pronuncia "vinte e quatro horas"
  const pulse24hSpring = frame >= 176
    ? spring({
        frame: frame - 176,
        fps,
        config: {damping: 10, stiffness: 220},
      })
    : 0;
  const pulse24hScale = 1 + interpolate(pulse24hSpring, [0, 0.5, 1], [0, 0.08, 0]);
  const glow24h = frame >= 176 ? interpolate(pulse24hSpring, [0, 0.5, 1], [0.3, 0.8, 0.4]) : 0.25;

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        backgroundColor: '#0F172A',
        fontFamily,
      }}
    >
      {/* Vídeo do Dono em tela cheia com punch-in dinâmico */}
      <div
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          transform: `scale(${videoScale})`,
          transformOrigin: '50% 38%',
        }}
      >
        <OffthreadVideo
          src={staticFile('dono_3.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
        {/* Vinheta superior e inferior para legibilidade com centro limpo */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0.40) 18%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 70%, rgba(15,23,42,0.60) 85%, rgba(15,23,42,0.92) 100%)',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* Rótulo superior: O RESULTADO (y = 160) - Paleta Âmbar da Marca */}
      <div
        style={{
          position: 'absolute',
          top: 160,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${badgeSpring})`,
          opacity: Math.min(1, badgeSpring),
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 28px',
            borderRadius: 999,
            backgroundColor: 'rgba(15, 23, 42, 0.94)',
            border: '2px solid #F59E0B',
            boxShadow:
              '0 8px 24px rgba(0, 0, 0, 0.7), 0 0 20px rgba(245, 158, 11, 0.25)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <span style={{fontSize: 28}}>🚀</span>
          <span
            style={{
              fontSize: 32,
              fontWeight: 900,
              color: '#F59E0B',
              letterSpacing: 2,
              textTransform: 'uppercase',
            }}
          >
            O RESULTADO
          </span>
        </div>
      </div>

      {/* Faixa Superior Limpa e Desobstruída: Benefícios Sequenciais (y = 230) - Cabeça e Rosto do Dono Livres */}
      <div
        style={{
          position: 'absolute',
          top: 230,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 25,
        }}
      >
        {/* Benefício 1: Horários Salvos (Frames 16 a 104) */}
        {frame >= 16 && frame < 104 && (
          <div
            style={{
              transform: `translateY(${interpolate(
                card1Spring,
                [0, 1],
                [18, 0]
              ) + card1Float}px)`,
              opacity: Math.min(1, card1Spring) * card1Exit,
              backgroundColor: 'rgba(15, 23, 42, 0.94)',
              border: '2px solid rgba(16, 185, 129, 0.65)',
              borderRadius: 999,
              padding: '14px 36px',
              boxShadow:
                '0 10px 30px rgba(0, 0, 0, 0.8), 0 0 25px rgba(16, 185, 129, 0.25)',
              backdropFilter: 'blur(10px)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <span style={{fontSize: 34}}>📅</span>
            <span
              style={{
                fontSize: 34,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: 1,
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
              }}
            >
              HORÁRIOS SEM PERDAS
            </span>
            <span
              style={{
                fontSize: 32,
                fontWeight: 700,
                color: '#34D399',
                whiteSpace: 'nowrap',
              }}
            >
              • Zero furos na agenda
            </span>
          </div>
        )}

        {/* Benefício 2: Recepção IA 24h (Frames 104 a 243) com microinteração de pulso em 24h */}
        {frame >= 104 && (
          <div
            style={{
              transform: `translateY(${interpolate(
                card2Spring,
                [0, 1],
                [18, 0]
              )}px) scale(${pulse24hScale})`,
              opacity: Math.min(1, card2Spring),
              backgroundColor: 'rgba(15, 23, 42, 0.94)',
              border: `2px solid ${frame >= 176 ? '#F59E0B' : 'rgba(245, 158, 11, 0.7)'}`,
              borderRadius: 999,
              padding: '14px 36px',
              boxShadow: `0 10px 30px rgba(0, 0, 0, 0.85), 0 0 30px rgba(245, 158, 11, ${glow24h})`,
              backdropFilter: 'blur(10px)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <span style={{fontSize: 34}}>⚡</span>
            <span
              style={{
                fontSize: 36,
                fontWeight: 900,
                color: '#F59E0B',
                letterSpacing: 1,
                textTransform: 'uppercase',
              }}
            >
              RECEPÇÃO IA 24 HORAS
            </span>
            <span
              style={{
                fontSize: 32,
                fontWeight: 700,
                color: '#FCD34D',
              }}
            >
              • Ativa sem parar
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
