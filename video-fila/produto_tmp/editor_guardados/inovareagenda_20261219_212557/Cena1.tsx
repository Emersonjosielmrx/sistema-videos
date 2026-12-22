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

export const Cena1: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Transições de entrada e saída da cena (total 243 frames)
  const fadeIn = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [232, 243], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = Math.min(fadeIn, fadeOut);

  // Fase 1: frame 0 a 104 (3.52s a 7.0s) - "Dois clientes queriam o mesmo horário"
  // Fase 2: frame 105 a 243 (7.0s a 11.63s) - "e a confusão gerava atrasos..."
  const isFase2 = frame >= 105;

  // Punch-in digital profissional (corte seco de +15% na escala na virada para 'atrasos')
  // Quebra a monotonia do plano médio sem cobrir o rosto do apresentador
  const videoScale = !isFase2
    ? interpolate(frame, [0, 104], [1.0, 1.04], {extrapolateRight: 'clamp'})
    : interpolate(frame, [105, 243], [1.16, 1.22], {extrapolateRight: 'clamp'});

  const transformOrigin = !isFase2 ? '50% 36%' : '50% 30%';

  // Micro flash no momento do corte seco (frame 105) para acabamento de corte dinâmico
  const cutFlash = frame === 105 ? 0.22 : frame === 106 ? 0.08 : 0;

  // Animação dos cards de contexto superior (y 160 - 380)
  const card1Spring = spring({
    frame,
    fps,
    config: {damping: 12, mass: 0.6, stiffness: 130},
  });

  const card2Spring = spring({
    frame: Math.max(0, frame - 105),
    fps,
    config: {damping: 12, mass: 0.6, stiffness: 130},
  });

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        fontFamily,
        opacity,
      }}
    >
      {/* Vídeo do Dono em Tela Cheia (Mudo, áudio na narracao.mp3) */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          transform: `scale(${videoScale})`,
          transformOrigin,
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
      </div>

      {/* Micro flash de transição no corte seco (punch-in) */}
      {cutFlash > 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#FFFFFF',
            opacity: cutFlash,
            pointerEvents: 'none',
            zIndex: 15,
          }}
        />
      )}

      {/* Vinhetas sutis de contraste no topo e rodapé (mantendo centro/rosto limpo) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 480,
          background:
            'linear-gradient(180deg, rgba(11, 13, 19, 0.88) 0%, rgba(11, 13, 19, 0.45) 60%, rgba(11, 13, 19, 0) 100%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 520,
          background:
            'linear-gradient(0deg, rgba(11, 13, 19, 0.92) 0%, rgba(11, 13, 19, 0.5) 60%, rgba(11, 13, 19, 0) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Tag de Contexto no Topo (y >= 150) */}
      <div
        style={{
          position: 'absolute',
          top: 168,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          transform: `scale(${card1Spring})`,
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '8px 22px',
            borderRadius: 24,
            background: 'rgba(17, 24, 39, 0.92)',
            border: '1.5px solid rgba(239, 68, 68, 0.6)',
            boxShadow: '0 8px 20px rgba(0, 0, 0, 0.6)',
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              backgroundColor: '#EF4444',
              boxShadow: '0 0 10px #EF4444',
            }}
          />
          <span
            style={{
              fontSize: 32,
              fontWeight: 800,
              color: '#F9FAFB',
              letterSpacing: 1.2,
              textTransform: 'uppercase',
            }}
          >
            O Problema Real
          </span>
        </div>
      </div>

      {/* Cartão de Contexto no Topo (y 240 a 370) — ROSTO TOTALMENTE LIVRE ABAIXO */}
      <div
        style={{
          position: 'absolute',
          top: 248,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 20,
        }}
      >
        {!isFase2 ? (
          <div
            style={{
              width: '100%',
              maxWidth: 960,
              background: 'rgba(17, 24, 39, 0.92)',
              borderRadius: 22,
              border: '1.5px solid rgba(255, 255, 255, 0.15)',
              padding: '16px 28px',
              textAlign: 'center',
              boxShadow: '0 12px 30px rgba(0,0,0,0.7)',
              transform: `scale(${card1Spring})`,
            }}
          >
            <span
              style={{
                fontSize: 38,
                fontWeight: 800,
                color: '#FFFFFF',
                lineHeight: 1.3,
              }}
            >
              Dois clientes queriam o mesmo horário
            </span>
          </div>
        ) : (
          <div
            style={{
              width: '100%',
              maxWidth: 960,
              background: 'rgba(17, 24, 39, 0.94)',
              borderRadius: 22,
              border: '1.5px solid rgba(245, 158, 11, 0.7)',
              padding: '16px 28px',
              textAlign: 'center',
              boxShadow:
                '0 12px 35px rgba(0,0,0,0.8), 0 0 20px rgba(245, 158, 11, 0.2)',
              transform: `scale(${card2Spring})`,
            }}
          >
            <span
              style={{
                fontSize: 38,
                fontWeight: 800,
                color: '#FFFFFF',
                lineHeight: 1.3,
              }}
            >
              A confusão gerava{' '}
              <span
                style={{
                  color: '#F59E0B',
                  fontWeight: 900,
                  textDecoration: 'underline',
                  textUnderlineOffset: '6px',
                }}
              >
                atrasos no atendimento
              </span>
            </span>
          </div>
        )}
      </div>

      {/* ÁREA DO ROSTO E CORPO LIVRE: y=380 até y=1400 */}
    </div>
  );
};
