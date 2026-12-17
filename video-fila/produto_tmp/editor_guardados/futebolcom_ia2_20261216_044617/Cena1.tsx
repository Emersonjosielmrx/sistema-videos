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

  const totalFrames = 188;

  // Zoom push-in contínuo na câmera (1.00 -> 1.05)
  const cameraScale = interpolate(frame, [0, totalFrames], [1.0, 1.05], {
    extrapolateRight: 'clamp',
  });

  // Entrada do badge aos ~4.8s (frame 0 da cena)
  const badgeSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  // 5.19s (frame 12 da cena): "Eu gastava muito tempo"
  const cardSpring = spring({
    frame: frame - 12,
    fps,
    config: {damping: 12, stiffness: 120},
  });

  // 7.77s (frame 89 da cena): "mensagens soltas de clientes"
  const isPhase2 = frame >= 89;
  const innerPop = isPhase2
    ? spring({
        frame: frame - 89,
        fps,
        from: 0.92,
        to: 1.0,
        config: {damping: 12, stiffness: 220},
      })
    : 1;

  // Microinterações contínuas
  const pulseAlert = 1.0 + Math.sin(frame / 10) * 0.03;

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
      {/* Vídeo do Dono com zoom suave e contínuo */}
      <div
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          transform: `scale(${cameraScale})`,
          transformOrigin: '50% 40%',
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

        {/* Gradiente superior sutil para dar contraste perfeito aos cards no alto */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 380,
            background:
              'linear-gradient(180deg, rgba(15, 2, 5, 0.85) 0%, rgba(15, 2, 5, 0.5) 60%, transparent 100%)',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* ÁREA SUPERIOR LIVRE (y: 160 a 335) - Apresentador começa abaixo de y=380 */}
      <div
        style={{
          position: 'absolute',
          top: 165,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          zIndex: 20,
        }}
      >
        {/* Badge de Rótulo: O PROBLEMA */}
        <div
          style={{
            transform: `scale(${Math.max(0, badgeSpring)})`,
            opacity: badgeSpring,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              backgroundColor: '#E11D48',
              padding: '6px 20px',
              borderRadius: 20,
              boxShadow: '0 4px 15px rgba(225, 29, 72, 0.4)',
              transform: `scale(${pulseAlert})`,
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: 1,
                textTransform: 'uppercase',
              }}
            >
              ⚠️ O PROBLEMA
            </span>
          </div>
        </div>

        {/* Card Dinâmico Superior (Fase 1: "HORAS JUNTANDO MENSAGENS" | Fase 2: "MENSAGENS SOLTAS & CONFUSÃO") */}
        <div
          style={{
            width: '100%',
            maxWidth: 960,
            backgroundColor: 'rgba(20, 4, 8, 0.94)',
            borderRadius: 20,
            border: isPhase2
              ? '2px solid rgba(250, 204, 21, 0.6)'
              : '2px solid rgba(225, 29, 72, 0.5)',
            padding: '12px 24px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.8)',
            transform: `scale(${Math.max(0, cardSpring)})`,
            opacity: cardSpring,
            minHeight: 80,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
          }}
        >
          {!isPhase2 ? (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
              }}
            >
              <span style={{fontSize: 40}}>⏳</span>
              <span
                style={{
                  fontFamily,
                  fontSize: 44,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  textTransform: 'uppercase',
                  letterSpacing: 0.5,
                }}
              >
                HORAS JUNTANDO MENSAGENS
              </span>
            </div>
          ) : (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                transform: `scale(${innerPop})`,
              }}
            >
              <span style={{fontSize: 40}}>❌</span>
              <span
                style={{
                  fontFamily,
                  fontSize: 42,
                  fontWeight: 900,
                  color: '#FACC15',
                  textTransform: 'uppercase',
                  letterSpacing: 0.5,
                }}
              >
                MENSAGENS SOLTAS & CONFUSÃO
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
