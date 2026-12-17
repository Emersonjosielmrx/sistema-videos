import React, {useMemo} from 'react';
import {
  AbsoluteFill,
  Audio,
  Composition,
  Easing,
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
import {Karaoke, PalavraK} from '../../lib/karaoke';
import briefingData from '../../../trabalhos/inovarecrm_20261215_154948/public/briefing.json';

const {fontFamily} = loadFont('normal', {
  weights: ['500', '600', '700', '800', '900'],
  subsets: ['latin'],
});

const COR = {
  marca: '#0284C7',
  marcaClara: '#38BDF8',
  fundo: '#0F172A',
  card: 'rgba(15, 23, 42, 0.92)',
  cardBorda: 'rgba(56, 189, 248, 0.35)',
  branco: '#FFFFFF',
  textoSec: '#E2E8F0',
  alerta: '#F59E0B',
};

const FPS = 30;
const DURACAO_S = briefingData.duracao_s;
const TOTAL_FRAMES = Math.ceil(DURACAO_S * FPS);

const toF = (s: number) => Math.round(s * FPS);

const IconShield: React.FC<{size?: number; color?: string}> = ({
  size = 36,
  color = COR.branco,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2L4 5.5V11.5C4 16.8 7.4 21.5 12 23C16.6 21.5 20 16.8 20 11.5V5.5L12 2Z"
      stroke={color}
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path
      d="M8.5 12.2L10.8 14.5L15.8 9.5"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconAlert: React.FC<{size?: number; color?: string}> = ({
  size = 36,
  color = COR.alerta,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 3L2.5 20H21.5L12 3Z"
      stroke={color}
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path
      d="M12 9.5V14"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <circle cx="12" cy="17.2" r="1.2" fill={color} />
  </svg>
);

const IconCheck: React.FC<{size?: number; color?: string}> = ({
  size = 34,
  color = COR.branco,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M5 12.5L9.8 17.2L19 7.5"
      stroke={color}
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconSend: React.FC<{size?: number; color?: string}> = ({
  size = 34,
  color = COR.branco,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M21 3L10 14M21 3L14 21L10 14M21 3L3 10L10 14"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const BadgeTopo: React.FC<{texto: string; destaque?: boolean}> = ({
  texto,
  destaque = false,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ent = spring({frame, fps, config: {damping: 14, stiffness: 190}});
  const y = interpolate(ent, [0, 1], [-28, 0]);
  const sc = interpolate(ent, [0, 1], [0.82, 1]);
  return (
    <div
      style={{
        position: 'absolute',
        top: 175,
        left: 60,
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '14px 26px',
        borderRadius: 999,
        background: destaque ? COR.marca : COR.card,
        border: `2px solid ${destaque ? COR.marcaClara : COR.cardBorda}`,
        boxShadow: '0 10px 28px rgba(0,0,0,0.45)',
        opacity: ent,
        transform: `translateY(${y}px) scale(${sc})`,
        transformOrigin: 'left center',
      }}
    >
      <div
        style={{
          width: 14,
          height: 14,
          borderRadius: 999,
          background: destaque ? COR.branco : COR.marcaClara,
        }}
      />
      <span
        style={{
          fontFamily,
          fontSize: 32,
          fontWeight: 800,
          color: COR.branco,
          letterSpacing: 1.5,
          textTransform: 'uppercase',
        }}
      >
        {texto}
      </span>
    </div>
  );
};

const Cena0Pergunta: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const t = frame / fps;

  const bgScale = interpolate(frame, [0, durationInFrames], [1.0, 1.2], {
    extrapolateRight: 'clamp',
  });
  const bgX = interpolate(frame, [0, durationInFrames], [0, -48], {
    extrapolateRight: 'clamp',
  });

  const alertaEnt = spring({frame: frame - 4, fps, config: {damping: 12, stiffness: 220}});
  const alertaPulse = 1 + 0.025 * Math.sin(frame * 0.25);

  const p1 = spring({frame: frame - 8, fps, config: {damping: 14, stiffness: 190}});
  const p2 = spring({frame: frame - toF(1.5), fps, config: {damping: 14, stiffness: 190}});
  const p3 = spring({frame: frame - toF(1.95), fps, config: {damping: 13, stiffness: 180}});
  const p4 = spring({frame: frame - toF(2.75), fps, config: {damping: 14, stiffness: 180}});

  const seloEnt = spring({
    frame: frame - toF(3.25),
    fps,
    config: {damping: 15, stiffness: 160},
  });
  const brilhoX = interpolate(t, [3.2, 4.9], [-240, 960], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const saida = interpolate(
    frame,
    [durationInFrames - 10, durationInFrames],
    [0, 1],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  return (
    <AbsoluteFill style={{backgroundColor: COR.fundo, overflow: 'hidden'}}>
      <Img
        src={staticFile('img_0.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${bgScale}) translateX(${bgX}px)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(15,23,42,0.84) 0%, rgba(15,23,42,0.72) 48%, rgba(15,23,42,0.92) 100%)',
        }}
      />

      <BadgeTopo texto="Dúvida comum" destaque />

      <div
        style={{
          position: 'absolute',
          top: 278,
          left: 60,
          right: 60,
          opacity: alertaEnt * (1 - saida),
          transform: `translateY(${interpolate(alertaEnt, [0, 1], [-24, 0])}px) scale(${
            alertaEnt > 0.9 ? alertaPulse : interpolate(alertaEnt, [0, 1], [0.85, 1])
          })`,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            padding: '20px 26px',
            borderRadius: 22,
            background: 'rgba(15, 23, 42, 0.94)',
            border: `2px solid ${COR.alerta}`,
            boxShadow: '0 14px 36px rgba(245, 158, 11, 0.28)',
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: 'rgba(245, 158, 11, 0.18)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <IconAlert size={36} color={COR.alerta} />
          </div>
          <div style={{display: 'flex', flexDirection: 'column', gap: 2}}>
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 900,
                color: COR.alerta,
                textTransform: 'uppercase',
                letterSpacing: 1,
                lineHeight: 1.1,
              }}
            >
              Alerta de migração
            </span>
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 600,
                color: COR.textoSec,
                lineHeight: 1.2,
              }}
            >
              O maior medo ao trocar de CRM
            </span>
          </div>
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 430,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          transform: `translateX(${-saida * 90}px)`,
          opacity: 1 - saida,
        }}
      >
        <div
          style={{
            fontFamily,
            fontSize: 74,
            fontWeight: 900,
            lineHeight: 1.12,
            color: COR.branco,
            textShadow: '0 8px 28px rgba(0,0,0,0.65)',
            transform: `translateY(${interpolate(p1, [0, 1], [40, 0])}px)`,
            opacity: p1,
            textWrap: 'balance',
          }}
        >
          Vou migrar de sistema
        </div>

        <div
          style={{
            fontFamily,
            fontSize: 74,
            fontWeight: 900,
            lineHeight: 1.12,
            color: COR.branco,
            textShadow: '0 8px 28px rgba(0,0,0,0.65)',
            transform: `translateY(${interpolate(p2, [0, 1], [40, 0])}px)`,
            opacity: p2,
          }}
        >
          e perder o{' '}
          <span
            style={{
              display: 'inline-block',
              background: COR.marca,
              color: COR.branco,
              padding: '4px 20px',
              borderRadius: 16,
              transform: `scale(${interpolate(p3, [0, 1], [0.82, 1])})`,
              boxShadow: '0 10px 30px rgba(2,132,199,0.55)',
            }}
          >
            histórico
          </span>
        </div>

        <div
          style={{
            fontFamily,
            fontSize: 74,
            fontWeight: 900,
            lineHeight: 1.12,
            color: COR.textoSec,
            textShadow: '0 8px 28px rgba(0,0,0,0.65)',
            transform: `translateY(${interpolate(p4, [0, 1], [35, 0])}px)`,
            opacity: p4,
          }}
        >
          dos meus clientes?
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 1030,
          left: 60,
          right: 60,
          opacity: seloEnt * (1 - saida),
          transform: `translateY(${interpolate(seloEnt, [0, 1], [40, 0])}px)`,
        }}
      >
        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            padding: '26px 32px',
            borderRadius: 24,
            background: COR.card,
            border: `2px solid ${COR.marca}`,
            boxShadow: '0 16px 40px rgba(0,0,0,0.55)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              width: 140,
              left: brilhoX,
              background:
                'linear-gradient(90deg, transparent, rgba(56,189,248,0.22), transparent)',
              transform: 'skewX(-20deg)',
            }}
          />
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: COR.marca,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <IconShield size={38} color={COR.branco} />
          </div>
          <span
            style={{
              fontFamily,
              fontSize: 38,
              fontWeight: 800,
              color: COR.branco,
              lineHeight: 1.2,
            }}
          >
            {briefingData.gancho_tela}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Cena1Problema: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const ent = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const bgScale = interpolate(frame, [0, durationInFrames], [1.2, 1.05], {
    extrapolateRight: 'clamp',
  });
  const bgY = interpolate(frame, [0, durationInFrames], [-25, 25], {
    extrapolateRight: 'clamp',
  });

  const scanX = interpolate(frame, [0, durationInFrames], [-80, 1080]);

  const cTop = spring({frame: frame - 10, fps, config: {damping: 13, stiffness: 190}});
  const item1 = spring({frame: frame - 66, fps, config: {damping: 15, stiffness: 170}});
  const item2 = spring({frame: frame - 96, fps, config: {damping: 15, stiffness: 170}});
  const item3 = spring({frame: frame - 120, fps, config: {damping: 15, stiffness: 170}});

  const itens = [
    {anim: item1, titulo: 'Receio de perder dados', sub: 'Medo de começar do zero'},
    {anim: item2, titulo: 'Histórico fragmentado', sub: 'Informações presas no sistema antigo'},
    {anim: item3, titulo: 'Conversas espalhadas', sub: 'Sem visão completa de cada cliente'},
  ];

  const drift = interpolate(frame, [0, durationInFrames], [0, -18]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COR.fundo,
        overflow: 'hidden',
        opacity: interpolate(ent, [0, 1], [0.2, 1]),
        transform: `translateX(${interpolate(ent, [0, 1], [1080, 0])}px) scale(${interpolate(
          ent,
          [0, 1],
          [0.94, 1]
        )})`,
      }}
    >
      <Img
        src={staticFile('img_1.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${bgScale}) translateY(${bgY}px)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(15,23,42,0.90) 0%, rgba(15,23,42,0.82) 50%, rgba(15,23,42,0.94) 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: scanX,
          width: 4,
          background: `linear-gradient(180deg, transparent, ${COR.marcaClara}, transparent)`,
          opacity: 0.45,
        }}
      />

      <BadgeTopo texto="01 · O problema" />

      <div
        style={{
          position: 'absolute',
          top: 285,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          transform: `translateY(${drift}px)`,
        }}
      >
        <div
          style={{
            padding: '32px 34px',
            borderRadius: 26,
            background: COR.card,
            borderLeft: `10px solid ${COR.alerta}`,
            borderTop: '1.5px solid rgba(255,255,255,0.12)',
            borderRight: '1.5px solid rgba(255,255,255,0.12)',
            borderBottom: '1.5px solid rgba(255,255,255,0.12)',
            boxShadow: '0 18px 42px rgba(0,0,0,0.55)',
            opacity: cTop,
            transform: `translateY(${interpolate(cTop, [0, 1], [48, 0])}px) scale(${interpolate(
              cTop,
              [0, 1],
              [0.84, 1]
            )})`,
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 14}}>
            <IconAlert size={42} color={COR.alerta} />
            <span
              style={{
                fontFamily,
                fontSize: 34,
                fontWeight: 800,
                color: COR.alerta,
                textTransform: 'uppercase',
                letterSpacing: 1,
              }}
            >
              Troca de sistema adiada
            </span>
          </div>
          <div
            style={{
              fontFamily,
              fontSize: 48,
              fontWeight: 900,
              color: COR.branco,
              lineHeight: 1.18,
              textWrap: 'balance',
            }}
          >
            Medo de perder o histórico das conversas
          </div>
        </div>

        <div
          style={{
            height: 4,
            borderRadius: 99,
            background: 'rgba(255,255,255,0.12)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${interpolate(frame, [20, durationInFrames - 15], [15, 100], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })}%`,
              background: COR.marca,
            }}
          />
        </div>

        <div style={{display: 'flex', flexDirection: 'column', gap: 20}}>
          {itens.map((it, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 22,
                padding: '26px 30px',
                borderRadius: 22,
                background: COR.card,
                border: '1.5px solid rgba(255,255,255,0.14)',
                opacity: it.anim,
                transform: `translateX(${interpolate(it.anim, [0, 1], [-60, 0])}px)`,
                boxShadow: '0 12px 30px rgba(0,0,0,0.45)',
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: 'rgba(245, 158, 11, 0.16)',
                  border: `2px solid ${COR.alerta}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 900,
                  color: COR.alerta,
                  flexShrink: 0,
                }}
              >
                0{idx + 1}
              </div>
              <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
                <span
                  style={{
                    fontFamily,
                    fontSize: 38,
                    fontWeight: 800,
                    color: COR.branco,
                    lineHeight: 1.15,
                  }}
                >
                  {it.titulo}
                </span>
                <span
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 600,
                    color: COR.textoSec,
                    lineHeight: 1.2,
                  }}
                >
                  {it.sub}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Cena2ComoFunciona: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const ent = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const vidScale = interpolate(frame, [0, durationInFrames], [1.0, 1.12], {
    extrapolateRight: 'clamp',
  });

  const tituloEnt = spring({frame: frame - 16, fps, config: {damping: 15, stiffness: 180}});
  const painelEnt = spring({frame: frame - 55, fps, config: {damping: 16, stiffness: 150}});

  const rotY = interpolate(frame, [55, durationInFrames], [-12, 6], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const step1 = spring({frame: frame - 96, fps, config: {damping: 14, stiffness: 190}});
  const step2 = spring({frame: frame - 120, fps, config: {damping: 14, stiffness: 190}});
  const step3 = spring({frame: frame - 138, fps, config: {damping: 14, stiffness: 190}});
  const barraFinal = spring({frame: frame - 191, fps, config: {damping: 15, stiffness: 160}});

  const pulso = 1 + 0.025 * Math.sin((frame - 191) * 0.16);

  const etapas = [
    {anim: step1, label: 'Atendimento', desc: 'Conversas integradas no CRM', tag: 'Chat'},
    {anim: step2, label: 'Tickets', desc: 'Helpdesk organizado por cliente', tag: 'Aberto'},
    {anim: step3, label: 'Histórico', desc: 'Registro completo em um só lugar', tag: 'Salvo'},
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COR.fundo,
        overflow: 'hidden',
        transform: `translateY(${interpolate(ent, [0, 1], [1920, 0])}px)`,
      }}
    >
      <OffthreadVideo
        src={staticFile('video_2.mp4')}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${vidScale})`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(15,23,42,0.88) 0%, rgba(15,23,42,0.58) 45%, rgba(15,23,42,0.92) 100%)',
        }}
      />

      <BadgeTopo texto="02 · Como funciona" destaque />

      <div
        style={{
          position: 'absolute',
          top: 280,
          left: 60,
          right: 60,
          opacity: tituloEnt,
          transform: `translateY(${interpolate(tituloEnt, [0, 1], [28, 0])}px)`,
        }}
      >
        <div
          style={{
            display: 'inline-block',
            padding: '18px 30px',
            borderRadius: 20,
            background: COR.card,
            border: `2px solid ${COR.marca}`,
            boxShadow: '0 14px 34px rgba(0,0,0,0.55)',
          }}
        >
          <span
            style={{
              fontFamily,
              fontSize: 54,
              fontWeight: 900,
              color: COR.branco,
              letterSpacing: 0.5,
            }}
          >
            CRM <span style={{color: COR.marcaClara}}>Chatwoot IA</span>
          </span>
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 430,
          left: 60,
          right: 60,
          perspective: 1200,
        }}
      >
        <div
          style={{
            background: 'rgba(15, 23, 42, 0.93)',
            border: `2px solid ${COR.cardBorda}`,
            borderRadius: 30,
            padding: '32px 32px',
            boxShadow: '0 26px 60px rgba(0,0,0,0.65)',
            opacity: painelEnt,
            transform: `rotateY(${rotY}deg) translateY(${interpolate(painelEnt, [0, 1], [60, 0])}px)`,
            display: 'flex',
            flexDirection: 'column',
            gap: 22,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingBottom: 16,
              borderBottom: '1.5px solid rgba(255,255,255,0.14)',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <div style={{display: 'flex', gap: 8}}>
                <div style={{width: 14, height: 14, borderRadius: 99, background: '#EF4444'}} />
                <div style={{width: 14, height: 14, borderRadius: 99, background: COR.alerta}} />
                <div style={{width: 14, height: 14, borderRadius: 99, background: '#22C55E'}} />
              </div>
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: COR.marcaClara,
                }}
              >
                Chatwoot IA · Cliente
              </span>
            </div>
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 700,
                color: COR.textoSec,
                background: 'rgba(255,255,255,0.10)',
                padding: '4px 16px',
                borderRadius: 12,
              }}
            >
              Simulação
            </span>
          </div>

          {etapas.map((et, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 18,
                padding: '20px 22px',
                borderRadius: 20,
                background: 'rgba(2, 132, 199, 0.22)',
                border: `2px solid ${COR.marca}`,
                opacity: et.anim,
                transform: `translateX(${interpolate(et.anim, [0, 1], [-55, 0])}px) scale(${interpolate(
                  et.anim,
                  [0, 1],
                  [0.9, 1]
                )})`,
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 16,
                    background: COR.marca,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <IconCheck size={34} color={COR.branco} />
                </div>
                <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 38,
                      fontWeight: 900,
                      color: COR.branco,
                      lineHeight: 1.12,
                    }}
                  >
                    {et.label}
                  </span>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 600,
                      color: COR.textoSec,
                      lineHeight: 1.18,
                    }}
                  >
                    {et.desc}
                  </span>
                </div>
              </div>
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: COR.fundo,
                  background: COR.marcaClara,
                  padding: '6px 16px',
                  borderRadius: 12,
                  flexShrink: 0,
                }}
              >
                {et.tag}
              </span>
            </div>
          ))}

          <div
            style={{
              marginTop: 4,
              padding: '20px 26px',
              borderRadius: 18,
              background: COR.marca,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: barraFinal,
              transform: `scale(${barraFinal > 0.9 ? pulso : barraFinal})`,
              boxShadow: '0 10px 28px rgba(2,132,199,0.5)',
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 34,
                fontWeight: 900,
                color: COR.branco,
                letterSpacing: 0.8,
                textTransform: 'uppercase',
              }}
            >
              Tudo em um só lugar · Organizado
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Cena3Resultado: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const ent = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const fotoX = interpolate(frame, [0, durationInFrames], [0, -70], {
    extrapolateRight: 'clamp',
  });
  const fotoScale = interpolate(frame, [0, durationInFrames], [1.12, 1.26], {
    extrapolateRight: 'clamp',
  });

  const orbX = interpolate(frame, [0, durationInFrames], [-120, 180]);

  const fichaEnt = spring({frame: frame - 30, fps, config: {damping: 15, stiffness: 170}});
  const m1 = spring({frame: frame - 60, fps, config: {damping: 14, stiffness: 180}});
  const m2 = spring({frame: frame - 85, fps, config: {damping: 14, stiffness: 180}});
  const m3 = spring({frame: frame - 112, fps, config: {damping: 14, stiffness: 180}});

  const linhaH = interpolate(frame, [55, 130], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const marcos = [
    {anim: m1, titulo: 'Atendimento registrado', tag: 'Chatwoot'},
    {anim: m2, titulo: 'Tickets vinculados', tag: 'Helpdesk'},
    {anim: m3, titulo: 'História completa', tag: 'Sem procurar'},
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COR.fundo,
        overflow: 'hidden',
        transform: `translateX(${interpolate(ent, [0, 1], [-1080, 0])}px)`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 200,
          left: orbX,
          width: 780,
          height: 780,
          borderRadius: 999,
          background:
            'radial-gradient(circle, rgba(2,132,199,0.28) 0%, rgba(15,23,42,0) 70%)',
        }}
      />

      <BadgeTopo texto="03 · O resultado" />

      <div
        style={{
          position: 'absolute',
          top: 275,
          left: 60,
          right: 60,
          height: 280,
          borderRadius: 28,
          overflow: 'hidden',
          border: `2px solid ${COR.cardBorda}`,
          boxShadow: '0 18px 40px rgba(0,0,0,0.55)',
        }}
      >
        <Img
          src={staticFile('img_3.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${fotoScale}) translateX(${fotoX}px)`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(90deg, rgba(15,23,42,0.78) 0%, rgba(15,23,42,0.18) 100%)',
            display: 'flex',
            alignItems: 'flex-end',
            padding: 28,
          }}
        >
          <span
            style={{
              fontFamily,
              fontSize: 42,
              fontWeight: 900,
              color: COR.branco,
              textShadow: '0 4px 16px rgba(0,0,0,0.8)',
            }}
          >
            Equipe alinhada no mesmo lugar
          </span>
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 590,
          left: 60,
          right: 60,
          background: COR.card,
          border: `2px solid ${COR.marca}`,
          borderRadius: 28,
          padding: '32px 34px',
          boxShadow: '0 22px 50px rgba(0,0,0,0.6)',
          opacity: fichaEnt,
          transform: `translateY(${interpolate(fichaEnt, [0, 1], [50, 0])}px)`,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 28,
            paddingBottom: 20,
            borderBottom: '1.5px solid rgba(255,255,255,0.14)',
          }}
        >
          <span
            style={{
              fontFamily,
              fontSize: 40,
              fontWeight: 900,
              color: COR.branco,
            }}
          >
            Ficha do Cliente
          </span>
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: COR.branco,
              background: COR.marca,
              padding: '8px 20px',
              borderRadius: 14,
            }}
          >
            CRM + IA
          </span>
        </div>

        <div style={{position: 'relative', paddingLeft: 44, display: 'flex', flexDirection: 'column', gap: 26}}>
          <div
            style={{
              position: 'absolute',
              left: 14,
              top: 12,
              width: 6,
              height: `${linhaH}%`,
              maxHeight: '88%',
              borderRadius: 99,
              background: COR.marca,
            }}
          />

          {marcos.map((m, idx) => (
            <div
              key={idx}
              style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '22px 26px',
                borderRadius: 20,
                background: 'rgba(255,255,255,0.06)',
                border: '1.5px solid rgba(56,189,248,0.28)',
                opacity: m.anim,
                transform: `translateX(${interpolate(m.anim, [0, 1], [40, 0])}px)`,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: -40,
                  width: 24,
                  height: 24,
                  borderRadius: 99,
                  background: COR.marcaClara,
                  border: `4px solid ${COR.fundo}`,
                }}
              />
              <span
                style={{
                  fontFamily,
                  fontSize: 36,
                  fontWeight: 800,
                  color: COR.branco,
                }}
              >
                {m.titulo}
              </span>
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 700,
                  color: COR.marcaClara,
                }}
              >
                {m.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Cena4Cartao: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const ent = interpolate(frame, [0, 10], [0, 1], {extrapolateRight: 'clamp'});
  const bgScale = interpolate(frame, [0, durationInFrames], [1.06, 1.24], {
    extrapolateRight: 'clamp',
  });
  const logoFloat = Math.sin(frame * 0.14) * 10;
  const btnPulse = 1 + 0.045 * Math.sin(frame * 0.22);
  const brilhoBtn = interpolate(frame % 55, [0, 55], [-220, 820]);

  const cardSpring = spring({frame, fps, config: {damping: 15, stiffness: 160}});

  return (
    <AbsoluteFill style={{backgroundColor: COR.fundo, overflow: 'hidden', opacity: ent}}>
      <Img
        src={staticFile('img_4.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'blur(16px)',
          transform: `scale(${bgScale})`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 40%, rgba(2,132,199,0.28) 0%, rgba(15,23,42,0.90) 68%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 320,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 34,
          transform: `scale(${interpolate(cardSpring, [0, 1], [0.9, 1])})`,
        }}
      >
        <div
          style={{
            width: 120,
            height: 120,
            borderRadius: 32,
            background: COR.marca,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 20px 50px rgba(2,132,199,0.55)',
            transform: `translateY(${logoFloat}px)`,
          }}
        >
          <IconShield size={64} color={COR.branco} />
        </div>

        <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
          <div
            style={{
              fontFamily,
              fontSize: 82,
              fontWeight: 900,
              color: COR.branco,
              letterSpacing: 1,
              lineHeight: 1.05,
            }}
          >
            {briefingData.marca}
          </div>
          <div
            style={{
              fontFamily,
              fontSize: 42,
              fontWeight: 800,
              color: COR.marcaClara,
            }}
          >
            {briefingData.produto}
          </div>
        </div>

        <div
          style={{
            fontFamily,
            fontSize: 38,
            fontWeight: 600,
            color: COR.textoSec,
            lineHeight: 1.35,
            maxWidth: 880,
            textWrap: 'balance',
          }}
        >
          Atendimento, tickets e histórico de cada cliente em um só lugar.
        </div>

        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            marginTop: 14,
            padding: '28px 56px',
            borderRadius: 999,
            background: COR.marca,
            border: `3px solid ${COR.marcaClara}`,
            boxShadow: '0 18px 46px rgba(2,132,199,0.65)',
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            transform: `scale(${btnPulse})`,
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              width: 140,
              left: brilhoBtn,
              background:
                'linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)',
              transform: 'skewX(-20deg)',
            }}
          />
          <IconSend size={38} color={COR.branco} />
          <span
            style={{
              fontFamily,
              fontSize: 42,
              fontWeight: 900,
              color: COR.branco,
              textTransform: 'uppercase',
              letterSpacing: 1.2,
            }}
          >
            {briefingData.convite}
          </span>
        </div>

        <div
          style={{
            fontFamily,
            fontSize: 46,
            fontWeight: 800,
            color: COR.branco,
            padding: '12px 32px',
            borderRadius: 18,
            background: 'rgba(15,23,42,0.75)',
            border: '1.5px solid rgba(255,255,255,0.22)',
          }}
        >
          {briefingData.arroba}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const BarraProgresso: React.FC = () => {
  const frame = useCurrentFrame();
  const pct = (frame / TOTAL_FRAMES) * 100;
  return (
    <div
      style={{
        position: 'absolute',
        top: 150,
        left: 60,
        right: 60,
        height: 8,
        borderRadius: 99,
        background: 'rgba(255,255,255,0.18)',
        overflow: 'hidden',
        zIndex: 100,
      }}
    >
      <div
        style={{
          height: '100%',
          width: `${pct}%`,
          background: COR.marcaClara,
          borderRadius: 99,
        }}
      />
    </div>
  );
};

const VideoPrincipal: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const palavrasKaraoke: PalavraK[] = useMemo(() => {
    const filtradas = briefingData.palavras.filter((w) => w.cena !== 4);
    return filtradas.map((w, idx) => {
      const prev = idx > 0 ? filtradas[idx - 1] : null;
      const next = idx + 1 < filtradas.length ? filtradas[idx + 1] : null;
      const isUltimaCena3 = next === null;
      return {
        p: w.p,
        ini: w.ini,
        fim: w.fim,
        quebraAntes: prev ? prev.cena !== w.cena : false,
        quebraApos: next ? next.cena !== w.cena : false,
        fimBloco: isUltimaCena3 ? 27.95 : undefined,
      };
    });
  }, []);

  const volumeTrilha = (f: number) => {
    const sec = f / fps;
    const fadeIn = interpolate(sec, [0, 0.8], [0, 1], {extrapolateRight: 'clamp'});
    const fadeOut = interpolate(sec, [DURACAO_S - 1.0, DURACAO_S], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const temFala = briefingData.palavras.some((w) => sec >= w.ini - 0.15 && sec <= w.fim + 0.15);
    return (temFala ? 0.1 : 0.22) * fadeIn * fadeOut;
  };

  const c0 = briefingData.cenas[0];
  const c1 = briefingData.cenas[1];
  const c2 = briefingData.cenas[2];
  const c3 = briefingData.cenas[3];
  const c4 = briefingData.cenas[4];

  return (
    <AbsoluteFill style={{backgroundColor: COR.fundo}}>
      <Audio src={staticFile('narracao.mp3')} />
      <Audio src={staticFile('trilha.mp3')} volume={volumeTrilha} />

      <Sequence from={toF(c0.ini)} durationInFrames={toF(c0.fim - c0.ini)}>
        <Cena0Pergunta />
      </Sequence>

      <Sequence from={toF(c1.ini)} durationInFrames={toF(c1.fim - c1.ini)}>
        <Cena1Problema />
      </Sequence>

      <Sequence from={toF(c2.ini)} durationInFrames={toF(c2.fim - c2.ini)}>
        <Cena2ComoFunciona />
      </Sequence>

      <Sequence from={toF(c3.ini)} durationInFrames={toF(c3.fim - c3.ini)}>
        <Cena3Resultado />
      </Sequence>

      <Sequence from={toF(c4.ini)} durationInFrames={TOTAL_FRAMES - toF(c4.ini)}>
        <Cena4Cartao />
      </Sequence>

      <BarraProgresso />

      {t < c4.ini && (
        <Karaoke
          palavras={palavrasKaraoke}
          fontFamily={fontFamily}
          destaque={COR.marcaClara}
          textoDestaque={COR.fundo}
          tamanho={46}
          base={360}
        />
      )}
    </AbsoluteFill>
  );
};

export const Raiz: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={VideoPrincipal}
      fps={FPS}
      width={1080}
      height={1920}
      durationInFrames={TOTAL_FRAMES}
    />
  );
};
