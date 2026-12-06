import React from 'react';
import {
  interpolate,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

type Props = {
  fontFamily: string;
};

export const Cena1: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const totalFrames = 188;

  // Punch-in digital ao entrar "tentando juntar mensagens" (~frame 63): corte para 1.14x e zoom contínuo
  const isPunchIn = frame >= 63;
  const cameraScale = !isPunchIn
    ? interpolate(frame, [0, 63], [1.0, 1.04], {extrapolateRight: 'clamp'})
    : interpolate(frame, [63, totalFrames], [1.14, 1.20], {extrapolateRight: 'clamp'});

  // Entrada do badge aos ~4.8s (frame 0 da cena)
  const badgeSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  // 5.19s (frame 12 da cena): "Eu gastava muito tempo"
  const cardSpring = spring({
    frame: frame - 12,
    fps,
    config: {damping: 12, stiffness: 120},
  });

  // 6.896s (~frame 63 da cena): Notificações desordenadas flutuantes ilustrando o caos das mensagens soltas
  const notif1Spring = spring({frame: frame - 63, fps, config: {damping: 11, stiffness: 140}});
  const notif2Spring = spring({frame: frame - 78, fps, config: {damping: 11, stiffness: 140}});
  const notif3Spring = spring({frame: frame - 95, fps, config: {damping: 11, stiffness: 140}});
  const notif4Spring = spring({frame: frame - 112, fps, config: {damping: 11, stiffness: 140}});

  // 7.77s (frame 89 da cena): "mensagens soltas de clientes"
  const isPhase2 = frame >= 89;
  const innerPop = isPhase2
    ? spring({
        frame: frame - 89,
        fps,
        from: 0.92,
        to: 1.0,
        config: {damping: 12, stiffness: 220},
      })
    : 1;

  // Microinterações contínuas
  const pulseAlert = 1.0 + Math.sin(frame / 10) * 0.03;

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
      {/* Vídeo do Dono com zoom suave e contínuo */}
      <div
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          transform: `scale(${cameraScale})`,
          transformOrigin: '50% 40%',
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

        {/* Gradiente superior sutil para dar contraste perfeito aos cards no alto */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 380,
            background:
              'linear-gradient(180deg, rgba(15, 2, 5, 0.85) 0%, rgba(15, 2, 5, 0.5) 60%, transparent 100%)',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* ÁREA SUPERIOR LIVRE (y: 160 a 335) - Apresentador começa abaixo de y=380 */}
      <div
        style={{
          position: 'absolute',
          top: 165,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          zIndex: 20,
        }}
      >
        {/* Badge de Rótulo: O PROBLEMA */}
        <div
          style={{
            transform: `scale(${Math.max(0, badgeSpring)})`,
            opacity: badgeSpring,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              backgroundColor: '#E11D48',
              padding: '6px 20px',
              borderRadius: 20,
              boxShadow: '0 4px 15px rgba(225, 29, 72, 0.4)',
              transform: `scale(${pulseAlert})`,
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: 1,
                textTransform: 'uppercase',
              }}
            >
              ⚠️ O PROBLEMA
            </span>
          </div>
        </div>

        {/* Card Dinâmico Superior (Fase 1: "HORAS JUNTANDO MENSAGENS" | Fase 2: "MENSAGENS SOLTAS & CONFUSÃO") */}
        <div
          style={{
            width: '100%',
            maxWidth: 960,
            backgroundColor: 'rgba(20, 4, 8, 0.94)',
            borderRadius: 20,
            border: isPhase2
              ? '2px solid rgba(250, 204, 21, 0.6)'
              : '2px solid rgba(225, 29, 72, 0.5)',
            padding: '12px 24px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.8)',
            transform: `scale(${Math.max(0, cardSpring)})`,
            opacity: cardSpring,
            minHeight: 80,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
          }}
        >
          {!isPhase2 ? (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
              }}
            >
              <span style={{fontSize: 40}}>⏳</span>
              <span
                style={{
                  fontFamily,
                  fontSize: 44,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  textTransform: 'uppercase',
                  letterSpacing: 0.5,
                }}
              >
                HORAS JUNTANDO MENSAGENS
              </span>
            </div>
          ) : (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                transform: `scale(${innerPop})`,
              }}
            >
              <span style={{fontSize: 40}}>❌</span>
              <span
                style={{
                  fontFamily,
                  fontSize: 42,
                  fontWeight: 900,
                  color: '#FACC15',
                  textTransform: 'uppercase',
                  letterSpacing: 0.5,
                }}
              >
                MENSAGENS SOLTAS & CONFUSÃO
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Ícones flutuantes de notificações desordenadas ao redor do apresentador (rosto 100% desobstruído) */}
      {frame >= 63 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 22,
          }}
        >
          {/* Notificação 1 (esquerda superior, y: 580) */}
          <div
            style={{
              position: 'absolute',
              left: 60,
              top: 580,
              maxWidth: 390,
              backgroundColor: 'rgba(15, 23, 42, 0.96)',
              border: '2px solid #E11D48',
              borderRadius: 20,
              padding: '12px 18px',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              boxShadow: '0 12px 35px rgba(225, 29, 72, 0.45)',
              transform: `scale(${Math.max(0, notif1Spring)}) rotate(-4deg) translateY(${Math.sin(frame / 8) * 8}px)`,
              opacity: notif1Spring,
            }}
          >
            <span style={{fontSize: 34}}>💬</span>
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 800,
                color: '#FFFFFF',
                lineHeight: 1.2,
              }}
            >
              'Quero aquela pizza!'
            </span>
          </div>

          {/* Notificação 2 (direita superior, y: 720) */}
          {frame >= 78 && (
            <div
              style={{
                position: 'absolute',
                right: 60,
                top: 720,
                maxWidth: 400,
                backgroundColor: 'rgba(15, 23, 42, 0.96)',
                border: '2px solid #FACC15',
                borderRadius: 20,
                padding: '12px 18px',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                boxShadow: '0 12px 35px rgba(250, 204, 21, 0.4)',
                transform: `scale(${Math.max(0, notif2Spring)}) rotate(3deg) translateY(${Math.sin((frame + 10) / 9) * 8}px)`,
                opacity: notif2Spring,
              }}
            >
              <span style={{fontSize: 34}}>⚠️</span>
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: '#FACC15',
                  lineHeight: 1.2,
                }}
              >
                'Troca o refrigerante?'
              </span>
            </div>
          )}

          {/* Notificação 3 (esquerda inferior, y: 960) */}
          {frame >= 95 && (
            <div
              style={{
                position: 'absolute',
                left: 60,
                top: 960,
                maxWidth: 390,
                backgroundColor: 'rgba(30, 4, 10, 0.96)',
                border: '2px solid #E11D48',
                borderRadius: 20,
                padding: '12px 18px',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                boxShadow: '0 12px 35px rgba(225, 29, 72, 0.5)',
                transform: `scale(${Math.max(0, notif3Spring)}) rotate(-3deg) translateY(${Math.sin((frame + 20) / 8) * 8}px)`,
                opacity: notif3Spring,
              }}
            >
              <span style={{fontSize: 34}}>❓</span>
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  lineHeight: 1.2,
                }}
              >
                'Demora quanto tempo?'
              </span>
            </div>
          )}

          {/* Notificação 4 (direita inferior, y: 1100) */}
          {frame >= 112 && (
            <div
              style={{
                position: 'absolute',
                right: 60,
                top: 1100,
                maxWidth: 400,
                backgroundColor: 'rgba(15, 23, 42, 0.96)',
                border: '2px solid #E11D48',
                borderRadius: 20,
                padding: '12px 18px',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                boxShadow: '0 12px 35px rgba(0, 0, 0, 0.8)',
                transform: `scale(${Math.max(0, notif4Spring)}) rotate(4deg) translateY(${Math.sin((frame + 30) / 9) * 8}px)`,
                opacity: notif4Spring,
              }}
            >
              <span style={{fontSize: 34}}>📩</span>
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  lineHeight: 1.2,
                }}
              >
                'Manda a chave Pix!'
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
