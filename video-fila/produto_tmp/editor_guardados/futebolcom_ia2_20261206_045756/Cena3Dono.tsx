import React from 'react';
import {
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';

type Props = {
  fontFamily: string;
};

export const Cena3Dono: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Punch-in zoom digital imediato (1.18x -> 1.24x) quebrando radicalmente a monotonia
  // e destacando o plano mais fechado e enérgico para "O RESULTADO"
  const punchSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 180},
  });
  const videoScale =
    1.18 +
    (1 - punchSpring) * 0.04 +
    interpolate(frame, [0, 211], [0, 0.05], {extrapolateRight: 'clamp'});

  // Badge topo
  const badgeSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 130},
  });

  // Animação de transição das fases
  const spFase1 = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  const spFase2 = spring({
    frame: Math.max(0, frame - 126),
    fps,
    config: {damping: 11, stiffness: 150},
  });

  // Pulso do forno / assar
  const fireGlow = Math.sin(frame * 0.2) * 0.5 + 0.5;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        fontFamily,
      }}
    >
      {/* Vídeo do dono */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translateY(45px) scale(${videoScale})`,
          transformOrigin: 'top center',
        }}
      >
        <OffthreadVideo
          src={staticFile('dono_3.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      {/* Vinheta suave de topo para legibilidade */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 380,
          background:
            'linear-gradient(180deg, rgba(15, 23, 42, 0.75) 0%, rgba(15, 23, 42, 0) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Badge Topo: O RESULTADO (y=165) */}
      <div
        style={{
          position: 'absolute',
          top: 165,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${badgeSpring})`,
          opacity: badgeSpring,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 24px',
            borderRadius: 24,
            background: '#10B981',
            border: '1.5px solid rgba(255, 255, 255, 0.4)',
            boxShadow: '0 6px 20px rgba(16, 185, 129, 0.45)',
          }}
        >
          <span style={{fontSize: 32}}>✨</span>
          <span
            style={{
              fontSize: 32,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: 1.5,
              textTransform: 'uppercase',
            }}
          >
            O RESULTADO
          </span>
        </div>
      </div>

      {/* Card Cinético Superior (y=222) */}
      <div
        style={{
          position: 'absolute',
          top: 222,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        {frame < 126 ? (
          <div
            style={{
              transform: `scale(${spFase1})`,
              opacity: spFase1,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '12px 30px',
              borderRadius: 20,
              background: 'rgba(16, 185, 129, 0.95)',
              border: '2px solid rgba(255, 255, 255, 0.35)',
              boxShadow: '0 8px 26px rgba(16, 185, 129, 0.6)',
            }}
          >
            <span style={{fontSize: 34}}>✅</span>
            <span
              style={{
                fontSize: 36,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: 1,
                textTransform: 'uppercase',
              }}
            >
              PEDIDO CERTO NO WHATSAPP
            </span>
          </div>
        ) : (
          <div
            style={{
              transform: `scale(${spFase2})`,
              opacity: spFase2,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '12px 32px',
              borderRadius: 20,
              background: 'rgba(225, 29, 72, 0.95)',
              border: '2px solid #FACC15',
              boxShadow: `0 8px 30px rgba(225, 29, 72, ${0.6 + fireGlow * 0.3})`,
            }}
          >
            <span style={{fontSize: 36}}>🔥</span>
            <span
              style={{
                fontSize: 38,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: 1.5,
                textTransform: 'uppercase',
              }}
            >
              EQUIPE FOCA SÓ EM ASSAR
            </span>
            <span style={{fontSize: 34}}>🍕</span>
          </div>
        )}
      </div>
    </div>
  );
};
