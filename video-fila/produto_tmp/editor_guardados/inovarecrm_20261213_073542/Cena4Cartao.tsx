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
import {COR} from './consts';

type Props = {
  fontFamily: string;
};

export const Cena4Cartao: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const enterOpacity = interpolate(frame, [0, 6], [0, 1], {extrapolateRight: 'clamp'});
  // Zoom e pan contínuos no fundo para movimentação garantida (>4%)
  const bgScale = interpolate(frame, [0, 120], [1.10, 1.30], {extrapolateRight: 'clamp'});
  const bgPanY = interpolate(frame, [0, 120], [0, -40], {extrapolateRight: 'clamp'});

  // Entrada imediata de todos os elementos no início da cena 4 (antes de 31.0s / 'Chame')
  // Sincroniza o botão de CTA e o @inovarecrm desde o primeiro instante da chamada final
  const logoIn = spring({frame, fps, config: {damping: 12, stiffness: 180}});
  const brandIn = spring({frame: Math.max(0, frame - 2), fps, config: {damping: 12, stiffness: 180}});
  const descIn = spring({frame: Math.max(0, frame - 3), fps, config: {damping: 12, stiffness: 180}});
  const btnIn = spring({frame: Math.max(0, frame - 4), fps, config: {damping: 11, stiffness: 190}});
  const arrobaIn = spring({frame: Math.max(0, frame - 5), fps, config: {damping: 12, stiffness: 180}});

  // Movimento contínuo e pulsante para manter o cartão vivo até o último frame
  const floatLogo = Math.sin(t * 3.5) * 8;
  const btnPulse = 1 + 0.05 * Math.sin(frame * 0.22);
  const glowAlpha = 0.55 + 0.35 * Math.sin(frame * 0.22);

  // Efeito de brilho metálico contínuo (shimmer sweep) correndo diagonalmente a cada 1.0s (30 frames)
  const shimmerCycle = frame % 30;
  const shimmerX = interpolate(shimmerCycle, [0, 30], [-260, 750]);

  // Halo luminoso dinâmico exclusivo no fundo
  const auraScale = 1 + 0.08 * Math.sin(frame * 0.15);
  const auraRot = frame * 0.7;

  return (
    <AbsoluteFill style={{backgroundColor: COR.fundoEscuro, opacity: enterOpacity}}>
      <Img
        src={staticFile('img_4.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'blur(20px) brightness(0.6)',
          transform: `scale(${bgScale}) translateY(${bgPanY}px)`,
        }}
      />

      {/* Visual exclusivo de encerramento com gradiente profundo da marca */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(2, 132, 199, 0.32) 0%, rgba(15, 23, 42, 0.92) 65%, #0B0D13 100%)',
        }}
      />

      {/* Aura luminosa rotativa que mantém o fundo em movimento contínuo */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 50%, rgba(56, 189, 248, 0.18) 0%, transparent 60%)`,
          transform: `scale(${auraScale}) rotate(${auraRot}deg)`,
        }}
      />

      {/* Conteúdo centralizado perfeitamente na zona nobre da tela (y=410 a y=1390) */}
      <div
        style={{
          position: 'absolute',
          top: 410,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 34,
        }}
      >
        {/* Ícone geométrico da marca com flutuação contínua */}
        <div
          style={{
            width: 140,
            height: 140,
            borderRadius: 36,
            backgroundColor: COR.marca,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 20px 50px rgba(2, 132, 199, 0.55)',
            transform: `translateY(${floatLogo}px) scale(${interpolate(logoIn, [0, 1], [0.6, 1])})`,
            opacity: interpolate(logoIn, [0, 1], [0, 1]),
          }}
        >
          <svg width="76" height="76" viewBox="0 0 64 64" fill="none">
            <rect x="8" y="12" width="48" height="34" rx="10" stroke="#FFFFFF" strokeWidth="5" />
            <path d="M20 46L14 56L28 46" fill="#FFFFFF" />
            <circle cx="24" cy="29" r="4" fill="#FFFFFF" />
            <circle cx="34" cy="29" r="4" fill="#FFFFFF" />
            <circle cx="44" cy="29" r="4" fill="#FFFFFF" />
          </svg>
        </div>

        {/* Nome da marca */}
        <div
          style={{
            fontFamily,
            fontSize: 82,
            fontWeight: 900,
            color: COR.branco,
            textAlign: 'center',
            letterSpacing: -1,
            transform: `translateY(${interpolate(brandIn, [0, 1], [30, 0])}px)`,
            opacity: interpolate(brandIn, [0, 1], [0, 1]),
          }}
        >
          INOVARE CRM
        </div>

        {/* Proposta de valor */}
        <div
          style={{
            fontFamily,
            fontSize: 38,
            fontWeight: 600,
            color: COR.textoSec,
            textAlign: 'center',
            lineHeight: 1.35,
            textWrap: 'balance',
            maxWidth: 860,
            transform: `translateY(${interpolate(descIn, [0, 1], [25, 0])}px)`,
            opacity: interpolate(descIn, [0, 1], [0, 1]),
          }}
        >
          Atendimento, tickets e histórico de cada cliente em um só lugar.
        </div>

        {/* Botão CTA pulsante com efeito shimmer sweep contínuo */}
        <div
          style={{
            position: 'relative',
            marginTop: 18,
            padding: '28px 68px',
            borderRadius: 999,
            backgroundColor: COR.marca,
            boxShadow: `0 18px 50px rgba(2, 132, 199, ${glowAlpha})`,
            overflow: 'hidden',
            transform: `scale(${interpolate(btnIn, [0, 1], [0.82, 1]) * btnPulse})`,
            opacity: interpolate(btnIn, [0, 1], [0, 1]),
          }}
        >
          {/* Brilho metálico passando continuamente (shimmer sweep) */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: shimmerX,
              width: 160,
              background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.85) 50%, transparent 100%)',
              transform: 'skewX(-25deg)',
              pointerEvents: 'none',
            }}
          />

          <span
            style={{
              position: 'relative',
              fontFamily,
              fontSize: 44,
              fontWeight: 900,
              color: COR.branco,
              letterSpacing: 1,
            }}
          >
            CHAME NO DIRECT
          </span>
        </div>

        {/* Arroba obrigatório visível desde o início */}
        <div
          style={{
            fontFamily,
            fontSize: 40,
            fontWeight: 800,
            color: COR.marcaClaro,
            letterSpacing: 0.5,
            transform: `translateY(${interpolate(arrobaIn, [0, 1], [15, 0])}px)`,
            opacity: interpolate(arrobaIn, [0, 1], [0, 1]),
          }}
        >
          @inovarecrm
        </div>
      </div>
    </AbsoluteFill>
  );
};
