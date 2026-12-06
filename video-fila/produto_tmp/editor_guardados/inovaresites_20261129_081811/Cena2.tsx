import React from 'react';
import {
  interpolate,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

type Props = {
  fontFamily: string;
};

export const Cena2: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Duração: ~246 frames (8.19s)
  // Punch-in de zoom marcante (1.16 -> 1.23) para quebrar o plano médio da cena 1
  const videoScale = interpolate(frame, [0, 246], [1.16, 1.23], {
    extrapolateRight: 'clamp',
  });

  // Microinteração contínua suave
  const floatY = Math.sin(frame / 11) * 2.5;
  const pulseScale = 1 + Math.sin(frame / 7) * 0.02;

  // Entrada do Badge "A SOLUÇÃO PRÁTICA"
  const badgeSpring = spring({
    frame: frame - 2,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  // Entrada do Mockup compacto da Landing Page
  const mockupSpring = spring({
    frame: frame - 6,
    fps,
    config: {damping: 13, stiffness: 130},
  });

  // Estágios sincronizados estritamente com a narração:
  // 14.17s ("página estruturada") -> f64
  // 15.91s ("comunicação direta") -> f116
  // 17.79s ("vídeo demo") -> f172
  const stage = frame < 116 ? 1 : frame < 172 ? 2 : 3;

  // Scroll suave interno do mockup (1 item inteiro = 126px)
  const scrollTo2 = spring({
    frame: frame - 114,
    fps,
    config: {damping: 16, stiffness: 95},
  });
  const scrollTo3 = spring({
    frame: frame - 170,
    fps,
    config: {damping: 16, stiffness: 95},
  });
  const scrollOffset = -(scrollTo2 * 126 + scrollTo3 * 126);

  // Barra de reprodução do vídeo demo no estágio 3
  const demoProgress = interpolate(frame, [172, 242], [10, 95], {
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
      {/* 1. Vídeo do Dono com Punch-in de 1.16x e Reenquadramento para baixo (+155px) garantindo > 70px de Headroom livre em qualquer momento */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          transform: `translateY(155px) scale(${videoScale})`,
          transformOrigin: '50% 45%',
          filter: 'contrast(1.04) brightness(0.95) saturate(1.04)',
        }}
      >
        <OffthreadVideo
          src={staticFile('dono_2.mp4')}
          muted
          style={{width: '100%', height: '100%', objectFit: 'cover'}}
        />
      </div>

      {/* Gradiente escuro no topo para contraste seguro (y=0 a 460) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 460,
          background:
            'linear-gradient(180deg, rgba(15,15,20,0.92) 0%, rgba(15,15,20,0.6) 70%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* 2. Top Badge Compacto: "02 • A SOLUÇÃO PRÁTICA" (y=154) */}
      <div
        style={{
          position: 'absolute',
          top: 154,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          opacity: Math.min(1, Math.max(0, badgeSpring)),
          transform: `scale(${badgeSpring})`,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: 'rgba(15, 15, 20, 0.94)',
            border: '1.5px solid rgba(236, 72, 153, 0.7)',
            padding: '6px 22px',
            borderRadius: 20,
            boxShadow: '0 4px 20px rgba(236, 72, 153, 0.35)',
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              background: '#EC4899',
              boxShadow: '0 0 10px #EC4899',
              transform: `scale(${pulseScale})`,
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
            02 • A SOLUÇÃO PRÁTICA
          </span>
        </div>
      </div>

      {/* 3. Mockup Compacto da Solução (y=194 a 405) — Mantém respiro total de headroom acima da cabeça */}
      <div
        style={{
          position: 'absolute',
          top: 194,
          left: 64,
          right: 64,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          opacity: Math.min(1, Math.max(0, mockupSpring)),
          transform: `translateY(${floatY}px) scale(${mockupSpring})`,
        }}
      >
        {/* Janela de Navegador da Landing Page com Prova Real de Conversão */}
        <div
          style={{
            width: '100%',
            maxWidth: 952,
            background: 'rgba(15, 15, 20, 0.96)',
            border: '2px solid rgba(236, 72, 153, 0.65)',
            borderRadius: 22,
            overflow: 'hidden',
            boxShadow: '0 16px 45px rgba(0, 0, 0, 0.85)',
          }}
        >
          {/* Barra do Navegador */}
          <div
            style={{
              background: 'rgba(24, 24, 27, 0.98)',
              padding: '8px 18px',
              borderBottom: '1px solid rgba(255,255,255,0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{display: 'flex', gap: 8}}>
              <div style={{width: 12, height: 12, borderRadius: '50%', background: '#EF4444'}} />
              <div style={{width: 12, height: 12, borderRadius: '50%', background: '#F59E0B'}} />
              <div style={{width: 12, height: 12, borderRadius: '50%', background: '#10B981'}} />
            </div>
            <span style={{fontSize: 32, fontWeight: 700, color: '#F4F4F5'}}>
              🔒 inovaresites.com.br
            </span>
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                background: '#10B981',
                boxShadow: '0 0 8px #10B981',
              }}
            />
          </div>

          {/* Viewport com Scroll Suave entre as 3 Seções da Página (altura = 126px) */}
          <div style={{height: 126, overflow: 'hidden', position: 'relative'}}>
            <div style={{transform: `translateY(${scrollOffset}px)`}}>
              {/* Seção 1: Página Estruturada */}
              <div
                style={{
                  height: 126,
                  padding: '14px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 16,
                  boxSizing: 'border-box',
                }}
              >
                <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
                  <span style={{fontSize: 36, fontWeight: 900, color: '#FFFFFF'}}>
                    PÁGINA ESTRUTURADA
                  </span>
                  <span style={{fontSize: 32, fontWeight: 600, color: '#F472B6'}}>
                    Landing page pronta que vende
                  </span>
                </div>
                <div
                  style={{
                    background: 'linear-gradient(135deg, #EC4899 0%, #BE185D 100%)',
                    padding: '10px 20px',
                    borderRadius: 14,
                    fontSize: 32,
                    fontWeight: 900,
                    color: '#FFFFFF',
                    whiteSpace: 'nowrap',
                    boxShadow: '0 4px 15px rgba(236, 72, 153, 0.4)',
                  }}
                >
                  QUERO AGORA
                </div>
              </div>

              {/* Seção 2: Comunicação Direta */}
              <div
                style={{
                  height: 126,
                  padding: '14px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 16,
                  boxSizing: 'border-box',
                }}
              >
                <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
                  <span style={{fontSize: 36, fontWeight: 900, color: '#FFFFFF'}}>
                    COMUNICAÇÃO DIRETA
                  </span>
                  <span style={{fontSize: 32, fontWeight: 600, color: '#6EE7B7'}}>
                    Comunicação direta com o cliente
                  </span>
                </div>
                <div
                  style={{
                    background: 'rgba(16, 185, 129, 0.2)',
                    border: '1.5px solid #10B981',
                    padding: '8px 18px',
                    borderRadius: 14,
                    fontSize: 32,
                    fontWeight: 800,
                    color: '#FFFFFF',
                    whiteSpace: 'nowrap',
                  }}
                >
                  ✓ CONVERSÃO
                </div>
              </div>

              {/* Seção 3: Vídeo Demo com Scrubber ao Vivo */}
              <div
                style={{
                  height: 126,
                  padding: '12px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                  boxSizing: 'border-box',
                }}
              >
                <div
                  style={{
                    width: 78,
                    height: 78,
                    borderRadius: 16,
                    background: 'linear-gradient(135deg, #EC4899 0%, #BE185D 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 20px rgba(236, 72, 153, 0.7)',
                    transform: `scale(${pulseScale})`,
                    flexShrink: 0,
                  }}
                >
                  <span style={{color: '#FFFFFF', fontSize: 36, marginLeft: 4}}>▶</span>
                </div>
                <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 8}}>
                  <span style={{fontSize: 36, fontWeight: 900, color: '#FFFFFF'}}>
                    VÍDEO DEMO DO PRODUTO
                  </span>
                  {/* Barra do player em ação */}
                  <div
                    style={{
                      width: '100%',
                      height: 12,
                      borderRadius: 6,
                      background: 'rgba(255,255,255,0.16)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${demoProgress}%`,
                        height: '100%',
                        background: 'linear-gradient(90deg, #EC4899, #F472B6)',
                        borderRadius: 6,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pílulas Compactas em Linha Única (preservadas e sincronizadas) */}
        <div
          style={{
            display: 'flex',
            gap: 10,
            justifyContent: 'center',
            width: '100%',
          }}
        >
          {[
            {n: 1, label: 'Página', icon: '✓'},
            {n: 2, label: 'Comunicação', icon: '✓'},
            {n: 3, label: 'Vídeo Demo', icon: '▶'},
          ].map((item) => {
            const active = stage >= item.n;
            return (
              <div
                key={item.n}
                style={{
                  padding: '6px 16px',
                  borderRadius: 14,
                  background: active
                    ? 'rgba(236, 72, 153, 0.38)'
                    : 'rgba(15, 15, 20, 0.88)',
                  border: active
                    ? '2px solid #EC4899'
                    : '1.5px solid rgba(255, 255, 255, 0.22)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  boxShadow: active ? '0 0 15px rgba(236, 72, 153, 0.35)' : 'none',
                }}
              >
                <span
                  style={{
                    fontSize: 32,
                    fontWeight: 900,
                    color: active ? '#F472B6' : '#A1A1AA',
                  }}
                >
                  {active ? item.icon : '○'}
                </span>
                <span
                  style={{
                    fontSize: 32,
                    fontWeight: 800,
                    color: '#FFFFFF',
                  }}
                >
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
