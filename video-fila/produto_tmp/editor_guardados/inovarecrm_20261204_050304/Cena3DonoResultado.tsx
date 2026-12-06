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

// Cena 3: Dono - O resultado
// Fala: "Com atendimento e tickets integrados, encontro tudo o que preciso para negociar com segurança." (19.32s a 26.72s)
// Rótulo: "O resultado"
// Destaque visual no topo (y 150-420):
// - Card "Atendimento + Tickets Integrados"
// - Card "Negociar com Segurança" com ✓ animado aos ~25.4s

export const Cena3DonoResultado: React.FC<{
  videoSrc: string;
  corMarca: string;
}> = ({videoSrc, corMarca}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Fundo video zoom continuo
  const videoScale = interpolate(frame, [0, 220], [1.0, 1.07], {
    extrapolateRight: 'clamp',
  });

  // Tag "O RESULTADO"
  const rotuloSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  // Card 1: Integrados (entra em ~21.5s -> frame local ~65)
  const card1Spring = spring({
    frame: frame - 60,
    fps,
    config: {damping: 12, stiffness: 110},
  });

  // Card 2: Negociar com segurança (entra em ~25.0s -> frame local ~170)
  const card2Spring = spring({
    frame: frame - 165,
    fps,
    config: {damping: 12, stiffness: 110},
  });

  // Pulso do icone de segurança
  const checkPulse = Math.sin(frame * 0.15) * 0.08 + 1;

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

      {/* Degradê superior para legibilidade */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 480,
          background:
            'linear-gradient(to bottom, rgba(15, 23, 42, 0.92) 0%, rgba(15, 23, 42, 0.65) 60%, rgba(15, 23, 42, 0) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Conteúdo no topo */}
      <div
        style={{
          position: 'absolute',
          top: 155,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
        }}
      >
        {/* Badge "O RESULTADO" */}
        <div
          style={{
            transform: `scale(${rotuloSpring})`,
            background: '#10B981', // verde de sucesso/resultado
            color: '#FFFFFF',
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: 2,
            padding: '6px 22px',
            borderRadius: 20,
            boxShadow: '0 4px 16px rgba(16, 185, 129, 0.4)',
            textTransform: 'uppercase',
          }}
        >
          🚀 O Resultado
        </div>

        {/* Card 1: Atendimento + Tickets Integrados */}
        {card1Spring > 0.01 && (
          <div
            style={{
              width: '100%',
              transform: `translateY(${interpolate(
                card1Spring,
                [0, 1],
                [-15, 0]
              )}px) scale(${card1Spring})`,
              opacity: Math.min(1, card1Spring),
              background: 'rgba(30, 41, 59, 0.88)',
              border: '1.5px solid rgba(16, 185, 129, 0.5)',
              borderRadius: 16,
              padding: '12px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <span style={{fontSize: 26}}>🔄</span>
              <span style={{color: '#F8FAFC', fontSize: 20, fontWeight: 700}}>
                Atendimento & Tickets Integrados
              </span>
            </div>
            <span
              style={{
                background: '#10B981',
                color: '#111827',
                fontSize: 14,
                fontWeight: 900,
                padding: '4px 10px',
                borderRadius: 8,
              }}
            >
              OK
            </span>
          </div>
        )}

        {/* Card 2: Negociar com segurança */}
        {card2Spring > 0.01 && (
          <div
            style={{
              width: '100%',
              transform: `translateY(${interpolate(
                card2Spring,
                [0, 1],
                [-15, 0]
              )}px) scale(${card2Spring})`,
              opacity: Math.min(1, card2Spring),
              background: 'rgba(2, 132, 199, 0.25)',
              border: `2px solid ${corMarca}`,
              borderRadius: 16,
              padding: '14px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              boxShadow: `0 8px 28px ${corMarca}55`,
              backdropFilter: 'blur(12px)',
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                background: '#10B981',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 26,
                transform: `scale(${checkPulse})`,
                boxShadow: '0 0 16px rgba(16, 185, 129, 0.6)',
              }}
            >
              ✓
            </div>
            <div style={{display: 'flex', flexDirection: 'column'}}>
              <span style={{color: '#FFFFFF', fontSize: 22, fontWeight: 900}}>
                Negocie com Segurança
              </span>
              <span style={{color: '#BAE6FD', fontSize: 16, fontWeight: 600}}>
                Tudo o que você precisa em um só lugar
              </span>
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
