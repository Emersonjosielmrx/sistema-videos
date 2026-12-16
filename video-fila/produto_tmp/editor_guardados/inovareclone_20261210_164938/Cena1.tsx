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

const COR_MARCA = '#8B5CF6';

type Props = {
  fontFamily: string;
  duracaoFrames: number;
};

export const Cena1: React.FC<Props> = ({fontFamily, duracaoFrames}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps; // relativo ao início da cena (3.93s)

  // Entrada rápida (0.25s)
  const enter = spring({frame, fps, config: {damping: 16, stiffness: 180}});
  const fadeOut = interpolate(frame, [duracaoFrames - 10, duracaoFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Push-in suave no vídeo do dono
  const videoScale = interpolate(frame, [0, duracaoFrames], [1.0, 1.07], {
    extrapolateRight: 'clamp',
  });

  // Troca de frase no card superior sincronizada com "Sem movimento" (8.33s - 3.93s = 4.40s -> frame 132)
  const fase2 = t >= 4.35;
  const cardPop = spring({
    frame: fase2 ? Math.max(0, frame - 130) : frame,
    fps,
    config: {damping: 14, stiffness: 170},
  });

  // Barra animada dentro do card superior
  const barWidth = fase2
    ? interpolate(t, [4.35, 7.8], [65, 18], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
    : interpolate(t, [0.3, 4.35], [100, 65], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: '#111827', opacity: fadeOut, overflow: 'hidden'}}>
      <OffthreadVideo
        src={staticFile('dono_1.mp4')}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${videoScale})`,
        }}
      />

      {/* Vinheta leve apenas no topo e base para leitura, rosto 100% limpo */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(17,24,39,0.72) 0%, rgba(17,24,39,0) 28%, rgba(17,24,39,0) 72%, rgba(17,24,39,0.75) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Faixa superior exclusiva (y=175..410) — nunca cobre o rosto */}
      <div
        style={{
          position: 'absolute',
          top: 175,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 16,
          transform: `translateY(${interpolate(enter, [0, 1], [-30, 0])}px)`,
          opacity: enter,
        }}
      >
        <div
          style={{
            backgroundColor: COR_MARCA,
            color: '#FFFFFF',
            padding: '10px 24px',
            borderRadius: 999,
            fontFamily,
            fontSize: 32,
            fontWeight: 800,
            letterSpacing: 1.2,
            textTransform: 'uppercase',
            boxShadow: '0 8px 22px rgba(139,92,246,0.45)',
          }}
        >
          01 · O PROBLEMA
        </div>

        <div
          style={{
            width: '100%',
            backgroundColor: 'rgba(31, 41, 55, 0.92)',
            border: '2px solid rgba(139, 92, 246, 0.55)',
            borderRadius: 24,
            padding: '22px 28px',
            boxShadow: '0 14px 32px rgba(0,0,0,0.45)',
            transform: `scale(${interpolate(cardPop, [0, 1], [0.95, 1])})`,
          }}
        >
          <div
            style={{
              fontFamily,
              fontSize: 40,
              fontWeight: 800,
              color: '#FFFFFF',
              lineHeight: 1.2,
              textWrap: 'balance',
            }}
          >
            {fase2
              ? 'Sem movimento, clientes quase não param para ouvir'
              : 'Só imagens estáticas publicadas nas redes'}
          </div>
          <div
            style={{
              marginTop: 16,
              height: 10,
              width: '100%',
              borderRadius: 999,
              backgroundColor: 'rgba(255,255,255,0.16)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${barWidth}%`,
                backgroundColor: COR_MARCA,
                borderRadius: 999,
              }}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
