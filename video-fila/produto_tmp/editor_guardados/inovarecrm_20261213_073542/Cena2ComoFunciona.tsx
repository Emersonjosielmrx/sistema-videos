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
import {COR} from './consts';

type Props = {
  fontFamily: string;
};

export const Cena2ComoFunciona: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tAbs = 12.46 + frame / fps;

  const enterOpacity = interpolate(frame, [0, 8], [0, 1], {extrapolateRight: 'clamp'});
  const exitOpacity = interpolate(frame, [307, 316], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const videoScale = interpolate(frame, [0, 317], [1.02, 1.14], {extrapolateRight: 'clamp'});

  const headerIn = spring({frame, fps, config: {damping: 15, stiffness: 150}});
  const panelIn = spring({frame: Math.max(0, frame - 5), fps, config: {damping: 15, stiffness: 130}});

  // Inclinação 3D sutil para dar ar de tecnologia e mockup de software
  const rotY = interpolate(frame, [0, 317], [-8, 6]);
  const rotX = Math.sin(frame * 0.04) * 2.5;

  // Transição da fase 1 para fase 2 da transformação do sistema (15.53s ~ frame 92)
  const isTransforming = tAbs >= 15.53;
  const fTransform = Math.max(0, Math.round((tAbs - 15.53) * fps));
  const transSpring = spring({frame: fTransform, fps, config: {damping: 13, stiffness: 170}});

  // Stagger rigorosamente sincronizado com as palavras ditas:
  // Item 1: 'com tickets' (18.20s) -> frame relativo ~172
  // Item 2: 'inteligência artificial' (19.08s) -> frame relativo ~199
  // Item 3: 'histórico integrado' (20.52s) -> frame relativo ~242
  const fItem1 = Math.max(0, Math.round((tAbs - 18.20) * fps));
  const fItem2 = Math.max(0, Math.round((tAbs - 19.08) * fps));
  const fItem3 = Math.max(0, Math.round((tAbs - 20.52) * fps));

  const pop1 = spring({frame: fItem1, fps, config: {damping: 12, stiffness: 180}});
  const pop2 = spring({frame: fItem2, fps, config: {damping: 12, stiffness: 180}});
  const pop3 = spring({frame: fItem3, fps, config: {damping: 12, stiffness: 180}});

  const mostraItem1 = tAbs >= 18.20;
  const mostraItem2 = tAbs >= 19.08;
  const mostraItem3 = tAbs >= 20.52;

  // Aba ativa conforme a locução avança
  const abaAtiva = mostraItem3 ? 3 : mostraItem2 ? 2 : mostraItem1 ? 1 : isTransforming ? 1 : 0;

  return (
    <AbsoluteFill style={{backgroundColor: COR.fundoEscuro, opacity: enterOpacity * exitOpacity}}>
      <OffthreadVideo
        src={staticFile('video_2.mp4')}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${videoScale})`,
        }}
      />

      {/* Véu de marca para contraste perfeito */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(15,23,42,0.88) 0%, rgba(15,23,42,0.76) 45%, rgba(15,23,42,0.92) 100%)',
        }}
      />

      {/* Cabeçalho da cena (y=170) */}
      <div
        style={{
          position: 'absolute',
          top: 170,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 6,
          transform: `translateY(${interpolate(headerIn, [0, 1], [-20, 0])}px)`,
        }}
      >
        <span
          style={{
            fontFamily,
            fontSize: 32,
            fontWeight: 800,
            color: COR.marcaClaro,
            letterSpacing: 1.5,
          }}
        >
          02 · COMO FUNCIONA
        </span>
        <span
          style={{
            fontFamily,
            fontSize: 54,
            fontWeight: 900,
            color: COR.branco,
            lineHeight: 1.12,
          }}
        >
          CRM Chatwoot IA
        </span>
      </div>

      {/* Mockup de Software SaaS / Interface Real do CRM Chatwoot IA (y=325 a ~1280) */}
      <div
        style={{
          position: 'absolute',
          top: 325,
          left: 60,
          right: 60,
          perspective: 1200,
        }}
      >
        <div
          style={{
            borderRadius: 28,
            backgroundColor: 'rgba(15, 23, 42, 0.95)',
            border: `2px solid ${COR.cardBorda}`,
            boxShadow: '0 24px 60px rgba(0,0,0,0.7)',
            transform: `scale(${interpolate(panelIn, [0, 1], [0.92, 1])}) rotateY(${rotY}deg) rotateX(${rotX}deg)`,
            overflow: 'hidden',
          }}
        >
          {/* Barra de Janela do Software (Chrome) */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '16px 24px',
              backgroundColor: 'rgba(2, 132, 199, 0.18)',
              borderBottom: '1.5px solid rgba(56, 189, 248, 0.25)',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <div style={{width: 14, height: 14, borderRadius: 7, backgroundColor: '#EF4444'}} />
              <div style={{width: 14, height: 14, borderRadius: 7, backgroundColor: '#F59E0B'}} />
              <div style={{width: 14, height: 14, borderRadius: 7, backgroundColor: '#10B981'}} />
              <span
                style={{
                  marginLeft: 12,
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 700,
                  color: COR.textoMut,
                }}
              >
                Inovare · Chatwoot IA
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 14px',
                borderRadius: 999,
                backgroundColor: 'rgba(16, 185, 129, 0.15)',
                border: '1px solid rgba(16, 185, 129, 0.4)',
              }}
            >
              <div style={{width: 10, height: 10, borderRadius: 5, backgroundColor: COR.sucesso}} />
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: COR.sucesso,
                }}
              >
                Ativo
              </span>
            </div>
          </div>

          {/* Abas dinâmicas do CRM */}
          <div
            style={{
              display: 'flex',
              gap: 8,
              padding: '14px 20px',
              backgroundColor: 'rgba(15, 23, 42, 0.6)',
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            <div
              style={{
                flex: 1,
                textAlign: 'center',
                padding: '10px 4px',
                borderRadius: 12,
                backgroundColor: abaAtiva === 1 ? 'rgba(2, 132, 199, 0.3)' : 'transparent',
                border: `1.5px solid ${abaAtiva === 1 ? COR.marcaClaro : 'transparent'}`,
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: abaAtiva === 1 ? COR.branco : COR.textoMut,
                }}
              >
                🎫 Tickets
              </span>
            </div>

            <div
              style={{
                flex: 1,
                textAlign: 'center',
                padding: '10px 4px',
                borderRadius: 12,
                backgroundColor: abaAtiva === 2 ? 'rgba(2, 132, 199, 0.3)' : 'transparent',
                border: `1.5px solid ${abaAtiva === 2 ? COR.marcaClaro : 'transparent'}`,
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: abaAtiva === 2 ? COR.branco : COR.textoMut,
                }}
              >
                🤖 IA
              </span>
            </div>

            <div
              style={{
                flex: 1,
                textAlign: 'center',
                padding: '10px 4px',
                borderRadius: 12,
                backgroundColor: abaAtiva === 3 ? 'rgba(2, 132, 199, 0.3)' : 'transparent',
                border: `1.5px solid ${abaAtiva === 3 ? COR.marcaClaro : 'transparent'}`,
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: abaAtiva === 3 ? COR.branco : COR.textoMut,
                }}
              >
                📁 Histórico
              </span>
            </div>
          </div>

          {/* Área principal do sistema: Interface dinâmica do CRM Chatwoot IA */}
          <div style={{padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: 14}}>
            {/* Estado 1 (12.46s a 15.53s): Visual de plataforma real do Chatwoot conectando mensagens */}
            {!mostraItem1 && !isTransforming && (
              <div
                style={{
                  padding: '24px 26px',
                  borderRadius: 20,
                  backgroundColor: 'rgba(2, 132, 199, 0.16)',
                  border: '1.5px solid rgba(56, 189, 248, 0.35)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                }}
              >
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                    <div style={{width: 12, height: 12, borderRadius: 6, backgroundColor: COR.marcaClaro}} />
                    <span style={{fontFamily, fontSize: 32, fontWeight: 800, color: COR.branco}}>
                      Atendimento Chatwoot IA
                    </span>
                  </div>
                  <span
                    style={{
                      padding: '4px 12px',
                      borderRadius: 8,
                      backgroundColor: 'rgba(56, 189, 248, 0.2)',
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 700,
                      color: COR.marcaClaro,
                    }}
                  >
                    Conectado
                  </span>
                </div>
                <div style={{fontFamily, fontSize: 38, fontWeight: 900, color: COR.branco, lineHeight: 1.2}}>
                  Central unificada de mensagens
                </div>
                <div style={{fontFamily, fontSize: 32, fontWeight: 600, color: COR.textoSec}}>
                  Integrando conversas soltas em fluxo de gestão
                </div>
              </div>
            )}

            {/* Estado 2 (15.53s a 18.20s): Transformação ativa do chat em sistema personalizado */}
            {!mostraItem1 && isTransforming && (
              <div
                style={{
                  padding: '24px 26px',
                  borderRadius: 20,
                  backgroundColor: 'rgba(2, 132, 199, 0.24)',
                  border: `2px solid ${COR.marcaClaro}`,
                  boxShadow: '0 12px 30px rgba(2, 132, 199, 0.35)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                  transform: `scale(${interpolate(transSpring, [0, 1], [0.94, 1])})`,
                }}
              >
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                  <span
                    style={{
                      padding: '4px 14px',
                      borderRadius: 999,
                      backgroundColor: COR.marca,
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 800,
                      color: COR.branco,
                    }}
                  >
                    ⚡ SISTEMA PERSONALIZADO
                  </span>
                  <span
                    style={{
                      padding: '4px 12px',
                      borderRadius: 8,
                      backgroundColor: 'rgba(16, 185, 129, 0.2)',
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 700,
                      color: COR.sucesso,
                    }}
                  >
                    ✓ Ativo
                  </span>
                </div>
                <div style={{fontFamily, fontSize: 38, fontWeight: 900, color: COR.branco, lineHeight: 1.2}}>
                  Chat transformado em CRM Profissional
                </div>
                <div style={{fontFamily, fontSize: 32, fontWeight: 600, color: COR.textoSec}}>
                  Helpdesk, tickets e IA operando em tempo real
                </div>
              </div>
            )}

            {/* Módulo 1: Tickets (surge em 18.20s sincronizado na palavra 'tickets') */}
            {mostraItem1 && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                  padding: '18px 22px',
                  borderRadius: 20,
                  backgroundColor: 'rgba(2, 132, 199, 0.22)',
                  border: `2px solid ${COR.marcaClaro}`,
                  boxShadow: '0 10px 24px rgba(0,0,0,0.4)',
                  transform: `scale(${interpolate(pop1, [0, 1], [0.85, 1])})`,
                  opacity: interpolate(pop1, [0, 1], [0, 1]),
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 28,
                    backgroundColor: COR.sucesso,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: '0 0 20px rgba(16, 185, 129, 0.6)',
                  }}
                >
                  <span style={{fontFamily, fontSize: 34, fontWeight: 900, color: COR.branco}}>✓</span>
                </div>

                <div style={{display: 'flex', flexDirection: 'column', gap: 4, flex: 1}}>
                  <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                    <span style={{fontFamily, fontSize: 36, fontWeight: 900, color: COR.branco}}>
                      Tickets organizados
                    </span>
                    <span
                      style={{
                        padding: '4px 12px',
                        borderRadius: 8,
                        backgroundColor: 'rgba(16, 185, 129, 0.2)',
                        fontFamily,
                        fontSize: 32,
                        fontWeight: 700,
                        color: COR.sucesso,
                      }}
                    >
                      Organizado
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 600,
                      color: COR.textoSec,
                    }}
                  >
                    Atendimento e tickets no mesmo lugar
                  </span>
                </div>
              </div>
            )}

            {/* Módulo 2: Inteligência Artificial (surge em 19.08s sincronizado em 'inteligência artificial') */}
            {mostraItem2 && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                  padding: '18px 22px',
                  borderRadius: 20,
                  backgroundColor: 'rgba(2, 132, 199, 0.22)',
                  border: `2px solid ${COR.marcaClaro}`,
                  boxShadow: '0 10px 24px rgba(0,0,0,0.4)',
                  transform: `scale(${interpolate(pop2, [0, 1], [0.85, 1])})`,
                  opacity: interpolate(pop2, [0, 1], [0, 1]),
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 28,
                    backgroundColor: COR.sucesso,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: '0 0 20px rgba(16, 185, 129, 0.6)',
                  }}
                >
                  <span style={{fontFamily, fontSize: 34, fontWeight: 900, color: COR.branco}}>✓</span>
                </div>

                <div style={{display: 'flex', flexDirection: 'column', gap: 4, flex: 1}}>
                  <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                    <span style={{fontFamily, fontSize: 36, fontWeight: 900, color: COR.branco}}>
                      Inteligência artificial
                    </span>
                    <span
                      style={{
                        padding: '4px 12px',
                        borderRadius: 8,
                        backgroundColor: 'rgba(56, 189, 248, 0.2)',
                        fontFamily,
                        fontSize: 32,
                        fontWeight: 700,
                        color: COR.marcaClaro,
                      }}
                    >
                      IA Ativa
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 600,
                      color: COR.textoSec,
                    }}
                  >
                    CRM personalizado com IA
                  </span>
                </div>
              </div>
            )}

            {/* Módulo 3: Histórico Integrado (surge em 20.52s sincronizado em 'histórico integrado') */}
            {mostraItem3 && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                  padding: '18px 22px',
                  borderRadius: 20,
                  backgroundColor: 'rgba(2, 132, 199, 0.22)',
                  border: `2px solid ${COR.marcaClaro}`,
                  boxShadow: '0 10px 24px rgba(0,0,0,0.4)',
                  transform: `scale(${interpolate(pop3, [0, 1], [0.85, 1])})`,
                  opacity: interpolate(pop3, [0, 1], [0, 1]),
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 28,
                    backgroundColor: COR.sucesso,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: '0 0 20px rgba(16, 185, 129, 0.6)',
                  }}
                >
                  <span style={{fontFamily, fontSize: 34, fontWeight: 900, color: COR.branco}}>✓</span>
                </div>

                <div style={{display: 'flex', flexDirection: 'column', gap: 4, flex: 1}}>
                  <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                    <span style={{fontFamily, fontSize: 36, fontWeight: 900, color: COR.branco}}>
                      Histórico integrado
                    </span>
                    <span
                      style={{
                        padding: '4px 12px',
                        borderRadius: 8,
                        backgroundColor: 'rgba(16, 185, 129, 0.2)',
                        fontFamily,
                        fontSize: 32,
                        fontWeight: 700,
                        color: COR.sucesso,
                      }}
                    >
                      Integrado
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 600,
                      color: COR.textoSec,
                    }}
                  >
                    Histórico de cada cliente em um só lugar
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
