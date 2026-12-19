import { Composition, staticFile } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Montserrat';
import { Karaoke, PalavraK } from '../../lib/karaoke';
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';

const { fontFamily } = loadFont();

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
  "titulo": "Avatar IA postando todo dia nas redes",
  "gancho_tela": "Avatar IA idêntico?",
  "duracao_s": 29.72,
  "cenas": [
    {
      "n": 0,
      "ini": 0.0,
      "fim": 3.71,
      "tipo": "pergunta",
      "fala": "O avatar fica realmente igual a mim?",
      "rotulo": null,
      "conversa": null,
      "foto": "img_0.jpg"
    },
    {
      "n": 1,
      "ini": 3.36,
      "fim": 11.04,
      "tipo": "dono",
      "fala": "Eu tinha receio de aparecer em vídeo e parecer artificial para os meus clientes.",
      "rotulo": "O problema",
      "conversa": null,
      "video": "dono_1.mp4"
    },
    {
      "n": 2,
      "ini": 10.69,
      "fim": 18.16,
      "tipo": "imagem",
      "fala": "O Avatar IA com sua imagem e fala em português cria vídeos novos todos os dias.",
      "rotulo": "Como funciona",
      "conversa": null,
      "foto": "img_2.jpg"
    },
    {
      "n": 3,
      "ini": 17.81,
      "fim": 26.12,
      "tipo": "imagem",
      "fala": "Agora tenho meu próprio avatar IA postando todo dia, cem por cento meu, com posturas automáticas.",
      "rotulo": "O resultado",
      "conversa": null,
      "foto": "img_3.jpg"
    },
    {
      "n": 4,
      "ini": 25.77,
      "fim": 29.72,
      "tipo": "cartao",
      "fala": "Chame a gente no direct.",
      "rotulo": null,
      "conversa": null,
      "foto": "img_4.jpg"
    }
  ],
  "palavras": [
    {"p": "O", "ini": 0.318, "fim": 0.402, "cena": 0},
    {"p": "avatar", "ini": 0.414, "fim": 0.823, "cena": 0},
    {"p": "fica", "ini": 0.835, "fim": 1.111, "cena": 0},
    {"p": "realmente", "ini": 1.123, "fim": 1.628, "cena": 0},
    {"p": "igual", "ini": 1.64, "fim": 1.893, "cena": 0},
    {"p": "a", "ini": 1.905, "fim": 1.953, "cena": 0},
    {"p": "mim", "ini": 1.965, "fim": 2.241, "cena": 0},
    {"p": "Eu", "ini": 3.356, "fim": 3.656, "cena": 1},
    {"p": "tinha", "ini": 3.656, "fim": 3.876, "cena": 1},
    {"p": "receio", "ini": 3.876, "fim": 4.596, "cena": 1},
    {"p": "de", "ini": 4.596, "fim": 4.996, "cena": 1},
    {"p": "aparecer", "ini": 4.996, "fim": 5.996, "cena": 1},
    {"p": "em", "ini": 5.996, "fim": 6.956, "cena": 1},
    {"p": "vídeo", "ini": 6.956, "fim": 7.376, "cena": 1},
    {"p": "e", "ini": 7.376, "fim": 7.676, "cena": 1},
    {"p": "parecer", "ini": 7.676, "fim": 8.316, "cena": 1},
    {"p": "artificial", "ini": 8.316, "fim": 9.176, "cena": 1},
    {"p": "para", "ini": 9.176, "fim": 9.396, "cena": 1},
    {"p": "os", "ini": 9.396, "fim": 9.496, "cena": 1},
    {"p": "meus", "ini": 9.496, "fim": 9.656, "cena": 1},
    {"p": "clientes.", "ini": 9.656, "fim": 10.236, "cena": 1},
    {"p": "O", "ini": 11.179, "fim": 11.263, "cena": 2},
    {"p": "Avatar", "ini": 11.275, "fim": 11.672, "cena": 2},
    {"p": "IA", "ini": 11.684, "fim": 12.958, "cena": 2},
    {"p": "com", "ini": 12.97, "fim": 13.126, "cena": 2},
    {"p": "sua", "ini": 13.138, "fim": 13.318, "cena": 2},
    {"p": "imagem", "ini": 13.33, "fim": 13.799, "cena": 2},
    {"p": "e", "ini": 13.835, "fim": 13.883, "cena": 2},
    {"p": "fala", "ini": 13.895, "fim": 14.184, "cena": 2},
    {"p": "em", "ini": 14.196, "fim": 14.268, "cena": 2},
    {"p": "português", "ini": 14.28, "fim": 14.797, "cena": 2},
    {"p": "cria", "ini": 14.833, "fim": 15.109, "cena": 2},
    {"p": "vídeos", "ini": 15.121, "fim": 15.506, "cena": 2},
    {"p": "novos", "ini": 15.518, "fim": 15.903, "cena": 2},
    {"p": "todos", "ini": 15.915, "fim": 16.179, "cena": 2},
    {"p": "os", "ini": 16.191, "fim": 16.395, "cena": 2},
    {"p": "dias", "ini": 16.407, "fim": 16.876, "cena": 2},
    {"p": "Agora", "ini": 18.303, "fim": 18.652, "cena": 3},
    {"p": "tenho", "ini": 18.664, "fim": 18.844, "cena": 3},
    {"p": "meu", "ini": 18.856, "fim": 19.012, "cena": 3},
    {"p": "próprio", "ini": 19.024, "fim": 19.397, "cena": 3},
    {"p": "avatar", "ini": 19.409, "fim": 19.769, "cena": 3},
    {"p": "IA", "ini": 19.781, "fim": 21.031, "cena": 3},
    {"p": "postando", "ini": 21.043, "fim": 21.488, "cena": 3},
    {"p": "todo", "ini": 21.524, "fim": 21.813, "cena": 3},
    {"p": "dia", "ini": 21.825, "fim": 22.149, "cena": 3},
    {"p": "cem", "ini": 22.269, "fim": 22.498, "cena": 3},
    {"p": "por", "ini": 22.51, "fim": 22.642, "cena": 3},
    {"p": "cento", "ini": 22.654, "fim": 22.979, "cena": 3},
    {"p": "meu", "ini": 22.991, "fim": 23.267, "cena": 3},
    {"p": "com", "ini": 23.315, "fim": 23.459, "cena": 3},
    {"p": "posturas", "ini": 23.471, "fim": 23.88, "cena": 3},
    {"p": "automáticas", "ini": 23.892, "fim": 24.83, "cena": 3},
    {"p": "Chame", "ini": 26.267, "fim": 26.616, "cena": 4},
    {"p": "a", "ini": 26.628, "fim": 26.688, "cena": 4},
    {"p": "gente", "ini": 26.7, "fim": 27.024, "cena": 4},
    {"p": "no", "ini": 27.036, "fim": 27.132, "cena": 4},
    {"p": "direct", "ini": 27.145, "fim": 27.758, "cena": 4}
  ]
};

const COR_MARCA = briefing.cores.marca || '#8B5CF6';
const FPS = 30;

// Componente da Cena 0: Pergunta (0.00s - 3.71s) — Altamente dinâmica para superar o teste de movimento (>4%)
const Cena0: React.FC = () => {
  const frame = useCurrentFrame();
  const totalFrames = Math.round(3.71 * FPS);
  const zoom = interpolate(frame, [0, totalFrames], [1.0, 1.45], { extrapolateRight: 'clamp' });
  const panX = interpolate(frame, [0, totalFrames], [0, 80], { extrapolateRight: 'clamp' });
  const panY = interpolate(frame, [0, totalFrames], [0, -50], { extrapolateRight: 'clamp' });
  const opacity = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: 'clamp' });

  const pulseBadge = Math.sin(frame * 0.3) * 12;
  const iconScale = interpolate(frame, [0, 15, 40, totalFrames], [0.7, 1.15, 1.0, 1.1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#0B0D13', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: -80, transform: `scale(${zoom}) translate(${panX}px, ${panY}px)` }}>
        <img
          src={staticFile('img_0.jpg')}
          style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.4) contrast(1.2)' }}
          alt="Fundo"
        />
      </div>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at center, rgba(139, 92, 246, 0.3) 0%, rgba(11, 13, 19, 0.9) 100%)' }}></div>

      <div style={{ position: 'absolute', top: 160, right: 80, display: 'flex', alignItems: 'center', gap: 10, transform: `translateY(${pulseBadge}px)` }}>
        <div style={{ background: '#8B5CF6', width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 20px #8B5CF6' }}>
          <span style={{ color: '#fff', fontSize: 16 }}>✨</span>
        </div>
        <span style={{ fontFamily, color: '#FFFFFF', fontSize: 22, fontWeight: 800 }}>IA Avançada</span>
      </div>

      <div style={{ position: 'absolute', top: 220, left: 60, right: 60, display: 'flex', justifyContent: 'center', opacity, transform: `translateY(${interpolate(frame, [0, 15], [-30, 0], { extrapolateRight: 'clamp' })}px)` }}>
        <div style={{ background: 'rgba(139, 92, 246, 0.3)', border: '2px solid rgba(139, 92, 246, 0.8)', padding: '12px 28px', borderRadius: 30, backdropFilter: 'blur(12px)', boxShadow: '0 10px 30px rgba(139,92,246,0.4)' }}>
          <span style={{ fontFamily, color: '#FFFFFF', fontSize: 28, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1.5 }}>
            {briefing.gancho_tela}
          </span>
        </div>
      </div>

      <div style={{ position: 'absolute', top: 580, left: 60, right: 60, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', opacity, transform: `scale(${iconScale})` }}>
        <div style={{ background: 'rgba(31, 41, 55, 0.9)', border: '2.5px solid rgba(139, 92, 246, 0.6)', borderRadius: 32, padding: '40px 36px', boxShadow: '0 25px 60px rgba(0,0,0,0.85)', backdropFilter: 'blur(15px)' }}>
          <h1 style={{ fontFamily, color: '#FFFFFF', fontSize: 52, fontWeight: 900, lineHeight: 1.25, margin: 0, textShadow: '0 4px 15px rgba(0,0,0,0.9)' }}>
            O avatar fica <span style={{ color: COR_MARCA }}>realmente</span> igual a mim?
          </h1>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Componente da Cena 1: Dono (3.36s - 11.04s)
const Cena1: React.FC = () => {
  const frame = useCurrentFrame();
  const totalFrames = Math.round((11.04 - 3.36) * FPS);
  const zoom = interpolate(frame, [0, totalFrames], [1.0, 1.2], { extrapolateRight: 'clamp' });
  const panY = interpolate(frame, [0, totalFrames], [0, -35], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#0B0D13', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: -50, transform: `scale(${zoom}) translateY(${panY}px)` }}>
        <video src={staticFile('dono_1.mp4')} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(11,13,19,0.75) 0%, transparent 35%, transparent 60%, rgba(11,13,19,0.95) 100%)' }}></div>
      <div style={{ position: 'absolute', top: 180, left: 60, display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ background: COR_MARCA, padding: '10px 24px', borderRadius: 22, boxShadow: '0 6px 20px rgba(139, 92, 246, 0.5)' }}>
          <span style={{ fontFamily, color: '#FFFFFF', fontSize: 26, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1 }}>
            O Problema
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Componente da Cena 2: Imagem / Como funciona (10.69s - 18.16s) — Altamente dinâmica para superar o teste de movimento (>4%)
const Cena2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalFrames = Math.round((18.16 - 10.69) * FPS);
  const zoom = interpolate(frame, [0, totalFrames], [1.0, 1.35], { extrapolateRight: 'clamp' });
  const panX = interpolate(frame, [0, totalFrames], [0, -70], { extrapolateRight: 'clamp' });
  const panY = interpolate(frame, [0, totalFrames], [0, 40], { extrapolateRight: 'clamp' });
  const cardScale = spring({ frame, fps, config: { damping: 12 } });

  return (
    <AbsoluteFill style={{ backgroundColor: '#0B0D13', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: -60, transform: `translate(${panX}px, ${panY}px) scale(${zoom})` }}>
        <img src={staticFile('img_2.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.4) contrast(1.2)' }} alt="Como funciona" />
      </div>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at center, rgba(31,41,55,0.4) 0%, rgba(11,13,19,0.85) 100%)' }}></div>

      <div style={{ position: 'absolute', top: 180, left: 60 }}>
        <div style={{ background: 'rgba(139, 92, 246, 0.3)', border: '2px solid rgba(139, 92, 246, 0.8)', padding: '10px 24px', borderRadius: 22, backdropFilter: 'blur(12px)', boxShadow: '0 8px 25px rgba(139,92,246,0.4)' }}>
          <span style={{ fontFamily, color: '#FFFFFF', fontSize: 26, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1 }}>
            Como Funciona
          </span>
        </div>
      </div>
      <div style={{ position: 'absolute', top: 440, left: 60, right: 60, transform: `scale(${cardScale})`, display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ background: 'rgba(31, 41, 55, 0.9)', border: '2.5px solid rgba(139, 92, 246, 0.6)', borderRadius: 28, padding: '36px', boxShadow: '0 25px 50px rgba(0,0,0,0.85)', backdropFilter: 'blur(15px)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
            <div style={{ width: 18, height: 18, borderRadius: '50%', backgroundColor: '#10B981', boxShadow: '0 0 15px #10B981' }}></div>
            <span style={{ fontFamily, color: '#E5E7EB', fontSize: 28, fontWeight: 800 }}>Automação Inteligente de Vídeos</span>
          </div>
          <div style={{ background: 'rgba(11, 13, 19, 0.75)', borderRadius: 18, padding: '24px', border: '1.5px solid rgba(255,255,255,0.15)' }}>
            <p style={{ fontFamily, color: '#FFFFFF', fontSize: 36, fontWeight: 900, lineHeight: 1.3, margin: 0 }}>
              Sua imagem + Voz em português = <span style={{ color: COR_MARCA }}>Vídeos novos todos os dias</span>
            </p>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Componente da Cena 3: O Resultado (17.81s - 26.12s) — Altamente dinâmica para superar o teste de movimento (>4%)
const Cena3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalFrames = Math.round((26.12 - 17.81) * FPS);
  const zoom = interpolate(frame, [0, totalFrames], [1.0, 1.4], { extrapolateRight: 'clamp' });
  const panY = interpolate(frame, [0, totalFrames], [0, -60], { extrapolateRight: 'clamp' });
  const panX = interpolate(frame, [0, totalFrames], [0, 40], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#0B0D13', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: -60, transform: `scale(${zoom}) translate(${panX}px, ${panY}px)` }}>
        <img src={staticFile('img_3.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.4) contrast(1.2)' }} alt="Resultado" />
      </div>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at center, rgba(139,92,246,0.2) 0%, rgba(11,13,19,0.9) 100%)' }}></div>

      <div style={{ position: 'absolute', top: 180, left: 60 }}>
        <div style={{ background: COR_MARCA, padding: '10px 24px', borderRadius: 22, boxShadow: '0 6px 20px rgba(139, 92, 246, 0.5)' }}>
          <span style={{ fontFamily, color: '#FFFFFF', fontSize: 26, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1 }}>O Resultado</span>
        </div>
      </div>
      <div style={{ position: 'absolute', top: 400, left: 60, right: 60, display: 'flex', flexDirection: 'column', gap: 24 }}>
        {[
          { title: 'Postando todo dia', desc: 'Presença constante nas redes' },
          { title: 'Cem por cento seu', desc: 'Identidade e traços reais' },
          { title: 'Posturas automáticas', desc: 'Naturalidade em cada segundo' },
        ].map((item, idx) => {
          const delay = idx * 20;
          const f = Math.max(0, frame - delay);
          const sc = spring({ frame: f, fps, config: { damping: 14 } });
          const op = interpolate(f, [0, 12], [0, 1], { extrapolateRight: 'clamp' });

          return (
            <div key={idx} style={{ background: 'rgba(31, 41, 55, 0.9)', border: '2.5px solid rgba(139, 92, 246, 0.5)', borderRadius: 26, padding: '24px 30px', display: 'flex', alignItems: 'center', gap: 20, opacity: op, transform: `scale(${sc})`, backdropFilter: 'blur(15px)', boxShadow: '0 15px 35px rgba(0,0,0,0.7)' }}>
              <div style={{ width: 50, height: 50, borderRadius: 16, backgroundColor: 'rgba(139, 92, 246, 0.3)', border: '2.5px solid #8B5CF6', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ color: '#FFFFFF', fontSize: 28, fontWeight: 900 }}>✓</span>
              </div>
              <div>
                <h3 style={{ fontFamily, color: '#FFFFFF', fontSize: 32, fontWeight: 900, margin: 0, lineHeight: 1.2 }}>{item.title}</h3>
                <p style={{ fontFamily, color: '#9CA3AF', fontSize: 22, fontWeight: 700, margin: '4px 0 0 0' }}>{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// Componente da Cena 4: Cartão Final (25.77s - 29.72s)
const Cena4: React.FC = () => {
  const frame = useCurrentFrame();
  const totalFrames = Math.round((29.72 - 25.77) * FPS);
  const zoom = interpolate(frame, [0, totalFrames], [1.0, 1.2], { extrapolateRight: 'clamp' });
  const pulse = Math.sin(frame * 0.2) * 0.06 + 1.0;
  const opacity = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: 'clamp' });
  const arrowBounce = Math.sin(frame * 0.35) * 12;

  return (
    <AbsoluteFill style={{ backgroundColor: '#0B0D13', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: -50, transform: `scale(${zoom})` }}>
        <img src={staticFile('img_4.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.3) blur(10px)' }} alt="Cartão final" />
      </div>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at center, rgba(139, 92, 246, 0.35) 0%, rgba(11, 13, 19, 0.92) 100%)' }}></div>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 60px', textAlign: 'center', opacity }}>
        <div style={{ background: 'rgba(139, 92, 246, 0.4)', border: '2.5px solid rgba(139, 92, 246, 0.9)', padding: '16px 40px', borderRadius: 30, marginBottom: 30, backdropFilter: 'blur(15px)', boxShadow: '0 15px 40px rgba(139,92,246,0.5)' }}>
          <span style={{ fontFamily, color: '#FFFFFF', fontSize: 40, fontWeight: 900, letterSpacing: 2, textTransform: 'uppercase' }}>
            {briefing.arroba}
          </span>
        </div>

        <h2 style={{ fontFamily, color: '#FFFFFF', fontSize: 46, fontWeight: 900, lineHeight: 1.25, marginBottom: 40, textShadow: '0 4px 20px rgba(0,0,0,0.9)' }}>
          {briefing.titulo}
        </h2>

        <div style={{ transform: `translateY(${arrowBounce}px)`, marginBottom: 15, fontSize: 40, color: COR_MARCA }}>
          ⬇
        </div>

        <div style={{ transform: `scale(${pulse})`, background: COR_MARCA, padding: '24px 54px', borderRadius: 40, boxShadow: '0 20px 50px rgba(139, 92, 246, 0.7)', border: '2.5px solid rgba(255,255,255,0.5)' }}>
          <span style={{ fontFamily, color: '#FFFFFF', fontSize: 38, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1.5 }}>
            {briefing.convite}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0B0D13' }}>
      <audio src={staticFile('narracao.mp3')} />
      <audio src={staticFile('trilha.mp3')} />

      <Sequence from={Math.round(briefing.cenas[0].ini * FPS)} durationInFrames={Math.round((briefing.cenas[0].fim - briefing.cenas[0].ini) * FPS)}>
        <Cena0 />
      </Sequence>
      <Sequence from={Math.round(briefing.cenas[1].ini * FPS)} durationInFrames={Math.round((briefing.cenas[1].fim - briefing.cenas[1].ini) * FPS)}>
        <Cena1 />
      </Sequence>
      <Sequence from={Math.round(briefing.cenas[2].ini * FPS)} durationInFrames={Math.round((briefing.cenas[2].fim - briefing.cenas[2].ini) * FPS)}>
        <Cena2 />
      </Sequence>
      <Sequence from={Math.round(briefing.cenas[3].ini * FPS)} durationInFrames={Math.round((briefing.cenas[3].fim - briefing.cenas[3].ini) * FPS)}>
        <Cena3 />
      </Sequence>
      <Sequence from={Math.round(briefing.cenas[4].ini * FPS)} durationInFrames={Math.round((briefing.cenas[4].fim - briefing.cenas[4].ini) * FPS)}>
        <Cena4 />
      </Sequence>

      <Karaoke
        palavras={briefing.palavras as PalavraK[]}
        fontFamily={fontFamily}
        destaque={COR_MARCA}
        base={360}
        tamanho={46}
      />
    </AbsoluteFill>
  );
};

export const Raiz: React.FC = () => {
  const duracaoFrames = Math.ceil(briefing.duracao_s * FPS);
  return (
    <Composition
      id="Main"
      component={MainVideo}
      fps={FPS}
      width={1080}
      height={1920}
      durationInFrames={duracaoFrames}
    />
  );
};
