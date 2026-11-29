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

export const Cena1_DonoProblema: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Plano médio recuado com headroom livre > 40px e punch-in dinâmico aos 10.8s (frame 188)
  // ao pronunciar 'explicar a troca ao outro'
  const zoom =
    frame < 120
      ? interpolate(frame, [0, 119], [1.00, 1.03], {extrapolateRight: 'clamp'})
      : frame < 188
      ? interpolate(frame, [120, 187], [1.03, 1.05], {extrapolateRight: 'clamp'})
      : interpolate(frame, [188, 245], [1.08, 1.11], {extrapolateRight: 'clamp'});

  // Entrada do selo "O PROBLEMA"
  const badgeSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // Entrada do Card de Topo (rápida, opacidade 100% em 5 frames)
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

  // Fases dinâmicas de conteúdo sincronizadas com a fala
  const fase = frame < 120 ? 1 : frame < 188 ? 2 : 3;
  const contentFade =
    frame >= 115 && frame <= 122
      ? interpolate(frame, [115, 118, 122], [1, 0.2, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
      : frame >= 184 && frame <= 191
      ? interpolate(frame, [184, 187, 191], [1, 0.2, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
      : 1;

  // Pulso sutil da borda do card
  const bordaAlpha = 0.18 + 0.1 * Math.sin(frame * 0.12);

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
      {/* Vídeo do dono falando para a câmera em plano médio com headroom livre */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          transform: `scale(${zoom}) translateY(40px)`,
          transformOrigin: 'center 60%',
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

        {/* Gradiente protetor no topo e na base (preservando o rosto no centro) */}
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

      {/* Selo Rótulo Fixo: O PROBLEMA (y=155) */}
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
            border: `1.5px solid ${THEME.marca}`,
            borderRadius: 24,
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.8)',
          }}
        >
          <span style={{fontSize: 32}}>⚠️</span>
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: THEME.marca,
              textTransform: 'uppercase',
              letterSpacing: 1.2,
            }}
          >
            O Problema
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
              border: `1.5px solid rgba(255, 169, 77, ${bordaAlpha})`,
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
            {fase === 1 ? (
              // Fase 1: "DOIS CLIENTES NA MESMA VAGA"
              <>
                <div
                  style={{
                    fontFamily,
                    fontSize: 40,
                    fontWeight: 900,
                    color: THEME.textLight,
                    textTransform: 'uppercase',
                    letterSpacing: 1,
                    textAlign: 'center',
                  }}
                >
                  Dois clientes na mesma vaga
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '3px 14px',
                    backgroundColor: 'rgba(255, 169, 77, 0.16)',
                    borderRadius: 12,
                    border: `1px solid ${THEME.marca}`,
                  }}
                >
                  <span
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 700,
                      color: THEME.marca,
                    }}
                  >
                    Conflito direto na agenda
                  </span>
                </div>
              </>
            ) : fase === 2 ? (
              // Fase 2: "PRECISO ESCOLHER UM DELES"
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
                  Preciso escolher um deles
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '3px 14px',
                    backgroundColor: 'rgba(255, 169, 77, 0.20)',
                    borderRadius: 12,
                    border: `1px solid ${THEME.marca}`,
                  }}
                >
                  <span
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 700,
                      color: THEME.marca,
                    }}
                  >
                    Decisão difícil
                  </span>
                </div>
              </>
            ) : (
              // Fase 3: "E EXPLICAR A TROCA AO OUTRO" (punch-in zoom aos 10.8s)
              <>
                <div
                  style={{
                    fontFamily,
                    fontSize: 40,
                    fontWeight: 900,
                    color: '#EF4444',
                    textTransform: 'uppercase',
                    letterSpacing: 1,
                    textAlign: 'center',
                  }}
                >
                  Explicar a troca ao outro
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '4px 18px',
                    backgroundColor: 'rgba(239, 68, 68, 0.35)',
                    borderRadius: 12,
                    border: '1.5px solid #EF4444',
                  }}
                >
                  <span
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 800,
                      color: '#FFFFFF',
                      letterSpacing: 0.5,
                    }}
                  >
                    Risco de atrito com o cliente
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
