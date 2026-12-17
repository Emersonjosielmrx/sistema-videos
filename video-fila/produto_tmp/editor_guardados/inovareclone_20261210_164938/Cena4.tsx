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

export const Cena4: React.FC<Props> = ({fontFamily, duracaoFrames}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const enter = spring({frame, fps, config: {damping: 14, stiffness: 160}});
  const btnIn = spring({frame: Math.max(0, frame - 8), fps, config: {damping: 12, stiffness: 170}});

  // Zoom + pan forte contínuo no fundo + feixes de luz varrendo (> 6% mudança)
  const bgScale = interpolate(frame, [0, duracaoFrames], [1.05, 1.32], {
    extrapolateRight: 'clamp',
  });
  const bgX = interpolate(frame, [0, duracaoFrames], [-55, 55], {
    extrapolateRight: 'clamp',
  });
  const bgY = interpolate(frame, [0, duracaoFrames], [35, -45], {
    extrapolateRight: 'clamp',
  });
  const glow1X = interpolate(frame, [0, duracaoFrames], [-380, 520]);
  const glow2X = interpolate(frame, [0, duracaoFrames], [520, -340]);
  const ringScale = interpolate(frame, [0, duracaoFrames], [0.85, 1.55]);
  const floatY = Math.sin(t * 4.2) * 16;
  const btnPulse = 1 + Math.sin(t * 5.5) * 0.055;
  const shineX = interpolate((frame * 16) % 900, [0, 900], [-300, 900]);

  return (
    <AbsoluteFill style={{backgroundColor: COR_ESCURA, overflow: 'hidden'}}>
      <Img
        src={staticFile('img_4.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'blur(5px)',
          transform: `scale(${bgScale}) translate(${bgX}px, ${bgY}px)`,
        }}
      />

      {/* Véu escuro da marca com contraste garantido e fundo vivo */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(17,24,39,0.70) 0%, rgba(17,24,39,0.82) 55%, rgba(17,24,39,0.90) 100%)',
        }}
      />

      {/* Feixes roxos da marca varrendo em direções opostas */}
      <div
        style={{
          position: 'absolute',
          top: 220,
          left: 100 + glow1X,
          width: 860,
          height: 860,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.58) 0%, rgba(139,92,246,0) 68%)',
          filter: 'blur(28px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 900,
          left: 120 + glow2X,
          width: 820,
          height: 820,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.52) 0%, rgba(139,92,246,0) 68%)',
          filter: 'blur(28px)',
        }}
      />
      {/* Anel geométrico expandindo */}
      <div
        style={{
          position: 'absolute',
          top: 320,
          left: 190,
          width: 700,
          height: 700,
          borderRadius: '50%',
          border: '4px solid rgba(139,92,246,0.35)',
          transform: `scale(${ringScale})`,
        }}
      />

      {/* Cartão centralizado na zona segura */}
      <div
        style={{
          position: 'absolute',
          top: 340,
          left: 68,
          right: 68,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 38,
          opacity: enter,
          transform: `translateY(${interpolate(enter, [0, 1], [40, 0])}px)`,
        }}
      >
        {/* Ícone flutuante */}
        <div
          style={{
            width: 136,
            height: 136,
            borderRadius: 36,
            backgroundColor: COR_MARCA,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 20px 50px rgba(139,92,246,0.55)',
            transform: `translateY(${floatY}px)`,
          }}
        >
          <svg width="68" height="68" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="8" r="4" stroke="#FFFFFF" strokeWidth="2.4" />
            <path
              d="M5 20C5 16.6863 8.13401 14 12 14C15.866 14 19 16.6863 19 20"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Marca em branco (alto contraste sobre fundo escuro) */}
        <div
          style={{
            fontFamily,
            fontSize: 78,
            fontWeight: 900,
            color: '#FFFFFF',
            letterSpacing: 1.5,
            textTransform: 'uppercase',
            lineHeight: 1.05,
          }}
        >
          INOVARE CLONE
        </div>

        {/* Frase do produto */}
        <div
          style={{
            fontFamily,
            fontSize: 40,
            fontWeight: 600,
            color: '#E5E7EB',
            lineHeight: 1.3,
            maxWidth: 840,
            textWrap: 'balance',
          }}
        >
          Seu próprio Avatar IA postando todo dia nas redes.
        </div>

        {/* Botão CTA pulsando + brilho passando */}
        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: COR_MARCA,
            color: '#FFFFFF',
            padding: '28px 64px',
            borderRadius: 999,
            fontFamily,
            fontSize: 44,
            fontWeight: 900,
            letterSpacing: 1.5,
            textTransform: 'uppercase',
            marginTop: 14,
            boxShadow: '0 18px 46px rgba(139,92,246,0.55)',
            transform: `scale(${btnIn * btnPulse})`,
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: shineX,
              width: 140,
              background:
                'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.35) 50%, rgba(255,255,255,0) 100%)',
              transform: 'skewX(-20deg)',
            }}
          />
          <span style={{position: 'relative'}}>CHAME NO DIRECT</span>
        </div>

        {/* @conta */}
        <div
          style={{
            fontFamily,
            fontSize: 38,
            fontWeight: 700,
            color: '#C4B5FD',
            marginTop: 6,
          }}
        >
          @inovareclone
        </div>
      </div>
    </AbsoluteFill>
  );
};
