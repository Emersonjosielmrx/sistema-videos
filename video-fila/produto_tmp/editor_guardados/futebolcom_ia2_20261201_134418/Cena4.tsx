import React from 'react';
import {useCurrentFrame, useVideoConfig, interpolate, spring, staticFile, Img} from 'remotion';
import {BRIEFING, FONT} from './constants';

export const Cena4: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Movimento de câmera: push-in contínuo no background
  const scale = interpolate(frame, [0, 116], [1.02, 1.12], {
    extrapolateRight: 'clamp',
  });

  // Entrada imediata e sincronizada no frame 0 (sem atraso no @ da conta!)
  const cardSpring = spring({
    frame,
    fps,
    config: {damping: 12, mass: 0.75},
  });

  // Pulso contínuo no botão de CTA (scale 1.00 a 1.05) até o último frame
  const pulseBtn = 1.02 + Math.sin(frame * 0.2) * 0.03;

  // Varredura de brilho contínua (shimmer) atravessando toda a largura do botão em loop
  const shineX = interpolate((frame * 16) % 700, [0, 700], [-180, 780]);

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
      {/* Background com foto desfocada e véu escuro da marca */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${scale})`,
        }}
      >
        <Img
          src={staticFile('img_4.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'blur(16px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(20,3,7,0.95) 0%, rgba(49,6,15,0.90) 50%, rgba(15,2,6,0.96) 100%)',
          }}
        />
      </div>

      {/* Conteúdo Centralizado do Cartão Final dentro da Safe Zone (y: 200 a 1400) */}
      <div
        style={{
          position: 'absolute',
          top: 240,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 32,
          zIndex: 10,
          transform: `scale(${cardSpring}) translateY(${(1 - cardSpring) * 20}px)`,
          opacity: cardSpring,
        }}
      >
        {/* Marca / Logo em container protetor opaco */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: 28,
              background: `linear-gradient(135deg, ${BRIEFING.cores.marca}, ${BRIEFING.cores.apoio})`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 48,
              boxShadow: `0 12px 35px rgba(225, 29, 72, 0.55)`,
            }}
          >
            📋
          </div>
          <span
            style={{
              fontSize: 58,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: 2,
              textTransform: 'uppercase',
              textShadow: '0 4px 20px rgba(0,0,0,0.85)',
            }}
          >
            {BRIEFING.marca}
          </span>
        </div>

        {/* 1 frase clara do que o produto faz com box protetor opaco */}
        <div
          style={{
            background: 'rgba(15, 2, 6, 0.94)',
            border: '2px solid rgba(255, 255, 255, 0.15)',
            borderRadius: 24,
            padding: '24px 36px',
            textAlign: 'center',
            maxWidth: 880,
            boxShadow: '0 12px 32px rgba(0,0,0,0.7)',
          }}
        >
          <span
            style={{
              fontSize: 36,
              fontWeight: 700,
              color: '#F1F5F9',
              lineHeight: 1.35,
            }}
          >
            Cardápio com fotos no celular e pedidos direto no WhatsApp com atendimento inteligente da IA.
          </span>
        </div>

        {/* Botão de CTA: com pulso contínuo (scale 1.0 a 1.05) e shimmer em loop */}
        <div
          style={{
            position: 'relative',
            transform: `scale(${pulseBtn})`,
            marginTop: 6,
          }}
        >
          <div
            style={{
              background: `linear-gradient(135deg, ${BRIEFING.cores.marca} 0%, #BE123C 100%)`,
              borderRadius: 36,
              padding: '26px 64px',
              boxShadow: `0 16px 45px rgba(225, 29, 72, 0.8)`,
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              border: '2.5px solid #FFFFFF',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            {/* Feixe de brilho varrendo toda a extensão do botão em loop contínuo */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                width: 90,
                background:
                  'linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)',
                transform: `translateX(${shineX}px) skewX(-20deg)`,
              }}
            />
            <span
              style={{
                fontSize: 46,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: 1.5,
                textTransform: 'uppercase',
              }}
            >
              {BRIEFING.convite.toUpperCase()}
            </span>
            <span style={{fontSize: 42, color: BRIEFING.cores.apoio}}>➔</span>
          </div>
        </div>

        {/* @ Perfil Oficial (entra sincronizado no frame 0 junto com o cartão!) */}
        <div
          style={{
            background: 'rgba(15, 2, 6, 0.95)',
            border: `2px solid ${BRIEFING.cores.apoio}`,
            borderRadius: 24,
            padding: '14px 38px',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            boxShadow: '0 8px 25px rgba(0,0,0,0.6)',
          }}
        >
          <span style={{fontSize: 34}}>📸</span>
          <span
            style={{
              fontSize: 38,
              fontWeight: 900,
              color: BRIEFING.cores.apoio,
              letterSpacing: 1,
            }}
          >
            {BRIEFING.arroba}
          </span>
        </div>

        {/* Chamada auxiliar (piso >= 32px) */}
        <div
          style={{
            fontSize: 32,
            fontWeight: 600,
            color: '#CBD5E1',
            letterSpacing: 0.5,
          }}
        >
          Envie uma mensagem e conheça a ferramenta
        </div>
      </div>
    </div>
  );
};
