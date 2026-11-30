import React from 'react';
import {
  interpolate,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {THEME} from './types';

interface Props {
  fontFamily: string;
}

export const Cena3_DonoResultado: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Enquadramento dinâmico com headroom livre > 40px e punch-in dinâmico aos 24.6s (frame 118)
  const zoom =
    frame < 118
      ? interpolate(frame, [0, 117], [1.08, 1.11], {extrapolateRight: 'clamp'})
      : interpolate(frame, [118, 245], [1.14, 1.18], {extrapolateRight: 'clamp'});

  // Transição dinâmica de entrada em whip-slide da cena
  const enterSlideX = interpolate(frame, [0, 14], [80, 0], {extrapolateRight: 'clamp'});
  const enterOpacity = interpolate(frame, [0, 10], [0, 1], {extrapolateRight: 'clamp'});

  // Brilho e pulso dinâmico no card de confirmação de resultado
  const iconGlow = 10 + 6 * Math.sin(frame * 0.2);
  const iconPulse = 1 + 0.03 * Math.sin(frame * 0.16);

  // Selo "O RESULTADO"
  const badgeSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // Entrada do Card de Topo (rápida e com opacidade imediata)
  const cardEntrySpring = spring({
    frame: frame - 6,
    fps,
    config: {damping: 14, stiffness: 140},
  });
  const cardScale = interpolate(cardEntrySpring, [0, 1], [0.88, 1]);
  const cardOpacity = interpolate(frame, [6, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Transição de conteúdo aos 24.6s (frame relativo ~118) ao falar "atendo com tranquilidade"
  const isFase2 = frame >= 118;
  const contentFade = interpolate(
    frame,
    [115, 118, 122],
    [1, 0.2, 1],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  // Pulso da borda do card
  const bordaAlpha = 0.2 + 0.1 * Math.sin(frame * 0.14);

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        backgroundColor: '#0B0D13',
        transform: `translateX(${enterSlideX}px)`,
        opacity: enterOpacity,
      }}
    >
      {/* Vídeo do dono falando com sorriso e confiança — enquadramento médio com headroom livre */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          transform: `scale(${zoom}) translateY(48px)`,
          transformOrigin: 'center 60%',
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

        {/* Gradiente protetor no topo e na base (rosto preservado no centro) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(11, 13, 19, 0.82) 0%, rgba(11, 13, 19, 0.45) 20%, rgba(11, 13, 19, 0.0) 35%, rgba(11, 13, 19, 0.0) 70%, rgba(11, 13, 19, 0.85) 100%)',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* Selo Rótulo Fixo: O RESULTADO (y=155) */}
      <div
        style={{
          position: 'absolute',
          top: 155,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${badgeSpring})`,
          opacity: Math.min(1, badgeSpring),
          zIndex: 40,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '6px 20px',
            backgroundColor: THEME.cardBg,
            border: '1.5px solid #10B981',
            borderRadius: 24,
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.8)',
          }}
        >
          <span style={{fontSize: 32}}>✨</span>
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: '#34D399',
              textTransform: 'uppercase',
              letterSpacing: 1.2,
            }}
          >
            O Resultado
          </span>
        </div>
      </div>

      {/* Card Dinâmico Compacto no Topo (y=205 a 295) — Mais de 50px de respiro sobre a cabeça */}
      {frame >= 6 && (
        <div
          style={{
            position: 'absolute',
            top: 205,
            left: 80,
            right: 80,
            display: 'flex',
            justifyContent: 'center',
            zIndex: 40,
            transform: `scale(${cardScale})`,
            opacity: cardOpacity,
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 920,
              backgroundColor: 'rgba(15, 23, 42, 0.95)',
              border: `1.5px solid ${
                isFase2
                  ? `rgba(16, 185, 129, ${bordaAlpha + 0.2})`
                  : `rgba(255, 169, 77, ${bordaAlpha})`
              }`,
              borderRadius: 20,
              padding: '10px 24px',
              boxShadow: '0 12px 30px rgba(0, 0, 0, 0.85)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
              opacity: contentFade,
            }}
          >
            {!isFase2 ? (
              // Fase 1: "AGENDA ATIVA 24 HORAS"
              <>
                <div
                  style={{
                    fontFamily,
                    fontSize: 40,
                    fontWeight: 900,
                    color: THEME.marca,
                    textTransform: 'uppercase',
                    letterSpacing: 1,
                    textAlign: 'center',
                  }}
                >
                  Agenda ativa 24 horas
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '3px 14px',
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      borderRadius: 12,
                    }}
                  >
                    <span
                      style={{
                        fontFamily,
                        fontSize: 32,
                        fontWeight: 700,
                        color: THEME.textLight,
                      }}
                    >
                      🕒 24h no WhatsApp
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '3px 14px',
                      backgroundColor: 'rgba(16, 185, 129, 0.2)',
                      borderRadius: 12,
                      border: '1px solid #10B981',
                    }}
                  >
                    <span
                      style={{
                        fontFamily,
                        fontSize: 32,
                        fontWeight: 700,
                        color: '#A7F3D0',
                      }}
                    >
                      ⚡ Sem duplo agendamento
                    </span>
                  </div>
                </div>
              </>
            ) : (
              // Fase 2: "ATENDO COM TRANQUILIDADE"
              <>
                <div
                  style={{
                    fontFamily,
                    fontSize: 40,
                    fontWeight: 900,
                    color: '#34D399',
                    textTransform: 'uppercase',
                    letterSpacing: 1,
                    textAlign: 'center',
                  }}
                >
                  Atendo com tranquilidade
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '4px 18px',
                    backgroundColor: 'rgba(16, 185, 129, 0.25)',
                    borderRadius: 12,
                    border: '1.5px solid #10B981',
                    transform: `scale(${iconPulse})`,
                    boxShadow: `0 0 ${iconGlow}px rgba(16, 185, 129, 0.4)`,
                  }}
                >
                  <span
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 800,
                      color: '#FFFFFF',
                    }}
                  >
                    Zero duplo agendamento ✓
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
