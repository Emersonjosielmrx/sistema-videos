import React from 'react';
import {
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Img,
} from 'remotion';

type Props = {
  fontFamily: string;
};

export const Cena3: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Transições da cena (200 frames / 18.94s a 25.59s)
  const fadeIn = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [188, 200], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = Math.min(fadeIn, fadeOut);

  // Câmera contínua forte no b-roll (push-in + drift lateral para matar estática)
  const bgScale = interpolate(frame, [0, 200], [1.08, 1.28], {
    extrapolateRight: 'clamp',
  });
  const bgTranslateX = interpolate(frame, [0, 200], [-35, 35], {
    extrapolateRight: 'clamp',
  });
  const bgTranslateY = interpolate(frame, [0, 200], [10, -20], {
    extrapolateRight: 'clamp',
  });

  // Movimento de partículas de luz ambiente
  const lightPulse = 0.5 + Math.sin(frame * 0.08) * 0.3;

  // Grade de Calendário (Demonstração do produto em ação)
  const calSpring = spring({
    frame,
    fps,
    config: {damping: 12, mass: 0.6, stiffness: 120},
  });

  // Preenchimento automático dos horários no calendário:
  // Slot 1 (14:00 - Mariana): confirmado no frame 35
  const slot1Spring = spring({
    frame: Math.max(0, frame - 35),
    fps,
    config: {damping: 10, mass: 0.5, stiffness: 140},
  });

  // Slot 2 (15:00 - Lucas): confirmado sem conflito no frame 75
  const slot2Spring = spring({
    frame: Math.max(0, frame - 75),
    fps,
    config: {damping: 10, mass: 0.5, stiffness: 140},
  });

  // Notificação toast de confirmação surgindo aos 130 frames
  const toastSpring = spring({
    frame: Math.max(0, frame - 130),
    fps,
    config: {damping: 11, mass: 0.5, stiffness: 130},
  });

  // Animação dos 3 cards de benefícios com trajetória lateral escalonada e amortecimento elástico:
  // Card 1: frame 15 (19.43s) - "Minha rotina agora tem agendamentos automáticos"
  const card1Spring = spring({
    frame: Math.max(0, frame - 15),
    fps,
    config: {damping: 10, mass: 0.6, stiffness: 120},
  });

  // Card 2: frame 95 (22.11s) - "vinte e quatro horas"
  const card2Spring = spring({
    frame: Math.max(0, frame - 95),
    fps,
    config: {damping: 10, mass: 0.6, stiffness: 120},
  });

  // Card 3: frame 125 (23.1s) - "sem duplo agendamento"
  const card3Spring = spring({
    frame: Math.max(0, frame - 125),
    fps,
    config: {damping: 10, mass: 0.6, stiffness: 120},
  });

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        fontFamily,
        opacity,
      }}
    >
      {/* Imagem b-roll de Recepção com Motion Pan/Push Forte */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          transform: `scale(${bgScale}) translate(${bgTranslateX}px, ${bgTranslateY}px)`,
          transformOrigin: 'center center',
        }}
      >
        <Img
          src={staticFile('img_3.jpg')}
          style={{width: '100%', height: '100%', objectFit: 'cover'}}
        />
      </div>

      {/* Partículas / Bokeh de Luz Âmbar Volumétrica */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '30%',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(245, 158, 11, 0.28) 0%, rgba(245, 158, 11, 0) 70%)',
          opacity: lightPulse,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '25%',
          right: '10%',
          width: 450,
          height: 450,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(34, 197, 94, 0.2) 0%, rgba(34, 197, 94, 0) 70%)',
          opacity: lightPulse,
          pointerEvents: 'none',
        }}
      />

      {/* Overlays de Contraste e Atmosfera Escura */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 40%, rgba(15, 23, 42, 0.72) 0%, rgba(11, 13, 19, 0.94) 85%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(15, 23, 42, 0.88) 0%, rgba(15, 23, 42, 0.35) 35%, rgba(11, 13, 19, 0.88) 80%, rgba(11, 13, 19, 0.98) 100%)',
        }}
      />

      {/* Top Header Badge (y >= 150) */}
      <div
        style={{
          position: 'absolute',
          top: 168,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 30,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '8px 24px',
            borderRadius: 24,
            background: 'rgba(31, 41, 55, 0.94)',
            border: '1.5px solid rgba(245, 158, 11, 0.6)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)',
          }}
        >
          <span style={{fontSize: 28}}>✨</span>
          <span
            style={{
              fontSize: 32,
              fontWeight: 800,
              color: '#F9FAFB',
              letterSpacing: 1.2,
              textTransform: 'uppercase',
            }}
          >
            O Resultado • Software em Ação
          </span>
        </div>
      </div>

      {/* 1. Demonstração Visual do Produto em Ação: Grade de Calendário Dinâmico (y=235 a y=640) */}
      <div
        style={{
          position: 'absolute',
          top: 236,
          left: 60,
          right: 60,
          zIndex: 25,
          transform: `scale(${calSpring})`,
          opacity: Math.min(1, frame / 8),
        }}
      >
        <div
          style={{
            background: 'rgba(17, 24, 39, 0.95)',
            borderRadius: 28,
            border: '2px solid rgba(255, 255, 255, 0.16)',
            padding: '20px 26px',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.8), 0 0 30px rgba(34, 197, 94, 0.15)',
            backdropFilter: 'blur(16px)',
          }}
        >
          {/* Header da Grade */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 16,
              borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
              paddingBottom: 12,
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <span style={{fontSize: 28}}>📅</span>
              <span style={{fontSize: 32, fontWeight: 800, color: '#FFFFFF'}}>
                Agenda Inteligente IA
              </span>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                background: 'rgba(34, 197, 94, 0.15)',
                padding: '4px 14px',
                borderRadius: 12,
                border: '1px solid rgba(34, 197, 94, 0.4)',
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  background: '#22C55E',
                  boxShadow: '0 0 8px #22C55E',
                }}
              />
              <span style={{fontSize: 28, fontWeight: 700, color: '#4ADE80'}}>
                Sincronizado 24h
              </span>
            </div>
          </div>

          {/* Slots de Horários com Preenchimento Automático em Tempo Real */}
          <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
            {/* Slot 1: 14:00 Mariana Costa */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background:
                  frame >= 35 ? 'rgba(5, 46, 22, 0.85)' : 'rgba(31, 41, 55, 0.7)',
                border:
                  frame >= 35
                    ? '1.5px solid #22C55E'
                    : '1.5px solid rgba(255, 255, 255, 0.1)',
                padding: '12px 20px',
                borderRadius: 16,
                transform: frame >= 35 ? `scale(${slot1Spring})` : 'scale(1)',
                transition: 'background 0.3s',
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                <span
                  style={{
                    fontSize: 34,
                    fontWeight: 900,
                    color: frame >= 35 ? '#86EFAC' : '#9CA3AF',
                  }}
                >
                  14:00
                </span>
                <span style={{fontSize: 32, fontWeight: 700, color: '#FFFFFF'}}>
                  Mariana Costa • Consulta
                </span>
              </div>
              <div
                style={{
                  background: frame >= 35 ? '#22C55E' : 'rgba(255, 255, 255, 0.15)',
                  color: frame >= 35 ? '#052E16' : '#9CA3AF',
                  padding: '4px 14px',
                  borderRadius: 10,
                  fontSize: 28,
                  fontWeight: 800,
                }}
              >
                {frame >= 35 ? '✓ PREENCHIDO' : 'LIVRE'}
              </div>
            </div>

            {/* Slot 2: 15:00 Lucas Ramos (Sem Conflito!) */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background:
                  frame >= 75 ? 'rgba(5, 46, 22, 0.85)' : 'rgba(31, 41, 55, 0.7)',
                border:
                  frame >= 75
                    ? '1.5px solid #22C55E'
                    : '1.5px solid rgba(255, 255, 255, 0.1)',
                padding: '12px 20px',
                borderRadius: 16,
                transform: frame >= 75 ? `scale(${slot2Spring})` : 'scale(1)',
                transition: 'background 0.3s',
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                <span
                  style={{
                    fontSize: 34,
                    fontWeight: 900,
                    color: frame >= 75 ? '#86EFAC' : '#9CA3AF',
                  }}
                >
                  15:00
                </span>
                <span style={{fontSize: 32, fontWeight: 700, color: '#FFFFFF'}}>
                  Lucas Ramos • Atendimento
                </span>
              </div>
              <div
                style={{
                  background: frame >= 75 ? '#22C55E' : 'rgba(255, 255, 255, 0.15)',
                  color: frame >= 75 ? '#052E16' : '#9CA3AF',
                  padding: '4px 14px',
                  borderRadius: 10,
                  fontSize: 28,
                  fontWeight: 800,
                }}
              >
                {frame >= 75 ? '⚡ SEM CONFLITO' : 'LIVRE'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Pilha de 3 Benefícios Reais com Badges e Trajetórias Elásticas (y=560 a y=1160) */}
      <div
        style={{
          position: 'absolute',
          top: 565,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          zIndex: 20,
        }}
      >
        {/* Card 1: Agendamentos Automáticos (Entra pela esquerda com mola aos 19.43s) */}
        <div
          style={{
            background: 'rgba(17, 24, 39, 0.94)',
            borderRadius: 24,
            border: '2px solid rgba(34, 197, 94, 0.7)',
            padding: '20px 28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow:
              '0 16px 40px rgba(0,0,0,0.7), 0 0 25px rgba(34, 197, 94, 0.2)',
            transform: `scale(${card1Spring}) translateX(${interpolate(
              card1Spring,
              [0, 1],
              [-120, 0]
            )}px)`,
            opacity: Math.min(1, Math.max(0, (frame - 14) / 6)),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <div
              style={{
                width: 62,
                height: 62,
                borderRadius: '50%',
                background: 'rgba(34, 197, 94, 0.2)',
                border: '2px solid #22C55E',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 34,
                color: '#22C55E',
                fontWeight: 900,
                boxShadow: '0 0 14px rgba(34, 197, 94, 0.4)',
              }}
            >
              ✓
            </div>
            <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
              <span style={{fontSize: 36, fontWeight: 900, color: '#FFFFFF'}}>
                Agendamentos Automáticos
              </span>
              <span style={{fontSize: 32, fontWeight: 600, color: '#9CA3AF'}}>
                Direto no WhatsApp com IA
              </span>
            </div>
          </div>
          <div
            style={{
              background: '#22C55E',
              color: '#052E16',
              padding: '8px 18px',
              borderRadius: 14,
              fontSize: 32,
              fontWeight: 900,
              letterSpacing: 0.5,
              boxShadow: '0 4px 12px rgba(34, 197, 94, 0.4)',
            }}
          >
            ATIVO
          </div>
        </div>

        {/* Card 2: Atendimento 24 Horas (Entra pela direita com mola aos 22.11s) */}
        {frame >= 90 && (
          <div
            style={{
              background: 'rgba(17, 24, 39, 0.94)',
              borderRadius: 24,
              border: '2px solid rgba(245, 158, 11, 0.7)',
              padding: '20px 28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow:
                '0 16px 40px rgba(0,0,0,0.7), 0 0 25px rgba(245, 158, 11, 0.25)',
              transform: `scale(${card2Spring}) translateX(${interpolate(
                card2Spring,
                [0, 1],
                [120, 0]
              )}px)`,
              opacity: Math.min(1, Math.max(0, (frame - 93) / 6)),
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
              <div
                style={{
                  width: 62,
                  height: 62,
                  borderRadius: '50%',
                  background: 'rgba(245, 158, 11, 0.2)',
                  border: '2px solid #F59E0B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 34,
                  boxShadow: '0 0 14px rgba(245, 158, 11, 0.4)',
                }}
              >
                ⏰
              </div>
              <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
                <span style={{fontSize: 36, fontWeight: 900, color: '#FFFFFF'}}>
                  Atendimento 24 Horas
                </span>
                <span style={{fontSize: 32, fontWeight: 600, color: '#9CA3AF'}}>
                  Sem perder nenhum cliente
                </span>
              </div>
            </div>
            <div
              style={{
                background: '#F59E0B',
                color: '#121216',
                padding: '8px 18px',
                borderRadius: 14,
                fontSize: 32,
                fontWeight: 900,
                letterSpacing: 0.5,
                boxShadow: '0 4px 12px rgba(245, 158, 11, 0.4)',
              }}
            >
              24H
            </div>
          </div>
        )}

        {/* Card 3: Sem Duplo Agendamento (Entra por baixo com mola elástica aos 23.10s) */}
        {frame >= 120 && (
          <div
            style={{
              background: 'rgba(17, 24, 39, 0.94)',
              borderRadius: 24,
              border: '2px solid rgba(59, 130, 246, 0.7)',
              padding: '20px 28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow:
                '0 16px 40px rgba(0,0,0,0.7), 0 0 25px rgba(59, 130, 246, 0.25)',
              transform: `scale(${card3Spring}) translateY(${interpolate(
                card3Spring,
                [0, 1],
                [60, 0]
              )}px)`,
              opacity: Math.min(1, Math.max(0, (frame - 123) / 6)),
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
              <div
                style={{
                  width: 62,
                  height: 62,
                  borderRadius: '50%',
                  background: 'rgba(59, 130, 246, 0.2)',
                  border: '2px solid #3B82F6',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 34,
                  boxShadow: '0 0 14px rgba(59, 130, 246, 0.4)',
                }}
              >
                🛡️
              </div>
              <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
                <span style={{fontSize: 36, fontWeight: 900, color: '#FFFFFF'}}>
                  Zero Conflito de Horário
                </span>
                <span style={{fontSize: 32, fontWeight: 600, color: '#9CA3AF'}}>
                  Sem duplo agendamento
                </span>
              </div>
            </div>
            <div
              style={{
                background: '#3B82F6',
                color: '#FFFFFF',
                padding: '8px 18px',
                borderRadius: 14,
                fontSize: 32,
                fontWeight: 900,
                letterSpacing: 0.5,
                boxShadow: '0 4px 12px rgba(59, 130, 246, 0.4)',
              }}
            >
              SEGURO
            </div>
          </div>
        )}

        {/* Notificação Toast animada surgindo aos 130 frames */}
        {frame >= 130 && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
              background: 'rgba(31, 41, 55, 0.95)',
              border: '1.5px solid rgba(34, 197, 94, 0.8)',
              padding: '12px 24px',
              borderRadius: 20,
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.7), 0 0 20px rgba(34, 197, 94, 0.3)',
              transform: `scale(${toastSpring})`,
              opacity: Math.min(1, (frame - 130) / 6),
            }}
          >
            <span style={{fontSize: 28}}>⚡</span>
            <span style={{fontSize: 32, fontWeight: 800, color: '#4ADE80'}}>
              Novo agendamento confirmado sem duplo horário
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
