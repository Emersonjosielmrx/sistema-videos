import React from 'react';
import {
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

interface Cena4Props {
  fontFamily: string;
}

export const Cena4: React.FC<Cena4Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Slow push-in contínuo e visível em toda a composição (0.96 -> 1.08) + fundo (1.0 -> 1.22)
  const sceneScale = interpolate(frame, [0, 120], [0.96, 1.08], {
    extrapolateRight: 'clamp',
  });
  const bgScale = interpolate(frame, [0, 120], [1.0, 1.22], {
    extrapolateRight: 'clamp',
  });

  // Fade in na entrada
  const fadeIn = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Entrada imediata e sincronizada com a fala ("Chame a gente no direct")
  const logoSpring = spring({
    frame: frame,
    fps,
    config: {damping: 12, mass: 0.7},
  });

  const fraseSpring = spring({
    frame: frame - 3,
    fps,
    config: {damping: 12, mass: 0.7},
  });

  // Botão CTA e @ entram imediatamente (frame 4 e 6) com overshoot enérgico
  const btnSpring = spring({
    frame: frame - 4,
    fps,
    config: {damping: 10, mass: 0.6},
  });

  const arrobaSpring = spring({
    frame: frame - 6,
    fps,
    config: {damping: 12, mass: 0.7},
  });

  // Pulso contínuo de escala (0.98 -> 1.06 a cada 28 frames — dessincronizado do shimmer)
  const btnPulse = 0.98 + 0.08 * (0.5 - 0.5 * Math.cos((frame / 28) * Math.PI * 2));

  // Shimmer sweep dinâmico atravessando o botão continuamente (ciclo de 44 frames)
  const shineProgress = (frame % 44) / 44;
  const shineLeft = interpolate(shineProgress, [0, 1], [-35, 135]);

  // Leve flutuação e rotação contínua do ícone para dinamismo permanente
  const floatY = Math.sin(frame * 0.11) * 10;
  const iconRotate = Math.sin(frame * 0.12) * 6;

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        opacity: fadeIn,
      }}
    >
      {/* Imagem de Fundo com Zoom Contínuo e Blur */}
      <img
        src={staticFile('img_4.jpg')}
        alt="Fundo Final"
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          objectFit: 'cover',
          filter: 'blur(10px)',
          transform: `scale(${bgScale})`,
        }}
      />

      {/* Véu Escuro da Marca com Iluminação Radial Laranja */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 50%, rgba(255, 169, 77, 0.18) 0%, rgba(15, 23, 42, 0.90) 65%, rgba(10, 14, 23, 0.98) 100%)',
        }}
      />

      {/* Grid sutil futurista */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(rgba(255, 169, 77, 0.16) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          opacity: 0.35,
        }}
      />

      {/* Conteúdo Central do Cartão Final (centralizado verticalmente entre y=520 e y=1460) */}
      <div
        style={{
          position: 'absolute',
          top: 520,
          left: 70,
          right: 70,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 36,
          transform: `translateY(${floatY}px) scale(${sceneScale})`,
          transformOrigin: 'center center',
          zIndex: 30,
        }}
      >
        {/* Bloco 1: Ícone de Marca + Título AGENDA IA */}
        {logoSpring > 0.01 && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 16,
              transform: `scale(${logoSpring})`,
              opacity: Math.min(1, logoSpring),
            }}
          >
            {/* Ícone flutuante com rotação sutil */}
            <div
              style={{
                width: 110,
                height: 110,
                borderRadius: 30,
                background: 'linear-gradient(135deg, #FFA94D, #E8590C)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 56,
                transform: `rotate(${iconRotate}deg)`,
                boxShadow:
                  '0 12px 35px rgba(255, 169, 77, 0.5), 0 0 20px rgba(255, 169, 77, 0.3)',
              }}
            >
              📅
            </div>

            <div
              style={{
                fontFamily,
                fontSize: 78,
                fontWeight: 900,
                color: '#FFA94D',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                textShadow: '0 8px 30px rgba(255, 169, 77, 0.45)',
              }}
            >
              AGENDA IA
            </div>
          </div>
        )}

        {/* Bloco 2: Frase do Produto (Fatos Autorizados) */}
        {fraseSpring > 0.01 && (
          <div
            style={{
              maxWidth: 880,
              background: 'rgba(15, 23, 42, 0.94)',
              padding: '24px 38px',
              borderRadius: 24,
              border: '1.5px solid rgba(255, 169, 77, 0.35)',
              boxShadow: '0 14px 40px rgba(0, 0, 0, 0.8)',
              transform: `scale(${fraseSpring}) translateY(${interpolate(fraseSpring, [0, 1], [30, 0])}px)`,
              opacity: Math.min(1, fraseSpring),
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontFamily,
                fontSize: 38,
                fontWeight: 700,
                color: '#F8FAFC',
                lineHeight: 1.35,
                textWrap: 'balance',
              }}
            >
              Agendamentos automáticos 24h direto no WhatsApp
            </div>
            <div
              style={{
                marginTop: 16,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <div
                style={{
                  fontFamily,
                  fontSize: 34,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  letterSpacing: '0.02em',
                }}
              >
                A partir de R$ 199/mês
              </div>
              <div
                style={{
                  fontFamily,
                  fontSize: 34,
                  fontWeight: 800,
                  color: '#FFC078',
                  letterSpacing: '0.02em',
                }}
              >
                Sem duplo agendamento
              </div>
            </div>
          </div>
        )}

        {/* Bloco 3: Botão de Ação CTA (MESMO texto que convite_voz: "CHAME NO DIRECT") */}
        {btnSpring > 0.01 && (
          <div
            style={{
              transform: `scale(${btnSpring * btnPulse})`,
              opacity: Math.min(1, btnSpring),
              position: 'relative',
              overflow: 'hidden',
              borderRadius: 44,
              boxShadow:
                '0 16px 45px rgba(255, 169, 77, 0.6), 0 0 25px rgba(255, 169, 77, 0.35)',
            }}
          >
            <div
              style={{
                fontFamily,
                fontSize: 50,
                fontWeight: 900,
                color: '#1F2937',
                background: 'linear-gradient(135deg, #FFC078, #FFA94D)',
                padding: '26px 68px',
                borderRadius: 44,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                position: 'relative',
              }}
            >
              <span>CHAME NO DIRECT</span>
              <span style={{fontSize: 44}}>➔</span>

              {/* Shimmer Sweep Dinâmico Passando pelo Botão */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  left: `${shineLeft}%`,
                  width: 160,
                  background:
                    'linear-gradient(90deg, transparent, rgba(255,255,255,0.95), transparent)',
                  transform: 'skewX(-25deg)',
                  pointerEvents: 'none',
                }}
              />
            </div>
          </div>
        )}

        {/* Bloco 4: @Arroba Oficial */}
        {arrobaSpring > 0.01 && (
          <div
            style={{
              background: 'rgba(15, 23, 42, 0.94)',
              padding: '16px 36px',
              borderRadius: 28,
              border: '1.5px solid rgba(255, 169, 77, 0.45)',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.75)',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              transform: `scale(${arrobaSpring})`,
              opacity: Math.min(1, arrobaSpring),
            }}
          >
            {/* Ícone Instagram / Direct */}
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: 'linear-gradient(135deg, #E1306C, #FD1D1D)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                fontSize: 22,
                fontWeight: 900,
              }}
            >
              📷
            </div>
            <span
              style={{
                fontFamily,
                fontSize: 40,
                fontWeight: 800,
                color: '#FFFFFF',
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
