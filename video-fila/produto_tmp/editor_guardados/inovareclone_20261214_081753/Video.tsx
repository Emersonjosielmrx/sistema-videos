import {
  AbsoluteFill,
  Audio,
  Composition,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import React from 'react';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke} from '../../lib/karaoke';

const {fontFamily} = loadFont();

const briefing = {
  "marca": "Inovare Clone",
  "produto": "Avatar IA",
  "publico": "",
  "fatos": [
    "Avatar com IA da pessoa, posturas automaticas",
    "Seu avatar com IA todo dia",
    "Tenha seu próprio avatar IA postando todo dia nas redes. Posturas automáticas, fala em português, cem por cento seu."
  ],
  "cliente_real": false,
  "cores": {
    "marca": "#8B5CF6",
    "apoio": "#1F2937",
    "fundo_escuro": "#1F2937",
    "destaque": "#8B5CF6",
    "texto_sobre_marca": "#FFFFFF"
  },
  "arroba": "@inovareclone",
  "convite": "Chame no direct",
  "convite_voz": "Chame a gente no direct.",
  "titulo": "Avatar IA: seu perfil ativo todo dia",
  "gancho_tela": "PERDE CLIENTE TODO DIA?",
  "duracao_s": 32.39,
  "palavras": [
    {"p": "Seu", "ini": 0.318, "fim": 0.595, "cena": 0},
    {"p": "perfil", "ini": 0.607, "fim": 0.955, "cena": 0},
    {"p": "fica", "ini": 0.967, "fim": 1.244, "cena": 0},
    {"p": "dias", "ini": 1.256, "fim": 1.532, "cena": 0},
    {"p": "sem", "ini": 1.544, "fim": 1.7, "cena": 0},
    {"p": "postar", "ini": 1.712, "fim": 2.169, "cena": 0},
    {"p": "e", "ini": 2.181, "fim": 2.253, "cena": 0},
    {"p": "o", "ini": 2.265, "fim": 2.313, "cena": 0},
    {"p": "cliente", "ini": 2.325, "fim": 2.758, "cena": 0},
    {"p": "não", "ini": 2.77, "fim": 2.962, "cena": 0},
    {"p": "vê", "ini": 2.974, "fim": 3.107, "cena": 0},
    {"p": "sua", "ini": 3.119, "fim": 3.275, "cena": 0},
    {"p": "empresa", "ini": 3.287, "fim": 3.864, "cena": 0},
    {"p": "Minha", "ini": 5.481, "fim": 5.661, "cena": 1},
    {"p": "empresa", "ini": 5.673, "fim": 6.13, "cena": 1},
    {"p": "postava", "ini": 6.142, "fim": 6.599, "cena": 1},
    {"p": "só", "ini": 6.611, "fim": 6.803, "cena": 1},
    {"p": "de", "ini": 6.815, "fim": 6.947, "cena": 1},
    {"p": "vez", "ini": 6.959, "fim": 7.116, "cena": 1},
    {"p": "em", "ini": 7.128, "fim": 7.272, "cena": 1},
    {"p": "quando", "ini": 7.284, "fim": 7.681, "cena": 1},
    {"p": "O", "ini": 7.931, "fim": 8.015, "cena": 1},
    {"p": "perfil", "ini": 8.027, "fim": 8.364, "cena": 1},
    {"p": "ficava", "ini": 8.376, "fim": 8.736, "cena": 1},
    {"p": "parado", "ini": 8.748, "fim": 9.241, "cena": 1},
    {"p": "e", "ini": 9.253, "fim": 9.325, "cena": 1},
    {"p": "quem", "ini": 9.337, "fim": 9.47, "cena": 1},
    {"p": "chegava", "ini": 9.482, "fim": 9.878, "cena": 1},
    {"p": "não", "ini": 9.89, "fim": 10.058, "cena": 1},
    {"p": "via", "ini": 10.071, "fim": 10.287, "cena": 1},
    {"p": "nada", "ini": 10.299, "fim": 10.575, "cena": 1},
    {"p": "novo", "ini": 10.587, "fim": 10.972, "cena": 1},
    {"p": "O", "ini": 12.413, "fim": 12.497, "cena": 2},
    {"p": "Avatar", "ini": 12.509, "fim": 12.918, "cena": 2},
    {"p": "IA", "ini": 12.93, "fim": 14.228, "cena": 2},
    {"p": "é", "ini": 14.252, "fim": 14.312, "cena": 2},
    {"p": "você", "ini": 14.324, "fim": 14.589, "cena": 2},
    {"p": "em", "ini": 14.601, "fim": 14.757, "cena": 2},
    {"p": "vídeo", "ini": 14.769, "fim": 15.141, "cena": 2},
    {"p": "com", "ini": 15.238, "fim": 15.382, "cena": 2},
    {"p": "fala", "ini": 15.394, "fim": 15.646, "cena": 2},
    {"p": "em", "ini": 15.658, "fim": 15.73, "cena": 2},
    {"p": "português", "ini": 15.742, "fim": 16.199, "cena": 2},
    {"p": "e", "ini": 16.211, "fim": 16.331, "cena": 2},
    {"p": "posturas", "ini": 16.355, "fim": 16.764, "cena": 2},
    {"p": "automáticas", "ini": 16.776, "fim": 17.605, "cena": 2},
    {"p": "publicando", "ini": 17.81, "fim": 18.411, "cena": 2},
    {"p": "todo", "ini": 18.459, "fim": 18.783, "cena": 2},
    {"p": "dia", "ini": 18.795, "fim": 19.048, "cena": 2},
    {"p": "nas", "ini": 19.06, "fim": 19.24, "cena": 2},
    {"p": "redes", "ini": 19.252, "fim": 19.733, "cena": 2},
    {"p": "Hoje", "ini": 21.169, "fim": 21.409, "cena": 3},
    {"p": "meu", "ini": 21.421, "fim": 21.566, "cena": 3},
    {"p": "perfil", "ini": 21.578, "fim": 21.95, "cena": 3},
    {"p": "tem", "ini": 21.962, "fim": 22.095, "cena": 3},
    {"p": "presença", "ini": 22.107, "fim": 22.515, "cena": 3},
    {"p": "constante", "ini": 22.527, "fim": 23.164, "cena": 3},
    {"p": "com", "ini": 23.224, "fim": 23.333, "cena": 3},
    {"p": "meu", "ini": 23.345, "fim": 23.477, "cena": 3},
    {"p": "avatar", "ini": 23.489, "fim": 23.885, "cena": 3},
    {"p": "com", "ini": 23.897, "fim": 24.03, "cena": 3},
    {"p": "IA", "ini": 24.042, "fim": 25.256, "cena": 3},
    {"p": "aparecendo", "ini": 25.268, "fim": 25.821, "cena": 3},
    {"p": "todo", "ini": 25.845, "fim": 26.145, "cena": 3},
    {"p": "dia", "ini": 26.157, "fim": 26.458, "cena": 3},
    {"p": "cem", "ini": 26.518, "fim": 26.758, "cena": 3},
    {"p": "por", "ini": 26.77, "fim": 26.902, "cena": 3},
    {"p": "cento", "ini": 26.914, "fim": 27.239, "cena": 3},
    {"p": "meu", "ini": 27.251, "fim": 27.503, "cena": 3},
    {"p": "Chame", "ini": 28.941, "fim": 29.29, "cena": 4},
    {"p": "a", "ini": 29.302, "fim": 29.362, "cena": 4},
    {"p": "gente", "ini": 29.374, "fim": 29.698, "cena": 4},
    {"p": "no", "ini": 29.71, "fim": 29.806, "cena": 4},
    {"p": "direct", "ini": 29.819, "fim": 30.432, "cena": 4}
  ]
};

export const MainComponent: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const duracao = briefing.duracao_s;

  return (
    <AbsoluteFill style={{backgroundColor: '#0B0D13', overflow: 'hidden', fontFamily}}>
      <Audio src={staticFile('trilha.mp3')} volume={0.12} />
      <Audio src={staticFile('narracao.mp3')} volume={1.0} />

      {t >= 0 && t < 5.38 && <Cena0 t={t} />}
      {t >= 4.99 && t < 12.32 && <Cena1 t={t} />}
      {t >= 11.92 && t < 21.08 && <Cena2 t={t} />}
      {t >= 20.68 && t < 28.85 && <Cena3 t={t} />}
      {t >= 28.45 && t <= duracao + 0.1 && <Cena4 t={t} />}

      <Karaoke
        palavras={briefing.palavras as any}
        fontFamily={fontFamily}
        destaque={briefing.cores.destaque}
        textoDestaque="#FFFFFF"
        tamanho={46}
        base={380}
      />
    </AbsoluteFill>
  );
};

export const Raiz: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={MainComponent}
      durationInFrames={Math.ceil(briefing.duracao_s * 30)}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};

// --- CENA 0 ---
const Cena0: React.FC<{t: number}> = ({t}) => {
  const localT = t - 0.0;
  const progress = localT / 5.34;
  const zoom = interpolate(progress, [0, 1], [1.0, 1.45]);
  const panX = interpolate(progress, [0, 1], [-40, 40]);
  const panY = interpolate(progress, [0, 1], [-30, 30]);
  const opacity = interpolate(t, [0, 0.3, 5.0, 5.34], [0, 1, 1, 0]);
  const floatY = Math.sin(localT * 6) * 16;
  const scaleText = interpolate(localT, [0, 0.3, 0.7, 1.2, 5.34], [0.8, 1.08, 1.0, 1.05, 1.0], {extrapolateRight: 'clamp'});
  const pulseBadge = Math.sin(localT * 8) * 0.05 + 1.0;

  return (
    <AbsoluteFill style={{opacity}}>
      <div style={{position: 'absolute', inset: -80, transform: `scale(${zoom}) translateX(${panX}px) translateY(${panY}px)`, transition: 'transform 0.1s linear'}}>
        <img src={staticFile('img_0.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(11,13,19,0.7) 0%, rgba(11,13,19,0.92) 100%)'}} />
      </div>

      <div style={{position: 'absolute', top: 180, left: 60, right: 60, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid rgba(139, 92, 246, 0.4)', paddingBottom: 15, transform: `translateY(${floatY}px)`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
          <div style={{width: 14, height: 14, backgroundColor: '#8B5CF6', borderRadius: '50%', boxShadow: '0 0 15px #8B5CF6'}} />
          <span style={{color: '#8B5CF6', fontSize: 30, fontWeight: 900, letterSpacing: 2}}>INOVARE CLONE</span>
        </div>
        <span style={{color: '#9CA3AF', fontSize: 26, fontWeight: 700}}>AVATAR IA</span>
      </div>

      <div style={{position: 'absolute', top: 280, left: 60, right: 60, backgroundColor: 'rgba(139, 92, 246, 0.25)', border: '2px solid #8B5CF6', borderRadius: 16, padding: '16px 24px', textAlign: 'center', boxShadow: '0 10px 30px rgba(139, 92, 246, 0.4)', transform: `scale(${pulseBadge})`}}>
        <span style={{color: '#FFFFFF', fontSize: 36, fontWeight: 900, textTransform: 'uppercase'}}>{briefing.gancho_tela}</span>
      </div>

      <div style={{position: 'absolute', top: 520, left: 60, right: 60, textAlign: 'center'}}>
        <div style={{color: '#A78BFA', fontSize: 42, fontWeight: 900, textTransform: 'uppercase', marginBottom: 15, opacity: interpolate(localT, [0.2, 0.6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>DIRETO AO PONTO</div>
        <div style={{color: '#FFFFFF', fontSize: 58, fontWeight: 900, lineHeight: 1.15, textShadow: '0 4px 25px rgba(0,0,0,0.9)', transform: `scale(${scaleText})`}}>SEU PERFIL FICA DIAS SEM POSTAR?</div>
      </div>
    </AbsoluteFill>
  );
};

// --- CENA 1 ---
const Cena1: React.FC<{t: number}> = ({t}) => {
  const localT = t - 4.99;
  const progress = localT / 7.28;
  const zoom = interpolate(progress, [0, 1], [1.0, 1.35]);
  const translateY = interpolate(progress, [0, 1], [0, -40]);
  const opacity = interpolate(localT, [0, 0.3, 7.0, 7.28], [0, 1, 1, 0]);

  const slide1 = interpolate(localT, [0.2, 0.6], [50, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const alpha1 = interpolate(localT, [0.2, 0.5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{opacity}}>
      <div style={{position: 'absolute', inset: -60, transform: `scale(${zoom}) translateY(${translateY}px)`, transition: 'transform 0.1s linear'}}>
        <img src={staticFile('img_1.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.35)'}} />
      </div>

      <div style={{position: 'absolute', top: 180, left: 60, right: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <div style={{backgroundColor: '#8B5CF6', color: '#FFF', padding: '8px 20px', borderRadius: 12, fontSize: 26, fontWeight: 900}}>DEPOIMENTO</div>
          <span style={{color: '#D1D5DB', fontSize: 24, fontWeight: 700}}>História real</span>
        </div>
      </div>

      <div style={{position: 'absolute', top: 380, left: 60, right: 60, display: 'flex', flexDirection: 'column', gap: 30}}>
        <div style={{transform: `translateY(${slide1}px)`, opacity: alpha1, backgroundColor: 'rgba(139, 92, 246, 0.18)', border: '2px solid #8B5CF6', borderRadius: 28, padding: 40, backdropFilter: 'blur(10px)', boxShadow: '0 15px 40px rgba(0,0,0,0.5)'}}>
          <div style={{color: '#FFFFFF', fontSize: 44, fontWeight: 800, lineHeight: 1.35, textAlign: 'center'}}>"Minha empresa postava só de vez em quando. O perfil ficava parado..."</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// --- CENA 2 ---
const Cena2: React.FC<{t: number}> = ({t}) => {
  const localT = t - 11.92;
  const progress = localT / 9.16;
  const zoom = interpolate(progress, [0, 1], [1.0, 1.3]);
  const opacity = interpolate(localT, [0, 0.3, 8.8, 9.11], [0, 1, 1, 0]);

  const floatCard = Math.sin(localT * 3) * 8;

  return (
    <AbsoluteFill style={{opacity}}>
      <div style={{position: 'absolute', inset: -60, transform: `scale(${zoom})`, transition: 'transform 0.1s linear'}}>
        <img src={staticFile('img_2.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.3)'}} />
      </div>

      <div style={{position: 'absolute', top: 160, left: 60, display: 'flex', alignItems: 'center', gap: 12}}>
        <div style={{backgroundColor: '#8B5CF6', color: '#FFF', padding: '8px 20px', borderRadius: 12, fontSize: 26, fontWeight: 900}}>COMO FUNCIONA</div>
        <span style={{color: '#D1D5DB', fontSize: 24, fontWeight: 700}}>Avatar IA</span>
      </div>

      <div style={{position: 'absolute', top: 290, left: 50, right: 50, backgroundColor: 'rgba(15, 23, 42, 0.95)', border: '2px solid rgba(139, 92, 246, 0.6)', borderRadius: 28, padding: 30, boxShadow: '0 20px 50px rgba(0,0,0,0.8)', transform: `translateY(${floatCard}px)`}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: 12}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <div style={{width: 44, height: 44, borderRadius: '50%', backgroundColor: '#8B5CF6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 900, color: '#FFF'}}>IC</div>
            <div>
              <div style={{color: '#FFF', fontSize: 26, fontWeight: 900}}>Inovare Clone</div>
              <div style={{color: '#10B981', fontSize: 18, fontWeight: 700}}>Online agora</div>
            </div>
          </div>
          <div style={{backgroundColor: 'rgba(139, 92, 246, 0.25)', color: '#D8B4FE', padding: '6px 14px', borderRadius: 10, fontSize: 16, fontWeight: 800, border: '1px solid #8B5CF6'}}>Simulação</div>
        </div>

        <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
          <div style={{alignSelf: 'flex-start', backgroundColor: '#1E293B', padding: '16px 22px', borderRadius: 18, maxWidth: '85%', border: '1px solid rgba(255,255,255,0.08)'}}>
            <div style={{color: '#E2E8F0', fontSize: 26, fontWeight: 700}}>Vi o vídeo de vocês hoje. Vocês atendem esta semana?</div>
          </div>
          <div style={{alignSelf: 'flex-end', backgroundColor: '#8B5CF6', padding: '16px 22px', borderRadius: 18, maxWidth: '85%', boxShadow: '0 4px 15px rgba(139,92,246,0.4)'}}>
            <div style={{color: '#FFFFFF', fontSize: 26, fontWeight: 700}}>Atendemos sim! Posso ajudar com o que você precisa?</div>
          </div>
        </div>

        <div style={{marginTop: 24, backgroundColor: 'rgba(139, 92, 246, 0.2)', border: '1.5px solid #8B5CF6', borderRadius: 14, padding: 16, textAlign: 'center'}}>
          <div style={{color: '#E9D5FF', fontSize: 24, fontWeight: 900, letterSpacing: 0.5}}>✨ FALA EM PORTUGUÊS & POSTURAS AUTOMÁTICAS</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// --- CENA 3 ---
const Cena3: React.FC<{t: number}> = ({t}) => {
  const localT = t - 20.68;
  const progress = localT / 8.17;
  const zoom = interpolate(progress, [0, 1], [1.0, 1.45]);
  const panX = interpolate(progress, [0, 1], [-30, 30]);
  const panY = interpolate(progress, [0, 1], [20, -20]);
  const opacity = interpolate(localT, [0, 0.3, 7.8, 8.12], [0, 1, 1, 0]);

  const scaleCard1 = interpolate(localT, [0.1, 0.5], [0.9, 1.0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const alphaCard1 = interpolate(localT, [0.1, 0.4], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{opacity}}>
      <div style={{position: 'absolute', inset: -80, transform: `scale(${zoom}) translateX(${panX}px) translateY(${panY}px)`, transition: 'transform 0.1s linear'}}>
        <img src={staticFile('img_3.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.35)'}} />
      </div>

      <div style={{position: 'absolute', top: 180, left: 60, display: 'flex', alignItems: 'center', gap: 12}}>
        <div style={{backgroundColor: '#10B981', color: '#FFF', padding: '8px 20px', borderRadius: 12, fontSize: 26, fontWeight: 900}}>O RESULTADO</div>
        <span style={{color: '#D1D5DB', fontSize: 24, fontWeight: 700}}>Presença Constante</span>
      </div>

      <div style={{position: 'absolute', top: 350, left: 60, right: 60, display: 'flex', flexDirection: 'column', gap: 25}}>
        <div style={{transform: `scale(${scaleCard1})`, opacity: alphaCard1, backgroundColor: 'rgba(16, 185, 129, 0.18)', border: '2px solid #10B981', borderRadius: 24, padding: 36}}>
          <div style={{color: '#6EE7B7', fontSize: 32, fontWeight: 900, marginBottom: 10}}>🚀 PRESENÇA CONSTANTE</div>
          <div style={{color: '#FFFFFF', fontSize: 38, fontWeight: 800, lineHeight: 1.3}}>"Hoje meu perfil tem presença constante, com meu avatar com IA aparecendo todo dia..."</div>
        </div>

        <div style={{transform: `scale(${scaleCard1})`, opacity: alphaCard1, backgroundColor: 'rgba(31, 41, 55, 0.92)', border: '2px solid rgba(255,255,255,0.15)', borderRadius: 24, padding: 30, textAlign: 'center'}}>
          <div style={{color: '#FFFFFF', fontSize: 36, fontWeight: 900}}>💯 CEM POR CENTO SEU</div>
          <div style={{color: '#9CA3AF', fontSize: 24, fontWeight: 700, marginTop: 8}}>Autoridade e vendas automáticas todos os dias.</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// --- CENA 4 ---
const Cena4: React.FC<{t: number}> = ({t}) => {
  const localT = t - 28.45;
  const pulse = Math.sin(localT * 8) * 0.08 + 1.0;
  const bgZoom = interpolate(localT, [0, 3.94], [1.0, 1.2]);

  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: -60, transform: `scale(${bgZoom})`, transition: 'transform 0.1s linear'}}>
        <img src={staticFile('img_4.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.2) blur(8px)'}} />
        <div style={{position: 'absolute', inset: 0, backgroundColor: 'rgba(139, 92, 246, 0.35)', mixBlendMode: 'overlay'}} />
        <div style={{position: 'absolute', inset: 0, backgroundColor: 'rgba(11, 13, 19, 0.85)'}} />
      </div>

      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 60, textAlign: 'center'}}>
        <div style={{width: 140, height: 140, borderRadius: '50%', backgroundColor: '#8B5CF6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 58, fontWeight: 900, color: '#FFF', boxShadow: '0 0 60px rgba(139, 92, 246, 0.8)', marginBottom: 35, border: '4px solid rgba(255,255,255,0.2)'}}>IC</div>

        <div style={{color: '#FFFFFF', fontSize: 56, fontWeight: 900, marginBottom: 15, textTransform: 'uppercase', letterSpacing: 1, textShadow: '0 4px 20px rgba(139,92,246,0.5)'}}>Inovare Clone</div>

        <div style={{color: '#E9D5FF', fontSize: 34, fontWeight: 700, marginBottom: 50, maxWidth: 820, lineHeight: 1.35}}>Tenha seu próprio avatar IA postando todo dia nas redes.</div>

        <div style={{transform: `scale(${pulse})`, backgroundColor: '#8B5CF6', color: '#FFFFFF', padding: '26px 65px', borderRadius: 32, fontSize: 40, fontWeight: 900, boxShadow: '0 20px 50px rgba(139, 92, 246, 0.9)', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 25, border: '2px solid rgba(255,255,255,0.3)'}}>
          {briefing.arroba}
        </div>
      </div>
    </AbsoluteFill>
  );
};
