import React from 'react';
import {
  interpolate,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

interface Cena1Props {
  fontFamily: string;
}

export const Cena1: React.FC<Cena1Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Movimento de câmera dinâmico com push-in contínuo + jump cut (punch-in 1.14x) na fala "digitando os mesmos horários vagos"
  const baseScale = interpolate(frame, [0, 224], [1.02, 1.08], {
    extrapolateRight: 'clamp',
  });
  const punch1 = interpolate(frame, [76, 82], [1.0, 1.14], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const punch2 = interpolate(frame, [152, 158], [1.0, 1.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const videoScale = baseScale * punch1 * punch2;

  // Fade out de saída para sobreposição com a Cena 2
  const fadeOut = interpolate(frame, [213, 224], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Badge do rótulo da cena
  const tagSpring = spring({
    frame: frame - 2,
    fps,
    config: {damping: 14, mass: 0.8},
  });

  // Linhas dinâmicas sincronizadas com o áudio do dono:
  // 5.42s (frame 27 da cena): "Antes eu passava horas digitando"
  const fase1Spring = spring({
    frame: frame - 27,
    fps,
    config: {damping: 12, mass: 0.8},
  });

  // 8.26s (frame 112 da cena): "os mesmos horários vagos"
  const fase2Spring = spring({
    frame: frame - 112,
    fps,
    config: {damping: 11, mass: 0.8},
  });

  // 9.68s (frame 155 da cena): "para cada cliente"
  const fase3Spring = spring({
    frame: frame - 155,
    fps,
    config: {damping: 12, mass: 0.8},
  });

  // Rotação sutil do relógio para simbolizar o tempo perdido
  const clockRotation = frame * 2.5;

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
      {/* Vídeo do Dono em Tela Cheia com Zoom Contínuo */}
      <OffthreadVideo
        src={staticFile('dono_1.mp4')}
        muted
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          objectFit: 'cover',
          transform: `scale(${videoScale})`,
        }}
      />

      {/* Gradiente escuro no topo para dar alto contraste aos elementos (sem tocar no rosto do apresentador) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 480,
          background:
            'linear-gradient(180deg, rgba(15, 23, 42, 0.88) 0%, rgba(15, 23, 42, 0.65) 60%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Tag de Topo (y=165) — Respiro total acima da cabeça do dono (cabelo em y=510) */}
      <div
        style={{
          position: 'absolute',
          top: 165,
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
            fontSize: 34,
            fontWeight: 800,
            color: '#FFA94D',
            background: 'rgba(15, 23, 42, 0.94)',
            padding: '12px 28px',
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
          O PROBLEMA
        </div>
      </div>

      {/* Caixa de Rótulo Conceitual Dinâmico no Topo (alterna sincronizado com a fala do dono) */}
      <div
        style={{
          position: 'absolute',
          top: 245,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 30,
        }}
      >
        {frame < 112 && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              background: 'rgba(15, 23, 42, 0.94)',
              padding: '14px 34px',
              borderRadius: 22,
              border: '1.5px solid rgba(255, 169, 77, 0.45)',
              boxShadow: '0 12px 35px rgba(0, 0, 0, 0.85)',
              transform: `scale(${Math.max(0.94, fase1Spring || tagSpring)})`,
              opacity: Math.min(1, Math.max(0.9, tagSpring)),
            }}
          >
            {/* Ícone de Relógio com ponteiros rodando */}
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                border: '3px solid #FFA94D',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  width: 3,
                  height: 16,
                  background: '#FFA94D',
                  top: 8,
                  transformOrigin: 'bottom center',
                  transform: `rotate(${clockRotation}deg)`,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  width: 3,
                  height: 10,
                  background: '#FFFFFF',
                  top: 14,
                  transformOrigin: 'bottom center',
                  transform: `rotate(${clockRotation * 0.2}deg)`,
                }}
              />
            </div>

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
              ROTINA MANUAL
            </div>
          </div>
        )}

        {frame >= 112 && frame < 155 && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              background: 'rgba(15, 23, 42, 0.94)',
              padding: '14px 34px',
              borderRadius: 22,
              border: '1.5px solid rgba(255, 169, 77, 0.55)',
              boxShadow: '0 12px 35px rgba(0, 0, 0, 0.85)',
              transform: `scale(${fase2Spring})`,
              opacity: Math.min(1, Math.max(0, fase2Spring)),
            }}
          >
            <span style={{fontSize: 38}}>🔁</span>
            <div
              style={{
                fontFamily,
                fontSize: 46,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '0.02em',
                textTransform: 'uppercase',
              }}
            >
              HORÁRIOS REPETIDOS
            </div>
          </div>
        )}

        {frame >= 155 && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              background: 'rgba(15, 23, 42, 0.94)',
              padding: '14px 34px',
              borderRadius: 22,
              border: '1.5px solid rgba(255, 169, 77, 0.55)',
              boxShadow: '0 12px 35px rgba(0, 0, 0, 0.85)',
              transform: `scale(${fase3Spring})`,
              opacity: Math.min(1, Math.max(0, fase3Spring)),
            }}
          >
            <span style={{fontSize: 38}}>⏳</span>
            <div
              style={{
                fontFamily,
                fontSize: 48,
                fontWeight: 900,
                color: '#FFA94D',
                letterSpacing: '0.02em',
                textTransform: 'uppercase',
              }}
            >
              HORAS PERDIDAS
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
