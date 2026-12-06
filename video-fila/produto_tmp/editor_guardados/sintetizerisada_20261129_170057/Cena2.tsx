import React from 'react';
import {
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

interface Cena2Props {
  fontFamily: string;
}

export const Cena2: React.FC<Cena2Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Movimento contínuo de câmera (slow push-in 1.00 -> 1.08 + flutuação 3D)
  const bgScale = interpolate(frame, [0, 259], [1.02, 1.14], {
    extrapolateRight: 'clamp',
  });
  const phoneRotateY = interpolate(frame, [0, 259], [6, -3], {
    extrapolateRight: 'clamp',
  });
  const phoneScale = interpolate(frame, [0, 259], [1.0, 1.08], {
    extrapolateRight: 'clamp',
  });
  const phoneFloatY = Math.sin(frame * 0.09) * 8;
  // Micro-impacto (scale pop 1.03x) a cada nova mensagem/confirmação
  const popAt = (start: number) =>
    frame >= start && frame < start + 14
      ? 1 + 0.03 * Math.sin(((frame - start) / 14) * Math.PI)
      : 1;
  const microPop =
    popAt(6) * popAt(42) * popAt(72) * popAt(118) * popAt(145);

  // Fade out de transição no final
  const fadeOut = interpolate(frame, [248, 259], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Badge de topo
  const tagSpring = spring({
    frame: frame - 2,
    fps,
    config: {damping: 14, mass: 0.8},
  });

  // Entrada do celular
  const phoneSpring = spring({
    frame: frame - 4,
    fps,
    config: {damping: 13, mass: 0.9},
  });

  // Sincronização ágil com o diálogo (elimina espaço vazio inicial)
  // Mensagem 1: Cliente pergunta horário (frame 6)
  const msg1Spring = spring({
    frame: frame - 6,
    fps,
    config: {damping: 12, mass: 0.75},
  });

  // Digitando rápido (frame 18 a 41)
  const isDigitando = frame >= 18 && frame < 42;

  // Mensagem 2: Agenda IA responde horários (frame 42)
  const msg2Spring = spring({
    frame: frame - 42,
    fps,
    config: {damping: 12, mass: 0.75},
  });

  // Grade livre de horários (frame 72)
  const gradeSpring = spring({
    frame: frame - 72,
    fps,
    config: {damping: 11, mass: 0.7},
  });

  // Microinteração tátil no botão 15:30 ★ (frames 104..118): contração 0.94 + ripple
  const tapProgress = interpolate(frame, [104, 118], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const btn1530Scale =
    frame >= 104 && frame <= 118
      ? 1 - 0.06 * Math.sin(tapProgress * Math.PI)
      : 1;
  const rippleScale = interpolate(frame, [106, 122], [0.4, 2.2], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rippleOpacity = interpolate(frame, [106, 122], [0.75, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Mensagem 3: Cliente escolhe 15h30 (frame 118)
  const msg3Spring = spring({
    frame: frame - 118,
    fps,
    config: {damping: 12, mass: 0.75},
  });

  // Mensagem 4: Agenda IA confirma tudo sozinha (frame 145)
  const msg4Spring = spring({
    frame: frame - 145,
    fps,
    config: {damping: 11, mass: 0.7},
  });

  // Scroll realista e fluido da conversa à medida que novas mensagens entram
  const chatScrollY = interpolate(frame, [135, 170], [0, -105], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Pill de data some ao rolar, mas todas as mensagens mantêm 100% de opacidade e contraste
  const topScrollOpacity = interpolate(chatScrollY, [-40, 0], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Animação de pulso dos pontinhos de digitando
  const dot1 = Math.sin(frame * 0.4) * 6;
  const dot2 = Math.sin(frame * 0.4 + 1.2) * 6;
  const dot3 = Math.sin(frame * 0.4 + 2.4) * 6;

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        opacity: fadeOut,
      }}
    >
      {/* Imagem de Fundo com Zoom Contínuo */}
      <img
        src={staticFile('img_2.jpg')}
        alt="Fundo"
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          objectFit: 'cover',
          transform: `scale(${bgScale})`,
        }}
      />

      {/* Overlay Escuro com Glow de Fundo */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 40%, rgba(255, 169, 77, 0.12) 0%, rgba(15, 23, 42, 0.84) 60%, rgba(10, 15, 26, 0.96) 100%)',
        }}
      />

      {/* Tag de Topo (y=165) */}
      <div
        style={{
          position: 'absolute',
          top: 165,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${tagSpring})`,
          opacity: Math.min(1, Math.max(0, tagSpring)),
          zIndex: 40,
        }}
      >
        <div
          style={{
            fontFamily,
            fontSize: 34,
            fontWeight: 800,
            color: '#FFA94D',
            background: 'rgba(15, 23, 42, 0.94)',
            padding: '12px 28px',
            borderRadius: 30,
            border: '1.5px solid rgba(255, 169, 77, 0.5)',
            boxShadow: '0 8px 25px rgba(0, 0, 0, 0.75)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
          }}
        >
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              background: '#22C55E',
              boxShadow: '0 0 10px #22C55E',
            }}
          />
          COMO FUNCIONA
        </div>
      </div>

      {/* Mockup do Celular Ampliado em Perspectiva 3D (y=235 a y=1395, largura 940px) */}
      <div
        style={{
          position: 'absolute',
          top: 235,
          left: 70,
          width: 940,
          height: 1160,
          perspective: 1200,
          zIndex: 30,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 46,
            background: '#0B141B',
            border: '3px solid rgba(255, 169, 77, 0.45)',
            boxShadow:
              '0 25px 60px rgba(0, 0, 0, 0.9), 0 0 40px rgba(255, 169, 77, 0.25)',
            transform: `translateY(${phoneFloatY}px) scale(${phoneSpring * phoneScale * microPop}) rotateY(${phoneRotateY}deg) rotateX(2deg)`,
            transformOrigin: 'center center',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          {/* Header do WhatsApp */}
          <div
            style={{
              background: '#1F2C34',
              padding: '18px 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1.5px solid rgba(255, 255, 255, 0.08)',
              zIndex: 10,
            }}
          >
            {/* Perfil */}
            <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
              <div
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #FFA94D, #D97706)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#1F2937',
                  fontSize: 28,
                  fontWeight: 900,
                  boxShadow: '0 4px 12px rgba(255, 169, 77, 0.4)',
                }}
              >
                🤖
              </div>
              <div style={{display: 'flex', flexDirection: 'column'}}>
                <span
                  style={{
                    fontFamily,
                    fontSize: 36,
                    fontWeight: 800,
                    color: '#E9EDEF',
                  }}
                >
                  Agenda IA
                </span>
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 700,
                    color: '#25D366',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      background: '#25D366',
                    }}
                  />
                  Online 24h
                </span>
              </div>
            </div>

            {/* Selo Simulação Obrigatório */}
            <div
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 800,
                color: '#FFFFFF',
                background: 'rgba(0, 0, 0, 0.65)',
                padding: '8px 18px',
                borderRadius: 14,
                border: '1.5px solid rgba(255, 255, 255, 0.3)',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              Simulação
            </div>
          </div>

          {/* Área das Mensagens (Chat WhatsApp Dark) */}
          <div
            style={{
              flex: 1,
              padding: '16px 20px',
              background: '#0B141B',
              backgroundImage:
                'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
                transform: `translateY(${chatScrollY}px)`,
              }}
            >
              {/* Pill de Data WhatsApp */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  margin: '2px 0 6px 0',
                  opacity: topScrollOpacity,
                }}
              >
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 700,
                    color: '#94A3B8',
                    background: 'rgba(30, 41, 59, 0.88)',
                    padding: '6px 20px',
                    borderRadius: 14,
                    border: '1px solid rgba(255,255,255,0.08)',
                    letterSpacing: '0.04em',
                  }}
                >
                  HOJE
                </span>
              </div>

              {/* Mensagem 1 (Cliente) — 100% opaca e alto contraste durante toda a cena */}
            {msg1Spring > 0.01 && (
              <div
                style={{
                  alignSelf: 'flex-start',
                  maxWidth: '84%',
                  background: '#202C33',
                  borderRadius: '18px 18px 18px 4px',
                  padding: '16px 22px',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.4)',
                  transform: `scale(${msg1Spring}) translateX(${interpolate(msg1Spring, [0, 1], [-40, 0])}px)`,
                  opacity: Math.min(1, msg1Spring),
                }}
              >
                <div
                  style={{
                    fontFamily,
                    fontSize: 34,
                    color: '#FFFFFF',
                    lineHeight: 1.25,
                    fontWeight: 600,
                  }}
                >
                  Oi! Tem horário livre amanhã à tarde?
                </div>
                <div
                  style={{
                    fontFamily,
                    fontSize: 32,
                    color: '#8696A0',
                    textAlign: 'right',
                    marginTop: 4,
                  }}
                >
                  14:02 ✓✓
                </div>
              </div>
            )}

            {/* Digitando animado */}
            {isDigitando && (
              <div
                style={{
                  alignSelf: 'flex-end',
                  background: '#005C4B',
                  borderRadius: '18px 18px 4px 18px',
                  padding: '14px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  boxShadow: '0 4px 14px rgba(0,0,0,0.4)',
                }}
              >
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    color: '#E9EDEF',
                    fontStyle: 'italic',
                  }}
                >
                  Digitando
                </span>
                <div
                  style={{
                    display: 'flex',
                    gap: 6,
                    alignItems: 'center',
                    height: 18,
                  }}
                >
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      background: '#FFA94D',
                      transform: `translateY(${dot1}px)`,
                    }}
                  />
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      background: '#FFA94D',
                      transform: `translateY(${dot2}px)`,
                    }}
                  />
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      background: '#FFA94D',
                      transform: `translateY(${dot3}px)`,
                    }}
                  />
                </div>
              </div>
            )}

            {/* Mensagem 2 (Agenda IA) */}
            {msg2Spring > 0.01 && (
              <div
                style={{
                  alignSelf: 'flex-end',
                  maxWidth: '88%',
                  background: '#005C4B',
                  borderRadius: '18px 18px 4px 18px',
                  padding: '16px 22px',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.4)',
                  transform: `scale(${msg2Spring}) translateX(${interpolate(msg2Spring, [0, 1], [40, 0])}px)`,
                  opacity: Math.min(1, msg2Spring),
                }}
              >
                <div
                  style={{
                    fontFamily,
                    fontSize: 34,
                    color: '#E9EDEF',
                    lineHeight: 1.25,
                    fontWeight: 500,
                  }}
                >
                  Olá! Amanhã tenho vagas às 14h, 15h30 e 17h. Qual prefere?
                </div>
                <div
                  style={{
                    fontFamily,
                    fontSize: 32,
                    color: '#8696A0',
                    textAlign: 'right',
                    marginTop: 4,
                  }}
                >
                  14:02
                </div>
              </div>
            )}

            {/* Grade Livre Animada (mostra os horários disponíveis) */}
            {gradeSpring > 0.01 && (
              <div
                style={{
                  alignSelf: 'center',
                  width: '95%',
                  background: 'rgba(15, 23, 42, 0.95)',
                  border: '2px solid #FFA94D',
                  borderRadius: 20,
                  padding: '12px 16px',
                  display: 'flex',
                  justifyContent: 'space-around',
                  alignItems: 'center',
                  transform: `scale(${gradeSpring})`,
                  opacity: Math.min(1, gradeSpring),
                  boxShadow: '0 6px 20px rgba(255, 169, 77, 0.35)',
                }}
              >
                <div
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 800,
                    color: '#FFFFFF',
                    background: 'rgba(255, 255, 255, 0.12)',
                    padding: '8px 16px',
                    borderRadius: 12,
                  }}
                >
                  14:00
                </div>
                <div
                  style={{
                    position: 'relative',
                    overflow: 'hidden',
                    fontFamily,
                    fontSize: 34,
                    fontWeight: 900,
                    color: '#1F2937',
                    background: '#FFA94D',
                    padding: '8px 20px',
                    borderRadius: 12,
                    boxShadow: '0 0 14px #FFA94D',
                    transform: `scale(${btn1530Scale})`,
                  }}
                >
                  {frame >= 106 && frame <= 122 && (
                    <div
                      style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        width: 60,
                        height: 60,
                        marginLeft: -30,
                        marginTop: -30,
                        borderRadius: '50%',
                        background: 'rgba(255, 255, 255, 0.75)',
                        transform: `scale(${rippleScale})`,
                        opacity: rippleOpacity,
                        pointerEvents: 'none',
                      }}
                    />
                  )}
                  15:30 ★
                </div>
                <div
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 800,
                    color: '#FFFFFF',
                    background: 'rgba(255, 255, 255, 0.12)',
                    padding: '8px 16px',
                    borderRadius: 12,
                  }}
                >
                  17:00
                </div>
              </div>
            )}

            {/* Mensagem 3 (Cliente escolhe 15h30) */}
            {msg3Spring > 0.01 && (
              <div
                style={{
                  alignSelf: 'flex-start',
                  maxWidth: '82%',
                  background: '#202C33',
                  borderRadius: '18px 18px 18px 4px',
                  padding: '16px 22px',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.4)',
                  transform: `scale(${msg3Spring}) translateX(${interpolate(msg3Spring, [0, 1], [-40, 0])}px)`,
                  opacity: Math.min(1, msg3Spring),
                }}
              >
                <div
                  style={{
                    fontFamily,
                    fontSize: 34,
                    color: '#E9EDEF',
                    lineHeight: 1.25,
                    fontWeight: 500,
                  }}
                >
                  Pode marcar às 15h30, por favor.
                </div>
                <div
                  style={{
                    fontFamily,
                    fontSize: 32,
                    color: '#8696A0',
                    textAlign: 'right',
                    marginTop: 4,
                  }}
                >
                  14:03 ✓✓
                </div>
              </div>
            )}

            {/* Mensagem 4 (Agenda IA confirma tudo sozinha) */}
            {msg4Spring > 0.01 && (
              <div
                style={{
                  alignSelf: 'flex-end',
                  maxWidth: '92%',
                  background: '#005C4B',
                  borderRadius: '18px 18px 4px 18px',
                  padding: '16px 22px',
                  boxShadow: '0 6px 20px rgba(0,0,0,0.5)',
                  transform: `scale(${msg4Spring}) translateX(${interpolate(msg4Spring, [0, 1], [40, 0])}px)`,
                  opacity: Math.min(1, msg4Spring),
                  border: '1.5px solid rgba(255, 169, 77, 0.45)',
                }}
              >
                <div
                  style={{
                    fontFamily,
                    fontSize: 34,
                    color: '#FFFFFF',
                    lineHeight: 1.25,
                    fontWeight: 600,
                  }}
                >
                  Combinado! Seu horário está confirmado para amanhã às 15h30.
                </div>
                {/* Card de confirmação com alto contraste e fonte ampliada */}
                <div
                  style={{
                    marginTop: 12,
                    background: '#0F2E22',
                    borderRadius: 14,
                    padding: '10px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    border: '2px solid #4ADE80',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.45)',
                  }}
                >
                  <span style={{color: '#86EFAC', fontSize: 34, fontWeight: 900}}>✓</span>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 34,
                      fontWeight: 800,
                      color: '#FFFFFF',
                    }}
                  >
                    Agendado: Amanhã às 15h30
                  </span>
                </div>
              </div>
            )}
            </div>
          </div>

          {/* Barra de input inferior estilo WhatsApp mobile */}
          <div
            style={{
              background: '#1F2C34',
              padding: '12px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            <div
              style={{
                flex: 1,
                background: '#2A3942',
                borderRadius: 24,
                padding: '10px 18px',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <span style={{fontSize: 28}}>😊</span>
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  color: '#8696A0',
                }}
              >
                Mensagem...
              </span>
            </div>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: '50%',
                background: '#00A884',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                fontSize: 26,
              }}
            >
              🎤
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
