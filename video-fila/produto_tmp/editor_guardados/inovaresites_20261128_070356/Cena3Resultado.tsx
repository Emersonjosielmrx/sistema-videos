import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {CORES} from './constants';

interface Cena3Props {
  fontFamily: string;
}

export const Cena3Resultado: React.FC<Cena3Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Transição de entrada suave da cena
  const cenaOpacity = interpolate(frame, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Movimento de câmera contínuo no fundo (1.00 para 1.08)
  const scaleFundo = interpolate(frame, [0, 202], [1.0, 1.08], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const panFundoY = interpolate(frame, [0, 202], [0, -30], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Header superior
  const badgeSpring = spring({
    frame: frame - 2,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // Card 1 — ativação no frame 8 (~19.50s no áudio: "Hoje o cliente assiste à demonstração")
  const card1Spring = spring({
    frame: frame - 8,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // Card 2 — ativação no frame 68 (~21.50s no áudio: "tira as dúvidas sozinho")
  const card2Spring = spring({
    frame: frame - 68,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // Card 3 — ativação no frame 114 (~23.05s no áudio: "decide a compra com mais segurança")
  const card3Spring = spring({
    frame: frame - 114,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // Progresso da linha luminosa vertical conectando os 3 cards
  const timelineProgress = interpolate(frame, [10, 125], [0.12, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Opacidades equilibradas conforme recomendação dos verificadores:
  // Itens inativos mantêm ~60% de opacidade com texto em cinza claro (#D4D4D8) garantindo legibilidade imediata
  const opacidadeCard1 = frame < 68 ? 1.0 : 0.85;
  const opacidadeCard2 = frame < 68 ? 0.60 : frame < 114 ? 1.0 : 0.85;
  const opacidadeCard3 = frame < 114 ? 0.60 : 1.0;

  // Brilho contínuo passando pelo Card atualmente ativo
  const brilhoCard = interpolate((frame * 2.8) % 100, [0, 60], [-100, 260], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Flutuação contínua suave da cena
  const floatGeral = Math.sin(frame / 16) * 4;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#07080D',
        overflow: 'hidden',
        opacity: cenaOpacity,
      }}
    >
      {/* Background Visualmente Rico Focado em Conversão e Alta Tecnologia */}
      <AbsoluteFill
        style={{
          transform: `scale(${scaleFundo}) translateY(${panFundoY}px)`,
          transformOrigin: 'center center',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 50% 40%, #19142E 0%, #0B0E18 60%, #05060A 100%)',
          }}
        />

        {/* Linhas de grade técnica limpas */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(rgba(236, 72, 153, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(236, 72, 153, 0.08) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            opacity: 0.65,
          }}
        />

        {/* Glows de iluminação nas cores da marca */}
        <div
          style={{
            position: 'absolute',
            top: '25%',
            right: '10%',
            width: 500,
            height: 500,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(236, 72, 153, 0.24) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '25%',
            left: '10%',
            width: 480,
            height: 480,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(34, 197, 94, 0.20) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
      </AbsoluteFill>

      {/* HEADER SUPERIOR (y=160 a 285) */}
      <div
        style={{
          position: 'absolute',
          top: 160,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          zIndex: 25,
        }}
      >
        {badgeSpring > 0.01 && (
          <div
            style={{
              transform: `scale(${badgeSpring})`,
              opacity: 1,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '6px 22px',
              borderRadius: 50,
              backgroundColor: '#0B0D13',
              border: `1.5px solid ${CORES.bordaDestaque}`,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.75)',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 30,
                fontWeight: 900,
                color: CORES.marca,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              O Resultado
            </span>
          </div>
        )}

        <div
          style={{
            padding: '8px 26px',
            borderRadius: 16,
            backgroundColor: 'rgba(11, 13, 19, 0.94)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            boxShadow: '0 8px 25px rgba(0, 0, 0, 0.8)',
          }}
        >
          <span
            style={{
              fontFamily,
              fontSize: 34,
              fontWeight: 800,
              color: CORES.textoClaro,
            }}
          >
            MAIS SEGURANÇA NA DECISÃO
          </span>
        </div>
      </div>

      {/* 3 ETAPAS DINÂMICAS AMPLAMENTE DISTRIBUÍDAS VERTICALMENTE (y=410 a 1260)
          Centralizado no centro óptico, eliminando o vácuo escuro de 500px */}
      <div
        style={{
          position: 'absolute',
          top: 410,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 86,
          zIndex: 20,
          transform: `translateY(${floatGeral}px)`,
        }}
      >
        {/* LINHA LUMINOSA VERTICAL CONECTANDO OS PASSOS (Demonstra continuidade do processo) */}
        <div
          style={{
            position: 'absolute',
            left: 76,
            top: 76,
            bottom: 76,
            width: 4,
            backgroundColor: 'rgba(255, 255, 255, 0.12)',
            zIndex: 1,
            borderRadius: 2,
          }}
        >
          <div
            style={{
              width: '100%',
              height: `${timelineProgress * 100}%`,
              background: `linear-gradient(180deg, ${CORES.marca} 0%, #22C55E 100%)`,
              boxShadow: `0 0 14px ${CORES.marca}`,
              borderRadius: 2,
            }}
          />
        </div>

        {/* Etapa 1: "Assiste à demonstração" */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            overflow: 'hidden',
            transform: `scale(${card1Spring})`,
            opacity: opacidadeCard1,
            backgroundColor: '#0B0D14',
            borderRadius: 30,
            padding: '38px 36px',
            border: `2px solid ${
              frame < 68 ? CORES.marca : 'rgba(255, 255, 255, 0.16)'
            }`,
            boxShadow:
              frame < 68
                ? `0 18px 45px rgba(236, 72, 153, 0.40), 0 0 25px rgba(236, 72, 153, 0.25)`
                : '0 10px 28px rgba(0, 0, 0, 0.75)',
            display: 'flex',
            alignItems: 'center',
            gap: 26,
            transition: 'border 0.3s ease, opacity 0.3s ease',
          }}
        >
          {/* Brilho quando o card está ativamente em foco */}
          {frame < 68 && (
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: `${brilhoCard}%`,
                width: 140,
                height: '100%',
                background:
                  'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.25), transparent)',
                transform: 'skewX(-25deg)',
                pointerEvents: 'none',
              }}
            />
          )}

          {/* Ícone 1: Play / Vídeo em exibição ou Check verde após concluído */}
          <div
            style={{
              width: 82,
              height: 82,
              borderRadius: 24,
              background:
                frame >= 68
                  ? '#15803D'
                  : CORES.marcaGradiente,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow:
                frame >= 68
                  ? '0 0 20px #22C55E'
                  : `0 0 26px ${CORES.marca}`,
            }}
          >
            {frame >= 68 ? (
              <span style={{fontSize: 40, fontWeight: 900, color: '#FFFFFF'}}>✓</span>
            ) : (
              <svg width="36" height="36" viewBox="0 0 24 24" fill="#FFFFFF">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            )}
          </div>

          <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 800,
                color: frame < 68 ? CORES.marca : frame >= 68 ? '#22C55E' : CORES.textoMuted,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              1. Vídeo na Página
            </span>
            <span
              style={{
                fontFamily,
                fontSize: 42,
                fontWeight: 900,
                color: CORES.textoClaro,
                lineHeight: 1.15,
              }}
            >
              Assiste à demonstração
            </span>
          </div>
        </div>

        {/* Etapa 2: "Tira as dúvidas sozinho" */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            overflow: 'hidden',
            transform: `scale(${frame < 68 ? 0.98 : card2Spring})`,
            opacity: opacidadeCard2,
            backgroundColor: '#0B0D14',
            borderRadius: 30,
            padding: '38px 36px',
            border: `2px solid ${
              frame >= 68 && frame < 114
                ? CORES.marca
                : frame >= 114
                ? 'rgba(255, 255, 255, 0.16)'
                : 'rgba(255, 255, 255, 0.20)'
            }`,
            boxShadow:
              frame >= 68 && frame < 114
                ? `0 18px 45px rgba(236, 72, 153, 0.40), 0 0 25px rgba(236, 72, 153, 0.25)`
                : '0 10px 28px rgba(0, 0, 0, 0.75)',
            display: 'flex',
            alignItems: 'center',
            gap: 26,
            transition: 'border 0.3s ease, opacity 0.3s ease',
          }}
        >
          {/* Brilho quando o card está ativo */}
          {frame >= 68 && frame < 114 && (
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: `${brilhoCard}%`,
                width: 140,
                height: '100%',
                background:
                  'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.25), transparent)',
                transform: 'skewX(-25deg)',
                pointerEvents: 'none',
              }}
            />
          )}

          {/* Ícone 2: Lâmpada de Clareza ou Check verde após concluído */}
          <div
            style={{
              width: 82,
              height: 82,
              borderRadius: 24,
              background:
                frame >= 114
                  ? '#15803D'
                  : frame >= 68
                  ? CORES.marcaGradiente
                  : 'rgba(255, 255, 255, 0.14)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow:
                frame >= 114
                  ? '0 0 20px #22C55E'
                  : frame >= 68
                  ? `0 0 26px ${CORES.marca}`
                  : 'none',
            }}
          >
            {frame >= 114 ? (
              <span style={{fontSize: 40, fontWeight: 900, color: '#FFFFFF'}}>✓</span>
            ) : (
              <svg
                width="38"
                height="38"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 18h6" />
                <path d="M10 22h4" />
                <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
              </svg>
            )}
          </div>

          <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 800,
                color:
                  frame >= 68 && frame < 114
                    ? CORES.marca
                    : frame >= 114
                    ? '#22C55E'
                    : CORES.textoSecundario,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              2. Clareza Imediata
            </span>
            <span
              style={{
                fontFamily,
                fontSize: 42,
                fontWeight: 900,
                color: CORES.textoClaro,
                lineHeight: 1.15,
              }}
            >
              Tira as dúvidas sozinho
            </span>
          </div>
        </div>

        {/* Etapa 3: "Decide a compra com mais segurança" */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            overflow: 'hidden',
            transform: `scale(${frame < 114 ? 0.98 : card3Spring})`,
            opacity: opacidadeCard3,
            backgroundColor: '#0B0D14',
            borderRadius: 30,
            padding: '38px 36px',
            border: `2.5px solid ${
              frame >= 114 ? CORES.marca : 'rgba(255, 255, 255, 0.20)'
            }`,
            boxShadow:
              frame >= 114
                ? `0 20px 50px rgba(236, 72, 153, 0.50), 0 0 35px rgba(236, 72, 153, 0.35)`
                : '0 10px 28px rgba(0, 0, 0, 0.75)',
            display: 'flex',
            alignItems: 'center',
            gap: 26,
            transition: 'border 0.3s ease, opacity 0.3s ease',
          }}
        >
          {/* Brilho quando o card está ativo */}
          {frame >= 114 && (
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: `${brilhoCard}%`,
                width: 150,
                height: '100%',
                background:
                  'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.32), transparent)',
                transform: 'skewX(-25deg)',
                pointerEvents: 'none',
              }}
            />
          )}

          {/* Ícone 3: Check de confirmação de segurança e compra */}
          <div
            style={{
              width: 82,
              height: 82,
              borderRadius: 24,
              background:
                frame >= 114 ? CORES.marcaGradiente : 'rgba(255, 255, 255, 0.14)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 40,
              fontWeight: 900,
              color: '#FFFFFF',
              fontFamily,
              flexShrink: 0,
              boxShadow: frame >= 114 ? `0 0 28px ${CORES.marca}` : 'none',
            }}
          >
            ✓
          </div>

          <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 800,
                color: frame >= 114 ? CORES.marca : CORES.textoSecundario,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              3. Conversão Concluída
            </span>
            <span
              style={{
                fontFamily,
                fontSize: 42,
                fontWeight: 900,
                color: '#FFFFFF',
                lineHeight: 1.15,
              }}
            >
              Decide a compra com segurança
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
