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

export const Cena3: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Duração: ~245 frames (8.18s)
  // Push-in suave no vídeo do apresentador (1.06 -> 1.12)
  const videoScale = interpolate(frame, [0, 245], [1.06, 1.12], {
    extrapolateRight: 'clamp',
  });

  const floatY = Math.sin(frame / 10) * 2.5;
  const pulseScale = 1 + Math.sin(frame / 6) * 0.025;

  // Estágios sincronizados estritamente com a fala:
  // 20.65s ("Hoje o site deixou de ser custo") -> f23
  // 23.61s ("funciona como página de vendas") -> f112
  // 25.73s ("transformando visitas em clientes") -> f176
  const stage = frame < 112 ? 1 : frame < 176 ? 2 : 3;

  const headerSpring = spring({
    frame: frame - 2,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  const stageSpring = spring({
    frame: stage === 1 ? frame - 6 : stage === 2 ? frame - 112 : frame - 176,
    fps,
    config: {damping: 13, stiffness: 140},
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
      {/* 1. Vídeo do Dono Reenquadrado para Baixo (+120px) — Garante mais de 180px de headroom livre acima da cabeça */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          transform: `translateY(120px) scale(${videoScale})`,
          transformOrigin: '50% 45%',
          filter: 'contrast(1.04) brightness(0.95) saturate(1.04)',
        }}
      >
        <OffthreadVideo
          src={staticFile('dono_3.mp4')}
          muted
          style={{width: '100%', height: '100%', objectFit: 'cover'}}
        />
      </div>

      {/* Gradiente escuro no topo (y=0 a 440) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 440,
          background:
            'linear-gradient(180deg, rgba(15,15,20,0.92) 0%, rgba(15,15,20,0.55) 70%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* 2. Cabeçalho Padronizado Compacto (y=154) */}
      <div
        style={{
          position: 'absolute',
          top: 154,
          left: 60,
          right: 60,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          opacity: Math.min(1, Math.max(0, headerSpring)),
          transform: `scale(${headerSpring})`,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: 'rgba(15, 15, 20, 0.94)',
            border: '1.5px solid rgba(16, 185, 129, 0.7)',
            padding: '6px 20px',
            borderRadius: 20,
            boxShadow: '0 4px 20px rgba(16, 185, 129, 0.3)',
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              background: '#10B981',
              boxShadow: '0 0 10px #10B981',
              transform: `scale(${pulseScale})`,
            }}
          />
          <span
            style={{
              fontSize: 32,
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: 1.5,
              textTransform: 'uppercase',
            }}
          >
            03 • O RESULTADO
          </span>
        </div>

        <div
          style={{
            background: 'rgba(236, 72, 153, 0.28)',
            border: '1.5px solid #EC4899',
            padding: '6px 18px',
            borderRadius: 18,
            boxShadow: '0 4px 15px rgba(236, 72, 153, 0.3)',
          }}
        >
          <span style={{fontSize: 32, fontWeight: 800, color: '#FFFFFF'}}>
            {stage}/3
          </span>
        </div>
      </div>

      {/* 3. Card Padronizado Centralizado com Posição Fixa e Estilo Uniforme (y=206 a 335) */}
      <div
        style={{
          position: 'absolute',
          top: 206,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `translateY(${floatY}px)`,
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 960,
            background: 'rgba(15, 15, 20, 0.95)',
            border:
              stage === 1
                ? '2px solid rgba(16, 185, 129, 0.7)'
                : '2px solid rgba(236, 72, 153, 0.7)',
            borderRadius: 22,
            padding: '16px 28px',
            boxShadow: '0 16px 45px rgba(0, 0, 0, 0.85)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 6,
            opacity: Math.min(1, Math.max(0, stageSpring)),
            transform: `scale(${0.96 + stageSpring * 0.04})`,
          }}
        >
          {stage === 1 && (
            <>
              <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                <span style={{fontSize: 36}}>✅</span>
                <span
                  style={{
                    fontSize: 42,
                    fontWeight: 900,
                    color: '#34D399',
                    textTransform: 'uppercase',
                    letterSpacing: '-0.5px',
                  }}
                >
                  DEIXOU DE SER CUSTO
                </span>
              </div>
              <span style={{fontSize: 32, fontWeight: 700, color: '#F4F4F5'}}>
                Fim do site parado sem retorno
              </span>
            </>
          )}

          {stage === 2 && (
            <>
              <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                <span style={{fontSize: 36}}>🚀</span>
                <span
                  style={{
                    fontSize: 42,
                    fontWeight: 900,
                    color: '#FFFFFF',
                    textTransform: 'uppercase',
                    letterSpacing: '-0.5px',
                  }}
                >
                  PÁGINA DE VENDAS
                </span>
              </div>
              <span style={{fontSize: 32, fontWeight: 700, color: '#F472B6'}}>
                Apresentando seu produto de verdade
              </span>
            </>
          )}

          {stage === 3 && (
            <>
              <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                <span style={{fontSize: 36}}>⚡</span>
                <span
                  style={{
                    fontSize: 44,
                    fontWeight: 900,
                    color: '#FFFFFF',
                    textTransform: 'uppercase',
                    letterSpacing: '-0.5px',
                    textShadow: '0 0 15px rgba(236, 72, 153, 0.6)',
                  }}
                >
                  VISITAS ➔ CLIENTES
                </span>
              </div>
              <span style={{fontSize: 32, fontWeight: 700, color: '#FCE7F3'}}>
                Landing page pronta que vende
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
