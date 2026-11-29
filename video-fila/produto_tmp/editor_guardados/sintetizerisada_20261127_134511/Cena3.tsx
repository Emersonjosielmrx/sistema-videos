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

export const Cena3: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Movimento de câmera dinâmico com enquadramento focado no rosto para continuidade cênica
  const videoScale = interpolate(frame, [0, 245], [1.18, 1.24], {
    extrapolateRight: 'clamp',
  });

  // Entrada em mola do HUD superior a partir do centro desde o primeiro frame
  const hudEntrance = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  const hudFadeOut = interpolate(frame, [230, 245], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Entrada dos tópicos de resultado com 100% de visibilidade desde o primeiro frame:
  // 1: 'Organizada' - 100% visível desde frame 0 sincronizado à fala 'Minha agenda fica organizada'
  const badge1Entrance = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // 2: 'Sem Duplo' - entra aos ~2.5s (frame 75) sincronizado com 'sem duplo agendamento'
  const badge2Entrance = spring({
    frame: frame - 75,
    fps,
    config: {damping: 12, stiffness: 160},
  });

  // 3: '24 Horas' - entra aos ~5.2s (frame 155) sincronizado com '24 horas'
  const badge3Entrance = spring({
    frame: frame - 155,
    fps,
    config: {damping: 12, stiffness: 160},
  });

  // Pulso do selo de 24 horas
  const pulse24h = 1 + Math.sin(frame * 0.22) * 0.05;

  return (
    <AbsoluteFill style={{backgroundColor: '#0B0D13', overflow: 'hidden'}}>
      {/* Vídeo do Dono em Tela Cheia focado no rosto */}
      <AbsoluteFill
        style={{
          transform: `scale(${videoScale}) translateY(20px)`,
          transformOrigin: 'center 32%',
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
      </AbsoluteFill>

      {/* Véu protetor superior e inferior */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(11, 13, 19, 0.90) 0%, rgba(11, 13, 19, 0.45) 18%, rgba(11, 13, 19, 0) 30%, rgba(11, 13, 19, 0) 65%, rgba(11, 13, 19, 0.75) 85%, rgba(11, 13, 19, 0.95) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Rótulo e Painel de Conquistas no Topo (Zona Segura y=154, fit-content centralizado sem espaço vazio) */}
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
          opacity: hudEntrance * hudFadeOut,
          transform: `scale(${0.92 + hudEntrance * 0.08})`,
          zIndex: 30,
        }}
      >
        {/* Rótulo de Categoria: O Resultado */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '6px 20px',
            backgroundColor: '#0F172A',
            border: '1.5px solid rgba(255, 169, 77, 0.5)',
            borderRadius: 999,
            boxShadow: '0 6px 18px rgba(0, 0, 0, 0.6)',
          }}
        >
          <span style={{fontSize: 22}}>🏆</span>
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
            O Resultado
          </span>
        </div>

        {/* Card de Resultado Compacto Centralizado (fit-content com título descritivo e tags alinhadas) */}
        <div
          style={{
            width: 'fit-content',
            maxWidth: 880,
            backgroundColor: '#0B0F19',
            border: '1.5px solid rgba(255, 255, 255, 0.16)',
            borderRadius: 22,
            padding: '14px 28px',
            boxShadow: '0 12px 35px rgba(0, 0, 0, 0.9)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
          }}
        >
          {/* Título Concreto do Resultado */}
          <span
            style={{
              fontFamily,
              fontSize: 36,
              fontWeight: 900,
              color: '#FFFFFF',
              textTransform: 'uppercase',
              letterSpacing: '0.02em',
              textShadow: '0 2px 10px rgba(0,0,0,0.85)',
            }}
          >
            Agenda Organizada • Zero Conflitos
          </span>

          {/* Linha de Selos Centralizados com Entrada Sequencial Escalonada */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
              flexWrap: 'nowrap',
            }}
          >
            {/* Item 1: 'Organizada' (100% visível desde frame 0 com opacidade total) */}
            <div
              style={{
                opacity: badge1Entrance,
                transform: `scale(${badge1Entrance})`,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '8px 18px',
                borderRadius: 14,
                backgroundColor: '#166534',
                border: '1.5px solid #22C55E',
                boxShadow: '0 4px 15px rgba(34, 197, 94, 0.35)',
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 900,
                  color: '#4ADE80',
                }}
              >
                ✓
              </span>
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  whiteSpace: 'nowrap',
                }}
              >
                Organizada
              </span>
            </div>

            {/* Item 2: Disparado em 'sem duplo agendamento' aos 2.5s */}
            {frame >= 70 && (
              <div
                style={{
                  opacity: badge2Entrance,
                  transform: `scale(${badge2Entrance})`,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 18px',
                  borderRadius: 14,
                  backgroundColor: '#0369A1',
                  border: '1.5px solid #38BDF8',
                  boxShadow: '0 4px 15px rgba(56, 189, 248, 0.35)',
                }}
              >
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 900,
                    color: '#7DD3FC',
                  }}
                >
                  ✓
                </span>
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 800,
                    color: '#FFFFFF',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Sem Duplo
                </span>
              </div>
            )}

            {/* Item 3: Disparado em '24 horas' aos 5.2s */}
            {frame >= 150 && (
              <div
                style={{
                  opacity: badge3Entrance,
                  transform: `scale(${badge3Entrance * pulse24h})`,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 18px',
                  borderRadius: 14,
                  backgroundColor: '#FFA94D',
                  border: '1.5px solid #FFA94D',
                  boxShadow: '0 0 20px rgba(255, 169, 77, 0.65)',
                }}
              >
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 900,
                    color: '#1F2937',
                  }}
                >
                  ⚡
                </span>
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 900,
                    color: '#1F2937',
                    whiteSpace: 'nowrap',
                  }}
                >
                  24 Horas
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
