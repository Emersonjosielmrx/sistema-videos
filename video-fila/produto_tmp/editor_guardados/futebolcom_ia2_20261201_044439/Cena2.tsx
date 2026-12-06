import React from 'react';
import {
  interpolate,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {CORES} from './types';

interface Cena2Props {
  fontFamily: string;
}

export const Cena2: React.FC<Cena2Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Movimento contínuo do vídeo de fundo (1.02 a 1.15)
  const bgScale = interpolate(frame, [0, 220], [1.02, 1.15], {
    extrapolateRight: 'clamp',
  });

  // Badge "COMO FUNCIONA" aos ~0.2s (frame 6)
  const badgeSpring = spring({
    frame: frame - 6,
    fps,
    config: {damping: 12, stiffness: 120},
  });

  // Cardápio Mobile Mockup entra aos ~0.6s (frame 18)
  const phoneSpring = spring({
    frame: frame - 18,
    fps,
    config: {damping: 14, stiffness: 100},
  });

  // Rotação 3D suave do celular que vai alinhando
  const rotateY = interpolate(frame, [18, 100], [-8, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Balão de dúvida do cliente entra aos ~3.2s (frame 96, "e tira essas dúvidas")
  const userMsgSpring = spring({
    frame: frame - 96,
    fps,
    config: {damping: 12, stiffness: 130},
  });

  // Indicador de "IA digitando..." entre frames 112 e 135
  const isTyping = frame >= 112 && frame < 136;
  const dot1 = Math.sin(frame / 3) * 4;
  const dot2 = Math.sin(frame / 3 + 1.2) * 4;
  const dot3 = Math.sin(frame / 3 + 2.4) * 4;

  // Resposta da IA entra aos ~4.5s (frame 136, "direto com a inteligência artificial")
  const aiMsgSpring = spring({
    frame: frame - 136,
    fps,
    config: {damping: 12, stiffness: 120},
  });

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        backgroundColor: '#0F0205',
        perspective: 1200,
      }}
    >
      {/* Vídeo B-roll do Hambúrguer no fundo com zoom contínuo */}
      <div
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          transform: `scale(${bgScale})`,
          transformOrigin: 'center center',
        }}
      >
        <OffthreadVideo
          src={staticFile('video_2.mp4')}
          muted
          style={{
            width: 1080,
            height: 1920,
            objectFit: 'cover',
          }}
        />
        {/* Véu protetor escuro para dar destaque ao mockup */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(20, 3, 6, 0.88) 0%, rgba(15, 3, 6, 0.65) 50%, rgba(20, 3, 6, 0.92) 100%)',
          }}
        />
      </div>

      {/* Conteúdo Safe Zone (y: 150 a 1580) — Mockup compacto preservando b-roll do hambúrguer e seguro para botões do Reels */}
      <div
        style={{
          position: 'absolute',
          left: 90,
          width: 740,
          top: 170,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          zIndex: 10,
        }}
      >
        {/* Badge: COMO FUNCIONA */}
        <div
          style={{
            transform: `scale(${badgeSpring})`,
            opacity: badgeSpring,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 22px',
            borderRadius: 30,
            backgroundColor: '#120306',
            border: `2px solid ${CORES.apoio}`,
            boxShadow: '0 8px 24px rgba(0,0,0,0.8)',
            marginBottom: 18,
          }}
        >
          <span style={{fontSize: 32}}>✨</span>
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: CORES.apoio,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}
          >
            Como Funciona: Cardápio com IA
          </span>
        </div>

        {/* Mockup do Cardápio Digital (Estilo Mobile Interativo 3D Compacto <= 40% da tela) */}
        <div
          style={{
            width: '100%',
            transform: `scale(${phoneSpring}) translateY(${(1 - phoneSpring) * 60}px) rotateY(${rotateY}deg)`,
            opacity: phoneSpring,
            backgroundColor: '#100306',
            borderRadius: 28,
            border: '2px solid rgba(250, 204, 21, 0.45)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.9)',
            padding: '20px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          {/* Topo do App: Header Cardápio Digital */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1.5px solid rgba(255, 255, 255, 0.12)',
              paddingBottom: 12,
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <span style={{fontSize: 34}}>🍔</span>
              <span
                style={{
                  fontFamily,
                  fontSize: 34,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  textTransform: 'uppercase',
                }}
              >
                Cardápio Digital
              </span>
            </div>
            <div
              style={{
                backgroundColor: 'rgba(225, 29, 72, 0.25)',
                border: `1.5px solid ${CORES.marca}`,
                borderRadius: 12,
                padding: '4px 12px',
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: CORES.apoio,
                }}
              >
                Fotos no celular
              </span>
            </div>
          </div>

          {/* Card do Prato: Hambúrguer Especial */}
          <div
            style={{
              backgroundColor: '#19050A',
              border: '1.5px solid rgba(255, 255, 255, 0.15)',
              borderRadius: 18,
              padding: '14px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 36,
                  fontWeight: 900,
                  color: '#FFFFFF',
                }}
              >
                Hambúrguer Especial
              </span>
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: CORES.apoio,
                  backgroundColor: 'rgba(250, 204, 21, 0.15)',
                  padding: '4px 10px',
                  borderRadius: 8,
                }}
              >
                Com Fotos
              </span>
            </div>
            <span
              style={{
                fontFamily,
                fontSize: 32,
                color: '#CBD5E1',
                lineHeight: 1.3,
              }}
            >
              Pão brioche, carne artesanal, cheddar e molho especial da casa.
            </span>
          </div>

          {/* Área de Atendimento com IA (Chat ao Vivo) */}
          <div
            style={{
              backgroundColor: '#0A0204',
              borderRadius: 20,
              border: '1.5px solid rgba(225, 29, 72, 0.4)',
              padding: '16px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            {/* Cabeçalho do Chat */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                <span style={{fontSize: 32}}>🤖</span>
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 800,
                    color: CORES.apoio,
                  }}
                >
                  Dúvidas com IA
                </span>
              </div>
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 700,
                  color: '#A1A1AA',
                }}
              >
                Simulação
              </span>
            </div>

            {/* Pergunta do Cliente */}
            {frame >= 96 && (
              <div
                style={{
                  alignSelf: 'flex-end',
                  transform: `scale(${userMsgSpring}) translateY(${(1 - userMsgSpring) * 15}px)`,
                  opacity: userMsgSpring,
                  backgroundColor: '#0F2617',
                  border: `1.5px solid ${CORES.verde_whats}`,
                  borderRadius: '16px 16px 4px 16px',
                  padding: '12px 16px',
                  maxWidth: '88%',
                }}
              >
                <span
                  style={{
                    fontFamily,
                    fontSize: 34,
                    fontWeight: 700,
                    color: '#FFFFFF',
                    lineHeight: 1.25,
                  }}
                >
                  Vem com maionese ou cebola?
                </span>
              </div>
            )}

            {/* Indicador de Digitando IA */}
            {isTyping && (
              <div
                style={{
                  alignSelf: 'flex-start',
                  backgroundColor: '#1E050B',
                  borderRadius: 14,
                  padding: '8px 16px',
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
                    color: '#CBD5E1',
                  }}
                >
                  IA respondendo
                </span>
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    backgroundColor: CORES.apoio,
                    transform: `translateY(${dot1}px)`,
                  }}
                />
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    backgroundColor: CORES.apoio,
                    transform: `translateY(${dot2}px)`,
                  }}
                />
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    backgroundColor: CORES.apoio,
                    transform: `translateY(${dot3}px)`,
                  }}
                />
              </div>
            )}

            {/* Resposta Instantânea da IA */}
            {frame >= 136 && (
              <div
                style={{
                  alignSelf: 'flex-start',
                  transform: `scale(${aiMsgSpring}) translateY(${(1 - aiMsgSpring) * 15}px)`,
                  opacity: aiMsgSpring,
                  backgroundColor: '#26060F',
                  border: `2px solid ${CORES.marca}`,
                  borderRadius: '16px 16px 16px 4px',
                  padding: '12px 18px',
                  maxWidth: '92%',
                  boxShadow: '0 6px 18px rgba(0,0,0,0.6)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    marginBottom: 4,
                  }}
                >
                  <span style={{fontSize: 32}}>⚡</span>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 800,
                      color: CORES.apoio,
                    }}
                  >
                    Resposta na hora:
                  </span>
                </div>
                <span
                  style={{
                    fontFamily,
                    fontSize: 34,
                    fontWeight: 800,
                    color: '#FFFFFF',
                    lineHeight: 1.3,
                  }}
                >
                  Vem com cheddar e molho da casa,{' '}
                  <span style={{color: CORES.apoio}}>sem cebola!</span>
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
