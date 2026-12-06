import React from 'react';
import {useCurrentFrame, useVideoConfig, interpolate, spring, staticFile, Img} from 'remotion';
import {BRIEFING, FONT} from './constants';

export const Cena1: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Movimento de câmera dinâmico com Ken Burns push-in no balcão de operação
  const scale = interpolate(frame, [0, 190], [2.2, 2.4], {
    extrapolateRight: 'clamp',
  });
  const panX = interpolate(frame, [0, 190], [0, -25], {
    extrapolateRight: 'clamp',
  });
  const panY = interpolate(frame, [0, 190], [0, -15], {
    extrapolateRight: 'clamp',
  });

  // Entrada da comanda física
  const ticketSpring = spring({
    frame,
    fps,
    config: {damping: 12, mass: 0.85},
  });

  // Carimbo de erro na comanda aos ~7.8s (frame 115)
  const stampSpring = spring({
    frame: frame - 115,
    fps,
    config: {damping: 9, mass: 0.7},
  });

  const shake = frame >= 115 && frame < 145 ? Math.sin((frame - 115) * 1.4) * 4 : 0;

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        fontFamily: FONT,
      }}
    >
      {/* Background B-roll focado no balcão e operação física (sem rosto sorridente) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
        }}
      >
        <Img
          src={staticFile('img_1.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '20% 68%',
            transform: `scale(${scale}) translate(${panX}px, ${panY}px)`,
          }}
        />
        {/* Véu dramático contextualizado na tensão da anotação errada */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(20,3,7,0.92) 0%, rgba(35,5,12,0.85) 45%, rgba(15,2,6,0.95) 100%)',
          }}
        />
      </div>

      {/* Rótulo Topo: O PROBLEMA REAL (Safe zone: y = 175) */}
      <div
        style={{
          position: 'absolute',
          top: 175,
          left: 70,
          transform: `scale(${ticketSpring})`,
          zIndex: 10,
        }}
      >
        <div
          style={{
            background: 'rgba(20, 3, 7, 0.95)',
            border: `2px solid ${BRIEFING.cores.marca}`,
            borderRadius: 24,
            padding: '10px 26px',
            boxShadow: '0 8px 24px rgba(225, 29, 72, 0.4)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <span style={{fontSize: 32}}>⚠️</span>
          <span
            style={{
              fontSize: 34,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: 2,
              textTransform: 'uppercase',
            }}
          >
            O Problema Real
          </span>
        </div>
      </div>

      {/* Elemento Gráfico Único e Limpo: Comanda de Papel Manual (sem empilhamento de caixas!) */}
      <div
        style={{
          position: 'absolute',
          top: 310,
          left: 170,
          width: 740,
          transform: `scale(${ticketSpring}) translateY(${(1 - ticketSpring) * 25}px) rotate(-1deg)`,
          zIndex: 10,
        }}
      >
        <div
          style={{
            background: '#FDFBF7',
            borderRadius: 26,
            border: '3px solid #E2E8F0',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.9), 0 0 30px rgba(225, 29, 72, 0.25)',
            padding: '36px 40px',
            color: '#1E293B',
            display: 'flex',
            flexDirection: 'column',
            gap: 22,
            position: 'relative',
          }}
        >
          {/* Topo da prancheta/comanda */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '2.5px dashed #94A3B8',
              paddingBottom: 16,
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <span style={{fontSize: 36}}>📝</span>
              <span
                style={{
                  fontSize: 36,
                  fontWeight: 900,
                  color: '#0F172A',
                  letterSpacing: 1,
                  textTransform: 'uppercase',
                }}
              >
                Comanda Manual
              </span>
            </div>
            <span
              style={{
                fontSize: 32,
                fontWeight: 700,
                color: '#64748B',
                background: '#E2E8F0',
                padding: '4px 14px',
                borderRadius: 10,
              }}
            >
              Mesa 04
            </span>
          </div>

          {/* Anotação manual dos pedidos com rasura real */}
          <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
            <div
              style={{
                fontSize: 38,
                fontWeight: 800,
                color: '#1E293B',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <span style={{color: '#94A3B8'}}>1.</span>
              <span>Burger Artesanal</span>
            </div>

            {/* Rasura da anotação às pressas */}
            <div
              style={{
                background: 'rgba(239, 68, 68, 0.10)',
                borderLeft: '5px solid #EF4444',
                borderRadius: '0 12px 12px 0',
                padding: '12px 18px',
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
              }}
            >
              <div
                style={{
                  fontSize: 34,
                  fontWeight: 800,
                  color: '#DC2626',
                  textDecoration: 'line-through',
                }}
              >
                Sem cebola? (anotado às pressas)
              </div>
              <div
                style={{
                  fontSize: 32,
                  fontWeight: 600,
                  color: '#B91C1C',
                }}
              >
                ⚠️ Letra ilegível após distração
              </div>
            </div>

            <div
              style={{
                fontSize: 36,
                fontWeight: 800,
                color: '#475569',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <span style={{color: '#94A3B8'}}>2.</span>
              <span>Batata Rústica</span>
            </div>
          </div>

          {/* Carimbo de Consequência aplicado DIRETAMENTE na comanda aos ~7.8s */}
          {frame >= 115 && (
            <div
              style={{
                transform: `scale(${stampSpring}) translateX(${shake}px) rotate(-3deg)`,
                background: '#FEF2F2',
                border: '3.5px solid #DC2626',
                borderRadius: 18,
                padding: '16px 24px',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                boxShadow: '0 12px 30px rgba(220, 38, 38, 0.4)',
              }}
            >
              <span style={{fontSize: 40}}>❌</span>
              <div>
                <div
                  style={{
                    fontSize: 36,
                    fontWeight: 900,
                    color: '#DC2626',
                    letterSpacing: 1,
                    textTransform: 'uppercase',
                  }}
                >
                  Prato Errado na Mesa
                </div>
                <div style={{fontSize: 32, fontWeight: 700, color: '#991B1B'}}>
                  Confusão gerada pelo papel
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
