import React from 'react';
import {
  AbsoluteFill,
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

export const Cena3Dono: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Enquadramento punch-in mais fechado (1.16 -> 1.26) para diferenciar da Cena 1
  const videoScale = interpolate(frame, [0, 234], [1.16, 1.26], {
    extrapolateRight: 'clamp',
  });

  // Painel flutuante lateral-superior (quebra o molde central da Cena 1)
  const panelSpring = spring({
    frame: frame - 4,
    fps,
    config: {damping: 14, stiffness: 130},
  });

  // Check 1: "cada chamado aberto" (~frame 28)
  const item1Spring = spring({
    frame: frame - 24,
    fps,
    config: {damping: 12, stiffness: 150},
  });

  // Check 2: "junto com o histórico" (~frame 105)
  const item2Spring = spring({
    frame: frame - 100,
    fps,
    config: {damping: 12, stiffness: 150},
  });

  // Check 3: "sem perder nenhum detalhe" (~frame 155)
  const item3Spring = spring({
    frame: frame - 150,
    fps,
    config: {damping: 12, stiffness: 150},
  });

  const panelFloat = Math.sin(frame / 10) * 5;

  // Pulso no indicador de sucesso
  const successPulse = Math.sin(frame / 6) * 0.2 + 0.8;

  // Transição de saída
  const sceneOpacity = interpolate(frame, [222, 233], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{opacity: sceneOpacity, backgroundColor: '#0F172A'}}>
      {/* Vídeo do Dono descido para garantir headroom limpo no topo */}
      <AbsoluteFill
        style={{
          transform: `translateY(110px) scale(${videoScale})`,
          transformOrigin: '50% 42%',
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

      {/* Gradiente escuro no topo para contraste perfeito */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 360,
          background:
            'linear-gradient(180deg, rgba(15, 23, 42, 0.96) 0%, rgba(15, 23, 42, 0.72) 55%, rgba(15, 23, 42, 0) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Painel Flutuante de Controle no Topo (y: 158 a 320) — Layout distinto da Cena 1, rosto 100% livre */}
      <AbsoluteFill style={{padding: '0 60px', pointerEvents: 'none'}}>
        <div
          style={{
            position: 'absolute',
            top: 158,
            left: 60,
            right: 60,
            background: 'rgba(15, 23, 42, 0.92)',
            border: '2px solid rgba(74, 222, 128, 0.65)',
            borderRadius: 22,
            padding: '14px 22px',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            boxShadow: '0 14px 36px rgba(0, 0, 0, 0.75)',
            opacity: panelSpring,
            transform: `translateY(${interpolate(panelSpring, [0, 1], [-20, 0]) + panelFloat}px)`,
          }}
        >
          {/* Cabeçalho do painel */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  background: '#4ADE80',
                  opacity: successPulse,
                  boxShadow: '0 0 12px #4ADE80',
                }}
              />
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 900,
                  color: '#86EFAC',
                  letterSpacing: 1,
                  textTransform: 'uppercase',
                }}
              >
                O RESULTADO • CRM ATIVO
              </span>
            </div>
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 800,
                color: '#7DD3FC',
              }}
            >
              Chatwoot IA
            </span>
          </div>

          {/* Checklist horizontal de 3 etapas acendendo com a fala */}
          <div style={{display: 'flex', gap: 10, justifyContent: 'space-between'}}>
            <div
              style={{
                flex: 1,
                background: frame >= 24 ? 'rgba(21, 128, 61, 0.35)' : 'rgba(30, 41, 59, 0.7)',
                border: frame >= 24 ? '1.5px solid #4ADE80' : '1.5px solid rgba(148, 163, 184, 0.3)',
                borderRadius: 12,
                padding: '6px 12px',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                transform: `scale(${interpolate(item1Spring, [0, 1], [0.95, 1])})`,
              }}
            >
              <span style={{fontSize: 32, color: frame >= 24 ? '#4ADE80' : '#64748B', fontWeight: 900}}>✓</span>
              <span style={{fontFamily, fontSize: 32, fontWeight: 800, color: '#FFFFFF', whiteSpace: 'nowrap'}}>
                Chamados
              </span>
            </div>

            <div
              style={{
                flex: 1,
                background: frame >= 100 ? 'rgba(21, 128, 61, 0.35)' : 'rgba(30, 41, 59, 0.7)',
                border: frame >= 100 ? '1.5px solid #4ADE80' : '1.5px solid rgba(148, 163, 184, 0.3)',
                borderRadius: 12,
                padding: '6px 12px',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                transform: `scale(${interpolate(item2Spring, [0, 1], [0.95, 1])})`,
              }}
            >
              <span style={{fontSize: 32, color: frame >= 100 ? '#4ADE80' : '#64748B', fontWeight: 900}}>✓</span>
              <span style={{fontFamily, fontSize: 32, fontWeight: 800, color: '#FFFFFF', whiteSpace: 'nowrap'}}>
                Histórico
              </span>
            </div>

            <div
              style={{
                flex: 1,
                background: frame >= 150 ? 'rgba(2, 132, 199, 0.35)' : 'rgba(30, 41, 59, 0.7)',
                border: frame >= 150 ? '1.5px solid #38BDF8' : '1.5px solid rgba(148, 163, 184, 0.3)',
                borderRadius: 12,
                padding: '6px 12px',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                transform: `scale(${interpolate(item3Spring, [0, 1], [0.95, 1])})`,
              }}
            >
              <span style={{fontSize: 32, color: frame >= 150 ? '#38BDF8' : '#64748B', fontWeight: 900}}>✓</span>
              <span style={{fontFamily, fontSize: 32, fontWeight: 800, color: '#FFFFFF', whiteSpace: 'nowrap'}}>
                Sem perdas
              </span>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
