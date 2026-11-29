import React from 'react';
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {THEME} from './types';

interface Props {
  fontFamily: string;
}

export const Cena4_CartaoFinal: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Zoom contínuo e pan na foto de fundo para manter movimento constante
  const zoom = interpolate(frame, [0, 120], [1.02, 1.18], {
    extrapolateRight: 'clamp',
  });
  const panY = interpolate(frame, [0, 120], [0, -40], {
    extrapolateRight: 'clamp',
  });

  // Entradas em cascata (staggered) nos primeiros 0.5s para que em q13 tudo já esteja visível
  const badgeSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  const marcaSpring = spring({
    frame: frame - 2,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // Bloco unificado de valor e preço entra aos ~0.17s (frame 5)
  const heroCardSpring = spring({
    frame: frame - 5,
    fps,
    config: {damping: 13, stiffness: 140},
  });

  // Botão CTA entra aos ~0.27s (frame 8)
  const ctaSpring = spring({
    frame: frame - 8,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  // Handle oficial @sintetizerisada entra aos ~0.37s (frame 11)
  const handleSpring = spring({
    frame: frame - 11,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // Texto de apoio entra aos ~0.47s (frame 14)
  const supportSpring = spring({
    frame: frame - 14,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // Micro-animações contínuas até o final do vídeo:
  // Pulso contínuo dinâmico no CTA (1.00 a 1.045)
  const ctaPulse = 1.0 + 0.045 * (0.5 + 0.5 * Math.sin(frame * 0.22));

  // Shimmer contínuo dinâmico varrendo por toda a extensão do botão
  const shimmerX = interpolate(frame % 38, [0, 38], [-260, 960]);

  // Flutuação contínua do card central para evitar estática
  const cardFloatY = Math.sin(frame * 0.12) * 10;

  // Brilho pulsante na sombra do CTA
  const ctaGlowAlpha = 0.40 + 0.25 * Math.sin(frame * 0.22);

  // Luz ambiente sutil pulsando no fundo
  const ambientPulse = 0.14 + 0.06 * Math.sin(frame * 0.14);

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
      {/* Fundo fotográfico com desfoque calibrado (12px para preservar dinamismo de movimento) */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          transform: `scale(${zoom}) translateY(${panY}px)`,
          transformOrigin: 'center center',
        }}
      >
        <Img
          src={staticFile('img_4.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'blur(12px) brightness(0.40)',
          }}
        />

        {/* Véu escuro da marca com ponto focal dinâmico */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at 50% 45%, rgba(255, 169, 77, ${ambientPulse}) 0%, rgba(15, 23, 42, 0.88) 45%, rgba(11, 13, 19, 0.98) 100%)`,
          }}
        />
      </div>

      {/* Selo Superior (y=175) */}
      <div
        style={{
          position: 'absolute',
          top: 175,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${interpolate(badgeSpring, [0, 1], [0.9, 1])})`,
          opacity: Math.min(1, badgeSpring * 2),
          zIndex: 40,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 24px',
            backgroundColor: THEME.cardBg,
            border: `1.5px solid ${THEME.marca}`,
            borderRadius: 24,
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.8)',
          }}
        >
          <span style={{fontSize: 32}}>⚡</span>
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: THEME.marca,
              textTransform: 'uppercase',
              letterSpacing: 1.2,
            }}
          >
            Automação de Horários com IA
          </span>
        </div>
      </div>

      {/* Bloco da Marca (y=255) */}
      {frame >= 2 && (
        <div
          style={{
            position: 'absolute',
            top: 255,
            left: 80,
            right: 80,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            transform: `scale(${interpolate(marcaSpring, [0, 1], [0.92, 1])})`,
            opacity: Math.min(1, marcaSpring * 2),
            zIndex: 40,
          }}
        >
          <div
            style={{
              fontFamily,
              fontSize: 74,
              fontWeight: 900,
              color: THEME.marca,
              textTransform: 'uppercase',
              letterSpacing: 2,
              textShadow: '0 6px 28px rgba(255, 169, 77, 0.45)',
            }}
          >
            Agenda IA
          </div>
        </div>
      )}

      {/* BLOCO UNIFICADO DE PROPOSTA DE VALOR & PREÇO (y=375 a 715) */}
      {/* Elimina a fragmentação em "slide empilhado", unindo dados de forma coesa e elegante */}
      {frame >= 5 && (
        <div
          style={{
            position: 'absolute',
            top: 375,
            left: 70,
            right: 70,
            display: 'flex',
            justifyContent: 'center',
            transform: `translateY(${cardFloatY}px) scale(${interpolate(heroCardSpring, [0, 1], [0.90, 1])})`,
            opacity: Math.min(1, heroCardSpring * 2),
            zIndex: 40,
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(15, 23, 42, 0.95)',
              border: '1.5px solid rgba(255, 169, 77, 0.35)',
              borderRadius: 28,
              padding: '26px 36px',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.9)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: 14,
              width: '100%',
              maxWidth: 920,
            }}
          >
            {/* Título da proposta */}
            <div
              style={{
                fontFamily,
                fontSize: 38,
                fontWeight: 900,
                color: THEME.textLight,
                lineHeight: 1.25,
                textTransform: 'uppercase',
                letterSpacing: 0.8,
              }}
            >
              Agendamentos automáticos com IA 24h
            </div>

            {/* Descrição dos fatos */}
            <div
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 600,
                color: '#CBD5E1',
                lineHeight: 1.35,
              }}
            >
              Direto no WhatsApp, sem conflito e sem duplo agendamento
            </div>

            {/* Divisor elegante */}
            <div
              style={{
                width: '80%',
                height: 1.5,
                backgroundColor: 'rgba(255, 255, 255, 0.12)',
                margin: '2px 0',
              }}
            />

            {/* Destaque de preço autorizado nos fatos */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                padding: '10px 24px',
                backgroundColor: 'rgba(255, 169, 77, 0.14)',
                border: `1.5px solid ${THEME.marca}`,
                borderRadius: 18,
              }}
            >
              <span style={{fontSize: 32}}>💎</span>
              <span
                style={{
                  fontFamily,
                  fontSize: 34,
                  fontWeight: 800,
                  color: THEME.textLight,
                }}
              >
                Trabalha 24 horas a partir de{' '}
                <strong style={{color: THEME.marca}}>R$ 199</strong>
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Botão de Ação CTA com Micro-Animação de Pulso e Shimmer Contínuo (y=770) */}
      {frame >= 8 && (
        <div
          style={{
            position: 'absolute',
            top: 770,
            left: 70,
            right: 70,
            display: 'flex',
            justifyContent: 'center',
            zIndex: 45,
            transform: `scale(${interpolate(ctaSpring, [0, 1], [0.88, 1]) * ctaPulse})`,
            opacity: Math.min(1, ctaSpring * 2),
          }}
        >
          <div
            style={{
              position: 'relative',
              overflow: 'hidden',
              width: '100%',
              maxWidth: 820,
              backgroundColor: THEME.marca,
              borderRadius: 28,
              padding: '24px 36px',
              boxShadow: `0 18px 50px rgba(255, 169, 77, ${ctaGlowAlpha})`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
            }}
          >
            {/* Efeito de brilho / shimmer contínuo varrendo por todo o botão */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                width: 220,
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.25) 20%, rgba(255, 255, 255, 0.85) 50%, rgba(255, 255, 255, 0.25) 80%, transparent 100%)',
                transform: `translateX(${shimmerX}px) skewX(-25deg)`,
                pointerEvents: 'none',
              }}
            />

            <span
              style={{
                fontFamily,
                fontSize: 48,
                fontWeight: 900,
                color: THEME.textoSobreMarca,
                textTransform: 'uppercase',
                letterSpacing: 1.5,
              }}
            >
              Chame no Direct
            </span>
            <span
              style={{
                fontSize: 48,
                fontWeight: 900,
                color: THEME.textoSobreMarca,
              }}
            >
              →
            </span>
          </div>
        </div>
      )}

      {/* Handle Oficial @sintetizerisada (y=980) */}
      {frame >= 11 && (
        <div
          style={{
            position: 'absolute',
            top: 980,
            left: 80,
            right: 80,
            display: 'flex',
            justifyContent: 'center',
            transform: `scale(${interpolate(handleSpring, [0, 1], [0.92, 1])})`,
            opacity: Math.min(1, handleSpring * 2),
            zIndex: 40,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 14,
              padding: '12px 34px',
              backgroundColor: 'rgba(15, 23, 42, 0.96)',
              border: '1.5px solid rgba(255, 255, 255, 0.20)',
              borderRadius: 22,
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.85)',
            }}
          >
            <span style={{fontSize: 34}}>📸</span>
            <span
              style={{
                fontFamily,
                fontSize: 38,
                fontWeight: 900,
                color: THEME.textLight,
                letterSpacing: 1,
              }}
            >
              @sintetizerisada
            </span>
          </div>
        </div>
      )}

      {/* Texto de Apoio no Rodapé com Alto Contraste e Linha Única sem Viúva (y=1120) */}
      {/* Fonte ampliada em 25% (38px), branco brilhante, sem quebra órfã */}
      {frame >= 14 && (
        <div
          style={{
            position: 'absolute',
            top: 1120,
            left: 60,
            right: 60,
            display: 'flex',
            justifyContent: 'center',
            transform: `scale(${interpolate(supportSpring, [0, 1], [0.92, 1])})`,
            opacity: Math.min(1, supportSpring * 2),
            zIndex: 40,
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(15, 23, 42, 0.88)',
              border: '1.5px solid rgba(255, 255, 255, 0.18)',
              borderRadius: 20,
              padding: '10px 30px',
              boxShadow: '0 6px 20px rgba(0, 0, 0, 0.75)',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 38,
                fontWeight: 800,
                color: '#FFFFFF',
                textAlign: 'center',
                letterSpacing: 0.5,
                whiteSpace: 'nowrap',
              }}
            >
              Envie uma mensagem e teste na prática
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
