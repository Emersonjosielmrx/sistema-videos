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

export const Cena2: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Corte de escala para quebra de molde imediata em relação à Cena 1 (punch-in close-up de 1.16 a 1.22)
  const videoScale = interpolate(frame, [0, 221], [1.16, 1.22], {
    extrapolateRight: 'clamp',
  });

  // Entrada em mola do card superior
  const cardEntrance = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  // Transição direta e nítida aos ~3.4s (frame 102), mantendo 100% de opacidade e cores luminosas constantes
  const isPhase2 = frame >= 102;
  const phase2Spring = spring({
    frame: frame - 102,
    fps,
    config: {damping: 14, stiffness: 160},
  });

  // Pulso do indicador
  const pulse = 1 + Math.sin(frame * 0.18) * 0.05;

  // Entrada animada da mensagem de agendamento da IA
  const bubbleEntrance = spring({
    frame: frame - 12,
    fps,
    config: {damping: 12, stiffness: 150},
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#0B0D13', overflow: 'hidden'}}>
      {/* Vídeo do Dono com enquadramento alternado (punch-in diferenciado da Cena 1) */}
      <AbsoluteFill
        style={{
          transform: `scale(${videoScale}) translateY(20px)`,
          transformOrigin: 'center 38%',
        }}
      >
        <OffthreadVideo
          src={staticFile('dono_2.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </AbsoluteFill>

      {/* Véu protetor superior e inferior */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(11, 13, 19, 0.90) 0%, rgba(11, 13, 19, 0.45) 20%, rgba(11, 13, 19, 0) 34%, rgba(11, 13, 19, 0) 65%, rgba(11, 13, 19, 0.75) 85%, rgba(11, 13, 19, 0.95) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Rótulo de Categoria e Card no Topo (Zona Segura y=154, compacto com amplo respiro até a cabeça) */}
      <div
        style={{
          position: 'absolute',
          top: 154,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          opacity: cardEntrance,
          transform: `translateY(${(1 - cardEntrance) * -25}px)`,
          zIndex: 30,
        }}
      >
        {/* Rótulo de Categoria: Como Funciona (sem redundância de "IA Ativa") */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '6px 20px',
            backgroundColor: '#0F172A',
            border: '1.5px solid rgba(255, 169, 77, 0.5)',
            borderRadius: 999,
            boxShadow: '0 8px 20px rgba(0, 0, 0, 0.6)',
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              backgroundColor: '#FFA94D',
              boxShadow: '0 0 10px #FFA94D',
              transform: `scale(${pulse})`,
            }}
          />
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: '#FFA94D',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}
          >
            Como Funciona
          </span>
        </div>

        {/* Card Dinâmico com 100% de contraste luminoso constante sem sobreposição */}
        <div
          style={{
            width: '100%',
            maxWidth: 880,
            backgroundColor: '#0B0F19',
            border: '1.5px solid rgba(255, 255, 255, 0.16)',
            borderRadius: 22,
            padding: '12px 20px',
            boxShadow:
              '0 14px 35px rgba(0, 0, 0, 0.9), 0 0 25px rgba(37, 211, 102, 0.12)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            minHeight: 120,
            justifyContent: 'center',
          }}
        >
          {/* Fase 1: IA agenda direto no WhatsApp (100% de opacidade) */}
          {!isPhase2 ? (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
                width: '100%',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <div
                  style={{
                    backgroundColor: '#005C4B',
                    padding: '3px 12px',
                    borderRadius: 8,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <span style={{fontSize: 20}}>💬</span>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 700,
                      color: '#E2E8F0',
                    }}
                  >
                    WhatsApp IA
                  </span>
                </div>
                <span
                  style={{
                    fontFamily,
                    fontSize: 38,
                    fontWeight: 900,
                    color: '#FFFFFF',
                    textTransform: 'uppercase',
                    textShadow: '0 2px 8px rgba(0,0,0,0.8)',
                  }}
                >
                  Agenda Direto no WhatsApp
                </span>
              </div>

              {/* Balão de confirmação */}
              <div
                style={{
                  opacity: bubbleEntrance,
                  transform: `scale(${0.94 + bubbleEntrance * 0.06})`,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  backgroundColor: '#064E3B',
                  border: '1.5px solid #10B981',
                  padding: '6px 18px',
                  borderRadius: 12,
                  boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)',
                }}
              >
                <span style={{color: '#34D399', fontSize: 24, fontWeight: 900}}>✓</span>
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 800,
                    color: '#ECFDF5',
                  }}
                >
                  Agendamento automático com IA
                </span>
              </div>
            </div>
          ) : (
            /* Fase 2: Sem Conflito de Horário (Tipografia em Laranja Luminoso e Branco, 100% de Opacidade) */
            <div
              style={{
                opacity: 1,
                transform: `translateY(${(1 - phase2Spring) * 12}px)`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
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
                  textShadow: '0 2px 12px rgba(0,0,0,0.95), 0 0 20px rgba(255, 169, 77, 0.4)',
                }}
              >
                Sem Conflito de Horário
              </span>

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  backgroundColor: '#0369A1',
                  border: '1.5px solid #38BDF8',
                  padding: '6px 18px',
                  borderRadius: 12,
                  boxShadow: '0 4px 15px rgba(56, 189, 248, 0.35)',
                }}
              >
                <span style={{color: '#38BDF8', fontSize: 24, fontWeight: 900}}>✓</span>
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 800,
                    color: '#FFFFFF',
                  }}
                >
                  Sem duplo agendamento no WhatsApp
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
