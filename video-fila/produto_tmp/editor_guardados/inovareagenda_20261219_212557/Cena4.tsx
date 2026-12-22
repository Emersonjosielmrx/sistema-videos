import React from 'react';
import {
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Img,
} from 'remotion';

type Props = {
  fontFamily: string;
};

export const Cena4: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Transição de entrada suave
  const fadeIn = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Câmera no fundo (push-in contínuo e pan vertical para manter dinamismo ativo)
  const bgScale = interpolate(frame, [0, 119], [1.1, 1.26], {
    extrapolateRight: 'clamp',
  });
  const bgTranslateY = interpolate(frame, [0, 119], [0, -30], {
    extrapolateRight: 'clamp',
  });

  // Entrada dos elementos
  const logoSpring = spring({
    frame,
    fps,
    config: {damping: 12, mass: 0.6, stiffness: 120},
  });

  const cardSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: {damping: 12, mass: 0.6, stiffness: 120},
  });

  const buttonSpring = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: {damping: 10, mass: 0.6, stiffness: 140},
  });

  // Pulso contínuo dinâmico de escala no botão CTA (1.00 -> 1.045 -> 1.00)
  const buttonPulse = 1 + Math.sin(frame * 0.18) * 0.045;

  // Feixe de luz dinâmico cruzando o botão da esquerda para a direita a cada 32 frames (1.06s)
  const shimmerPos = interpolate(frame % 32, [0, 32], [-260, 960]);

  // Glow âmbar pulsando em tempo real
  const glowPulse = 0.45 + Math.sin(frame * 0.18) * 0.25;

  // Microinteração no @inovareagenda
  const atScale = 1 + Math.sin(frame * 0.12) * 0.02;

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        fontFamily,
        opacity: fadeIn,
      }}
    >
      {/* Imagem de Fundo com Blur Elegante e Câmera Viva */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          transform: `scale(${bgScale}) translateY(${bgTranslateY}px)`,
          filter: 'blur(16px)',
        }}
      >
        <Img
          src={staticFile('img_4.jpg')}
          style={{width: '100%', height: '100%', objectFit: 'cover'}}
        />
      </div>

      {/* Véu Escuro Oficial da Marca */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 50%, rgba(31, 41, 55, 0.88) 0%, rgba(15, 23, 42, 0.97) 100%)',
        }}
      />

      {/* Círculo de Luz Âmbar Ambiente Pulsante */}
      <div
        style={{
          position: 'absolute',
          top: '42%',
          left: '50%',
          width: 750,
          height: 750,
          transform: 'translate(-50%, -50%)',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(245, 158, 11, 0.25) 0%, rgba(245, 158, 11, 0) 70%)',
          opacity: glowPulse,
          pointerEvents: 'none',
        }}
      />

      {/* Conteúdo Central posicionado com rigor na Safe Zone (y=210 até y=1200, equilibrado e preenchido, com base livre para legenda karaokê em y=1560) */}
      <div
        style={{
          position: 'absolute',
          top: 210,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 34,
          zIndex: 20,
        }}
      >
        {/* 1. Marca Oficial e Tag */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 16,
            transform: `scale(${logoSpring})`,
          }}
        >
          {/* Badge superior da Marca */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 26px',
              borderRadius: 24,
              background: 'rgba(245, 158, 11, 0.16)',
              border: '1.5px solid #F59E0B',
              boxShadow: '0 4px 16px rgba(245, 158, 11, 0.3)',
            }}
          >
            <span style={{fontSize: 26}}>⚡</span>
            <span
              style={{
                fontSize: 32,
                fontWeight: 900,
                color: '#F59E0B',
                letterSpacing: 2,
                textTransform: 'uppercase',
              }}
            >
              Agenda Inteligente IA
            </span>
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: 76,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: 2,
              textTransform: 'uppercase',
              textAlign: 'center',
              textShadow: '0 6px 24px rgba(0, 0, 0, 0.95)',
            }}
          >
            Inovare Agenda
          </h1>
        </div>

        {/* 2. Frase Oficial do Produto (Briefing) */}
        <div
          style={{
            width: '100%',
            maxWidth: 960,
            background: 'rgba(17, 24, 39, 0.92)',
            border: '1.5px solid rgba(255, 255, 255, 0.15)',
            borderRadius: 28,
            padding: '28px 36px',
            textAlign: 'center',
            boxShadow: '0 16px 40px rgba(0,0,0,0.7)',
            transform: `scale(${cardSpring})`,
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: 40,
              fontWeight: 700,
              color: '#F3F4F6',
              lineHeight: 1.4,
            }}
          >
            Agendamentos automáticos 24h no WhatsApp sem conflito e sem duplo
            agendamento.
          </p>
        </div>

        {/* 3. Botão CTA Principal com Feixe de Luz Dinâmico e Pulso (Shimmer Sweep) */}
        <div
          style={{
            width: '100%',
            maxWidth: 920,
            transform: `scale(${buttonSpring * buttonPulse})`,
            display: 'flex',
            justifyContent: 'center',
            marginTop: 6,
          }}
        >
          <div
            style={{
              width: '100%',
              background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
              borderRadius: 34,
              padding: '28px 44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 18,
              boxShadow: `0 20px 50px rgba(245, 158, 11, ${glowPulse}), 0 8px 24px rgba(0, 0, 0, 0.85)`,
              position: 'relative',
              overflow: 'hidden',
              border: '2.5px solid rgba(255, 255, 255, 0.45)',
            }}
          >
            {/* Feixe Dinâmico de Luz (Shimmer Sweep Varrendo Continuamente) */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                width: 220,
                transform: `translateX(${shimmerPos}px) skewX(-25deg)`,
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.2) 20%, rgba(255, 255, 255, 0.85) 50%, rgba(255, 255, 255, 0.2) 80%, transparent 100%)',
                pointerEvents: 'none',
              }}
            />

            <span style={{fontSize: 50}}>📩</span>
            <span
              style={{
                fontSize: 52,
                fontWeight: 900,
                color: '#121216',
                letterSpacing: 1.5,
                textTransform: 'uppercase',
              }}
            >
              Chame no Direct
            </span>
          </div>
        </div>

        {/* 4. Arroba Oficial Obrigatório */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            background: 'rgba(31, 41, 55, 0.94)',
            border: '1.5px solid rgba(255, 255, 255, 0.2)',
            padding: '14px 36px',
            borderRadius: 24,
            boxShadow: '0 8px 24px rgba(0,0,0,0.6)',
            transform: `scale(${atScale})`,
          }}
        >
          <span style={{fontSize: 36}}>📸</span>
          <span
            style={{
              fontSize: 44,
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: 1,
            }}
          >
            @inovareagenda
          </span>
        </div>

        {/* 5. Chips de Segmentos Atendidos — Posicionados em y ~ 1120 (Muito acima de y=1550, safe zone 100% perfeita!) */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 16,
            maxWidth: 960,
            marginTop: 4,
          }}
        >
          {['Clínicas', 'Consultórios', 'Salões', 'Estúdios'].map(
            (tag, idx) => (
              <div
                key={idx}
                style={{
                  background: 'rgba(255, 255, 255, 0.12)',
                  padding: '12px 28px',
                  borderRadius: 18,
                  fontSize: 34,
                  fontWeight: 800,
                  color: '#F3F4F6',
                  border: '1.5px solid rgba(255, 255, 255, 0.2)',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.4)',
                }}
              >
                {tag}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};
