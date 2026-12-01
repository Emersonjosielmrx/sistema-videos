import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {BRIEFING, CORES} from './constants';

interface Cena4Props {
  fontFamily: string;
}

export const Cena4Cartao: React.FC<Cena4Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Movimento de câmera contínuo no fundo (Ken Burns push-in suave 1.00 para 1.08)
  const scaleFundo = interpolate(frame, [0, 119], [1.0, 1.08], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 1. Entrada da Logo aos 0.07s (frame 2)
  const logoSpring = spring({
    frame: frame - 2,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // 2. Entrada do Texto Proposta de Valor aos 0.17s (frame 5)
  const textoSpring = spring({
    frame: frame - 5,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // 3. Entrada escalonada dos 3 benefícios (frames 10, 22, 34)
  const item0Spring = spring({
    frame: frame - 10,
    fps,
    config: {damping: 14, stiffness: 140},
  });
  const item1Spring = spring({
    frame: frame - 22,
    fps,
    config: {damping: 14, stiffness: 140},
  });
  const item2Spring = spring({
    frame: frame - 34,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // 4. Entrada do Mockup Central da Solução Pronta aos 1.5s (frame 45)
  const showcaseSpring = spring({
    frame: frame - 45,
    fps,
    config: {damping: 14, stiffness: 130},
  });

  // 5. Entrada do Botão CTA sincronizada na fala "Chame" aos 1.9s (frame 58)
  const botaoSpring = spring({
    frame: frame - 58,
    fps,
    config: {damping: 13, stiffness: 150},
  });

  // 6. Entrada da tag @inovaresites aos 2.3s (frame 70)
  const handleSpring = spring({
    frame: frame - 70,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // Microinteração contínua e visível de pulsação suave no botão CTA (1.00 a 1.05)
  const pulsoBotao = 1 + Math.sin(frame * 0.28) * 0.045;

  // Feixe luminoso deslizante contínuo (shimmer) cruzando o botão CTA
  const brilhoBotao = interpolate((frame * 3.8) % 100, [0, 60], [-100, 260], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Flutuação contínua suave da logo e do showcase central
  const floatLogo = Math.sin(frame / 12) * 4;
  const floatShowcase = Math.cos(frame / 14) * 5;

  const itensChecklist = [
    {
      texto: 'Landing page pronta que vende',
      spring: item0Spring,
    },
    {
      texto: 'Vídeo de demonstração em uso',
      spring: item1Spring,
    },
    {
      texto: 'Comunicação direta do produto',
      spring: item2Spring,
    },
  ];

  return (
    <AbsoluteFill style={{backgroundColor: '#07080D', overflow: 'hidden'}}>
      {/* Background Rico com Gradiente e Iluminação nas Cores da Marca (Preto e Magenta) */}
      <AbsoluteFill
        style={{
          transform: `scale(${scaleFundo})`,
          transformOrigin: 'center center',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 50% 48%, #260D22 0%, #0E0814 55%, #05060A 100%)',
          }}
        />

        {/* Textura sutil de tecnologia nas cores da marca */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(rgba(236, 72, 153, 0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(236, 72, 153, 0.09) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
            opacity: 0.65,
          }}
        />

        {/* Glows de iluminação magenta pulsante */}
        <div
          style={{
            position: 'absolute',
            top: '45%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 750,
            height: 750,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(236, 72, 153, 0.26) 0%, transparent 68%)',
            filter: 'blur(70px)',
          }}
        />
      </AbsoluteFill>

      {/* Gradiente de vinheta protetora */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(7, 8, 13, 0.25) 0%, rgba(7, 8, 13, 0.92) 88%)',
        }}
      />

      {/* =========================================================================
          DISTRIBUIÇÃO VERTICAL HARMONIOSA E EQUILIBRADA (y = 175 a 1420)
          Zero vácuo central e total proteção contra a zona de perigo do Reels (y > 1500)
          ========================================================================= */}

      {/* 1. LOGO DA MARCA (y = 175 a 245) */}
      <div
        style={{
          position: 'absolute',
          top: 175,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 30,
        }}
      >
        {logoSpring > 0.01 && (
          <div
            style={{
              transform: `scale(${logoSpring}) translateY(${floatLogo}px)`,
              opacity: logoSpring,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 14,
              padding: '10px 32px',
              borderRadius: 50,
              backgroundColor: 'rgba(11, 13, 19, 0.95)',
              border: `2px solid ${CORES.bordaDestaque}`,
              boxShadow: `0 14px 38px rgba(236, 72, 153, 0.38)`,
            }}
          >
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: '50%',
                backgroundColor: CORES.marca,
                boxShadow: `0 0 14px ${CORES.marca}`,
              }}
            />
            <span
              style={{
                fontFamily,
                fontSize: 44,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              {BRIEFING.marca}
            </span>
          </div>
        )}
      </div>

      {/* 2. PROPOSTA DE VALOR DO BRIEFING (y = 265 a 385) */}
      <div
        style={{
          position: 'absolute',
          top: 265,
          left: 80,
          right: 80,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 30,
        }}
      >
        {textoSpring > 0.01 && (
          <div
            style={{
              transform: `scale(${textoSpring})`,
              opacity: textoSpring,
              width: '100%',
              maxWidth: 920,
              backgroundColor: 'rgba(11, 13, 19, 0.94)',
              borderRadius: 22,
              padding: '18px 28px',
              border: '1.5px solid rgba(255, 255, 255, 0.16)',
              boxShadow: '0 14px 34px rgba(0, 0, 0, 0.85)',
              textAlign: 'center',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 800,
                color: CORES.textoSecundario,
                lineHeight: 1.3,
                textWrap: 'balance',
              }}
            >
              Página de vendas pronta e vídeo de demonstração para transformar
              visita em cliente.
            </span>
          </div>
        )}
      </div>

      {/* 3. CHECKLIST DOS 3 BENEFÍCIOS (y = 410 a 640) — Entrada escalonada */}
      <div
        style={{
          position: 'absolute',
          top: 410,
          left: 80,
          right: 80,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
          zIndex: 30,
        }}
      >
        {itensChecklist.map((item, idx) => {
          if (item.spring <= 0.01) return null;
          const slideY = interpolate(item.spring, [0, 1], [25, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <div
              key={idx}
              style={{
                width: '100%',
                maxWidth: 920,
                transform: `translateY(${slideY}px) scale(${item.spring})`,
                opacity: item.spring,
                display: 'flex',
                alignItems: 'center',
                gap: 18,
                padding: '14px 24px',
                borderRadius: 18,
                backgroundColor: 'rgba(11, 13, 19, 0.92)',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                boxShadow: '0 10px 24px rgba(0, 0, 0, 0.75)',
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  backgroundColor: 'rgba(236, 72, 153, 0.22)',
                  border: `2px solid ${CORES.marca}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: CORES.marca,
                  fontSize: 24,
                  fontWeight: 900,
                  fontFamily,
                  flexShrink: 0,
                  boxShadow: `0 0 12px ${CORES.marca}`,
                }}
              >
                ✓
              </div>
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: CORES.textoClaro,
                }}
              >
                {item.texto}
              </span>
            </div>
          );
        })}
      </div>

      {/* 4. SHOWCASE VISUAL DA PÁGINA ENTREGUE PRONTA (y = 665 a 1180)
          Preenche o vazio central de 500px apontado pelos verificadores com design tech */}
      {showcaseSpring > 0.01 && (
        <div
          style={{
            position: 'absolute',
            top: 665,
            left: 80,
            right: 80,
            display: 'flex',
            justifyContent: 'center',
            zIndex: 32,
            transform: `scale(${showcaseSpring}) translateY(${floatShowcase}px)`,
            opacity: showcaseSpring,
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 920,
              backgroundColor: '#0E121E',
              borderRadius: 28,
              border: `2px solid ${CORES.bordaDestaque}`,
              boxShadow: `0 24px 60px rgba(0, 0, 0, 0.9), 0 0 35px rgba(236, 72, 153, 0.25)`,
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Top Bar do Mockup da Solução */}
            <div
              style={{
                height: 44,
                backgroundColor: '#161B29',
                borderBottom: '1px solid rgba(255, 255, 255, 0.10)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 20px',
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                <div style={{width: 10, height: 10, borderRadius: '50%', backgroundColor: '#EF4444'}} />
                <div style={{width: 10, height: 10, borderRadius: '50%', backgroundColor: '#F59E0B'}} />
                <div style={{width: 10, height: 10, borderRadius: '50%', backgroundColor: '#10B981'}} />
                <span
                  style={{
                    marginLeft: 12,
                    fontFamily,
                    fontSize: 18,
                    fontWeight: 700,
                    color: '#94A3B8',
                  }}
                >
                  inovaresites.com.br
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '3px 10px',
                  borderRadius: 8,
                  backgroundColor: 'rgba(34, 197, 94, 0.20)',
                  border: '1px solid #22C55E',
                }}
              >
                <div style={{width: 6, height: 6, borderRadius: '50%', backgroundColor: '#22C55E'}} />
                <span style={{fontFamily, fontSize: 16, fontWeight: 800, color: '#22C55E'}}>
                  Entrega Pronta
                </span>
              </div>
            </div>

            {/* Container Interno do Showcase */}
            <div style={{padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 14}}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <span style={{fontFamily, fontSize: 26, fontWeight: 900, color: '#FFFFFF'}}>
                  Página de Vendas Pronta
                </span>
                <span style={{fontFamily, fontSize: 18, fontWeight: 700, color: CORES.marca}}>
                  Vídeo Demo Integrado
                </span>
              </div>

              {/* Prévia do Player de Demonstração em Alta Conversão */}
              <div
                style={{
                  height: 175,
                  borderRadius: 18,
                  background: 'linear-gradient(135deg, #1A1230 0%, #111728 100%)',
                  border: '1.5px solid rgba(236, 72, 153, 0.35)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: 54,
                    height: 54,
                    borderRadius: '50%',
                    backgroundColor: CORES.marca,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: `0 0 24px ${CORES.marca}`,
                    transform: `scale(${1 + Math.sin(frame / 10) * 0.08})`,
                  }}
                >
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="#FFFFFF">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>
                <span style={{fontFamily, fontSize: 22, fontWeight: 800, color: '#FFFFFF'}}>
                  Vídeo de demonstração que mostra o produto em uso
                </span>
              </div>

              {/* Tag informativa de resultado */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  padding: '8px 16px',
                  borderRadius: 12,
                  backgroundColor: 'rgba(236, 72, 153, 0.15)',
                  border: `1px solid ${CORES.bordaDestaque}`,
                }}
              >
                <span style={{fontFamily, fontSize: 20, fontWeight: 800, color: '#FFFFFF'}}>
                  Apresente seu produto e transforme visita em cliente
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. BOTÃO CTA GIGANTE (Reposicionado na faixa nobre y = 1230 a 1320, longe da zona proibida) */}
      <div
        style={{
          position: 'absolute',
          top: 1230,
          left: 80,
          right: 80,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 35,
        }}
      >
        {botaoSpring > 0.01 && (
          <div
            style={{
              transform: `scale(${botaoSpring * pulsoBotao})`,
              opacity: botaoSpring,
              width: '100%',
              maxWidth: 900,
              height: 84,
              position: 'relative',
              overflow: 'hidden',
              borderRadius: 28,
              background: CORES.marcaGradiente,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 18,
              boxShadow: `0 20px 50px rgba(236, 72, 153, 0.65), 0 0 35px rgba(236, 72, 153, 0.45)`,
              border: '2.5px solid rgba(255, 255, 255, 0.35)',
            }}
          >
            {/* Feixe de brilho contínuo deslizante (shimmer) */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: `${brilhoBotao}%`,
                width: 160,
                height: '100%',
                background:
                  'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.45), transparent)',
                transform: 'skewX(-25deg)',
                pointerEvents: 'none',
              }}
            />

            {/* Ícone de Direct */}
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>

            <span
              style={{
                fontFamily,
                fontSize: 44,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              {BRIEFING.convite}
            </span>
          </div>
        )}
      </div>

      {/* 6. ARROBA DA MARCA (Reposicionado confortavelmente em y = 1350 a 1410, bem acima de 1580) */}
      <div
        style={{
          position: 'absolute',
          top: 1350,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 35,
        }}
      >
        {handleSpring > 0.01 && (
          <div
            style={{
              transform: `scale(${handleSpring})`,
              opacity: handleSpring,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              padding: '10px 30px',
              borderRadius: 50,
              backgroundColor: 'rgba(11, 13, 19, 0.95)',
              border: `2px solid ${CORES.bordaDestaque}`,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.85)',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 34,
                fontWeight: 800,
                color: CORES.textoClaro,
                letterSpacing: '0.02em',
              }}
            >
              {BRIEFING.arroba}
            </span>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
