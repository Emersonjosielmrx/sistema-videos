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

export const Cena3: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Transição de entrada suave
  const enterOpacity = interpolate(frame, [0, 6], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Cortes e variações dinâmicas de escala (punch-in zoom nas viradas da fala para eliminar monotonia)
  const videoScale =
    frame < 114
      ? interpolate(frame, [0, 113], [1.03, 1.08], {extrapolateRight: 'clamp'})
      : frame < 140
      ? interpolate(frame, [114, 139], [1.16, 1.20], {extrapolateRight: 'clamp'})
      : interpolate(frame, [140, 234], [1.22, 1.27], {extrapolateRight: 'clamp'});

  // Entrada do Badge da Etapa 3
  const stepSpring = spring({
    frame: frame - 4,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // Entrada do Mockup do Pedido Pronto no WhatsApp (frame 20: "O pedido chega pronto no meu WhatsApp")
  const whatsappOrderSpring = spring({
    frame: frame - 20,
    fps,
    config: {damping: 12, stiffness: 130},
  });

  // Entrada dos Dual Chips no frame 114 ("sem fila")
  const dualOpacity = interpolate(frame, [114, 118], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const dualTranslateY = interpolate(frame, [114, 120], [-15, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Animação de troca de destaque sincronizada no frame 140 ("e a cozinha trabalha com mais calma")
  const calmaActive = frame >= 140;
  const calmaSpring = spring({
    frame: frame - 140,
    fps,
    config: {damping: 11, stiffness: 150},
  });

  const pulse = Math.sin(frame * 0.18) * 0.03 + 1;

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
      {/* Vídeo do Dono com zoom expressivo e cortes de escala punch-in */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${videoScale})`,
          transformOrigin: '50% 38%',
        }}
      >
        <OffthreadVideo
          src={staticFile('dono_3.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      {/* Vinheta superior (y 0 a 440) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 440,
          background:
            'linear-gradient(to bottom, rgba(15, 2, 5, 0.92) 0%, rgba(20, 3, 7, 0.70) 65%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Gradiente inferior para suporte ao karaokê */}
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

      {/* Painel no Topo Seguro (y = 160 a 410) */}
      <div
        style={{
          position: 'absolute',
          top: 160,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
          zIndex: 10,
        }}
      >
        {/* Badge da Etapa 3 */}
        <div
          style={{
            transform: `scale(${Math.min(stepSpring, 1)})`,
            opacity: stepSpring,
            padding: '8px 22px',
            borderRadius: 999,
            background: CORES.sucesso,
            boxShadow: `0 8px 24px ${CORES.sucesso}66`,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <span style={{fontSize: 22}}>✓</span>
          <span
            style={{
              fontSize: 32,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: 1.2,
              textTransform: 'uppercase',
            }}
          >
            3. O Resultado
          </span>
        </div>

        {/* ÁREA DINÂMICA: Mockup do WhatsApp / Dual Chips */}
        <div
          style={{
            width: '100%',
            maxWidth: 940,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            alignItems: 'center',
            minHeight: 110,
          }}
        >
          {frame < 114 ? (
            /* FASE 1: Prova Visual Concreta — Mockup de Notificação do Pedido Pronto no WhatsApp (frames 20 a 113) */
            <div
              style={{
                width: '100%',
                background: 'rgba(11, 20, 27, 0.95)',
                border: `2.5px solid ${CORES.whatsapp}`,
                borderRadius: 24,
                overflow: 'hidden',
                boxShadow: `0 14px 35px rgba(34, 197, 94, 0.45)`,
                transform: `scale(${Math.min(whatsappOrderSpring, 1) * pulse}) translateY(${
                  (1 - Math.min(whatsappOrderSpring, 1)) * 30
                }px)`,
                opacity: whatsappOrderSpring,
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Barra de Notificação WhatsApp */}
              <div
                style={{
                  background: '#075E54',
                  padding: '8px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                  <span style={{fontSize: 26}}>💬</span>
                  <span style={{fontSize: 32, fontWeight: 900, color: '#FFFFFF'}}>
                    WhatsApp do Restaurante
                  </span>
                </div>
                <span style={{fontSize: 32, fontWeight: 700, color: '#86EFAC'}}>
                  Agora
                </span>
              </div>

              {/* Conteúdo do Pedido Organizado */}
              <div
                style={{
                  padding: '14px 22px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 14,
                }}
              >
                <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
                  <span
                    style={{
                      fontSize: 34,
                      fontWeight: 900,
                      color: '#FFFFFF',
                      textTransform: 'uppercase',
                    }}
                  >
                    Pedido Pronto no WhatsApp
                  </span>
                  <span
                    style={{
                      fontSize: 32,
                      fontWeight: 800,
                      color: CORES.apoio,
                    }}
                  >
                    1x Prato Feito Executivo 🍛
                  </span>
                </div>
                <div
                  style={{
                    background: '#005C4B',
                    padding: '8px 16px',
                    borderRadius: 14,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <span style={{fontSize: 22}}>✅</span>
                  <span
                    style={{
                      fontSize: 32,
                      fontWeight: 800,
                      color: '#FFFFFF',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    Organizado
                  </span>
                </div>
              </div>
            </div>
          ) : (
            /* FASE 2: Dual Chips com contraste alto e troca dinâmica de destaque (frames 114 a 234) */
            <div
              style={{
                width: '100%',
                display: 'flex',
                gap: 14,
                justifyContent: 'center',
                transform: `translateY(${dualTranslateY}px)`,
                opacity: dualOpacity,
              }}
            >
              {/* Chip 1: Sem Fila no Balcão */}
              <div
                style={{
                  flex: 1,
                  background: CORES.cardBg,
                  border: calmaActive
                    ? '1.5px solid rgba(255, 255, 255, 0.25)'
                    : `3px solid ${CORES.apoio}`,
                  borderRadius: 20,
                  padding: '14px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  boxShadow: calmaActive
                    ? 'none'
                    : `0 10px 25px ${CORES.apoio}44`,
                  transform: `scale(${calmaActive ? 1 : pulse})`,
                  transition: 'border 0.2s, background 0.2s',
                }}
              >
                <span style={{fontSize: 28}}>⚡</span>
                <span
                  style={{
                    fontSize: 32,
                    fontWeight: 900,
                    color: calmaActive ? '#CBD5E1' : CORES.apoio,
                    textTransform: 'uppercase',
                    lineHeight: 1.15,
                  }}
                >
                  Sem Fila no Balcão
                </span>
              </div>

              {/* Chip 2: Cozinha com Calma — Com alto contraste no estado inativo e ativação com pulso na palavra 'cozinha' */}
              <div
                style={{
                  flex: 1,
                  background: calmaActive
                    ? 'rgba(16, 185, 129, 0.22)'
                    : CORES.cardBg,
                  border: calmaActive
                    ? `3px solid ${CORES.sucesso}`
                    : '2px solid rgba(255, 255, 255, 0.40)',
                  borderRadius: 20,
                  padding: '14px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  boxShadow: calmaActive
                    ? `0 10px 30px ${CORES.sucesso}66`
                    : '0 8px 20px rgba(0,0,0,0.6)',
                  transform: `scale(${
                    calmaActive
                      ? Math.min(calmaSpring, 1) * pulse
                      : 1
                  })`,
                }}
              >
                <span style={{fontSize: 28}}>✨</span>
                <span
                  style={{
                    fontSize: 32,
                    fontWeight: 900,
                    color: calmaActive ? '#FFFFFF' : '#F1F5F9',
                    textTransform: 'uppercase',
                    lineHeight: 1.15,
                    textShadow: calmaActive
                      ? `0 0 12px ${CORES.sucesso}`
                      : '0 2px 6px rgba(0,0,0,0.8)',
                  }}
                >
                  Cozinha com Calma
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
