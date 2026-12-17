import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Composition,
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
import briefing from '../../../trabalhos/inovareagenda_20261214_173530/public/briefing.json';

const {fontFamily} = loadFont('normal', {
  weights: ['500', '600', '700', '800', '900'],
  subsets: ['latin'],
});

const FPS = 30;
const DURACAO_S = briefing.duracao_s;
const TOTAL_FRAMES = Math.ceil(DURACAO_S * FPS);

const COR_MARCA = briefing.cores.marca;
const COR_APOIO = briefing.cores.apoio;
const COR_TEXTO_MARCA = briefing.cores.texto_sobre_marca;

const QUEBRAS_CENA2 = new Set(['responde', 'ao', 'no', 'confirma', 'e', 'sem']);

const PALAVRAS_KARAOKE: PalavraK[] = briefing.palavras
  .filter((w) => w.cena !== 4)
  .map((w, idx, arr) => {
    const prev = idx > 0 ? arr[idx - 1] : null;
    const next = idx + 1 < arr.length ? arr[idx + 1] : null;
    const quebraCena2 = w.cena === 2 && QUEBRAS_CENA2.has(w.p.toLowerCase());
    return {
      p: w.p,
      ini: w.ini,
      fim: w.fim,
      quebraAntes: (prev ? prev.cena !== w.cena : false) || quebraCena2,
      quebraApos: next ? next.cena !== w.cena : false,
      fimBloco: next && next.cena !== w.cena ? Math.min(w.fim + 0.35, next.ini - 0.08) : undefined,
    };
  });

const sec = (s: number) => Math.round(s * FPS);

// ==================== CENA 0: PERGUNTA (0.0s - 4.88s) ====================
const Cena0: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const bgScale = interpolate(frame, [0, 18, 147], [1.0, 1.11, 1.22], {extrapolateRight: 'clamp'});
  const bgX = interpolate(frame, [0, 147], [0, -48], {extrapolateRight: 'clamp'});

  const cardSpring = spring({frame, fps, config: {damping: 13, stiffness: 260}});
  const cardY = interpolate(cardSpring, [0, 1], [50, 0]);
  const cardScale = interpolate(cardSpring, [0, 1], [0.9, 1]);
  const cardOp = interpolate(frame, [0, 6], [0, 1], {extrapolateRight: 'clamp'});

  const alertPulse = 0.65 + Math.sin(frame * 0.35) * 0.35;
  const urgencyGlow = interpolate(t, [0.65, 1.0, 1.8], [0, 0.32, 0.16], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const highlightW = interpolate(t, [0.62, 0.98], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const desistePop = spring({
    frame: Math.max(0, frame - sec(0.65)),
    fps,
    config: {damping: 11, stiffness: 250},
  });
  const desisteScale = t >= 0.65 ? interpolate(desistePop, [0, 0.5, 1], [1, 1.1, 1.04]) : 1;

  const linha2Spring = spring({
    frame: Math.max(0, frame - sec(1.05)),
    fps,
    config: {damping: 14, stiffness: 210},
  });

  const linha3Spring = spring({
    frame: Math.max(0, frame - sec(1.85)),
    fps,
    config: {damping: 14, stiffness: 210},
  });

  const seloSpring = spring({
    frame: Math.max(0, frame - sec(2.65)),
    fps,
    config: {damping: 13, stiffness: 180},
  });
  const seloScale = interpolate(seloSpring, [0, 1], [0.82, 1]);
  const seloPulse = 1 + Math.sin(frame * 0.24) * 0.028;

  return (
    <AbsoluteFill style={{backgroundColor: COR_APOIO, overflow: 'hidden'}}>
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
            'linear-gradient(180deg, rgba(18,18,22,0.84) 0%, rgba(31,41,55,0.78) 55%, rgba(18,18,22,0.94) 100%)',
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 35%, rgba(239,68,68,${urgencyGlow}) 0%, rgba(239,68,68,0) 68%)`,
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 230,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 30,
          opacity: cardOp,
          transform: `translateY(${cardY}px) scale(${cardScale})`,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              backgroundColor: 'rgba(239, 68, 68, 0.22)',
              border: '2.5px solid #EF4444',
              borderRadius: 999,
              padding: '10px 24px',
            }}
          >
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: 99,
                backgroundColor: '#EF4444',
                opacity: alertPulse,
                boxShadow: '0 0 18px #EF4444',
              }}
            />
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 900,
                color: '#FECACA',
                letterSpacing: 1.2,
                textTransform: 'uppercase',
              }}
            >
              SEM RESPOSTA
            </span>
          </div>

          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: COR_MARCA,
              letterSpacing: 2,
              textTransform: 'uppercase',
            }}
          >
            AGENDA IA
          </span>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(17, 24, 39, 0.88)',
            border: `3.5px solid ${t >= 0.65 ? '#EF4444' : COR_MARCA}`,
            borderRadius: 32,
            padding: '38px 34px',
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
            boxShadow:
              t >= 0.65
                ? '0 22px 54px rgba(239, 68, 68, 0.32)'
                : '0 20px 48px rgba(0, 0, 0, 0.5)',
          }}
        >
          <div
            style={{
              fontFamily,
              fontSize: 74,
              fontWeight: 900,
              lineHeight: 1.08,
              color: '#FFFFFF',
              letterSpacing: -1.5,
              textWrap: 'balance',
            }}
          >
            Cliente{' '}
            <span
              style={{
                position: 'relative',
                display: 'inline-block',
                padding: '2px 20px',
                color: '#FFFFFF',
                transform: `scale(${desisteScale})`,
                zIndex: 1,
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 4,
                  bottom: 4,
                  width: `${highlightW}%`,
                  backgroundColor: '#EF4444',
                  borderRadius: 14,
                  boxShadow: highlightW > 50 ? '0 8px 26px rgba(239, 68, 68, 0.55)' : 'none',
                  zIndex: -1,
                }}
              />
              desiste
            </span>
          </div>

          <div
            style={{
              fontFamily,
              fontSize: 62,
              fontWeight: 800,
              lineHeight: 1.12,
              color: '#F3F4F6',
              opacity: linha2Spring,
              transform: `translateY(${interpolate(linha2Spring, [0, 1], [28, 0])}px)`,
              textWrap: 'balance',
            }}
          >
            porque você não consegue
          </div>

          <div
            style={{
              fontFamily,
              fontSize: 62,
              fontWeight: 900,
              lineHeight: 1.12,
              color: COR_MARCA,
              opacity: linha3Spring,
              transform: `translateY(${interpolate(linha3Spring, [0, 1], [28, 0])}px)`,
              textWrap: 'balance',
            }}
          >
            responder a tempo?
          </div>
        </div>

        <div
          style={{
            marginTop: 10,
            alignSelf: 'flex-start',
            opacity: seloSpring,
            transform: `scale(${seloScale * seloPulse})`,
            backgroundColor: 'rgba(18, 18, 22, 0.92)',
            border: `3px solid ${COR_MARCA}`,
            borderRadius: 24,
            padding: '20px 32px',
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            boxShadow: '0 16px 40px rgba(0,0,0,0.55)',
          }}
        >
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke={COR_MARCA} strokeWidth="2.5" />
            <path d="M12 6v6l4 2" stroke={COR_MARCA} strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <span
            style={{
              fontFamily,
              fontSize: 38,
              fontWeight: 800,
              color: '#FFFFFF',
            }}
          >
            {briefing.gancho_tela}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== CENA 1: O PROBLEMA (4.53s - 12.25s) ====================
const NOTIFS = [
  {
    iniciais: 'MS',
    nome: 'Mariana S.',
    msg: 'Oi, tem horário hoje à tarde?',
    entraS: 0.45,
    perdeS: 4.7,
  },
  {
    iniciais: 'CE',
    nome: 'Carlos Eduardo',
    msg: 'Quero agendar para sexta!',
    entraS: 1.05,
    perdeS: 5.05,
  },
  {
    iniciais: 'FL',
    nome: 'Fernanda Lima',
    msg: 'Alguém consegue me responder?',
    entraS: 1.65,
    perdeS: 5.4,
  },
  {
    iniciais: 'RA',
    nome: 'Rafael Alves',
    msg: 'Ainda tem vaga hoje?',
    entraS: 2.25,
    perdeS: 5.75,
  },
];

const Cena1: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const enterX = interpolate(frame, [0, 9], [1080, 0], {extrapolateRight: 'clamp'});

  const bgScale =
    interpolate(frame, [0, 232], [1.03, 1.22], {extrapolateRight: 'clamp'}) +
    Math.sin(frame * 0.05) * 0.015;
  const bgX = interpolate(frame, [0, 232], [-18, 28], {extrapolateRight: 'clamp'});
  const bgY = interpolate(frame, [0, 232], [10, -52], {extrapolateRight: 'clamp'});

  const respSpring = spring({
    frame: Math.max(0, frame - sec(3.1)),
    fps,
    config: {damping: 15, stiffness: 200},
  });
  const caosAtivo = t >= 4.7;
  const dotPulse = 0.55 + Math.sin(frame * 0.35) * 0.45;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COR_APOIO,
        transform: `translateX(${enterX}px)`,
        overflow: 'hidden',
      }}
    >
      <Img
        src={staticFile('img_1.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${bgScale}) translate(${bgX}px, ${bgY}px)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(18,18,22,0.84) 0%, rgba(31,41,55,0.74) 55%, rgba(18,18,22,0.92) 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 200,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div
            style={{
              backgroundColor: COR_MARCA,
              color: COR_TEXTO_MARCA,
              fontFamily,
              fontSize: 34,
              fontWeight: 900,
              padding: '10px 26px',
              borderRadius: 14,
              textTransform: 'uppercase',
            }}
          >
            O PROBLEMA
          </div>
          <div
            style={{
              backgroundColor: 'rgba(18, 18, 22, 0.88)',
              border: '2px solid rgba(255,255,255,0.28)',
              color: '#E5E7EB',
              fontFamily,
              fontSize: 32,
              fontWeight: 700,
              padding: '8px 22px',
              borderRadius: 12,
            }}
          >
            Simulação
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: 'rgba(17, 24, 39, 0.92)',
            border: `2.5px solid ${caosAtivo ? '#EF4444' : '#22C55E'}`,
            borderRadius: 20,
            padding: '16px 24px',
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <div
              style={{
                width: 18,
                height: 18,
                borderRadius: 99,
                backgroundColor: caosAtivo ? '#EF4444' : '#22C55E',
                opacity: dotPulse,
                boxShadow: `0 0 16px ${caosAtivo ? '#EF4444' : '#22C55E'}`,
              }}
            />
            <span
              style={{
                fontFamily,
                fontSize: 36,
                fontWeight: 900,
                color: '#FFFFFF',
              }}
            >
              WhatsApp • Sexta à tarde
            </span>
          </div>
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: caosAtivo ? '#FCA5A5' : '#86EFAC',
            }}
          >
            {caosAtivo ? 'LOTADO' : 'CHEGANDO'}
          </span>
        </div>

        <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
          {NOTIFS.map((item, idx) => {
            const sp = spring({
              frame: Math.max(0, frame - sec(item.entraS)),
              fps,
              config: {damping: 13, stiffness: 250},
            });
            const perdeu = t >= item.perdeS;
            const perdeuSp = spring({
              frame: Math.max(0, frame - sec(item.perdeS)),
              fps,
              config: {damping: 12, stiffness: 240},
            });
            const shakeX =
              perdeu && t - item.perdeS < 0.35 ? Math.sin((t - item.perdeS) * 55) * 10 : 0;

            return (
              <div
                key={idx}
                style={{
                  opacity: sp,
                  transform: `translateX(${interpolate(sp, [0, 1], [150, 0]) + shakeX}px) scale(${
                    perdeu ? interpolate(perdeuSp, [0, 1], [1.03, 0.97]) : interpolate(sp, [0, 1], [0.9, 1])
                  })`,
                  backgroundColor: perdeu ? 'rgba(69, 10, 10, 0.94)' : 'rgba(17, 24, 39, 0.95)',
                  border: `3px solid ${perdeu ? '#EF4444' : 'rgba(34, 197, 94, 0.65)'}`,
                  borderRadius: 22,
                  padding: '18px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                  boxShadow: perdeu
                    ? '0 14px 32px rgba(239, 68, 68, 0.32)'
                    : '0 14px 32px rgba(0,0,0,0.45)',
                }}
              >
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 99,
                    backgroundColor: perdeu ? '#EF4444' : '#22C55E',
                    color: '#FFFFFF',
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 900,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {item.iniciais}
                </div>
                <div style={{display: 'flex', flexDirection: 'column', gap: 6, flex: 1}}>
                  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                    <span
                      style={{
                        fontFamily,
                        fontSize: 34,
                        fontWeight: 800,
                        color: '#FFFFFF',
                      }}
                    >
                      {item.nome}
                    </span>
                    <span
                      style={{
                        fontFamily,
                        fontSize: 32,
                        fontWeight: 800,
                        color: perdeu ? '#FCA5A5' : COR_MARCA,
                        backgroundColor: perdeu ? 'rgba(239,68,68,0.24)' : 'rgba(245,158,11,0.18)',
                        padding: '4px 14px',
                        borderRadius: 10,
                      }}
                    >
                      {perdeu ? 'Foi embora' : 'Aguardando'}
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 600,
                      color: perdeu ? '#FECACA' : '#E5E7EB',
                    }}
                  >
                    {item.msg}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            opacity: respSpring,
            transform: `translateY(${interpolate(respSpring, [0, 1], [24, 0])}px)`,
            backgroundColor: 'rgba(18, 18, 22, 0.94)',
            borderLeft: `8px solid ${caosAtivo ? '#EF4444' : COR_MARCA}`,
            borderRadius: 18,
            padding: '18px 26px',
            fontFamily,
            fontSize: 36,
            fontWeight: 800,
            color: '#FFFFFF',
          }}
        >
          {caosAtivo ? '1 respondido — 3 já desistiram' : 'Respondendo 1 cliente por vez...'}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== CENA 2: COMO FUNCIONA (11.90s - 21.72s) ====================
const PASSOS = [
  {
    num: '01',
    titulo: 'Responde todos ao mesmo tempo',
    sub: 'Direto no WhatsApp',
    entraS: 1.5,
  },
  {
    num: '02',
    titulo: 'Confirma cada horário',
    sub: 'Atendimento automático 24h',
    entraS: 4.9,
  },
  {
    num: '03',
    titulo: 'Marca sozinha, sem conflito',
    sub: 'Sem duplo agendamento',
    entraS: 6.3,
  },
];

const PARTICULAS_CENA2 = [
  {x: 90, yBase: 1450, size: 14, speed: 3.2, phase: 0.2},
  {x: 220, yBase: 1620, size: 10, speed: 2.6, phase: 1.1},
  {x: 380, yBase: 1500, size: 16, speed: 3.8, phase: 2.0},
  {x: 560, yBase: 1680, size: 12, speed: 2.9, phase: 0.7},
  {x: 740, yBase: 1520, size: 18, speed: 3.5, phase: 1.8},
  {x: 910, yBase: 1600, size: 12, speed: 3.1, phase: 2.6},
  {x: 980, yBase: 1420, size: 14, speed: 2.7, phase: 0.5},
  {x: 150, yBase: 980, size: 10, speed: 2.3, phase: 1.4},
  {x: 860, yBase: 920, size: 12, speed: 2.8, phase: 2.2},
];

const Cena2: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const enterScale = interpolate(frame, [0, 9], [1.14, 1], {extrapolateRight: 'clamp'});
  const enterOp = interpolate(frame, [0, 8], [0, 1], {extrapolateRight: 'clamp'});
  const vidScale = interpolate(frame, [0, 295], [1.0, 1.1], {extrapolateRight: 'clamp'});
  const wipeX = interpolate(frame, [0, 16], [-320, 1380], {extrapolateRight: 'clamp'});
  const wipeOp = interpolate(frame, [0, 8, 16], [0, 0.55, 0], {extrapolateRight: 'clamp'});

  const barPct = interpolate(t, [2.0, 7.2], [8, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COR_APOIO,
        opacity: enterOp,
        transform: `scale(${enterScale})`,
        overflow: 'hidden',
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
            'linear-gradient(180deg, rgba(18,18,22,0.88) 0%, rgba(31,41,55,0.66) 48%, rgba(18,18,22,0.92) 100%)',
        }}
      />
      <AbsoluteFill style={{pointerEvents: 'none'}}>
        {PARTICULAS_CENA2.map((p, i) => {
          const py = ((p.yBase - frame * p.speed) % 1700 + 1700) % 1700;
          const px = p.x + Math.sin(frame * 0.06 + p.phase) * 26;
          const op = 0.25 + Math.sin(frame * 0.1 + p.phase) * 0.2;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: px,
                top: py,
                width: p.size,
                height: p.size,
                borderRadius: 999,
                backgroundColor: COR_MARCA,
                opacity: op,
                boxShadow: `0 0 ${p.size * 1.8}px ${COR_MARCA}`,
              }}
            />
          );
        })}
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: wipeX,
            width: 240,
            opacity: wipeOp,
            background:
              'linear-gradient(90deg, rgba(245,158,11,0) 0%, rgba(245,158,11,0.55) 50%, rgba(245,158,11,0) 100%)',
            transform: 'skewX(-16deg)',
          }}
        />
      </AbsoluteFill>

      <div
        style={{
          position: 'absolute',
          top: 210,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <div
            style={{
              backgroundColor: COR_MARCA,
              color: COR_TEXTO_MARCA,
              fontFamily,
              fontSize: 34,
              fontWeight: 900,
              padding: '10px 26px',
              borderRadius: 14,
              textTransform: 'uppercase',
            }}
          >
            COMO FUNCIONA
          </div>
        </div>

        <div
          style={{
            fontFamily,
            fontSize: 58,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.1,
            textWrap: 'balance',
          }}
        >
          A Agenda IA faz tudo no WhatsApp
        </div>

        <div style={{display: 'flex', gap: 24, marginTop: 18}}>
          <div
            style={{
              width: 12,
              borderRadius: 99,
              backgroundColor: 'rgba(255,255,255,0.2)',
              overflow: 'hidden',
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: '100%',
                height: `${barPct}%`,
                backgroundColor: COR_MARCA,
                borderRadius: 99,
              }}
            />
          </div>

          <div style={{display: 'flex', flexDirection: 'column', gap: 24, flex: 1}}>
            {PASSOS.map((passo, idx) => {
              const ativo = t >= passo.entraS;
              const proxEntra = idx + 1 < PASSOS.length ? PASSOS[idx + 1].entraS : 999;
              const emFoco = ativo && t < proxEntra;
              const concluido = ativo && t >= proxEntra;
              const sp = spring({
                frame: Math.max(0, frame - sec(passo.entraS)),
                fps,
                config: {damping: 14, stiffness: 175},
              });
              const cardScale = !ativo
                ? 0.86
                : emFoco
                  ? interpolate(sp, [0, 1], [0.88, 1.03])
                  : 0.98;

              return (
                <div
                  key={idx}
                  style={{
                    opacity: ativo ? (concluido ? 0.86 : sp) : 0,
                    transform: `translateX(${ativo ? interpolate(sp, [0, 1], [70, 0]) : 70}px) scale(${cardScale})`,
                    backgroundColor: emFoco
                      ? 'rgba(17, 24, 39, 0.96)'
                      : 'rgba(17, 24, 39, 0.82)',
                    border: `3.5px solid ${emFoco ? COR_MARCA : concluido ? 'rgba(34, 197, 94, 0.65)' : 'rgba(255,255,255,0.18)'}`,
                    borderRadius: 24,
                    padding: '24px 28px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 22,
                    boxShadow: emFoco
                      ? '0 18px 42px rgba(245, 158, 11, 0.28)'
                      : '0 10px 24px rgba(0,0,0,0.4)',
                  }}
                >
                  <div
                    style={{
                      width: 68,
                      height: 68,
                      borderRadius: 18,
                      backgroundColor: emFoco
                        ? COR_MARCA
                        : concluido
                          ? '#22C55E'
                          : 'rgba(255,255,255,0.12)',
                      color: COR_TEXTO_MARCA,
                      fontFamily,
                      fontSize: 34,
                      fontWeight: 900,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {concluido ? '✓' : passo.num}
                  </div>
                  <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
                    <span
                      style={{
                        fontFamily,
                        fontSize: 38,
                        fontWeight: 800,
                        color: '#FFFFFF',
                        lineHeight: 1.15,
                      }}
                    >
                      {passo.titulo}
                    </span>
                    <span
                      style={{
                        fontFamily,
                        fontSize: 32,
                        fontWeight: 600,
                        color: emFoco ? COR_MARCA : concluido ? '#86EFAC' : '#9CA3AF',
                      }}
                    >
                      {passo.sub}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== CENA 3: O RESULTADO (21.37s - 29.04s) ====================
const BENEFICIOS = [
  {texto: 'Ninguém fica sem resposta', entraS: 2.2},
  {texto: 'Agenda sempre organizada', entraS: 3.8},
  {texto: 'Você atende em paz', entraS: 5.4},
];

const Cena3: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const enterY = interpolate(frame, [0, 9], [160, 0], {extrapolateRight: 'clamp'});
  const enterOp = interpolate(frame, [0, 8], [0, 1], {extrapolateRight: 'clamp'});
  const imgScale = interpolate(frame, [0, 230], [1.02, 1.16], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COR_APOIO,
        opacity: enterOp,
        transform: `translateY(${enterY}px)`,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: -120,
          right: -120,
          width: 520,
          height: 520,
          borderRadius: 999,
          background: 'radial-gradient(circle, rgba(245,158,11,0.18) 0%, rgba(31,41,55,0) 70%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 205,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <div
            style={{
              backgroundColor: COR_MARCA,
              color: COR_TEXTO_MARCA,
              fontFamily,
              fontSize: 34,
              fontWeight: 900,
              padding: '10px 26px',
              borderRadius: 14,
              textTransform: 'uppercase',
            }}
          >
            O RESULTADO
          </div>
        </div>

        <div
          style={{
            position: 'relative',
            width: '100%',
            height: 390,
            borderRadius: 32,
            overflow: 'hidden',
            border: `3px solid ${COR_MARCA}`,
            boxShadow: '0 20px 44px rgba(0,0,0,0.45)',
          }}
        >
          <Img
            src={staticFile('img_3.jpg')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${imgScale})`,
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(18,18,22,0.15) 0%, rgba(18,18,22,0.88) 100%)',
              display: 'flex',
              alignItems: 'flex-end',
              padding: 28,
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 50,
                fontWeight: 900,
                color: '#FFFFFF',
                lineHeight: 1.12,
                textWrap: 'balance',
              }}
            >
              Hoje o pico não assusta
            </span>
          </div>
        </div>

        <div style={{display: 'flex', flexDirection: 'column', gap: 22, marginTop: 8}}>
          {BENEFICIOS.map((b, idx) => {
            const ativo = t >= b.entraS;
            const sp = spring({
              frame: Math.max(0, frame - sec(b.entraS)),
              fps,
              config: {damping: 13, stiffness: 185},
            });
            const checkDash = ativo ? interpolate(sp, [0, 1], [28, 0]) : 28;
            const popScale = ativo ? interpolate(sp, [0, 0.5, 1], [0.96, 1.03, 1]) : 0.98;

            return (
              <div
                key={idx}
                style={{
                  opacity: ativo ? 1 : 0.65,
                  transform: `scale(${popScale})`,
                  backgroundColor: ativo ? 'rgba(17, 24, 39, 0.96)' : 'rgba(17, 24, 39, 0.68)',
                  border: `3.5px solid ${ativo ? COR_MARCA : 'rgba(255,255,255,0.22)'}`,
                  borderRadius: 24,
                  padding: '24px 28px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 22,
                  boxShadow: ativo ? '0 14px 34px rgba(245, 158, 11, 0.22)' : 'none',
                }}
              >
                <div
                  style={{
                    width: 62,
                    height: 62,
                    borderRadius: 99,
                    backgroundColor: ativo ? '#22C55E' : 'transparent',
                    border: `3.5px solid ${ativo ? '#22C55E' : 'rgba(255,255,255,0.38)'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    transform: `scale(${ativo ? interpolate(sp, [0, 0.6, 1], [0.5, 1.15, 1]) : 0.95})`,
                    boxShadow: ativo ? '0 0 22px rgba(34, 197, 94, 0.55)' : 'none',
                  }}
                >
                  {ativo && (
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M5 13l4 4L19 7"
                        stroke="#FFFFFF"
                        strokeWidth="3.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeDasharray="28"
                        strokeDashoffset={checkDash}
                      />
                    </svg>
                  )}
                </div>
                <span
                  style={{
                    fontFamily,
                    fontSize: 40,
                    fontWeight: 800,
                    color: ativo ? '#FFFFFF' : '#9CA3AF',
                  }}
                >
                  {b.texto}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== CENA 4: CARTÃO FINAL (28.69s - 32.63s) ====================
const Cena4: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const enterOp = interpolate(frame, [0, 9], [0, 1], {extrapolateRight: 'clamp'});
  const bgScale = interpolate(frame, [0, 118], [1.06, 1.2], {extrapolateRight: 'clamp'});

  const logoSp = spring({frame, fps, config: {damping: 14, stiffness: 150}});
  const floatY = Math.sin(frame * 0.14) * 10;

  const btnSp = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: {damping: 13, stiffness: 160},
  });
  const btnPulse = 1 + Math.sin(frame * 0.24) * 0.045;
  const shineX = interpolate(frame % 55, [0, 54], [-220, 920]);

  return (
    <AbsoluteFill style={{backgroundColor: COR_APOIO, opacity: enterOp, overflow: 'hidden'}}>
      <Img
        src={staticFile('img_4.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'blur(14px)',
          transform: `scale(${bgScale})`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(18,18,22,0.84) 0%, rgba(31,41,55,0.88) 50%, rgba(18,18,22,0.95) 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 340,
          bottom: 360,
          left: 64,
          right: 64,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 38,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: 136,
            height: 136,
            borderRadius: 36,
            backgroundColor: COR_MARCA,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${logoSp}) translateY(${floatY}px)`,
            boxShadow: '0 20px 50px rgba(245, 158, 11, 0.42)',
          }}
        >
          <svg width="72" height="72" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="5" width="18" height="16" rx="3" stroke={COR_TEXTO_MARCA} strokeWidth="2.5" />
            <path d="M3 10h18M8 3v4M16 3v4" stroke={COR_TEXTO_MARCA} strokeWidth="2.5" strokeLinecap="round" />
            <path
              d="M9 15l2 2 4-4"
              stroke={COR_TEXTO_MARCA}
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
            opacity: logoSp,
          }}
        >
          <span
            style={{
              fontFamily,
              fontSize: 72,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: -1,
              lineHeight: 1.05,
            }}
          >
            {briefing.marca}
          </span>
          <span
            style={{
              fontFamily,
              fontSize: 38,
              fontWeight: 800,
              color: COR_MARCA,
              textTransform: 'uppercase',
              letterSpacing: 3,
            }}
          >
            {briefing.produto}
          </span>
        </div>

        <div
          style={{
            fontFamily,
            fontSize: 40,
            fontWeight: 600,
            color: '#E5E7EB',
            lineHeight: 1.3,
            maxWidth: 860,
            textWrap: 'balance',
          }}
        >
          Agendamentos automáticos 24h direto no WhatsApp
        </div>

        <div
          style={{
            backgroundColor: 'rgba(245, 158, 11, 0.16)',
            border: `2.5px solid ${COR_MARCA}`,
            borderRadius: 18,
            padding: '14px 32px',
            fontFamily,
            fontSize: 34,
            fontWeight: 800,
            color: '#FDE68A',
          }}
        >
          A partir de R$ 199/mês • Sem duplo agendamento
        </div>

        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: COR_MARCA,
            color: COR_TEXTO_MARCA,
            fontFamily,
            fontSize: 46,
            fontWeight: 900,
            padding: '28px 64px',
            borderRadius: 999,
            textTransform: 'uppercase',
            letterSpacing: 1.5,
            transform: `scale(${btnSp * btnPulse})`,
            boxShadow: '0 18px 45px rgba(245, 158, 11, 0.45)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: shineX,
              width: 140,
              background:
                'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.45) 50%, rgba(255,255,255,0) 100%)',
              transform: 'skewX(-20deg)',
            }}
          />
          {briefing.convite}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            backgroundColor: '#111827',
            border: `3px solid ${COR_MARCA}`,
            borderRadius: 24,
            padding: '18px 36px',
            boxShadow: '0 14px 36px rgba(0, 0, 0, 0.55)',
          }}
        >
          <svg width="46" height="46" viewBox="0 0 24 24" fill="none">
            <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke={COR_MARCA} strokeWidth="2.4" />
            <circle cx="12" cy="12" r="4.5" stroke={COR_MARCA} strokeWidth="2.4" />
            <circle cx="17.5" cy="6.5" r="1.4" fill={COR_MARCA} />
          </svg>
          <span
            style={{
              fontFamily,
              fontSize: 44,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: 0.5,
            }}
          >
            {briefing.arroba}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== COMPOSIÇÃO PRINCIPAL ====================
const VideoPrincipal: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const progresso = Math.min(100, Math.max(0, (frame / TOTAL_FRAMES) * 100));

  const trilhaVolume = (f: number) => {
    const secAtual = f / fps;
    const fadeIn = interpolate(f, [0, 20], [0, 1], {extrapolateRight: 'clamp'});
    const fadeOut = interpolate(f, [TOTAL_FRAMES - 30, TOTAL_FRAMES], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const temFala = briefing.palavras.some((w) => secAtual >= w.ini - 0.15 && secAtual <= w.fim + 0.15);
    const baseVol = temFala ? 0.1 : 0.22;
    return baseVol * fadeIn * fadeOut;
  };

  const c0 = briefing.cenas[0];
  const c1 = briefing.cenas[1];
  const c2 = briefing.cenas[2];
  const c3 = briefing.cenas[3];
  const c4 = briefing.cenas[4];

  const emCartaoFinal = t >= c4.ini;

  return (
    <AbsoluteFill style={{backgroundColor: COR_APOIO}}>
      <Audio src={staticFile('narracao.mp3')} />
      <Audio src={staticFile('trilha.mp3')} volume={trilhaVolume} />

      <Sequence from={sec(c0.ini)} durationInFrames={sec(c0.fim - c0.ini)}>
        <Cena0 />
      </Sequence>

      <Sequence from={sec(c1.ini)} durationInFrames={sec(c1.fim - c1.ini)}>
        <Cena1 />
      </Sequence>

      <Sequence from={sec(c2.ini)} durationInFrames={sec(c2.fim - c2.ini)}>
        <Cena2 />
      </Sequence>

      <Sequence from={sec(c3.ini)} durationInFrames={sec(c3.fim - c3.ini)}>
        <Cena3 />
      </Sequence>

      <Sequence from={sec(c4.ini)} durationInFrames={TOTAL_FRAMES - sec(c4.ini)}>
        <Cena4 />
      </Sequence>

      <div
        style={{
          position: 'absolute',
          top: 155,
          left: 60,
          right: 60,
          height: 8,
          borderRadius: 99,
          backgroundColor: 'rgba(255,255,255,0.22)',
          overflow: 'hidden',
          zIndex: 95,
        }}
      >
        <div
          style={{
            width: `${progresso}%`,
            height: '100%',
            backgroundColor: COR_MARCA,
            borderRadius: 99,
          }}
        />
      </div>

      {!emCartaoFinal && (
        <Karaoke
          palavras={PALAVRAS_KARAOKE}
          fontFamily={fontFamily}
          destaque={t >= 0.7 && t < 1.21 ? '#EF4444' : COR_MARCA}
          textoDestaque={t >= 0.7 && t < 1.21 ? '#FFFFFF' : COR_TEXTO_MARCA}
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
