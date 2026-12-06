import React from 'react';
import {
  interpolate,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

interface Cena3Props {
  fontFamily: string;
}

export const Cena3: React.FC<Cena3Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Movimento de câmera contínuo com punch zoom (1.15x) na virada da fala (frame 109)
  const baseScale = interpolate(frame, [0, 246], [1.0, 1.06], {
    extrapolateRight: 'clamp',
  });
  const punchZoom = interpolate(frame, [106, 113], [1.0, 1.13], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const videoScale = baseScale * punchZoom;

  // Fade out de saída para sobreposição com o Cartão Final
  const fadeOut = interpolate(frame, [235, 246], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Badge do rótulo da cena
  const tagSpring = spring({
    frame: frame - 2,
    fps,
    config: {damping: 14, mass: 0.8},
  });

  // Linhas sincronizadas com o áudio do dono na Cena 3:
  // 20.65s (frame 22 da cena): "Hoje eu não perco mais tempo digitando"
  const fase1Spring = spring({
    frame: frame - 22,
    fps,
    config: {damping: 12, mass: 0.8},
  });

  // 23.53s (frame 109 da cena): "Os agendamentos acontecem sozinhos"
  const fase2Spring = spring({
    frame: frame - 109,
    fps,
    config: {damping: 11, mass: 0.8},
  });

  // 26.27s (frame 191 da cena): "e eu foco no meu trabalho"
  const fase3Spring = spring({
    frame: frame - 191,
    fps,
    config: {damping: 12, mass: 0.8},
  });

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        opacity: fadeOut,
      }}
    >
      {/* Vídeo do Dono com Zoom Contínuo e respiro superior extra */}
      <OffthreadVideo
        src={staticFile('dono_3.mp4')}
        muted
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          objectFit: 'cover',
          objectPosition: 'center 20%',
          transform: `translateY(28px) scale(${videoScale})`,
        }}
      />

      {/* Gradiente escuro no topo para dar contraste (termina antes do cabelo) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 310,
          background:
            'linear-gradient(180deg, rgba(15, 23, 42, 0.88) 0%, rgba(15, 23, 42, 0.6) 70%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Tag de Topo (y=152) — Paleta laranja da marca e respiro amplo acima da cabeça */}
      <div
        style={{
          position: 'absolute',
          top: 152,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${tagSpring})`,
          opacity: Math.min(1, Math.max(0, tagSpring)),
          zIndex: 30,
        }}
      >
        <div
          style={{
            fontFamily,
            fontSize: 32,
            fontWeight: 800,
            color: '#FFA94D',
            background: 'rgba(15, 23, 42, 0.94)',
            padding: '8px 24px',
            borderRadius: 30,
            border: '1.5px solid rgba(255, 169, 77, 0.5)',
            boxShadow: '0 8px 25px rgba(0, 0, 0, 0.75)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
          }}
        >
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              background: '#FFA94D',
              boxShadow: '0 0 10px #FFA94D',
            }}
          />
          O RESULTADO
        </div>
      </div>

      {/* Caixa de Texto Cinético Superior (y=210) — ROSTO E CABELO 100% LIVRES */}
      <div
        style={{
          position: 'absolute',
          top: 210,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 30,
        }}
      >
        {/* Bloco 1: ZERO TEMPO DIGITANDO (frame 22 a 108) */}
        {frame < 109 && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              background: 'rgba(15, 23, 42, 0.94)',
              padding: '10px 28px',
              borderRadius: 20,
              border: '1.5px solid rgba(255, 169, 77, 0.45)',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.85)',
              transform: `scale(${fase1Spring})`,
              opacity: Math.min(1, Math.max(0, fase1Spring)),
            }}
          >
            <span style={{color: '#FFA94D', fontSize: 36, fontWeight: 900}}>
              ✓
            </span>
            <div
              style={{
                fontFamily,
                fontSize: 48,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '0.02em',
                textTransform: 'uppercase',
              }}
            >
              ZERO TEMPO DIGITANDO
            </div>
          </div>
        )}

        {/* Bloco 2: AGENDAMENTOS AUTOMÁTICOS (frame 109 a 190 — com respiro lateral amplo) */}
        {frame >= 109 && frame < 191 && (
          <div
            style={{
              background: 'rgba(15, 23, 42, 0.94)',
              padding: '12px 32px',
              borderRadius: 20,
              border: '1.5px solid rgba(255, 169, 77, 0.45)',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.85)',
              transform: `scale(${fase2Spring})`,
              opacity: Math.min(1, Math.max(0, fase2Spring)),
              display: 'flex',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <span style={{color: '#FFA94D', fontSize: 34, fontWeight: 900}}>
              ⚡
            </span>
            <div
              style={{
                fontFamily,
                fontSize: 38,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '0.01em',
                textTransform: 'uppercase',
                textAlign: 'center',
              }}
            >
              AGENDAMENTOS AUTOMÁTICOS
            </div>
          </div>
        )}

        {/* Bloco 3: FOCO TOTAL NO TRABALHO (frame >= 191) */}
        {frame >= 191 && (
          <div
            style={{
              background: 'rgba(15, 23, 42, 0.94)',
              padding: '12px 32px',
              borderRadius: 20,
              border: '1.5px solid rgba(255, 169, 77, 0.45)',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.85)',
              transform: `scale(${fase3Spring})`,
              opacity: Math.min(1, Math.max(0, fase3Spring)),
              display: 'flex',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <span style={{fontSize: 36}}>🚀</span>
            <div
              style={{
                fontFamily,
                fontSize: 48,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '0.02em',
                textTransform: 'uppercase',
              }}
            >
              FOCO TOTAL NO NEGÓCIO
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
