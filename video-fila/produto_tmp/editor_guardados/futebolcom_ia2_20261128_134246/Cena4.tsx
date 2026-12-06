import React from 'react';
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {BRIEFING, CORES, fontFamily} from './shared';

export const Cena4: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Movimento de câmera contínuo de push-in
  const bgScale = interpolate(frame, [0, 116], [1.04, 1.24], {
    extrapolateRight: 'clamp',
  });
  const bgTranslateY = interpolate(frame, [0, 116], [0, -35], {
    extrapolateRight: 'clamp',
  });

  // Luz ambiente em movimento contínuo
  const lightX = 50 + Math.sin(frame * 0.08) * 18;
  const lightY = 45 + Math.cos(frame * 0.08) * 12;

  // Entrada em transição rápida (fade-in em 4 frames)
  const enterOpacity = interpolate(frame, [0, 4], [0.2, 1], {
    extrapolateRight: 'clamp',
  });

  // Animação escalonada (stagger) para transição fluida e dinâmica dos elementos:
  // 1. Logo / Emblema entra no frame 0
  const logoSpring = spring({
    frame,
    fps,
    config: {damping: 13, stiffness: 140},
  });

  // 2. Texto explicativo entra no frame 8
  const textoSpring = spring({
    frame: frame - 8,
    fps,
    config: {damping: 13, stiffness: 140},
  });

  // 3. Pílulas de recursos entram em cascata sequencial (frames 15, 20, 25)
  const pill1Spring = spring({
    frame: frame - 15,
    fps,
    config: {damping: 14, stiffness: 150},
  });
  const pill2Spring = spring({
    frame: frame - 20,
    fps,
    config: {damping: 14, stiffness: 150},
  });
  const pill3Spring = spring({
    frame: frame - 25,
    fps,
    config: {damping: 14, stiffness: 150},
  });

  // 4. Botão de CTA entra com spring destacado no frame 30 chamando a atenção para o direct
  const ctaSpring = spring({
    frame: frame - 30,
    fps,
    config: {damping: 11, stiffness: 150},
  });

  // 5. Handle oficial (@futebolcom.ia2) entra no frame 38
  const handleSpring = spring({
    frame: frame - 38,
    fps,
    config: {damping: 13, stiffness: 140},
  });

  // Micro-movimentos contínuos para manter a cena final viva
  const buttonPulse = 1.02 + Math.sin(frame * 0.16) * 0.035;
  const shimmerPos = ((frame * 24) % 1300) - 250;
  const handlePulse = 1.01 + Math.cos(frame * 0.16) * 0.02;

  // Radar pulse no emblema
  const radarScale = 1 + ((frame % 40) / 40) * 0.5;
  const radarOpacity = 1 - (frame % 40) / 40;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        fontFamily,
        opacity: enterOpacity,
      }}
    >
      {/* Fundo com desfoque e push-in */}
      <div
        style={{
          position: 'absolute',
          inset: -60,
          transform: `scale(${bgScale}) translateY(${bgTranslateY}px)`,
          filter: 'blur(22px)',
        }}
      >
        <Img
          src={staticFile('img_4.jpg')}
          style={{width: '100%', height: '100%', objectFit: 'cover'}}
        />
      </div>

      {/* Véu escuro de marca com gradiente e luz dinâmica */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at ${lightX}% ${lightY}%, rgba(225, 29, 72, 0.48) 0%, rgba(49, 6, 15, 0.94) 65%, rgba(15, 2, 5, 0.98) 100%)`,
        }}
      />

      {/* Grid dinâmico */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.16,
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.15) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          transform: `translateY(${(frame * 2.5) % 80}px)`,
        }}
      />

      {/* Conteúdo Centralizado na Safe Zone (y = 260 a 1150), liberando o rodapé para o Karaokê */}
      <div
        style={{
          position: 'absolute',
          top: 260,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 26,
          zIndex: 10,
        }}
      >
        {/* Bloco 1: Emblema & Marca Oficial (entra no frame 0) */}
        <div
          style={{
            transform: `scale(${Math.min(logoSpring, 1)})`,
            opacity: logoSpring,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
          }}
        >
          {/* Emblema com Radar Pulse */}
          <div style={{position: 'relative', width: 96, height: 96}}>
            <div
              style={{
                position: 'absolute',
                inset: -6,
                borderRadius: 999,
                border: `2px solid ${CORES.marca}`,
                transform: `scale(${radarScale})`,
                opacity: radarOpacity,
              }}
            />
            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: 999,
                background: `linear-gradient(135deg, ${CORES.marca} 0%, #9F1239 100%)`,
                border: `3px solid ${CORES.apoio}`,
                boxShadow: `0 12px 35px ${CORES.marca}88`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 46,
              }}
            >
              📋
            </div>
          </div>

          <div
            style={{
              fontSize: 56,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: 1.5,
              textTransform: 'uppercase',
              textAlign: 'center',
              textShadow: '0 8px 30px rgba(0,0,0,0.9)',
            }}
          >
            {BRIEFING.marca}
          </div>
        </div>

        {/* Bloco 2: O que o produto faz (entra no frame 8, com concordância corrigida 'pedido direto') */}
        <div
          style={{
            transform: `scale(${Math.min(textoSpring, 1)})`,
            opacity: textoSpring,
            maxWidth: 920,
            background: CORES.cardBg,
            border: `1.5px solid ${CORES.cardBorder}`,
            borderRadius: 22,
            padding: '18px 30px',
            boxShadow: '0 16px 40px rgba(0,0,0,0.7)',
          }}
        >
          <div
            style={{
              fontSize: 34,
              fontWeight: 700,
              color: '#FFFFFF',
              textAlign: 'center',
              lineHeight: 1.35,
              textWrap: 'balance',
            }}
          >
            Cardápio com fotos no celular e pedido direto pelo WhatsApp com atendimento por IA.
          </div>
        </div>

        {/* Bloco 3: Pílulas de Recursos Chave (revelação em sequência / stagger) */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 12,
            maxWidth: 920,
          }}
        >
          {/* Tag 1: frame 15 */}
          <div
            style={{
              transform: `scale(${Math.min(pill1Spring, 1)})`,
              opacity: pill1Spring,
              padding: '10px 20px',
              borderRadius: 999,
              background: 'rgba(255, 255, 255, 0.08)',
              border: `1.5px solid ${CORES.cardBorder}`,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <span style={{fontSize: 22}}>📱</span>
            <span style={{fontSize: 32, fontWeight: 800, color: '#FFFFFF'}}>
              Fotos no Celular
            </span>
          </div>

          {/* Tag 2: frame 20 */}
          <div
            style={{
              transform: `scale(${Math.min(pill2Spring, 1)})`,
              opacity: pill2Spring,
              padding: '10px 20px',
              borderRadius: 999,
              background: 'rgba(34, 197, 94, 0.15)',
              border: `1.5px solid ${CORES.whatsapp}`,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <span style={{fontSize: 22}}>💬</span>
            <span style={{fontSize: 32, fontWeight: 800, color: '#FFFFFF'}}>
              Pedido no WhatsApp
            </span>
          </div>

          {/* Tag 3: frame 25 */}
          <div
            style={{
              transform: `scale(${Math.min(pill3Spring, 1)})`,
              opacity: pill3Spring,
              padding: '10px 20px',
              borderRadius: 999,
              background: 'rgba(250, 204, 21, 0.15)',
              border: `1.5px solid ${CORES.apoio}`,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <span style={{fontSize: 22}}>⚡</span>
            <span style={{fontSize: 32, fontWeight: 800, color: CORES.apoio}}>
              Atendimento com IA
            </span>
          </div>
        </div>

        {/* Bloco 4: Botão CTA Principal Animado — Entra no frame 30 com pulso contínuo */}
        <div
          style={{
            transform: `scale(${Math.min(ctaSpring, 1) * buttonPulse})`,
            opacity: ctaSpring,
            width: '100%',
            maxWidth: 860,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              padding: '24px 38px',
              borderRadius: 28,
              background: `linear-gradient(135deg, ${CORES.marca} 0%, #BE123C 100%)`,
              border: `3px solid ${CORES.apoio}`,
              boxShadow: `0 16px 45px ${CORES.marca}99`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
              overflow: 'hidden',
            }}
          >
            {/* Shimmer de brilho contínuo cruzando o botão */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                width: 160,
                left: shimmerPos,
                background:
                  'linear-gradient(to right, transparent, rgba(255,255,255,0.5), transparent)',
                transform: 'skewX(-25deg)',
                pointerEvents: 'none',
              }}
            />

            <span style={{fontSize: 36}}>👉</span>
            <span
              style={{
                fontSize: 44,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: 1.5,
                textTransform: 'uppercase',
                textShadow: '0 4px 14px rgba(0,0,0,0.6)',
              }}
            >
              {BRIEFING.convite}
            </span>
          </div>
        </div>

        {/* Bloco 5: Handle Oficial (@futebolcom.ia2) — Entra no frame 38 */}
        <div
          style={{
            transform: `scale(${Math.min(handleSpring, 1) * handlePulse})`,
            opacity: handleSpring,
            padding: '12px 32px',
            borderRadius: 999,
            background: CORES.cardBg,
            border: `2px solid ${CORES.apoio}`,
            boxShadow: '0 8px 25px rgba(250, 204, 21, 0.35)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <span
            style={{
              fontSize: 36,
              fontWeight: 800,
              color: CORES.apoio,
              letterSpacing: 1,
            }}
          >
            {BRIEFING.arroba}
          </span>
        </div>
      </div>
    </div>
  );
};
