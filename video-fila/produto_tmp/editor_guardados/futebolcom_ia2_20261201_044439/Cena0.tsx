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

interface Cena0Props {
  fontFamily: string;
}

export const Cena0: React.FC<Cena0Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Movimento contínuo de câmera: zoom in de 1.05 a 1.20 + pan suave
  const bgScale = interpolate(frame, [0, 140], [1.05, 1.2], {
    extrapolateRight: 'clamp',
  });
  const bgTranslateY = interpolate(frame, [0, 140], [0, -35], {
    extrapolateRight: 'clamp',
  });

  // Badge inicial aos ~0.15s (frame 5)
  const badgeSpring = spring({
    frame: frame - 5,
    fps,
    config: {damping: 12, stiffness: 120},
  });

  // Linha 1: "CLIENTE DESISTE DA COMPRA" aos ~0.3s (frame 9)
  const line1Spring = spring({
    frame: frame - 9,
    fps,
    config: {damping: 13, stiffness: 110},
  });

  // Destaque na palavra DESISTE aos ~0.7s (frame 21)
  const desisteHighlight = interpolate(frame, [20, 32], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Linha 2: "POR DÚVIDA NOS INGREDIENTES?" aos ~1.7s (frame 51)
  const line2Spring = spring({
    frame: frame - 51,
    fps,
    config: {damping: 13, stiffness: 110},
  });

  // Tags flutuantes de dúvidas aos ~2.2s (frame 66) e ~2.6s (frame 78)
  const tag1Spring = spring({
    frame: frame - 66,
    fps,
    config: {damping: 12, stiffness: 130},
  });
  const tag2Spring = spring({
    frame: frame - 78,
    fps,
    config: {damping: 12, stiffness: 130},
  });

  // Flutuação contínua sutil das tags
  const floatY1 = Math.sin(frame / 12) * 6;
  const floatY2 = Math.cos(frame / 12) * 6;

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        backgroundColor: CORES.fundo_escuro,
      }}
    >
      {/* Imagem de Fundo com zoom e pan contínuos */}
      <div
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          transform: `scale(${bgScale}) translateY(${bgTranslateY}px)`,
          transformOrigin: 'right center',
        }}
      >
        <Img
          src={staticFile('img_0.jpg')}
          style={{
            width: 1080,
            height: 1920,
            objectFit: 'cover',
          }}
        />
        {/* Véu protetor com gradiente reforçado na esquerda para o texto e preservando o cozinheiro na direita */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(90deg, rgba(20, 3, 6, 0.92) 0%, rgba(20, 3, 6, 0.75) 55%, rgba(20, 3, 6, 0.35) 100%)',
          }}
        />
      </div>

      {/* Conteúdo na Safe Zone (y: 150 a 1580) — ALINHADO À ESQUERDA PARA 100% DE VISIBILIDADE DO ROSTO */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          width: 540,
          top: 180,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          zIndex: 10,
        }}
      >
        {/* Badge: DÚVIDAS SOBRE O CARDÁPIO */}
        <div
          style={{
            transform: `scale(${badgeSpring})`,
            opacity: badgeSpring,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '10px 22px',
            borderRadius: 30,
            backgroundColor: '#0F0306',
            border: `2px solid ${CORES.apoio}`,
            boxShadow: '0 8px 24px rgba(0,0,0,0.85)',
            marginBottom: 28,
          }}
        >
          <span style={{fontSize: 32}}>⚠️</span>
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
            Dúvidas no cardápio
          </span>
        </div>

        {/* Título Conceitual: PERDENDO VENDAS POR DÚVIDA? (Resume a fala sem duplicar a legenda) */}
        <div
          style={{
            transform: `translateY(${(1 - line1Spring) * 30}px) scale(${line1Spring})`,
            opacity: line1Spring,
            backgroundColor: '#120306',
            border: '2px solid rgba(225, 29, 72, 0.5)',
            borderRadius: 22,
            padding: '20px 24px',
            width: '100%',
            boxShadow: '0 12px 36px rgba(0,0,0,0.85)',
            marginBottom: 20,
          }}
        >
          <h1
            style={{
              fontFamily,
              fontSize: 46,
              fontWeight: 900,
              color: '#FFFFFF',
              margin: 0,
              lineHeight: 1.15,
              textTransform: 'uppercase',
              textWrap: 'balance',
            }}
          >
            Perdendo{' '}
            <span
              style={{
                display: 'inline-block',
                padding: '0 8px',
                color: '#FFFFFF',
                borderRadius: 8,
                backgroundColor: `rgba(225, 29, 72, ${desisteHighlight})`,
              }}
            >
              vendas
            </span>{' '}
            no delivery?
          </h1>
        </div>

        {/* Bloco 2: CLIENTE TRAVA NOS INGREDIENTES */}
        <div
          style={{
            transform: `translateY(${(1 - line2Spring) * 30}px) scale(${line2Spring})`,
            opacity: line2Spring,
            backgroundColor: '#170408',
            border: `2px solid ${CORES.apoio}`,
            borderRadius: 22,
            padding: '18px 24px',
            width: '100%',
            boxShadow: '0 12px 36px rgba(0,0,0,0.85)',
            marginBottom: 32,
          }}
        >
          <h2
            style={{
              fontFamily,
              fontSize: 40,
              fontWeight: 900,
              color: '#FFFFFF',
              margin: 0,
              lineHeight: 1.2,
              textTransform: 'uppercase',
              textWrap: 'balance',
            }}
          >
            por{' '}
            <span
              style={{
                color: CORES.apoio,
                textDecoration: 'underline',
                textUnderlineOffset: '6px',
              }}
            >
              dúvida
            </span>{' '}
            nos ingredientes
          </h2>
        </div>

        {/* Tags Flutuantes com as dúvidas reais dos clientes */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            width: '100%',
          }}
        >
          {/* Tag 1: "SEM CEBOLA?" */}
          <div
            style={{
              transform: `scale(${tag1Spring}) translateY(${floatY1}px)`,
              opacity: tag1Spring,
              backgroundColor: '#1C0409',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              borderRadius: 20,
              padding: '14px 22px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.8)',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              width: 'fit-content',
            }}
          >
            <span style={{fontSize: 34}}>🧅</span>
            <span
              style={{
                fontFamily,
                fontSize: 34,
                fontWeight: 800,
                color: '#FFFFFF',
              }}
            >
              Sem cebola?
            </span>
          </div>

          {/* Tag 2: "TEM MAIONESE?" */}
          <div
            style={{
              transform: `scale(${tag2Spring}) translateY(${floatY2}px)`,
              opacity: tag2Spring,
              backgroundColor: '#1C0409',
              border: `2px solid ${CORES.apoio}`,
              borderRadius: 20,
              padding: '14px 22px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.8)',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              width: 'fit-content',
            }}
          >
            <span style={{fontSize: 34}}>🥫</span>
            <span
              style={{
                fontFamily,
                fontSize: 34,
                fontWeight: 800,
                color: CORES.apoio,
              }}
            >
              Tem maionese?
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
