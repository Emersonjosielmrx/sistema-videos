import React from 'react';
import {
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Img,
} from 'remotion';
import {CORES} from './types';

interface Props {
  fontFamily: string;
}

export const Cena0: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Push-in contínuo + pan lateral suave no fundo (Ken Burns real desde o frame 0)
  const bgScale = interpolate(frame, [0, 137], [1.06, 1.24], {
    extrapolateRight: 'clamp',
  });
  const bgTranslateY = interpolate(frame, [0, 137], [10, -55], {
    extrapolateRight: 'clamp',
  });
  const bgTranslateX = interpolate(frame, [0, 137], [-18, 22], {
    extrapolateRight: 'clamp',
  });
  const cameraZoom = interpolate(frame, [0, 137], [1.0, 1.06], {
    extrapolateRight: 'clamp',
  });

  // Pergunta completa já visível no gancho inicial (0.0s - 0.5s), sem artefatos em escala zero
  const block1Spring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 200},
  });

  const presoSpring = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: {damping: 12, stiffness: 200},
  });

  const block3Spring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: {damping: 13, stiffness: 190},
  });

  // "O DIA TODO?" entra já no gancho (frame 12 = 0.4s) para leitura imediata da dor
  const block4Spring = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: {damping: 12, stiffness: 180},
  });
  const block4Opacity = interpolate(frame, [12, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const block4Scale = interpolate(block4Spring, [0, 1], [0.88, 1]);

  // Card de alerta entra limpo aos ~1.8s (frame 54), partindo de opacity 0 e scale 0.90 (sem glitch)
  const cardSpring = spring({
    frame: Math.max(0, frame - 54),
    fps,
    config: {damping: 13, stiffness: 160},
  });
  const cardOpacity = interpolate(frame, [54, 62], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cardScale = interpolate(cardSpring, [0, 1], [0.9, 1]);

  // Microanimações contínuas: pulso sutil e flutuação leve
  const pulse = 1 + Math.sin(frame / 8) * 0.03;
  const floatY = Math.sin(frame / 14) * 4;
  const alertPulse = 1 + Math.abs(Math.sin(frame / 6)) * 0.12;

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        backgroundColor: CORES.fundoEscuro,
      }}
    >
      {/* Imagem de Fundo com Ken Burns (Push-in + Pan Contínuo) */}
      <div
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          transform: `scale(${bgScale}) translate(${bgTranslateX}px, ${bgTranslateY}px)`,
          transformOrigin: 'center 40%',
        }}
      >
        <Img
          src={staticFile('img_0.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      {/* Véu Escuro com Vinheta Radial Profunda */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 35%, rgba(15, 23, 42, 0.70) 0%, rgba(11, 13, 19, 0.92) 75%, #0B0D13 100%)',
        }}
      />

      {/* Iluminação Volumétrica Dinâmica e Sweep de Luz para tirar aspecto de estático */}
      <div
        style={{
          position: 'absolute',
          top: -200,
          left: interpolate(frame, [0, 137], [-350, 450], {
            extrapolateRight: 'clamp',
          }),
          width: 650,
          height: 2400,
          transform: 'rotate(-25deg)',
          background:
            'linear-gradient(90deg, transparent, rgba(255, 169, 77, 0.14), rgba(255, 255, 255, 0.07), transparent)',
          pointerEvents: 'none',
          opacity: 0.6 + Math.sin(frame / 10) * 0.25,
        }}
      />

      {/* Área Central: Pergunta Cinética em Destaque Limpo (tarja duplicada do topo removida para despoluir) */}
      <div
        style={{
          position: 'absolute',
          top: 360,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 22,
          transform: `scale(${cameraZoom}) translateY(${floatY}px)`,
          transformOrigin: 'center center',
          zIndex: 30,
        }}
      >
        {/* Bloco 1: "PRECISO TER ALGUÉM" */}
        <div
          style={{
            transform: `scale(${block1Spring})`,
            padding: '10px 32px',
            borderRadius: 20,
            background: 'rgba(11, 13, 19, 0.92)',
            border: '1.5px solid rgba(255, 255, 255, 0.16)',
            boxShadow: '0 12px 32px rgba(0, 0, 0, 0.7)',
          }}
        >
          <span
            style={{
              fontFamily,
              fontSize: 52,
              fontWeight: 900,
              color: CORES.branco,
              letterSpacing: '-0.01em',
              textTransform: 'uppercase',
            }}
          >
            PRECISO TER ALGUÉM
          </span>
        </div>

        {/* Linha de Impacto: "PRESO AO COMPUTADOR" */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          {/* Palavra-Chave "PRESO" em Marca-Texto Laranja Vibrante */}
          <div
            style={{
              transform: `scale(${presoSpring * pulse})`,
              padding: '12px 36px',
              borderRadius: 22,
              background: CORES.marca,
              boxShadow: `0 14px 42px rgba(255, 169, 77, 0.5)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 70,
                fontWeight: 900,
                color: CORES.textoSobreMarca,
                letterSpacing: '0.02em',
                textTransform: 'uppercase',
              }}
            >
              PRESO
            </span>
          </div>

          {/* "AO COMPUTADOR" */}
          <div
            style={{
              transform: `scale(${block3Spring})`,
              padding: '12px 30px',
              borderRadius: 20,
              background: 'rgba(11, 13, 19, 0.94)',
              border: '1.5px solid rgba(255, 255, 255, 0.18)',
              boxShadow: '0 12px 32px rgba(0, 0, 0, 0.7)',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 56,
                fontWeight: 900,
                color: CORES.branco,
                letterSpacing: '-0.01em',
                textTransform: 'uppercase',
              }}
            >
              AO COMPUTADOR
            </span>
          </div>
        </div>

        {/* Bloco 3: "O DIA TODO?" já no gancho (frame 12 = 0.4s) com destaque tipográfico forte */}
        {frame >= 12 && (
          <div
            style={{
              transform: `scale(${block4Scale})`,
              opacity: block4Opacity,
              padding: '10px 36px',
              borderRadius: 20,
              background: 'rgba(11, 13, 19, 0.94)',
              border: `2.5px solid ${CORES.marca}`,
              boxShadow: '0 12px 35px rgba(255, 169, 77, 0.4)',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 54,
                fontWeight: 900,
                color: CORES.marca,
                letterSpacing: '0.02em',
                textTransform: 'uppercase',
              }}
            >
              O DIA TODO?
            </span>
          </div>
        )}

        {/* Card Gráfico de Dor aos ~1.8s (frame 54) sem artefato de escala zero */}
        {frame >= 54 && (
          <div
            style={{
              marginTop: 20,
              width: 880,
              transform: `scale(${cardScale})`,
              opacity: cardOpacity,
              padding: '22px 30px',
              borderRadius: 22,
              background: '#0B0D13',
              border: '2px solid rgba(255, 255, 255, 0.22)',
              display: 'flex',
              alignItems: 'center',
              gap: 20,
              boxShadow: '0 18px 45px rgba(0, 0, 0, 0.85)',
            }}
          >
            <div
              style={{
                width: 66,
                height: 66,
                borderRadius: 18,
                backgroundColor: 'rgba(239, 68, 68, 0.22)',
                border: '1.5px solid rgba(239, 68, 68, 0.7)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                transform: `scale(${alertPulse})`,
              }}
            >
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 9v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  stroke="#F87171"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
              <span
                style={{
                  fontFamily,
                  fontSize: 36,
                  fontWeight: 800,
                  color: CORES.branco,
                }}
              >
                Atendimento manual sobrecarregado
              </span>
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 600,
                  color: '#CBD5E1',
                }}
              >
                Horários presos e risco de desencontro
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
