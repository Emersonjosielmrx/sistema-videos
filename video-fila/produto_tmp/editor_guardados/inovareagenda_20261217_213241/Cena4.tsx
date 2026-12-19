import React from 'react';
import {
  interpolate,
  spring,
  staticFile,
  Img,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

interface Props {
  fontFamily: string;
}

export const Cena4: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Duração da cena: ~119 frames (26.71s a 30.65s)
  // Movimento de câmera contínuo no cartão final (> 12% movimento)
  const bgScale = interpolate(frame, [0, 119], [1.02, 1.16], {
    extrapolateRight: 'clamp',
  });
  const bgTranslateY = interpolate(frame, [0, 119], [0, -30], {
    extrapolateRight: 'clamp',
  });

  // Entrada do Logo & Marca (frame 0 - instantâneo desde o início da cena 4)
  const logoSpring = spring({
    frame: frame,
    fps,
    config: {damping: 12, mass: 0.7, stiffness: 180},
  });

  // Entrada da Proposta de Valor (frame 0 - instantâneo desde o início)
  const propSpring = spring({
    frame: frame,
    fps,
    config: {damping: 12, mass: 0.8, stiffness: 180},
  });

  // Entrada do Botão de CTA (frame 0 - instantâneo desde o início)
  const btnSpring = spring({
    frame: frame,
    fps,
    config: {damping: 10, mass: 0.8, stiffness: 190},
  });

  // Entrada do @Arroba (frame 0 - instantâneo desde o início)
  const arrobaSpring = spring({
    frame: frame,
    fps,
    config: {damping: 12, mass: 0.7, stiffness: 180},
  });

  // Pulso contínuo do botão CTA
  const btnPulse = Math.sin(frame * 0.18) * 0.04;

  // Efeito de brilho / sweep passando pelo botão
  const sweepPos = interpolate(frame % 45, [0, 45], [-120, 220]);

  // Leve flutuação do logo
  const logoFloat = Math.sin(frame * 0.12) * 8;

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        backgroundColor: '#0B0D13',
      }}
    >
      {/* Imagem de Fundo Desfocada com Ken Burns */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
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
            filter: 'blur(18px) brightness(0.28) contrast(1.15)',
          }}
        />
      </div>

      {/* Véu escuro da marca com gradiente de alta sofisticação */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 40%, rgba(245, 158, 11, 0.22) 0%, rgba(15, 23, 42, 0.88) 55%, rgba(11, 13, 19, 0.98) 95%)',
          pointerEvents: 'none',
        }}
      />

      {/* Partículas / círculos de luz ambiente */}
      <div
        style={{
          position: 'absolute',
          width: 600,
          height: 600,
          borderRadius: '50%',
          top: 350,
          left: 240,
          background: 'rgba(245, 158, 11, 0.08)',
          filter: 'blur(80px)',
          transform: `scale(${1 + Math.sin(frame * 0.1) * 0.1})`,
          pointerEvents: 'none',
        }}
      />

      {/* Conteúdo Central do Cartão Final — Safe Zone (y=160 a y=1560) */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 240,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 36,
        }}
      >
        {/* Bloco da Marca e Logo */}
        <div
          style={{
            transform: `scale(${logoSpring}) translateY(${logoFloat}px)`,
            opacity: interpolate(logoSpring, [0, 1], [0, 1]),
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 20,
          }}
        >
          {/* Ícone de Calendário com IA */}
          <div
            style={{
              width: 110,
              height: 110,
              borderRadius: 32,
              background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 15px 40px rgba(245, 158, 11, 0.45)',
            }}
          >
            <svg
              width="60"
              height="60"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#121216"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </div>

          {/* Nome da Marca */}
          <div style={{textAlign: 'center'}}>
            <span
              style={{
                fontFamily,
                fontSize: 66,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: -1,
                textTransform: 'uppercase',
                display: 'block',
              }}
            >
              Inovare <span style={{color: '#F59E0B'}}>Agenda</span>
            </span>
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 700,
                color: '#FBBF24',
                letterSpacing: 2,
                textTransform: 'uppercase',
                marginTop: 6,
                display: 'block',
              }}
            >
              Agenda IA para Estúdios
            </span>
          </div>
        </div>

        {/* Proposta de Valor Concreta (Fatos Oficiais) */}
        <div
          style={{
            transform: `scale(${propSpring}) translateY(${interpolate(propSpring, [0, 1], [30, 0])}px)`,
            opacity: interpolate(propSpring, [0, 1], [0, 1]),
            width: '100%',
            maxWidth: 880,
            padding: '30px 36px',
            borderRadius: 28,
            background: 'rgba(31, 41, 55, 0.90)',
            border: '2px solid rgba(245, 158, 11, 0.35)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7)',
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                backgroundColor: '#10B981',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <span
              style={{
                fontFamily,
                fontSize: 34,
                fontWeight: 700,
                color: '#FFFFFF',
              }}
            >
              Agendamentos automáticos 24h
            </span>
          </div>

          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                backgroundColor: '#10B981',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <span
              style={{
                fontFamily,
                fontSize: 34,
                fontWeight: 700,
                color: '#FFFFFF',
              }}
            >
              Sem conflito e sem duplo agendamento
            </span>
          </div>
        </div>

        {/* Botão de CTA Pulsante & Brilho Sweep */}
        <div
          style={{
            transform: `scale(${btnSpring * (1 + btnPulse)}) translateY(${interpolate(btnSpring, [0, 1], [30, 0])}px)`,
            opacity: interpolate(btnSpring, [0, 1], [0, 1]),
            width: '100%',
            maxWidth: 880,
            marginTop: 15,
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              padding: '28px 0',
              borderRadius: 28,
              background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
              boxShadow:
                '0 15px 45px rgba(245, 158, 11, 0.55), 0 0 25px rgba(245, 158, 11, 0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 18,
              overflow: 'hidden',
            }}
          >
            {/* Shimmer / Sweep de Luz */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: `${sweepPos}%`,
                width: '60px',
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.45) 50%, transparent 100%)',
                transform: 'skewX(-25deg)',
                pointerEvents: 'none',
              }}
            />

            <span
              style={{
                fontFamily,
                fontSize: 50,
                fontWeight: 900,
                color: '#121216',
                letterSpacing: 1,
                textTransform: 'uppercase',
              }}
            >
              Chame no Direct
            </span>

            {/* Seta indicativa animada */}
            <svg
              width="44"
              height="44"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#121216"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                transform: `translateX(${Math.sin(frame * 0.25) * 6}px)`,
              }}
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </div>
        </div>

        {/* Handle Oficial (@inovareagenda) */}
        <div
          style={{
            transform: `scale(${arrobaSpring})`,
            opacity: interpolate(arrobaSpring, [0, 1], [0, 1]),
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '12px 28px',
            borderRadius: 999,
            background: 'rgba(31, 41, 55, 0.85)',
            border: '1.5px solid rgba(255, 255, 255, 0.15)',
          }}
        >
          {/* Ícone Instagram / Direct */}
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
          <span
            style={{
              fontFamily,
              fontSize: 36,
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: 1,
            }}
          >
            @inovareagenda
          </span>
        </div>
      </div>
    </div>
  );
};
