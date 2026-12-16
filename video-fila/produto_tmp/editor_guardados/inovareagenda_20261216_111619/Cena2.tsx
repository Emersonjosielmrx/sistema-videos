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

export const Cena2: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Punch-in marcante na transição da cena 1 para cena 2 (escala 1.16x a 1.22x) renovando a atenção
  const videoScale = interpolate(frame, [0, 246], [1.16, 1.22], {
    extrapolateRight: 'clamp',
  });

  // Badge topo: Como Funciona
  const badgeSpring = spring({
    frame: frame - 4,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  // Fluxo de Etapas (aparece aos 14.1s -> frame 28)
  const stepsContainerSpring = spring({
    frame: frame - 28,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  // Ativação das etapas sincronizadas com a fala:
  // 1. "agenda" aos 15.735s (local frame 79)
  const step1Active = frame >= 79;
  const step1Spring = spring({
    frame: frame - 79,
    fps,
    config: {damping: 12, stiffness: 160},
  });

  // 2. "confirma" aos 16.175s (local frame 92)
  const step2Active = frame >= 92;
  const step2Spring = spring({
    frame: frame - 92,
    fps,
    config: {damping: 12, stiffness: 160},
  });

  // 3. "reagenda" antecipado para frame 120 (início da pronúncia de "reagenda")
  const step3Active = frame >= 120;
  const step3Spring = spring({
    frame: frame - 120,
    fps,
    config: {damping: 12, stiffness: 160},
  });

  // Mockup animado de WhatsApp demonstrando a automação na prática (a partir do frame 145 / 18.0s)
  const zapDemoSpring = spring({
    frame: frame - 145,
    fps,
    config: {damping: 14, stiffness: 130},
  });

  // Transição de saída suave nos últimos 8 frames
  const exitOpacity = interpolate(frame, [238, 246], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#0F172A',
        overflow: 'hidden',
        opacity: exitOpacity,
      }}
    >
      {/* Vídeo do dono com PUNCH-IN fechado (1.16x a 1.22x) quebrando a monotonia de enquadramento */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${videoScale})`,
          transformOrigin: '50% 36%',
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
      </div>

      {/* Degradê superior escuro garantindo contraste e foco na demonstração */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 520,
          background:
            'linear-gradient(180deg, rgba(15, 23, 42, 0.94) 0%, rgba(15, 23, 42, 0.72) 75%, rgba(15, 23, 42, 0) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Topo Seguro (y=165 a 215): Badge */}
      <div
        style={{
          position: 'absolute',
          top: 165,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          opacity: badgeSpring,
          transform: `translateY(${(1 - badgeSpring) * -20}px)`,
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 24px',
            borderRadius: 999,
            backgroundColor: 'rgba(15, 23, 42, 0.94)',
            border: '2px solid rgba(245, 158, 11, 0.6)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.75)',
          }}
        >
          <span style={{fontSize: 32}}>⚡</span>
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: '#F59E0B',
              letterSpacing: 1.5,
              textTransform: 'uppercase',
            }}
          >
            Como Funciona • Automação com IA
          </span>
        </div>
      </div>

      {/* Faixa das 3 Etapas Sequenciais (y=230 a 295) */}
      {frame >= 28 && (
        <div
          style={{
            position: 'absolute',
            top: 230,
            left: 60,
            right: 60,
            display: 'flex',
            justifyContent: 'center',
            gap: 16,
            opacity: stepsContainerSpring,
            transform: `translateY(${(1 - stepsContainerSpring) * 15}px)`,
            zIndex: 10,
          }}
        >
          {/* Etapa 1: Agenda */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '12px 10px',
              borderRadius: 18,
              backgroundColor: step1Active
                ? '#F59E0B'
                : 'rgba(30, 41, 59, 0.94)',
              border: step1Active
                ? '2px solid #FDE68A'
                : '1.5px solid rgba(255, 255, 255, 0.22)',
              boxShadow: step1Active
                ? '0 10px 28px rgba(245, 158, 11, 0.5)'
                : 'none',
              transform: step1Active
                ? `scale(${interpolate(step1Spring, [0, 1], [0.88, 1])})`
                : 'scale(1)',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 900,
                color: step1Active ? '#121216' : '#E2E8F0',
                letterSpacing: 0.5,
              }}
            >
              {step1Active ? '✓ 1. AGENDA' : '1. AGENDA'}
            </span>
          </div>

          {/* Etapa 2: Confirma */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '12px 10px',
              borderRadius: 18,
              backgroundColor: step2Active
                ? '#F59E0B'
                : 'rgba(30, 41, 59, 0.94)',
              border: step2Active
                ? '2px solid #FDE68A'
                : '1.5px solid rgba(255, 255, 255, 0.22)',
              boxShadow: step2Active
                ? '0 10px 28px rgba(245, 158, 11, 0.5)'
                : 'none',
              transform: step2Active
                ? `scale(${interpolate(step2Spring, [0, 1], [0.88, 1])})`
                : 'scale(1)',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 900,
                color: step2Active ? '#121216' : '#E2E8F0',
                letterSpacing: 0.5,
              }}
            >
              {step2Active ? '✓ 2. CONFIRMA' : '2. CONFIRMA'}
            </span>
          </div>

          {/* Etapa 3: Reagenda (ativada com checkmark a partir do frame 120) */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '12px 10px',
              borderRadius: 18,
              backgroundColor: step3Active
                ? '#F59E0B'
                : 'rgba(30, 41, 59, 0.94)',
              border: step3Active
                ? '2px solid #FDE68A'
                : '1.5px solid rgba(255, 255, 255, 0.22)',
              boxShadow: step3Active
                ? '0 10px 28px rgba(245, 158, 11, 0.5)'
                : 'none',
              transform: step3Active
                ? `scale(${interpolate(step3Spring, [0, 1], [0.88, 1])})`
                : 'scale(1)',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 900,
                color: step3Active ? '#121216' : '#E2E8F0',
                letterSpacing: 0.5,
              }}
            >
              {step3Active ? '✓ 3. REAGENDA' : '3. REAGENDA'}
            </span>
          </div>
        </div>
      )}

      {/* Demonstração prática do produto: Janela de WhatsApp com selo Simulação (y=305 a 490) */}
      {frame >= 145 && (
        <div
          style={{
            position: 'absolute',
            top: 305,
            left: 60,
            right: 60,
            display: 'flex',
            justifyContent: 'center',
            opacity: zapDemoSpring,
            transform: `scale(${interpolate(zapDemoSpring, [0, 1], [0.88, 1])}) translateY(${(1 - zapDemoSpring) * 15}px)`,
            zIndex: 10,
          }}
        >
          <div
            style={{
              width: 920,
              borderRadius: 20,
              backgroundColor: 'rgba(15, 23, 42, 0.97)',
              border: '2px solid rgba(34, 197, 94, 0.55)',
              boxShadow:
                '0 12px 32px rgba(0, 0, 0, 0.85), 0 0 24px rgba(34, 197, 94, 0.25)',
              overflow: 'hidden',
              padding: '12px 20px',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            {/* Header da conversa com selo Simulação */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom: 6,
                borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                <span style={{fontSize: 28}}>💬</span>
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 800,
                    color: '#22C55E',
                  }}
                >
                  WhatsApp • Agenda IA
                </span>
              </div>
              <div
                style={{
                  padding: '4px 12px',
                  borderRadius: 999,
                  backgroundColor: 'rgba(245, 158, 11, 0.2)',
                  border: '1px solid rgba(245, 158, 11, 0.6)',
                }}
              >
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 800,
                    color: '#FDE68A',
                  }}
                >
                  Simulação
                </span>
              </div>
            </div>

            {/* Balão 1: Cliente querendo agendar */}
            <div
              style={{
                alignSelf: 'flex-start',
                backgroundColor: 'rgba(30, 41, 59, 0.95)',
                padding: '8px 18px',
                borderRadius: '16px 16px 16px 4px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                maxWidth: '75%',
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 600,
                  color: '#F1F5F9',
                }}
              >
                Tem horário para hoje?
              </span>
            </div>

            {/* Balão 2: Resposta automática instantânea da Agenda IA */}
            <div
              style={{
                alignSelf: 'flex-end',
                backgroundColor: '#15803D',
                padding: '8px 18px',
                borderRadius: '16px 16px 4px 16px',
                boxShadow: '0 4px 12px rgba(21, 128, 61, 0.4)',
                maxWidth: '85%',
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: '#FFFFFF',
                }}
              >
                ✓ Confirmado! Sem conflito de horário.
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
