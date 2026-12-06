import React from 'react';
import {
  interpolate,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {CORES} from './types';

interface Cena3Props {
  fontFamily: string;
}

export const Cena3: React.FC<Cena3Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Movimento contínuo de câmera: zoom suave de 1.00 a 1.06
  const videoScale = interpolate(frame, [0, 222], [1.0, 1.06], {
    extrapolateRight: 'clamp',
  });

  // Badge "O RESULTADO" aos ~0.2s (frame 6)
  const badgeSpring = spring({
    frame: frame - 6,
    fps,
    config: {damping: 12, stiffness: 120},
  });

  // Fase 1: "COMPRA COM SEGURANÇA" (surge aos ~26 frames, 0.86s local)
  const text1Spring = spring({
    frame: frame - 26,
    fps,
    config: {damping: 13, stiffness: 120},
  });

  // Fase 2: "PEDIDO PRONTO NO WHATSAPP" (surge aos ~130 frames, 4.33s local)
  const text2Spring = spring({
    frame: frame - 130,
    fps,
    config: {damping: 13, stiffness: 120},
  });

  // Notificação WhatsApp entra aos ~145 frames (4.83s local)
  const notifSpring = spring({
    frame: frame - 145,
    fps,
    config: {damping: 12, stiffness: 130},
  });

  // Pulso sutil do badge de resultado
  const successPulse = 1 + Math.sin(frame / 8) * 0.03;

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        backgroundColor: '#000000',
      }}
    >
      {/* Vídeo do Dono em tela cheia com leve zoom contínuo */}
      <div
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          transform: `scale(${videoScale})`,
          transformOrigin: 'center 40%',
        }}
      >
        <OffthreadVideo
          src={staticFile('dono_3.mp4')}
          muted
          style={{
            width: 1080,
            height: 1920,
            objectFit: 'cover',
          }}
        />
        {/* Vinheta superior suave para proteger o texto sem tocar o rosto */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 480,
            background:
              'linear-gradient(180deg, rgba(15, 3, 6, 0.88) 0%, rgba(15, 3, 6, 0.55) 70%, rgba(15, 3, 6, 0) 100%)',
          }}
        />
      </div>

      {/* Faixa Superior Safe Zone (y: 160 a 430) — ROSTO TOTALMENTE DESOBSTRUÍDO ABAIXO */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 170,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          zIndex: 10,
        }}
      >
        {/* Badge: O RESULTADO */}
        <div
          style={{
            transform: `scale(${badgeSpring * successPulse})`,
            opacity: badgeSpring,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 24px',
            borderRadius: 30,
            backgroundColor: '#09150B',
            border: `2px solid ${CORES.verde_whats}`,
            boxShadow: '0 6px 20px rgba(0,0,0,0.8)',
            marginBottom: 16,
          }}
        >
          <span style={{fontSize: 32}}>✅</span>
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}
          >
            O Resultado
          </span>
        </div>

        {/* Título Dinâmico Superior */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: 140,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {/* Fase 1: CLIENTE SEGURO NA COMPRA (frames 26 a 130) */}
          {frame < 130 && (
            <div
              style={{
                position: 'absolute',
                transform: `scale(${text1Spring}) translateY(${(1 - text1Spring) * 20}px)`,
                opacity: text1Spring,
                backgroundColor: '#0F0306',
                border: `2px solid ${CORES.apoio}`,
                borderRadius: 20,
                padding: '16px 28px',
                textAlign: 'center',
                boxShadow: '0 10px 30px rgba(0,0,0,0.85)',
              }}
            >
              <h2
                style={{
                  fontFamily,
                  fontSize: 44,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  margin: 0,
                  textTransform: 'uppercase',
                  lineHeight: 1.15,
                }}
              >
                Cliente{' '}
                <span style={{color: CORES.apoio}}>seguro</span> na compra
              </h2>
            </div>
          )}

          {/* Fase 2: PEDIDOS AUTOMATIZADOS + Notificação (frames 130+) */}
          {frame >= 130 && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 10,
                width: '100%',
              }}
            >
              <div
                style={{
                  transform: `scale(${text2Spring}) translateY(${(1 - text2Spring) * 20}px)`,
                  opacity: text2Spring,
                  backgroundColor: '#07150B',
                  border: `2px solid ${CORES.verde_whats}`,
                  borderRadius: 20,
                  padding: '12px 26px',
                  textAlign: 'center',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.85)',
                }}
              >
                <h2
                  style={{
                    fontFamily,
                    fontSize: 42,
                    fontWeight: 900,
                    color: '#FFFFFF',
                    margin: 0,
                    textTransform: 'uppercase',
                    lineHeight: 1.15,
                  }}
                >
                  Vendas{' '}
                  <span style={{color: CORES.verde_whats}}>automatizadas</span>
                </h2>
              </div>

              {/* Notificação Toast Compacta de Sucesso */}
              {frame >= 145 && (
                <div
                  style={{
                    transform: `scale(${notifSpring}) translateY(${(1 - notifSpring) * 15}px)`,
                    opacity: notifSpring,
                    backgroundColor: '#051108',
                    border: '1.5px solid rgba(37, 211, 102, 0.6)',
                    borderRadius: 16,
                    padding: '8px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    boxShadow: '0 8px 24px rgba(0,0,0,0.8)',
                  }}
                >
                  <span style={{fontSize: 32}}>📲</span>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 800,
                      color: '#E2E8F0',
                    }}
                  >
                    Novo pedido pronto no WhatsApp!
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
