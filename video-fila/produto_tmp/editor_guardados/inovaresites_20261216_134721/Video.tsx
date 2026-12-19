import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  staticFile,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  Composition,
} from 'remotion';
import React from 'react';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke} from '../../lib/karaoke';

const {fontFamily} = loadFont();

// Briefing data for inovaresites_20261216_134721
const BRIEFING = {
  marca: 'Inovare Sites',
  produto: 'Landing Page e Comunicação',
  cores: {
    marca: '#EC4899',
    apoio: '#18181B',
    fundo_escuro: '#18181B',
    destaque: '#EC4899',
    texto_sobre_marca: '#FFFFFF',
  },
  arroba: '@inovaresites',
  convite: 'Chame no direct',
  gancho_tela: 'Produto confuso na web?',
  duracao_s: 31.1,
  cenas: [
    {
      n: 0,
      ini: 0.0,
      fim: 5.7,
      tipo: 'pergunta',
      fala: 'Esse modelo de landing page com vídeo funciona para o meu tipo de produto?',
      rotulo: null,
      foto: 'img_0.jpg',
    },
    {
      n: 1,
      ini: 5.35,
      fim: 12.87,
      tipo: 'dono',
      fala: 'Eu tentava explicar meu produto só com textos longos, mas o visitante ia embora sem entender.',
      rotulo: 'O problema',
      video: 'dono_1.mp4',
    },
    {
      n: 2,
      ini: 12.52,
      fim: 20.21,
      tipo: 'veo',
      fala: 'A landing page pronta com vídeo de demonstração apresenta seu produto e mostra ele funcionando de verdade.',
      rotulo: 'Como funciona',
      video: 'video_2.mp4',
    },
    {
      n: 3,
      ini: 19.86,
      fim: 27.51,
      tipo: 'dono',
      fala: 'Hoje a apresentação é clara e o interessado entende rápido, transformando cada visita em cliente.',
      rotulo: 'O resultado',
      video: 'dono_3.mp4',
    },
    {
      n: 4,
      ini: 27.16,
      fim: 31.1,
      tipo: 'cartao',
      fala: 'Chame a gente no direct.',
      rotulo: null,
      foto: 'img_4.jpg',
    },
  ],
  palavras: [
    {p: 'Esse', ini: 0.318, fim: 0.534, cena: 0},
    {p: 'modelo', ini: 0.546, fim: 0.943, cena: 0},
    {p: 'de', ini: 0.955, fim: 1.051, cena: 0},
    {p: 'landing', ini: 1.063, fim: 1.448, cena: 0},
    {p: 'page', ini: 1.46, fim: 1.808, cena: 0},
    {p: 'com', ini: 1.821, fim: 2.001, cena: 0},
    {p: 'vídeo', ini: 2.013, fim: 2.289, cena: 0},
    {p: 'funciona', ini: 2.301, fim: 2.89, cena: 0},
    {p: 'para', ini: 2.902, fim: 3.07, cena: 0},
    {p: 'o', ini: 3.082, fim: 3.107, cena: 0},
    {p: 'meu', ini: 3.119, fim: 3.263, cena: 0},
    {p: 'tipo', ini: 3.275, fim: 3.563, cena: 0},
    {p: 'de', ini: 3.575, fim: 3.659, cena: 0},
    {p: 'produto', ini: 3.671, fim: 4.224, cena: 0, quebraApos: true},
    {p: 'Eu', ini: 6.128, fim: 6.668, cena: 1},
    {p: 'tentava', ini: 6.668, fim: 7.068, cena: 1},
    {p: 'explicar', ini: 7.068, fim: 7.448, cena: 1},
    {p: 'meu', ini: 7.448, fim: 7.648, cena: 1},
    {p: 'produto', ini: 7.648, fim: 8.068, cena: 1},
    {p: 'só', ini: 8.068, fim: 8.368, cena: 1},
    {p: 'com', ini: 8.368, fim: 8.588, cena: 1},
    {p: 'textos', ini: 8.588, fim: 9.068, cena: 1},
    {p: 'longos,', ini: 9.068, fim: 9.848, cena: 1},
    {p: 'mas', ini: 10.168, fim: 10.308, cena: 1},
    {p: 'o', ini: 10.308, fim: 10.588, cena: 1},
    {p: 'visitante', ini: 10.588, fim: 10.968, cena: 1},
    {p: 'ia', ini: 10.968, fim: 11.108, cena: 1},
    {p: 'embora', ini: 11.108, fim: 11.408, cena: 1},
    {p: 'sem', ini: 11.408, fim: 11.648, cena: 1},
    {p: 'entender.', ini: 11.648, fim: 12.068, cena: 1, quebraApos: true},
    {p: 'A', ini: 13.012, fim: 13.096, cena: 2},
    {p: 'landing', ini: 13.108, fim: 13.492, cena: 2},
    {p: 'page', ini: 13.504, fim: 13.817, cena: 2},
    {p: 'pronta', ini: 13.829, fim: 14.177, cena: 2},
    {p: 'com', ini: 14.189, fim: 14.394, cena: 2},
    {p: 'vídeo', ini: 14.406, fim: 14.706, cena: 2},
    {p: 'de', ini: 14.718, fim: 14.814, cena: 2},
    {p: 'demonstração', ini: 14.826, fim: 15.536, cena: 2},
    {p: 'apresenta', ini: 15.548, fim: 16.076, cena: 2},
    {p: 'seu', ini: 16.088, fim: 16.257, cena: 2},
    {p: 'produto', ini: 16.269, fim: 16.798, cena: 2},
    {p: 'e', ini: 16.858, fim: 16.942, cena: 2},
    {p: 'mostra', ini: 16.954, fim: 17.399, cena: 2},
    {p: 'ele', ini: 17.411, fim: 17.591, cena: 2},
    {p: 'funcionando', ini: 17.603, fim: 18.204, cena: 2},
    {p: 'de', ini: 18.216, fim: 18.3, cena: 2},
    {p: 'verdade', ini: 18.312, fim: 18.913, cena: 2, quebraApos: true},
    {p: 'Hoje', ini: 20.608, fim: 21.268, cena: 3},
    {p: 'a', ini: 21.268, fim: 21.488, cena: 3},
    {p: 'apresentação', ini: 21.488, fim: 21.948, cena: 3},
    {p: 'é', ini: 21.948, fim: 22.228, cena: 3},
    {p: 'clara', ini: 22.228, fim: 22.488, cena: 3},
    {p: 'e', ini: 22.488, fim: 22.688, cena: 3},
    {p: 'o', ini: 22.688, fim: 22.848, cena: 3},
    {p: 'interessado', ini: 22.848, fim: 23.308, cena: 3},
    {p: 'entende', ini: 23.308, fim: 23.628, cena: 3},
    {p: 'rápido,', ini: 23.628, fim: 24.268, cena: 3},
    {p: 'transformando', ini: 24.668, fim: 25.208, cena: 3},
    {p: 'cada', ini: 25.208, fim: 25.488, cena: 3},
    {p: 'visita', ini: 25.488, fim: 25.928, cena: 3},
    {p: 'em', ini: 25.928, fim: 26.148, cena: 3},
    {p: 'cliente.', ini: 26.148, fim: 26.708, cena: 3, quebraApos: true},
    {p: 'Chame', ini: 27.651, fim: 28.0, cena: 4},
    {p: 'a', ini: 28.012, fim: 28.072, cena: 4},
    {p: 'gente', ini: 28.084, fim: 28.408, cena: 4},
    {p: 'no', ini: 28.42, fim: 28.516, cena: 4},
    {p: 'direct', ini: 28.529, fim: 29.142, cena: 4},
  ],
};

// Top Progress Bar
const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const progress = frame / durationInFrames;
  return (
    <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 8, zIndex: 100, background: 'rgba(255,255,255,0.1)'}}>
      <div style={{width: `${progress * 100}%`, height: '100%', background: BRIEFING.cores.marca}} />
    </div>
  );
};

// Cena 0: Pergunta
const CenaPergunta: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 171], [1, 1.08], {extrapolateRight: 'clamp'});
  const opacity = interpolate(frame, [0, 15], [0, 1], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: BRIEFING.cores.fundo_escuro, opacity}}>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <img
          src={staticFile('img_0.jpg')}
          style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`, filter: 'brightness(0.45)'}}
        />
      </div>
      {/* Badge gancho */}
      <div style={{position: 'absolute', top: 120, left: 60, right: 60, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: BRIEFING.cores.marca, color: '#fff', padding: '12px 28px', borderRadius: 30, fontSize: 34, fontFamily, fontWeight: 900, textTransform: 'uppercase', boxShadow: '0 10px 25px rgba(0,0,0,0.5)'}}>
          {BRIEFING.gancho_tela}
        </div>
      </div>
      {/* Main question title */}
      <div style={{position: 'absolute', top: 380, left: 80, right: 80, textAlign: 'center'}}>
        <h1 style={{color: '#FFFFFF', fontSize: 58, fontFamily, fontWeight: 900, lineHeight: 1.2, textShadow: '0 4px 20px rgba(0,0,0,0.8)'}}>
          Esse modelo de landing page com vídeo <span style={{color: BRIEFING.cores.marca}}>funciona</span> para o seu produto?
        </h1>
      </div>
    </AbsoluteFill>
  );
};

// Cena 1: Dono (O problema)
const CenaDono1: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 225], [1, 1.05], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: BRIEFING.cores.fundo_escuro}}>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <OffthreadVideo
          src={staticFile('dono_1.mp4')}
          muted
          style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`}}
        />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(24,24,27,0.8) 0%, rgba(24,24,27,0.2) 40%, rgba(24,24,27,0.8) 80%)'}} />
      </div>
      {/* Rótulo superior */}
      <div style={{position: 'absolute', top: 120, left: 60, display: 'flex', alignItems: 'center', gap: 12}}>
        <div style={{background: '#EF4444', width: 16, height: 16, borderRadius: '50%', boxShadow: '0 0 12px #EF4444'}} />
        <span style={{color: '#FFF', fontSize: 36, fontFamily, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 2}}>
          O Problema
        </span>
      </div>
      {/* Context card */}
      <div style={{position: 'absolute', top: 220, left: 60, right: 60, background: 'rgba(24,24,27,0.85)', padding: '24px 32px', borderRadius: 20, border: '1.5px solid rgba(255,255,255,0.15)'}}>
        <p style={{color: '#E4E4E7', fontSize: 38, fontFamily, fontWeight: 700, margin: 0, lineHeight: 1.3}}>
          Explicação longa sem vídeo = Visitante vai embora sem entender.
        </p>
      </div>
    </AbsoluteFill>
  );
};

// Cena 2: Veo (Como funciona)
const CenaVeo2: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 230], [1, 1.06], {extrapolateRight: 'clamp'});
  const slideIn = interpolate(frame, [0, 15], [50, 0], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: BRIEFING.cores.fundo_escuro}}>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <OffthreadVideo
          src={staticFile('video_2.mp4')}
          muted
          style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`, filter: 'brightness(0.6)'}}
        />
      </div>
      {/* Rótulo superior */}
      <div style={{position: 'absolute', top: 120, left: 60, display: 'flex', alignItems: 'center', gap: 12, transform: `translateY(${slideIn}px)`}}>
        <div style={{background: BRIEFING.cores.marca, width: 16, height: 16, borderRadius: '50%', boxShadow: `0 0 12px ${BRIEFING.cores.marca}`}} />
        <span style={{color: '#FFF', fontSize: 36, fontFamily, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 2}}>
          Como Funciona
        </span>
      </div>
      {/* Cards flotantes */}
      <div style={{position: 'absolute', top: 240, left: 60, right: 60, display: 'flex', flexDirection: 'column', gap: 20}}>
        <div style={{background: 'rgba(24,24,27,0.9)', padding: '20px 28px', borderRadius: 16, border: `2px solid ${BRIEFING.cores.marca}`}}>
          <span style={{color: BRIEFING.cores.marca, fontSize: 32, fontFamily, fontWeight: 900}}>✓ Landing Page Pronta</span>
          <p style={{color: '#FFF', fontSize: 34, fontFamily, fontWeight: 700, margin: '8px 0 0 0'}}>Vídeo de demonstração em destaque</p>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 3: Dono 3 (O resultado)
const CenaDono3: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 228], [1, 1.05], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: BRIEFING.cores.fundo_escuro}}>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <OffthreadVideo
          src={staticFile('dono_3.mp4')}
          muted
          style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`}}
        />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(24,24,27,0.85) 0%, rgba(24,24,27,0.2) 40%, rgba(24,24,27,0.85) 80%)'}} />
      </div>
      {/* Rótulo superior */}
      <div style={{position: 'absolute', top: 120, left: 60, display: 'flex', alignItems: 'center', gap: 12}}>
        <div style={{background: '#10B981', width: 16, height: 16, borderRadius: '50%', boxShadow: '0 0 12px #10B981'}} />
        <span style={{color: '#FFF', fontSize: 36, fontFamily, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 2}}>
          O Resultado
        </span>
      </div>
      {/* Context card */}
      <div style={{position: 'absolute', top: 220, left: 60, right: 60, background: 'rgba(24,24,27,0.85)', padding: '24px 32px', borderRadius: 20, border: '1.5px solid rgba(255,255,255,0.15)'}}>
        <p style={{color: '#E4E4E7', fontSize: 38, fontFamily, fontWeight: 700, margin: 0, lineHeight: 1.3}}>
          Apresentação clara que transforma visitas em clientes.
        </p>
      </div>
    </AbsoluteFill>
  );
};

// Cena 4: Cartão Final
const CenaCartao: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = Math.sin(frame * 0.15) * 0.04 + 1;

  return (
    <AbsoluteFill style={{backgroundColor: BRIEFING.cores.fundo_escuro}}>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <img
          src={staticFile('img_4.jpg')}
          style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.3) blur(8px)'}}
        />
        <div style={{position: 'absolute', inset: 0, background: 'rgba(24,24,27,0.8)'}} />
      </div>
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 60, textAlign: 'center'}}>
        <h2 style={{color: BRIEFING.cores.marca, fontSize: 52, fontFamily, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 3, margin: '0 0 16px 0'}}>
          {BRIEFING.marca}
        </h2>
        <p style={{color: '#FFFFFF', fontSize: 44, fontFamily, fontWeight: 800, lineHeight: 1.3, margin: '0 0 50px 0', maxWidth: 900}}>
          Landing page pronta e vídeo de demonstração para o seu produto.
        </p>
        <div style={{transform: `scale(${pulse})`, background: BRIEFING.cores.marca, color: '#FFFFFF', padding: '24px 60px', borderRadius: 32, fontSize: 42, fontFamily, fontWeight: 900, boxShadow: `0 15px 40px rgba(236, 72, 153, 0.5)`, textTransform: 'uppercase', marginBottom: 30}}>
          {BRIEFING.convite}
        </div>
        <div style={{color: '#CBD5E1', fontSize: 36, fontFamily, fontWeight: 700}}>
          {BRIEFING.arroba}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: BRIEFING.cores.fundo_escuro}}>
      {/* Trilha Sonora e Narração */}
      <Audio src={staticFile('narracao.mp3')} volume={1.0} />
      <Audio src={staticFile('trilha.mp3')} volume={0.15} />

      {/* Cenas com base estrita no briefing */}
      <Sequence from={0} durationInFrames={Math.round(5.7 * 30)}>
        <CenaPergunta />
      </Sequence>
      <Sequence from={Math.round(5.35 * 30)} durationInFrames={Math.round((12.87 - 5.35) * 30)}>
        <CenaDono1 />
      </Sequence>
      <Sequence from={Math.round(12.52 * 30)} durationInFrames={Math.round((20.21 - 12.52) * 30)}>
        <CenaVeo2 />
      </Sequence>
      <Sequence from={Math.round(19.86 * 30)} durationInFrames={Math.round((27.51 - 19.86) * 30)}>
        <CenaDono3 />
      </Sequence>
      <Sequence from={Math.round(27.16 * 30)} durationInFrames={Math.round((31.1 - 27.16) * 30)}>
        <CenaCartao />
      </Sequence>

      {/* Barra de Progresso e Legenda Karaoke Global */}
      <ProgressBar />
      <Karaoke
        palavras={BRIEFING.palavras}
        fontFamily={fontFamily}
        destaque={BRIEFING.cores.destaque}
        textoDestaque="#FFFFFF"
        tamanho={48}
        base={380}
      />
    </AbsoluteFill>
  );
};

export const Raiz: React.FC = () => {
  const {duracao_s} = BRIEFING;
  return (
    <AbsoluteFill>
      <Composition
        id="Main"
        component={MainVideo}
        fps={30}
        width={1080}
        height={1920}
        durationInFrames={Math.ceil(duracao_s * 30)}
      />
    </AbsoluteFill>
  );
};
