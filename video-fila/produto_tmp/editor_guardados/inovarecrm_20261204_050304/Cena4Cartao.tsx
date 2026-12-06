import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

// Cena 4: Cartão Final
// Fala: "Chame a gente no direct." (26.37s a 30.31s)
// Fundo: img_4.jpg desfocado + véu escuro
// Marca: Inovare CRM
// Frase: CRM Chatwoot com IA • Histórico, tickets e atendimento unificados
// Botão acão = convite_voz -> "CHAME NO DIRECT" / "CHAME A GENTE NO DIRECT"
// @inovarecrm
// Elementos animados (botão pulsando, brilho passando, logo flutuando).

export const Cena4Cartao: React.FC<{
  foto: string;
  marca: string;
  produto: string;
  convite: string;
  arroba: string;
  corMarca: string;
  corDestaque: string;
}> = ({foto, marca, produto, convite, arroba, corMarca, corDestaque}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Zoom no fundo desfocado
  const bgScale = interpolate(frame, [0, 120], [1.05, 1.15], {
    extrapolateRight: 'clamp',
  });

  // Spring dos elementos do cartão
  const logoSpring = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 100},
  });

  const textSpring = spring({
    frame: frame - 10,
    fps,
    config: {damping: 12, stiffness: 100},
  });

  const buttonSpring = spring({
    frame: frame - 20,
    fps,
    config: {damping: 10, stiffness: 120},
  });

  const handleSpring = spring({
    frame: frame - 30,
    fps,
    config: {damping: 12, stiffness: 100},
  });

  // Flutuação leve da marca
  const floatY = Math.sin(frame * 0.08) * 6;

  // Pulso continuo do botão CTA
  const buttonPulse = Math.sin(frame * 0.12) * 0.04 + 1;

  // Brilho/sweep passando pelo botão
  const sweepProgress = interpolate(frame % 75, [0, 45], [-120, 120], {
    extrapolateRight: 'clamp',
    extrapolateLeft: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#0F172A'}}>
      {/* Imagem de fundo desfocada */}
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `scale(${bgScale})`,
          filter: 'blur(16px)',
        }}
      >
        <Img
          src={staticFile(foto)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      {/* Véu escuro da marca sobre a imagem */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at center, rgba(15, 23, 42, 0.82) 0%, rgba(15, 23, 42, 0.96) 100%)',
        }}
      />

      {/* Grafismos de fundo (círculos luminosos) */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 600,
          height: 600,
          borderRadius: 300,
          background: `radial-gradient(circle, ${corMarca}33 0%, rgba(0,0,0,0) 70%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Conteúdo Centralizado */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 60px',
          zIndex: 10,
        }}
      >
        {/* Marca / Logo */}
        <div
          style={{
            transform: `scale(${logoSpring}) translateY(${floatY}px)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
            marginBottom: 24,
          }}
        >
          <div
            style={{
              width: 110,
              height: 110,
              borderRadius: 30,
              background: `linear-gradient(135deg, ${corMarca} 0%, #0369A1 100%)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `0 16px 40px ${corMarca}66`,
              border: '2px solid rgba(255, 255, 255, 0.3)',
            }}
          >
            <span style={{fontSize: 56, color: '#FFFFFF'}}>🤖</span>
          </div>

          <h1
            style={{
              color: '#FFFFFF',
              fontSize: 58,
              fontWeight: 900,
              letterSpacing: -1,
              margin: 0,
              textShadow: '0 6px 20px rgba(0,0,0,0.8)',
              textTransform: 'uppercase',
            }}
          >
            {marca}
          </h1>

          <div
            style={{
              background: 'rgba(2, 132, 199, 0.25)',
              border: `1.5px solid ${corMarca}`,
              padding: '6px 20px',
              borderRadius: 20,
              color: '#38BDF8',
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: 1,
            }}
          >
            {produto}
          </div>
        </div>

        {/* Resumo do Benefício */}
        <div
          style={{
            transform: `scale(${textSpring})`,
            opacity: Math.min(1, textSpring),
            textAlign: 'center',
            maxWidth: 820,
            marginBottom: 44,
          }}
        >
          <p
            style={{
              color: '#E2E8F0',
              fontSize: 32,
              fontWeight: 700,
              lineHeight: 1.35,
              margin: 0,
              textShadow: '0 4px 12px rgba(0,0,0,0.9)',
            }}
          >
            Um CRM feito para o seu negócio a partir do Chatwoot com atendimento,
            tickets e histórico em um só lugar.
          </p>
        </div>

        {/* Botão CTA Principal (pulsando) */}
        <div
          style={{
            transform: `scale(${buttonSpring * buttonPulse})`,
            opacity: Math.min(1, buttonSpring),
            position: 'relative',
            overflow: 'hidden',
            background: `linear-gradient(135deg, ${corMarca} 0%, #0284C7 100%)`,
            borderRadius: 50,
            padding: '24px 56px',
            boxShadow: `0 16px 44px ${corMarca}88, 0 0 24px rgba(255, 255, 255, 0.3)`,
            border: '2px solid rgba(255, 255, 255, 0.4)',
            cursor: 'pointer',
            marginBottom: 28,
          }}
        >
          {/* Efeito Sweep / Brilho passando pelo botão */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              width: 60,
              transform: `translateX(${sweepProgress}%) skewX(-25deg)`,
              background:
                'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.6) 50%, rgba(255,255,255,0) 100%)',
              pointerEvents: 'none',
            }}
          />

          <span
            style={{
              color: '#FFFFFF',
              fontSize: 36,
              fontWeight: 900,
              letterSpacing: 1.5,
              textTransform: 'uppercase',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
            }}
          >
            📩 CHAME NO DIRECT
          </span>
        </div>

        {/* Arroba / Redes Sociais */}
        <div
          style={{
            transform: `scale(${handleSpring})`,
            opacity: Math.min(1, handleSpring),
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: 'rgba(15, 23, 42, 0.75)',
            padding: '10px 24px',
            borderRadius: 30,
            border: '1px solid rgba(255, 255, 255, 0.2)',
          }}
        >
          <span style={{fontSize: 24}}>👉</span>
          <span
            style={{
              color: '#94A3B8',
              fontSize: 26,
              fontWeight: 800,
              letterSpacing: 0.5,
            }}
          >
            {arroba}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
