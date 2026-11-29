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
import {CORES} from './constants';

interface Cena1Props {
  fontFamily: string;
}

export const Cena1Dono: React.FC<Cena1Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Punch-in de câmera dinâmico aos 7.9s (~frame 94 da cena, na palavra "ficar com dúvida")
  // De frame 0 a 93: push-in suave de 1.00 para 1.03
  // Aos frame 94: corte seco punch-in para 1.15x (marca a virada dramática do problema, quebrando monotonia)
  // De frame 94 a 228: push-in contínuo de 1.15 para 1.18
  const isPunchIn = frame >= 94;
  const videoScale = isPunchIn
    ? interpolate(frame, [94, 228], [1.15, 1.18], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : interpolate(frame, [0, 93], [1.00, 1.03], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });

  // Reenquadramento vertical: desce o vídeo em 75px para garantir espaço livre (headroom > 80px)
  // entre o topo do cabelo do apresentador e a tarja superior, evitando qualquer sufocamento
  const videoTranslateY = 75;

  // Entrada do Badge superior (frame 4, ~0.13s da cena)
  const badgeSpring = spring({
    frame: frame - 4,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // Transição do texto superior na fala "e ir embora sem decidir" (frame 145, ~9.6s)
  // Animação suave com fade e slide para nunca ser corte seco
  const switchProgress = interpolate(frame, [145, 155], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pulse = 1 + Math.sin(frame / 14) * 0.025;

  return (
    <AbsoluteFill style={{backgroundColor: CORES.fundoCard, overflow: 'hidden'}}>
      {/* Vídeo do dono falando, em tela cheia com reenquadramento (+75px) e punch-in aos 7.9s */}
      <AbsoluteFill
        style={{
          transform: `scale(${videoScale}) translateY(${videoTranslateY}px)`,
          transformOrigin: '50% 38%',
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
      </AbsoluteFill>

      {/* DESFOQUE DE FUNDO ESTILO BOKEH TECH DE ESTÚDIO (Neutraliza prateleiras de salgadinhos) */}
      <AbsoluteFill
        style={{
          backdropFilter: 'blur(30px)',
          WebkitBackdropFilter: 'blur(30px)',
          maskImage:
            'radial-gradient(ellipse 340px 540px at 50% 50%, transparent 40%, rgba(0, 0, 0, 0.75) 68%, black 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 340px 540px at 50% 50%, transparent 40%, rgba(0, 0, 0, 0.75) 68%, black 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Iluminação de Estúdio Corporativo Tech: vinheta escura focando a atenção no apresentador */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at 50% 46%, transparent 24%, rgba(11, 13, 19, 0.65) 55%, rgba(11, 13, 19, 0.96) 88%)',
          pointerEvents: 'none',
        }}
      />

      {/* Luz de recorte magenta tech nas laterais reforçando autoridade visual */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(90deg, rgba(236, 72, 153, 0.22) 0%, transparent 20%, transparent 80%, rgba(236, 72, 153, 0.22) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Vinheta superior suave para proteger o contraste dos títulos */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 380,
          background:
            'linear-gradient(180deg, rgba(11, 13, 19, 0.96) 0%, rgba(11, 13, 19, 0.75) 65%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Vinheta inferior para proteger a legenda karaokê */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 480,
          background:
            'linear-gradient(0deg, rgba(11, 13, 19, 0.96) 0%, rgba(11, 13, 19, 0.70) 60%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* HEADER SUPERIOR — Estritamente entre y=152 e y=260 para manter respiro limpo (> 80px) da cabeça */}
      <div
        style={{
          position: 'absolute',
          top: 152,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          zIndex: 20,
        }}
      >
        {/* Badge do Rótulo "O PROBLEMA" */}
        {badgeSpring > 0.01 && (
          <div
            style={{
              transform: `scale(${badgeSpring * pulse})`,
              opacity: 1,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '6px 20px',
              borderRadius: 50,
              backgroundColor: '#0B0D13',
              border: `1.5px solid ${CORES.bordaDestaque}`,
              boxShadow: '0 6px 20px rgba(0, 0, 0, 0.8)',
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                backgroundColor: CORES.marca,
                boxShadow: `0 0 8px ${CORES.marca}`,
              }}
            />
            <span
              style={{
                fontFamily,
                fontSize: 28,
                fontWeight: 900,
                color: CORES.marca,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              O Problema
            </span>
          </div>
        )}

        {/* Card de Contexto com transição suave (slide e fade) */}
        <div
          style={{
            position: 'relative',
            height: 58,
            width: '100%',
            maxWidth: 940,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Texto 1: "VISITANTE ENTRA NA PÁGINA COM DÚVIDA" */}
          <div
            style={{
              position: 'absolute',
              padding: '8px 24px',
              borderRadius: 16,
              backgroundColor: 'rgba(11, 13, 19, 0.95)',
              border: '1.5px solid rgba(255, 255, 255, 0.18)',
              boxShadow: '0 10px 28px rgba(0, 0, 0, 0.85)',
              textAlign: 'center',
              opacity: 1 - switchProgress,
              transform: `translateY(${-switchProgress * 20}px)`,
              pointerEvents: 'none',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 900,
                color: '#FFFFFF',
                lineHeight: 1.15,
                letterSpacing: '-0.01em',
              }}
            >
              VISITANTE ENTRA NA PÁGINA COM DÚVIDA
            </span>
          </div>

          {/* Texto 2: "...E VAI EMBORA SEM DECIDIR" */}
          <div
            style={{
              position: 'absolute',
              padding: '8px 24px',
              borderRadius: 16,
              backgroundColor: 'rgba(11, 13, 19, 0.95)',
              border: `1.5px solid ${CORES.marca}`,
              boxShadow: `0 10px 28px rgba(236, 72, 153, 0.35)`,
              textAlign: 'center',
              opacity: switchProgress,
              transform: `translateY(${(1 - switchProgress) * 20}px)`,
              pointerEvents: 'none',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 900,
                color: '#FFFFFF',
                lineHeight: 1.15,
                letterSpacing: '-0.01em',
              }}
            >
              ...E VAI EMBORA SEM DECIDIR
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
