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

export const Cena4: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Duração: ~119 frames (3.94s | f831 a f950)
  // Fundo com zoom contínuo (1.02 -> 1.15)
  const bgScale = interpolate(frame, [0, 119], [1.02, 1.15], {
    extrapolateRight: 'clamp',
  });

  // Slow zoom contínuo no card central (0.94 -> 1.04) para eliminar qualquer sensação de quadro parado
  const cardZoom = interpolate(frame, [0, 119], [0.94, 1.04], {
    extrapolateRight: 'clamp',
  });

  // Pulso contínuo e bem visível no botão CTA (1.00 -> 1.08)
  const btnPulse = 1.03 + Math.sin(frame / 3.8) * 0.05;

  // Shimmer luminoso contínuo varrendo o botão CTA (velocidade viva)
  const shimmerPos = ((frame * 26) % 860) - 180;

  // Flutuação suave contínua
  const floatY = Math.sin(frame / 8) * 5;

  // Entradas escalonadas com efeito stagger (~0.4s / 12 frames entre cada elemento)
  // Garante dinamismo contínuo entre q13 (~f10), q14 (~f59) e q15 (~f95)
  const logoSpring = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 160},
  });

  const cardSpring = spring({
    frame: frame - 4,
    fps,
    config: {damping: 13, stiffness: 150},
  });

  // Item 1: entra em f16 (~0.5s)
  const item1Spring = spring({
    frame: frame - 16,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  // Item 2: entra em f36 (~1.2s)
  const item2Spring = spring({
    frame: frame - 36,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  // Item 3: entra em f56 (~1.85s)
  const item3Spring = spring({
    frame: frame - 56,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  // Botão CTA entra em f68 (~2.25s) com mola expansiva
  const btnSpring = spring({
    frame: frame - 68,
    fps,
    config: {damping: 11, stiffness: 150},
  });

  const handleSpring = spring({
    frame: frame - 2,
    fps,
    config: {damping: 12, stiffness: 160},
  });

  const items = [
    {text: 'Landing page pronta que vende', sp: item1Spring},
    {text: 'Vídeo de demonstração incluso', sp: item2Spring},
    {text: 'Comunicação direta com o cliente', sp: item3Spring},
  ];

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        fontFamily,
      }}
    >
      {/* 1. Fundo com zoom contínuo e blur suave */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          transform: `scale(${bgScale})`,
          filter: 'blur(10px)',
          transformOrigin: 'center center',
        }}
      >
        <Img
          src={staticFile('img_4.jpg')}
          style={{width: '100%', height: '100%', objectFit: 'cover'}}
        />
      </div>

      {/* Véu escuro da marca */}
      <div
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          background:
            'radial-gradient(circle at 50% 45%, rgba(236,72,153,0.22) 0%, rgba(24,24,27,0.88) 60%, rgba(24,24,27,0.98) 100%)',
        }}
      />

      {/* Anel dinâmico girando */}
      <div
        style={{
          position: 'absolute',
          top: 300,
          left: 140,
          width: 800,
          height: 800,
          borderRadius: '50%',
          border: '2px solid rgba(236,72,153,0.22)',
          transform: `scale(${1 + Math.sin(frame / 10) * 0.05}) rotate(${
            frame * 0.8
          }deg)`,
          pointerEvents: 'none',
        }}
      />

      {/* 2. Header / Logo da Marca (y=200 a 350) */}
      <div
        style={{
          position: 'absolute',
          top: 200,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          opacity: Math.min(1, Math.max(0, logoSpring)),
          transform: `scale(${logoSpring}) translateY(${floatY}px)`,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 16,
              background: 'linear-gradient(135deg, #EC4899 0%, #BE185D 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 25px rgba(236, 72, 153, 0.8)',
            }}
          >
            <span style={{fontSize: 32, color: '#FFFFFF', fontWeight: 900}}>
              ⚡
            </span>
          </div>
          <span
            style={{
              fontSize: 56,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '-1px',
              textTransform: 'uppercase',
              textShadow: '0 4px 20px rgba(0,0,0,0.8)',
            }}
          >
            INOVARE SITES
          </span>
        </div>

        <div
          style={{
            background: 'rgba(15, 15, 20, 0.92)',
            border: '1.5px solid rgba(236, 72, 153, 0.55)',
            padding: '6px 22px',
            borderRadius: 18,
            boxShadow: '0 4px 15px rgba(0,0,0,0.5)',
          }}
        >
          <span
            style={{
              fontSize: 32,
              fontWeight: 800,
              color: '#F472B6',
              letterSpacing: 1.5,
              textTransform: 'uppercase',
            }}
          >
            LANDING PAGES QUE CONVERTEM
          </span>
        </div>
      </div>

      {/* 3. Card Central com Slow Zoom Contínuo (y=400 a 990) */}
      <div
        style={{
          position: 'absolute',
          top: 400,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          opacity: Math.min(1, Math.max(0, cardSpring)),
          transform: `scale(${cardSpring * cardZoom}) translateY(${
            floatY * 0.4
          }px)`,
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 960,
            background: 'rgba(15, 15, 20, 0.95)',
            border: '2px solid rgba(236, 72, 153, 0.55)',
            borderRadius: 30,
            padding: '30px 34px',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.9)',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          {/* Título do Produto */}
          <div style={{textAlign: 'center'}}>
            <h2
              style={{
                fontSize: 48,
                fontWeight: 900,
                color: '#FFFFFF',
                lineHeight: 1.2,
                margin: 0,
                textWrap: 'balance',
              }}
            >
              Página de Vendas Pronta para o Seu Negócio
            </h2>
            <p
              style={{
                fontSize: 34,
                fontWeight: 700,
                color: '#E4E4E7',
                marginTop: 8,
                marginBottom: 0,
                lineHeight: 1.3,
              }}
            >
              Apresente seu produto e transforme visitas em clientes
            </p>
          </div>

          {/* Divisor com brilho */}
          <div
            style={{
              width: '100%',
              height: 2,
              background:
                'linear-gradient(90deg, transparent 0%, rgba(236,72,153,0.85) 50%, transparent 100%)',
            }}
          />

          {/* Checklist com Entrada Stagger (um a cada ~0.4s) */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            {items.map((item, idx) => (
              <div
                key={idx}
                style={{
                  opacity: Math.min(1, Math.max(0, item.sp)),
                  transform: `translateY(${interpolate(
                    item.sp,
                    [0, 1],
                    [32, 0]
                  )}px)`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1.5px solid rgba(236, 72, 153, 0.45)',
                  padding: '12px 20px',
                  borderRadius: 16,
                }}
              >
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: '50%',
                    background: 'rgba(16, 185, 129, 0.22)',
                    border: '2px solid #34D399',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <span style={{fontSize: 28, fontWeight: 900, color: '#34D399'}}>
                    ✓
                  </span>
                </div>
                <span
                  style={{
                    fontSize: 34,
                    fontWeight: 800,
                    color: '#FFFFFF',
                  }}
                >
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Botão CTA com Margem Lateral Segura (≥140px de cada lado) e Pulso com Shimmer Sweep Contínuo (y=1120 a 1260) */}
      <div
        style={{
          position: 'absolute',
          top: 1120,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          opacity: Math.min(1, Math.max(0, btnSpring)),
          transform: `scale(${btnSpring * btnPulse})`,
        }}
      >
        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            width: 780, // Mantém exatamente 150px de margem em cada borda (1080 - 780)/2 = 150px >> 80px seguro
            background: 'linear-gradient(135deg, #EC4899 0%, #BE185D 100%)',
            padding: '22px 36px',
            borderRadius: 30,
            boxShadow:
              '0 0 55px rgba(236, 72, 153, 0.85), 0 20px 40px rgba(0,0,0,0.8)',
            border: '2px solid rgba(255, 255, 255, 0.5)',
          }}
        >
          {/* Shimmer sweep luminoso contínuo */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              width: 140,
              left: shimmerPos,
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.65) 50%, transparent 100%)',
              transform: 'skewX(-25deg)',
              pointerEvents: 'none',
            }}
          />

          <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
            <path
              d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"
              stroke="#FFFFFF"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <span
            style={{
              fontSize: 40,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: 1,
              textTransform: 'uppercase',
            }}
          >
            CHAME NO DIRECT
          </span>
        </div>
      </div>

      {/* 5. Rodapé com @Handle Oficial (y=1360 a 1450) */}
      <div
        style={{
          position: 'absolute',
          top: 1360,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          opacity: Math.min(1, Math.max(0.92, handleSpring)),
          transform: `scale(${0.92 + handleSpring * 0.08}) translateY(${
            -floatY * 0.4
          }px)`,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            background: 'rgba(15, 15, 20, 0.95)',
            border: '1.5px solid rgba(255, 255, 255, 0.25)',
            padding: '12px 32px',
            borderRadius: 22,
            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.7)',
          }}
        >
          <span style={{fontSize: 32}}>💬</span>
          <span
            style={{
              fontSize: 36,
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: 0.5,
            }}
          >
            @inovaresites
          </span>
        </div>
      </div>
    </div>
  );
};
