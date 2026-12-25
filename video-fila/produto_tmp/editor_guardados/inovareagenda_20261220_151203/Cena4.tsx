import React from 'react';
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

interface Props {
  fontFamily: string;
}

export const Cena4: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Ken Burns contínuo ativo no fundo desfocado (1.06 -> 1.28)
  const bgScale = interpolate(frame, [0, 118], [1.06, 1.28], {
    extrapolateRight: 'clamp',
  });
  const bgTranslateY = interpolate(frame, [0, 118], [0, -50], {
    extrapolateRight: 'clamp',
  });

  // Entradas imediatas no início da Cena 4 (sem atraso na chamada para ação)
  const logoSpring = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 150},
  });

  const titleSpring = spring({
    frame: frame - 2,
    fps,
    config: {damping: 12, stiffness: 150},
  });

  const descSpring = spring({
    frame: frame - 4,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  const compCardSpring = spring({
    frame: frame - 6,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  const buttonSpring = spring({
    frame: frame - 8,
    fps,
    config: {damping: 11, stiffness: 150},
  });

  const arrobaSpring = spring({
    frame: frame - 10,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  // Pulso contínuo de respiração (breathing loop) mantendo o CTA vivo até o último frame
  const breathingCycle = (frame / 30) * Math.PI * 2;
  const buttonPulse = 1.025 + 0.035 * Math.sin(breathingCycle);

  // Varredura diagonal contínua (shimmer sweep) sobre o botão (período de 45 frames)
  const shineProgress = (frame % 45) / 45;
  const shineX = interpolate(shineProgress, [0, 1], [-260, 1220]);

  // Entrada em slide-up e brilho no arroba
  const arrobaSlideY = interpolate(arrobaSpring, [0, 1], [40, 0]);
  const arrobaGlow = 0.25 + 0.15 * Math.sin((frame / 20) * Math.PI);

  // Flutuação contínua de orbes luminosos e do card comparativo
  const orbY1 = Math.sin(frame * 0.09) * 30;
  const orbY2 = Math.cos(frame * 0.07) * 35;
  const compFloat = Math.sin(frame * 0.08) * 5;

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        backgroundColor: '#0F172A',
        fontFamily,
      }}
    >
      {/* Imagem de fundo com blur e Ken Burns contínuo */}
      <div
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          transform: `scale(${bgScale}) translateY(${bgTranslateY}px)`,
          transformOrigin: 'center center',
        }}
      >
        <Img
          src={staticFile('img_4.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'blur(14px) brightness(0.28)',
          }}
        />
        {/* Véu escuro da marca de alto contraste */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(15,23,42,0.95) 0%, rgba(31,41,55,0.85) 45%, rgba(15,23,42,0.98) 100%)',
          }}
        />
      </div>

      {/* Orbes luminosos dinâmicos no fundo */}
      <div
        style={{
          position: 'absolute',
          top: 320 + orbY1,
          left: 60,
          width: 520,
          height: 520,
          borderRadius: 260,
          background:
            'radial-gradient(circle, rgba(245, 158, 11, 0.22) 0%, rgba(245, 158, 11, 0) 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 300 + orbY2,
          right: 60,
          width: 540,
          height: 540,
          borderRadius: 270,
          background:
            'radial-gradient(circle, rgba(16, 185, 129, 0.20) 0%, rgba(16, 185, 129, 0) 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Container Principal redistribuído verticalmente (Centro Óptico e Zona Segura preenchida) */}
      <div
        style={{
          position: 'absolute',
          top: 220,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          zIndex: 30,
        }}
      >
        {/* 1. Logo / Marca Oficial */}
        <div
          style={{
            transform: `scale(${logoSpring})`,
            opacity: Math.min(1, logoSpring),
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '12px 36px',
            borderRadius: 999,
            backgroundColor: 'rgba(15, 23, 42, 0.94)',
            border: '2px solid rgba(245, 158, 11, 0.6)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.7)',
            marginBottom: 20,
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              backgroundColor: '#F59E0B',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 900,
              fontSize: 26,
              color: '#121216',
            }}
          >
            IA
          </div>
          <span
            style={{
              fontSize: 34,
              fontWeight: 900,
              color: '#F59E0B',
              letterSpacing: 2,
              textTransform: 'uppercase',
            }}
          >
            INOVARE AGENDA
          </span>
        </div>

        {/* 2. Título Principal de Impacto */}
        <div
          style={{
            transform: `scale(${titleSpring})`,
            opacity: Math.min(1, titleSpring),
            textAlign: 'center',
            marginBottom: 16,
          }}
        >
          <div
            style={{
              fontSize: 94,
              fontWeight: 900,
              color: '#FFFFFF',
              lineHeight: 1.05,
              textTransform: 'uppercase',
              textShadow:
                '0 6px 24px rgba(0,0,0,0.9), 0 0 35px rgba(245, 158, 11, 0.35)',
            }}
          >
            AGENDA IA
          </div>
        </div>

        {/* 3. Proposta de Valor Clara */}
        <div
          style={{
            transform: `translateY(${interpolate(
              descSpring,
              [0, 1],
              [16, 0]
            )}px)`,
            opacity: Math.min(1, descSpring),
            textAlign: 'center',
            maxWidth: 920,
            marginBottom: 36,
          }}
        >
          <span
            style={{
              fontSize: 38,
              fontWeight: 700,
              color: '#F1F5F9',
              lineHeight: 1.35,
              textShadow: '0 3px 12px rgba(0,0,0,0.85)',
            }}
          >
            Agendamentos automáticos 24h direto no WhatsApp sem conflito
          </span>
        </div>

        {/* 4. Quadro Comparativo Expandido com Alto Respiro */}
        <div
          style={{
            width: '100%',
            maxWidth: 960,
            transform: `scale(${compCardSpring}) translateY(${compFloat}px)`,
            opacity: Math.min(1, compCardSpring),
            backgroundColor: 'rgba(15, 23, 42, 0.95)',
            border: '2.5px solid rgba(245, 158, 11, 0.55)',
            borderRadius: 30,
            padding: '32px 40px',
            boxShadow:
              '0 20px 50px rgba(0, 0, 0, 0.85), 0 0 30px rgba(245, 158, 11, 0.2)',
            backdropFilter: 'blur(12px)',
            marginBottom: 36,
          }}
        >
          {/* Linha 1: Recepção Humana */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingBottom: 22,
              borderBottom: '1.5px solid rgba(255, 255, 255, 0.12)',
              marginBottom: 22,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 36,
                  fontWeight: 800,
                  color: '#94A3B8',
                }}
              >
                Recepção humana
              </div>
              <div
                style={{
                  fontSize: 32,
                  color: '#CBD5E1',
                  fontWeight: 600,
                  marginTop: 4,
                }}
              >
                Custo de R$ 2.500 por mês
              </div>
            </div>
            <span
              style={{
                fontSize: 32,
                color: '#EF4444',
                fontWeight: 800,
                backgroundColor: 'rgba(239, 68, 68, 0.2)',
                border: '1.5px solid rgba(239, 68, 68, 0.45)',
                padding: '8px 20px',
                borderRadius: 12,
              }}
            >
              Horário comercial
            </span>
          </div>

          {/* Linha 2: Agenda IA */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                <span style={{fontSize: 36}}>⚡</span>
                <span
                  style={{
                    fontSize: 40,
                    fontWeight: 900,
                    color: '#F59E0B',
                  }}
                >
                  Agenda IA
                </span>
              </div>
              <div
                style={{
                  fontSize: 32,
                  fontWeight: 800,
                  color: '#34D399',
                  marginTop: 4,
                }}
              >
                A partir de R$ 199 por mês
              </div>
            </div>
            <span
              style={{
                fontSize: 32,
                color: '#10B981',
                fontWeight: 900,
                backgroundColor: 'rgba(16, 185, 129, 0.22)',
                border: '1.5px solid #10B981',
                padding: '8px 22px',
                borderRadius: 12,
              }}
            >
              24 horas no WhatsApp
            </span>
          </div>
        </div>

        {/* 5. BOTÃO CTA GIGANTE NO TERÇO INFERIOR COM BREATHING LOOP E SHIMMER */}
        <div
          style={{
            width: '100%',
            maxWidth: 960,
            transform: `scale(${buttonSpring * buttonPulse})`,
            opacity: Math.min(1, buttonSpring),
            marginBottom: 28,
            position: 'relative',
            overflow: 'hidden',
            borderRadius: 32,
            boxShadow:
              '0 20px 60px rgba(245, 158, 11, 0.6), 0 0 45px rgba(245, 158, 11, 0.4)',
          }}
        >
          <div
            style={{
              background:
                'linear-gradient(135deg, #F59E0B 0%, #D97706 50%, #B45309 100%)',
              padding: '28px 40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 20,
            }}
          >
            {/* Ícone Direct / Avião de papel */}
            <svg
              width="50"
              height="50"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#121216"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
            <span
              style={{
                fontSize: 54,
                fontWeight: 900,
                color: '#121216',
                letterSpacing: 2,
                textTransform: 'uppercase',
              }}
            >
              CHAME NO DIRECT
            </span>
          </div>

          {/* Efeito de varredura diagonal contínua (shimmer sweep) */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              width: 200,
              transform: `translateX(${shineX}px) skewX(-25deg)`,
              background:
                'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.7) 50%, rgba(255,255,255,0) 100%)',
              pointerEvents: 'none',
            }}
          />
        </div>

        {/* 6. Arroba Oficial com Slide-up, Brilho Dourado e Alto Contraste */}
        <div
          style={{
            transform: `translateY(${arrobaSlideY}px) scale(${arrobaSpring})`,
            opacity: Math.min(1, arrobaSpring),
            display: 'inline-flex',
            alignItems: 'center',
            gap: 14,
            padding: '16px 52px',
            borderRadius: 999,
            backgroundColor: 'rgba(15, 23, 42, 0.94)',
            border: '2.5px solid #F59E0B',
            boxShadow: `0 10px 30px rgba(0, 0, 0, 0.8), 0 0 25px rgba(245, 158, 11, ${arrobaGlow})`,
            marginBottom: 28,
          }}
        >
          <span
            style={{
              fontSize: 44,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: 1.5,
            }}
          >
            @inovareagenda
          </span>
        </div>

        {/* 7. Três Selos de Autoridade Preenchendo a Faixa Inferior de Maneira Equilibrada */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            flexWrap: 'wrap',
            marginBottom: 16,
          }}
        >
          <div
            style={{
              padding: '10px 22px',
              borderRadius: 999,
              backgroundColor: 'rgba(30, 41, 59, 0.85)',
              border: '1.5px solid rgba(245, 158, 11, 0.45)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <span style={{fontSize: 28}}>⚡</span>
            <span style={{fontSize: 32, fontWeight: 800, color: '#FCD34D'}}>
              24h no WhatsApp
            </span>
          </div>

          <div
            style={{
              padding: '10px 22px',
              borderRadius: 999,
              backgroundColor: 'rgba(30, 41, 59, 0.85)',
              border: '1.5px solid rgba(16, 185, 129, 0.45)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <span style={{fontSize: 28}}>🛡️</span>
            <span style={{fontSize: 32, fontWeight: 800, color: '#6EE7B7'}}>
              Sem Conflito
            </span>
          </div>

          <div
            style={{
              padding: '10px 22px',
              borderRadius: 999,
              backgroundColor: 'rgba(30, 41, 59, 0.85)',
              border: '1.5px solid rgba(245, 158, 11, 0.45)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <span style={{fontSize: 28}}>📲</span>
            <span style={{fontSize: 32, fontWeight: 800, color: '#FCD34D'}}>
              Reagenda Sozinha
            </span>
          </div>
        </div>

        {/* 8. Rodapé de Garantia Fática Discreto e Elegante (y <= 1580) */}
        <div
          style={{
            fontSize: 32,
            fontWeight: 700,
            color: '#94A3B8',
            textAlign: 'center',
            letterSpacing: 0.5,
          }}
        >
          Sem duplo agendamento • Atendimento 24 horas
        </div>
      </div>
    </div>
  );
};
