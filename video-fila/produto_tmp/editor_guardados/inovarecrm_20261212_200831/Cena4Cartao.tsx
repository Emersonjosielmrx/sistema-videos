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

type Props = {
  fontFamily: string;
};

export const Cena4Cartao: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Entrada rápida e unificada do cartão B2B SaaS (já completo desde o início da cena)
  const containerSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 150},
  });

  // Pulso contínuo de conversão no botão CTA (1.0 a 1.045) + shimmer diagonal em loop + flutuação do card
  const buttonPulse = 1.022 + Math.sin(frame / 4.5) * 0.022;
  const shimmerProgress = (frame % 42) / 42;
  const shimmerLeft = interpolate(shimmerProgress, [0, 1], [-55, 135]);
  const cardFloat = Math.sin(frame / 10) * 10;

  // Movimento contínuo de luz no fundo para manter a cena viva até o último frame
  const glowX = interpolate(frame, [0, 119], [-180, 180], {
    extrapolateRight: 'clamp',
  });
  const glowY = Math.cos(frame / 8) * 50;

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(155deg, #071324 0%, #0F172A 55%, #0C2D48 100%)',
      }}
    >
      {/* Glow radial animado da marca em movimento contínuo */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '15%',
          width: '70%',
          height: '50%',
          background:
            'radial-gradient(ellipse at center, rgba(2, 132, 199, 0.38) 0%, rgba(2, 132, 199, 0) 70%)',
          transform: `translate(${glowX}px, ${glowY}px)`,
          pointerEvents: 'none',
        }}
      />

      {/* Container Único Estruturado B2B SaaS (y: 150 a 1580, laterais >= 60px) */}
      <AbsoluteFill
        style={{
          padding: '0 60px',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 920,
            marginTop: -120,
            background: 'rgba(15, 23, 42, 0.88)',
            border: '2px solid rgba(56, 189, 248, 0.45)',
            borderRadius: 36,
            padding: '54px 44px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 32,
            boxShadow:
              '0 30px 70px rgba(0, 0, 0, 0.75), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
            opacity: containerSpring,
            transform: `translateY(${interpolate(containerSpring, [0, 1], [24, 0]) + cardFloat}px) scale(${interpolate(containerSpring, [0, 1], [0.96, 1])})`,
          }}
        >
          {/* Cabeçalho da Marca */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <div
              style={{
                width: 84,
                height: 84,
                borderRadius: 24,
                background: '#0284C7',
                border: '2px solid #38BDF8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 12px 28px rgba(2, 132, 199, 0.5)',
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 46,
                  fontWeight: 900,
                  color: '#FFFFFF',
                }}
              >
                I
              </span>
            </div>

            <div
              style={{
                fontFamily,
                fontSize: 60,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: 1.5,
                textTransform: 'uppercase',
                textAlign: 'center',
              }}
            >
              INOVARE CRM
            </div>

            <div
              style={{
                background: 'rgba(56, 189, 248, 0.15)',
                border: '1.5px solid #38BDF8',
                borderRadius: 16,
                padding: '6px 20px',
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: '#7DD3FC',
                  letterSpacing: 1,
                  textTransform: 'uppercase',
                }}
              >
                CRM Chatwoot IA
              </span>
            </div>
          </div>

          {/* Divisor sutil */}
          <div
            style={{
              width: '85%',
              height: 1.5,
              background: 'rgba(148, 163, 184, 0.22)',
            }}
          />

          {/* Proposta de Valor Oficial do Briefing */}
          <div
            style={{
              fontFamily,
              fontSize: 36,
              fontWeight: 700,
              color: '#F8FAFC',
              textAlign: 'center',
              lineHeight: 1.35,
              maxWidth: 760,
            }}
          >
            Atendimento, tickets e histórico de cada cliente em um só lugar.
          </div>

          {/* Botão CTA Sólido Moderno B2B SaaS — Alto contraste + pulso contínuo + shimmer diagonal */}
          <div
            style={{
              position: 'relative',
              overflow: 'hidden',
              width: '100%',
              maxWidth: 760,
              borderRadius: 24,
              padding: '24px 36px',
              background: '#0284C7',
              border: '2px solid #7DD3FC',
              boxShadow: '0 14px 36px rgba(2, 132, 199, 0.65)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
              transform: `scale(${buttonPulse})`,
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: -20,
                bottom: -20,
                width: '32%',
                left: `${shimmerLeft}%`,
                background:
                  'linear-gradient(105deg, transparent 0%, rgba(255, 255, 255, 0.42) 50%, transparent 100%)',
                transform: 'skewX(-18deg)',
                pointerEvents: 'none',
              }}
            />
            <span style={{fontSize: 38}}>✉️</span>
            <span
              style={{
                fontFamily,
                fontSize: 46,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: 1.2,
                textTransform: 'uppercase',
              }}
            >
              CHAME NO DIRECT
            </span>
          </div>

          {/* Arroba do Perfil — Visível imediatamente desde o primeiro quadro */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '10px 28px',
              borderRadius: 20,
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1.5px solid rgba(56, 189, 248, 0.45)',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 34,
                fontWeight: 700,
                color: '#CBD5E1',
              }}
            >
              Instagram
            </span>
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: '#38BDF8',
              }}
            />
            <span
              style={{
                fontFamily,
                fontSize: 36,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: 0.5,
              }}
            >
              @inovarecrm
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
