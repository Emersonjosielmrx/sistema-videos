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

// Cena 2: Dono - Como funciona
// Fala: "Agora usamos um CRM personalizado a partir do Chatwoot com atendimento, tickets e histórico em um só lugar." (11.49s a 19.67s)
// Rótulo: "Como funciona"
// Destaque sequencial dos 3 pilares nas palavras faladas:
// - Atendimento (~16.0s -> frame local ~135)
// - Tickets (~17.0s -> frame local ~165)
// - Histórico Unificado (~17.6s -> frame local ~183)

export const Cena2DonoComoFunciona: React.FC<{
  videoSrc: string;
  corMarca: string;
}> = ({videoSrc, corMarca}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Fundo video zoom leve
  const videoScale = interpolate(frame, [0, 240], [1.0, 1.06], {
    extrapolateRight: 'clamp',
  });

  // Badge inicial "COMO FUNCIONA"
  const rotuloSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  // Card principal "CRM Chatwoot + IA" (entra no frame ~30 local)
  const headerSpring = spring({
    frame: frame - 30,
    fps,
    config: {damping: 14, stiffness: 100},
  });

  // 3 Pilares escalonados conforme a fala
  // "atendimento" aos 16.06s (frame ~137 da timeline global, ~137 - 344 = ~137 local da cena)
  // Cena 2 ini é 11.49s (frame 344.7). Atendimento = 16.06s (frame 481.8) -> delta frame = 137.1
  const pilar1Spring = spring({
    frame: frame - 130,
    fps,
    config: {damping: 12, stiffness: 110},
  });

  // Tickets = 17.02s (frame 510.6) -> delta frame = 165.9
  const pilar2Spring = spring({
    frame: frame - 160,
    fps,
    config: {damping: 12, stiffness: 110},
  });

  // Historico em um so lugar = 17.60s (frame 528) -> delta frame = 183.3
  const pilar3Spring = spring({
    frame: frame - 180,
    fps,
    config: {damping: 12, stiffness: 110},
  });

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

      {/* Gradient escuro no topo para manter zona segura y 150-420 limpa */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 480,
          background:
            'linear-gradient(to bottom, rgba(15, 23, 42, 0.92) 0%, rgba(15, 23, 42, 0.7) 65%, rgba(15, 23, 42, 0) 100%)',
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
          gap: 12,
        }}
      >
        {/* Rótulo / Tag */}
        <div
          style={{
            transform: `scale(${rotuloSpring})`,
            background: corMarca,
            color: '#FFFFFF',
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: 2,
            padding: '6px 20px',
            borderRadius: 20,
            boxShadow: `0 4px 16px ${corMarca}66`,
            textTransform: 'uppercase',
          }}
        >
          💡 Como Funciona
        </div>

        {/* Header do Sistema */}
        {headerSpring > 0.01 && (
          <div
            style={{
              transform: `translateY(${interpolate(
                headerSpring,
                [0, 1],
                [-15, 0]
              )}px)`,
              opacity: Math.min(1, headerSpring),
              background: 'rgba(30, 41, 59, 0.85)',
              border: `1.5px solid ${corMarca}88`,
              borderRadius: 16,
              padding: '10px 24px',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              backdropFilter: 'blur(10px)',
            }}
          >
            <span style={{fontSize: 22}}>⚡</span>
            <span
              style={{
                color: '#F8FAFC',
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: 0.5,
              }}
            >
              CRM Personalizado (Chatwoot + IA)
            </span>
          </div>
        )}

        {/* 3 Pilares em Grid Horizontal / Linha */}
        <div
          style={{
            display: 'flex',
            gap: 12,
            width: '100%',
            justifyContent: 'center',
            marginTop: 4,
          }}
        >
          {/* Pilar 1: Atendimento */}
          <div
            style={{
              flex: 1,
              opacity: pilar1Spring > 0.01 ? Math.min(1, pilar1Spring) : 0.35,
              transform: `scale(${pilar1Spring > 0.01 ? pilar1Spring : 0.95})`,
              background:
                pilar1Spring > 0.5
                  ? 'rgba(2, 132, 199, 0.25)'
                  : 'rgba(15, 23, 42, 0.7)',
              border: `2px solid ${
                pilar1Spring > 0.5 ? corMarca : 'rgba(255,255,255,0.15)'
              }`,
              borderRadius: 14,
              padding: '12px 10px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
              boxShadow:
                pilar1Spring > 0.5 ? `0 6px 20px ${corMarca}44` : 'none',
              transition: 'all 0.3s ease',
            }}
          >
            <span style={{fontSize: 24}}>💬</span>
            <span
              style={{
                color: '#FFFFFF',
                fontSize: 17,
                fontWeight: 800,
                textAlign: 'center',
              }}
            >
              Atendimento
            </span>
          </div>

          {/* Pilar 2: Tickets */}
          <div
            style={{
              flex: 1,
              opacity: pilar2Spring > 0.01 ? Math.min(1, pilar2Spring) : 0.35,
              transform: `scale(${pilar2Spring > 0.01 ? pilar2Spring : 0.95})`,
              background:
                pilar2Spring > 0.5
                  ? 'rgba(2, 132, 199, 0.25)'
                  : 'rgba(15, 23, 42, 0.7)',
              border: `2px solid ${
                pilar2Spring > 0.5 ? corMarca : 'rgba(255,255,255,0.15)'
              }`,
              borderRadius: 14,
              padding: '12px 10px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
              boxShadow:
                pilar2Spring > 0.5 ? `0 6px 20px ${corMarca}44` : 'none',
            }}
          >
            <span style={{fontSize: 24}}>🎫</span>
            <span
              style={{
                color: '#FFFFFF',
                fontSize: 17,
                fontWeight: 800,
                textAlign: 'center',
              }}
            >
              Tickets
            </span>
          </div>

          {/* Pilar 3: Histórico */}
          <div
            style={{
              flex: 1,
              opacity: pilar3Spring > 0.01 ? Math.min(1, pilar3Spring) : 0.35,
              transform: `scale(${pilar3Spring > 0.01 ? pilar3Spring : 0.95})`,
              background:
                pilar3Spring > 0.5
                  ? 'rgba(2, 132, 199, 0.25)'
                  : 'rgba(15, 23, 42, 0.7)',
              border: `2px solid ${
                pilar3Spring > 0.5 ? corMarca : 'rgba(255,255,255,0.15)'
              }`,
              borderRadius: 14,
              padding: '12px 10px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
              boxShadow:
                pilar3Spring > 0.5 ? `0 6px 20px ${corMarca}44` : 'none',
            }}
          >
            <span style={{fontSize: 24}}>🗂️</span>
            <span
              style={{
                color: '#FFFFFF',
                fontSize: 17,
                fontWeight: 800,
                textAlign: 'center',
              }}
            >
              Histórico
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
