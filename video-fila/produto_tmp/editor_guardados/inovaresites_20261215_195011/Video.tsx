import {
  AbsoluteFill,
  Audio,
  Composition,
  Img,
  Sequence,
  staticFile,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke} from '../../lib/karaoke';

const {fontFamily} = loadFont();

const BRIEFING = {
  "marca": "Inovare Sites",
  "produto": "Landing Page e Comunicação",
  "cores": {
    "marca": "#EC4899",
    "apoio": "#18181B",
    "fundo_escuro": "#18181B",
    "destaque": "#EC4899",
    "texto_sobre_marca": "#FFFFFF"
  },
  "arroba": "@inovaresites",
  "convite": "Chame no direct",
  "duracao_s": 27.54,
  "gancho_tela": "Como passar confiança?",
  "cenas": [
    {
      "n": 0,
      "ini": 0.0,
      "fim": 4.88,
      "tipo": "pergunta",
      "fala": "Como passar mais confiança para quem não conhece meu negócio?",
      "rotulo": null
    },
    {
      "n": 1,
      "ini": 4.53,
      "fim": 11.36,
      "tipo": "imagem",
      "fala": "Eu mandava fotos soltas e áudios longos, e quem não conhecia minha empresa ficava desconfiado.",
      "rotulo": "Antes: improviso"
    },
    {
      "n": 2,
      "ini": 11.01,
      "fim": 17.93,
      "tipo": "imagem",
      "fala": "Troquei esse improviso por uma landing page pronta com vídeo demo, feita para vender meu produto.",
      "rotulo": "A mudança"
    },
    {
      "n": 3,
      "ini": 17.58,
      "fim": 23.95,
      "tipo": "imagem",
      "fala": "Agora, quem conhece meu negócio sente confiança e a visita vira cliente.",
      "rotulo": "O resultado"
    },
    {
      "n": 4,
      "ini": 23.6,
      "fim": 27.54,
      "tipo": "cartao",
      "fala": "Chame a gente no direct."
    }
  ],
  "palavras": [
    {"p": "Como", "ini": 0.318, "fim": 0.534, "cena": 0},
    {"p": "passar", "ini": 0.546, "fim": 0.895, "cena": 0},
    {"p": "mais", "ini": 0.907, "fim": 1.111, "cena": 0},
    {"p": "confiança", "ini": 1.123, "fim": 1.772, "cena": 0},
    {"p": "para", "ini": 1.784, "fim": 1.977, "cena": 0},
    {"p": "quem", "ini": 1.989, "fim": 2.133, "cena": 0},
    {"p": "não", "ini": 2.145, "fim": 2.277, "cena": 0},
    {"p": "conhece", "ini": 2.289, "fim": 2.698, "cena": 0},
    {"p": "meu", "ini": 2.71, "fim": 2.83, "cena": 0},
    {"p": "negócio", "ini": 2.842, "fim": 3.407, "cena": 0},
    {"p": "Eu", "ini": 5.025, "fim": 5.121, "cena": 1},
    {"p": "mandava", "ini": 5.133, "fim": 5.554, "cena": 1},
    {"p": "fotos", "ini": 5.566, "fim": 5.914, "cena": 1},
    {"p": "soltas", "ini": 5.927, "fim": 6.239, "cena": 1},
    {"p": "e", "ini": 6.251, "fim": 6.395, "cena": 1},
    {"p": "áudios", "ini": 6.407, "fim": 6.72, "cena": 1},
    {"p": "longos", "ini": 6.732, "fim": 7.201, "cena": 1},
    {"p": "e", "ini": 7.441, "fim": 7.489, "cena": 1},
    {"p": "quem", "ini": 7.501, "fim": 7.645, "cena": 1},
    {"p": "não", "ini": 7.657, "fim": 7.789, "cena": 1},
    {"p": "conhecia", "ini": 7.801, "fim": 8.282, "cena": 1},
    {"p": "minha", "ini": 8.294, "fim": 8.426, "cena": 1},
    {"p": "empresa", "ini": 8.439, "fim": 8.895, "cena": 1},
    {"p": "ficava", "ini": 8.907, "fim": 9.268, "cena": 1},
    {"p": "desconfiado", "ini": 9.28, "fim": 10.061, "cena": 1},
    {"p": "Troquei", "ini": 11.501, "fim": 11.85, "cena": 2},
    {"p": "esse", "ini": 11.862, "fim": 12.054, "cena": 2},
    {"p": "improviso", "ini": 12.066, "fim": 12.643, "cena": 2},
    {"p": "por", "ini": 12.655, "fim": 12.799, "cena": 2},
    {"p": "uma", "ini": 12.811, "fim": 12.943, "cena": 2},
    {"p": "landing", "ini": 12.955, "fim": 13.364, "cena": 2},
    {"p": "page", "ini": 13.376, "fim": 13.677, "cena": 2},
    {"p": "pronta", "ini": 13.689, "fim": 14.025, "cena": 2},
    {"p": "com", "ini": 14.037, "fim": 14.217, "cena": 2},
    {"p": "vídeo", "ini": 14.229, "fim": 14.53, "cena": 2},
    {"p": "demo", "ini": 14.542, "fim": 14.878, "cena": 2},
    {"p": "feita", "ini": 15.095, "fim": 15.431, "cena": 2},
    {"p": "para", "ini": 15.443, "fim": 15.624, "cena": 2},
    {"p": "vender", "ini": 15.636, "fim": 15.948, "cena": 2},
    {"p": "meu", "ini": 15.96, "fim": 16.116, "cena": 2},
    {"p": "produto", "ini": 16.129, "fim": 16.645, "cena": 2},
    {"p": "Agora", "ini": 18.073, "fim": 18.518, "cena": 3},
    {"p": "quem", "ini": 18.554, "fim": 18.698, "cena": 3},
    {"p": "conhece", "ini": 18.71, "fim": 19.155, "cena": 3},
    {"p": "meu", "ini": 19.167, "fim": 19.299, "cena": 3},
    {"p": "negócio", "ini": 19.311, "fim": 19.816, "cena": 3},
    {"p": "sente", "ini": 19.828, "fim": 20.152, "cena": 3},
    {"p": "confiança", "ini": 20.164, "fim": 20.753, "cena": 3},
    {"p": "e", "ini": 21.222, "fim": 21.282, "cena": 3},
    {"p": "a", "ini": 21.294, "fim": 21.366, "cena": 3},
    {"p": "visita", "ini": 21.378, "fim": 21.823, "cena": 3},
    {"p": "vira", "ini": 21.835, "fim": 22.051, "cena": 3},
    {"p": "cliente", "ini": 22.063, "fim": 22.652, "cena": 3},
    {"p": "Chame", "ini": 24.093, "fim": 24.442, "cena": 4},
    {"p": "a", "ini": 24.454, "fim": 24.514, "cena": 4},
    {"p": "gente", "ini": 24.526, "fim": 24.85, "cena": 4},
    {"p": "no", "ini": 24.862, "fim": 24.958, "cena": 4},
    {"p": "direct", "ini": 24.971, "fim": 25.584, "cena": 4}
  ]
};

const COR_MARCA = BRIEFING.cores.marca;
const COR_APOIO = BRIEFING.cores.apoio;
const DURACAO_FRAMES = Math.ceil(BRIEFING.duracao_s * 30);

export const Raiz: React.FC = () => {
  return (
    <>
      <Composition
        id="Main"
        component={VideoMain}
        fps={30}
        width={1080}
        height={1920}
        durationInFrames={DURACAO_FRAMES}
      />
    </>
  );
};

const VideoMain: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  return (
    <AbsoluteFill style={{backgroundColor: COR_APOIO, fontFamily, overflow: 'hidden'}}>
      <Audio src={staticFile('narracao.mp3')} volume={1.0} />
      <Audio
        src={staticFile('trilha.mp3')}
        volume={interpolate(t, [0, 2, BRIEFING.duracao_s - 2, BRIEFING.duracao_s], [0, 0.15, 0.15, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })}
      />

      {/* Barra de progresso superior */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 6,
          backgroundColor: 'rgba(255,255,255,0.15)',
          zIndex: 100,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${(frame / DURACAO_FRAMES) * 100}%`,
            backgroundColor: COR_MARCA,
            boxShadow: `0 0 12px ${COR_MARCA}`,
          }}
        />
      </div>

      <Sequence from={0} durationInFrames={Math.ceil(4.88 * 30)}>
        <CenaPergunta />
      </Sequence>

      <Sequence from={Math.floor(4.53 * 30)} durationInFrames={Math.ceil((11.36 - 4.53) * 30)}>
        <CenaImproviso />
      </Sequence>

      <Sequence from={Math.floor(11.01 * 30)} durationInFrames={Math.ceil((17.93 - 11.01) * 30)}>
        <CenaMudanca />
      </Sequence>

      <Sequence from={Math.floor(17.58 * 30)} durationInFrames={Math.ceil((23.95 - 17.58) * 30)}>
        <CenaResultado />
      </Sequence>

      <Sequence from={Math.floor(23.60 * 30)} durationInFrames={Math.ceil((27.54 - 23.60) * 30)}>
        <CenaCartao />
      </Sequence>

      {t < 23.60 && (
        <Karaoke
          palavras={BRIEFING.palavras}
          fontFamily={fontFamily}
          destaque={COR_MARCA}
          tamanho={44}
          base={320}
        />
      )}
    </AbsoluteFill>
  );
};

// --- CENA 0: PERGUNTA ---
const CenaPergunta: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const scale = interpolate(t, [0, 4.88], [1.1, 1.4], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const panX = interpolate(t, [0, 4.88], [-60, 60], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const panY = interpolate(t, [0, 4.88], [-50, 50], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const progress = interpolate(t, [0, 4.88], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const animIn = spring({
    frame,
    fps,
    config: {damping: 12},
  });

  const floatText = Math.sin(t * 4) * 8;

  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: -80, overflow: 'hidden'}}>
        <Img
          src={staticFile('img_0.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${scale}) translate(${panX}px, ${panY}px)`,
            filter: `brightness(0.35) contrast(1.15)`,
          }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(24,24,27,0.75) 0%, rgba(24,24,27,0.3) 50%, rgba(24,24,27,0.95) 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 140,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(236,72,153,0.25)',
            border: `2px solid ${COR_MARCA}`,
            padding: '12px 28px',
            borderRadius: 30,
            color: '#FFFFFF',
            fontSize: 34,
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: 2,
            boxShadow: `0 0 25px rgba(236,72,153,0.5)`,
            transform: `scale(${animIn * (1 + Math.sin(progress * Math.PI * 4) * 0.04)}) translateY(${floatText}px)`,
          }}
        >
          {BRIEFING.gancho_tela}
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 480,
          left: 60,
          right: 60,
          textAlign: 'center',
          transform: `translateY(${interpolate(progress, [0, 1], [40, -20])}px)`,
          opacity: animIn,
        }}
      >
        <h1
          style={{
            color: '#FFFFFF',
            fontSize: 68,
            fontWeight: 900,
            lineHeight: 1.15,
            textTransform: 'uppercase',
            textShadow: '0 10px 30px rgba(0,0,0,0.9)',
            margin: 0,
          }}
        >
          {BRIEFING.cenas[0].fala}
        </h1>
      </div>
    </AbsoluteFill>
  );
};

// --- CENA 1: ANTES (IMPROVISO) ---
const CenaImproviso: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const dur = 11.36 - 4.53;
  const progress = interpolate(t, [0, dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const scale = interpolate(progress, [0, 1], [1.05, 1.35]);
  const panX = interpolate(progress, [0, 1], [-40, 50]);
  const panY = interpolate(progress, [0, 1], [-30, 40]);

  const card1Anim = spring({frame: frame - 5, fps, config: {damping: 14}});
  const card2Anim = spring({frame: frame - 25, fps, config: {damping: 14}});

  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: -80, overflow: 'hidden'}}>
        <Img
          src={staticFile('img_1.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${scale}) translate(${panX}px, ${panY}px)`,
            filter: 'brightness(0.3) contrast(1.2)',
          }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at center, rgba(24,24,27,0.5) 0%, rgba(24,24,27,0.95) 100%)',
        }}
      />

      <div style={{position: 'absolute', top: 140, left: 60}}>
        <div
          style={{
            backgroundColor: '#EF4444',
            color: '#FFFFFF',
            padding: '12px 28px',
            borderRadius: 16,
            fontSize: 34,
            fontWeight: 900,
            textTransform: 'uppercase',
            boxShadow: '0 8px 25px rgba(239,68,68,0.5)',
            transform: `scale(${card1Anim})`,
          }}
        >
          {BRIEFING.cenas[1].rotulo}
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 320,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(24, 24, 27, 0.85)',
            border: '2px solid rgba(239,68,68,0.6)',
            padding: '28px 36px',
            borderRadius: 20,
            backdropFilter: 'blur(10px)',
            transform: `translateY(${interpolate(card1Anim, [0, 1], [50, 0])}px)`,
            opacity: card1Anim,
            boxShadow: '0 10px 30px rgba(0,0,0,0.8)',
          }}
        >
          <div style={{color: '#FCA5A5', fontSize: 30, fontWeight: 800, marginBottom: 8}}>
            📸 FOTOS SOLTAS NO CHAT
          </div>
          <div style={{color: '#FFFFFF', fontSize: 38, fontWeight: 900}}>
            Sem catálogo ou padrão visual
          </div>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(24, 24, 27, 0.85)',
            border: '2px solid rgba(239,68,68,0.6)',
            padding: '28px 36px',
            borderRadius: 20,
            backdropFilter: 'blur(10px)',
            transform: `translateY(${interpolate(card2Anim, [0, 1], [50, 0])}px)`,
            opacity: card2Anim,
            boxShadow: '0 10px 30px rgba(0,0,0,0.8)',
          }}
        >
          <div style={{color: '#FCA5A5', fontSize: 30, fontWeight: 800, marginBottom: 8}}>
            🎙️ ÁUDIOS LONGOS E CONFUSOS
          </div>
          <div style={{color: '#FFFFFF', fontSize: 38, fontWeight: 900}}>
            Cliente desconfiado e sem profissionalismo
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// --- CENA 2: A MUDANÇA ---
const CenaMudanca: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const dur = 17.93 - 11.01;
  const progress = interpolate(t, [0, dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const scale = interpolate(progress, [0, 1], [1.05, 1.35]);
  const panX = interpolate(progress, [0, 1], [40, -50]);
  const panY = interpolate(progress, [0, 1], [-30, 40]);

  const cardAnim = spring({frame: frame - 5, fps, config: {damping: 14}});
  const badgeAnim = spring({frame, fps, config: {damping: 14}});

  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: -80, overflow: 'hidden'}}>
        <Img
          src={staticFile('img_2.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${scale}) translate(${panX}px, ${panY}px)`,
            filter: 'brightness(0.35) contrast(1.15)',
          }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, rgba(24,24,27,0.85) 0%, rgba(236,72,153,0.3) 100%)',
        }}
      />

      <div style={{position: 'absolute', top: 140, left: 60}}>
        <div
          style={{
            backgroundColor: COR_MARCA,
            color: '#FFFFFF',
            padding: '12px 28px',
            borderRadius: 16,
            fontSize: 34,
            fontWeight: 900,
            textTransform: 'uppercase',
            boxShadow: `0 8px 25px rgba(236,72,153,0.6)`,
            transform: `scale(${badgeAnim})`,
          }}
        >
          {BRIEFING.cenas[2].rotulo}
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 320,
          left: 60,
          right: 60,
          backgroundColor: 'rgba(24, 24, 27, 0.92)',
          border: `2px solid ${COR_MARCA}`,
          borderRadius: 28,
          padding: 40,
          boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
          transform: `translateY(${interpolate(cardAnim, [0, 1], [40, 0])}px)`,
          opacity: cardAnim,
        }}
      >
        <div style={{color: COR_MARCA, fontSize: 32, fontWeight: 800, marginBottom: 12, textTransform: 'uppercase'}}>
          ✨ SOLUÇÃO PROFISSIONAL
        </div>
        <div style={{color: '#FFFFFF', fontSize: 46, fontWeight: 900, lineHeight: 1.3}}>
          Landing page pronta e vídeo de demonstração para apresentar seu produto
        </div>
      </div>
    </AbsoluteFill>
  );
};

// --- CENA 3: O RESULTADO ---
const CenaResultado: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const dur = 23.95 - 17.58;
  const progress = interpolate(t, [0, dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const scale = interpolate(progress, [0, 1], [1.35, 1.05]);
  const panX = interpolate(progress, [0, 1], [-40, 40]);
  const panY = interpolate(progress, [0, 1], [30, -30]);

  const badgeAnim = spring({frame, fps, config: {damping: 14}});
  const card1Anim = spring({frame: frame - 10, fps, config: {damping: 14}});
  const card2Anim = spring({frame: frame - 25, fps, config: {damping: 14}});

  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: -80, overflow: 'hidden'}}>
        <Img
          src={staticFile('img_3.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${scale}) translate(${panX}px, ${panY}px)`,
            filter: 'brightness(0.35) contrast(1.15)',
          }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(24,24,27,0.8) 0%, rgba(24,24,27,0.95) 100%)',
        }}
      />

      <div style={{position: 'absolute', top: 140, left: 60}}>
        <div
          style={{
            backgroundColor: '#10B981',
            color: '#FFFFFF',
            padding: '12px 28px',
            borderRadius: 16,
            fontSize: 34,
            fontWeight: 900,
            textTransform: 'uppercase',
            boxShadow: '0 8px 25px rgba(16,185,129,0.5)',
            transform: `scale(${badgeAnim})`,
          }}
        >
          {BRIEFING.cenas[3].rotulo}
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 320,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(24, 24, 27, 0.9)',
            border: '2px solid #10B981',
            borderRadius: 24,
            padding: '30px 36px',
            display: 'flex',
            alignItems: 'center',
            gap: 24,
            transform: `translateY(${interpolate(card1Anim, [0, 1], [40, 0])}px)`,
            opacity: card1Anim,
            boxShadow: '0 10px 30px rgba(0,0,0,0.8)',
          }}
        >
          <div style={{fontSize: 44}}>🚀</div>
          <div>
            <div style={{color: '#34D399', fontSize: 30, fontWeight: 800}}>CONFIANÇA</div>
            <div style={{color: '#FFFFFF', fontSize: 38, fontWeight: 900}}>Cliente sente segurança e decide</div>
          </div>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(24, 24, 27, 0.9)',
            border: '2px solid #10B981',
            borderRadius: 24,
            padding: '30px 36px',
            display: 'flex',
            alignItems: 'center',
            gap: 24,
            transform: `translateY(${interpolate(card2Anim, [0, 1], [40, 0])}px)`,
            opacity: card2Anim,
            boxShadow: '0 10px 30px rgba(0,0,0,0.8)',
          }}
        >
          <div style={{fontSize: 44}}>🎯</div>
          <div>
            <div style={{color: '#34D399', fontSize: 30, fontWeight: 800}}>LANDING PAGE</div>
            <div style={{color: '#FFFFFF', fontSize: 38, fontWeight: 900}}>Transforme sua visita em cliente</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// --- CENA 4: CARTÃO FINAL ---
const CenaCartao: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const dur = 27.54 - 23.60;
  const progress = interpolate(t, [0, dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const scale = interpolate(progress, [0, 1], [1.0, 1.15]);
  const pulse = Math.sin(frame * 0.3) * 0.08 + 1.0;
  const animIn = spring({frame, fps, config: {damping: 12}});

  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: -40, overflow: 'hidden'}}>
        <Img
          src={staticFile('img_4.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${scale})`,
            filter: 'blur(8px) brightness(0.25)',
          }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at center, rgba(236,72,153,0.3) 0%, rgba(24,24,27,0.95) 80%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: 60,
          textAlign: 'center',
          transform: `scale(${animIn})`,
        }}
      >
        <div
          style={{
            color: COR_MARCA,
            fontSize: 42,
            fontWeight: 900,
            letterSpacing: 4,
            textTransform: 'uppercase',
            marginBottom: 20,
            textShadow: `0 0 30px ${COR_MARCA}`,
          }}
        >
          {BRIEFING.marca}
        </div>

        <h1
          style={{
            color: '#FFFFFF',
            fontSize: 54,
            fontWeight: 900,
            lineHeight: 1.2,
            marginBottom: 40,
            textShadow: '0 10px 30px rgba(0,0,0,0.9)',
          }}
        >
          {BRIEFING.produto}
        </h1>

        <div
          style={{
            backgroundColor: COR_MARCA,
            color: '#FFFFFF',
            padding: '28px 56px',
            borderRadius: 35,
            fontSize: 44,
            fontWeight: 900,
            textTransform: 'uppercase',
            boxShadow: `0 0 50px rgba(236,72,153,0.9), 0 15px 40px rgba(0,0,0,0.8)`,
            transform: `scale(${pulse})`,
            marginBottom: 36,
            letterSpacing: 2,
          }}
        >
          {BRIEFING.convite}
        </div>

        <div
          style={{
            color: '#A1A1AA',
            fontSize: 36,
            fontWeight: 800,
            letterSpacing: 2,
          }}
        >
          {BRIEFING.arroba}
        </div>
      </div>
    </AbsoluteFill>
  );
};
