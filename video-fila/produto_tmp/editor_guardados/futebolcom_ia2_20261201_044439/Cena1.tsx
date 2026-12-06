import React from 'react';
import {
  interpolate,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {CORES} from './types';

interface Cena1Props {
  fontFamily: string;
}

export const Cena1: React.FC<Cena1Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Movimento contínuo de câmera: zoom suave de 1.00 a 1.06
  const videoScale = interpolate(frame, [0, 224], [1.0, 1.06], {
    extrapolateRight: 'clamp',
  });

  // Badge "O PROBLEMA" entra logo no início aos 0.2s (frame 6)
  const badgeSpring = spring({
    frame: frame - 6,
    fps,
    config: {damping: 12, stiffness: 120},
  });

  // Estágio 1: "PARAVA TUDO NA CHAPA" (surge aos ~26 frames, 0.87s local)
  const text1Spring = spring({
    frame: frame - 26,
    fps,
    config: {damping: 13, stiffness: 120},
  });

  // Estágio 2: "RESPONDENDO NO WHATSAPP" (surge aos ~102 frames, 3.4s local)
  const text2Spring = spring({
    frame: frame - 102,
    fps,
    config: {damping: 13, stiffness: 120},
  });

  // Estágio 3: "MAIONESE OU CEBOLA?" (surge aos ~164 frames, 5.46s local)
  const text3Spring = spring({
    frame: frame - 164,
    fps,
    config: {damping: 13, stiffness: 120},
  });

  // Pulso do badge de alerta
  const alertPulse = 1 + Math.sin(frame / 8) * 0.04;

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        backgroundColor: '#000000',
      }}
    >
      {/* Vídeo do Dono em tela cheia com leve zoom contínuo */}
      <div
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          transform: `scale(${videoScale})`,
          transformOrigin: 'center 40%',
        }}
      >
        <OffthreadVideo
          src={staticFile('dono_1.mp4')}
          muted
          style={{
            width: 1080,
            height: 1920,
            objectFit: 'cover',
          }}
        />
        {/* Vinheta superior suave para proteger o texto no topo sem tocar o rosto */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 480,
            background:
              'linear-gradient(180deg, rgba(15, 3, 6, 0.88) 0%, rgba(15, 3, 6, 0.55) 70%, rgba(15, 3, 6, 0) 100%)',
          }}
        />
      </div>

      {/* Faixa Superior Safe Zone (y: 160 a 420) — ROSTO TOTALMENTE LIVRE ABAIXO */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 170,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          zIndex: 10,
        }}
      >
        {/* Badge: O PROBLEMA */}
        <div
          style={{
            transform: `scale(${badgeSpring * alertPulse})`,
            opacity: badgeSpring,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 24px',
            borderRadius: 30,
            backgroundColor: '#120306',
            border: `2px solid ${CORES.marca}`,
            boxShadow: '0 6px 20px rgba(0,0,0,0.8)',
            marginBottom: 18,
          }}
        >
          <span style={{fontSize: 32}}>🛑</span>
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}
          >
            O Problema
          </span>
        </div>

        {/* Título Dinâmico Sincronizado */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: 130,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {/* Fase 1: CHAPA PARADA PARA EXPLICAR (frames 26 a 102) */}
          {frame < 102 && (
            <div
              style={{
                position: 'absolute',
                transform: `scale(${text1Spring}) translateY(${(1 - text1Spring) * 20}px)`,
                opacity: text1Spring,
                backgroundColor: '#0F0306',
                border: '2px solid rgba(250, 204, 21, 0.5)',
                borderRadius: 20,
                padding: '16px 28px',
                textAlign: 'center',
                boxShadow: '0 10px 30px rgba(0,0,0,0.85)',
              }}
            >
              <h2
                style={{
                  fontFamily,
                  fontSize: 44,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  margin: 0,
                  textTransform: 'uppercase',
                  lineHeight: 1.15,
                }}
              >
                Chapa parada para{' '}
                <span style={{color: CORES.apoio}}>explicar</span>
              </h2>
            </div>
          )}

          {/* Fase 2: ATENDIMENTO NO WHATSAPP (frames 102 a 164) */}
          {frame >= 102 && frame < 164 && (
            <div
              style={{
                position: 'absolute',
                transform: `scale(${text2Spring}) translateY(${(1 - text2Spring) * 20}px)`,
                opacity: text2Spring,
                backgroundColor: '#07150B',
                border: `2px solid ${CORES.verde_whats}`,
                borderRadius: 20,
                padding: '16px 28px',
                textAlign: 'center',
                boxShadow: '0 10px 30px rgba(0,0,0,0.85)',
              }}
            >
              <h2
                style={{
                  fontFamily,
                  fontSize: 44,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  margin: 0,
                  textTransform: 'uppercase',
                  lineHeight: 1.15,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <span style={{color: CORES.verde_whats}}>WhatsApp:</span>{' '}
                Atendimento manual
              </h2>
            </div>
          )}

          {/* Fase 3: DÚVIDAS SOBRE INGREDIENTES (frames 164+) */}
          {frame >= 164 && (
            <div
              style={{
                position: 'absolute',
                transform: `scale(${text3Spring}) translateY(${(1 - text3Spring) * 20}px)`,
                opacity: text3Spring,
                backgroundColor: '#140307',
                border: `2px solid ${CORES.marca}`,
                borderRadius: 20,
                padding: '16px 28px',
                textAlign: 'center',
                boxShadow: '0 10px 30px rgba(0,0,0,0.85)',
              }}
            >
              <h2
                style={{
                  fontFamily,
                  fontSize: 44,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  margin: 0,
                  textTransform: 'uppercase',
                  lineHeight: 1.15,
                }}
              >
                Dúvidas de{' '}
                <span style={{color: CORES.apoio}}>maionese</span> e{' '}
                <span style={{color: CORES.marca}}>cebola</span>
              </h2>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
