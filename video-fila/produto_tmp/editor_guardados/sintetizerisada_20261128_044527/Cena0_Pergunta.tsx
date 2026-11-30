import React from 'react';
import {
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Img,
} from 'remotion';
import {THEME} from './types';

interface Props {
  fontFamily: string;
}

export const Cena0_Pergunta: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Movimento lento e contínuo de aproximação (Ken Burns 1.00 para 1.08)
  const zoom = interpolate(frame, [0, 149], [1.00, 1.08], {
    extrapolateRight: 'clamp',
  });
  const panY = interpolate(frame, [0, 149], [0, -22], {
    extrapolateRight: 'clamp',
  });

  // Gancho superior: entra no frame 0
  const ganchoSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  // Título completo aparece no frame 0 sem corte
  const titleSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 130},
  });

  // Balões de colisão nos primeiros 0.8s
  const card1Spring = spring({
    frame: frame - 6, // ~0.20s
    fps,
    config: {damping: 12, stiffness: 130},
  });
  const card2Spring = spring({
    frame: frame - 18, // ~0.60s
    fps,
    config: {damping: 12, stiffness: 130},
  });

  // Micro-animação contínua flutuante nos balões de conversa
  const float1 = Math.sin(frame * 0.12) * 6;
  const float2 = Math.sin(frame * 0.12 + 1.8) * 6;

  // Alerta principal sincronizado com o áudio ("E VOCÊ PERDE A VEZ?") aos ~2.3s (frame 69)
  const dorSpring = spring({
    frame: frame - 69,
    fps,
    config: {damping: 12, stiffness: 150},
  });

  // Leve tremor no impacto do alerta
  const tremor =
    frame >= 69 && frame < 86
      ? Math.sin((frame - 69) * 1.8) * Math.max(0, 8 - (frame - 69) * 0.45)
      : 0;

  // Pulso contínuo dinâmico no card de dor
  const dorPulse = 1 + 0.035 * Math.sin((frame - 69) * 0.22);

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
      {/* Imagem de fundo com push-in cinematográfico */}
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
          src={staticFile('img_0.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
        {/* Véu protetor de alto contraste */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(11, 13, 19, 0.88) 0%, rgba(15, 23, 42, 0.72) 40%, rgba(11, 13, 19, 0.94) 100%)',
          }}
        />
      </div>

      {/* Gancho / Badge do topo (y=175) */}
      <div
        style={{
          position: 'absolute',
          top: 175,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${ganchoSpring})`,
          opacity: Math.min(1, ganchoSpring),
          zIndex: 40,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 24px',
            backgroundColor: THEME.cardBg,
            border: `1.5px solid ${THEME.marca}`,
            borderRadius: 30,
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.7)',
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
            Horário Concorrido Sem Confusão
          </span>
        </div>
      </div>

      {/* Título Cinético Pergunta (y=275) — Título completo no frame 0 */}
      <div
        style={{
          position: 'absolute',
          top: 275,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
          transform: `scale(${Math.min(1, titleSpring)})`,
          opacity: Math.min(1, titleSpring),
          zIndex: 40,
        }}
      >
        {/* Linha 1 */}
        <div
          style={{
            backgroundColor: 'rgba(11, 13, 19, 0.94)',
            border: `1.5px solid ${THEME.cardBorder}`,
            borderRadius: 20,
            padding: '12px 32px',
            boxShadow: '0 12px 30px rgba(0, 0, 0, 0.8)',
          }}
        >
          <span
            style={{
              fontFamily,
              fontSize: 52,
              fontWeight: 900,
              color: THEME.textLight,
              textTransform: 'uppercase',
              letterSpacing: 1,
            }}
          >
            Dois clientes querem
          </span>
        </div>

        {/* Linha 2 destacada */}
        <div
          style={{
            backgroundColor: THEME.marca,
            borderRadius: 20,
            padding: '12px 36px',
            boxShadow: '0 12px 35px rgba(255, 169, 77, 0.35)',
          }}
        >
          <span
            style={{
              fontFamily,
              fontSize: 56,
              fontWeight: 900,
              color: THEME.textoSobreMarca,
              textTransform: 'uppercase',
              letterSpacing: 1.5,
            }}
          >
            O mesmo horário?
          </span>
        </div>
      </div>

      {/* Simulação Visual: 2 Clientes disputando a vaga (y=540 a 960) */}
      <div
        style={{
          position: 'absolute',
          top: 540,
          left: 80,
          right: 80,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          zIndex: 35,
        }}
      >
        {/* Mensagem Cliente 1 — surge aos ~0.2s */}
        {frame >= 6 && (
          <div
            style={{
              alignSelf: 'flex-start',
              transform: `translateX(${(1 - Math.min(1, card1Spring)) * -60}px) translateY(${float1}px) scale(${Math.min(1, card1Spring)})`,
              opacity: Math.min(1, card1Spring),
              backgroundColor: THEME.cardBg,
              border: `1.5px solid rgba(255, 255, 255, 0.16)`,
              borderRadius: 22,
              padding: '16px 26px',
              boxShadow: '0 12px 30px rgba(0,0,0,0.85)',
              maxWidth: 720,
            }}
          >
            <div
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 700,
                color: THEME.marca,
                marginBottom: 6,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <span>💬</span> Cliente 1 • 13:58
            </div>
            <div
              style={{
                fontFamily,
                fontSize: 36,
                fontWeight: 800,
                color: THEME.textLight,
              }}
            >
              &ldquo;Tem vaga hoje às 14h?&rdquo;
            </div>
          </div>
        )}

        {/* Mensagem Cliente 2 — surge aos ~0.6s */}
        {frame >= 18 && (
          <div
            style={{
              alignSelf: 'flex-end',
              transform: `translateX(${(1 - Math.min(1, card2Spring)) * 60}px) translateY(${float2}px) scale(${Math.min(1, card2Spring)})`,
              opacity: Math.min(1, card2Spring),
              backgroundColor: 'rgba(30, 41, 59, 0.96)',
              border: `1.5px solid ${THEME.marca}`,
              borderRadius: 22,
              padding: '16px 26px',
              boxShadow: '0 12px 30px rgba(0,0,0,0.85)',
              maxWidth: 720,
            }}
          >
            <div
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 700,
                color: '#CBD5E1',
                marginBottom: 6,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <span>💬</span> Cliente 2 • 13:58
            </div>
            <div
              style={{
                fontFamily,
                fontSize: 36,
                fontWeight: 800,
                color: THEME.textLight,
              }}
            >
              &ldquo;Quero agendar às 14h também!&rdquo;
            </div>
          </div>
        )}
      </div>

      {/* Alerta harmonizado com a fala: "E VOCÊ PERDE A VEZ?" (y=1040) */}
      {frame >= 69 && (
        <div
          style={{
            position: 'absolute',
            top: 1040,
            left: 60,
            right: 60,
            display: 'flex',
            justifyContent: 'center',
            transform: `scale(${Math.min(1, dorSpring) * dorPulse}) translateX(${tremor}px)`,
            opacity: Math.min(1, dorSpring),
            zIndex: 45,
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(220, 38, 38, 0.96)',
              border: '2px solid #EF4444',
              borderRadius: 22,
              padding: '16px 36px',
              boxShadow: '0 14px 40px rgba(239, 68, 68, 0.55)',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <span style={{fontSize: 36}}>🚨</span>
            <span
              style={{
                fontFamily,
                fontSize: 44,
                fontWeight: 900,
                color: '#FFFFFF',
                textTransform: 'uppercase',
                letterSpacing: 1.5,
              }}
            >
              E você perde a vez?
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
