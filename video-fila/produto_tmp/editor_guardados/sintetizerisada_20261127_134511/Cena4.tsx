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

export const Cena4: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Movimento de câmera contínuo no fundo (push-in suave)
  const bgScale = interpolate(frame, [0, 120], [1.06, 1.20], {
    extrapolateRight: 'clamp',
  });

  // Entradas em mola imediatas desde o primeiro quadro da cena final
  const headerEntrance = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  const subtitleEntrance = spring({
    frame: frame - 1,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  const factsCardEntrance = spring({
    frame: frame - 2,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // Stagger suave escalonado (fade + slide-up de 6 frames entre cada linha) na lista de tópicos
  const line1Spring = spring({
    frame: frame - 2,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  const line2Spring = spring({
    frame: frame - 8,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  const line3Spring = spring({
    frame: frame - 14,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // Pop dinâmico com scale no botão CTA aos ~0.7s (frame 20)
  const buttonSpring = spring({
    frame: frame - 20,
    fps,
    config: {damping: 11, stiffness: 160},
  });

  // Handle com entrada imediata e escala em mola (100% visível desde frame 0)
  const handleScale = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // Pulso do botão CTA (scale 1.00 a 1.07 com spring oscilante)
  const buttonPulse = 1 + Math.sin(frame * 0.16) * 0.045;

  // Feixe de luz passando sobre o botão
  const shimmerTranslate = interpolate(frame % 55, [10, 40], [-100, 220], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Partículas de luz flutuantes subindo
  const particle1Y = interpolate(frame, [0, 120], [1600, 300]);
  const particle2Y = interpolate(frame, [0, 120], [1800, 500]);
  const particle3Y = interpolate(frame, [0, 120], [1700, 400]);

  return (
    <AbsoluteFill style={{backgroundColor: '#0B0D13', overflow: 'hidden', zIndex: 50}}>
      {/* Imagem de Fundo com Zoom e Desfoque */}
      <AbsoluteFill
        style={{
          transform: `scale(${bgScale})`,
          transformOrigin: 'center center',
        }}
      >
        <Img
          src={staticFile('img_4.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'blur(15px) brightness(0.38)',
          }}
        />
      </AbsoluteFill>

      {/* Véu Escuro com Vinheta Profunda para Contraste 100% */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(31, 41, 55, 0.45) 0%, rgba(11, 13, 19, 0.96) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Partículas de Brilho Dinâmicas */}
      <div
        style={{
          position: 'absolute',
          left: 160,
          top: particle1Y,
          width: 8,
          height: 8,
          borderRadius: '50%',
          backgroundColor: '#FFA94D',
          boxShadow: '0 0 16px #FFA94D',
          opacity: 0.65,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 880,
          top: particle2Y,
          width: 10,
          height: 10,
          borderRadius: '50%',
          backgroundColor: '#FFA94D',
          boxShadow: '0 0 20px #FFA94D',
          opacity: 0.55,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 540,
          top: particle3Y,
          width: 6,
          height: 6,
          borderRadius: '50%',
          backgroundColor: '#FFFFFF',
          boxShadow: '0 0 14px #FFFFFF',
          opacity: 0.45,
        }}
      />

      {/* Conteúdo Perfeitamente Distribuído na Safe Zone Vertical (y: 270 a ~1180) */}
      <div
        style={{
          position: 'absolute',
          top: 270,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          zIndex: 40,
        }}
      >
        {/* Tag Superior */}
        <div
          style={{
            opacity: headerEntrance,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 24px',
            backgroundColor: '#0F172A',
            border: '1.5px solid rgba(255, 169, 77, 0.45)',
            borderRadius: 999,
            marginBottom: 24,
            boxShadow: '0 6px 20px rgba(0,0,0,0.6)',
          }}
        >
          <span style={{fontSize: 24}}>⚡</span>
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: '#FFA94D',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}
          >
            Automação de Agendamentos
          </span>
        </div>

        {/* Bloco 1: Logotipo e Marca */}
        <div
          style={{
            opacity: headerEntrance,
            transform: `scale(${0.9 + headerEntrance * 0.1})`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
            marginBottom: 22,
          }}
        >
          <div
            style={{
              width: 105,
              height: 105,
              borderRadius: 28,
              backgroundColor: '#1E293B',
              border: '2.5px solid #FFA94D',
              boxShadow: '0 12px 35px rgba(255, 169, 77, 0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg
              width="58"
              height="58"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FFA94D"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
              <polyline points="9 16 12 19 16 14" />
            </svg>
          </div>

          <span
            style={{
              fontFamily,
              fontSize: 76,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              textShadow: '0 6px 20px rgba(0,0,0,0.95)',
            }}
          >
            Agenda <span style={{color: '#FFA94D'}}>IA</span>
          </span>
        </div>

        {/* Bloco 2: Frase de Proposta de Valor */}
        <div
          style={{
            opacity: subtitleEntrance,
            transform: `translateY(${(1 - subtitleEntrance) * 20}px)`,
            maxWidth: 860,
            marginBottom: 36,
          }}
        >
          <span
            style={{
              fontFamily,
              fontSize: 38,
              fontWeight: 700,
              color: '#F1F5F9',
              lineHeight: 1.3,
              textWrap: 'balance',
              textShadow: '0 4px 12px rgba(0,0,0,0.85)',
            }}
          >
            Agendamentos automáticos direto no WhatsApp
          </span>
        </div>

        {/* Bloco 3: Card com Fatos Autorizados e Entrada Escalonada (Stagger) */}
        <div
          style={{
            opacity: factsCardEntrance,
            transform: `translateY(${(1 - factsCardEntrance) * 20}px)`,
            width: '100%',
            maxWidth: 880,
            backgroundColor: '#0B0F19',
            border: '1.5px solid rgba(255, 255, 255, 0.14)',
            borderRadius: 24,
            padding: '22px 30px',
            boxShadow: '0 12px 35px rgba(0, 0, 0, 0.85)',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            marginBottom: 44,
          }}
        >
          {/* Linha 1 */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              opacity: line1Spring,
              transform: `translateY(${(1 - line1Spring) * 14}px)`,
            }}
          >
            <span style={{fontSize: 34, color: '#34D399', fontWeight: 900}}>✓</span>
            <span
              style={{
                fontFamily,
                fontSize: 34,
                fontWeight: 700,
                color: '#FFFFFF',
              }}
            >
              Sem duplo agendamento no WhatsApp
            </span>
          </div>

          {/* Linha 2 */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              opacity: line2Spring,
              transform: `translateY(${(1 - line2Spring) * 14}px)`,
            }}
          >
            <span style={{fontSize: 34, color: '#FFA94D', fontWeight: 900}}>⚡</span>
            <span
              style={{
                fontFamily,
                fontSize: 34,
                fontWeight: 700,
                color: '#FFA94D',
              }}
            >
              A partir de R$ 199/mês (recepção humana R$ 2.500)
            </span>
          </div>

          {/* Linha 3 */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              opacity: line3Spring,
              transform: `translateY(${(1 - line3Spring) * 14}px)`,
            }}
          >
            <span style={{fontSize: 34, color: '#38BDF8', fontWeight: 900}}>✓</span>
            <span
              style={{
                fontFamily,
                fontSize: 34,
                fontWeight: 700,
                color: '#FFFFFF',
              }}
            >
              Atendimento automático 24 horas
            </span>
          </div>
        </div>

        {/* Bloco 4: Botão de CTA Gigante com Pop Scale */}
        <div
          style={{
            opacity: buttonSpring,
            transform: `scale(${buttonSpring * buttonPulse})`,
            marginBottom: 36,
            position: 'relative',
          }}
        >
          <div
            style={{
              backgroundColor: '#FFA94D',
              padding: '24px 70px',
              borderRadius: 999,
              boxShadow:
                '0 14px 40px rgba(255, 169, 77, 0.55), 0 0 30px rgba(255, 169, 77, 0.35)',
              border: '3px solid #FFFFFF',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            {/* Feixe de brilho sutil */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                width: 60,
                background:
                  'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
                transform: `translateX(${shimmerTranslate}%) skewX(-25deg)`,
                pointerEvents: 'none',
              }}
            />

            <span
              style={{
                fontFamily,
                fontSize: 48,
                fontWeight: 900,
                color: '#1F2937',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                display: 'flex',
                alignItems: 'center',
                gap: 16,
              }}
            >
              Chame no Direct
              <span style={{fontSize: 44}}>➔</span>
            </span>
          </div>
        </div>

        {/* Bloco 5: @Handle Oficial e Apoio (100% de Opacidade e Contraste Imediato desde Frame 0) */}
        <div
          style={{
            opacity: 1,
            transform: `scale(${0.96 + handleScale * 0.04})`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <div
            style={{
              backgroundColor: '#0F172A',
              border: '2.5px solid #FFA94D',
              padding: '14px 42px',
              borderRadius: 22,
              boxShadow:
                '0 10px 30px rgba(0, 0, 0, 0.95), 0 0 20px rgba(255, 169, 77, 0.35)',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 42,
                fontWeight: 800,
                color: '#FFFFFF',
                letterSpacing: '0.02em',
              }}
            >
              @sintetizerisada
            </span>
          </div>

          <span
            style={{
              fontFamily,
              fontSize: 34,
              fontWeight: 700,
              color: '#FFFFFF',
              textShadow: '0 2px 10px rgba(0,0,0,0.8)',
            }}
          >
            Automatize seus agendamentos agora mesmo
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
