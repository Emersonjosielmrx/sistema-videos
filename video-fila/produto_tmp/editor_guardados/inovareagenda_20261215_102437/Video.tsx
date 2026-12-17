import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke} from '../../lib/karaoke';
import {briefing} from './dados';

const {fontFamily} = loadFont();

const COR_MARCA = briefing.cores.marca; // #F59E0B
const COR_FUNDO = briefing.cores.fundo_escuro; // #1F2937
const TEXTO_MARCA = briefing.cores.texto_sobre_marca; // #121216
const FPS = 30;

const TopProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const totalFrames = Math.ceil(briefing.duracao_s * FPS);
  const pct = interpolate(frame, [0, totalFrames], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 152,
        left: 60,
        right: 60,
        height: 8,
        borderRadius: 99,
        background: 'rgba(255, 255, 255, 0.2)',
        overflow: 'hidden',
        zIndex: 95,
      }}
    >
      <div
        style={{
          width: `${pct}%`,
          height: '100%',
          background: COR_MARCA,
          borderRadius: 99,
        }}
      />
    </div>
  );
};

// CENA 0 (0.0s - 4.31s): Composição (a) - Texto gigante cinético sobre foto com zoom acentuado e urgência
const Cena0: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const bgScale = interpolate(frame, [0, 129], [1.0, 1.35], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bgX = interpolate(frame, [0, 129], [0, -50], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bgY = interpolate(frame, [0, 129], [0, 40], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const badgeIn = spring({frame: frame - 2, fps, config: {damping: 14, stiffness: 190}});
  const alertIconScale = Math.sin(frame * 0.3) * 0.08 + 1.0;
  const alertPulse = Math.sin(frame * 0.25) * 0.15 + 1.0;
  const line1In = spring({frame: frame - 6, fps, config: {damping: 14, stiffness: 170}});
  const highlightW = interpolate(t, [1.0, 1.45], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const line2In = spring({frame: frame - 28, fps, config: {damping: 14, stiffness: 160}});
  const line3In = spring({frame: frame - 50, fps, config: {damping: 14, stiffness: 160}});

  const exitOpacity = interpolate(frame, [118, 129], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: COR_FUNDO, opacity: exitOpacity}}>
      <AbsoluteFill style={{transform: `scale(${bgScale}) translateX(${bgX}px) translateY(${bgY}px)`}}>
        <Img
          src={staticFile('img_0.jpg')}
          style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.42) contrast(1.12) saturate(1.1)'}}
        />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(18,18,22,0.85) 0%, rgba(31,41,55,0.72) 45%, rgba(18,18,22,0.94) 100%)',
        }}
      />

      {/* Badge superior de urgência com ícone de alerta vermelho pulsante e zoom sutil no texto do problema */}
      <div
        style={{
          position: 'absolute',
          top: 210,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `translateY(${interpolate(badgeIn, [0, 1], [-40, 0])}px) scale(${badgeIn * alertPulse})`,
          opacity: badgeIn,
        }}
      >
        <div
          style={{
            background: '#111827',
            border: `3px solid #EF4444`,
            borderRadius: 999,
            padding: '14px 34px',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            boxShadow: '0 14px 36px rgba(239,68,68,0.5)',
          }}
        >
          <div
            style={{
              width: 22,
              height: 22,
              borderRadius: '50%',
              background: '#EF4444',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${alertIconScale})`,
              boxShadow: '0 0 16px #EF4444',
            }}
          >
            <span style={{color: '#FFF', fontSize: 14, fontWeight: 900}}>!</span>
          </div>
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: '#FFFFFF',
              textTransform: 'uppercase',
              letterSpacing: 1.5,
            }}
          >
            ATENÇÃO AOS ERROS
          </span>
        </div>
      </div>

      {/* Pergunta gigante cinética */}
      <div
        style={{
          position: 'absolute',
          top: 410,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily,
            fontSize: 78,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.08,
            textTransform: 'uppercase',
            textShadow: '0 8px 28px rgba(0,0,0,0.85)',
            transform: `translateY(${interpolate(line1In, [0, 1], [60, 0])}px)`,
            opacity: line1In,
          }}
        >
          COMO ACABO COM OS
        </div>

        <div
          style={{
            position: 'relative',
            display: 'inline-block',
            padding: '10px 28px',
            transform: `scale(${interpolate(line2In, [0, 1], [0.75, 1]) * alertPulse})`,
            opacity: line2In,
          }}
        >
          <div
            style={{
              position: 'absolute',
              bottom: 4,
              left: 0,
              width: `${highlightW}%`,
              height: '88%',
              background: COR_MARCA,
              borderRadius: 16,
              zIndex: 1,
            }}
          />
          <span
            style={{
              position: 'relative',
              zIndex: 2,
              fontFamily,
              fontSize: 82,
              fontWeight: 900,
              color: highlightW > 50 ? TEXTO_MARCA : '#FFFFFF',
              textTransform: 'uppercase',
              lineHeight: 1.08,
            }}
          >
            ERROS NA MINHA
          </span>
        </div>

        <div
          style={{
            fontFamily,
            fontSize: 68,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.1,
            textTransform: 'uppercase',
            textShadow: '0 8px 28px rgba(0,0,0,0.85)',
            transform: `translateY(${interpolate(line3In, [0, 1], [40, 0])}px)`,
            opacity: line3In,
          }}
        >
          AGENDA DE PAPEL?
        </div>
      </div>
    </AbsoluteFill>
  );
};

// CENA 1 (3.96s - 9.7s): Composição (c) - Tela dividida com zoom Ken Burns e tratamento alaranjado/quente
const Cena1: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const bgScale = interpolate(frame, [0, 172], [1.0, 1.25], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pan = interpolate(frame, [0, 172], [0, 50], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cardIn = spring({frame: frame - 6, fps, config: {damping: 14, stiffness: 170}});
  const alertIn = spring({frame: frame - 32, fps, config: {damping: 14, stiffness: 160}});
  const exitOpacity = interpolate(frame, [162, 172], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: COR_FUNDO, opacity: exitOpacity}}>
      <AbsoluteFill style={{transform: `scale(${bgScale}) translateX(${-pan}px)`}}>
        <Img
          src={staticFile('img_1.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.4) contrast(1.12) sepia(0.35) hue-rotate(-15deg)',
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'rgba(18, 18, 22, 0.74)'}} />

      {/* Rótulo superior */}
      <div
        style={{
          position: 'absolute',
          top: 180,
          left: 60,
          display: 'flex',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <div style={{width: 14, height: 42, background: COR_MARCA, borderRadius: 6}} />
        <span
          style={{
            fontFamily,
            fontSize: 34,
            fontWeight: 800,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            letterSpacing: 2,
          }}
        >
          {briefing.cenas[1].rotulo}
        </span>
      </div>

      {/* Card principal com o problema */}
      <div
        style={{
          position: 'absolute',
          top: 320,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
          transform: `translateY(${interpolate(cardIn, [0, 1], [50, 0])}px)`,
          opacity: cardIn,
        }}
      >
        <div
          style={{
            background: 'rgba(17, 24, 39, 0.92)',
            border: `3px solid rgba(245, 158, 11, 0.5)`,
            borderRadius: 28,
            padding: '40px 36px',
            boxShadow: '0 25px 60px rgba(0,0,0,0.85)',
          }}
        >
          <div
            style={{
              fontFamily,
              fontSize: 50,
              fontWeight: 900,
              color: '#FFFFFF',
              lineHeight: 1.25,
            }}
          >
            A AGENDA DE PAPEL <span style={{color: COR_MARCA}}>RASURAVA</span> E CAUSAVA <span style={{color: '#EF4444'}}>BRIGAS POR HORÁRIOS</span> NO MEU CONSULTÓRIO.
          </div>
        </div>

        {/* Alerta de impacto */}
        <div
          style={{
            background: 'rgba(239, 68, 68, 0.18)',
            border: '2px solid rgba(239, 68, 68, 0.5)',
            borderRadius: 22,
            padding: '26px 32px',
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            transform: `translateY(${interpolate(alertIn, [0, 1], [40, 0])}px)`,
            opacity: alertIn,
          }}
        >
          <div style={{width: 18, height: 18, borderRadius: '50%', background: '#EF4444'}} />
          <span
            style={{
              fontFamily,
              fontSize: 34,
              fontWeight: 800,
              color: '#FFFFFF',
            }}
          >
            Perda de pacientes e conflitos diários na recepção
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// CENA 2 (9.35s - 17.64s): Composição (b) - Celular inclinado em 3D com chat do WhatsApp e destaque financeiro / 24h sem custos extras
const Cena2: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const bgZoom = interpolate(frame, [0, 248], [1.0, 1.08], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Animação orgânica de slide-up com easing suave no container do WhatsApp e indicador de digitação sutil
  const phoneIn = spring({frame: frame - 6, fps, config: {damping: 14, stiffness: 150}});
  const bannerIn = spring({frame: frame - 20, fps, config: {damping: 14, stiffness: 170}});

  const m1In = spring({frame: frame - 15, fps, config: {damping: 14, stiffness: 180}});
  const m2In = spring({frame: frame - 55, fps, config: {damping: 14, stiffness: 180}});
  const m3In = spring({frame: frame - 105, fps, config: {damping: 14, stiffness: 180}});
  const m4In = spring({frame: frame - 150, fps, config: {damping: 14, stiffness: 180}});

  const exitOpacity = interpolate(frame, [238, 248], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: COR_FUNDO, opacity: exitOpacity}}>
      <AbsoluteFill style={{transform: `scale(${bgZoom})`}}>
        <Img
          src={staticFile('img_2.jpg')}
          style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.3) blur(6px)'}}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'rgba(18, 18, 22, 0.72)'}} />

      {/* Rótulo superior */}
      <div
        style={{
          position: 'absolute',
          top: 180,
          left: 60,
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          zIndex: 20,
        }}
      >
        <div style={{width: 14, height: 42, background: COR_MARCA, borderRadius: 6}} />
        <span
          style={{
            fontFamily,
            fontSize: 34,
            fontWeight: 800,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            letterSpacing: 2,
          }}
        >
          {briefing.cenas[2].rotulo}
        </span>
      </div>

      {/* Destaque sutil de funcionamento da IA sem menção de preço ou prazo */}
      <div
        style={{
          position: 'absolute',
          top: 250,
          left: 60,
          right: 60,
          background: 'rgba(245, 158, 11, 0.18)',
          border: `2px solid ${COR_MARCA}`,
          borderRadius: 20,
          padding: '18px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 14,
          zIndex: 25,
          transform: `translateY(${interpolate(bannerIn, [0, 1], [-20, 0])}px)`,
          opacity: bannerIn,
        }}
      >
        <span style={{fontFamily, fontSize: 26, fontWeight: 900, color: COR_MARCA, textTransform: 'uppercase'}}>
          ⚡ ATENDIMENTO 24H AUTOMATIZADO COM IA
        </span>
      </div>

      {/* Mockup WhatsApp 3D */}
      <div
        style={{
          position: 'absolute',
          top: 360,
          left: 50,
          right: 50,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `perspective(1200px) rotateY(8deg) translateY(${interpolate(phoneIn, [0, 1], [60, 0])}px)`,
          opacity: phoneIn,
          zIndex: 10,
        }}
      >
        {/* Header Chat */}
        <div
          style={{
            width: '100%',
            background: '#111827',
            borderTopLeftRadius: 28,
            borderTopRightRadius: 28,
            border: '2px solid rgba(255,255,255,0.18)',
            borderBottom: 'none',
            padding: '18px 26px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <div
              style={{
                width: 50,
                height: 50,
                borderRadius: '50%',
                background: COR_MARCA,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily,
                fontSize: 26,
                fontWeight: 900,
                color: TEXTO_MARCA,
              }}
            >
              IA
            </div>
            <div>
              <div style={{fontFamily, fontSize: 30, fontWeight: 800, color: '#FFFFFF'}}>Agenda IA</div>
              <div style={{fontFamily, fontSize: 20, color: '#10B981', fontWeight: 700}}>● Online 24h WhatsApp</div>
            </div>
          </div>
          <div
            style={{
              background: 'rgba(245, 158, 11, 0.22)',
              border: `1.5px solid ${COR_MARCA}`,
              padding: '6px 16px',
              borderRadius: 14,
              fontFamily,
              fontSize: 18,
              fontWeight: 800,
              color: COR_MARCA,
            }}
          >
            Simulação
          </div>
        </div>

        {/* Mensagens */}
        <div
          style={{
            width: '100%',
            background: 'rgba(17, 24, 39, 0.95)',
            borderBottomLeftRadius: 28,
            borderBottomRightRadius: 28,
            border: '2px solid rgba(255,255,255,0.18)',
            padding: '28px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            boxShadow: '0 30px 70px rgba(0,0,0,0.85)',
          }}
        >
          {/* Mensagem 1 */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-start',
              transform: `translateY(${interpolate(m1In, [0, 1], [30, 0])}px)`,
              opacity: m1In,
            }}
          >
            <div
              style={{
                maxWidth: '82%',
                background: '#374151',
                color: '#FFFFFF',
                padding: '18px 24px',
                borderRadius: 22,
                borderBottomLeftRadius: 4,
                fontFamily,
                fontSize: 26,
                fontWeight: 700,
                lineHeight: 1.35,
              }}
            >
              Boa noite, tem horário para limpeza de pele amanhã?
            </div>
          </div>

          {/* Mensagem 2 */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              transform: `translateY(${interpolate(m2In, [0, 1], [30, 0])}px)`,
              opacity: m2In,
            }}
          >
            <div
              style={{
                maxWidth: '82%',
                background: COR_MARCA,
                color: TEXTO_MARCA,
                padding: '18px 24px',
                borderRadius: 22,
                borderBottomRightRadius: 4,
                fontFamily,
                fontSize: 26,
                fontWeight: 800,
                lineHeight: 1.35,
              }}
            >
              Olá! Temos às dez horas ou às quatorze horas. Qual prefere?
            </div>
          </div>

          {/* Mensagem 3 */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-start',
              transform: `translateY(${interpolate(m3In, [0, 1], [30, 0])}px)`,
              opacity: m3In,
            }}
          >
            <div
              style={{
                maxWidth: '82%',
                background: '#374151',
                color: '#FFFFFF',
                padding: '18px 24px',
                borderRadius: 22,
                borderBottomLeftRadius: 4,
                fontFamily,
                fontSize: 26,
                fontWeight: 700,
                lineHeight: 1.35,
              }}
            >
              Pode ser às dez horas.
            </div>
          </div>

          {/* Mensagem 4 */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              transform: `translateY(${interpolate(m4In, [0, 1], [30, 0])}px)`,
              opacity: m4In,
            }}
          >
            <div
              style={{
                maxWidth: '82%',
                background: COR_MARCA,
                color: TEXTO_MARCA,
                padding: '18px 24px',
                borderRadius: 22,
                borderBottomRightRadius: 4,
                fontFamily,
                fontSize: 26,
                fontWeight: 800,
                lineHeight: 1.35,
              }}
            >
              Perfeito! Horário confirmado para amanhã às dez horas.
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// CENA 3 (17.29s - 25.09s): Composição (h) - Vídeo do Dono em tela cheia com rótulo e card na zona segura
const Cena3: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const videoScale = interpolate(frame, [0, 234], [1.0, 1.07], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cardIn = spring({frame: frame - 10, fps, config: {damping: 14, stiffness: 170}});
  const exitOpacity = interpolate(frame, [224, 234], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: COR_FUNDO, opacity: exitOpacity}}>
      <AbsoluteFill style={{transform: `scale(${videoScale})`}}>
        <OffthreadVideo
          src={staticFile('dono_3.mp4')}
          muted
          style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.72) contrast(1.05)'}}
        />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(31,41,55,0.78) 0%, transparent 35%, transparent 60%, rgba(31,41,55,0.88) 100%)',
        }}
      />

      {/* Rótulo superior */}
      <div
        style={{
          position: 'absolute',
          top: 180,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 20,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <div style={{width: 14, height: 42, background: COR_MARCA, borderRadius: 6}} />
          <span
            style={{
              fontFamily,
              fontSize: 34,
              fontWeight: 800,
              color: '#FFFFFF',
              textTransform: 'uppercase',
              letterSpacing: 2,
            }}
          >
            {briefing.cenas[3].rotulo}
          </span>
        </div>
        <div
          style={{
            background: 'rgba(245, 158, 11, 0.25)',
            border: `2px solid ${COR_MARCA}`,
            padding: '10px 24px',
            borderRadius: 20,
            fontFamily,
            fontSize: 24,
            fontWeight: 800,
            color: COR_MARCA,
          }}
        >
          WhatsApp 24h
        </div>
      </div>

      {/* Card inferior mantendo rosto livre */}
      <div
        style={{
          position: 'absolute',
          bottom: 340,
          left: 60,
          right: 60,
          background: 'rgba(17, 24, 39, 0.92)',
          border: `3px solid ${COR_MARCA}`,
          borderRadius: 28,
          padding: '36px 34px',
          boxShadow: '0 25px 60px rgba(0,0,0,0.85)',
          transform: `translateY(${interpolate(cardIn, [0, 1], [50, 0])}px)`,
          opacity: cardIn,
          zIndex: 20,
        }}
      >
        <p
          style={{
            fontFamily,
            fontSize: 38,
            fontWeight: 800,
            color: '#FFFFFF',
            lineHeight: 1.3,
            margin: 0,
            textAlign: 'center',
          }}
        >
          Organização impecável no WhatsApp o dia todo.
        </p>
      </div>
    </AbsoluteFill>
  );
};

// CENA 4 (24.74s - 28.69s): Cartão Final com CTA pulsante e dados oficiais
const Cena4: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const bgZoom = interpolate(frame, [0, 118], [1.0, 1.06], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const contentIn = spring({frame: frame - 4, fps, config: {damping: 14, stiffness: 170}});
  const pulse = Math.sin(frame * 0.22) * 0.05 + 1.0;

  return (
    <AbsoluteFill style={{backgroundColor: COR_FUNDO}}>
      <AbsoluteFill style={{transform: `scale(${bgZoom})`}}>
        <Img
          src={staticFile('img_4.jpg')}
          style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.28) blur(8px)'}}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'rgba(31, 41, 55, 0.90)'}} />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 60px',
          textAlign: 'center',
          gap: 40,
          transform: `scale(${contentIn})`,
          opacity: contentIn,
        }}
      >
        {/* Logo / Ícone */}
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
          <div
            style={{
              width: 110,
              height: 110,
              borderRadius: '50%',
              background: COR_MARCA,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily,
              fontSize: 54,
              fontWeight: 900,
              color: TEXTO_MARCA,
              boxShadow: `0 0 40px ${COR_MARCA}`,
            }}
          >
            IA
          </div>
          <h1
            style={{
              fontFamily,
              fontSize: 64,
              fontWeight: 900,
              color: '#FFFFFF',
              margin: 0,
              letterSpacing: 1.5,
            }}
          >
            {briefing.marca}
          </h1>
        </div>

        {/* Proposta de valor oficial */}
        <p
          style={{
            fontFamily,
            fontSize: 38,
            fontWeight: 700,
            color: '#E5E7EB',
            lineHeight: 1.35,
            maxWidth: 900,
            margin: 0,
          }}
        >
          Agendamentos automáticos com inteligência artificial 24h direto no seu WhatsApp, sem conflitos.
        </p>

        {/* Botão de CTA pulsante */}
        <div
          style={{
            background: COR_MARCA,
            color: TEXTO_MARCA,
            padding: '28px 64px',
            borderRadius: 36,
            fontFamily,
            fontSize: 42,
            fontWeight: 900,
            textTransform: 'uppercase',
            letterSpacing: 2.5,
            boxShadow: `0 20px 45px rgba(245, 158, 11, 0.6)`,
            transform: `scale(${pulse})`,
            marginTop: 15,
          }}
        >
          {briefing.convite}
        </div>

        {/* Handle oficial */}
        <div
          style={{
            fontFamily,
            fontSize: 32,
            fontWeight: 800,
            color: COR_MARCA,
            marginTop: 10,
            letterSpacing: 2,
          }}
        >
          {briefing.arroba}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Main: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: COR_FUNDO}}>
      <Audio src={staticFile('trilha.mp3')} volume={0.12} />
      <Audio src={staticFile('narracao.mp3')} volume={1.0} />

      <Sequence
        from={Math.round(briefing.cenas[0].ini * FPS)}
        durationInFrames={Math.round((briefing.cenas[0].fim - briefing.cenas[0].ini) * FPS + 12)}
      >
        <Cena0 />
      </Sequence>

      <Sequence
        from={Math.round(briefing.cenas[1].ini * FPS)}
        durationInFrames={Math.round((briefing.cenas[1].fim - briefing.cenas[1].ini) * FPS + 12)}
      >
        <Cena1 />
      </Sequence>

      <Sequence
        from={Math.round(briefing.cenas[2].ini * FPS)}
        durationInFrames={Math.round((briefing.cenas[2].fim - briefing.cenas[2].ini) * FPS + 12)}
      >
        <Cena2 />
      </Sequence>

      <Sequence
        from={Math.round(briefing.cenas[3].ini * FPS)}
        durationInFrames={Math.round((briefing.cenas[3].fim - briefing.cenas[3].ini) * FPS + 12)}
      >
        <Cena3 />
      </Sequence>

      <Sequence
        from={Math.round(briefing.cenas[4].ini * FPS)}
        durationInFrames={Math.round((briefing.cenas[4].fim - briefing.cenas[4].ini) * FPS + 12)}
      >
        <Cena4 />
      </Sequence>

      <Karaoke
        palavras={briefing.palavras as any}
        fontFamily={fontFamily}
        destaque={COR_MARCA}
        textoDestaque={TEXTO_MARCA}
        tamanho={46}
        base={360}
      />

      <TopProgressBar />
    </AbsoluteFill>
  );
};
