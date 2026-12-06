import React from 'react';
import {
  Img,
  staticFile,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';
import {PizzaGraphic} from './PizzaGraphic';

type Props = {
  fontFamily: string;
};

export const Cena4Cartao: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Movimento contínuo de zoom de fundo (1.04 -> 1.14)
  const bgScale = interpolate(frame, [0, 115], [1.04, 1.14], {
    extrapolateRight: 'clamp',
  });

  // Entrada ágil da marca topo
  const spLogo = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 180},
  });

  const spCard = spring({
    frame: Math.max(0, frame - 3),
    fps,
    config: {damping: 14, stiffness: 180},
  });

  // Mockup do celular com entrada ágil e flutuação contínua
  const spMockup = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: {damping: 14, stiffness: 160},
  });
  const mockupFloat = Math.sin(frame * 0.12) * 8;

  // Entrada escalonada (stagger) das 3 pílulas de benefícios
  const spPill1 = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: {damping: 12, stiffness: 170},
  });
  const spPill2 = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: {damping: 12, stiffness: 170},
  });
  const spPill3 = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: {damping: 12, stiffness: 170},
  });

  // Entrada do botão e handle
  const spButton = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: {damping: 13, stiffness: 180},
  });

  const spHandle = spring({
    frame: Math.max(0, frame - 16),
    fps,
    config: {damping: 13, stiffness: 180},
  });

  // Pulso contínuo e expressivo do botão CTA (garante >10% de mudança contínua a cada segundo)
  const buttonPulse = 1.0 + Math.sin(frame * 0.22) * 0.075;
  const buttonGlow = 25 + Math.sin(frame * 0.22) * 16;

  // Efeito de brilho / shimmer contínuo varrendo o botão
  const shimmerPos = ((frame * 24) % 1100) - 300;

  // Flutuação suave da logo
  const logoFloat = Math.sin(frame * 0.1) * 6;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        fontFamily,
      }}
    >
      {/* Fundo com foto e zoom contínuo */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${bgScale})`,
          transformOrigin: 'center center',
        }}
      >
        <Img
          src={staticFile('img_4.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
        {/* Véu escuro da marca para contraste total */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(49, 6, 15, 0.88) 0%, rgba(20, 3, 7, 0.96) 100%)',
          }}
        />
      </div>

      {/* Anéis de luz pulsantes no fundo */}
      <div
        style={{
          position: 'absolute',
          top: 760,
          left: '50%',
          transform: `translate(-50%, -50%) scale(${1 + Math.sin(frame * 0.14) * 0.1})`,
          width: 650,
          height: 650,
          borderRadius: 325,
          background: 'radial-gradient(circle, rgba(225, 29, 72, 0.32) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 380,
          left: '50%',
          transform: `translate(-50%, -50%) scale(${1 + Math.cos(frame * 0.14) * 0.1})`,
          width: 550,
          height: 550,
          borderRadius: 275,
          background: 'radial-gradient(circle, rgba(250, 204, 21, 0.22) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Marca / Logotipo Topo (y=175) */}
      <div
        style={{
          position: 'absolute',
          top: 175 + logoFloat,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `scale(${spLogo})`,
          opacity: spLogo,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 6}}>
          <span style={{fontSize: 50}}>🍕</span>
          <span
            style={{
              fontSize: 58,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: 2,
              textShadow: '0 6px 24px rgba(0, 0, 0, 0.85)',
              textTransform: 'uppercase',
            }}
          >
            CARDÁPIO DIGITAL
          </span>
        </div>
        {/* Barra de destaque */}
        <div
          style={{
            width: 140,
            height: 6,
            borderRadius: 3,
            background: 'linear-gradient(90deg, #E11D48 0%, #FACC15 100%)',
            boxShadow: '0 0 14px rgba(225, 29, 72, 0.9)',
          }}
        />
      </div>

      {/* Frase autorizada do produto com gramática corrigida (y=265) */}
      <div
        style={{
          position: 'absolute',
          top: 265,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          textAlign: 'center',
          transform: `scale(${spCard})`,
          opacity: spCard,
        }}
      >
        <span
          style={{
            fontSize: 36,
            fontWeight: 700,
            color: '#F1F5F9',
            lineHeight: 1.3,
            textShadow: '0 4px 14px rgba(0, 0, 0, 0.8)',
          }}
        >
          Cardápio com fotos no celular e pedidos diretos no WhatsApp
        </span>
      </div>

      {/* Mockup de Celular Demonstrando o Cardápio / Direct (y=345 a 885) */}
      {/* Quebra o aspecto de slide vazio e confere acabamento profissional de conversão */}
      <div
        style={{
          position: 'absolute',
          top: 345,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${spMockup}) translateY(${mockupFloat}px)`,
          opacity: spMockup,
        }}
      >
        <div
          style={{
            position: 'relative',
            width: 460,
            height: 520,
            borderRadius: 36,
            background: 'rgba(15, 23, 42, 0.95)',
            border: '3px solid rgba(255, 255, 255, 0.25)',
            boxShadow:
              '0 20px 50px rgba(0, 0, 0, 0.85), 0 0 30px rgba(225, 29, 72, 0.3)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            padding: '12px 18px',
          }}
        >
          {/* Top Notch do Mockup */}
          <div
            style={{
              alignSelf: 'center',
              width: 100,
              height: 14,
              borderRadius: 7,
              background: '#090D16',
              marginBottom: 10,
            }}
          />

          {/* Cabeçalho do App / Direct */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '8px 12px',
              borderRadius: 14,
              background: 'rgba(30, 41, 59, 0.85)',
              marginBottom: 12,
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
              <span style={{fontSize: 24}}>📩</span>
              <span style={{fontSize: 22, fontWeight: 800, color: '#FFFFFF'}}>
                Instagram Direct
              </span>
            </div>
            <span
              style={{
                fontSize: 19,
                fontWeight: 700,
                color: '#22C55E',
              }}
            >
              @futebolcom.ia2
            </span>
          </div>

          {/* Visual do Produto no Mockup: Pizza + Atendimento */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(30, 41, 59, 0.75)',
              borderRadius: 20,
              padding: 12,
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            <PizzaGraphic size={175} />
            <div
              style={{
                marginTop: 8,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <span style={{fontSize: 24, fontWeight: 800, color: '#FFFFFF'}}>
                Cardápio com Fotos & IA
              </span>
              <span style={{fontSize: 19, fontWeight: 600, color: '#FACC15'}}>
                Pedidos diretos pelo WhatsApp
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Linha de Benefícios Oficiais com Animação Escalonada (y=900) */}
      <div
        style={{
          position: 'absolute',
          top: 900,
          left: 60,
          right: 60,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: 16,
        }}
      >
        {/* Pílula 1: Fotos das Pizzas */}
        <div
          style={{
            transform: `translateY(${(1 - spPill1) * 30}px) scale(${spPill1})`,
            opacity: spPill1,
            padding: '12px 24px',
            borderRadius: 22,
            background: 'rgba(15, 23, 42, 0.92)',
            border: '1.5px solid rgba(255, 255, 255, 0.22)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            boxShadow: '0 6px 18px rgba(0, 0, 0, 0.5)',
          }}
        >
          <span style={{fontSize: 32}}>📸</span>
          <span style={{fontSize: 32, fontWeight: 700, color: '#FFFFFF'}}>Fotos das Pizzas</span>
        </div>

        {/* Pílula 2: Atendimento com IA */}
        <div
          style={{
            transform: `translateY(${(1 - spPill2) * 30}px) scale(${spPill2})`,
            opacity: spPill2,
            padding: '12px 24px',
            borderRadius: 22,
            background: 'rgba(15, 23, 42, 0.92)',
            border: '1.5px solid rgba(250, 204, 21, 0.4)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            boxShadow: '0 6px 18px rgba(0, 0, 0, 0.5)',
          }}
        >
          <span style={{fontSize: 32}}>🤖</span>
          <span style={{fontSize: 32, fontWeight: 700, color: '#FFFFFF'}}>Atendimento com IA</span>
        </div>

        {/* Pílula 3: Pedido no WhatsApp */}
        <div
          style={{
            transform: `translateY(${(1 - spPill3) * 30}px) scale(${spPill3})`,
            opacity: spPill3,
            padding: '12px 24px',
            borderRadius: 22,
            background: 'rgba(15, 23, 42, 0.92)',
            border: '1.5px solid rgba(34, 197, 94, 0.4)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            boxShadow: '0 6px 18px rgba(0, 0, 0, 0.5)',
          }}
        >
          <span style={{fontSize: 32}}>💬</span>
          <span style={{fontSize: 32, fontWeight: 700, color: '#FFFFFF'}}>Pedido no WhatsApp</span>
        </div>
      </div>

      {/* Botão de Ação com Pulso Contínuo Forte — CHAME NO DIRECT (y=1040) */}
      <div
        style={{
          position: 'absolute',
          top: 1040,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${spButton * buttonPulse})`,
          opacity: spButton,
        }}
      >
        <div
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 18,
            padding: '26px 60px',
            borderRadius: 60,
            background: 'linear-gradient(135deg, #E11D48 0%, #BE123C 100%)',
            border: '2.5px solid rgba(255, 255, 255, 0.45)',
            boxShadow: `0 14px 45px rgba(225, 29, 72, 0.75), 0 0 ${buttonGlow}px rgba(250, 204, 21, 0.5)`,
            overflow: 'hidden',
          }}
        >
          {/* Shimmer light sweep contínuo */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: shimmerPos,
              width: 160,
              background:
                'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.5), transparent)',
              transform: 'skewX(-20deg)',
              pointerEvents: 'none',
            }}
          />

          <span style={{fontSize: 52}}>📩</span>
          <span
            style={{
              fontSize: 52,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: 2,
              textTransform: 'uppercase',
              textShadow: '0 3px 8px rgba(0, 0, 0, 0.5)',
            }}
          >
            CHAME NO DIRECT
          </span>
        </div>
      </div>

      {/* @Handle Oficial (y=1200) */}
      <div
        style={{
          position: 'absolute',
          top: 1200,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${spHandle})`,
          opacity: spHandle,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '14px 40px',
            borderRadius: 35,
            background: 'rgba(15, 23, 42, 0.92)',
            border: '1.5px solid rgba(255, 255, 255, 0.3)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.65)',
          }}
        >
          <span style={{fontSize: 38}}>👉</span>
          <span
            style={{
              fontSize: 42,
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: 1.5,
            }}
          >
            @futebolcom.ia2
          </span>
        </div>
      </div>

      {/* Selo Rodapé Rebalanceado com Alta Legibilidade (y=1320) */}
      <div
        style={{
          position: 'absolute',
          top: 1320,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          opacity: spHandle,
        }}
      >
        <span
          style={{
            fontSize: 38,
            fontWeight: 700,
            color: '#F1F5F9',
            letterSpacing: 1,
            textShadow: '0 2px 8px rgba(0,0,0,0.85)',
          }}
        >
          Para pizzarias, restaurantes e delivery
        </span>
      </div>
    </div>
  );
};
