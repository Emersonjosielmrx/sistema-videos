import React from 'react';
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {CORES} from './types';

interface Props {
  fontFamily: string;
}

export const Cena4: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Movimento de câmera contínuo no fundo com zoom lento
  const bgScale = interpolate(frame, [0, 120], [1.08, 1.20], {
    extrapolateRight: 'clamp',
  });

  // Slow zoom contínuo no conjunto do cartão final (1.00 para 1.05 até o último frame)
  const sceneZoom = interpolate(frame, [0, 120], [1.0, 1.05], {
    extrapolateRight: 'clamp',
  });

  // Cascata rápida (stagger de 0.2s) para CTA e @ entrarem juntos logo no início da fala
  const brandSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 160},
  });

  const offerSpring = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: {damping: 13, stiffness: 160},
  });

  const buttonSpring = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: {damping: 12, stiffness: 165},
  });

  const handleSpring = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: {damping: 13, stiffness: 160},
  });

  // Efeito contínuo de pulso senoidal (scale loop de 1.00 a 1.05) no botão 'CHAME NO DIRECT'
  const buttonPulse =
    1.0 + (Math.sin(frame * 0.16) * 0.5 + 0.5) * 0.05;

  // Brilho contínuo passando (shimmer) sobre o botão CTA
  const shimmerPos = interpolate(frame % 40, [0, 40], [-250, 1100]);

  // Micro-flutuação sutil do logo
  const logoFloat = Math.sin(frame / 12) * 4;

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
      {/* Imagem de Fundo Desfocada com Zoom Contínuo */}
      <div
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          transform: `scale(${bgScale})`,
          transformOrigin: 'center center',
          filter: 'blur(10px)',
        }}
      >
        <Img
          src={staticFile('img_4.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      {/* Véu Escuro da Marca para Legibilidade e Contraste Impecáveis */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at center, rgba(31, 41, 55, 0.90) 0%, rgba(11, 13, 19, 0.97) 100%)',
        }}
      />

      {/* Brilho de Luz Ambiente da Marca */}
      <div
        style={{
          position: 'absolute',
          top: 400,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 850,
          height: 700,
          background:
            'radial-gradient(ellipse at center, rgba(255, 169, 77, 0.22) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Container Centralizado Verticalmente na Área Segura (y: 250 a 1550) */}
      <div
        style={{
          position: 'absolute',
          top: 250,
          bottom: 370,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          transform: `scale(${sceneZoom})`,
          transformOrigin: 'center center',
          zIndex: 40,
        }}
      >
        {/* Nível 1: Bloco Único e Sólido de Marca & Proposta (elimina 8 caixas fragmentadas) */}
        <div
          style={{
            transform: `scale(${brandSpring})`,
            opacity: interpolate(frame, [0, 8], [0, 1], {
              extrapolateRight: 'clamp',
            }),
            width: '100%',
            padding: '40px 36px',
            borderRadius: 32,
            background: 'rgba(11, 13, 19, 0.95)',
            border: '2px solid rgba(255, 169, 77, 0.4)',
            boxShadow: '0 25px 65px rgba(0, 0, 0, 0.9)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 24,
            marginBottom: 36,
            boxSizing: 'border-box',
          }}
        >
          {/* Logo Icon & Marca Integrados */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              transform: `translateY(${logoFloat}px)`,
            }}
          >
            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: 26,
                background: `linear-gradient(135deg, ${CORES.marca} 0%, #EA580C 100%)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 14px 40px rgba(255, 169, 77, 0.5)',
                flexShrink: 0,
              }}
            >
              <svg width="56" height="56" viewBox="0 0 24 24" fill="none">
                <path
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  stroke="#1F2937"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <span
              style={{
                fontFamily,
                fontSize: 82,
                fontWeight: 900,
                color: CORES.branco,
                letterSpacing: '-0.02em',
                textTransform: 'uppercase',
                textShadow: '0 10px 30px rgba(0, 0, 0, 0.85)',
              }}
            >
              AGENDA IA
            </span>
          </div>

          {/* Proposta de Valor Central Unificada */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
              textAlign: 'center',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 42,
                fontWeight: 800,
                color: CORES.branco,
                lineHeight: 1.35,
              }}
            >
              Agendamentos automáticos com IA no WhatsApp 24 horas
            </span>
            <span
              style={{
                fontFamily,
                fontSize: 34,
                fontWeight: 600,
                color: CORES.cinzaClaro,
              }}
            >
              Sem conflito e sem duplo agendamento
            </span>
          </div>
        </div>

        {/* Nível 2: Oferta Comercial Autorizada em Posição de Destaque Nobre */}
        {frame >= 6 && (
          <div
            style={{
              transform: `scale(${interpolate(offerSpring, [0, 1], [0.9, 1])})`,
              opacity: interpolate(frame - 6, [0, 6], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              padding: '16px 48px',
              borderRadius: 26,
              background: 'rgba(255, 169, 77, 0.16)',
              border: `2px solid ${CORES.marca}`,
              boxShadow: '0 12px 35px rgba(255, 169, 77, 0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
              marginBottom: 34,
            }}
          >
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: '50%',
                backgroundColor: CORES.marca,
                boxShadow: `0 0 10px ${CORES.marca}`,
              }}
            />
            <span
              style={{
                fontFamily,
                fontSize: 40,
                fontWeight: 900,
                color: CORES.marca,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              A PARTIR DE R$ 199
            </span>
          </div>
        )}

        {/* Nível 3: Botão de Ação CTA com Pulso Contínuo e Shimmer (sincronizado com a fala) */}
        {frame >= 12 && (
          <div
            style={{
              transform: `scale(${interpolate(buttonSpring, [0, 1], [0.9, 1]) * buttonPulse})`,
              opacity: interpolate(frame - 12, [0, 6], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              width: 920,
              height: 140,
              borderRadius: 32,
              background: `linear-gradient(135deg, ${CORES.marca} 0%, #FB923C 100%)`,
              boxShadow:
                '0 24px 60px rgba(255, 169, 77, 0.6), 0 0 0 2px rgba(255, 255, 255, 0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 20,
              position: 'relative',
              overflow: 'hidden',
              marginBottom: 36,
            }}
          >
            {/* Shimmer Contínuo */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                width: 200,
                transform: `translateX(${shimmerPos}px) skewX(-20deg)`,
                background:
                  'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.65), transparent)',
                pointerEvents: 'none',
              }}
            />

            <svg width="52" height="52" viewBox="0 0 24 24" fill="none">
              <path
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                stroke={CORES.textoSobreMarca}
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <span
              style={{
                fontFamily,
                fontSize: 50,
                fontWeight: 900,
                color: CORES.textoSobreMarca,
                letterSpacing: '0.02em',
                textTransform: 'uppercase',
              }}
            >
              CHAME NO DIRECT
            </span>
          </div>
        )}

        {/* Nível 4: Arroba Oficial entrando junto com o CTA (>3s contínuos na tela) */}
        {frame >= 18 && (
          <div
            style={{
              transform: `scale(${interpolate(handleSpring, [0, 1], [0.9, 1])})`,
              opacity: interpolate(frame - 18, [0, 6], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              width: 800,
              height: 108,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 20,
              borderRadius: 32,
              background: 'rgba(11, 13, 19, 0.96)',
              border: `2.5px solid ${CORES.marca}`,
              boxShadow:
                '0 18px 45px rgba(0, 0, 0, 0.85), 0 0 25px rgba(255, 169, 77, 0.3)',
            }}
          >
            {/* Ícone Instagram */}
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
              <rect
                x="2"
                y="2"
                width="20"
                height="20"
                rx="5"
                stroke={CORES.marca}
                strokeWidth="2.4"
              />
              <circle
                cx="12"
                cy="12"
                r="4"
                stroke={CORES.marca}
                strokeWidth="2.4"
              />
              <circle cx="18" cy="6" r="1.5" fill={CORES.marca} />
            </svg>

            <span
              style={{
                fontFamily,
                fontSize: 52,
                fontWeight: 900,
                color: CORES.branco,
                letterSpacing: '0.02em',
              }}
            >
              @sintetizerisada
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
