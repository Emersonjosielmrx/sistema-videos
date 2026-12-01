import React from 'react';
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {CORES} from './types';

interface Props {
  fontFamily: string;
}

export const Cena2: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Movimento de fundo com leve blur
  const bgScale = interpolate(frame, [0, 210], [1.06, 1.18], {
    extrapolateRight: 'clamp',
  });

  // Movimento 3D orgânico contínuo (floating em Y, sutil variação em Z e zoom-in progressivo)
  const phoneRotateY =
    interpolate(frame, [0, 210], [14, 3], {
      extrapolateRight: 'clamp',
    }) + Math.sin(frame / 13) * 2.5;

  const phoneRotateX =
    interpolate(frame, [0, 210], [5, 1], {
      extrapolateRight: 'clamp',
    }) + Math.cos(frame / 16) * 1.4;

  const phoneRotateZ = Math.sin(frame / 15) * 1.4;

  const phoneTranslateY =
    interpolate(frame, [0, 210], [16, -12], {
      extrapolateRight: 'clamp',
    }) + Math.sin(frame / 10) * 9;

  const phoneZoom = interpolate(frame, [0, 210], [0.97, 1.05], {
    extrapolateRight: 'clamp',
  });

  // Scroll dinâmico muito sutil para manter 100% de todas as mensagens visíveis sem cortar o topo
  const scrollY = interpolate(
    frame,
    [82, 108],
    [0, -10],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  // Molas dos balões e elementos (ritmo ágil para eliminar área preta vazia em q07/q08)
  const headerSpring = spring({
    frame: Math.max(0, frame - 2),
    fps,
    config: {damping: 14, stiffness: 130},
  });

  const phoneSpring = spring({
    frame: Math.max(0, frame - 2),
    fps,
    config: {damping: 15, stiffness: 120},
  });

  // Balão 1 (Cliente) entra logo no início (frame 3)
  const b1Spring = spring({
    frame: Math.max(0, frame - 3),
    fps,
    config: {damping: 12, stiffness: 165},
  });

  // Balão 2 (Empresa) entra rápido (frame 24) após indicador de digitação
  const b2Spring = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: {damping: 12, stiffness: 165},
  });

  // Balão 3 (Cliente) entra em seguida (frame 54)
  const b3Spring = spring({
    frame: Math.max(0, frame - 54),
    fps,
    config: {damping: 12, stiffness: 165},
  });

  // Balão 4 (Empresa) entra em frame 82
  const b4Spring = spring({
    frame: Math.max(0, frame - 82),
    fps,
    config: {damping: 12, stiffness: 165},
  });

  // Selo de confirmação automático em frame 104
  const confirmSpring = spring({
    frame: Math.max(0, frame - 104),
    fps,
    config: {damping: 11, stiffness: 155},
  });

  // Pontinhos digitando antes de cada mensagem da empresa
  const digitando1 = frame >= 10 && frame < 24;
  const digitando2 = frame >= 66 && frame < 82;

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        backgroundColor: CORES.fundoEscuro,
      }}
    >
      {/* Imagem de Fundo Desfocada com Zoom */}
      <div
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          transform: `scale(${bgScale})`,
          transformOrigin: 'center center',
          filter: 'blur(8px)',
        }}
      >
        <Img
          src={staticFile('img_2.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      {/* Véu Escuro Elegante */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at center, rgba(31, 41, 55, 0.88) 0%, rgba(11, 13, 19, 0.96) 100%)',
        }}
      />

      {/* Topo: Rótulo + Selo Simulação + Título */}
      <div
        style={{
          position: 'absolute',
          top: 165,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
          transform: `scale(${headerSpring})`,
          zIndex: 40,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <div
            style={{
              padding: '6px 22px',
              borderRadius: 20,
              background: CORES.marca,
              boxShadow: '0 6px 20px rgba(0,0,0,0.5)',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 800,
                color: CORES.textoSobreMarca,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              COMO FUNCIONA
            </span>
          </div>

          <div
            style={{
              padding: '6px 18px',
              borderRadius: 20,
              background: 'rgba(255, 255, 255, 0.12)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 700,
                color: CORES.cinzaClaro,
                textTransform: 'uppercase',
                letterSpacing: '0.03em',
              }}
            >
              SIMULAÇÃO
            </span>
          </div>
        </div>

        <div
          style={{
            padding: '10px 28px',
            borderRadius: 18,
            background: 'rgba(11, 13, 19, 0.92)',
            border: `1.5px solid ${CORES.borda}`,
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.7)',
          }}
        >
          <span
            style={{
              fontFamily,
              fontSize: 42,
              fontWeight: 900,
              color: CORES.branco,
              textTransform: 'uppercase',
              letterSpacing: '-0.01em',
            }}
          >
            ATENDIMENTO DIRETO NO WHATSAPP
          </span>
        </div>
      </div>

      {/* Celular Vertical Proporcional 3D com Floating Contínuo */}
      <div
        style={{
          position: 'absolute',
          top: 330,
          left: 140,
          width: 800,
          height: 1010,
          perspective: 1200,
          zIndex: 30,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 52,
            background: '#0B141A',
            border: '5px solid #334155',
            boxShadow:
              '0 35px 85px rgba(0, 0, 0, 0.95), inset 0 0 0 2px rgba(255, 255, 255, 0.15)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            transform: `scale(${phoneSpring * phoneZoom}) translateY(${phoneTranslateY}px) rotateY(${phoneRotateY}deg) rotateX(${phoneRotateX}deg) rotateZ(${phoneRotateZ}deg)`,
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Dynamic Island / Entalhe Superior de Smartphone Realista */}
          <div
            style={{
              height: 28,
              background: '#0B141A',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              paddingTop: 6,
            }}
          >
            <div
              style={{
                width: 130,
                height: 18,
                borderRadius: 14,
                backgroundColor: '#000000',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            />
          </div>

          {/* Header Realista do WhatsApp */}
          <div
            style={{
              height: 96,
              background: '#1F2C34',
              display: 'flex',
              alignItems: 'center',
              padding: '0 24px',
              gap: 16,
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              flexShrink: 0,
            }}
          >
            {/* Seta Voltar */}
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path
                d="M15 19l-7-7 7-7"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Avatar */}
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: '50%',
                background: `linear-gradient(135deg, ${CORES.marca} 0%, #E65100 100%)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
                flexShrink: 0,
              }}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <path
                  d="M19 4H5a2 2 0 00-2 2v14l4-4h12a2 2 0 002-2V6a2 2 0 00-2-2z"
                  fill="#1F2937"
                />
              </svg>
            </div>

            {/* Informações de Contato */}
            <div style={{display: 'flex', flexDirection: 'column', gap: 2}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                <span
                  style={{
                    fontFamily,
                    fontSize: 34,
                    fontWeight: 800,
                    color: CORES.branco,
                  }}
                >
                  Agenda IA
                </span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" fill={CORES.verdeWhatsapp} />
                  <path
                    d="M8 12l3 3 5-5"
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span
                style={{
                  fontFamily,
                  fontSize: 24,
                  fontWeight: 600,
                  color: CORES.verdeWhatsapp,
                }}
              >
                ● Online 24h
              </span>
            </div>

            {/* Ícones de Chamada e Vídeo WhatsApp */}
            <div style={{marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 20}}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <path
                  d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                  stroke="#8696A0"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  stroke="#8696A0"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Área de Conversa com Rolagem Fluida e Enquadramento Dinâmico */}
          <div
            style={{
              flex: 1,
              padding: '20px 24px',
              background: '#0B141A',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Container Interno de Mensagens que Rola Automaticamente */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 18,
                transform: `translateY(${scrollY}px)`,
                transition: 'transform 0.2s ease-out',
              }}
            >
              {/* Balão 1: Cliente */}
              {frame >= 3 && (
                <div
                  style={{
                    alignSelf: 'flex-start',
                    maxWidth: '84%',
                    padding: '16px 24px',
                    borderRadius: '22px 22px 22px 4px',
                    background: '#202C33',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    transform: `scale(${b1Spring})`,
                    transformOrigin: 'bottom left',
                    boxShadow: '0 6px 18px rgba(0,0,0,0.3)',
                  }}
                >
                  <span
                    style={{
                      fontFamily,
                      fontSize: 38,
                      fontWeight: 600,
                      color: CORES.branco,
                      lineHeight: 1.35,
                    }}
                  >
                    Oi, consigo marcar para amanhã às 14h?
                  </span>
                </div>
              )}

              {/* Indicador Digitando 1 */}
              {digitando1 && (
                <div
                  style={{
                    alignSelf: 'flex-end',
                    padding: '12px 26px',
                    borderRadius: '20px 20px 4px 20px',
                    background: '#005C4B',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <span
                    style={{
                      fontFamily,
                      fontSize: 30,
                      fontWeight: 600,
                      color: CORES.cinzaClaro,
                    }}
                  >
                    IA digitando
                  </span>
                  <div
                    style={{
                      width: 9,
                      height: 9,
                      borderRadius: '50%',
                      background: CORES.branco,
                      opacity: 0.8 + Math.sin(frame / 3) * 0.2,
                    }}
                  />
                </div>
              )}

              {/* Balão 2: Empresa (IA) */}
              {frame >= 24 && (
                <div
                  style={{
                    alignSelf: 'flex-end',
                    maxWidth: '88%',
                    padding: '16px 24px',
                    borderRadius: '22px 22px 4px 22px',
                    background: '#005C4B',
                    border: '1.5px solid rgba(37, 211, 102, 0.45)',
                    transform: `scale(${b2Spring})`,
                    transformOrigin: 'bottom right',
                    boxShadow: '0 8px 22px rgba(0,0,0,0.35)',
                  }}
                >
                  <span
                    style={{
                      fontFamily,
                      fontSize: 38,
                      fontWeight: 600,
                      color: CORES.branco,
                      lineHeight: 1.35,
                    }}
                  >
                    Olá! Esse horário está livre. Quer confirmar o agendamento?
                  </span>
                </div>
              )}

              {/* Balão 3: Cliente */}
              {frame >= 54 && (
                <div
                  style={{
                    alignSelf: 'flex-start',
                    maxWidth: '84%',
                    padding: '16px 24px',
                    borderRadius: '22px 22px 22px 4px',
                    background: '#202C33',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    transform: `scale(${b3Spring})`,
                    transformOrigin: 'bottom left',
                    boxShadow: '0 6px 18px rgba(0,0,0,0.3)',
                  }}
                >
                  <span
                    style={{
                      fontFamily,
                      fontSize: 38,
                      fontWeight: 600,
                      color: CORES.branco,
                      lineHeight: 1.35,
                    }}
                  >
                    Sim, por favor.
                  </span>
                </div>
              )}

              {/* Indicador Digitando 2 */}
              {digitando2 && (
                <div
                  style={{
                    alignSelf: 'flex-end',
                    padding: '12px 26px',
                    borderRadius: '20px 20px 4px 20px',
                    background: '#005C4B',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <span
                    style={{
                      fontFamily,
                      fontSize: 30,
                      fontWeight: 600,
                      color: CORES.cinzaClaro,
                    }}
                  >
                    IA confirmando
                  </span>
                  <div
                    style={{
                      width: 9,
                      height: 9,
                      borderRadius: '50%',
                      background: CORES.branco,
                      opacity: 0.8 + Math.sin(frame / 3) * 0.2,
                    }}
                  />
                </div>
              )}

              {/* Balão 4: Empresa (IA) */}
              {frame >= 82 && (
                <div
                  style={{
                    alignSelf: 'flex-end',
                    maxWidth: '90%',
                    padding: '16px 24px',
                    borderRadius: '22px 22px 4px 22px',
                    background: '#005C4B',
                    border: `2px solid ${CORES.verdeWhatsapp}`,
                    transform: `scale(${b4Spring})`,
                    transformOrigin: 'bottom right',
                    boxShadow: '0 10px 26px rgba(0,0,0,0.45)',
                  }}
                >
                  <span
                    style={{
                      fontFamily,
                      fontSize: 38,
                      fontWeight: 700,
                      color: CORES.branco,
                      lineHeight: 1.35,
                    }}
                  >
                    Pronto! Horário agendado para amanhã às 14h.
                  </span>
                </div>
              )}

              {/* Selo Flutuante: Grade Atualizada */}
              {frame >= 104 && (
                <div
                  style={{
                    alignSelf: 'center',
                    marginTop: 8,
                    padding: '12px 28px',
                    borderRadius: 24,
                    background: 'rgba(16, 185, 129, 0.3)',
                    border: '2px solid #10B981',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    transform: `scale(${confirmSpring})`,
                    boxShadow: '0 8px 24px rgba(16, 185, 129, 0.35)',
                  }}
                >
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M20 6L9 17l-5-5"
                      stroke="#10B981"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 34,
                      fontWeight: 800,
                      color: '#10B981',
                      textTransform: 'uppercase',
                      letterSpacing: '0.02em',
                    }}
                  >
                    Grade atualizada sozinha
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Barra de Digitação Realista do WhatsApp (Elimina o Vazio Inferior) */}
          <div
            style={{
              height: 84,
              background: '#1F2C34',
              display: 'flex',
              alignItems: 'center',
              padding: '0 18px',
              gap: 12,
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              flexShrink: 0,
            }}
          >
            <div
              style={{
                flex: 1,
                height: 52,
                borderRadius: 26,
                background: '#2A3942',
                display: 'flex',
                alignItems: 'center',
                padding: '0 16px',
                gap: 12,
              }}
            >
              {/* Emoji */}
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="#8696A0" strokeWidth="2" />
                <path
                  d="M8 14s1.5 2 4 2 4-2 4-2"
                  stroke="#8696A0"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="9" cy="9.5" r="1.2" fill="#8696A0" />
                <circle cx="15" cy="9.5" r="1.2" fill="#8696A0" />
              </svg>
              <span style={{fontFamily, fontSize: 26, color: '#8696A0'}}>Mensagem</span>
              <div style={{marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12}}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48"
                    stroke="#8696A0"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            {/* Botão Microfone de Áudio WhatsApp */}
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: '50%',
                background: '#00A884',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(0, 168, 132, 0.45)',
              }}
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                <path d="M12 2a3 3 0 00-3 3v7a3 3 0 006 0V5a3 3 0 00-3-3z" fill="#FFFFFF" />
                <path
                  d="M19 10v2a7 7 0 01-14 0v-2M12 19v3m-4 0h8"
                  stroke="#FFFFFF"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
