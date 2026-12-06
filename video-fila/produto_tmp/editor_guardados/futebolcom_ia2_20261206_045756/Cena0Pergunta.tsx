import React from 'react';
import {
  Img,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';

type Props = {
  fontFamily: string;
};

export const Cena0Pergunta: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Fundo em movimento contínuo (push-in suave 1.0 -> 1.08)
  const bgScale = interpolate(frame, [0, 157], [1.0, 1.08], {
    extrapolateRight: 'clamp',
  });

  // Badge Topo
  const badgeSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // 1. "SUA PIZZARIA" (frame 0)
  const sp1 = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 150},
  });

  // 2. "SE PERDE" (frame 18)
  const sp2 = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: {damping: 10, stiffness: 160},
  });
  const shake =
    frame >= 18 && frame <= 28
      ? Math.sin((frame - 18) * 1.5) * 6 * (1 - (frame - 18) / 10)
      : 0;

  // 3. "COM TANTOS PEDIDOS À NOITE" (frame 48)
  const sp3 = spring({
    frame: Math.max(0, frame - 48),
    fps,
    config: {damping: 12, stiffness: 140},
  });

  // 4. "NO WHATSAPP?" (frame 78)
  const sp4 = spring({
    frame: Math.max(0, frame - 78),
    fps,
    config: {damping: 11, stiffness: 150},
  });

  // Smartphone mockup pop-in no centro (frame 4)
  const spPhone = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: {damping: 14, stiffness: 130},
  });

  // Mensagens simuladas de pedidos entrando com pop-in e micro-vibração
  // Msg 1 (frame 8 - entra imediatamente para reter o espectador nos primeiros 2s)
  const notif1 = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: {damping: 12, stiffness: 160},
  });
  const vibra1 =
    frame >= 8 && frame <= 18
      ? Math.sin((frame - 8) * 2) * 4 * (1 - (frame - 8) / 10)
      : 0;

  // Msg 2 (frame 38)
  const notif2 = spring({
    frame: Math.max(0, frame - 38),
    fps,
    config: {damping: 12, stiffness: 160},
  });
  const vibra2 =
    frame >= 38 && frame <= 48
      ? Math.sin((frame - 38) * 2) * 4 * (1 - (frame - 38) / 10)
      : 0;

  // Msg 3 (frame 68)
  const notif3 = spring({
    frame: Math.max(0, frame - 68),
    fps,
    config: {damping: 12, stiffness: 160},
  });
  const vibra3 =
    frame >= 68 && frame <= 78
      ? Math.sin((frame - 68) * 2) * 4 * (1 - (frame - 68) / 10)
      : 0;

  // Alerta de sobrecarga acumulada (frame 92)
  const spOverload = spring({
    frame: Math.max(0, frame - 92),
    fps,
    config: {damping: 11, stiffness: 170},
  });

  // Transição dinâmica de saída (whip pan rápido + leve push zoom)
  const saidaPan = interpolate(frame, [145, 157], [0, -180], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const saidaScale = interpolate(frame, [145, 157], [1, 1.07], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacidadeSaida = interpolate(frame, [148, 157], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity: opacidadeSaida,
        transform: `translateX(${saidaPan}px) scale(${saidaScale})`,
        overflow: 'hidden',
        fontFamily,
      }}
    >
      {/* Fundo dinâmico com vídeo b-roll da pizzaria em baixa opacidade (forno e movimento) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${bgScale})`,
          transformOrigin: 'center center',
        }}
      >
        <OffthreadVideo
          src={staticFile('dono_1.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.3,
          }}
        />
        {/* Véu e gradiente escuro da marca para contraste absoluto */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at center, rgba(49, 6, 15, 0.72) 0%, rgba(20, 3, 7, 0.94) 100%)',
          }}
        />
      </div>

      {/* Orbs de luz em movimento de fundo */}
      <div
        style={{
          position: 'absolute',
          top: 250 + Math.sin(frame * 0.05) * 18,
          left: 100 + Math.cos(frame * 0.04) * 20,
          width: 180,
          height: 180,
          borderRadius: 90,
          background: 'rgba(225, 29, 72, 0.22)',
          filter: 'blur(40px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 720 + Math.cos(frame * 0.05) * 20,
          right: 90 + Math.sin(frame * 0.04) * 18,
          width: 200,
          height: 200,
          borderRadius: 100,
          background: 'rgba(250, 204, 21, 0.18)',
          filter: 'blur(50px)',
        }}
      />

      {/* Badge Topo (y=165) */}
      <div
        style={{
          position: 'absolute',
          top: 165,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${badgeSpring})`,
          opacity: badgeSpring,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '6px 22px',
            borderRadius: 24,
            background: 'rgba(15, 23, 42, 0.92)',
            border: '1.5px solid rgba(225, 29, 72, 0.7)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.65)',
          }}
        >
          <span style={{fontSize: 32}}>🍕</span>
          <span
            style={{
              fontSize: 32,
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: 1.5,
              textTransform: 'uppercase',
            }}
          >
            CARDÁPIO DIGITAL • PEDIDOS À NOITE
          </span>
        </div>
      </div>

      {/* Título Cinético Expressivo (y=218 a 460) */}
      <div
        style={{
          position: 'absolute',
          top: 218,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 8,
        }}
      >
        {/* Linha 1: SUA PIZZARIA */}
        <div
          style={{
            transform: `scale(${sp1})`,
            opacity: sp1,
            fontSize: 48,
            fontWeight: 900,
            color: '#FFFFFF',
            letterSpacing: 2,
            textShadow: '0 4px 16px rgba(0,0,0,0.85)',
            textTransform: 'uppercase',
          }}
        >
          SUA PIZZARIA
        </div>

        {/* Linha 2: SE PERDE */}
        {frame >= 18 && (
          <div
            style={{
              transform: `scale(${sp2}) translateX(${shake}px)`,
              opacity: sp2,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              background: '#E11D48',
              padding: '4px 24px',
              borderRadius: 18,
              boxShadow: '0 10px 30px rgba(225, 29, 72, 0.6)',
            }}
          >
            <span style={{fontSize: 38}}>⚠️</span>
            <span
              style={{
                fontSize: 56,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: 2.5,
                textTransform: 'uppercase',
              }}
            >
              SE PERDE
            </span>
          </div>
        )}

        {/* Linha 3: COM TANTOS PEDIDOS */}
        {frame >= 48 && (
          <div
            style={{
              transform: `scale(${sp3})`,
              opacity: sp3,
              fontSize: 40,
              fontWeight: 800,
              color: '#F1F5F9',
              letterSpacing: 1,
              textShadow: '0 4px 14px rgba(0,0,0,0.85)',
              textTransform: 'uppercase',
            }}
          >
            COM TANTOS PEDIDOS
          </div>
        )}

        {/* Linha 4: À NOITE NO WHATSAPP? (Com alto contraste: fundo verde-esmeralda escuro e texto branco nítido) */}
        {frame >= 78 && (
          <div
            style={{
              transform: `scale(${sp4})`,
              opacity: sp4,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              background: '#166534',
              border: '2px solid #22C55E',
              padding: '6px 24px',
              borderRadius: 18,
              boxShadow: '0 10px 30px rgba(22, 101, 52, 0.7)',
            }}
          >
            <span style={{fontSize: 36}}>💬</span>
            <span
              style={{
                fontSize: 44,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: 1.5,
                textTransform: 'uppercase',
                textShadow: '0 2px 8px rgba(0, 0, 0, 0.7)',
              }}
            >
              À NOITE NO WHATSAPP?
            </span>
          </div>
        )}
      </div>

      {/* Mockup de Smartphone no Centro em Perspectiva Dinâmica (y=505 a 1290) */}
      <div
        style={{
          position: 'absolute',
          top: 505,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${spPhone})`,
          opacity: spPhone,
        }}
      >
        <div
          style={{
            position: 'relative',
            width: 860,
            borderRadius: 40,
            background: 'rgba(15, 23, 42, 0.94)',
            border: '3px solid rgba(255, 255, 255, 0.22)',
            boxShadow:
              '0 25px 60px rgba(0, 0, 0, 0.85), 0 0 35px rgba(225, 29, 72, 0.25)',
            padding: '18px 24px 22px',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            overflow: 'hidden',
          }}
        >
          {/* Top Notch / Ilha Dinâmica */}
          <div
            style={{
              alignSelf: 'center',
              width: 130,
              height: 20,
              borderRadius: 10,
              background: '#090D16',
              marginBottom: 4,
            }}
          />

          {/* Cabeçalho da Simulação do WhatsApp */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px 20px',
              borderRadius: 18,
              background: 'rgba(30, 41, 59, 0.85)',
              border: '1.5px solid rgba(255, 255, 255, 0.12)',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <span style={{fontSize: 34}}>📱</span>
              <span style={{fontSize: 34, fontWeight: 800, color: '#FFFFFF'}}>
                WhatsApp da Pizzaria
              </span>
            </div>
            <span
              style={{
                fontSize: 34,
                fontWeight: 700,
                color: '#FACC15',
                letterSpacing: 0.5,
              }}
            >
              Simulação • Horário de Pico
            </span>
          </div>

          {/* Notificação 1 (frame 8) */}
          {frame >= 8 && (
            <div
              style={{
                transform: `translateX(${(1 - notif1) * -60 + vibra1}px) scale(${notif1})`,
                opacity: notif1,
                background: 'rgba(30, 41, 59, 0.95)',
                border: '1.5px solid rgba(255, 255, 255, 0.18)',
                borderLeft: '6px solid #22C55E',
                borderRadius: 18,
                padding: '14px 22px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                boxShadow: '0 8px 24px rgba(0,0,0,0.65)',
              }}
            >
              <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
                <span style={{fontSize: 35, fontWeight: 700, color: '#FFFFFF'}}>
                  🍕 "Boa noite! Tem pizza de calabresa?"
                </span>
                <span style={{fontSize: 34, fontWeight: 600, color: '#F1F5F9'}}>
                  Cliente 1 • Pedido no WhatsApp
                </span>
              </div>
              <span style={{fontSize: 34}}>🔔</span>
            </div>
          )}

          {/* Notificação 2 (frame 38) */}
          {frame >= 38 && (
            <div
              style={{
                transform: `translateX(${(1 - notif2) * 60 + vibra2}px) scale(${notif2})`,
                opacity: notif2,
                background: 'rgba(30, 41, 59, 0.95)',
                border: '1.5px solid rgba(255, 255, 255, 0.18)',
                borderLeft: '6px solid #FACC15',
                borderRadius: 18,
                padding: '14px 22px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                boxShadow: '0 8px 24px rgba(0,0,0,0.65)',
              }}
            >
              <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
                <span style={{fontSize: 35, fontWeight: 700, color: '#FFFFFF'}}>
                  ⏳ "Qual a previsão de entrega agora?"
                </span>
                <span style={{fontSize: 34, fontWeight: 600, color: '#F1F5F9'}}>
                  Cliente 2 • Pedido no WhatsApp
                </span>
              </div>
              <span style={{fontSize: 34}}>🔔</span>
            </div>
          )}

          {/* Notificação 3 (frame 68) */}
          {frame >= 68 && (
            <div
              style={{
                transform: `translateX(${(1 - notif3) * -60 + vibra3}px) scale(${notif3})`,
                opacity: notif3,
                background: 'rgba(30, 41, 59, 0.95)',
                border: '1.5px solid rgba(255, 255, 255, 0.18)',
                borderLeft: '6px solid #22C55E',
                borderRadius: 18,
                padding: '14px 22px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                boxShadow: '0 8px 24px rgba(0,0,0,0.65)',
              }}
            >
              <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
                <span style={{fontSize: 35, fontWeight: 700, color: '#FFFFFF'}}>
                  📋 "Tem o cardápio com todos os sabores?"
                </span>
                <span style={{fontSize: 34, fontWeight: 600, color: '#F1F5F9'}}>
                  Cliente 3 • Pedido no WhatsApp
                </span>
              </div>
              <span style={{fontSize: 34}}>🔔</span>
            </div>
          )}

          {/* Badge de Tensão / Sobrecarga (frame 92) */}
          {frame >= 92 && (
            <div
              style={{
                transform: `scale(${spOverload})`,
                opacity: spOverload,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
                padding: '12px 20px',
                borderRadius: 16,
                background: 'rgba(225, 29, 72, 0.95)',
                border: '2px solid rgba(255, 255, 255, 0.4)',
                boxShadow: '0 8px 25px rgba(225, 29, 72, 0.65)',
              }}
            >
              <span style={{fontSize: 34}}>⚠️</span>
              <span
                style={{
                  fontSize: 34,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  letterSpacing: 1,
                  textTransform: 'uppercase',
                }}
              >
                +18 MENSAGENS ACUMULADAS NO WHATSAPP
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
