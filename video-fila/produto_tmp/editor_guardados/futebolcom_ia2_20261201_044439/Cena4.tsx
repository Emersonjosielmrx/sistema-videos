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

interface Cena4Props {
  fontFamily: string;
}

export const Cena4: React.FC<Cena4Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Movimento contínuo de câmera no fundo: zoom de 1.05 a 1.18
  const bgScale = interpolate(frame, [0, 116], [1.05, 1.18], {
    extrapolateRight: 'clamp',
  });

  // Entradas escalonadas rápidas com spring (todas 100% visíveis nos primeiros 0.4s)
  // 1. Ícone / Badge de Topo (frame 0)
  const iconSpring = spring({
    frame: frame,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  // 2. Nome da Marca (frame 3)
  const brandSpring = spring({
    frame: frame - 3,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  // 3. Frase / Card do Produto (frame 6)
  const descSpring = spring({
    frame: frame - 6,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  // 4. Botão de CTA (frame 9)
  const ctaSpring = spring({
    frame: frame - 9,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  // 5. Perfil @handle (frame 12)
  const handleSpring = spring({
    frame: frame - 12,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  // 6. Selos de Confiança (frame 15)
  const trustSpring = spring({
    frame: frame - 15,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  // Pulso contínuo do botão de CTA (scale 1.00 a 1.07)
  const ctaPulse = 1 + Math.sin(frame / 6) * 0.04;

  // Brilho / Shimmer contínuo passando no botão
  const shimmerPos = interpolate(frame % 45, [0, 45], [-100, 200]);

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
      {/* Imagem de Fundo Desfocada com zoom contínuo */}
      <div
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          transform: `scale(${bgScale})`,
          transformOrigin: 'center center',
          filter: 'blur(30px)',
        }}
      >
        <Img
          src={staticFile('img_4.jpg')}
          style={{
            width: 1080,
            height: 1920,
            objectFit: 'cover',
          }}
        />
      </div>

      {/* Véu Escuro Profundo da Marca para Contraste Máximo */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at center 40%, rgba(49, 6, 15, 0.88) 0%, rgba(18, 2, 5, 0.97) 100%)',
        }}
      />

      {/* Conteúdo na Safe Zone (y: 180 a 1560) distribuído perfeitamente */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 180,
          bottom: 350,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          textAlign: 'center',
          zIndex: 10,
        }}
      >
        {/* Bloco Superior: Ícone + Marca + Card Descritivo */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '100%',
          }}
        >
          {/* 1. Ícone Oficial */}
          <div
            style={{
              transform: `scale(${iconSpring})`,
              opacity: iconSpring,
              width: 90,
              height: 90,
              borderRadius: 24,
              backgroundColor: '#1A0409',
              border: `3px solid ${CORES.apoio}`,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              boxShadow: '0 12px 30px rgba(0,0,0,0.8)',
              marginBottom: 14,
            }}
          >
            <span style={{fontSize: 44}}>🍔</span>
          </div>

          {/* 2. Nome da Marca */}
          <div
            style={{
              transform: `scale(${brandSpring}) translateY(${(1 - brandSpring) * 20}px)`,
              opacity: brandSpring,
              marginBottom: 18,
            }}
          >
            <h1
              style={{
                fontFamily,
                fontSize: 60,
                fontWeight: 900,
                color: '#FFFFFF',
                margin: 0,
                textTransform: 'uppercase',
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
                textShadow: '0 8px 24px rgba(0,0,0,0.9)',
              }}
            >
              Cardápio{' '}
              <span
                style={{
                  color: CORES.apoio,
                }}
              >
                Digital
              </span>
            </h1>
          </div>

          {/* 3. Card Descritivo Oficial do Produto */}
          <div
            style={{
              transform: `scale(${descSpring}) translateY(${(1 - descSpring) * 20}px)`,
              opacity: descSpring,
              backgroundColor: '#120306',
              border: '2px solid rgba(250, 204, 21, 0.45)',
              borderRadius: 22,
              padding: '18px 26px',
              maxWidth: 880,
              boxShadow: '0 14px 40px rgba(0,0,0,0.85)',
            }}
          >
            <p
              style={{
                fontFamily,
                fontSize: 34,
                fontWeight: 700,
                color: '#F1F5F9',
                margin: 0,
                lineHeight: 1.35,
                textWrap: 'balance',
              }}
            >
              O cliente vê o cardápio com fotos no celular e faz o pedido direto
              pelo WhatsApp, com a IA respondendo dúvidas na hora.
            </p>
          </div>
        </div>

        {/* Bloco Central: 3 Benefícios Oficiais (Fatos Autorizados) */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            width: '100%',
            maxWidth: 860,
          }}
        >
          <div
            style={{
              backgroundColor: '#160408',
              border: '1.5px solid rgba(255, 255, 255, 0.18)',
              borderRadius: 16,
              padding: '12px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              boxShadow: '0 6px 18px rgba(0,0,0,0.6)',
            }}
          >
            <span style={{fontSize: 32}}>📱</span>
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 700,
                color: '#FFFFFF',
              }}
            >
              Cardápio com fotos reais no celular
            </span>
          </div>

          <div
            style={{
              backgroundColor: '#160408',
              border: `1.5px solid ${CORES.verde_whats}`,
              borderRadius: 16,
              padding: '12px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              boxShadow: '0 6px 18px rgba(0,0,0,0.6)',
            }}
          >
            <span style={{fontSize: 32}}>💬</span>
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 700,
                color: '#FFFFFF',
              }}
            >
              Pedido entra pronto direto no WhatsApp
            </span>
          </div>

          <div
            style={{
              backgroundColor: '#160408',
              border: `1.5px solid ${CORES.apoio}`,
              borderRadius: 16,
              padding: '12px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              boxShadow: '0 6px 18px rgba(0,0,0,0.6)',
            }}
          >
            <span style={{fontSize: 32}}>🤖</span>
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 700,
                color: CORES.apoio,
              }}
            >
              Inteligência artificial tirando dúvidas na hora
            </span>
          </div>
        </div>

        {/* Bloco Inferior: CTA Gigante Pulsante + @Handle */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '100%',
          }}
        >
          {/* 4. Botão de CTA Gigante Pulsante */}
          <div
            style={{
              transform: `scale(${ctaSpring * ctaPulse})`,
              opacity: ctaSpring,
              position: 'relative',
              overflow: 'hidden',
              backgroundColor: CORES.marca,
              border: `3px solid ${CORES.apoio}`,
              borderRadius: 36,
              padding: '24px 56px',
              boxShadow: '0 16px 45px rgba(225, 29, 72, 0.65)',
              marginBottom: 20,
            }}
          >
            {/* Efeito Shimmer de Brilho */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: `${shimmerPos}%`,
                width: '40%',
                height: '100%',
                background:
                  'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.4) 50%, rgba(255,255,255,0) 100%)',
                transform: 'skewX(-25deg)',
                pointerEvents: 'none',
              }}
            />

            <span
              style={{
                fontFamily,
                fontSize: 48,
                fontWeight: 900,
                color: '#FFFFFF',
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                textShadow: '0 4px 12px rgba(0,0,0,0.6)',
              }}
            >
              <span>💬</span> Chame no Direct
            </span>
          </div>

          {/* 5. Perfil Oficial @handle */}
          <div
            style={{
              transform: `scale(${handleSpring}) translateY(${(1 - handleSpring) * 15}px)`,
              opacity: handleSpring,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              backgroundColor: '#0F0306',
              border: '2px solid rgba(255, 255, 255, 0.25)',
              borderRadius: 30,
              padding: '12px 30px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.7)',
            }}
          >
            <span style={{fontSize: 34}}>📱</span>
            <span
              style={{
                fontFamily,
                fontSize: 34,
                fontWeight: 800,
                color: '#FFFFFF',
                letterSpacing: '0.02em',
              }}
            >
              @futebolcom.ia2
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
