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

export const Cena0: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Duração da cena: 146 frames (~4.88s)
  // Push-in contínuo no fundo
  const bgScale = interpolate(frame, [0, 146], [1.04, 1.22], {
    extrapolateRight: 'clamp',
  });
  const bgRotate = interpolate(frame, [0, 146], [-0.5, 0.5], {
    extrapolateRight: 'clamp',
  });

  // Microinterações contínuas
  const pulse = Math.sin(frame / 8) * 0.03 + 1;
  const floatY = Math.sin(frame / 9) * 4;

  // Entrada rápida dos componentes superiores (antes de 1.2s / 36 frames)
  const badgeSpring = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 160},
  });

  const cardSpring = spring({
    frame: frame - 2,
    fps,
    config: {damping: 13, stiffness: 150},
  });

  // Janela comparativa entra cedo (f6)
  const mockupSpring = spring({
    frame: frame - 6,
    fps,
    config: {damping: 13, stiffness: 140},
  });

  // Ambos os lados ('Site Comum' e 'Página Pronta') visíveis antes de 1.2s (f36)
  const leftCardSpring = spring({
    frame: frame - 10,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  const rightCardSpring = spring({
    frame: frame - 18,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  // Phone Mockup na metade inferior entra em f14 para preencher a área morta
  const phoneSpring = spring({
    frame: frame - 14,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  // Sincronização estrita com o áudio:
  // "Ter um site realmente" (0.3s a 1.48s | f9 a f44)
  // "ajuda a vender" (1.48s a 2.32s | f44 a f69)
  // "ou é só despesa?" (2.32s a 3.41s | f70 a f105)
  const isVenderActive = frame >= 44 && frame < 70;
  const isDespesaActive = frame >= 70;

  // Barra de progresso animada do 'Site Comum' (enche e trava em vermelho)
  const redBarWidth = interpolate(frame, [12, 42], [15, 80], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Barra de progresso da 'Página Pronta' (cresce acelerada na fala 'ajuda a vender')
  const greenBarWidth = interpolate(frame, [44, 85], [25, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Foguete subindo
  const rocketLift = interpolate(frame, [44, 140], [6, -10], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Scroll suave na tela do smartphone da metade inferior
  const phoneScroll = interpolate(frame, [25, 146], [0, -50], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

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
      {/* 1. Fundo com push-in contínuo */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          transform: `scale(${bgScale}) rotate(${bgRotate}deg)`,
          transformOrigin: 'center center',
        }}
      >
        <Img
          src={staticFile('img_0.jpg')}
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
            'radial-gradient(circle at 50% 35%, rgba(236,72,153,0.22) 0%, rgba(24,24,27,0.88) 55%, rgba(24,24,27,0.98) 100%)',
        }}
      />

      {/* Grid tecnológico dinâmico */}
      <div
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          opacity: 0.16,
          backgroundImage:
            'linear-gradient(rgba(236,72,153,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(236,72,153,0.3) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          transform: `translateY(${(frame * 1.2) % 80}px)`,
        }}
      />

      {/* 2. Top Badge: "INOVARE SITES • DÚVIDA REAL" (y=165 a 211) */}
      <div
        style={{
          position: 'absolute',
          top: 165,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          opacity: Math.min(1, Math.max(0, badgeSpring)),
          transform: `scale(${badgeSpring * pulse})`,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            background: 'rgba(15, 15, 20, 0.94)',
            border: '1.5px solid rgba(236, 72, 153, 0.65)',
            padding: '8px 24px',
            borderRadius: 30,
            boxShadow: '0 6px 25px rgba(236, 72, 153, 0.35)',
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              background: '#EC4899',
              boxShadow: '0 0 10px #EC4899',
            }}
          />
          <span
            style={{
              fontSize: 32,
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: 2,
              textTransform: 'uppercase',
            }}
          >
            INOVARE SITES • DÚVIDA REAL
          </span>
        </div>
      </div>

      {/* 3. Bloco Unificado da Pergunta (y=230 a 415) com Karaokê perfeitamente sincronizado */}
      <div
        style={{
          position: 'absolute',
          top: 230,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          opacity: Math.min(1, Math.max(0, cardSpring)),
          transform: `scale(${cardSpring})`,
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 960,
            background: 'rgba(15, 15, 20, 0.95)',
            border: '2px solid rgba(236, 72, 153, 0.55)',
            borderRadius: 24,
            padding: '18px 24px',
            boxShadow: '0 16px 45px rgba(0, 0, 0, 0.85)',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontSize: 46,
              fontWeight: 900,
              color: '#FFFFFF',
              lineHeight: 1.22,
              textTransform: 'uppercase',
              letterSpacing: '-0.5px',
            }}
          >
            <div>TER UM SITE REALMENTE</div>
            <div
              style={{
                display: 'flex',
                gap: 12,
                justifyContent: 'center',
                alignItems: 'center',
                flexWrap: 'wrap',
                marginTop: 8,
              }}
            >
              {/* "AJUDA A VENDER" — preenchimento rosa sólido durante a fala */}
              <span
                style={{
                  display: 'inline-block',
                  padding: '4px 18px',
                  borderRadius: 14,
                  background: isVenderActive
                    ? '#EC4899'
                    : 'rgba(255, 255, 255, 0.08)',
                  color: isVenderActive ? '#FFFFFF' : '#D4D4D8',
                  boxShadow: isVenderActive
                    ? '0 0 25px rgba(236, 72, 153, 0.85)'
                    : 'none',
                  transform: `scale(${isVenderActive ? 1.05 : 1})`,
                  border: isVenderActive
                    ? '2px solid #FFFFFF'
                    : '1.5px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                AJUDA A VENDER
              </span>

              {/* "OU É SÓ DESPESA?" — preenchimento sólido rosa durante a locução */}
              <span
                style={{
                  display: 'inline-block',
                  padding: '4px 18px',
                  borderRadius: 14,
                  background: isDespesaActive
                    ? '#EC4899'
                    : 'rgba(255, 255, 255, 0.08)',
                  color: isDespesaActive ? '#FFFFFF' : '#D4D4D8',
                  boxShadow: isDespesaActive
                    ? '0 0 25px rgba(236, 72, 153, 0.85)'
                    : 'none',
                  transform: `scale(${isDespesaActive ? 1.05 : 1})`,
                  border: isDespesaActive
                    ? '2px solid #FFFFFF'
                    : '1.5px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                OU É SÓ DESPESA?
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Janela Comparativa Completa (y=505 a 785) — Ambas as colunas visíveis antes de 1.2s */}
      <div
        style={{
          position: 'absolute',
          top: 505,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          opacity: Math.min(1, Math.max(0, mockupSpring)),
          transform: `translateY(${floatY}px) scale(${mockupSpring})`,
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 960,
            background: 'rgba(15, 15, 20, 0.96)',
            border: '2px solid rgba(236, 72, 153, 0.5)',
            borderRadius: 24,
            overflow: 'hidden',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.9)',
          }}
        >
          {/* Header do Navegador */}
          <div
            style={{
              background: 'rgba(24, 24, 27, 0.98)',
              padding: '10px 20px',
              borderBottom: '1.5px solid rgba(255, 255, 255, 0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{display: 'flex', gap: 8}}>
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  background: '#EF4444',
                }}
              />
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  background: '#F59E0B',
                }}
              />
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  background: '#10B981',
                }}
              />
            </div>

            <div
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                padding: '4px 20px',
                borderRadius: 12,
                border: '1px solid rgba(255, 255, 255, 0.14)',
              }}
            >
              <span
                style={{
                  fontSize: 32,
                  color: '#FFFFFF',
                  fontWeight: 700,
                }}
              >
                🔒 Comparativo de Conversão
              </span>
            </div>

            <div style={{width: 36}} />
          </div>

          {/* Comparativo sem tela vazia — ambos os cards presentes e dinâmicos */}
          <div
            style={{
              padding: '18px 20px',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 16,
            }}
          >
            {/* Lado 1: Site Comum (visível em f10) */}
            <div
              style={{
                opacity: Math.min(1, Math.max(0, leftCardSpring)),
                transform: `scale(${leftCardSpring})`,
                background: isDespesaActive
                  ? 'rgba(239, 68, 68, 0.22)'
                  : 'rgba(239, 68, 68, 0.12)',
                border: isDespesaActive
                  ? '2px solid #EF4444'
                  : '1.5px solid rgba(239, 68, 68, 0.45)',
                borderRadius: 18,
                padding: '16px 14px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: 8,
                boxShadow: isDespesaActive
                  ? '0 0 25px rgba(239, 68, 68, 0.4)'
                  : 'none',
              }}
            >
              <span style={{fontSize: 38}}>❌</span>
              <span
                style={{
                  fontSize: 36,
                  fontWeight: 900,
                  color: '#FFFFFF',
                }}
              >
                Site Comum
              </span>
              <span
                style={{
                  fontSize: 32,
                  color: '#FCA5A5',
                  fontWeight: 700,
                }}
              >
                Só despesa
              </span>
              {/* Barra com enchimento progressivo */}
              <div
                style={{
                  width: '90%',
                  height: 10,
                  borderRadius: 6,
                  background: 'rgba(255,255,255,0.1)',
                  overflow: 'hidden',
                  marginTop: 2,
                }}
              >
                <div
                  style={{
                    width: `${redBarWidth}%`,
                    height: '100%',
                    background: '#EF4444',
                    borderRadius: 6,
                  }}
                />
              </div>
            </div>

            {/* Lado 2: Página Pronta (visível em f18, bem antes de 1.2s) */}
            <div
              style={{
                opacity: Math.min(1, Math.max(0, rightCardSpring)),
                transform: `scale(${rightCardSpring})`,
                background: isVenderActive
                  ? 'rgba(16, 185, 129, 0.26)'
                  : 'rgba(16, 185, 129, 0.14)',
                border: isVenderActive
                  ? '2.5px solid #10B981'
                  : '1.5px solid rgba(16, 185, 129, 0.5)',
                borderRadius: 18,
                padding: '16px 14px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: 8,
                boxShadow: isVenderActive
                  ? '0 0 30px rgba(16, 185, 129, 0.45)'
                  : 'none',
              }}
            >
              <span
                style={{
                  fontSize: 38,
                  display: 'inline-block',
                  transform: `translateY(${rocketLift}px)`,
                }}
              >
                🚀
              </span>
              <span
                style={{
                  fontSize: 36,
                  fontWeight: 900,
                  color: '#FFFFFF',
                }}
              >
                Página Pronta
              </span>
              <span
                style={{
                  fontSize: 32,
                  color: '#6EE7B7',
                  fontWeight: 700,
                }}
              >
                Gera clientes
              </span>
              {/* Barra em verde enchendo */}
              <div
                style={{
                  width: '90%',
                  height: 10,
                  borderRadius: 6,
                  background: 'rgba(255,255,255,0.12)',
                  overflow: 'hidden',
                  marginTop: 2,
                }}
              >
                <div
                  style={{
                    width: `${greenBarWidth}%`,
                    height: '100%',
                    background: 'linear-gradient(90deg, #10B981, #34D399)',
                    borderRadius: 6,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. Mockup Dinâmico de Smartphone na Metade Inferior (y=920 a 1480) — Elimina área morta sem sobreposição */}
      <div
        style={{
          position: 'absolute',
          top: 920,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          opacity: Math.min(1, Math.max(0, phoneSpring)),
          transform: `translateY(${floatY * 0.8}px) scale(${phoneSpring})`,
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 820,
            background: 'rgba(15, 15, 20, 0.96)',
            border: '2.5px solid rgba(236, 72, 153, 0.65)',
            borderRadius: 34,
            padding: '16px 20px',
            boxShadow:
              '0 25px 60px rgba(0, 0, 0, 0.95), 0 0 35px rgba(236, 72, 153, 0.25)',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            overflow: 'hidden',
          }}
        >
          {/* Barra de Status do Smartphone */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 8px',
            }}
          >
            <span style={{fontSize: 32, fontWeight: 700, color: '#A1A1AA'}}>
              inovaresites.com.br
            </span>
            <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  background: '#10B981',
                  boxShadow: '0 0 8px #10B981',
                }}
              />
              <span style={{fontSize: 32, fontWeight: 800, color: '#10B981'}}>
                ONLINE
              </span>
            </div>
          </div>

          {/* Conteúdo da Landing Page com leve scroll animado */}
          <div
            style={{
              background: 'rgba(24, 24, 27, 0.92)',
              border: '1.5px solid rgba(255, 255, 255, 0.14)',
              borderRadius: 22,
              padding: '22px 24px',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              transform: `translateY(${phoneScroll}px)`,
            }}
          >
            {/* Header com Logo */}
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: 'linear-gradient(135deg, #EC4899, #BE185D)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span style={{fontSize: 20, color: '#FFFFFF', fontWeight: 900}}>
                  ⚡
                </span>
              </div>
              <span
                style={{
                  fontSize: 34,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  letterSpacing: 1,
                  textTransform: 'uppercase',
                }}
              >
                INOVARE SITES
              </span>
            </div>

            {/* Headline de Conversão Autorizada */}
            <div
              style={{
                fontSize: 40,
                fontWeight: 900,
                color: '#FFFFFF',
                lineHeight: 1.22,
                letterSpacing: '-0.5px',
              }}
            >
              Landing page pronta que vende
            </div>

            {/* Subtítulo autorizado */}
            <div
              style={{
                fontSize: 32,
                fontWeight: 600,
                color: '#E4E4E7',
                lineHeight: 1.25,
              }}
            >
              Vídeo de demonstração para apresentar seu produto e transformar visita em cliente.
            </div>

            {/* Botão de Conversão do Mockup */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: 'linear-gradient(135deg, #EC4899 0%, #BE185D 100%)',
                padding: '12px 24px',
                borderRadius: 16,
                boxShadow: '0 6px 20px rgba(236, 72, 153, 0.45)',
                marginTop: 2,
              }}
            >
              <span style={{fontSize: 34, fontWeight: 900, color: '#FFFFFF'}}>
                QUERO UMA PÁGINA
              </span>
              <span style={{fontSize: 34}}>➔</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
