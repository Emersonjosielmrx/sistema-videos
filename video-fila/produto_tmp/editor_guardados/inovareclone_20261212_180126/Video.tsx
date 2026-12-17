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
import briefing from '../../../trabalhos/inovareclone_20261212_180126/public/briefing.json';

const {fontFamily} = loadFont('normal', {
  weights: ['500', '700', '800', '900'],
  subsets: ['latin'],
});

const FPS = 30;
const DURACAO_FRAMES = Math.ceil(briefing.duracao_s * FPS);

const COR_MARCA = briefing.cores.marca; // #8B5CF6
const COR_ESCURO = briefing.cores.fundo_escuro; // #1F2937
const COR_TEXTO = briefing.cores.texto_sobre_marca; // #FFFFFF

// Prepara palavras para o Karaoke (apenas cenas 0 a 3, sem cartão final)
// Quebras sintáticas explícitas para evitar palavras órfãs e preposições soltas
const QUEBRA_ANTES_INDICES = new Set([
  4,  // Cena 0: "depois de um dia exaustivo"
  13, // Cena 1: "eu ficava exausto"
  16, // Cena 1: "e sem energia"
  19, // Cena 1: "para gravar vídeos novos."
  28, // Cena 2: "e descansa"
  30, // Cena 2: "o Avatar IA"
  33, // Cena 2: "grava por você"
  36, // Cena 2: "com fala em português"
  40, // Cena 2: "e posturas automáticas"
  46, // Cena 3: "tranquilo à noite"
  49, // Cena 3: "sabendo que meus vídeos"
  53, // Cena 3: "entram no ar todo dia."
]);

const PALAVRAS_KARAOKE: PalavraK[] = briefing.palavras
  .filter((w) => w.cena < 4)
  .map((w, idx, arr) => {
    const prev = idx > 0 ? arr[idx - 1] : null;
    const next = idx + 1 < arr.length ? arr[idx + 1] : null;
    const quebraAntes = Boolean((prev && prev.cena !== w.cena) || QUEBRA_ANTES_INDICES.has(idx));
    const quebraApos = Boolean(next && next.cena !== w.cena);
    // Antecipa o início da 1ª palavra da cena 2 para a legenda aparecer imediatamente na entrada da cena
    const ini = idx === 23 ? 12.08 : w.ini;
    // Garante continuidade sem lacunas dentro da cena 2 e fechamento exato nas trocas de cena
    const nextIni = next ? (idx + 1 === 23 ? 12.08 : next.ini) : 27.6;
    const fimBloco =
      idx === 8
        ? 4.24
        : idx === 22
          ? 12.08
          : next && next.cena === w.cena && QUEBRA_ANTES_INDICES.has(idx + 1)
            ? nextIni
            : !next
              ? 27.6
              : undefined;
    return {
      p: w.p,
      ini,
      fim: w.fim,
      quebraAntes,
      quebraApos,
      fimBloco,
    };
  });

const BarraProgresso: React.FC = () => {
  const frame = useCurrentFrame();
  const pct = interpolate(frame, [0, DURACAO_FRAMES], [0, 100], {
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
        background: 'rgba(255,255,255,0.18)',
        overflow: 'hidden',
        zIndex: 100,
      }}
    >
      <div
        style={{
          width: `${pct}%`,
          height: '100%',
          background: COR_MARCA,
          borderRadius: 99,
          boxShadow: `0 0 14px ${COR_MARCA}`,
        }}
      />
    </div>
  );
};

const Cena0Pergunta: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Vídeo real do apresentador em movimento contínuo (push-in forte 1.06 -> 1.24) conectado à dor de gravar
  const zoom = interpolate(frame, [0, 138], [1.06, 1.24], {
    extrapolateRight: 'clamp',
  });
  const panY = interpolate(frame, [0, 138], [0, -24], {
    extrapolateRight: 'clamp',
  });

  const linha1In = spring({frame: frame - 3, fps, config: {damping: 13, stiffness: 185}});
  const pulsoDestaque = 1 + 0.035 * Math.sin(frame * 0.24);
  const recBlink = 0.35 + 0.65 * Math.abs(Math.sin(frame * 0.18));

  const fadeOut = interpolate(frame, [124, 138], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{opacity: fadeOut, background: COR_ESCURO}}>
      <OffthreadVideo
        src={staticFile('dono_1.mp4')}
        startFrom={45}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: '50% 25%',
          filter: 'saturate(0.68) contrast(1.08) brightness(0.84)',
          transform: `scale(${zoom}) translateY(${panY}px)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(17,24,39,0.78) 0%, rgba(17,24,39,0.28) 42%, rgba(17,24,39,0.88) 100%)',
        }}
      />

      {/* Indicador sutil de gravação no topo, conectando visualmente à frustração de gravar */}
      <div
        style={{
          position: 'absolute',
          top: 185,
          left: 60,
          right: 60,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '8px 22px',
            borderRadius: 99,
            background: 'rgba(17,24,39,0.82)',
            border: '2px solid rgba(255,255,255,0.2)',
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              background: '#EF4444',
              opacity: recBlink,
            }}
          />
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: COR_TEXTO,
              letterSpacing: 1.5,
            }}
          >
            REC
          </span>
        </div>
      </div>

      {/* Foco total na dor: apenas a pergunta gigante, sem entregar a solução antes da hora */}
      <div
        style={{
          position: 'absolute',
          top: 290,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily,
            fontSize: 88,
            fontWeight: 900,
            lineHeight: 1.08,
            color: COR_TEXTO,
            textWrap: 'balance',
            textTransform: 'uppercase',
            opacity: linha1In,
            transform: `translateY(${interpolate(linha1In, [0, 1], [30, 0])}px) scale(${interpolate(linha1In, [0, 1], [0.92, 1])})`,
            textShadow: '0 10px 30px rgba(0,0,0,0.9)',
          }}
        >
          Cansado de{' '}
          <span
            style={{
              display: 'inline-block',
              padding: '6px 24px',
              borderRadius: 18,
              background: COR_MARCA,
              transform: `scale(${pulsoDestaque})`,
              boxShadow: '0 10px 32px rgba(139,92,246,0.6)',
            }}
          >
            gravar?
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Cena1Dono: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tAbs = 4.24 + frame / fps;

  // Punch zoom seco em "exausto" (~7.95s) + push-in suave
  const punchZoom = tAbs >= 7.95 ? 1.12 : 1.0;
  const pushLeve = interpolate(frame, [0, 246], [0, 0.04], {
    extrapolateRight: 'clamp',
  });
  const zoom = punchZoom + pushLeve;
  const fadeIn = interpolate(frame, [0, 10], [0, 1], {extrapolateRight: 'clamp'});
  // Antecipa o corte de saída para evitar quadro final com olhos fechados/piscando
  const fadeOut = interpolate(frame, [218, 232], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pillIn = spring({frame: frame - 8, fps, config: {damping: 15, stiffness: 170}});
  const fase2 = tAbs >= 8.8;
  const card1In = spring({frame: frame - 28, fps, config: {damping: 15, stiffness: 160}});
  const card2In = spring({
    frame: frame - Math.round((8.8 - 4.24) * fps),
    fps,
    config: {damping: 14, stiffness: 170},
  });

  const barraEnergia = interpolate(tAbs, [5.3, 11.8], [55, 8], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{opacity: fadeIn * fadeOut, background: COR_ESCURO}}>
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
            'linear-gradient(180deg, rgba(17,24,39,0.82) 0%, rgba(17,24,39,0.22) 26%, rgba(17,24,39,0) 45%, rgba(17,24,39,0.75) 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 170,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 12,
        }}
      >
        <div
          style={{
            opacity: pillIn,
            transform: `translateX(${interpolate(pillIn, [0, 1], [-30, 0])}px)`,
            padding: '8px 24px',
            borderRadius: 99,
            background: COR_MARCA,
            fontFamily,
            fontSize: 32,
            fontWeight: 800,
            color: COR_TEXTO,
            textTransform: 'uppercase',
            letterSpacing: 1.5,
          }}
        >
          Fim do expediente
        </div>

        <div
          style={{
            width: '100%',
            padding: '16px 26px',
            borderRadius: 20,
            background: 'rgba(17,24,39,0.9)',
            borderLeft: `8px solid ${COR_MARCA}`,
            opacity: fase2 ? card2In : card1In,
            transform: `translateY(${interpolate(fase2 ? card2In : card1In, [0, 1], [18, 0])}px)`,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div
            style={{
              fontFamily,
              fontSize: 38,
              fontWeight: 900,
              color: COR_TEXTO,
              lineHeight: 1.12,
              textWrap: 'balance',
            }}
          >
            {fase2
              ? 'Sem energia para gravar vídeos novos'
              : 'Exausto no fim do expediente'}
          </div>
          <div
            style={{
              width: '100%',
              height: 10,
              borderRadius: 99,
              background: 'rgba(255,255,255,0.16)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${barraEnergia}%`,
                height: '100%',
                background: COR_MARCA,
                borderRadius: 99,
              }}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const CheckIcon: React.FC<{ativo: boolean}> = ({ativo}) => (
  <div
    style={{
      width: 52,
      height: 52,
      borderRadius: 16,
      background: ativo ? COR_MARCA : 'rgba(255,255,255,0.12)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
      <path
        d="M5 13l4 4L19 7"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

const Cena2Solucao: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tAbs = 12.08 + frame / fps;

  // Parte 1 (12.08s–14.90s): B-roll real fechando a loja (video_2.mp4)
  // Parte 2 (14.90s–21.35s): Split-screen + interface de geração do Avatar IA (prova visual clara)
  const modoIA = tAbs >= 14.9;
  const transSplit = spring({
    frame: Math.max(0, Math.round((tAbs - 14.9) * fps)),
    fps,
    config: {damping: 15, stiffness: 150},
  });

  const zoomBroll = interpolate(frame, [0, 279], [1.02, 1.16], {
    extrapolateRight: 'clamp',
  });
  const zoomAvatar = interpolate(tAbs, [14.9, 21.35], [1.05, 1.15], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeIn = interpolate(frame, [0, 10], [0, 1], {extrapolateRight: 'clamp'});
  const fadeOut = interpolate(frame, [268, 279], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const headIn = spring({frame: frame - 4, fps, config: {damping: 14, stiffness: 170}});
  const recPulse = 0.45 + 0.55 * Math.sin(frame * 0.28);
  const scanY = interpolate((frame * 6) % 100, [0, 100], [0, 100]);
  const renderPct = interpolate(tAbs, [14.9, 20.8], [18, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Etiqueta no terço superior (longe da legenda karaokê inferior para evitar redundância colada)
  const statusTopo =
    tAbs >= 18.65
      ? 'POSTURAS AUTOMÁTICAS'
      : tAbs >= 17.6
        ? 'FALA EM PORTUGUÊS'
        : tAbs >= 14.9
          ? 'CLONE IA • GERANDO VÍDEO'
          : 'ENQUANTO VOCÊ DESCANSA';

  return (
    <AbsoluteFill style={{opacity: fadeIn * fadeOut, background: COR_ESCURO}}>
      {/* Fundo principal: B-roll real da loja fechando (video_2.mp4) */}
      <OffthreadVideo
        src={staticFile('video_2.mp4')}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${zoomBroll})`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(17,24,39,0.85) 0%, rgba(17,24,39,0.22) 28%, rgba(17,24,39,0.25) 55%, rgba(17,24,39,0.88) 100%)',
        }}
      />

      {/* Parte 2: Estúdio de geração Avatar IA entrando sobre o B-roll */}
      {modoIA && (
        <div
          style={{
            position: 'absolute',
            top: 390,
            left: 60,
            right: 60,
            bottom: 530,
            borderRadius: 32,
            overflow: 'hidden',
            border: `3px solid ${COR_MARCA}`,
            boxShadow: '0 24px 60px rgba(0,0,0,0.75), 0 0 36px rgba(139,92,246,0.45)',
            background: '#0F172A',
            opacity: transSplit,
            transform: `translateY(${interpolate(transSplit, [0, 1], [80, 0])}px) scale(${interpolate(transSplit, [0, 1], [0.94, 1])})`,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Área do Avatar IA sendo gerado com scanner roxo */}
          <div style={{position: 'relative', flex: 1, overflow: 'hidden'}}>
            <OffthreadVideo
              src={staticFile('dono_3.mp4')}
              muted
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: '50% 22%',
                transform: `scale(${zoomAvatar})`,
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: `${scanY}%`,
                height: 4,
                background: `linear-gradient(90deg, transparent, ${COR_MARCA}, #FFFFFF, ${COR_MARCA}, transparent)`,
                boxShadow: `0 0 18px ${COR_MARCA}`,
                opacity: 0.8,
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: 20,
                left: 20,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '8px 18px',
                borderRadius: 99,
                background: 'rgba(15,23,42,0.88)',
                border: `2px solid ${COR_MARCA}`,
              }}
            >
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  background: '#EF4444',
                  opacity: recPulse,
                }}
              />
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: COR_TEXTO,
                }}
              >
                CLONE IA
              </span>
            </div>
          </div>

          {/* Barra de timeline / ondas de voz simulando a geração automática */}
          <div
            style={{
              padding: '18px 26px',
              background: '#0B0F1A',
              borderTop: `2px solid rgba(139,92,246,0.5)`,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: COR_TEXTO,
                }}
              >
                Avatar IA • Estúdio
              </span>
              <div style={{display: 'flex', alignItems: 'flex-end', height: 34, gap: 6}}>
                {[0, 1, 2, 3, 4, 5].map((b) => {
                  const h = 8 + Math.abs(Math.sin(frame * (0.34 + b * 0.06) + b)) * 24;
                  return (
                    <div
                      key={b}
                      style={{
                        width: 7,
                        height: h,
                        borderRadius: 99,
                        background: COR_MARCA,
                      }}
                    />
                  );
                })}
              </div>
            </div>
            <div
              style={{
                width: '100%',
                height: 10,
                borderRadius: 99,
                background: 'rgba(255,255,255,0.14)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${renderPct}%`,
                  height: '100%',
                  background: COR_MARCA,
                  borderRadius: 99,
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Terço superior: pílula + status dinâmico (bem distante da legenda inferior) */}
      <div
        style={{
          position: 'absolute',
          top: 176,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 12,
          opacity: headIn,
          transform: `translateY(${interpolate(headIn, [0, 1], [-18, 0])}px)`,
        }}
      >
        <div
          style={{
            padding: '8px 24px',
            borderRadius: 99,
            background: COR_MARCA,
            fontFamily,
            fontSize: 32,
            fontWeight: 800,
            color: COR_TEXTO,
            textTransform: 'uppercase',
            letterSpacing: 1.5,
          }}
        >
          A solução
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '12px 24px',
            borderRadius: 18,
            background: 'rgba(17,24,39,0.9)',
            border: `2px solid ${COR_MARCA}`,
          }}
        >
          <CheckIcon ativo={modoIA} />
          <span
            style={{
              fontFamily,
              fontSize: 34,
              fontWeight: 900,
              color: COR_TEXTO,
              letterSpacing: 0.5,
            }}
          >
            {statusTopo}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Cena3Resultado: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tAbs = 21.0 + frame / fps;

  // Transição de entrada com scale-in sutil + punch-in digital de ~18% em "vídeos entram no ar todo dia"
  const entradaScale = interpolate(frame, [0, 12], [0.94, 1.0], {
    extrapolateRight: 'clamp',
  });
  const punchZoom = tAbs >= 24.9 ? 1.18 : 1.02;
  const pushContinuo = interpolate(frame, [0, 212], [0, 0.05], {
    extrapolateRight: 'clamp',
  });
  const zoom = punchZoom + pushContinuo;

  const fadeIn = interpolate(frame, [0, 10], [0, 1], {extrapolateRight: 'clamp'});
  const fadeOut = interpolate(frame, [201, 212], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pillIn = spring({frame: frame - 6, fps, config: {damping: 14, stiffness: 170}});
  const fase2 = tAbs >= 24.9;
  const card1In = spring({
    frame: Math.max(0, Math.round((tAbs - 22.0) * fps)),
    fps,
    config: {damping: 14, stiffness: 165},
  });
  const card2In = spring({
    frame: Math.max(0, Math.round((tAbs - 24.9) * fps)),
    fps,
    config: {damping: 14, stiffness: 175},
  });
  const notifIn = spring({
    frame: Math.max(0, Math.round((tAbs - 25.5) * fps)),
    fps,
    config: {damping: 13, stiffness: 180},
  });

  return (
    <AbsoluteFill
      style={{
        opacity: fadeIn * fadeOut,
        background: COR_ESCURO,
        transform: `scale(${entradaScale})`,
      }}
    >
      <OffthreadVideo
        src={staticFile('dono_3.mp4')}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transformOrigin: '50% 28%',
          transform: `scale(${zoom})`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(139,92,246,0.08) 35%, rgba(17,24,39,0.74) 100%)',
        }}
      />

      {/* Faixa superior: rótulo + card principal + notificação de feed publicado na fase 2 */}
      <div
        style={{
          position: 'absolute',
          top: 172,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <div
          style={{
            opacity: pillIn,
            transform: `scale(${interpolate(pillIn, [0, 1], [0.88, 1])})`,
            padding: '8px 26px',
            borderRadius: 99,
            background: COR_MARCA,
            fontFamily,
            fontSize: 32,
            fontWeight: 800,
            color: COR_TEXTO,
            textTransform: 'uppercase',
            letterSpacing: 1.5,
          }}
        >
          O resultado
        </div>

        <div
          style={{
            padding: '16px 28px',
            borderRadius: 24,
            background: 'rgba(17,24,39,0.92)',
            border: `2.5px solid ${COR_MARCA}`,
            boxShadow: '0 14px 36px rgba(139,92,246,0.38)',
            opacity: fase2 ? card2In : tAbs >= 21.9 ? card1In : 0,
            transform: `translateY(${interpolate(fase2 ? card2In : card1In, [0, 1], [18, 0])}px)`,
            display: 'flex',
            alignItems: 'center',
            gap: 18,
          }}
        >
          {fase2 ? (
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke={COR_MARCA} strokeWidth="2.5" />
              <path d="M10 8l6 4-6 4V8z" fill="#FFFFFF" />
            </svg>
          ) : (
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
              <path
                d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z"
                fill={COR_MARCA}
                stroke="#FFFFFF"
                strokeWidth="1.8"
              />
            </svg>
          )}
          <div
            style={{
              fontFamily,
              fontSize: 38,
              fontWeight: 900,
              color: COR_TEXTO,
              lineHeight: 1.15,
              textAlign: 'center',
              textWrap: 'balance',
            }}
          >
            {fase2 ? 'Vídeos no ar todo dia' : 'Descanso tranquilo à noite'}
          </div>
        </div>

        {fase2 && (
          <div
            style={{
              opacity: notifIn,
              transform: `translateY(${interpolate(notifIn, [0, 1], [-14, 0])}px) scale(${interpolate(notifIn, [0, 1], [0.92, 1])})`,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '12px 24px',
              borderRadius: 18,
              background: 'rgba(15,23,42,0.92)',
              border: '2px solid rgba(255,255,255,0.2)',
              boxShadow: '0 10px 26px rgba(0,0,0,0.55)',
            }}
          >
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: '50%',
                background: '#22C55E',
              }}
            />
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 800,
                color: COR_TEXTO,
              }}
            >
              Novo vídeo publicado no feed
            </span>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const Cena4Cartao: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Zoom-out contínuo + entrada escalonada nítida dos elementos + pulso contínuo no CTA
  const zoom = interpolate(frame, [0, 119], [1.24, 1.04], {
    extrapolateRight: 'clamp',
  });
  const fadeIn = interpolate(frame, [0, 10], [0, 1], {extrapolateRight: 'clamp'});
  const cardIn = spring({frame: frame - 2, fps, config: {damping: 13, stiffness: 155}});
  const btnIn = spring({frame: frame - 26, fps, config: {damping: 12, stiffness: 165}});

  const pulsoBotao = 1 + 0.075 * Math.sin(frame * 0.26);
  const brilhoX = interpolate(frame % 32, [0, 32], [-240, 760]);
  const flutuaLogo = Math.sin(frame * 0.2) * 14;
  const haloScale = 1 + 0.16 * Math.sin(frame * 0.18);

  return (
    <AbsoluteFill style={{opacity: fadeIn, background: COR_ESCURO}}>
      <Img
        src={staticFile('img_4.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'blur(16px)',
          transform: `scale(${zoom})`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(139,92,246,0.38) 0%, rgba(17,24,39,0.92) 68%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 520,
          left: '50%',
          width: 560,
          height: 560,
          marginLeft: -280,
          borderRadius: '50%',
          background: 'rgba(139,92,246,0.22)',
          filter: 'blur(70px)',
          transform: `scale(${haloScale})`,
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 360,
          left: 60,
          right: 60,
          bottom: 360,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          gap: 44,
          opacity: cardIn,
          transform: `scale(${interpolate(cardIn, [0, 1], [0.92, 1])})`,
        }}
      >
        {/* Avatar em movimento no cartão final */}
        <div
          style={{
            transform: `translateY(${flutuaLogo}px)`,
            width: 220,
            height: 220,
            borderRadius: '50%',
            overflow: 'hidden',
            border: `5px solid ${COR_MARCA}`,
            boxShadow: '0 0 38px rgba(139,92,246,0.55)',
          }}
        >
          <OffthreadVideo
            src={staticFile('dono_3.mp4')}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '50% 22%',
              transform: 'scale(1.2)',
            }}
          />
        </div>

        <div
          style={{
            padding: '12px 34px',
            borderRadius: 99,
            background: 'rgba(139,92,246,0.28)',
            border: `2.5px solid ${COR_MARCA}`,
            fontFamily,
            fontSize: 34,
            fontWeight: 800,
            color: COR_TEXTO,
            letterSpacing: 2,
            textTransform: 'uppercase',
          }}
        >
          {briefing.produto}
        </div>

        <div
          style={{
            fontFamily,
            fontSize: 92,
            fontWeight: 900,
            color: COR_TEXTO,
            lineHeight: 1.05,
            letterSpacing: -1,
            textShadow: '0 10px 30px rgba(0,0,0,0.6)',
          }}
        >
          {briefing.marca}
        </div>

        <div
          style={{
            fontFamily,
            fontSize: 44,
            fontWeight: 700,
            color: '#E5E7EB',
            lineHeight: 1.3,
            maxWidth: 840,
            textWrap: 'balance',
          }}
        >
          Seu próprio avatar IA postando todo dia nas redes.
        </div>

        <div
          style={{
            marginTop: 20,
            opacity: btnIn,
            transform: `scale(${btnIn * pulsoBotao})`,
            position: 'relative',
            overflow: 'hidden',
            padding: '32px 68px',
            borderRadius: 28,
            background: COR_MARCA,
            boxShadow: '0 18px 46px rgba(139,92,246,0.55)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: brilhoX,
              width: 110,
              background:
                'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.45) 50%, rgba(255,255,255,0) 100%)',
              transform: 'skewX(-20deg)',
            }}
          />
          <span
            style={{
              position: 'relative',
              zIndex: 1,
              fontFamily,
              fontSize: 46,
              fontWeight: 900,
              color: COR_TEXTO,
              letterSpacing: 1.5,
              textTransform: 'uppercase',
            }}
          >
            CHAME NO DIRECT
          </span>
        </div>

        <div
          style={{
            fontFamily,
            fontSize: 50,
            fontWeight: 900,
            color: '#FFFFFF',
            letterSpacing: 1.2,
            textShadow: '0 4px 18px rgba(0,0,0,0.75)',
          }}
        >
          {briefing.arroba}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Main: React.FC = () => {
  const frame = useCurrentFrame();

  const volumeTrilha = (f: number) => {
    const fadeIn = interpolate(f, [0, 20], [0, 1], {extrapolateRight: 'clamp'});
    const fadeOut = interpolate(f, [DURACAO_FRAMES - 30, DURACAO_FRAMES], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    return 0.11 * fadeIn * fadeOut;
  };

  return (
    <AbsoluteFill style={{background: COR_ESCURO}}>
      <Audio src={staticFile('narracao.mp3')} />
      <Audio src={staticFile('trilha.mp3')} volume={volumeTrilha} />

      <Sequence from={0} durationInFrames={138}>
        <Cena0Pergunta />
      </Sequence>

      <Sequence from={127} durationInFrames={246}>
        <Cena1Dono />
      </Sequence>

      <Sequence from={362} durationInFrames={279}>
        <Cena2Solucao />
      </Sequence>

      <Sequence from={630} durationInFrames={212}>
        <Cena3Resultado />
      </Sequence>

      <Sequence from={831} durationInFrames={DURACAO_FRAMES - 831}>
        <Cena4Cartao />
      </Sequence>

      <BarraProgresso />

      {frame < 831 && (
        <Karaoke
          palavras={PALAVRAS_KARAOKE}
          fontFamily={fontFamily}
          destaque={COR_MARCA}
          textoDestaque={COR_TEXTO}
          tamanho={44}
          base={385}
          maxLetras={32}
        />
      )}
    </AbsoluteFill>
  );
};

export const Raiz: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={Main}
      durationInFrames={DURACAO_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};
