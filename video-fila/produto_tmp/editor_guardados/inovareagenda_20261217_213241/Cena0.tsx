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

export const Cena0: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const time = frame / fps;

  // Movimento de câmera contínuo (Ken Burns dinâmico > 12%)
  const bgScale = interpolate(frame, [0, 142], [1.02, 1.15], {
    extrapolateRight: 'clamp',
  });
  const bgTranslateY = interpolate(frame, [0, 142], [0, -25], {
    extrapolateRight: 'clamp',
  });

  // Entrada do Badge superior (0.15s)
  const badgeSpring = spring({
    frame: frame - 4,
    fps,
    config: {damping: 12, mass: 0.6, stiffness: 140},
  });

  // Palavra 1 & 2: "CLIENTE MUDA" (~0.3s a 1.0s)
  const p1Spring = spring({
    frame: frame - 9,
    fps,
    config: {damping: 12, mass: 0.7, stiffness: 150},
  });

  // Palavra 3 & 4: "O HORÁRIO" (~1.1s a 1.5s)
  const p2Spring = spring({
    frame: frame - 32,
    fps,
    config: {damping: 11, mass: 0.7, stiffness: 160},
  });

  // Palavra 5+: "EM CIMA DA HORA?" (~1.6s a 2.4s)
  const p3Spring = spring({
    frame: frame - 48,
    fps,
    config: {damping: 10, mass: 0.8, stiffness: 170},
  });

  // Card do problema / relógio com alerta (~1.8s / frame 54)
  const cardSpring = spring({
    frame: frame - 54,
    fps,
    config: {damping: 13, mass: 0.9, stiffness: 120},
  });

  // Selo do gancho fixo (~2.5s / frame 75)
  const seloSpring = spring({
    frame: frame - 75,
    fps,
    config: {damping: 12, mass: 0.7, stiffness: 130},
  });

  // Pulso do alerta de urgência (após 1.8s)
  const alertPulse = Math.sin((frame - 54) * 0.25) * 0.06;

  // Zoom-in sutil dinâmico na tipografia principal do gancho (pulso de atenção nos primeiros 2s)
  const hookZoom = 1 + Math.sin(frame * 0.15) * 0.04;
  // Ícone de notificação do WhatsApp piscando / escalando
  const whatsPulse = 1 + Math.sin(frame * 0.3) * 0.12;

  // Rotação sutil do relógio
  const clockRotate = interpolate(frame, [54, 142], [0, 45], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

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
      {/* Imagem de Fundo com Ken Burns */}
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
          src={staticFile('img_0.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.40) contrast(1.15)',
          }}
        />
      </div>

      {/* Véu com gradiente e luz volumétrica dourada */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 35%, rgba(245, 158, 11, 0.18) 0%, rgba(15, 23, 42, 0.75) 55%, rgba(11, 13, 19, 0.96) 95%)',
          pointerEvents: 'none',
        }}
      />

      {/* Grid sutil de tecnologia no fundo */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(245, 158, 11, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(245, 158, 11, 0.05) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          opacity: 0.6,
          pointerEvents: 'none',
        }}
      />

      {/* Conteúdo da Cena — Safe Zone (y=150 a y=1380) */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 170,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* Badge Superior de Contexto */}
        <div
          style={{
            transform: `scale(${badgeSpring})`,
            opacity: interpolate(badgeSpring, [0, 1], [0, 1]),
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '12px 28px',
            borderRadius: 999,
            background: 'rgba(31, 41, 55, 0.90)',
            border: '2px solid rgba(245, 158, 11, 0.5)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)',
            marginBottom: 36,
          }}
        >
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              backgroundColor: '#EF4444',
              boxShadow: '0 0 12px #EF4444',
            }}
          />
          <span
            style={{
              fontFamily,
              fontSize: 34,
              fontWeight: 800,
              color: '#F3F4F6',
              letterSpacing: 2,
              textTransform: 'uppercase',
            }}
          >
            Atenção Estúdios
          </span>
        </div>

        {/* Bloco de Título Cinético Gancho (Dor imediata nos primeiros 2s com zoom dinâmico e ícone piscando) */}
        <div
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 18,
            marginTop: 10,
            transform: `scale(${hookZoom})`,
            transformOrigin: 'center center',
          }}
        >
          {/* Ícone decorativo de alerta de notificação piscando */}
          <div
            style={{
              transform: `scale(${whatsPulse})`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 70,
              height: 70,
              borderRadius: '50%',
              background: 'rgba(245, 158, 11, 0.2)',
              border: '2px solid #F59E0B',
              boxShadow: '0 0 25px rgba(245, 158, 11, 0.5)',
              marginBottom: 4,
            }}
          >
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </div>
          {/* Linha 1: CLIENTE MUDA */}
          <div
            style={{
              transform: `scale(${p1Spring}) translateY(${interpolate(p1Spring, [0, 1], [40, 0])}px)`,
              opacity: interpolate(p1Spring, [0, 1], [0, 1]),
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 68,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: -1,
                textTransform: 'uppercase',
                textShadow: '0 6px 20px rgba(0,0,0,0.9)',
              }}
            >
              Cliente muda
            </span>
          </div>

          {/* Linha 2: O HORÁRIO (destaque marca-texto dourado) */}
          <div
            style={{
              transform: `scale(${p2Spring}) translateY(${interpolate(p2Spring, [0, 1], [40, 0])}px)`,
              opacity: interpolate(p2Spring, [0, 1], [0, 1]),
              background: '#F59E0B',
              padding: '8px 28px',
              borderRadius: 18,
              boxShadow: '0 10px 30px rgba(245, 158, 11, 0.45)',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 78,
                fontWeight: 900,
                color: '#121216',
                letterSpacing: -1,
                textTransform: 'uppercase',
              }}
            >
              O Horário
            </span>
          </div>

          {/* Linha 3: EM CIMA DA HORA? */}
          <div
            style={{
              transform: `scale(${p3Spring}) translateY(${interpolate(p3Spring, [0, 1], [40, 0])}px)`,
              opacity: interpolate(p3Spring, [0, 1], [0, 1]),
              textAlign: 'center',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 82,
                fontWeight: 900,
                color: '#EF4444',
                letterSpacing: -1,
                textTransform: 'uppercase',
                textShadow: '0 8px 25px rgba(239, 68, 68, 0.4)',
              }}
            >
              Em cima da hora?
            </span>
          </div>
        </div>

        {/* Card Ilustrativo do Conflito / Notificação de Cancelamento */}
        <div
          style={{
            transform: `scale(${cardSpring + (cardSpring >= 0.99 ? alertPulse : 0)}) translateY(${interpolate(cardSpring, [0, 1], [60, 0])}px)`,
            opacity: interpolate(cardSpring, [0, 1], [0, 1]),
            width: '100%',
            maxWidth: 880,
            marginTop: 48,
            padding: '28px 32px',
            borderRadius: 28,
            background: 'rgba(17, 24, 39, 0.94)',
            border: '2px solid rgba(239, 68, 68, 0.4)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.8)',
            display: 'flex',
            alignItems: 'center',
            gap: 24,
          }}
        >
          {/* Ícone de Relógio com Rotação */}
          <div
            style={{
              width: 90,
              height: 90,
              borderRadius: 24,
              backgroundColor: 'rgba(239, 68, 68, 0.15)',
              border: '2px solid rgba(239, 68, 68, 0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <svg
              width="52"
              height="52"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#EF4444"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{transform: `rotate(${clockRotate}deg)`}}
            >
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>

          <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <span
                style={{
                  fontFamily,
                  fontSize: 34,
                  fontWeight: 900,
                  color: '#FFFFFF',
                }}
              >
                Horário 15:00 desmarcado
              </span>
            </div>
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 600,
                color: '#9CA3AF',
                textWrap: 'balance',
              }}
            >
              "Preciso trocar pra amanhã com urgência!"
            </span>
          </div>
        </div>

        {/* Selo Fixo: Gancho Tela (Reagendamento automático no WhatsApp) */}
        <div
          style={{
            transform: `scale(${seloSpring}) translateY(${interpolate(seloSpring, [0, 1], [30, 0])}px)`,
            opacity: interpolate(seloSpring, [0, 1], [0, 1]),
            marginTop: 40,
            padding: '14px 32px',
            borderRadius: 20,
            background: 'rgba(245, 158, 11, 0.15)',
            border: '2px solid #F59E0B',
            boxShadow: '0 8px 30px rgba(245, 158, 11, 0.3)',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
          }}
        >
          {/* Ícone de Raio / IA */}
          <svg
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="#F59E0B"
            stroke="#F59E0B"
            strokeWidth="1"
          >
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
          <span
            style={{
              fontFamily,
              fontSize: 34,
              fontWeight: 800,
              color: '#FBBF24',
              letterSpacing: 0.5,
              textWrap: 'balance',
              textAlign: 'center',
            }}
          >
            Reagendamento automático no WhatsApp
          </span>
        </div>
      </div>
    </div>
  );
};
