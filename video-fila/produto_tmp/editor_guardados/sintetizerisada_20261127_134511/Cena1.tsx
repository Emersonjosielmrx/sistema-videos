import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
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

  // Movimento de câmera dinâmico com corte de escala (punch-in seco de 1.0x para 1.16x focado no rosto)
  // exatamente aos 9.5s de vídeo (frame 116 da Cena 1), quebrando a monotonia visual
  const isPunchIn = frame >= 116;
  const baseScale = interpolate(frame, [0, 116], [1.02, 1.06], {
    extrapolateRight: 'clamp',
  });
  const videoScale = isPunchIn
    ? 1.16 + interpolate(frame, [116, 232], [0, 0.04], {extrapolateRight: 'clamp'})
    : baseScale;

  // Entrada em mola do card superior
  const cardEntrance = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  // Transição nítida com spring entre fase 1 e fase 2 aos 4.6s (frame 138: "e eu perdia tempo..."), sem sobreposição de texto
  const isPhase2 = frame >= 138;
  const phase2Entrance = spring({
    frame: frame - 138,
    fps,
    config: {damping: 14, stiffness: 150},
  });

  // Pulso do alerta de problema
  const pulse = 1 + Math.sin(frame * 0.15) * 0.03;

  return (
    <AbsoluteFill style={{backgroundColor: '#0B0D13', overflow: 'hidden'}}>
      {/* Vídeo do Dono em Tela Cheia com startFrom={8} (inicia de olhos abertos e olhar firme) e punch-in aos 9.5s */}
      <AbsoluteFill
        style={{
          transform: `scale(${videoScale}) translateY(${isPunchIn ? '10px' : '32px'})`,
          transformOrigin: 'center 42%',
        }}
      >
        <OffthreadVideo
          src={staticFile('dono_1.mp4')}
          startFrom={8}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </AbsoluteFill>

      {/* Véu protetor superior e inferior para legibilidade impecável */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(11, 13, 19, 0.88) 0%, rgba(11, 13, 19, 0.4) 20%, rgba(11, 13, 19, 0) 34%, rgba(11, 13, 19, 0) 65%, rgba(11, 13, 19, 0.75) 85%, rgba(11, 13, 19, 0.95) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Rótulo e Card no Topo Compacto (Zona Segura y=156 a y=370; excelente respiro visual para o apresentador) */}
      <div
        style={{
          position: 'absolute',
          top: 156,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          opacity: cardEntrance,
          transform: `translateY(${(1 - cardEntrance) * -30}px)`,
          zIndex: 30,
        }}
      >
        {/* Rótulo de Categoria: O Problema */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '6px 20px',
            backgroundColor: '#0F172A',
            border: '1.5px solid rgba(239, 68, 68, 0.4)',
            borderRadius: 999,
            boxShadow: '0 8px 20px rgba(0, 0, 0, 0.6)',
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              backgroundColor: '#EF4444',
              boxShadow: '0 0 10px #EF4444',
              transform: `scale(${pulse})`,
            }}
          />
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: '#F87171',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}
          >
            O Problema
          </span>
        </div>

        {/* Card Dinâmico de Contexto Compacto com 100% de legibilidade */}
        <div
          style={{
            width: '100%',
            maxWidth: 880,
            backgroundColor: '#0B0F19',
            border: '1.5px solid rgba(255, 255, 255, 0.12)',
            borderRadius: 20,
            padding: '12px 20px',
            boxShadow: '0 12px 30px rgba(0, 0, 0, 0.85)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            position: 'relative',
            minHeight: 100,
            justifyContent: 'center',
          }}
        >
          {/* Fase 1: Dois clientes ao mesmo tempo */}
          {!isPhase2 ? (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
                width: '100%',
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 40,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  textTransform: 'uppercase',
                  lineHeight: 1.15,
                  textWrap: 'balance',
                }}
              >
                Dois Clientes ao Mesmo Tempo
              </span>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  backgroundColor: 'rgba(239, 68, 68, 0.18)',
                  border: '1px solid rgba(239, 68, 68, 0.4)',
                  padding: '3px 14px',
                  borderRadius: 10,
                }}
              >
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 700,
                    color: '#FCA5A5',
                  }}
                >
                  ⚠️ Conflito diário de agenda
                </span>
              </div>
            </div>
          ) : (
            /* Fase 2: Perdendo tempo desfazendo a confusão */
            <div
              style={{
                opacity: phase2Entrance,
                transform: `scale(${0.96 + phase2Entrance * 0.04})`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
                width: '100%',
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 40,
                  fontWeight: 900,
                  color: '#FFA94D',
                  textTransform: 'uppercase',
                  lineHeight: 1.15,
                  textWrap: 'balance',
                }}
              >
                Perdendo Tempo na Confusão
              </span>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  backgroundColor: 'rgba(255, 169, 77, 0.18)',
                  border: '1px solid rgba(255, 169, 77, 0.4)',
                  padding: '3px 14px',
                  borderRadius: 10,
                }}
              >
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 700,
                    color: '#CBD5E1',
                  }}
                >
                  ⏱️ Remarcações manuais estressantes
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
