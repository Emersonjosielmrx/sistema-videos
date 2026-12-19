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
import briefing from '../../../trabalhos/inovaresites_20261217_081915/public/briefing.json';

const {fontFamily} = loadFont('normal', {
  weights: ['500', '700', '800', '900'],
  subsets: ['latin'],
});

const FPS = 30;
const DURACAO_FRAMES = Math.ceil(briefing.duracao_s * FPS);

const COR_MARCA = briefing.cores.marca; // #EC4899
const COR_FUNDO = briefing.cores.fundo_escuro; // #18181B
const COR_TEXTO_MARCA = briefing.cores.texto_sobre_marca; // #FFFFFF

// Prepara palavras para o Karaoke respeitando quebras de cena e removendo cena 4 (cartão final)
const palavrasKaraoke: PalavraK[] = briefing.palavras
  .filter((w) => w.cena < 4)
  .map((w, idx, arr) => {
    const prev = idx > 0 ? arr[idx - 1] : null;
    const next = idx + 1 < arr.length ? arr[idx + 1] : null;
    return {
      p: w.p,
      ini: w.ini,
      fim: w.fim,
      quebraAntes: prev ? prev.cena !== w.cena : false,
      quebraApos: next ? next.cena !== w.cena : true,
      fimBloco: next && next.cena !== w.cena ? Math.min(w.fim + 0.35, next.ini - 0.05) : undefined,
    };
  });

const BarraProgresso: React.FC = () => {
  const frame = useCurrentFrame();
  const progresso = interpolate(frame, [0, DURACAO_FRAMES], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <div
      style={{
        position: 'absolute',
        top: 150,
        left: 60,
        right: 60,
        height: 8,
        borderRadius: 99,
        backgroundColor: 'rgba(255,255,255,0.18)',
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
          boxShadow: `0 0 16px ${COR_MARCA}`,
        }}
      />
    </div>
  );
};

// CENA 0: Pergunta (0.00s - 5.17s) — Composição (a): Texto gigante tela cheia + selo gancho
const Cena0Pergunta: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tAbs = frame / fps;
  const durFrames = Math.ceil(5.17 * fps);

  const zoom = interpolate(frame, [0, durFrames], [1.0, 1.2], {extrapolateRight: 'clamp'});
  const panX = interpolate(frame, [0, durFrames], [-28, 28], {extrapolateRight: 'clamp'});

  const popBadge = spring({frame, fps, config: {damping: 12, stiffness: 180}});
  const popTitulo = spring({frame: Math.max(0, frame - 4), fps, config: {damping: 14, stiffness: 150}});
  const popGancho = spring({frame: Math.max(0, frame - Math.round(2.0 * fps)), fps, config: {damping: 12, stiffness: 140}});

  const destaqueProduto = spring({
    frame: Math.max(0, frame - Math.round(0.95 * fps)),
    fps,
    config: {damping: 14, stiffness: 170},
  });
  const destaqueVender = spring({
    frame: Math.max(0, frame - Math.round(3.25 * fps)),
    fps,
    config: {damping: 12, stiffness: 170},
  });

  const pulsoGancho = 1 + Math.sin(frame * 0.16) * 0.025;
  const linhaProgresso = interpolate(frame, [0, durFrames], [0, 100], {extrapolateRight: 'clamp'});

  const saidaY = interpolate(frame, [durFrames - 10, durFrames], [0, -140], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const saidaOp = interpolate(frame, [durFrames - 10, durFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: COR_FUNDO, opacity: saidaOp, transform: `translateY(${saidaY}px)`}}>
      <Img
        src={staticFile('img_0.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${zoom}) translateX(${panX}px)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(24,24,27,0.88) 0%, rgba(24,24,27,0.72) 50%, rgba(24,24,27,0.92) 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 260 + Math.sin(frame * 0.08) * 40,
          left: 120 + Math.cos(frame * 0.06) * 60,
          width: 780,
          height: 780,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(236,72,153,0.22) 0%, rgba(236,72,153,0) 70%)`,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 210,
          left: 60,
          right: 60,
          bottom: 420,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 44,
        }}
      >
        <div
          style={{
            transform: `scale(${popBadge})`,
            backgroundColor: 'rgba(24,24,27,0.92)',
            border: `2px solid ${COR_MARCA}`,
            borderRadius: 99,
            padding: '14px 34px',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            boxShadow: '0 12px 30px rgba(0,0,0,0.5)',
          }}
        >
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: '50%',
              backgroundColor: COR_MARCA,
              boxShadow: `0 0 14px ${COR_MARCA}`,
            }}
          />
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: 1.5,
              textTransform: 'uppercase',
            }}
          >
            Dúvida de quem lança
          </span>
        </div>

        <div
          style={{
            transform: `scale(${interpolate(popTitulo, [0, 1], [0.88, 1])})`,
            opacity: popTitulo,
            textAlign: 'center',
            padding: '36px 32px',
            borderRadius: 32,
            backgroundColor: 'rgba(24,24,27,0.86)',
            border: '2px solid rgba(255,255,255,0.14)',
            boxShadow: '0 24px 60px rgba(0,0,0,0.65)',
          }}
        >
          <div
            style={{
              fontFamily,
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 1.18,
              color: '#FFFFFF',
              textWrap: 'balance',
            }}
          >
            Vou lançar um{' '}
            <span
              style={{
                display: 'inline-block',
                padding: '2px 16px',
                borderRadius: 14,
                backgroundColor: tAbs >= 0.95 ? COR_MARCA : 'transparent',
                color: '#FFFFFF',
                transform: `scale(${interpolate(destaqueProduto, [0, 1], [1, 1.04])})`,
              }}
            >
              produto novo,
            </span>{' '}
            como apresentar direito para{' '}
            <span
              style={{
                display: 'inline-block',
                padding: '2px 16px',
                borderRadius: 14,
                backgroundColor: tAbs >= 3.25 ? COR_MARCA : 'transparent',
                color: '#FFFFFF',
                transform: `scale(${interpolate(destaqueVender, [0, 1], [1, 1.05])})`,
              }}
            >
              vender?
            </span>
          </div>
          <div
            style={{
              marginTop: 32,
              height: 8,
              width: '100%',
              backgroundColor: 'rgba(255,255,255,0.12)',
              borderRadius: 99,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${linhaProgresso}%`,
                height: '100%',
                backgroundColor: COR_MARCA,
              }}
            />
          </div>
        </div>

        {tAbs >= 1.95 && (
          <div
            style={{
              transform: `scale(${popGancho * pulsoGancho})`,
              opacity: popGancho,
              backgroundColor: COR_MARCA,
              color: COR_TEXTO_MARCA,
              padding: '18px 40px',
              borderRadius: 20,
              fontFamily,
              fontSize: 38,
              fontWeight: 900,
              boxShadow: '0 16px 40px rgba(236,72,153,0.45)',
              textAlign: 'center',
            }}
          >
            {briefing.gancho_tela}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// CENA 1: Dono (4.82s - 12.93s) — Composição (h): Vídeo cheio com rosto livre + contexto só no alto (y 185-410)
const Cena1Dono: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tAbs = 4.82 + frame / fps;
  const durFrames = Math.ceil((12.93 - 4.82) * fps);

  const zoom = interpolate(frame, [0, durFrames], [1.0, 1.08], {extrapolateRight: 'clamp'});
  const entrada = spring({frame, fps, config: {damping: 14, stiffness: 160}});

  let tituloFase = 'Lançando uma novidade...';
  let alerta = false;
  if (tAbs >= 9.45) {
    tituloFase = 'Ninguém entendeu o valor';
    alerta = true;
  } else if (tAbs >= 7.45) {
    tituloFase = 'Tudo publicado solto';
    alerta = true;
  }

  const faseStartFrame =
    tAbs >= 9.45 ? Math.round((9.45 - 4.82) * fps) : tAbs >= 7.45 ? Math.round((7.45 - 4.82) * fps) : 0;
  const popFase = spring({
    frame: Math.max(0, frame - faseStartFrame),
    fps,
    config: {damping: 13, stiffness: 180},
  });

  const saidaX = interpolate(frame, [durFrames - 10, durFrames], [0, -1080], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: COR_FUNDO, transform: `translateX(${saidaX}px)`}}>
      <OffthreadVideo
        src={staticFile('dono_1.mp4')}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${zoom})`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(24,24,27,0.78) 0%, rgba(24,24,27,0.0) 26%, rgba(24,24,27,0.0) 70%, rgba(24,24,27,0.75) 100%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 185,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 18,
          opacity: entrada,
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(24,24,27,0.92)',
            border: `2px solid ${COR_MARCA}`,
            borderRadius: 99,
            padding: '10px 28px',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <span style={{fontFamily, fontSize: 32, fontWeight: 900, color: COR_MARCA}}>01</span>
          <span style={{fontFamily, fontSize: 32, fontWeight: 800, color: '#FFFFFF', textTransform: 'uppercase'}}>
            O desafio
          </span>
        </div>

        <div
          style={{
            transform: `translateY(${interpolate(popFase, [0, 1], [18, 0])}px) scale(${interpolate(
              popFase,
              [0, 1],
              [0.95, 1]
            )})`,
            opacity: popFase,
            backgroundColor: alerta ? 'rgba(236,72,153,0.94)' : 'rgba(24,24,27,0.90)',
            border: '2px solid rgba(255,255,255,0.22)',
            borderRadius: 22,
            padding: '20px 30px',
            boxShadow: '0 14px 36px rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            gap: 18,
          }}
        >
          {alerta && (
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                backgroundColor: '#18181B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily,
                fontSize: 32,
                fontWeight: 900,
                color: '#FFFFFF',
                flexShrink: 0,
              }}
            >
              !
            </div>
          )}
          <span style={{fontFamily, fontSize: 44, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.15}}>
            {tituloFase}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// CENA 2: Solução (12.58s - 20.01s) — Composição (b): Mockup de Landing Page inclinado em 3D + etapas sincronizadas
const Cena2Solucao: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tAbs = 12.58 + frame / fps;
  const durFrames = Math.ceil((20.01 - 12.58) * fps);

  const zoom = interpolate(frame, [0, durFrames], [1.05, 1.24], {extrapolateRight: 'clamp'});
  const panX = interpolate(frame, [0, durFrames], [30, -30], {extrapolateRight: 'clamp'});

  const rotY = interpolate(frame, [0, durFrames], [-16, -5], {extrapolateRight: 'clamp'});
  const rotX = interpolate(frame, [0, durFrames], [6, 1], {extrapolateRight: 'clamp'});
  const entrada = spring({frame, fps, config: {damping: 14, stiffness: 140}});

  const p1 = spring({
    frame: Math.max(0, frame - Math.round((14.92 - 12.58) * fps)),
    fps,
    config: {damping: 13, stiffness: 160},
  });
  const p2 = spring({
    frame: Math.max(0, frame - Math.round((16.2 - 12.58) * fps)),
    fps,
    config: {damping: 13, stiffness: 160},
  });
  const p3 = spring({
    frame: Math.max(0, frame - Math.round((16.98 - 12.58) * fps)),
    fps,
    config: {damping: 13, stiffness: 160},
  });

  const barraDemo = interpolate(tAbs, [16.2, 19.8], [8, 92], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pulsoPlay = 1 + Math.sin(frame * 0.22) * 0.08;

  const saidaScale = interpolate(frame, [durFrames - 10, durFrames], [1, 1.12], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const saidaOp = interpolate(frame, [durFrames - 10, durFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: COR_FUNDO, opacity: saidaOp, transform: `scale(${saidaScale})`}}>
      <Img
        src={staticFile('img_2.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${zoom}) translateX(${panX}px)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(24,24,27,0.90) 0%, rgba(24,24,27,0.82) 55%, rgba(24,24,27,0.94) 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 185,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 18,
          opacity: entrada,
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(24,24,27,0.92)',
            border: `2px solid ${COR_MARCA}`,
            borderRadius: 99,
            padding: '10px 28px',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <span style={{fontFamily, fontSize: 32, fontWeight: 900, color: COR_MARCA}}>02</span>
          <span style={{fontFamily, fontSize: 32, fontWeight: 800, color: '#FFFFFF', textTransform: 'uppercase'}}>
            A solução
          </span>
        </div>

        <div
          style={{
            fontFamily,
            fontSize: 54,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.12,
            textWrap: 'balance',
          }}
        >
          Estrutura pronta para <span style={{color: COR_MARCA}}>vender</span>
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 430,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          perspective: 1400,
        }}
      >
        <div
          style={{
            width: 900,
            backgroundColor: '#111115',
            borderRadius: 34,
            border: `3px solid ${COR_MARCA}`,
            boxShadow: '0 30px 80px rgba(0,0,0,0.8), 0 0 40px rgba(236,72,153,0.22)',
            overflow: 'hidden',
            transform: `rotateY(${rotY}deg) rotateX(${rotX}deg) scale(${interpolate(entrada, [0, 1], [0.9, 1])})`,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <div style={{display: 'flex', gap: 12}}>
              <div style={{width: 18, height: 18, borderRadius: '50%', backgroundColor: '#EC4899'}} />
              <div style={{width: 18, height: 18, borderRadius: '50%', backgroundColor: '#52525B'}} />
              <div style={{width: 18, height: 18, borderRadius: '50%', backgroundColor: '#52525B'}} />
            </div>
            <div
              style={{
                backgroundColor: '#27272A',
                borderRadius: 99,
                padding: '8px 26px',
                fontFamily,
                fontSize: 32,
                fontWeight: 700,
                color: '#E4E4E7',
              }}
            >
              Página do Lançamento
            </div>
          </div>

          <div
            style={{
              backgroundColor: tAbs >= 14.92 ? 'rgba(236,72,153,0.18)' : '#1E1E24',
              border: tAbs >= 14.92 ? `2px solid ${COR_MARCA}` : '2px solid rgba(255,255,255,0.1)',
              borderRadius: 22,
              padding: '24px 28px',
              transform: `scale(${interpolate(p1, [0, 1], [0.97, 1])})`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{fontFamily, fontSize: 36, fontWeight: 900, color: '#FFFFFF'}}>
                1. Landing Page Pronta
              </div>
              <div style={{fontFamily, fontSize: 32, fontWeight: 500, color: '#D4D4D8', marginTop: 6}}>
                Página de vendas estruturada
              </div>
            </div>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                backgroundColor: tAbs >= 14.92 ? COR_MARCA : '#27272A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily,
                fontSize: 34,
                fontWeight: 900,
                color: '#FFFFFF',
                flexShrink: 0,
              }}
            >
              ✓
            </div>
          </div>

          <div
            style={{
              backgroundColor: tAbs >= 16.2 ? 'rgba(236,72,153,0.18)' : '#1E1E24',
              border: tAbs >= 16.2 ? `2px solid ${COR_MARCA}` : '2px solid rgba(255,255,255,0.1)',
              borderRadius: 22,
              padding: '24px 28px',
              transform: `scale(${interpolate(p2, [0, 1], [0.97, 1])})`,
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              <div>
                <div style={{fontFamily, fontSize: 36, fontWeight: 900, color: '#FFFFFF'}}>
                  2. Vídeo Demo
                </div>
                <div style={{fontFamily, fontSize: 32, fontWeight: 500, color: '#D4D4D8', marginTop: 6}}>
                  Mostra o produto na prática
                </div>
              </div>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  backgroundColor: tAbs >= 16.2 ? COR_MARCA : '#27272A',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: `scale(${tAbs >= 16.2 ? pulsoPlay : 1})`,
                  flexShrink: 0,
                }}
              >
                <svg width="26" height="26" viewBox="0 0 24 24" fill="#FFFFFF">
                  <polygon points="6,4 20,12 6,20" />
                </svg>
              </div>
            </div>
            <div style={{height: 10, borderRadius: 99, backgroundColor: '#27272A', overflow: 'hidden'}}>
              <div style={{width: `${barraDemo}%`, height: '100%', backgroundColor: COR_MARCA}} />
            </div>
          </div>

          <div
            style={{
              backgroundColor: tAbs >= 16.98 ? 'rgba(236,72,153,0.22)' : '#1E1E24',
              border: tAbs >= 16.98 ? `2px solid ${COR_MARCA}` : '2px solid rgba(255,255,255,0.1)',
              borderRadius: 22,
              padding: '24px 28px',
              transform: `scale(${interpolate(p3, [0, 1], [0.97, 1])})`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{fontFamily, fontSize: 36, fontWeight: 900, color: '#FFFFFF'}}>
                3. Comunicação que Vende
              </div>
              <div style={{fontFamily, fontSize: 32, fontWeight: 500, color: '#D4D4D8', marginTop: 6}}>
                Argumento claro para decidir
              </div>
            </div>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                backgroundColor: tAbs >= 16.98 ? COR_MARCA : '#27272A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily,
                fontSize: 34,
                fontWeight: 900,
                color: '#FFFFFF',
                flexShrink: 0,
              }}
            >
              ✓
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// CENA 3: Resultado (19.66s - 27.95s) — Composição (g): Checklist de 3 benefícios com ✓ animado + foto em movimento
const Cena3Resultado: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const durFrames = Math.ceil((27.95 - 19.66) * fps);

  const zoom = interpolate(frame, [0, durFrames], [1.0, 1.22], {extrapolateRight: 'clamp'});
  const panY = interpolate(frame, [0, durFrames], [-25, 25], {extrapolateRight: 'clamp'});

  const itens = [
    {
      ini: 21.2,
      titulo: 'Lançamento organizado',
      sub: 'Tudo no lugar certo desde o início',
    },
    {
      ini: 22.55,
      titulo: 'Novidade funcionando',
      sub: 'Vídeo demo que prova o valor',
    },
    {
      ini: 24.25,
      titulo: 'Visita vira cliente',
      sub: 'Página pensada para converter',
    },
  ];

  const entrada = spring({frame, fps, config: {damping: 14, stiffness: 150}});
  const saidaOp = interpolate(frame, [durFrames - 10, durFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: COR_FUNDO, opacity: saidaOp}}>
      <Img
        src={staticFile('img_3.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${zoom}) translateY(${panY}px)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(24,24,27,0.92) 0%, rgba(24,24,27,0.82) 50%, rgba(24,24,27,0.95) 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 185,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          opacity: entrada,
        }}
      >
        <div
          style={{
            alignSelf: 'flex-start',
            backgroundColor: 'rgba(24,24,27,0.92)',
            border: `2px solid ${COR_MARCA}`,
            borderRadius: 99,
            padding: '10px 28px',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <span style={{fontFamily, fontSize: 32, fontWeight: 900, color: COR_MARCA}}>03</span>
          <span style={{fontFamily, fontSize: 32, fontWeight: 800, color: '#FFFFFF', textTransform: 'uppercase'}}>
            O resultado
          </span>
        </div>

        <div
          style={{
            fontFamily,
            fontSize: 54,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.12,
            textWrap: 'balance',
          }}
        >
          Do primeiro clique ao <span style={{color: COR_MARCA}}>cliente</span>
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 450,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 36,
        }}
      >
        {itens.map((item, idx) => {
          const startF = Math.round((item.ini - 19.66) * fps);
          const anim = spring({
            frame: Math.max(0, frame - startF),
            fps,
            config: {damping: 13, stiffness: 150},
          });
          const visivel = frame >= startF;
          const xSlide = interpolate(anim, [0, 1], [120, 0]);
          const pulso = visivel ? 1 + Math.sin((frame - startF) * 0.12) * 0.015 : 1;

          return (
            <div
              key={idx}
              style={{
                opacity: visivel ? anim : 0,
                transform: `translateX(${xSlide}px) scale(${pulso})`,
                backgroundColor: 'rgba(24,24,27,0.92)',
                border: `2.5px solid ${COR_MARCA}`,
                borderRadius: 28,
                padding: '28px 32px',
                display: 'flex',
                alignItems: 'center',
                gap: 28,
                boxShadow: '0 18px 44px rgba(0,0,0,0.6)',
              }}
            >
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 20,
                  backgroundColor: COR_MARCA,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: `0 0 24px rgba(236,72,153,0.55)`,
                }}
              >
                <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
                <div style={{fontFamily, fontSize: 40, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.15}}>
                  {item.titulo}
                </div>
                <div style={{fontFamily, fontSize: 32, fontWeight: 500, color: '#E4E4E7', lineHeight: 1.25}}>
                  {item.sub}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// CENA 4: Cartão Final (27.60s - 31.54s) — Sem Karaoke, CTA vibrante com movimento > 12%
const Cena4Cartao: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const durFrames = Math.ceil((31.54 - 27.6) * fps);

  const zoom = interpolate(frame, [0, durFrames], [1.05, 1.28], {extrapolateRight: 'clamp'});
  const glowX = interpolate(frame, [0, durFrames], [-180, 220], {extrapolateRight: 'clamp'});
  const glowY = interpolate(frame, [0, durFrames], [120, -100], {extrapolateRight: 'clamp'});

  const popLogo = spring({frame, fps, config: {damping: 12, stiffness: 150}});
  const popFrase = spring({frame: Math.max(0, frame - 8), fps, config: {damping: 14, stiffness: 140}});
  const popBotao = spring({frame: Math.max(0, frame - 14), fps, config: {damping: 11, stiffness: 160}});

  const flutuacao = Math.sin(frame * 0.14) * 10;
  const pulsoBotao = 1 + Math.sin(frame * 0.24) * 0.045;
  const sheenX = interpolate(frame % 45, [0, 44], [-300, 900]);

  return (
    <AbsoluteFill style={{backgroundColor: COR_FUNDO}}>
      <Img
        src={staticFile('img_4.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'blur(12px)',
          transform: `scale(${zoom})`,
        }}
      />
      <AbsoluteFill style={{backgroundColor: 'rgba(24,24,27,0.84)'}} />

      <div
        style={{
          position: 'absolute',
          top: 420 + glowY,
          left: 140 + glowX,
          width: 820,
          height: 820,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(236,72,153,0.34) 0%, rgba(236,72,153,0) 68%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 220,
          left: 60,
          right: 60,
          bottom: 360,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 48,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            transform: `scale(${popLogo}) translateY(${flutuacao}px)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 18,
          }}
        >
          <div
            style={{
              width: 110,
              height: 10,
              borderRadius: 99,
              backgroundColor: COR_MARCA,
              boxShadow: `0 0 24px ${COR_MARCA}`,
            }}
          />
          <div
            style={{
              fontFamily,
              fontSize: 86,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: -1,
              lineHeight: 1.05,
            }}
          >
            {briefing.marca}
          </div>
        </div>

        <div
          style={{
            opacity: popFrase,
            transform: `translateY(${interpolate(popFrase, [0, 1], [24, 0])}px)`,
            fontFamily,
            fontSize: 40,
            fontWeight: 700,
            color: '#F4F4F5',
            lineHeight: 1.32,
            maxWidth: 880,
            textWrap: 'balance',
          }}
        >
          Página de vendas pronta e vídeo de demonstração para apresentar seu produto e transformar visita em cliente.
        </div>

        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            transform: `scale(${popBotao * pulsoBotao})`,
            backgroundColor: COR_MARCA,
            color: COR_TEXTO_MARCA,
            padding: '30px 64px',
            borderRadius: 26,
            fontFamily,
            fontSize: 44,
            fontWeight: 900,
            letterSpacing: 1,
            textTransform: 'uppercase',
            boxShadow: '0 20px 50px rgba(236,72,153,0.55)',
          }}
        >
          CHAME NO DIRECT
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: sheenX,
              width: 120,
              height: '100%',
              background: 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.45) 50%, rgba(255,255,255,0) 100%)',
              transform: 'skewX(-20deg)',
            }}
          />
        </div>

        <div
          style={{
            opacity: popBotao,
            fontFamily,
            fontSize: 38,
            fontWeight: 800,
            color: '#FFFFFF',
            backgroundColor: 'rgba(255,255,255,0.1)',
            border: '2px solid rgba(255,255,255,0.2)',
            padding: '12px 34px',
            borderRadius: 99,
          }}
        >
          {briefing.arroba}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const VideoPrincipal: React.FC = () => {
  const trilhaVolume = (f: number) => {
    const t = f / FPS;
    const fadeIn = interpolate(f, [0, 20], [0, 1], {extrapolateRight: 'clamp'});
    const fadeOut = interpolate(f, [DURACAO_FRAMES - 25, DURACAO_FRAMES], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const base = t >= 27.6 ? 0.18 : 0.1;
    return base * fadeIn * fadeOut;
  };

  return (
    <AbsoluteFill style={{backgroundColor: COR_FUNDO}}>
      <Audio src={staticFile('narracao.mp3')} />
      <Audio src={staticFile('trilha.mp3')} volume={trilhaVolume} />

      <Sequence from={0} durationInFrames={Math.ceil(5.17 * FPS)}>
        <Cena0Pergunta />
      </Sequence>

      <Sequence from={Math.round(4.82 * FPS)} durationInFrames={Math.ceil((12.93 - 4.82) * FPS)}>
        <Cena1Dono />
      </Sequence>

      <Sequence from={Math.round(12.58 * FPS)} durationInFrames={Math.ceil((20.01 - 12.58) * FPS)}>
        <Cena2Solucao />
      </Sequence>

      <Sequence from={Math.round(19.66 * FPS)} durationInFrames={Math.ceil((27.95 - 19.66) * FPS)}>
        <Cena3Resultado />
      </Sequence>

      <Sequence from={Math.round(27.6 * FPS)} durationInFrames={DURACAO_FRAMES - Math.round(27.6 * FPS)}>
        <Cena4Cartao />
      </Sequence>

      <BarraProgresso />

      {/* Karaoke apenas nas cenas 0 a 3 (encerrado antes do cartão final) */}
      <Sequence from={0} durationInFrames={Math.round(27.55 * FPS)}>
        <Karaoke
          palavras={palavrasKaraoke}
          fontFamily={fontFamily}
          destaque={COR_MARCA}
          textoDestaque="#FFFFFF"
          tamanho={44}
          base={360}
        />
      </Sequence>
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
      durationInFrames={DURACAO_FRAMES}
    />
  );
};
