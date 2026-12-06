import React from 'react';
import {useCurrentFrame, useVideoConfig, interpolate, spring, staticFile, Img} from 'remotion';
import {BRIEFING, FONT} from './constants';

export const Cena3: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Movimento de câmera contínuo (Ken Burns push-in + pan) durante toda a cena 3
  const scale = interpolate(frame, [0, 219], [1.04, 1.15], {
    extrapolateRight: 'clamp',
  });
  const panX = interpolate(frame, [0, 219], [0, -18], {
    extrapolateRight: 'clamp',
  });
  const panY = interpolate(frame, [0, 219], [0, -20], {
    extrapolateRight: 'clamp',
  });

  // Entrada do Ticket Digital
  const ticketSpring = spring({
    frame,
    fps,
    config: {damping: 12, mass: 0.85},
  });

  // Carimbo "✓ PEDIDO CORRETO" aos ~20.8s (frame 75 da cena)
  const stampSpring = spring({
    frame: frame - 75,
    fps,
    config: {damping: 9, mass: 0.75},
  });

  // Badge da Cozinha aos ~22.6s (frame 120 da cena)
  const cozinhaSpring = spring({
    frame: frame - 120,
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
      {/* Background Cozinha Real com chef à direita e x=0 100% preenchido (sem coluna vazia!) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
        }}
      >
        <Img
          src={staticFile('img_3.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '62% center',
            transform: `scale(${scale}) translate(${panX}px, ${panY}px)`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(90deg, rgba(15,2,6,0.94) 0%, rgba(35,5,12,0.80) 50%, rgba(15,2,6,0.18) 78%, rgba(15,2,6,0.78) 100%)',
          }}
        />
      </div>

      {/* Rótulo Topo: O RESULTADO NA COZINHA (Safe zone: y = 175) */}
      <div
        style={{
          position: 'absolute',
          top: 175,
          left: 70,
          transform: `scale(${ticketSpring})`,
          zIndex: 10,
        }}
      >
        <div
          style={{
            background: 'rgba(16, 185, 129, 0.25)',
            border: '2px solid #10B981',
            borderRadius: 24,
            padding: '10px 26px',
            boxShadow: '0 8px 24px rgba(16, 185, 129, 0.35)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <span style={{fontSize: 32}}>✨</span>
          <span
            style={{
              fontSize: 34,
              fontWeight: 900,
              color: '#34D399',
              letterSpacing: 1.5,
              textTransform: 'uppercase',
            }}
          >
            O Resultado na Cozinha
          </span>
        </div>
      </div>

      {/* Comanda Digital WhatsApp na Lateral Esquerda (x: 70..600, largura 530px) */}
      {/* Chef trabalhando na cozinha à direita fica > 60% visível e 100% desobstruído! */}
      <div
        style={{
          position: 'absolute',
          top: 290,
          left: 70,
          width: 530,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          transform: `scale(${ticketSpring})`,
          zIndex: 10,
        }}
      >
        <div
          style={{
            background: 'rgba(18, 4, 8, 0.95)',
            border: '2.5px solid #10B981',
            borderRadius: 26,
            padding: '26px 28px',
            boxShadow: '0 18px 45px rgba(0, 0, 0, 0.85), 0 0 25px rgba(16, 185, 129, 0.25)',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            position: 'relative',
          }}
        >
          {/* Header da Comanda (SEM número inventado!) */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              borderBottom: '2px dashed rgba(255, 255, 255, 0.18)',
              paddingBottom: 12,
            }}
          >
            <div
              style={{
                fontSize: 34,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: 1,
              }}
            >
              🧾 COMANDA DIGITAL
            </div>
            <div style={{fontSize: 32, color: '#34D399', fontWeight: 700}}>
              Via WhatsApp • Confirmado
            </div>
          </div>

          {/* Itens Escolhidos com Checklist */}
          <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
            <div
              style={{
                background: 'rgba(255, 255, 255, 0.06)',
                borderRadius: 14,
                padding: '12px 16px',
              }}
            >
              <div style={{fontSize: 34, fontWeight: 800, color: '#FFFFFF'}}>
                1x Burger Artesanal
              </div>
              <div style={{fontSize: 32, color: '#A7F3D0', marginTop: 2, fontWeight: 600}}>
                ✔ Molho especial à parte
              </div>
              <div style={{fontSize: 32, color: '#FDE047', marginTop: 2, fontWeight: 600}}>
                ✔ Observação: Sem cebola
              </div>
            </div>

            <div
              style={{
                background: 'rgba(255, 255, 255, 0.06)',
                borderRadius: 14,
                padding: '12px 16px',
              }}
            >
              <div style={{fontSize: 34, fontWeight: 800, color: '#FFFFFF'}}>
                1x Batata Rústica
              </div>
              <div style={{fontSize: 32, color: '#A7F3D0', marginTop: 2, fontWeight: 600}}>
                ✔ Porção individual
              </div>
            </div>
          </div>

          {/* Carimbo de Confirmação Exata (SEM porcentagem inventada!) */}
          {frame >= 75 && (
            <div
              style={{
                alignSelf: 'flex-start',
                transform: `scale(${stampSpring}) rotate(-2deg)`,
                background: '#064E3B',
                border: '2.5px solid #34D399',
                borderRadius: 14,
                padding: '8px 18px',
                boxShadow: '0 6px 20px rgba(16, 185, 129, 0.5)',
              }}
            >
              <span
                style={{
                  fontSize: 32,
                  fontWeight: 900,
                  color: '#34D399',
                  letterSpacing: 1.5,
                  textTransform: 'uppercase',
                }}
              >
                ✓ PEDIDO CORRETO
              </span>
            </div>
          )}
        </div>

        {/* Card Benefício Cozinha (frame >= 120) na lateral esquerda */}
        {frame >= 120 && (
          <div
            style={{
              background: 'rgba(16, 185, 129, 0.25)',
              border: '2px solid #10B981',
              borderRadius: 20,
              padding: '16px 24px',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              transform: `scale(${cozinhaSpring})`,
            }}
          >
            <span style={{fontSize: 36}}>👨‍🍳</span>
            <div>
              <div style={{fontSize: 34, fontWeight: 900, color: '#FFFFFF'}}>
                FACILITA A COZINHA
              </div>
              <div style={{fontSize: 32, color: '#A7F3D0', fontWeight: 600}}>
                Zero confusão e produção ágil
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
