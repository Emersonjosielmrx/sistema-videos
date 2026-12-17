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
import {COR} from './consts';

type Props = {
  fontFamily: string;
};

export const Cena1DonoProblema: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tAbs = 4.63 + frame / fps;

  const enterOpacity = interpolate(frame, [0, 8], [0, 1], {extrapolateRight: 'clamp'});
  const exitOpacity = interpolate(frame, [236, 245], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // Punch zoom pontuando a fala 'solicitações se misturavam' (~8.68s)
  // Reenquadramento com deslocamento seguro de 70px a 115px para baixo, garantindo respiro total no topo
  const isPunch = tAbs >= 8.68;
  const punchFrame = Math.max(0, Math.round((tAbs - 8.68) * fps));
  const punchSpring = spring({frame: punchFrame, fps, config: {damping: 14, stiffness: 180}});

  const videoScale = isPunch
    ? interpolate(punchSpring, [0, 1], [1.02, 1.06])
    : interpolate(frame, [0, 120], [1.01, 1.03], {extrapolateRight: 'clamp'});

  const videoY = isPunch
    ? interpolate(punchSpring, [0, 1], [70, 115])
    : interpolate(frame, [0, 120], [60, 70], {extrapolateRight: 'clamp'});

  const cardIn = spring({frame, fps, config: {damping: 15, stiffness: 150}});
  const pulse = 0.7 + 0.3 * Math.sin(frame * 0.2);
  const barWidth = interpolate(tAbs, [4.63, 12.8], [15, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // Badge dinâmico de alerta com pop ágil e 100% opaco desde o 1º frame
  const alertPop = spring({
    frame: punchFrame,
    fps,
    config: {damping: 12, stiffness: 220},
  });

  return (
    <AbsoluteFill style={{backgroundColor: COR.fundoEscuro, opacity: enterOpacity * exitOpacity}}>
      <OffthreadVideo
        src={staticFile('dono_1.mp4')}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${videoScale}) translateY(${videoY}px)`,
        }}
      />

      {/* Gradiente suave apenas no topo e na base: rosto 100% livre */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(15,23,42,0.72) 0%, rgba(15,23,42,0) 24%, rgba(15,23,42,0) 70%, rgba(15,23,42,0.70) 100%)',
        }}
      />

      {/* Cartão de contexto fixo no topo: frase única e sempre na paleta azul da marca */}
      <div
        style={{
          position: 'absolute',
          top: 168,
          left: 60,
          right: 60,
          padding: '18px 28px',
          borderRadius: 22,
          backgroundColor: '#0F172A',
          borderLeft: `10px solid ${COR.marca}`,
          boxShadow: '0 14px 36px rgba(0,0,0,0.7)',
          transform: `translateY(${interpolate(cardIn, [0, 1], [-25, 0])}px)`,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8}}>
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: COR.marcaClaro,
              letterSpacing: 1.5,
            }}
          >
            01 · O PROBLEMA
          </span>
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: 9,
              backgroundColor: COR.marcaClaro,
              opacity: pulse,
            }}
          />
        </div>

        {/* Frase única consistente ao longo de toda a cena */}
        <div
          style={{
            fontFamily,
            fontSize: 44,
            fontWeight: 900,
            color: COR.branco,
            lineHeight: 1.2,
            textWrap: 'balance',
          }}
        >
          Chat comum perde o controle
        </div>

        {/* Barra de progresso azul da marca */}
        <div
          style={{
            marginTop: 14,
            height: 6,
            width: '100%',
            borderRadius: 3,
            backgroundColor: 'rgba(255,255,255,0.14)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${barWidth}%`,
              backgroundColor: COR.marca,
              borderRadius: 3,
            }}
          />
        </div>
      </div>

      {/* Badge de contexto dinâmico no corte (y=326, 100% opaco desde o início, sem encostar no cabelo) */}
      {isPunch && (
        <div
          style={{
            position: 'absolute',
            top: 326,
            left: 60,
            right: 60,
            display: 'flex',
            justifyContent: 'center',
            zIndex: 10,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              padding: '10px 24px',
              borderRadius: 999,
              backgroundColor: '#0B0D13',
              border: '2px solid #F59E0B',
              boxShadow: '0 12px 32px rgba(0,0,0,0.9)',
              transform: `scale(${interpolate(alertPop, [0, 1], [0.8, 1])})`,
            }}
          >
            <span style={{fontFamily, fontSize: 32, fontWeight: 800, color: COR.branco}}>
              ⚠️ Solicitações se misturavam sem controle
            </span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
