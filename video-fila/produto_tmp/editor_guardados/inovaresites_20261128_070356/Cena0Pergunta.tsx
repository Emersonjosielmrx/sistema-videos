import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {CORES} from './constants';

interface Cena0Props {
  fontFamily: string;
}

export const Cena0Pergunta: React.FC<Cena0Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Movimento de câmera Ken Burns contínuo em toda a cena (1.00 para 1.08)
  const slowZoom = interpolate(frame, [0, 142], [1.0, 1.08], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const panFundoY = interpolate(frame, [0, 142], [0, -30], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Entrada do Badge superior aos 0.07s (frame 2)
  const badgeSpring = spring({
    frame: frame - 2,
    fps,
    config: {damping: 14, stiffness: 150},
  });

  // Entrada Bloco 1 aos 0.13s (frame 4)
  const bloco1Spring = spring({
    frame: frame - 4,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // Marca-texto do Bloco 1 (frame 12 a 32, sincronizado com "cheio de dúvida")
  const marcaTextoWidth = interpolate(frame, [12, 32], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Entrada Bloco 2 adiantada para 1.20s (frame 36, antes de 1.5s para dinamismo de gancho)
  const bloco2SpringRaw = spring({
    frame: frame - 36,
    fps,
    config: {damping: 14, stiffness: 160},
  });
  // Clamp de escala para garantir estabilidade e respiro
  const bloco2Scale = interpolate(bloco2SpringRaw, [0, 1], [0.88, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Pulso dinâmico do mockup nos primeiros segundos para retenção magnética
  const mockupPulse = frame < 45 ? 1 + Math.sin((frame / 45) * Math.PI) * 0.025 : 1;

  // Movimento de descida sincronizado com a entrada do Bloco 2
  const mockupTranslateY = interpolate(bloco2SpringRaw, [0, 1], [0, 20], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Cursor do visitante: trajetória precisa apontando diretamente para o botão de compra
  // Frame 10-32: aproxima-se do botão de compra sem cobrir nenhum texto
  // Frame 32-62: hesita sobre o botão de compra com tremor suave de dúvida
  // Frame 63-95: na fala "sai da página sem comprar", sobe em direção ao fechar janela e desaparece suavemente
  const cursorX = interpolate(
    frame,
    [0, 12, 32, 62, 85],
    [380, 420, 540, 540, 160],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );
  const cursorY = interpolate(
    frame,
    [0, 12, 32, 62, 85],
    [1320, 1280, 1180, 1180, 780],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );
  const cursorOpacity = interpolate(frame, [0, 12, 78, 92], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorHesitacao = frame >= 32 && frame < 62 ? Math.sin(frame * 0.8) * 3 : 0;

  // Flutuação orgânica contínua dos cards para eliminar qualquer sensação de congelamento
  const floatCard1 = Math.sin(frame / 12) * 4;
  const floatCard2 = Math.cos(frame / 12) * 4;
  const pulseBadge = 1 + Math.sin(frame / 10) * 0.025;

  // Brilho passando continuamente pelo Bloco 2
  const brilhoLoop = interpolate((frame * 2.8) % 100, [0, 60], [-100, 260], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#07080D', overflow: 'hidden'}}>
      {/* Background Dinâmico com Mockup de Landing Page em Segundo Plano (Contexto Imediato) */}
      <AbsoluteFill
        style={{
          transform: `scale(${slowZoom}) translateY(${panFundoY}px)`,
          transformOrigin: 'center center',
        }}
      >
        {/* Gradiente escuro de tecnologia */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 50% 35%, #191228 0%, #0B0D15 60%, #050608 100%)',
          }}
        />

        {/* Grid de interface moderna */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(rgba(236, 72, 153, 0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(236, 72, 153, 0.09) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            opacity: 0.7,
          }}
        />

        {/* MOCKUP VISÍVEL DE LANDING PAGE EM SEGUNDO PLANO (Rebaixado para y=740, sem colisão com textos) */}
        <div
          style={{
            position: 'absolute',
            top: 740,
            left: 90,
            right: 90,
            height: 560,
            borderRadius: 32,
            backgroundColor: '#0E121E',
            border: '2px solid rgba(255, 255, 255, 0.14)',
            boxShadow: '0 30px 80px rgba(0, 0, 0, 0.9), 0 0 40px rgba(236, 72, 153, 0.18)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            transform: `scale(${mockupPulse}) translateY(${mockupTranslateY}px)`,
          }}
        >
          {/* Barra do Navegador */}
          <div
            style={{
              height: 50,
              backgroundColor: '#161B29',
              borderBottom: '1.5px solid rgba(255, 255, 255, 0.10)',
              display: 'flex',
              alignItems: 'center',
              padding: '0 20px',
              gap: 10,
            }}
          >
            <div style={{width: 12, height: 12, borderRadius: '50%', backgroundColor: '#EF4444'}} />
            <div style={{width: 12, height: 12, borderRadius: '50%', backgroundColor: '#F59E0B'}} />
            <div style={{width: 12, height: 12, borderRadius: '50%', backgroundColor: '#10B981'}} />
            <div
              style={{
                marginLeft: 18,
                padding: '4px 16px',
                borderRadius: 8,
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <span style={{fontSize: 16}}>🔒</span>
              <span style={{fontFamily, fontSize: 18, fontWeight: 700, color: '#CBD5E1'}}>
                inovaresites.com.br
              </span>
            </div>
          </div>

          {/* Conteúdo da Landing Page simulada refletindo a dúvida inicial (sem antecipar demo) */}
          <div style={{padding: '22px 28px', display: 'flex', flexDirection: 'column', gap: 16}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                <div style={{width: 16, height: 16, borderRadius: '50%', backgroundColor: CORES.marca}} />
                <span style={{fontFamily, fontSize: 24, fontWeight: 900, color: '#FFFFFF'}}>
                  Inovare Sites
                </span>
              </div>
              <div
                style={{
                  padding: '4px 14px',
                  borderRadius: 12,
                  backgroundColor: 'rgba(236, 72, 153, 0.22)',
                  border: `1px solid ${CORES.marca}`,
                }}
              >
                <span style={{fontFamily, fontSize: 18, fontWeight: 800, color: CORES.marca}}>
                  Simulação
                </span>
              </div>
            </div>

            {/* Manchete da Landing Page */}
            <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
              <span style={{fontFamily, fontSize: 28, fontWeight: 900, color: '#FFFFFF'}}>
                Página de Vendas do Produto
              </span>
              <span style={{fontFamily, fontSize: 20, fontWeight: 600, color: '#94A3B8'}}>
                Será que esse produto realmente serve para o meu caso?
              </span>
            </div>

            {/* Simulação de Dúvida / Falta de Demonstração Clara */}
            <div
              style={{
                height: 150,
                borderRadius: 18,
                backgroundColor: '#161B28',
                border: '1.5px solid rgba(255, 255, 255, 0.12)',
                display: 'flex',
                alignItems: 'center',
                padding: '0 24px',
                gap: 18,
                position: 'relative',
              }}
            >
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: '50%',
                  backgroundColor: '#3F3F46',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: '0 0 16px rgba(255, 255, 255, 0.10)',
                }}
              >
                <span style={{fontFamily, fontSize: 26, fontWeight: 900, color: '#FFFFFF'}}>?</span>
              </div>
              <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
                <span style={{fontFamily, fontSize: 22, fontWeight: 700, color: '#FFFFFF'}}>
                  Dúvida sobre o produto
                </span>
                <span style={{fontFamily, fontSize: 18, fontWeight: 600, color: '#A1A1AA'}}>
                  Sem demonstração em uso, o visitante fica inseguro para comprar.
                </span>
              </div>
            </div>

            {/* Botão de Compra no Site que o visitante hesita em clicar */}
            <div
              style={{
                padding: '14px 24px',
                borderRadius: 14,
                backgroundColor: frame >= 32 && frame < 62 ? '#991B1B' : '#7F1D1D',
                border: `1.5px solid ${frame >= 32 && frame < 62 ? '#EF4444' : 'rgba(239, 68, 68, 0.6)'}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: frame >= 32 && frame < 62 ? '0 0 24px rgba(239, 68, 68, 0.45)' : 'none',
                transform: `scale(${frame >= 32 && frame < 62 ? 1.02 : 1.0})`,
                transition: 'transform 0.15s ease',
              }}
            >
              <span style={{fontFamily, fontSize: 22, fontWeight: 900, color: '#FFFFFF'}}>
                COMPRAR PRODUTO AGORA
              </span>
            </div>
          </div>
        </div>

        {/* Cursor de Mouse Animado Hesitando sobre o botão e saindo da página */}
        {cursorOpacity > 0.01 && (
          <div
            style={{
              position: 'absolute',
              left: cursorX + cursorHesitacao,
              top: cursorY,
              zIndex: 15,
              pointerEvents: 'none',
              filter: 'drop-shadow(0 6px 14px rgba(0, 0, 0, 0.85))',
              opacity: cursorOpacity,
            }}
          >
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
              <polygon
                points="3 3 10 21 14 14 21 10 3 3"
                fill="#FFFFFF"
                stroke="#0B0D14"
                strokeWidth="2"
              />
            </svg>
            {/* Alerta de hesitação quando em cima do botão */}
            {frame >= 32 && frame < 62 && (
              <div
                style={{
                  position: 'absolute',
                  top: -34,
                  left: 20,
                  padding: '4px 12px',
                  borderRadius: 8,
                  backgroundColor: '#EF4444',
                  color: '#FFFFFF',
                  fontFamily,
                  fontSize: 18,
                  fontWeight: 900,
                  whiteSpace: 'nowrap',
                  boxShadow: '0 4px 12px rgba(239, 68, 68, 0.5)',
                }}
              >
                Dúvida...
              </div>
            )}
          </div>
        )}

        {/* Glows ambientais rosa/roxo para riqueza visual */}
        <div
          style={{
            position: 'absolute',
            top: '20%',
            left: '10%',
            width: 480,
            height: 480,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(236, 72, 153, 0.24) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '22%',
            right: '8%',
            width: 440,
            height: 440,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(131, 24, 67, 0.28) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
      </AbsoluteFill>

      {/* Véu suave escurecendo o topo para destacar a tipografia de impacto */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 640,
          background:
            'linear-gradient(180deg, rgba(7, 8, 13, 0.95) 0%, rgba(7, 8, 13, 0.82) 75%, transparent 100%)',
          pointerEvents: 'none',
          zIndex: 5,
        }}
      />

      {/* ÁREA DE TEXTO CINÉTICO DO GANCHO (y=156 a 520) — COM PUSH-IN CONTÍNUO E SEM COLISÃO */}
      <div
        style={{
          position: 'absolute',
          top: 156,
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
          zIndex: 20,
          transform: `scale(${slowZoom})`,
          transformOrigin: 'top center',
        }}
      >
        {/* Badge Superior */}
        {badgeSpring > 0.01 && (
          <div
            style={{
              transform: `scale(${badgeSpring * pulseBadge})`,
              opacity: badgeSpring,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '6px 20px',
              borderRadius: 50,
              backgroundColor: '#0B0D13',
              border: `1.5px solid ${CORES.bordaDestaque}`,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.85)',
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 24,
                height: 24,
                borderRadius: '50%',
                backgroundColor: CORES.marca,
                color: '#FFFFFF',
                fontSize: 16,
                fontWeight: 900,
                fontFamily,
              }}
            >
              ?
            </span>
            <span
              style={{
                fontFamily,
                fontSize: 24,
                fontWeight: 800,
                color: CORES.textoClaro,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              Dúvida no Site
            </span>
          </div>
        )}

        {/* Bloco 1 — "VISITANTE CHEGA CHEIO DE DÚVIDA" */}
        {bloco1Spring > 0.01 && (
          <div
            style={{
              marginTop: 4,
              transform: `scale(${bloco1Spring}) translateY(${floatCard1}px)`,
              opacity: bloco1Spring,
              width: 840,
              maxWidth: 840,
              backgroundColor: '#0B0D13',
              borderRadius: 24,
              padding: '18px 26px',
              border: `2px solid ${CORES.bordaCard}`,
              boxShadow: '0 20px 45px rgba(0, 0, 0, 0.88)',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 42,
                fontWeight: 900,
                color: CORES.textoClaro,
                lineHeight: 1.15,
                letterSpacing: '-0.01em',
              }}
            >
              VISITANTE CHEGA
            </span>

            {/* Destaque tipo marca-texto para "CHEIO DE DÚVIDA" */}
            <div
              style={{
                position: 'relative',
                display: 'inline-block',
                padding: '4px 18px',
                borderRadius: 12,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: `${marcaTextoWidth}%`,
                  background: CORES.marcaGradiente,
                  borderRadius: 12,
                  zIndex: 1,
                  boxShadow: `0 0 18px ${CORES.marca}`,
                }}
              />
              <span
                style={{
                  position: 'relative',
                  zIndex: 2,
                  fontFamily,
                  fontSize: 44,
                  fontWeight: 900,
                  color: CORES.textoClaro,
                  lineHeight: 1.15,
                }}
              >
                CHEIO DE DÚVIDA
              </span>
            </div>
          </div>
        )}

        {/* Bloco 2 — "E SAI DA PÁGINA SEM COMPRAR?" (Entra aos ~1.20s sincronizado e dinâmico) */}
        {bloco2SpringRaw > 0.01 && (
          <div
            style={{
              position: 'relative',
              overflow: 'hidden',
              transform: `scale(${bloco2Scale}) translateY(${floatCard2}px)`,
              opacity: bloco2SpringRaw,
              width: 840,
              maxWidth: 840,
              backgroundColor: '#0B0D13',
              borderRadius: 24,
              padding: '18px 26px',
              border: `2px solid ${CORES.bordaDestaque}`,
              boxShadow: '0 20px 45px rgba(0, 0, 0, 0.88), 0 0 35px rgba(236, 72, 153, 0.28)',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            {/* Brilho dinâmico correndo pelo card */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: `${brilhoLoop}%`,
                width: 140,
                height: '100%',
                background:
                  'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.25), transparent)',
                transform: 'skewX(-25deg)',
                pointerEvents: 'none',
              }}
            />

            <span
              style={{
                fontFamily,
                fontSize: 40,
                fontWeight: 900,
                color: CORES.textoClaro,
                lineHeight: 1.15,
              }}
            >
              E SAI DA PÁGINA
            </span>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                padding: '8px 24px',
                borderRadius: 14,
                background: CORES.marcaGradiente,
                boxShadow: `0 0 24px ${CORES.marca}`,
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 44,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  letterSpacing: '0.02em',
                }}
              >
                SEM COMPRAR?
              </span>
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
