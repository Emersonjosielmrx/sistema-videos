import React from 'react';
import {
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

  // Movimento contínuo de push-in no fundo até o último frame
  const bgScale = interpolate(frame, [0, 119], [1.05, 1.18], {
    extrapolateRight: 'clamp',
  });

  // Entrada com spring do logo e topo
  const logoSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  // Flutuação contínua suave no logo
  const logoFloat = Math.sin(frame * 0.08) * 6;

  // Entrada em cascata (staggered animation) com subida rápida (slide-up + fade)
  const pill1Spring = spring({
    frame: frame - 2,
    fps,
    config: {damping: 13, stiffness: 140},
  });
  const pill2Spring = spring({
    frame: frame - 6,
    fps,
    config: {damping: 13, stiffness: 140},
  });
  const pill3Spring = spring({
    frame: frame - 10,
    fps,
    config: {damping: 13, stiffness: 140},
  });

  // Entrada do botão CTA rápida aos ~0.5s (frame 14)
  const ctaSpring = spring({
    frame: frame - 14,
    fps,
    config: {damping: 13, stiffness: 135},
  });

  // Pulso ATIVO e contínuo no botão CTA para direcionar o olhar para conversão
  const ctaPulse = 1.0 + Math.sin(frame * 0.16) * 0.045;

  // Brilho dinâmico contínuo passando pelo botão
  const shimmerPos = interpolate(frame % 36, [0, 36], [-120, 240]);

  // Entrada do bloco @inovareagenda logo após o botão CTA (frame 18)
  const arrobaSpring = spring({
    frame: frame - 18,
    fps,
    config: {damping: 14, stiffness: 130},
  });

  // Variação de iluminação radial âmbar contínua
  const glowY = interpolate(frame, [0, 119], [25, 38]);
  const glowOpacity = interpolate(
    Math.sin(frame * 0.1),
    [-1, 1],
    [0.32, 0.48]
  );

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#0F172A',
        overflow: 'hidden',
      }}
    >
      {/* Imagem de fundo com zoom dinâmico contínuo */}
      <Img
        src={staticFile('img_4.jpg')}
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${bgScale})`,
          filter: 'brightness(0.72) saturate(1.35)',
        }}
      />

      {/* Iluminação radial âmbar com movimento contínuo */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 50% ${glowY}%, rgba(245, 158, 11, 0.38) 0%, rgba(15, 23, 42, 0.82) 60%, rgba(10, 15, 25, 0.96) 100%)`,
          opacity: glowOpacity,
          pointerEvents: 'none',
        }}
      />

      {/* Topo / Marca Principal (y=185 a 390) */}
      <div
        style={{
          position: 'absolute',
          top: 185,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          opacity: logoSpring,
          transform: `translateY(${(1 - logoSpring) * -25 + logoFloat}px)`,
        }}
      >
        {/* Ícone de Marca com Glow */}
        <div
          style={{
            width: 84,
            height: 84,
            borderRadius: 24,
            background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 46,
            boxShadow:
              '0 10px 28px rgba(245, 158, 11, 0.5), 0 0 20px rgba(245, 158, 11, 0.35)',
            marginBottom: 12,
          }}
        >
          📅
        </div>

        {/* Nome da Marca */}
        <span
          style={{
            fontFamily,
            fontSize: 58,
            fontWeight: 900,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            letterSpacing: 2,
            lineHeight: 1.1,
            textShadow: '0 4px 20px rgba(0,0,0,0.95)',
          }}
        >
          INOVARE AGENDA
        </span>

        {/* Frase de Posicionamento */}
        <span
          style={{
            fontFamily,
            fontSize: 32,
            fontWeight: 700,
            color: '#FDE68A',
            marginTop: 8,
            letterSpacing: 0.5,
          }}
        >
          Agenda Inteligente com IA no WhatsApp
        </span>
      </div>

      {/* Benefícios com Entrada em Cascata (y=410 a 690) */}
      <div
        style={{
          position: 'absolute',
          top: 410,
          left: 80,
          right: 80,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          alignItems: 'center',
        }}
      >
        {/* Chip 1: 24h no WhatsApp (entra frame 2) */}
        {frame >= 2 && (
          <div
            style={{
              width: '100%',
              opacity: pill1Spring,
              transform: `scale(${interpolate(pill1Spring, [0, 1], [0.9, 1])}) translateY(${(1 - pill1Spring) * 20}px)`,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: '14px 24px',
                borderRadius: 18,
                backgroundColor: 'rgba(15, 23, 42, 0.95)',
                border: '1.5px solid rgba(245, 158, 11, 0.45)',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.7)',
              }}
            >
              <span style={{fontSize: 32}}>⚡</span>
              <span
                style={{
                  fontFamily,
                  fontSize: 34,
                  fontWeight: 800,
                  color: '#F8FAFC',
                }}
              >
                Agendamentos automáticos 24h
              </span>
            </div>
          </div>
        )}

        {/* Chip 2: Zero conflito (entra frame 6) */}
        {frame >= 6 && (
          <div
            style={{
              width: '100%',
              opacity: pill2Spring,
              transform: `scale(${interpolate(pill2Spring, [0, 1], [0.9, 1])}) translateY(${(1 - pill2Spring) * 20}px)`,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: '14px 24px',
                borderRadius: 18,
                backgroundColor: 'rgba(15, 23, 42, 0.95)',
                border: '1.5px solid rgba(34, 197, 94, 0.45)',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.7)',
              }}
            >
              <span style={{fontSize: 32}}>💬</span>
              <span
                style={{
                  fontFamily,
                  fontSize: 34,
                  fontWeight: 800,
                  color: '#F8FAFC',
                }}
              >
                Agenda, confirma e reagenda sozinha
              </span>
            </div>
          </div>
        )}

        {/* Chip 3: Preço a partir de R$ 199 (entra frame 10) */}
        {frame >= 10 && (
          <div
            style={{
              width: '100%',
              opacity: pill3Spring,
              transform: `scale(${interpolate(pill3Spring, [0, 1], [0.9, 1])}) translateY(${(1 - pill3Spring) * 20}px)`,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: '14px 24px',
                borderRadius: 18,
                backgroundColor: 'rgba(15, 23, 42, 0.95)',
                border: '1.5px solid rgba(245, 158, 11, 0.45)',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.7)',
              }}
            >
              <span style={{fontSize: 32}}>💰</span>
              <span
                style={{
                  fontFamily,
                  fontSize: 34,
                  fontWeight: 800,
                  color: '#FDE68A',
                }}
              >
                Planos a partir de R$ 199/mês
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Botão CTA Principal Pulsando Ativamente (y=715 a 835) */}
      {frame >= 14 && (
        <div
          style={{
            position: 'absolute',
            top: 715,
            left: 60,
            right: 60,
            display: 'flex',
            justifyContent: 'center',
            opacity: ctaSpring,
            transform: `scale(${interpolate(ctaSpring, [0, 1], [0.85, 1]) * ctaPulse})`,
          }}
        >
          <div
            style={{
              position: 'relative',
              overflow: 'hidden',
              width: '100%',
              maxWidth: 920,
              padding: '22px 36px',
              borderRadius: 26,
              background:
                'linear-gradient(135deg, #F59E0B 0%, #EA580C 100%)',
              boxShadow:
                '0 14px 40px rgba(245, 158, 11, 0.5), 0 4px 12px rgba(0, 0, 0, 0.8)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
            }}
          >
            {/* Brilho dinâmico passando pelo botão */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                width: 140,
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.45) 50%, transparent 100%)',
                transform: `translateX(${shimmerPos}%) skewX(-20deg)`,
                pointerEvents: 'none',
              }}
            />

            <span
              style={{
                fontFamily,
                fontSize: 46,
                fontWeight: 900,
                color: '#121216',
                textTransform: 'uppercase',
                letterSpacing: 2,
              }}
            >
              CHAME NO DIRECT ➔
            </span>
          </div>
        </div>
      )}

      {/* Perfil Oficial (@marca) — Subido para LOGO ABAIXO do CTA (y=870 a 1040), bem acima de y=1520! */}
      {frame >= 18 && (
        <div
          style={{
            position: 'absolute',
            top: 870,
            left: 60,
            right: 60,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
            opacity: arrobaSpring,
            transform: `scale(${interpolate(arrobaSpring, [0, 1], [0.9, 1])}) translateY(${(1 - arrobaSpring) * 15}px)`,
            zIndex: 20,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '14px 36px',
              borderRadius: 999,
              backgroundColor: 'rgba(15, 23, 42, 0.96)',
              border: '2px solid rgba(245, 158, 11, 0.6)',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.75)',
            }}
          >
            {/* Ícone Vetorial Oficial SVG do Instagram (substitui emoji de câmera) */}
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="2.2"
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
                fontSize: 42,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: 1,
              }}
            >
              @inovareagenda
            </span>
          </div>
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 600,
              color: '#94A3B8',
              letterSpacing: 0.5,
            }}
          >
            Envie uma mensagem e teste agora
          </span>
        </div>
      )}
    </div>
  );
};
