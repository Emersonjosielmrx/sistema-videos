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

export const Cena0: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Background zoom contínuo com ambiente de restaurante real (0.0s a 5.15s = 155 frames)
  const bgScale = interpolate(frame, [0, 155], [1.05, 1.16], {
    extrapolateRight: 'clamp',
  });

  // Gancho superior imediato (frame 0)
  const topBadgeProgress = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  // 0.316s (~frame 9): "Cansado"
  const title1Progress = spring({
    frame: frame - 9,
    fps,
    config: {damping: 12, stiffness: 120},
  });

  // 1.335s (~frame 40): "pedidos picados e confusos"
  const title2Progress = spring({
    frame: frame - 40,
    fps,
    config: {damping: 12, stiffness: 120},
  });

  // 3.025s (~frame 88): "no WhatsApp" - transição integrada sem sobreposição
  const isWhatsAppSpoken = frame >= 88;
  const waSpring = isWhatsAppSpoken
    ? spring({
        frame: frame - 88,
        fps,
        config: {damping: 12, stiffness: 150},
      })
    : 0;

  // Entrada do Mockup do Smartphone (frame 0)
  const phoneSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  // Balões de conversa de WhatsApp (entrando rápidos e sequenciais desde o início)
  // Mensagem 1 entra aos 0.27s (~frame 8)
  const b1 = spring({frame: frame - 8, fps, config: {damping: 13, stiffness: 130}});
  // Mensagem 2 entra aos 1.13s (~frame 34)
  const b2 = spring({frame: frame - 34, fps, config: {damping: 13, stiffness: 130}});
  // Mensagem 3 entra aos 2.06s (~frame 62)
  const b3 = spring({frame: frame - 62, fps, config: {damping: 13, stiffness: 130}});
  // Mensagem 4 entra aos 2.87s (~frame 86)
  const b4 = spring({frame: frame - 86, fps, config: {damping: 13, stiffness: 130}});

  // Micro-interações contínuas (levitação/flutuação)
  const floatY = Math.sin(frame / 12) * 6;
  const pulseAlert = 1.0 + Math.sin(frame / 8) * 0.03;

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        backgroundColor: '#31060F',
      }}
    >
      {/* Imagem de fundo com zoom constante */}
      <div
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          transform: `scale(${bgScale})`,
          transformOrigin: 'center center',
        }}
      >
        <Img
          src={staticFile('bg_restaurante.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
        {/* Véu protetor gastronômico permitindo ver o movimento da operação com alto contraste */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at center, rgba(35, 4, 10, 0.72) 0%, rgba(20, 2, 6, 0.88) 60%, rgba(10, 1, 3, 0.96) 100%)',
          }}
        />
      </div>

      {/* BLOCO SUPERIOR COM FLEXBOX (y: 165): Respiro amplo e zero colisão */}
      <div
        style={{
          position: 'absolute',
          top: 165,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
          zIndex: 20,
        }}
      >
        {/* Gancho / Alerta Superior */}
        <div
          style={{
            transform: `scale(${Math.max(0, topBadgeProgress)})`,
            opacity: topBadgeProgress,
          }}
        >
          <div
            style={{
              backgroundColor: '#FACC15',
              padding: '8px 24px',
              borderRadius: 30,
              boxShadow: '0 8px 24px rgba(250, 204, 21, 0.4)',
              transform: `scale(${pulseAlert})`,
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 900,
                color: '#31060F',
                letterSpacing: 1.2,
                textTransform: 'uppercase',
              }}
            >
              ⚠️ ATENÇÃO RESTAURANTES & DELIVERY
            </span>
          </div>
        </div>

        {/* Título Principal 1: "CANSADO DE RECEBER" */}
        <div
          style={{
            transform: `scale(${Math.max(0, title1Progress)})`,
            opacity: title1Progress,
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(10, 1, 3, 0.92)',
              padding: '8px 28px',
              borderRadius: 20,
              border: '2px solid rgba(255, 255, 255, 0.18)',
            }}
          >
            <h1
              style={{
                margin: 0,
                fontFamily,
                fontSize: 52,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: 0.5,
                textTransform: 'uppercase',
              }}
            >
              CANSADO DE RECEBER
            </h1>
          </div>
        </div>

        {/* Título Principal 2: "PEDIDOS PICADOS E CONFUSOS" integrando WhatsApp aos 3.0s sem colisão */}
        <div
          style={{
            transform: `scale(${Math.max(0, title2Progress)})`,
            opacity: title2Progress,
          }}
        >
          <div
            style={{
              backgroundColor: '#E11D48',
              padding: '10px 30px',
              borderRadius: 20,
              boxShadow: '0 12px 35px rgba(225, 29, 72, 0.55)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
            }}
          >
            {!isWhatsAppSpoken ? (
              <span
                style={{
                  fontFamily,
                  fontSize: 48,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  textTransform: 'uppercase',
                  letterSpacing: 0.5,
                }}
              >
                PEDIDOS PICADOS E CONFUSOS
              </span>
            ) : (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  transform: `scale(${Math.max(0.9, waSpring)})`,
                }}
              >
                <span
                  style={{
                    fontFamily,
                    fontSize: 46,
                    fontWeight: 900,
                    color: '#FFFFFF',
                    textTransform: 'uppercase',
                    letterSpacing: 0.5,
                  }}
                >
                  PEDIDOS PICADOS NO
                </span>
                <div
                  style={{
                    backgroundColor: '#25D366',
                    padding: '4px 14px',
                    borderRadius: 12,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="#FFFFFF">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.173.086.275.072.376-.044.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.203c.043.072.043.419-.101.824z" />
                  </svg>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 34,
                      fontWeight: 900,
                      color: '#FFFFFF',
                      letterSpacing: 0.5,
                    }}
                  >
                    WHATSAPP?
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mockup de Smartphone animado no centro com margem livre acima (top: 520, sem colisão) */}
      <div
        style={{
          position: 'absolute',
          top: 520,
          left: 100,
          right: 100,
          height: 870,
          backgroundColor: 'rgba(11, 20, 27, 0.96)',
          borderRadius: 44,
          border: '3px solid rgba(255, 255, 255, 0.18)',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.85), 0 0 40px rgba(37, 211, 102, 0.15)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          transform: `translateY(${floatY}px) scale(${Math.max(0, phoneSpring)})`,
          opacity: phoneSpring,
        }}
      >
        {/* Barra Superior do Smartphone / WhatsApp */}
        <div
          style={{
            backgroundColor: '#1F2C34',
            padding: '16px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: '50%',
                backgroundColor: '#25D366',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="#FFFFFF">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.173.086.275.072.376-.044.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.203c.043.072.043.419-.101.824z" />
              </svg>
            </div>
            <div>
              <div
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  lineHeight: 1.2,
                }}
              >
                WhatsApp • Pedidos
              </div>
              <div
                style={{
                  fontFamily,
                  fontSize: 32,
                  color: '#25D366',
                  fontWeight: 700,
                }}
              >
                ● 4 mensagens não lidas
              </div>
            </div>
          </div>
          <div
            style={{
              backgroundColor: '#E11D48',
              padding: '6px 16px',
              borderRadius: 20,
              fontFamily,
              fontSize: 32,
              fontWeight: 900,
              color: '#FFFFFF',
              boxShadow: '0 0 12px rgba(225, 29, 72, 0.7)',
            }}
          >
            ! CAOS
          </div>
        </div>

        {/* Área interna de chat com os balões recebidos */}
        <div
          style={{
            flex: 1,
            position: 'relative',
            padding: '24px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          {/* Balão 1: "Oi, qual o valor da pizza?" (entra logo aos 0.27s = frame 8) */}
          {frame >= 8 && (
            <div
              style={{
                alignSelf: 'flex-start',
                maxWidth: 620,
                backgroundColor: '#1E293B',
                padding: '16px 22px',
                borderRadius: '20px 20px 20px 4px',
                border: '1.5px solid rgba(255, 255, 255, 0.12)',
                boxShadow: '0 8px 25px rgba(0, 0, 0, 0.5)',
                transform: `scale(${interpolate(b1, [0, 1], [0.75, 1], {extrapolateRight: 'clamp'})}) translateY(${interpolate(b1, [0, 1], [30, 0], {extrapolateRight: 'clamp'})}px)`,
                opacity: interpolate(b1, [0, 1], [0, 1], {extrapolateRight: 'clamp'}),
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 33,
                  fontWeight: 700,
                  color: '#F8FAFC',
                  lineHeight: 1.3,
                }}
              >
                Oi, qual o valor da pizza de calabresa? 🍕
              </span>
            </div>
          )}

          {/* Balão 2: "Troca cebola por bacon???" (entra aos 1.13s = frame 34) */}
          {frame >= 34 && (
            <div
              style={{
                alignSelf: 'flex-end',
                maxWidth: 600,
                backgroundColor: '#0F172A',
                padding: '16px 22px',
                borderRadius: '20px 20px 4px 20px',
                border: '1.5px solid rgba(250, 204, 21, 0.5)',
                boxShadow: '0 8px 25px rgba(0, 0, 0, 0.6)',
                transform: `scale(${interpolate(b2, [0, 1], [0.75, 1], {extrapolateRight: 'clamp'})}) translateY(${interpolate(b2, [0, 1], [30, 0], {extrapolateRight: 'clamp'})}px)`,
                opacity: interpolate(b2, [0, 1], [0, 1], {extrapolateRight: 'clamp'}),
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 33,
                  fontWeight: 700,
                  color: '#FACC15',
                  lineHeight: 1.3,
                }}
              >
                Troca a cebola por bacon extra???
              </span>
            </div>
          )}

          {/* Balão 3: "Manda o Pix pra eu pagar! 💸" (entra aos 2.06s = frame 62) */}
          {frame >= 62 && (
            <div
              style={{
                alignSelf: 'flex-start',
                maxWidth: 580,
                backgroundColor: '#1E293B',
                padding: '16px 22px',
                borderRadius: '20px 20px 20px 4px',
                border: '1.5px solid rgba(255, 255, 255, 0.12)',
                boxShadow: '0 8px 25px rgba(0, 0, 0, 0.5)',
                transform: `scale(${interpolate(b3, [0, 1], [0.75, 1], {extrapolateRight: 'clamp'})}) translateY(${interpolate(b3, [0, 1], [30, 0], {extrapolateRight: 'clamp'})}px)`,
                opacity: interpolate(b3, [0, 1], [0, 1], {extrapolateRight: 'clamp'}),
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 33,
                  fontWeight: 700,
                  color: '#F8FAFC',
                  lineHeight: 1.3,
                }}
              >
                Manda o Pix pra eu pagar! 💸
              </span>
            </div>
          )}

          {/* Balão 4: "Demora quanto? Alô???" (entra aos 2.87s = frame 86) */}
          {frame >= 86 && (
            <div
              style={{
                alignSelf: 'flex-end',
                maxWidth: 600,
                backgroundColor: '#31060F',
                padding: '16px 22px',
                borderRadius: '20px 20px 4px 20px',
                border: '2px solid #E11D48',
                boxShadow: '0 8px 25px rgba(225, 29, 72, 0.5)',
                transform: `scale(${interpolate(b4, [0, 1], [0.75, 1], {extrapolateRight: 'clamp'})}) translateY(${interpolate(b4, [0, 1], [30, 0], {extrapolateRight: 'clamp'})}px)`,
                opacity: interpolate(b4, [0, 1], [0, 1], {extrapolateRight: 'clamp'}),
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 33,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  lineHeight: 1.3,
                }}
              >
                Demora quanto tempo? Alô?? ⏳
              </span>
            </div>
          )}

          {/* Selo Simulação exigido pelo manual */}
          <div
            style={{
              marginTop: 'auto',
              marginBottom: 10,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(0, 0, 0, 0.75)',
                padding: '6px 18px',
                borderRadius: 16,
                border: '1px solid rgba(255, 255, 255, 0.15)',
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 600,
                  color: '#94A3B8',
                }}
              >
                (Simulação de pedidos soltos)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
