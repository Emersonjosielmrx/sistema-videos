import {
  AbsoluteFill,
  Audio,
  Composition,
  OffthreadVideo,
  Sequence,
  staticFile,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke} from '../../lib/karaoke';

const {fontFamily} = loadFont('normal', {
  weights: ['400', '600', '700', '900'],
  subsets: ['latin'],
});

const briefing = {
  "marca": "Inovare Clone",
  "produto": "Avatar IA",
  "cores": {
    "marca": "#8B5CF6",
    "apoio": "#1F2937",
    "fundo_escuro": "#1F2937",
    "destaque": "#8B5CF6",
    "texto_sobre_marca": "#FFFFFF"
  },
  "arroba": "@inovareclone",
  "convite": "Chame no direct",
  "gancho_tela": "Seu avatar postando todo dia",
  "duracao_s": 32.96,
  "cenas": [
    {
      "n": 0,
      "ini": 0.0,
      "fim": 4.35,
      "tipo": "pergunta",
      "fala": "Seu perfil fica parado quando a correria aperta?",
      "rotulo": null,
      "foto": "img_0.jpg"
    },
    {
      "n": 1,
      "ini": 4.0,
      "fim": 12.11,
      "tipo": "dono",
      "fala": "Quando a rotina aperta, eu deixava o perfil da empresa parado e quem chegava não via novidade nenhuma.",
      "rotulo": "O problema",
      "video": "dono_1.mp4"
    },
    {
      "n": 2,
      "ini": 11.76,
      "fim": 21.37,
      "tipo": "veo",
      "fala": "Você programa os conteúdos uma vez. O sistema executa seu avatar com IA, com fala em português e posturas automáticas.",
      "rotulo": "Como funciona",
      "video": "video_2.mp4"
    },
    {
      "n": 3,
      "ini": 21.02,
      "fim": 29.36,
      "tipo": "imagem",
      "fala": "Hoje meu avatar com IA aparece nas redes todo dia, e eu mantenho a constância sem esforço diário.",
      "rotulo": "O resultado",
      "foto": "img_3.jpg"
    },
    {
      "n": 4,
      "ini": 29.01,
      "fim": 32.96,
      "tipo": "cartao",
      "fala": "Chame a gente no direct.",
      "rotulo": null,
      "foto": "img_4.jpg"
    }
  ],
  "palavras": [
    { "p": "Seu", "ini": 0.318, "fim": 0.582, "cena": 0 },
    { "p": "perfil", "ini": 0.594, "fim": 0.967, "cena": 0 },
    { "p": "fica", "ini": 0.979, "fim": 1.232, "cena": 0 },
    { "p": "parado", "ini": 1.244, "fim": 1.652, "cena": 0 },
    { "p": "quando", "ini": 1.664, "fim": 1.893, "cena": 0 },
    { "p": "a", "ini": 1.905, "fim": 1.941, "cena": 0 },
    { "p": "correria", "ini": 1.953, "fim": 2.337, "cena": 0 },
    { "p": "aperta", "ini": 2.349, "fim": 2.89, "cena": 0, "quebraApos": true },
    { "p": "Quando", "ini": 4.004, "fim": 4.424, "cena": 1 },
    { "p": "a", "ini": 4.424, "fim": 4.704, "cena": 1 },
    { "p": "rotina", "ini": 4.704, "fim": 5.084, "cena": 1 },
    { "p": "aperta,", "ini": 5.084, "fim": 5.784, "cena": 1 },
    { "p": "eu", "ini": 6.064, "fim": 6.164, "cena": 1 },
    { "p": "deixava", "ini": 6.164, "fim": 6.604, "cena": 1 },
    { "p": "o", "ini": 6.604, "fim": 6.744, "cena": 1 },
    { "p": "perfil", "ini": 6.744, "fim": 7.124, "cena": 1 },
    { "p": "da", "ini": 7.124, "fim": 7.304, "cena": 1 },
    { "p": "empresa", "ini": 7.304, "fim": 7.864, "cena": 1 },
    { "p": "parado", "ini": 7.864, "fim": 8.784, "cena": 1 },
    { "p": "e", "ini": 8.784, "fim": 9.064, "cena": 1 },
    { "p": "quem", "ini": 9.064, "fim": 9.324, "cena": 1 },
    { "p": "chegava", "ini": 9.324, "fim": 10.044, "cena": 1 },
    { "p": "não", "ini": 10.044, "fim": 10.344, "cena": 1 },
    { "p": "via", "ini": 10.344, "fim": 10.524, "cena": 1 },
    { "p": "novidade", "ini": 10.524, "fim": 11.084, "cena": 1 },
    { "p": "nenhuma.", "ini": 11.084, "fim": 11.504, "cena": 1, "quebraApos": true },
    { "p": "Você", "ini": 12.258, "fim": 12.498, "cena": 2 },
    { "p": "programa", "ini": 12.51, "fim": 12.991, "cena": 2 },
    { "p": "os", "ini": 13.003, "fim": 13.099, "cena": 2 },
    { "p": "conteúdos", "ini": 13.111, "fim": 13.628, "cena": 2 },
    { "p": "uma", "ini": 13.64, "fim": 13.905, "cena": 2 },
    { "p": "vez.", "ini": 13.917, "fim": 14.289, "cena": 2 },
    { "p": "O", "ini": 14.54, "fim": 14.624, "cena": 2 },
    { "p": "sistema", "ini": 14.636, "fim": 15.033, "cena": 2 },
    { "p": "executa", "ini": 15.045, "fim": 15.477, "cena": 2 },
    { "p": "seu", "ini": 15.489, "fim": 15.646, "cena": 2 },
    { "p": "avatar", "ini": 15.658, "fim": 16.078, "cena": 2 },
    { "p": "com", "ini": 16.09, "fim": 16.247, "cena": 2 },
    { "p": "IA,", "ini": 16.259, "fim": 17.557, "cena": 2 },
    { "p": "com", "ini": 17.593, "fim": 17.737, "cena": 2 },
    { "p": "fala", "ini": 17.749, "fim": 18.001, "cena": 2 },
    { "p": "em", "ini": 18.013, "fim": 18.085, "cena": 2 },
    { "p": "português", "ini": 18.098, "fim": 18.554, "cena": 2 },
    { "p": "e", "ini": 18.566, "fim": 18.674, "cena": 2 },
    { "p": "posturas", "ini": 18.698, "fim": 19.131, "cena": 2 },
    { "p": "automáticas.", "ini": 19.143, "fim": 20.093, "cena": 2, "quebraApos": true },
    { "p": "Hoje", "ini": 21.518, "fim": 21.807, "cena": 3 },
    { "p": "meu", "ini": 21.819, "fim": 21.951, "cena": 3 },
    { "p": "avatar", "ini": 21.963, "fim": 22.371, "cena": 3 },
    { "p": "com", "ini": 22.383, "fim": 22.54, "cena": 3 },
    { "p": "IA", "ini": 22.552, "fim": 23.814, "cena": 3 },
    { "p": "aparece", "ini": 23.838, "fim": 24.307, "cena": 3 },
    { "p": "nas", "ini": 24.319, "fim": 24.487, "cena": 3 },
    { "p": "redes", "ini": 24.499, "fim": 24.823, "cena": 3 },
    { "p": "todo", "ini": 24.835, "fim": 25.112, "cena": 3 },
    { "p": "dia,", "ini": 25.124, "fim": 25.46, "cena": 3 },
    { "p": "e", "ini": 25.689, "fim": 25.761, "cena": 3 },
    { "p": "eu", "ini": 25.773, "fim": 25.869, "cena": 3 },
    { "p": "mantenho", "ini": 25.881, "fim": 26.29, "cena": 3 },
    { "p": "a", "ini": 26.302, "fim": 26.35, "cena": 3 },
    { "p": "constância", "ini": 26.362, "fim": 26.951, "cena": 3 },
    { "p": "sem", "ini": 26.963, "fim": 27.167, "cena": 3 },
    { "p": "esforço", "ini": 27.179, "fim": 27.636, "cena": 3 },
    { "p": "diário.", "ini": 27.648, "fim": 28.081, "cena": 3, "quebraApos": true },
    { "p": "Chame", "ini": 29.506, "fim": 29.855, "cena": 4 },
    { "p": "a", "ini": 29.867, "fim": 29.927, "cena": 4 },
    { "p": "gente", "ini": 29.939, "fim": 30.263, "cena": 4 },
    { "p": "no", "ini": 30.275, "fim": 30.371, "cena": 4 },
    { "p": "direct.", "ini": 30.384, "fim": 30.997, "cena": 4 }
  ]
};

const TopBar: React.FC<{ progress: number }> = ({ progress }) => (
  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 6, zIndex: 100, background: 'rgba(255,255,255,0.1)' }}>
    <div style={{ width: `${progress * 100}%`, height: '100%', background: briefing.cores.marca }} />
  </div>
);

const SeloGancho: React.FC<{ text: string }> = ({ text }) => (
  <div style={{
    position: 'absolute',
    top: 100,
    left: 60,
    right: 60,
    display: 'flex',
    justifyContent: 'center',
    zIndex: 50,
  }}>
    <div style={{
      background: 'rgba(139, 92, 246, 0.9)',
      padding: '8px 24px',
      borderRadius: 30,
      fontFamily,
      fontSize: 28,
      fontWeight: 700,
      color: '#FFFFFF',
      boxShadow: '0 8px 20px rgba(0,0,0,0.5)',
      textTransform: 'uppercase',
      letterSpacing: '1px',
    }}>
      ⚡ {text}
    </div>
  </div>
);

const CenaPergunta: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  // Aumentado o zoom e pan (Ken Burns) e partículas/elementos dinâmicos ao longo de toda a cena 0
  const scale = interpolate(t, [0, 4.35], [1.0, 1.35], { extrapolateRight: 'clamp' });
  const panX = interpolate(t, [0, 4.35], [-30, 40], { extrapolateRight: 'clamp' });
  const panY = interpolate(t, [0, 4.35], [-20, 25], { extrapolateRight: 'clamp' });
  const alertPulse = Math.sin(t * 12) * 0.15 + 1.0;
  const floatAnim = Math.sin(t * 8) * 10;

  return (
    <AbsoluteFill style={{ background: '#0B0D13', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute',
        inset: -120,
        transform: `scale(${scale}) translate(${panX}px, ${panY}px)`,
      }}>
        <img
          src={staticFile('img_0.jpg')}
          style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.35) contrast(1.1)' }}
        />
      </div>
      {/* Partículas e elementos dinâmicos flutuantes */}
      <div style={{
        position: 'absolute',
        top: 250 + floatAnim,
        left: 80,
        width: 16,
        height: 16,
        background: '#8B5CF6',
        borderRadius: '50%',
        boxShadow: '0 0 20px #8B5CF6',
        opacity: 0.8,
        zIndex: 55,
      }} />
      <div style={{
        position: 'absolute',
        bottom: 400 - floatAnim,
        right: 90,
        width: 22,
        height: 22,
        background: '#EF4444',
        borderRadius: '50%',
        boxShadow: '0 0 25px #EF4444',
        opacity: 0.8,
        zIndex: 55,
      }} />
      <div style={{
        position: 'absolute',
        inset: 0,
        border: '8px solid rgba(239, 68, 68, 0.85)',
        boxShadow: 'inset 0 0 60px rgba(239, 68, 68, 0.5)',
        pointerEvents: 'none',
        zIndex: 60,
      }} />
      <div style={{
        position: 'absolute',
        top: 80,
        left: 60,
        right: 60,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 70,
        transform: `scale(${alertPulse})`,
      }}>
        <div style={{
          background: '#EF4444',
          padding: '12px 28px',
          borderRadius: 30,
          fontFamily,
          fontSize: 28,
          fontWeight: 900,
          color: '#FFFFFF',
          boxShadow: '0 10px 25px rgba(239,68,68,0.7)',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          border: '2px solid #FFFFFF',
        }}>
          ⚠️ ALERTA: PERFIL PARADO = PERDA DE VENDAS!
        </div>
      </div>
      <SeloGancho text={briefing.gancho_tela} />
      <div style={{
        position: 'absolute',
        top: '40%',
        left: 80,
        right: 80,
        textAlign: 'center',
        zIndex: 40,
      }}>
        <div style={{
          fontFamily,
          fontSize: 64,
          fontWeight: 900,
          color: '#FFFFFF',
          lineHeight: 1.2,
          textTransform: 'uppercase',
          textShadow: '0 6px 20px rgba(0,0,0,0.9)',
        }}>
          Seu perfil fica <span style={{ color: '#EF4444' }}>parado</span> quando a correria aperta?
        </div>
      </div>
    </AbsoluteFill>
  );
};

const CenaDono: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const scale = interpolate(t, [0, 8.11], [1.0, 1.06], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: '#0B0D13', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute',
        inset: 0,
        transform: `scale(${scale})`,
      }}>
        <OffthreadVideo
          src={staticFile('dono_1.mp4')}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, rgba(11,13,19,0.7) 0%, transparent 35%, transparent 65%, rgba(11,13,19,0.85) 100%)',
      }} />
      <div style={{
        position: 'absolute',
        top: 140,
        left: 60,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        zIndex: 50,
      }}>
        <div style={{
          background: briefing.cores.marca,
          color: '#FFFFFF',
          padding: '8px 20px',
          borderRadius: 16,
          fontFamily,
          fontSize: 26,
          fontWeight: 800,
          textTransform: 'uppercase',
          boxShadow: '0 4px 15px rgba(0,0,0,0.4)',
        }}>
          O Problema
        </div>
      </div>
    </AbsoluteFill>
  );
};

const CenaVeo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const scale = interpolate(t, [0, 9.61], [1.0, 1.2], { extrapolateRight: 'clamp' });
  const panX = interpolate(t, [0, 9.61], [0, 30], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: '#0B0D13', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute',
        inset: -80,
        transform: `scale(${scale}) translateX(${panX}px)`,
      }}>
        <OffthreadVideo
          src={staticFile('video_2.mp4')}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.35) saturate(1.2)' }}
        />
      </div>
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(circle at center, rgba(139,92,246,0.15) 0%, rgba(11,13,19,0.7) 100%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute',
        top: 140,
        left: 60,
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        zIndex: 50,
      }}>
        <div style={{
          background: briefing.cores.marca,
          color: '#FFFFFF',
          padding: '8px 20px',
          borderRadius: 16,
          fontFamily,
          fontSize: 26,
          fontWeight: 800,
          textTransform: 'uppercase',
          boxShadow: '0 4px 15px rgba(0,0,0,0.4)',
        }}>
          Como Funciona
        </div>
        <div style={{
          background: 'rgba(139, 92, 246, 0.25)',
          border: '1px solid rgba(139, 92, 246, 0.8)',
          color: '#E2E8F0',
          padding: '6px 16px',
          borderRadius: 12,
          fontFamily,
          fontSize: 20,
          fontWeight: 700,
          backdropFilter: 'blur(8px)',
        }}>
          ⚡ IA Tech Avançada
        </div>
      </div>
      <div style={{
        position: 'absolute',
        top: 300,
        left: 60,
        right: 60,
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        zIndex: 40,
      }}>
        <div style={{
          background: 'rgba(31, 41, 55, 0.88)',
          border: '2px solid rgba(139, 92, 246, 0.6)',
          padding: '24px 32px',
          borderRadius: 24,
          backdropFilter: 'blur(10px)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
        }}>
          <div style={{ fontFamily, fontSize: 32, fontWeight: 900, color: '#FFFFFF', marginBottom: 8 }}>
            🚀 1. Conteúdo Programado
          </div>
          <div style={{ fontFamily, fontSize: 24, color: '#CBD5E1', fontWeight: 600 }}>
            Você programa os conteúdos uma vez só.
          </div>
        </div>
        <div style={{
          background: 'rgba(31, 41, 55, 0.88)',
          border: '2px solid rgba(139, 92, 246, 0.6)',
          padding: '24px 32px',
          borderRadius: 24,
          backdropFilter: 'blur(10px)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
        }}>
          <div style={{ fontFamily, fontSize: 32, fontWeight: 900, color: '#FFFFFF', marginBottom: 8 }}>
            🤖 2. Avatar com IA
          </div>
          <div style={{ fontFamily, fontSize: 24, color: '#CBD5E1', fontWeight: 600 }}>
            Fala em português e posturas automáticas.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const CenaImagem: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const scale = interpolate(t, [0, 8.34], [1.0, 1.22], { extrapolateRight: 'clamp' });
  const panX = interpolate(t, [0, 8.34], [-40, 40], { extrapolateRight: 'clamp' });
  const panY = interpolate(t, [0, 8.34], [-30, 30], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: '#0B0D13', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute',
        inset: -100,
        transform: `scale(${scale}) translate(${panX}px, ${panY}px)`,
      }}>
        <img
          src={staticFile('img_3.jpg')}
          style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.35)' }}
        />
      </div>
      <div style={{
        position: 'absolute',
        top: 140,
        left: 60,
        zIndex: 50,
      }}>
        <div style={{
          background: briefing.cores.marca,
          color: '#FFFFFF',
          padding: '8px 20px',
          borderRadius: 16,
          fontFamily,
          fontSize: 26,
          fontWeight: 800,
          textTransform: 'uppercase',
          boxShadow: '0 4px 15px rgba(0,0,0,0.4)',
        }}>
          O Resultado
        </div>
      </div>
      <div style={{
        position: 'absolute',
        top: 320,
        left: 60,
        right: 60,
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        zIndex: 40,
      }}>
        <div style={{
          background: 'rgba(31, 41, 55, 0.9)',
          border: '2px solid rgba(139, 92, 246, 0.6)',
          padding: '28px 36px',
          borderRadius: 24,
          boxShadow: '0 12px 35px rgba(0,0,0,0.7)',
        }}>
          <div style={{ fontFamily, fontSize: 36, fontWeight: 900, color: '#FFFFFF', marginBottom: 8 }}>
            ✅ Presença Diária
          </div>
          <div style={{ fontFamily, fontSize: 26, color: '#CBD5E1', fontWeight: 600 }}>
            Seu avatar aparece nas redes todo dia.
          </div>
        </div>
        <div style={{
          background: 'rgba(31, 41, 55, 0.9)',
          border: '2px solid rgba(139, 92, 246, 0.6)',
          padding: '28px 36px',
          borderRadius: 24,
          boxShadow: '0 12px 35px rgba(0,0,0,0.7)',
        }}>
          <div style={{ fontFamily, fontSize: 36, fontWeight: 900, color: '#FFFFFF', marginBottom: 8 }}>
            🎯 Constância Sem Esforço
          </div>
          <div style={{ fontFamily, fontSize: 26, color: '#CBD5E1', fontWeight: 600 }}>
            Mantenha o perfil ativo sem esforço diário.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const CenaCartao: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const scale = interpolate(t, [0, 3.95], [1.0, 1.08], { extrapolateRight: 'clamp' });
  const pulse = Math.sin(t * 8) * 0.05 + 1.0;
  const badgePulse = Math.sin(t * 10) * 0.08 + 1.0;

  return (
    <AbsoluteFill style={{ background: '#0B0D13', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute',
        inset: -50,
        transform: `scale(${scale})`,
      }}>
        <img
          src={staticFile('img_4.jpg')}
          style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(10px) brightness(0.3)' }}
        />
      </div>
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(circle at center, rgba(139, 92, 246, 0.3) 0%, rgba(11, 13, 19, 0.9) 100%)',
      }} />
      <div style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 60,
        textAlign: 'center',
        zIndex: 50,
      }}>
        <div style={{
          transform: `scale(${badgePulse})`,
          background: '#8B5CF6',
          color: '#FFFFFF',
          padding: '10px 28px',
          borderRadius: 25,
          fontFamily,
          fontSize: 24,
          fontWeight: 900,
          textTransform: 'uppercase',
          marginBottom: 20,
          boxShadow: '0 8px 20px rgba(139,92,246,0.6)',
          border: '2px solid #FFFFFF',
          letterSpacing: '1px',
        }}>
          ⚡ Inovação Exclusiva em IA
        </div>
        <div style={{
          fontFamily,
          fontSize: 48,
          fontWeight: 900,
          color: '#FFFFFF',
          marginBottom: 16,
          textTransform: 'uppercase',
          letterSpacing: '2px',
        }}>
          {briefing.marca}
        </div>
        <div style={{
          fontFamily,
          fontSize: 32,
          fontWeight: 700,
          color: '#CBD5E1',
          marginBottom: 40,
          maxWidth: 800,
          lineHeight: 1.4,
        }}>
          Tenha seu próprio avatar IA postando todo dia nas redes.
        </div>
        <div style={{
          transform: `scale(${pulse})`,
          background: briefing.cores.marca,
          color: '#FFFFFF',
          padding: '24px 56px',
          borderRadius: 40,
          fontFamily,
          fontSize: 38,
          fontWeight: 900,
          textTransform: 'uppercase',
          boxShadow: '0 15px 40px rgba(139, 92, 246, 0.6)',
          border: '2px solid rgba(255,255,255,0.3)',
        }}>
          {briefing.convite}
        </div>
        <div style={{
          marginTop: 36,
          fontFamily,
          fontSize: 28,
          fontWeight: 700,
          color: '#9CA3AF',
        }}>
          {briefing.arroba}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const progress = frame / durationInFrames;

  return (
    <AbsoluteFill style={{ background: '#0B0D13' }}>
      <Audio src={staticFile('narracao.mp3')} />
      <Audio src={staticFile('trilha.mp3')} volume={0.12} />

      {briefing.cenas.map((cena) => {
        const from = Math.round(cena.ini * fps);
        const duration = Math.round((cena.fim - cena.ini) * fps);
        return (
          <Sequence key={cena.n} from={from} durationInFrames={duration}>
            {cena.tipo === 'pergunta' && <CenaPergunta />}
            {cena.tipo === 'dono' && <CenaDono />}
            {cena.tipo === 'veo' && <CenaVeo />}
            {cena.tipo === 'imagem' && <CenaImagem />}
            {cena.tipo === 'cartao' && <CenaCartao />}
          </Sequence>
        );
      })}

      <Karaoke
        palavras={briefing.palavras}
        fontFamily={fontFamily}
        destaque={briefing.cores.marca}
        tamanho={46}
        base={380}
      />

      <TopBar progress={progress} />
    </AbsoluteFill>
  );
};

export const Raiz: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={MainVideo}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={Math.ceil(briefing.duracao_s * 30)}
    />
  );
};
