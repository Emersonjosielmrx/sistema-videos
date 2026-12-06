import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

// Cena 1: Dono - O problema
// Fala: "Eu perdia o fio da meada com conversas soltas no chat e sem dados organizados." (5.28s a 11.84s)
// Cenas Dono: video em tela cheia (OffthreadVideo muted), zoom suave.
// Elementos visuais no topo (y 150-420) para não cobrir o rosto do dono.

export const Cena1DonoProblema: React.FC<{
  videoSrc: string;
  corMarca: string;
}> = ({videoSrc, corMarca}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Fundo video zoom suave
  const videoScale = interpolate(frame, [0, 200], [1.0, 1.07], {
    extrapolateRight: 'clamp',
  });

  // Rotulo "O PROBLEMA"
  const rotuloSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  // Card 1: "Conversas Soltas" entra em ~6.6s (frame ~40 local)
  const card1Spring = spring({
    frame: frame - 35,
    fps,
    config: {damping: 12, stiffness: 100},
  });

  // Card 2: "Sem Dados Organizados" entra em ~9.4s (frame ~120 local)
  const card2Spring = spring({
    frame: frame - 115,
    fps,
    config: {damping: 12, stiffness: 100},
  });

  // Alerta pulsante
  const pulse = Math.sin(frame * 0.1) * 0.05 + 1;

  return (
    <AbsoluteFill style={{backgroundColor: '#0F172A'}}>
      {/* OffthreadVideo do Dono */}
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `scale(${videoScale})`,
          transformOrigin: 'center center',
        }}
      >
        <OffthreadVideo
          src={staticFile(videoSrc)}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      {/* Degradê superior para legibilidade dos cards (sem cobrir o rosto) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 480,
          background:
            'linear-gradient(to bottom, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0.6) 60%, rgba(15, 23, 42, 0) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Top Banner / Rotulo */}
      <div
        style={{
          position: 'absolute',
          top: 155,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
        }}
      >
        {/* Badge "O PROBLEMA" */}
        <div
          style={{
            transform: `scale(${rotuloSpring})`,
            background: '#EF4444',
            color: '#FFFFFF',
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 2,
            padding: '6px 20px',
            borderRadius: 20,
            boxShadow: '0 4px 14px rgba(239, 68, 68, 0.4)',
            textTransform: 'uppercase',
          }}
        >
          ⚠️ O Problema
        </div>

        {/* Container de Cards do Problema (entrando no topo sem cobrir rosto) */}
        <div
          style={{
            display: 'flex',
            gap: 16,
            width: '100%',
            justifyContent: 'center',
            marginTop: 8,
          }}
        >
          {/* Card 1: Chat desorganizado */}
          {card1Spring > 0.01 && (
            <div
              style={{
                flex: 1,
                transform: `translateY(${interpolate(
                  card1Spring,
                  [0, 1],
                  [-20, 0]
                )}px) scale(${card1Spring})`,
                opacity: Math.min(1, card1Spring),
                background: 'rgba(30, 41, 59, 0.85)',
                backdropFilter: 'blur(12px)',
                border: '1.5px solid rgba(239, 68, 68, 0.5)',
                borderRadius: 16,
                padding: '14px 18px',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
              }}
            >
              <div
                style={{
                  fontSize: 28,
                  transform: `scale(${pulse})`,
                }}
              >
                💬
              </div>
              <div style={{display: 'flex', flexDirection: 'column'}}>
                <span
                  style={{
                    color: '#F87171',
                    fontSize: 20,
                    fontWeight: 800,
                    textTransform: 'uppercase',
                  }}
                >
                  Conversas Soltas
                </span>
                <span style={{color: '#94A3B8', fontSize: 16, fontWeight: 600}}>
                  Mensagens sem histórico
                </span>
              </div>
            </div>
          )}

          {/* Card 2: Sem dados */}
          {card2Spring > 0.01 && (
            <div
              style={{
                flex: 1,
                transform: `translateY(${interpolate(
                  card2Spring,
                  [0, 1],
                  [-20, 0]
                )}px) scale(${card2Spring})`,
                opacity: Math.min(1, card2Spring),
                background: 'rgba(30, 41, 59, 0.85)',
                backdropFilter: 'blur(12px)',
                border: '1.5px solid rgba(239, 68, 68, 0.5)',
                borderRadius: 16,
                padding: '14px 18px',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
              }}
            >
              <div style={{fontSize: 28}}>📂</div>
              <div style={{display: 'flex', flexDirection: 'column'}}>
                <span
                  style={{
                    color: '#F87171',
                    fontSize: 20,
                    fontWeight: 800,
                    textTransform: 'uppercase',
                  }}
                >
                  Sem Dados
                </span>
                <span style={{color: '#94A3B8', fontSize: 16, fontWeight: 600}}>
                  Informações perdidas
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
