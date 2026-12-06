import React from 'react';
import {useCurrentFrame, useVideoConfig, interpolate, spring, staticFile, Img} from 'remotion';
import {BRIEFING, FONT} from './constants';

export const Cena0: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Movimento contínuo de câmera desde o frame 0 (push-in dinâmico)
  const scale = interpolate(frame, [0, 131], [1.06, 1.20], {
    extrapolateRight: 'clamp',
  });
  const panY = interpolate(frame, [0, 131], [0, -22], {
    extrapolateRight: 'clamp',
  });

  // Entrada imediata do badge e card
  const badgeSpring = spring({
    frame,
    fps,
    config: {damping: 12, mass: 0.7},
  });

  const cardSpring = spring({
    frame,
    fps,
    config: {damping: 13, mass: 0.75},
  });

  // Pop sincronizado na palavra ERRO quando falada aos 1.27s (frame ~38)
  const erroSpring = spring({
    frame: frame - 36,
    fps,
    config: {damping: 8, mass: 0.6},
  });
  const erroPop = frame >= 36 ? 1.0 + (erroSpring - 1) * 0.16 + Math.sin((frame - 36) / 5) * 0.025 : 1.0;

  // Destaque complementar aos 2.0s (frame 60) sem redundância
  const dicaSpring = spring({
    frame: frame - 60,
    fps,
    config: {damping: 11, mass: 0.8},
  });

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        fontFamily: FONT,
      }}
    >
      {/* Background com garçom à direita e x=0 totalmente preenchido (sem coluna vazia!) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
        }}
      >
        <Img
          src={staticFile('img_0.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '68% center',
            transform: `scale(${scale}) translateY(${panY}px)`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(90deg, rgba(15,2,6,0.94) 0%, rgba(35,5,12,0.82) 48%, rgba(15,2,6,0.22) 78%, rgba(15,2,6,0.72) 100%)',
          }}
        />
      </div>

      {/* Rótulo Topo: DÚVIDA DO CLIENTE (Safe zone: y = 175) */}
      <div
        style={{
          position: 'absolute',
          top: 175,
          left: 70,
          transform: `scale(${badgeSpring})`,
          opacity: badgeSpring,
          zIndex: 10,
        }}
      >
        <div
          style={{
            background: 'rgba(20, 3, 7, 0.95)',
            border: `2px solid ${BRIEFING.cores.marca}`,
            borderRadius: 24,
            padding: '10px 26px',
            boxShadow: `0 8px 24px rgba(225, 29, 72, 0.45)`,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <span style={{fontSize: 32}}>❓</span>
          <span
            style={{
              fontSize: 34,
              fontWeight: 800,
              color: BRIEFING.cores.apoio,
              letterSpacing: 1.5,
              textTransform: 'uppercase',
            }}
          >
            Dúvida do Cliente
          </span>
        </div>
      </div>

      {/* Card Lateral Esquerdo de Pergunta (x: 70 a 590, largura 520px) */}
      {/* Garçom na faixa x > 640 — 100% livre e visível */}
      <div
        style={{
          position: 'absolute',
          top: 340,
          left: 70,
          width: 530,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          transform: `scale(${cardSpring}) translateY(${(1 - cardSpring) * 20}px)`,
          opacity: cardSpring,
          zIndex: 10,
        }}
      >
        <div
          style={{
            background: 'rgba(20, 3, 7, 0.95)',
            border: `2.5px solid ${BRIEFING.cores.marca}`,
            borderRadius: 28,
            padding: '28px 32px',
            boxShadow: '0 16px 45px rgba(0, 0, 0, 0.85), 0 0 25px rgba(225, 29, 72, 0.35)',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          <div
            style={{
              fontSize: 34,
              fontWeight: 800,
              color: BRIEFING.cores.apoio,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <span>💬</span>
            <span>Pergunta frequente:</span>
          </div>

          {/* Pergunta completa diagramada sem lacunas nem frases truncadas */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div
              style={{
                fontSize: 44,
                fontWeight: 800,
                color: '#FFFFFF',
                lineHeight: 1.2,
              }}
            >
              Ajuda a diminuir
            </div>

            {/* Destaque imediato na dor (ERRO) desde o frame 0 */}
            <div
              style={{
                alignSelf: 'flex-start',
                background: BRIEFING.cores.marca,
                padding: '10px 32px',
                borderRadius: 18,
                boxShadow: `0 10px 28px rgba(225, 29, 72, 0.75)`,
                transform: `scale(${erroPop}) rotate(-2deg)`,
                transformOrigin: 'left center',
              }}
            >
              <span
                style={{
                  fontSize: 50,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  letterSpacing: 2,
                  textTransform: 'uppercase',
                }}
              >
                ERRO
              </span>
            </div>

            <div
              style={{
                fontSize: 40,
                fontWeight: 700,
                color: '#F1F5F9',
                lineHeight: 1.25,
              }}
            >
              na hora de anotar o pedido?
            </div>
          </div>
        </div>

        {/* Tag complementar de benefício aos 2.0s (sem redundância de pergunta com a de cima!) */}
        {frame >= 60 && (
          <div
            style={{
              transform: `scale(${dicaSpring})`,
              opacity: Math.min(1, dicaSpring),
              background: 'rgba(20, 3, 7, 0.95)',
              border: `2px solid ${BRIEFING.cores.apoio}`,
              borderRadius: 20,
              padding: '12px 24px',
              boxShadow: '0 8px 25px rgba(250, 204, 21, 0.35)',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <span style={{fontSize: 34}}>💡</span>
            <span
              style={{
                fontSize: 34,
                fontWeight: 900,
                color: BRIEFING.cores.apoio,
                textTransform: 'uppercase',
              }}
            >
              Evite prejuízos na cozinha
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
