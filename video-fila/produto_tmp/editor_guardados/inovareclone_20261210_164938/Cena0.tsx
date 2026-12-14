import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const COR_MARCA = '#8B5CF6';
const COR_ESCURA = '#1F2937';

type Props = {
  fontFamily: string;
  duracaoFrames: number;
};

export const Cena0: React.FC<Props> = ({fontFamily, duracaoFrames}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  // Ken Burns forte no fundo (> 12% movimento)
  const bgScale = interpolate(frame, [0, duracaoFrames], [1.06, 1.2], {
    extrapolateRight: 'clamp',
  });
  const bgX = interpolate(frame, [0, duracaoFrames], [20, -28], {
    extrapolateRight: 'clamp',
  });

  // Badge entra imediatamente (0.0 -> 0.25s)
  const badgeIn = spring({frame, fps, config: {damping: 14, stiffness: 180}});

  // Linhas da pergunta entram sincronizadas com a fala:
  // "O avatar" (0.31s) | "se mexe" (0.82s) | "ou parece" (1.49s) | "foto parada?" (1.98s)
  const l1 = spring({frame: Math.max(0, frame - 6), fps, config: {damping: 14, stiffness: 160}});
  const l2 = spring({frame: Math.max(0, frame - 24), fps, config: {damping: 13, stiffness: 170}});
  const l3 = spring({frame: Math.max(0, frame - 44), fps, config: {damping: 14, stiffness: 160}});
  const l4 = spring({frame: Math.max(0, frame - 59), fps, config: {damping: 14, stiffness: 160}});

  // Marca-texto varrendo em "SE MEXE"
  const highlightW = interpolate(frame, [26, 40], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Onda/pulso decorativo contínuo no fundo
  const glowX = interpolate(frame, [0, duracaoFrames], [-180, 260]);
  const pulse = 1 + Math.sin(t * 4.5) * 0.03;

  // Saída suave nos últimos 10 frames
  const fadeOut = interpolate(frame, [duracaoFrames - 10, duracaoFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: COR_ESCURA, opacity: fadeOut, overflow: 'hidden'}}>
      <Img
        src={staticFile('img_0.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${bgScale}) translateX(${bgX}px)`,
        }}
      />

      {/* Véu escuro de alto contraste */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(17,24,39,0.78) 0%, rgba(17,24,39,0.88) 55%, rgba(17,24,39,0.94) 100%)',
        }}
      />

      {/* Feixe roxo animado */}
      <div
        style={{
          position: 'absolute',
          top: 380,
          left: 180 + glowX,
          width: 720,
          height: 720,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.34) 0%, rgba(139,92,246,0) 70%)',
          filter: 'blur(30px)',
        }}
      />

      {/* Conteúdo na zona segura (y=210..1240) */}
      <div
        style={{
          position: 'absolute',
          top: 230,
          left: 68,
          right: 68,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 32,
        }}
      >
        {/* Badge superior */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 14,
            backgroundColor: COR_MARCA,
            color: '#FFFFFF',
            padding: '14px 28px',
            borderRadius: 999,
            fontFamily,
            fontSize: 34,
            fontWeight: 800,
            letterSpacing: 1.5,
            textTransform: 'uppercase',
            transform: `scale(${interpolate(badgeIn, [0, 1], [0.85, 1])})`,
            opacity: badgeIn,
            boxShadow: '0 12px 30px rgba(139,92,246,0.45)',
          }}
        >
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              backgroundColor: '#FFFFFF',
              transform: `scale(${pulse})`,
            }}
          />
          AVATAR IA
        </div>

        {/* Título cinético gigante com a fala exata */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
            marginTop: 28,
            width: '100%',
          }}
        >
          <div
            style={{
              fontFamily,
              fontSize: 96,
              fontWeight: 900,
              lineHeight: 1.05,
              color: '#FFFFFF',
              textTransform: 'uppercase',
              transform: `translateY(${interpolate(l1, [0, 1], [40, 0])}px)`,
              opacity: l1,
            }}
          >
            O AVATAR
          </div>

          <div
            style={{
              position: 'relative',
              display: 'inline-block',
              alignSelf: 'flex-start',
              padding: '8px 24px',
              borderRadius: 20,
              overflow: 'hidden',
              transform: `translateY(${interpolate(l2, [0, 1], [40, 0])}px)`,
              opacity: l2,
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                width: `${highlightW}%`,
                backgroundColor: COR_MARCA,
                borderRadius: 20,
              }}
            />
            <span
              style={{
                position: 'relative',
                fontFamily,
                fontSize: 108,
                fontWeight: 900,
                lineHeight: 1.05,
                color: '#FFFFFF',
                textTransform: 'uppercase',
              }}
            >
              SE MEXE
            </span>
          </div>

          <div
            style={{
              fontFamily,
              fontSize: 84,
              fontWeight: 800,
              lineHeight: 1.08,
              color: '#E5E7EB',
              textTransform: 'uppercase',
              transform: `translateY(${interpolate(l3, [0, 1], [40, 0])}px)`,
              opacity: l3,
            }}
          >
            OU PARECE
          </div>

          <div
            style={{
              fontFamily,
              fontSize: 88,
              fontWeight: 900,
              lineHeight: 1.08,
              color: '#FFFFFF',
              textTransform: 'uppercase',
              transform: `translateY(${interpolate(l4, [0, 1], [40, 0])}px)`,
              opacity: l4,
            }}
          >
            FOTO PARADA?
          </div>
        </div>

        {/* Barras animadas de movimento de áudio/vídeo */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            gap: 14,
            height: 70,
            marginTop: 32,
          }}
        >
          {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => {
            const h = 18 + Math.abs(Math.sin(t * 5 + idx * 0.7)) * 52;
            return (
              <div
                key={idx}
                style={{
                  width: 16,
                  height: h,
                  borderRadius: 8,
                  backgroundColor: idx % 2 === 0 ? COR_MARCA : 'rgba(255,255,255,0.45)',
                }}
              />
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
