import React from 'react';
import {
  interpolate,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {CORES, fontFamily} from './shared';

export const Cena1: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Transição de entrada suave (crossfade de 6 frames)
  const enterOpacity = interpolate(frame, [0, 6], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Corte nítido com punch zoom (1.24x) sincronizado com a virada da fala aos 221 frames ("e a fila crescia")
  const isPunchZoom = frame >= 221;
  const videoScale = isPunchZoom
    ? interpolate(frame, [221, 245], [1.24, 1.28], {extrapolateRight: 'clamp'})
    : interpolate(frame, [0, 220], [1.02, 1.07], {extrapolateRight: 'clamp'});
  // Origin ligeiramente deslocada à esquerda (40% 35%) para afastar totalmente a cabeça do apresentador dos cards laterais
  const videoOrigin = isPunchZoom ? '40% 35%' : '48% 40%';

  // Entrada do Badge da Etapa 1
  const stepSpring = spring({
    frame: frame - 4,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // Fases do texto cinético no topo de acordo com a locução:
  // Fase 1: 0 a 84 frames (~0 a 2.8s) -> "Horário de pico no restaurante"
  // Fase 2: 85 a 220 frames (~2.8 a 7.3s) -> "Anotando pedido um por um"
  // Fase 3: 221 a 245 frames (~7.3s ao fim) -> "E a fila só crescia!" (sincronizado aos 11.88s absolutos)
  const fase2Spring = spring({
    frame: frame - 85,
    fps,
    config: {damping: 12, stiffness: 130},
  });

  const fase3Spring = spring({
    frame: frame - 221,
    fps,
    config: {damping: 11, stiffness: 140},
  });

  // Animação de entrada das comandas com slide, bounce e rotação sutil para simular o acúmulo físico
  const ticket1Spring = spring({
    frame: frame - 90,
    fps,
    config: {damping: 10, stiffness: 150},
  });
  const ticket2Spring = spring({
    frame: frame - 130,
    fps,
    config: {damping: 10, stiffness: 150},
  });
  const ticket3Spring = spring({
    frame: frame - 170,
    fps,
    config: {damping: 10, stiffness: 150},
  });

  // Relógio acelerado na fala "e a fila crescia"
  const clockRotation = (frame * 16) % 360;
  const alertPulse = Math.sin(frame * 0.25) * 0.05 + 1;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        fontFamily,
        opacity: enterOpacity,
      }}
    >
      {/* Vídeo do Dono com punch zoom nítido aos 221 frames */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${videoScale})`,
          transformOrigin: videoOrigin,
        }}
      >
        <OffthreadVideo
          src={staticFile('dono_1.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      {/* Vinheta escura no topo (y 0 a 440) para contraste absoluto dos cards */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 440,
          background:
            'linear-gradient(to bottom, rgba(15, 2, 5, 0.90) 0%, rgba(20, 3, 7, 0.70) 65%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Gradiente sutil na base para apoiar o karaokê */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 480,
          background:
            'linear-gradient(to top, rgba(15, 2, 5, 0.90) 0%, rgba(20, 3, 7, 0.50) 60%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Painel no Topo Seguro (y = 160 a 400) — Cabeça do dono fica em y 440+, respiro > 40px */}
      <div
        style={{
          position: 'absolute',
          top: 160,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
          zIndex: 10,
        }}
      >
        {/* Badge da Etapa 1 */}
        <div
          style={{
            transform: `scale(${Math.min(stepSpring, 1)})`,
            opacity: stepSpring,
            padding: '8px 22px',
            borderRadius: 999,
            background: CORES.marca,
            boxShadow: `0 8px 24px ${CORES.marca}66`,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <span
            style={{
              fontSize: 32,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: 1.2,
              textTransform: 'uppercase',
            }}
          >
            1. O Problema
          </span>
        </div>

        {/* Card Dinâmico no Topo */}
        <div
          style={{
            width: '100%',
            maxWidth: 920,
            background: CORES.cardBg,
            border:
              frame >= 221
                ? `2.5px solid ${CORES.marca}`
                : `1.5px solid ${CORES.cardBorder}`,
            borderRadius: 24,
            padding: '16px 28px',
            boxShadow: '0 12px 35px rgba(0,0,0,0.8)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 110,
            transform: frame >= 221 ? `scale(${alertPulse})` : 'scale(1)',
          }}
        >
          {frame < 85 && (
            <div
              style={{
                fontSize: 36,
                fontWeight: 800,
                color: '#FFFFFF',
                textAlign: 'center',
                letterSpacing: 0.5,
                textTransform: 'uppercase',
              }}
            >
              Horário de pico no restaurante
            </div>
          )}

          {frame >= 85 && frame < 221 && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
                transform: `scale(${Math.min(fase2Spring, 1)})`,
                opacity: fase2Spring,
              }}
            >
              <div
                style={{
                  fontSize: 36,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  textAlign: 'center',
                  textTransform: 'uppercase',
                }}
              >
                Anotando pedido um por um
              </div>
              <div
                style={{
                  fontSize: 32,
                  fontWeight: 700,
                  color: CORES.apoio,
                  letterSpacing: 0.5,
                }}
              >
                Atendimento manual demorado
              </div>
            </div>
          )}

          {frame >= 221 && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 14,
                transform: `scale(${Math.min(fase3Spring, 1)})`,
                opacity: fase3Spring,
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  width: 18,
                  height: 18,
                  borderRadius: 999,
                  background: CORES.marca,
                  boxShadow: `0 0 12px ${CORES.marca}`,
                }}
              />
              <span
                style={{
                  fontSize: 38,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  textAlign: 'center',
                  textTransform: 'uppercase',
                  letterSpacing: 0.5,
                }}
              >
                E a fila só crescia!
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Motion Graphic Lateral: Comandas de pedidos se acumulando com slide, bounce e rotação física (frame 85 a 220) */}
      {frame >= 85 && frame < 221 && (
        <div
          style={{
            position: 'absolute',
            top: 410,
            right: 40,
            width: 390,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            zIndex: 15,
          }}
        >
          {/* Comanda 1 */}
          {frame >= 90 && (
            <div
              style={{
                background: 'rgba(26, 3, 8, 0.95)',
                border: `2.5px solid ${CORES.apoio}`,
                borderRadius: 20,
                padding: '12px 18px',
                boxShadow: '0 12px 28px rgba(0,0,0,0.85)',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                transform: `translateX(${(1 - Math.min(ticket1Spring, 1)) * 100}px) scale(${Math.min(
                  ticket1Spring,
                  1
                )}) rotate(-3deg)`,
                opacity: ticket1Spring,
              }}
            >
              <span style={{fontSize: 36}}>📝</span>
              <div style={{display: 'flex', flexDirection: 'column'}}>
                <span
                  style={{
                    fontSize: 32,
                    fontWeight: 900,
                    color: CORES.apoio,
                    letterSpacing: 1,
                    textTransform: 'uppercase',
                  }}
                >
                  Comanda #01
                </span>
                <span style={{fontSize: 32, fontWeight: 700, color: '#FFFFFF'}}>
                  1x Prato Feito
                </span>
              </div>
            </div>
          )}

          {/* Comanda 2 */}
          {frame >= 130 && (
            <div
              style={{
                background: 'rgba(26, 3, 8, 0.95)',
                border: `2.5px solid ${CORES.apoio}`,
                borderRadius: 20,
                padding: '12px 18px',
                boxShadow: '0 14px 30px rgba(0,0,0,0.88)',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                marginTop: -8,
                transform: `translateX(${(1 - Math.min(ticket2Spring, 1)) * 100}px) scale(${Math.min(
                  ticket2Spring,
                  1
                )}) rotate(3deg)`,
                opacity: ticket2Spring,
              }}
            >
              <span style={{fontSize: 36}}>📝</span>
              <div style={{display: 'flex', flexDirection: 'column'}}>
                <span
                  style={{
                    fontSize: 32,
                    fontWeight: 900,
                    color: CORES.apoio,
                    letterSpacing: 1,
                    textTransform: 'uppercase',
                  }}
                >
                  Comanda #02
                </span>
                <span style={{fontSize: 32, fontWeight: 700, color: '#FFFFFF'}}>
                  2x Prato Feito
                </span>
              </div>
            </div>
          )}

          {/* Comanda 3 */}
          {frame >= 170 && (
            <div
              style={{
                background: 'rgba(26, 3, 8, 0.95)',
                border: `2.5px solid ${CORES.marca}`,
                borderRadius: 20,
                padding: '12px 18px',
                boxShadow: '0 16px 34px rgba(0,0,0,0.92)',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                marginTop: -8,
                transform: `translateX(${(1 - Math.min(ticket3Spring, 1)) * 100}px) scale(${Math.min(
                  ticket3Spring,
                  1
                )}) rotate(-2deg)`,
                opacity: ticket3Spring,
              }}
            >
              <span style={{fontSize: 36}}>📝</span>
              <div style={{display: 'flex', flexDirection: 'column'}}>
                <span
                  style={{
                    fontSize: 32,
                    fontWeight: 900,
                    color: CORES.marca,
                    letterSpacing: 1,
                    textTransform: 'uppercase',
                  }}
                >
                  Comanda #03
                </span>
                <span style={{fontSize: 32, fontWeight: 700, color: '#FFFFFF'}}>
                  1 por 1 anotando...
                </span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Relógio Acelerado e Alerta Dinâmico no Punch Zoom (frame 221 ao fim), reposicionado com folga em relação à cabeça */}
      {frame >= 221 && (
        <div
          style={{
            position: 'absolute',
            top: 360,
            right: 25,
            width: 290,
            background: 'rgba(26, 3, 8, 0.95)',
            border: `2.5px solid ${CORES.marca}`,
            borderRadius: 22,
            padding: '12px 16px',
            boxShadow: `0 14px 35px ${CORES.marca}66`,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            transform: `scale(${Math.min(fase3Spring, 1) * alertPulse})`,
            opacity: fase3Spring,
            zIndex: 15,
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 999,
              background: CORES.marca,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `rotate(${clockRotation}deg)`,
              fontSize: 26,
              boxShadow: `0 0 14px ${CORES.marca}`,
              flexShrink: 0,
            }}
          >
            ⏰
          </div>
          <div style={{display: 'flex', flexDirection: 'column'}}>
            <span
              style={{
                fontSize: 32,
                fontWeight: 900,
                color: '#FFFFFF',
                textTransform: 'uppercase',
                lineHeight: 1.15,
              }}
            >
              Fila Crescendo!
            </span>
            <span
              style={{
                fontSize: 32,
                fontWeight: 800,
                color: CORES.apoio,
                lineHeight: 1.15,
              }}
            >
              No Balcão
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
