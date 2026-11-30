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

  // Duração: ~236 frames (7.86s)
  // Câmera sutil com push-in no vídeo do apresentador (1.00 -> 1.05)
  const videoScale = interpolate(frame, [0, 236], [1.0, 1.05], {
    extrapolateRight: 'clamp',
  });

  // Microinteração: flutuação contínua e pulso suave
  const floatY = Math.sin(frame / 12) * 4;
  const pulseScale = 1 + Math.sin(frame / 8) * 0.02;

  // Entrada do Badge "O PROBLEMA"
  const badgeSpring = spring({
    frame: frame - 6,
    fps,
    config: {damping: 12, stiffness: 120},
  });

  // Transição do Card Superior:
  // Estágio 1: 0 - 75 frames ("mantinha um site comum parado")
  // Estágio 2: 75 - 145 frames ("que só dava despesa")
  // Estágio 3: 145+ frames ("e não trazia clientes")
  const stage = frame < 75 ? 1 : frame < 145 ? 2 : 3;

  const cardSpring = spring({
    frame: frame - 12,
    fps,
    config: {damping: 14, stiffness: 110},
  });

  const stageTransition = spring({
    frame: stage === 2 ? frame - 75 : stage === 3 ? frame - 145 : 0,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        fontFamily,
      }}
    >
      {/* Vídeo do Dono com leve rebaixamento para dar respiro ao card superior e suavização de contraluz */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          transform: `translateY(26px) scale(${videoScale + 0.03})`,
          transformOrigin: '50% 45%',
          filter: 'contrast(1.04) brightness(0.95) saturate(1.04)',
        }}
      >
        <OffthreadVideo
          src={staticFile('dono_1.mp4')}
          muted
          style={{width: '100%', height: '100%', objectFit: 'cover'}}
        />
      </div>

      {/* Gradiente sutil no topo para garantir contraste máximo do texto (y=0 a 480) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 480,
          background:
            'linear-gradient(180deg, rgba(15,15,20,0.85) 0%, rgba(15,15,20,0.45) 70%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Top Badge: "01 • O PROBLEMA" (y=165) */}
      <div
        style={{
          position: 'absolute',
          top: 165,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          opacity: Math.min(1, Math.max(0, badgeSpring)),
          transform: `scale(${badgeSpring})`,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            background: 'rgba(15, 15, 20, 0.94)',
            border: '1.5px solid rgba(239, 68, 68, 0.6)',
            padding: '10px 24px',
            borderRadius: 24,
            boxShadow: '0 6px 25px rgba(239, 68, 68, 0.3)',
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              background: '#EF4444',
              boxShadow: '0 0 10px #EF4444',
              transform: `scale(${pulseScale})`,
            }}
          />
          <span
            style={{
              fontSize: 32,
              fontWeight: 800,
              color: '#FCA5A5',
              letterSpacing: 2,
              textTransform: 'uppercase',
            }}
          >
            01 • O PROBLEMA
          </span>
        </div>
      </div>

      {/* Card Dinâmico Superior (y=225 a y=440) - Totalmente fora do rosto */}
      <div
        style={{
          position: 'absolute',
          top: 230,
          left: 70,
          right: 70,
          display: 'flex',
          justifyContent: 'center',
          opacity: Math.min(1, Math.max(0, cardSpring)),
          transform: `translateY(${floatY}px) scale(${cardSpring})`,
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 940,
            background: 'rgba(15, 15, 20, 0.94)',
            border: '2px solid rgba(239, 68, 68, 0.45)',
            borderRadius: 28,
            padding: '20px 32px',
            boxShadow: '0 16px 45px rgba(0, 0, 0, 0.85)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
          }}
        >
          {stage === 1 && (
            <>
              <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                <span style={{fontSize: 40}}>⚠️</span>
                <span
                  style={{
                    fontSize: 48,
                    fontWeight: 900,
                    color: '#FFFFFF',
                    textTransform: 'uppercase',
                    letterSpacing: '-0.5px',
                  }}
                >
                  SITE COMUM PARADO
                </span>
              </div>
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.12)',
                  border: '1.5px solid rgba(255, 255, 255, 0.28)',
                  padding: '8px 24px',
                  borderRadius: 16,
                }}
              >
                <span
                  style={{
                    fontSize: 34,
                    fontWeight: 700,
                    color: '#FFFFFF',
                  }}
                >
                  Sem estratégia de conversão
                </span>
              </div>
            </>
          )}

          {stage === 2 && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 10,
                transform: `scale(${Math.min(1, stageTransition)})`,
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                <span style={{fontSize: 40}}>💸</span>
                <span
                  style={{
                    fontSize: 48,
                    fontWeight: 900,
                    color: '#FFFFFF',
                    textTransform: 'uppercase',
                    letterSpacing: '-0.5px',
                  }}
                >
                  SÓ GERAVA DESPESA
                </span>
              </div>
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.12)',
                  border: '1.5px solid rgba(255, 255, 255, 0.28)',
                  padding: '8px 24px',
                  borderRadius: 16,
                }}
              >
                <span
                  style={{
                    fontSize: 34,
                    fontWeight: 700,
                    color: '#FFFFFF',
                  }}
                >
                  Custo mensal sem faturamento
                </span>
              </div>
            </div>
          )}

          {stage === 3 && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 10,
                transform: `scale(${Math.min(1, stageTransition)})`,
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                <span style={{fontSize: 40}}>❌</span>
                <span
                  style={{
                    fontSize: 48,
                    fontWeight: 900,
                    color: '#FFFFFF',
                    textTransform: 'uppercase',
                    letterSpacing: '-0.5px',
                  }}
                >
                  ZERO CLIENTES NOVOS
                </span>
              </div>
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.12)',
                  border: '1.5px solid rgba(255, 255, 255, 0.28)',
                  padding: '8px 24px',
                  borderRadius: 16,
                }}
              >
                <span
                  style={{
                    fontSize: 34,
                    fontWeight: 700,
                    color: '#FFFFFF',
                  }}
                >
                  Nenhum retorno para a empresa
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
