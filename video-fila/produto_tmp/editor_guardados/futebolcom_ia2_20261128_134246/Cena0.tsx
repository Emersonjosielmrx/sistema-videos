import React from 'react';
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {CORES, fontFamily} from './shared';

export const Cena0: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Corte inicial de B-roll nos primeiros 1.25s (frames 0 a 37): buffet de pratos no restaurante
  const isBrollPhase = frame < 38;

  // Movimento de câmera no B-roll (Ken Burns push-in enérgico)
  const brollScale = interpolate(frame, [0, 38], [1.06, 1.18], {
    extrapolateRight: 'clamp',
  });
  const brollTranslateY = interpolate(frame, [0, 38], [0, -25], {
    extrapolateRight: 'clamp',
  });

  // Movimento de câmera no apresentador (a partir do frame 38): enquadramento com respiro generoso
  const bgScale = interpolate(frame, [38, 145], [1.18, 1.25], {
    extrapolateRight: 'clamp',
  });
  const bgTranslateY = interpolate(frame, [38, 145], [125, 115], {
    extrapolateRight: 'clamp',
  });

  // Entrada do Badge do topo (frame 4)
  const badgeSpring = spring({
    frame: frame - 4,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  // Entrada Pergunta 1: "CANSADO DE FILA?" (~0.3s -> frame 9)
  const bloco1Spring = spring({
    frame: frame - 9,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  // Entrada Pergunta 2: "E DE PEDIDO BAGUNÇADO?" (~1.4s -> frame 42)
  const bloco2Spring = spring({
    frame: frame - 42,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  // Entrada Pergunta 3: "NA HORA DO ALMOÇO?" (~2.5s -> frame 75)
  const bloco3Spring = spring({
    frame: frame - 75,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  // Efeito de pulso sutil no destaque
  const pulse = Math.sin(frame * 0.18) * 0.03 + 1;

  // Transição de saída suave aos frames 135-145
  const exitOpacity = interpolate(frame, [135, 145], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        fontFamily,
        opacity: exitOpacity,
      }}
    >
      {/* 1. FASE DE GANCHO DINÂMICO (0 a 1.25s): B-Roll do prato executivo sendo servido */}
      {isBrollPhase ? (
        <div
          style={{
            position: 'absolute',
            inset: -40,
            transform: `scale(${brollScale}) translateY(${brollTranslateY}px)`,
          }}
        >
          <Img
            src={staticFile('prato_executivo.jpg')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '35% 30%',
            }}
          />
        </div>
      ) : (
        /* 2. FASE DO APRESENTADOR (a partir de 1.26s): Corte direto para o apresentador com cabelo 100% desobstruído */
        <div
          style={{
            position: 'absolute',
            inset: -40,
            transform: `scale(${bgScale}) translateY(${bgTranslateY}px)`,
            filter: 'brightness(1.02)',
          }}
        >
          <Img
            src={staticFile('bg_cena0.png')}
            style={{width: '100%', height: '100%', objectFit: 'cover'}}
          />
        </div>
      )}

      {/* Gradiente suave restrito apenas ao topo (y 0 a 330) para contraste cristalino do card */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 330,
          background:
            'linear-gradient(to bottom, rgba(15, 2, 5, 0.92) 0%, rgba(20, 3, 7, 0.65) 70%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Topo Seguro (y = 155): Badge da Categoria */}
      <div
        style={{
          position: 'absolute',
          top: 155,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${Math.min(badgeSpring, 1)})`,
          opacity: badgeSpring,
          zIndex: 10,
        }}
      >
        <div
          style={{
            padding: '6px 22px',
            borderRadius: 999,
            background: CORES.cardBg,
            border: `2px solid ${CORES.apoio}`,
            boxShadow: '0 8px 25px rgba(0,0,0,0.6)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <span style={{fontSize: 24}}>⚡</span>
          <span
            style={{
              fontSize: 28,
              fontWeight: 800,
              color: CORES.apoio,
              letterSpacing: 1.5,
              textTransform: 'uppercase',
            }}
          >
            Almoço Sem Fila
          </span>
        </div>
      </div>

      {/* Chamada Única e Forte no Topo Seguro (y = 210 a 310), unificando as perguntas para garantir respiro total do apresentador */}
      <div
        style={{
          position: 'absolute',
          top: 210,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 10,
        }}
      >
        {/* Pergunta 1: CANSADO DE FILA? (0 a 37 frames) */}
        {frame < 38 && (
          <div
            style={{
              transform: `scale(${Math.min(bloco1Spring, 1)})`,
              opacity: bloco1Spring,
              width: '100%',
              maxWidth: 920,
            }}
          >
            <div
              style={{
                background: CORES.cardBg,
                border: `2.5px solid ${CORES.marca}`,
                borderRadius: 20,
                padding: '12px 24px',
                boxShadow: '0 12px 30px rgba(0,0,0,0.7)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 14,
              }}
            >
              <span
                style={{
                  fontSize: 36,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  textTransform: 'uppercase',
                }}
              >
                Cansado de
              </span>
              <span
                style={{
                  fontSize: 42,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  background: CORES.marca,
                  padding: '4px 18px',
                  borderRadius: 12,
                  letterSpacing: 1,
                  boxShadow: `0 6px 18px ${CORES.marca}88`,
                  transform: `scale(${pulse})`,
                  display: 'inline-block',
                }}
              >
                FILA?
              </span>
            </div>
          </div>
        )}

        {/* Pergunta 2: E DE PEDIDO BAGUNÇADO? (38 a 74 frames) */}
        {frame >= 38 && frame < 75 && (
          <div
            style={{
              transform: `scale(${Math.min(bloco2Spring, 1)})`,
              opacity: bloco2Spring,
              width: '100%',
              maxWidth: 920,
            }}
          >
            <div
              style={{
                background: CORES.cardBg,
                border: `2.5px solid ${CORES.apoio}`,
                borderRadius: 20,
                padding: '12px 24px',
                boxShadow: '0 12px 30px rgba(0,0,0,0.7)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 14,
              }}
            >
              <span
                style={{
                  fontSize: 36,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  textTransform: 'uppercase',
                }}
              >
                E de pedido
              </span>
              <span
                style={{
                  fontSize: 40,
                  fontWeight: 900,
                  color: CORES.fundoEscuro,
                  background: CORES.apoio,
                  padding: '4px 18px',
                  borderRadius: 12,
                  letterSpacing: 1,
                  boxShadow: `0 6px 18px ${CORES.apoio}88`,
                  display: 'inline-block',
                }}
              >
                BAGUNÇADO?
              </span>
            </div>
          </div>
        )}

        {/* Pergunta 3: ⏰ NA HORA DO ALMOÇO? (75 a 145 frames) */}
        {frame >= 75 && (
          <div
            style={{
              transform: `scale(${Math.min(bloco3Spring, 1)})`,
              opacity: bloco3Spring,
              width: '100%',
              maxWidth: 920,
            }}
          >
            <div
              style={{
                background: CORES.cardBg,
                border: `2.5px solid ${CORES.marca}`,
                borderRadius: 20,
                padding: '12px 24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 14,
                boxShadow: '0 12px 30px rgba(0,0,0,0.7)',
              }}
            >
              <span style={{fontSize: 32}}>⏰</span>
              <span
                style={{
                  fontSize: 36,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  letterSpacing: 1,
                  textTransform: 'uppercase',
                }}
              >
                Na hora do almoço?
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
