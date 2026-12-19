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

  // Escala lenta contínua no vídeo (push-in suave)
  const videoScale = interpolate(frame, [0, 246], [1.0, 1.05], {
    extrapolateRight: 'clamp',
  });

  // Badge topo: entra aos 0.1s (frame 3)
  const badgeSpring = spring({
    frame: frame - 3,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  // Bloco 1 (5.97s -> local frame 20): "PARAVA O CORTE NO MEIO"
  const block1Spring = spring({
    frame: frame - 20,
    fps,
    config: {damping: 13, stiffness: 130},
  });

  // O bloco 1 permanece 100% opaco até o swap direto para o bloco 2 aos 9.5s (local frame 126)
  const isBlock1Active = frame >= 20 && frame < 127;

  // Bloco 2A (9.51s -> local frame 127): "Cliente na cadeira esperando"
  const cardASpring = spring({
    frame: frame - 127,
    fps,
    config: {damping: 14, stiffness: 135},
  });

  // Bloco 2B (11.23s -> local frame 178): "Outro cliente sem resposta"
  const cardBSpring = spring({
    frame: frame - 178,
    fps,
    config: {damping: 14, stiffness: 135},
  });

  // Micro pulso no badge
  const badgeFloat = Math.sin(frame * 0.1) * 3;

  // Transição de saída suave nos últimos 8 frames
  const exitOpacity = interpolate(frame, [238, 246], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#0F172A',
        overflow: 'hidden',
        opacity: exitOpacity,
      }}
    >
      {/* Vídeo do dono em tela cheia com push-in sutil */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${videoScale})`,
          transformOrigin: '50% 60%',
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

      {/* Degradê superior escuro no teto para garantir contraste absoluto dos textos */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 490,
          background:
            'linear-gradient(180deg, rgba(15, 23, 42, 0.92) 0%, rgba(15, 23, 42, 0.72) 70%, rgba(15, 23, 42, 0) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Topo Seguro (y=165 a 220): Badge de Contexto */}
      <div
        style={{
          position: 'absolute',
          top: 168,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          opacity: badgeSpring,
          transform: `translateY(${(1 - badgeSpring) * -20 + badgeFloat}px)`,
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 24px',
            borderRadius: 999,
            backgroundColor: 'rgba(15, 23, 42, 0.94)',
            border: '2px solid rgba(239, 68, 68, 0.6)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.75)',
          }}
        >
          <span style={{fontSize: 32}}>⚠️</span>
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: '#F87171',
              letterSpacing: 1.5,
              textTransform: 'uppercase',
            }}
          >
            O Problema • Interrupções
          </span>
        </div>
      </div>

      {/* Faixa superior (y=245 a 420): Respiro de > 160px acima da cabeça */}
      {/* Fase 1: Parava o corte no meio (100% opaco e sólido até frame 126, com fundo unificado escuro) */}
      {isBlock1Active && (
        <div
          style={{
            position: 'absolute',
            top: 242,
            left: 60,
            right: 60,
            display: 'flex',
            justifyContent: 'center',
            opacity: block1Spring,
            transform: `scale(${interpolate(block1Spring, [0, 1], [0.92, 1])}) translateY(${(1 - block1Spring) * 15}px)`,
            zIndex: 10,
          }}
        >
          <div
            style={{
              width: 920,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: 8,
              padding: '16px 28px',
              borderRadius: 22,
              backgroundColor: 'rgba(15, 23, 42, 0.96)',
              border: '2px solid rgba(245, 158, 11, 0.65)',
              boxShadow:
                '0 12px 32px rgba(0, 0, 0, 0.85), 0 0 20px rgba(245, 158, 11, 0.25)',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 42,
                fontWeight: 900,
                color: '#FFFFFF',
                textTransform: 'uppercase',
                letterSpacing: 1,
              }}
            >
              ✂️ PARAVA O CORTE NO MEIO
            </span>
            <span
              style={{
                fontFamily,
                fontSize: 34,
                fontWeight: 700,
                color: '#FDE68A',
                letterSpacing: 0.5,
              }}
            >
              Para responder mensagens no WhatsApp
            </span>
          </div>
        </div>
      )}

      {/* Fase 2: Conflito duplo (Cliente na cadeira vs Outro esperando) - entra no frame 127 com swap direto */}
      {frame >= 127 && (
        <div
          style={{
            position: 'absolute',
            top: 238,
            left: 60,
            right: 60,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            alignItems: 'center',
            zIndex: 10,
          }}
        >
          {/* Card A: Cliente na cadeira esperando */}
          <div
            style={{
              width: 920,
              opacity: cardASpring,
              transform: `scale(${interpolate(cardASpring, [0, 1], [0.9, 1])}) translateY(${(1 - cardASpring) * 15}px)`,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 18,
                padding: '14px 28px',
                borderRadius: 20,
                backgroundColor: 'rgba(15, 23, 42, 0.96)',
                border: '2px solid rgba(245, 158, 11, 0.5)',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.75)',
              }}
            >
              <span style={{fontSize: 36}}>⏳</span>
              <span
                style={{
                  fontFamily,
                  fontSize: 34,
                  fontWeight: 800,
                  color: '#FDE68A',
                }}
              >
                Cliente na cadeira esperando corte continuar
              </span>
            </div>
          </div>

          {/* Card B: Outro cliente esperando resposta */}
          {frame >= 178 && (
            <div
              style={{
                width: 920,
                opacity: cardBSpring,
                transform: `scale(${interpolate(cardBSpring, [0, 1], [0.9, 1])}) translateY(${(1 - cardBSpring) * 15}px)`,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                  padding: '14px 28px',
                  borderRadius: 20,
                  backgroundColor: 'rgba(15, 23, 42, 0.96)',
                  border: '2px solid rgba(239, 68, 68, 0.6)',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.75)',
                }}
              >
                <span style={{fontSize: 36}}>📱</span>
                <span
                  style={{
                    fontFamily,
                    fontSize: 34,
                    fontWeight: 800,
                    color: '#F87171',
                  }}
                >
                  Outro cliente no WhatsApp sem resposta
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
