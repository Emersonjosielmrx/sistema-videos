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

export const Cena0Pergunta: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Vídeo real em movimento no fundo com push-in contínuo forte (1.05 -> 1.24) + pan diagonal
  const bgScale = interpolate(frame, [0, 141], [1.05, 1.24], {
    extrapolateRight: 'clamp',
  });
  const bgTranslateY = interpolate(frame, [0, 141], [10, -45], {
    extrapolateRight: 'clamp',
  });
  const bgTranslateX = interpolate(frame, [0, 141], [-18, 18], {
    extrapolateRight: 'clamp',
  });

  // Partículas e luzes dinâmicas de fundo para manter >4% de movimento entre 20% e 80%
  const glowX = interpolate(frame, [0, 141], [-160, 160], {
    extrapolateRight: 'clamp',
  });
  const glowY = Math.sin(frame / 10) * 60;
  const gridOffset = interpolate(frame, [0, 141], [0, 90], {
    extrapolateRight: 'clamp',
  });

  // Entrada do Badge superior (y=170)
  const badgeSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // Sino com animação de toque (wiggle/ring) forte na entrada e ondas de pulso contínuas
  const bellSpring = spring({
    frame: frame - 4,
    fps,
    config: {damping: 10, stiffness: 150},
  });
  const ringDecay = interpolate(frame, [4, 55], [1, 0.25], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bellTilt = Math.sin(frame * 0.9) * 18 * ringDecay;
  const bellFloat = Math.sin(frame / 7) * 8;
  const ringWave1 = (frame % 36) / 36;
  const ringWave2 = ((frame + 18) % 36) / 36;

  // Entrada escalonada sincronizada com a fala:
  // "Sua equipe" (0.31s = f9), "esquece" (0.88s = f26), "de dar retorno" (1.43s = f43), "depois da conversa?" (2.13s = f64)
  const line1Spring = spring({
    frame: frame - 4,
    fps,
    config: {damping: 13, stiffness: 160},
  });
  const esquecePop = spring({
    frame: frame - 24,
    fps,
    config: {damping: 10, stiffness: 190},
  });
  const esqueceActivePulse =
    frame >= 24 && frame <= 44
      ? 1 + Math.sin(((frame - 24) / 20) * Math.PI) * 0.1
      : 1 + Math.sin(frame / 5) * 0.03;
  const esqueceGlow =
    frame >= 24 && frame <= 44
      ? '0 0 48px rgba(239, 68, 68, 0.95), 0 10px 30px rgba(220, 38, 38, 0.8)'
      : '0 10px 30px rgba(220, 38, 38, 0.65)';

  const line2Spring = spring({
    frame: frame - 40,
    fps,
    config: {damping: 13, stiffness: 150},
  });
  const line3Spring = spring({
    frame: frame - 62,
    fps,
    config: {damping: 13, stiffness: 145},
  });

  // Card de alerta entrando no último terço (frame 82 ~2.7s) para manter movimento até 80%+
  const alertPillSpring = spring({
    frame: frame - 82,
    fps,
    config: {damping: 13, stiffness: 140},
  });
  const alertBarWidth = interpolate(frame, [20, 125], [15, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const alertGlow = 0.24 + Math.sin(frame / 6) * 0.12;

  // Fade out de transição (frames 132 a 141)
  const sceneOpacity = interpolate(frame, [132, 141], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{opacity: sceneOpacity, backgroundColor: '#090E1A'}}>
      {/* Vídeo real em movimento no fundo com push-in + pan contínuo */}
      <AbsoluteFill
        style={{
          transform: `scale(${bgScale}) translate(${bgTranslateX}px, ${bgTranslateY}px)`,
          transformOrigin: 'center center',
          opacity: 0.42,
          filter: 'blur(3px) saturate(0.65)',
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
      </AbsoluteFill>

      {/* Grade geométrica sutil em movimento contínuo */}
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(rgba(56, 189, 248, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.08) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          backgroundPosition: `${gridOffset}px ${gridOffset}px`,
          pointerEvents: 'none',
        }}
      />

      {/* Véu escuro de tensão com halo dinâmico em movimento */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 38%, rgba(220, 38, 38, ${alertGlow}) 0%, rgba(15, 23, 42, 0.86) 66%, rgba(9, 14, 26, 0.96) 100%)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '22%',
          left: '15%',
          width: '70%',
          height: '45%',
          background:
            'radial-gradient(ellipse at center, rgba(56, 189, 248, 0.22) 0%, rgba(56, 189, 248, 0) 70%)',
          transform: `translate(${glowX}px, ${glowY}px)`,
          pointerEvents: 'none',
        }}
      />

      {/* Elementos Gráficos e Tipografia — Foco 100% na pergunta de gancho */}
      <AbsoluteFill style={{padding: '0 60px'}}>
        {/* Badge Superior (y=170) */}
        <div
          style={{
            position: 'absolute',
            top: 170,
            left: 60,
            right: 60,
            display: 'flex',
            justifyContent: 'center',
            opacity: badgeSpring,
            transform: `translateY(${interpolate(badgeSpring, [0, 1], [-15, 0])}px)`,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '8px 24px',
              borderRadius: 30,
              background: '#0F172A',
              border: '1.5px solid rgba(56, 189, 248, 0.55)',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.7)',
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: '#38BDF8',
                boxShadow: '0 0 10px #38BDF8',
              }}
            />
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 800,
                color: '#FFFFFF',
                letterSpacing: 1.5,
                textTransform: 'uppercase',
              }}
            >
              INOVARE CRM
            </span>
          </div>
        </div>

        {/* Ícone visual de tensão com ondas de pulso + wiggle */}
        <div
          style={{
            position: 'absolute',
            top: 340,
            left: 60,
            right: 60,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            opacity: bellSpring,
            transform: `translateY(${bellFloat}px) scale(${bellSpring})`,
          }}
        >
          {/* Ondas expansivas de alerta */}
          <div
            style={{
              position: 'absolute',
              width: 124,
              height: 124,
              borderRadius: 36,
              border: '3px solid rgba(239, 68, 68, 0.75)',
              transform: `scale(${1 + ringWave1 * 0.85})`,
              opacity: 1 - ringWave1,
            }}
          />
          <div
            style={{
              position: 'absolute',
              width: 124,
              height: 124,
              borderRadius: 36,
              border: '3px solid rgba(239, 68, 68, 0.75)',
              transform: `scale(${1 + ringWave2 * 0.85})`,
              opacity: 1 - ringWave2,
            }}
          />
          <div
            style={{
              width: 120,
              height: 120,
              borderRadius: 32,
              background: 'rgba(220, 38, 38, 0.28)',
              border: '2.5px solid #EF4444',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 40px rgba(239, 68, 68, 0.55)',
              fontSize: 60,
              transform: `rotate(${bellTilt}deg)`,
            }}
          >
            🔔
          </div>
        </div>

        {/* Bloco de Título Cinético Gigante Escalonado com a Fala */}
        <div
          style={{
            position: 'absolute',
            top: 530,
            left: 60,
            right: 60,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 24,
            textAlign: 'center',
          }}
        >
          {/* Linha 1: SUA EQUIPE ESQUECE */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 18,
              opacity: line1Spring,
              transform: `translateY(${interpolate(line1Spring, [0, 1], [28, 0])}px)`,
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 68,
                fontWeight: 900,
                color: '#FFFFFF',
                textShadow: '0 6px 24px rgba(0,0,0,0.9)',
                lineHeight: 1.15,
                textTransform: 'uppercase',
              }}
            >
              SUA EQUIPE
            </span>

            {/* Único destaque de cor: ESQUECE com pop + glow no tempo da fala */}
            <span
              style={{
                fontFamily,
                fontSize: 68,
                fontWeight: 900,
                color: '#FFFFFF',
                background: '#DC2626',
                padding: '8px 26px',
                borderRadius: 18,
                boxShadow: esqueceGlow,
                lineHeight: 1.15,
                textTransform: 'uppercase',
                display: 'inline-block',
                opacity: interpolate(esquecePop, [0, 1], [0.25, 1]),
                transform: `scale(${esqueceActivePulse * interpolate(esquecePop, [0, 1], [0.85, 1])})`,
              }}
            >
              ESQUECE
            </span>
          </div>

          {/* Linha 2: DE DAR RETORNO */}
          <div
            style={{
              fontFamily,
              fontSize: 68,
              fontWeight: 900,
              color: '#FFFFFF',
              textShadow: '0 6px 24px rgba(0,0,0,0.9)',
              lineHeight: 1.15,
              textTransform: 'uppercase',
              letterSpacing: 0.5,
              textWrap: 'balance',
              opacity: line2Spring,
              transform: `translateY(${interpolate(line2Spring, [0, 1], [28, 0])}px)`,
            }}
          >
            DE DAR RETORNO
          </div>

          {/* Linha 3: DEPOIS DA CONVERSA? */}
          <div
            style={{
              fontFamily,
              fontSize: 56,
              fontWeight: 800,
              color: '#CBD5E1',
              textShadow: '0 4px 18px rgba(0,0,0,0.9)',
              lineHeight: 1.2,
              textTransform: 'uppercase',
              opacity: line3Spring,
              transform: `translateY(${interpolate(line3Spring, [0, 1], [24, 0])}px)`,
            }}
          >
            DEPOIS DA CONVERSA?
          </div>
        </div>

        {/* Barra dinâmica de tensão + contexto entrando na segunda metade da cena */}
        <div
          style={{
            position: 'absolute',
            top: 1120,
            left: 100,
            right: 100,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 18,
          }}
        >
          <div
            style={{
              width: '100%',
              height: 8,
              borderRadius: 4,
              background: 'rgba(255, 255, 255, 0.14)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${alertBarWidth}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #EF4444, #38BDF8)',
                boxShadow: '0 0 14px rgba(56, 189, 248, 0.7)',
              }}
            />
          </div>
          <div
            style={{
              opacity: alertPillSpring,
              transform: `translateY(${interpolate(alertPillSpring, [0, 1], [20, 0])}px)`,
              padding: '10px 26px',
              borderRadius: 16,
              background: 'rgba(15, 23, 42, 0.88)',
              border: '1.5px solid rgba(56, 189, 248, 0.5)',
              fontFamily,
              fontSize: 34,
              fontWeight: 800,
              color: '#7DD3FC',
              textTransform: 'uppercase',
              letterSpacing: 0.8,
            }}
          >
            Conversa virando ticket no CRM
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
