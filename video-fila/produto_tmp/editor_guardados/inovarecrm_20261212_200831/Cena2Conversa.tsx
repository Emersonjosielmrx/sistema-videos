import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

type Props = {
  fontFamily: string;
};

export const Cena2Conversa: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Glow dinâmico de fundo da marca (substitui foto repetitiva de banco de imagens)
  const glowX = interpolate(frame, [0, 306], [-120, 120], {
    extrapolateRight: 'clamp',
  });
  const glowY = Math.sin(frame / 18) * 40;

  // Movimento 3D contínuo + zoom-in suave da câmera + flutuação do celular
  const phoneRotateY = interpolate(frame, [0, 306], [8, -4], {
    extrapolateRight: 'clamp',
  });
  const phoneRotateX = interpolate(frame, [0, 306], [2.5, -1], {
    extrapolateRight: 'clamp',
  });
  const phoneZoom = interpolate(frame, [0, 306], [0.97, 1.045], {
    extrapolateRight: 'clamp',
  });
  const phoneFloatY = Math.sin(frame / 14) * 7;

  // Shimmer / varredura de luz nas tags de confirmação quando entram
  const ticketShimmerX = interpolate(frame, [42, 74], [-140, 140], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ticketGlowPulse =
    frame >= 42 && frame <= 78
      ? '0 0 32px rgba(56, 189, 248, 0.85), 0 8px 24px rgba(56, 189, 248, 0.4)'
      : '0 8px 24px rgba(56, 189, 248, 0.3)';

  const historyShimmerX = interpolate(frame, [118, 150], [-140, 140], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const historyGlowPulse =
    frame >= 118 && frame <= 154
      ? '0 0 32px rgba(74, 222, 128, 0.85), 0 8px 20px rgba(74, 222, 128, 0.4)'
      : '0 8px 20px rgba(74, 222, 128, 0.25)';

  // Badge "COMO FUNCIONA"
  const badgeSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  // Entrada do celular
  const phoneSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 110},
  });

  // Banner inicial de conexão ativa
  const introCardSpring = spring({
    frame,
    fps,
    config: {damping: 13, stiffness: 120},
  });

  // Cadência acelerada para preencher a tela desde o início (evita vácuo preto em q07)
  // 1. Balão 1 já entra no frame 2
  const msg1Spring = spring({
    frame: frame - 2,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  // 2. Digitando breve (frames 12 a 26)
  const showTyping = frame >= 12 && frame < 26;

  // 3. Balão 2 entra no frame 26 (~13.0s)
  const msg2Spring = spring({
    frame: frame - 26,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  // Badge Ticket gerado (frame 42 ~13.6s)
  const ticketBadgeSpring = spring({
    frame: frame - 42,
    fps,
    config: {damping: 12, stiffness: 145},
  });

  // 4. Balão 3 - Histórico (frame 85 ~15.0s)
  const msg3Spring = spring({
    frame: frame - 85,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  // Badge Histórico sincronizado com slide-up e fade-in (frame 118 ~16.1s)
  const historyBadgeSpring = spring({
    frame: frame - 118,
    fps,
    config: {damping: 13, stiffness: 135},
  });

  // 5. Cliente confirma: "Perfeito, muito obrigado..." (frame 165 ~17.7s)
  const msg4Spring = spring({
    frame: frame - 165,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  // Transição de saída
  const sceneOpacity = interpolate(frame, [295, 306], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        opacity: sceneOpacity,
        background: 'linear-gradient(160deg, #071324 0%, #0F172A 50%, #082F49 100%)',
      }}
    >
      {/* Glow radial dinâmico da marca em movimento contínuo */}
      <div
        style={{
          position: 'absolute',
          top: '18%',
          left: '10%',
          width: '80%',
          height: '55%',
          background:
            'radial-gradient(ellipse at center, rgba(2, 132, 199, 0.32) 0%, rgba(2, 132, 199, 0) 70%)',
          transform: `translate(${glowX}px, ${glowY}px)`,
          pointerEvents: 'none',
        }}
      />

      {/* Conteúdo Seguro */}
      <AbsoluteFill style={{padding: '0 60px'}}>
        {/* Badge Superior "COMO FUNCIONA" (y=160) */}
        <div
          style={{
            position: 'absolute',
            top: 160,
            left: 60,
            right: 60,
            display: 'flex',
            justifyContent: 'center',
            opacity: badgeSpring,
            transform: `translateY(${interpolate(badgeSpring, [0, 1], [-15, 0])}px)`,
            zIndex: 10,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '6px 22px',
              borderRadius: 22,
              background: '#0F172A',
              border: '1.5px solid #0284C7',
              boxShadow: '0 8px 24px rgba(2, 132, 199, 0.35)',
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
                color: '#38BDF8',
                letterSpacing: 1.2,
                textTransform: 'uppercase',
              }}
            >
              COMO FUNCIONA
            </span>
          </div>
        </div>

        {/* Mockup de Celular 3D (Largura 860px >= 820px, y: 230 a 1350) */}
        <div
          style={{
            position: 'absolute',
            top: 230,
            left: 110,
            width: 860,
            height: 1120,
            perspective: 1200,
            display: 'flex',
            justifyContent: 'center',
            transform: `translateY(${phoneFloatY}px) scale(${phoneSpring * phoneZoom})`,
            opacity: phoneSpring,
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              borderRadius: 36,
              background: '#0B1120',
              border: '3px solid rgba(56, 189, 248, 0.45)',
              boxShadow:
                '0 25px 60px rgba(0, 0, 0, 0.85), inset 0 0 20px rgba(2, 132, 199, 0.25)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              transform: `rotateY(${phoneRotateY}deg) rotateX(${phoneRotateX}deg)`,
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Header do Celular / Chatwoot */}
            <div
              style={{
                height: 104,
                background: '#0F172A',
                borderBottom: '2px solid rgba(255, 255, 255, 0.12)',
                padding: '0 22px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexShrink: 0,
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: '50%',
                    background: '#0284C7',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 900,
                    fontSize: 32,
                    color: '#FFFFFF',
                    border: '2px solid #38BDF8',
                    flexShrink: 0,
                  }}
                >
                  I
                </div>
                <div style={{display: 'flex', flexDirection: 'column', gap: 2}}>
                  <div
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 800,
                      color: '#FFFFFF',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    Inovare CRM
                  </div>
                  <div
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 600,
                      color: '#38BDF8',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    Chatwoot IA
                  </div>
                </div>
              </div>

              {/* Selo Simulação Obrigatório */}
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.12)',
                  borderRadius: 12,
                  padding: '6px 14px',
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 700,
                  color: '#CBD5E1',
                  whiteSpace: 'nowrap',
                }}
              >
                Simulação
              </div>
            </div>

            {/* Área de Mensagens / Chat */}
            <div
              style={{
                flex: 1,
                padding: '14px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: 11,
                background: '#090D16',
                overflow: 'hidden',
              }}
            >
              {/* Banner Inicial Ativo em linha única sem quebra */}
              <div
                style={{
                  alignSelf: 'center',
                  width: '100%',
                  opacity: introCardSpring,
                  background: 'rgba(2, 132, 199, 0.18)',
                  border: '1.5px solid rgba(56, 189, 248, 0.45)',
                  borderRadius: 14,
                  padding: '8px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                }}
              >
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 800,
                    color: '#38BDF8',
                    whiteSpace: 'nowrap',
                  }}
                >
                  💬 WhatsApp Conectado
                </span>
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 800,
                    color: '#86EFAC',
                    whiteSpace: 'nowrap',
                  }}
                >
                  🟢 Em tempo real
                </span>
              </div>

              {/* Balão 1: Cliente */}
              {frame >= 2 && (
                <div
                  style={{
                    alignSelf: 'flex-start',
                    maxWidth: '84%',
                    opacity: msg1Spring,
                    transform: `translateY(${interpolate(msg1Spring, [0, 1], [18, 0])}px)`,
                    background: '#1E293B',
                    border: '1.5px solid #334155',
                    borderRadius: '18px 18px 18px 4px',
                    padding: '10px 16px',
                    boxShadow: '0 6px 18px rgba(0, 0, 0, 0.4)',
                  }}
                >
                  <div
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 700,
                      color: '#F1F5F9',
                      lineHeight: 1.25,
                    }}
                  >
                    Oi, preciso alterar o endereço da minha entrega.
                  </div>
                </div>
              )}

              {/* Digitando animado */}
              {showTyping && (
                <div
                  style={{
                    alignSelf: 'flex-end',
                    background: '#0284C7',
                    borderRadius: '18px 18px 4px 18px',
                    padding: '10px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <span
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 700,
                      color: '#FFFFFF',
                    }}
                  >
                    Digitando...
                  </span>
                </div>
              )}

              {/* Balão 2: Empresa */}
              {frame >= 26 && (
                <div
                  style={{
                    alignSelf: 'flex-end',
                    maxWidth: '88%',
                    opacity: msg2Spring,
                    transform: `translateY(${interpolate(msg2Spring, [0, 1], [18, 0])}px)`,
                    background: '#0284C7',
                    borderRadius: '18px 18px 4px 18px',
                    padding: '10px 16px',
                    boxShadow: '0 6px 20px rgba(2, 132, 199, 0.35)',
                  }}
                >
                  <div
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 700,
                      color: '#FFFFFF',
                      lineHeight: 1.25,
                    }}
                  >
                    Olá! Já registrei sua solicitação como um ticket aqui no nosso CRM.
                  </div>
                </div>
              )}

              {/* Card Badge Flutuante: Ticket Gerado com shimmer de ativação */}
              {frame >= 42 && (
                <div
                  style={{
                    position: 'relative',
                    overflow: 'hidden',
                    alignSelf: 'center',
                    width: '100%',
                    opacity: ticketBadgeSpring,
                    transform: `translateY(${interpolate(ticketBadgeSpring, [0, 1], [14, 0])}px)`,
                    background: '#0F172A',
                    border: '2px solid #38BDF8',
                    borderRadius: 14,
                    padding: '9px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    boxShadow: ticketGlowPulse,
                  }}
                >
                  {frame >= 42 && frame <= 74 && (
                    <div
                      style={{
                        position: 'absolute',
                        top: 0,
                        bottom: 0,
                        width: '45%',
                        left: `${ticketShimmerX}%`,
                        background:
                          'linear-gradient(105deg, transparent 0%, rgba(125, 211, 252, 0.38) 50%, transparent 100%)',
                        pointerEvents: 'none',
                      }}
                    />
                  )}
                  <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                    <span style={{fontSize: 32}}>🎫</span>
                    <span
                      style={{
                        fontFamily,
                        fontSize: 33,
                        fontWeight: 900,
                        color: '#FFFFFF',
                      }}
                    >
                      Ticket Criado no CRM
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 900,
                      color: '#FFFFFF',
                      background: '#15803D',
                      border: '1.5px solid #4ADE80',
                      padding: '2px 14px',
                      borderRadius: 10,
                    }}
                  >
                    Ativo
                  </span>
                </div>
              )}

              {/* Balão 3: Empresa - Histórico */}
              {frame >= 85 && (
                <div
                  style={{
                    alignSelf: 'flex-end',
                    maxWidth: '88%',
                    opacity: msg3Spring,
                    transform: `translateY(${interpolate(msg3Spring, [0, 1], [18, 0])}px)`,
                    background: '#0284C7',
                    borderRadius: '18px 18px 4px 18px',
                    padding: '10px 16px',
                    boxShadow: '0 6px 20px rgba(2, 132, 199, 0.35)',
                  }}
                >
                  <div
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 700,
                      color: '#FFFFFF',
                      lineHeight: 1.25,
                    }}
                  >
                    Todo o histórico ficou salvo para nossa equipe acompanhar até a conclusão.
                  </div>
                </div>
              )}

              {/* Badge Histórico Atualizado — Alto contraste + shimmer de ativação */}
              {frame >= 118 && (
                <div
                  style={{
                    position: 'relative',
                    overflow: 'hidden',
                    alignSelf: 'center',
                    width: '100%',
                    opacity: historyBadgeSpring,
                    transform: `translateY(${interpolate(historyBadgeSpring, [0, 1], [20, 0])}px)`,
                    background: '#052E16',
                    border: '2px solid #4ADE80',
                    borderRadius: 14,
                    padding: '9px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    boxShadow: historyGlowPulse,
                  }}
                >
                  {frame >= 118 && frame <= 150 && (
                    <div
                      style={{
                        position: 'absolute',
                        top: 0,
                        bottom: 0,
                        width: '45%',
                        left: `${historyShimmerX}%`,
                        background:
                          'linear-gradient(105deg, transparent 0%, rgba(134, 239, 172, 0.38) 50%, transparent 100%)',
                        pointerEvents: 'none',
                      }}
                    />
                  )}
                  <span style={{fontSize: 32}}>📁</span>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 33,
                      fontWeight: 900,
                      color: '#FFFFFF',
                    }}
                  >
                    Histórico do cliente sincronizado
                  </span>
                </div>
              )}

              {/* Balão 4: Cliente */}
              {frame >= 165 && (
                <div
                  style={{
                    alignSelf: 'flex-start',
                    maxWidth: '84%',
                    opacity: msg4Spring,
                    transform: `translateY(${interpolate(msg4Spring, [0, 1], [18, 0])}px)`,
                    background: '#1E293B',
                    border: '1.5px solid #334155',
                    borderRadius: '18px 18px 18px 4px',
                    padding: '10px 16px',
                    boxShadow: '0 6px 18px rgba(0, 0, 0, 0.4)',
                  }}
                >
                  <div
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 700,
                      color: '#F1F5F9',
                      lineHeight: 1.25,
                    }}
                  >
                    Perfeito, muito obrigado pela organização!
                  </div>
                </div>
              )}
            </div>

            {/* Painel inferior do Chatwoot/CRM (elimina dead space nos primeiros segundos) */}
            <div
              style={{
                background: '#0F172A',
                borderTop: '1.5px solid rgba(56, 189, 248, 0.25)',
                padding: '12px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                }}
              >
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 800,
                    color: '#94A3B8',
                    textTransform: 'uppercase',
                  }}
                >
                  Painel CRM
                </span>
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 800,
                    color: frame >= 42 ? '#86EFAC' : '#7DD3FC',
                  }}
                >
                  {frame >= 118
                    ? '✓ Histórico salvo'
                    : frame >= 42
                      ? '🎫 Ticket aberto'
                      : '● Em atendimento'}
                </span>
              </div>
              <div style={{display: 'flex', gap: 10, flexWrap: 'wrap'}}>
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 700,
                    color: '#E2E8F0',
                    background: 'rgba(2, 132, 199, 0.22)',
                    border: '1.5px solid rgba(56, 189, 248, 0.45)',
                    borderRadius: 10,
                    padding: '4px 14px',
                  }}
                >
                  WhatsApp
                </span>
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 700,
                    color: '#E2E8F0',
                    background: 'rgba(15, 23, 42, 0.9)',
                    border: '1.5px solid rgba(148, 163, 184, 0.35)',
                    borderRadius: 10,
                    padding: '4px 14px',
                  }}
                >
                  Entrega
                </span>
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 700,
                    color: frame >= 42 ? '#FFFFFF' : '#94A3B8',
                    background: frame >= 42 ? '#15803D' : 'rgba(15, 23, 42, 0.9)',
                    border: frame >= 42 ? '1.5px solid #4ADE80' : '1.5px solid rgba(148, 163, 184, 0.35)',
                    borderRadius: 10,
                    padding: '4px 14px',
                  }}
                >
                  Helpdesk
                </span>
              </div>
            </div>

            {/* Rodapé de input do CRM para preencher a interface desde o frame 0 */}
            <div
              style={{
                height: 76,
                background: '#0B1120',
                borderTop: '1.5px solid rgba(255, 255, 255, 0.1)',
                padding: '0 22px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 600,
                  color: '#94A3B8',
                }}
              >
                Atendimento integrado ao CRM...
              </span>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  background: '#0284C7',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 26,
                  color: '#FFFFFF',
                }}
              >
                ➤
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
