import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  Audio,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke} from '../../../src/lib/karaoke';

const {fontFamily} = loadFont('normal', {
  weights: ['400', '600', '700', '900'],
});

const briefing = {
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
  "convite": "CHAME NO DIRECT",
  "gancho_tela": "Chega de curioso no direct!",
  "duracao_s": 30.1,
  "cenas": [
    {"n": 0, "ini": 0.0, "fim": 4.52, "tipo": "pergunta", "fala": "Tem como filtrar melhor quem entra em contato comigo?", "foto": "img_0.jpg"},
    {"n": 1, "ini": 4.17, "fim": 10.98, "tipo": "dono", "fala": "Antes, eu atendia muitos curiosos no direct que não tinham perfil para comprar meu produto.", "rotulo": "O problema", "video": "dono_1.mp4"},
    {"n": 2, "ini": 10.63, "fim": 18.74, "tipo": "dono", "fala": "Agora, minha landing page pronta com vídeo demo apresenta tudo e filtra quem tem interesse real.", "rotulo": "O problema", "video": "dono_2.mp4"},
    {"n": 3, "ini": 18.39, "fim": 26.5, "tipo": "dono", "fala": "Hoje recebo contatos qualificados que já entendem meu produto e transformo visitas em clientes.", "rotulo": "O resultado", "video": "dono_3.mp4"},
    {"n": 4, "ini": 26.15, "fim": 30.1, "tipo": "cartao", "fala": "Chame a gente no direct.", "foto": "img_4.jpg"}
  ],
  "palavras": [
    {"p": "Tem", "ini": 0.318, "fim": 0.462, "cena": 0},
    {"p": "como", "ini": 0.474, "fim": 0.727, "cena": 0},
    {"p": "filtrar", "ini": 0.739, "fim": 1.135, "cena": 0},
    {"p": "melhor", "ini": 1.147, "fim": 1.544, "cena": 0},
    {"p": "quem", "ini": 1.58, "fim": 1.82, "cena": 0},
    {"p": "entra", "ini": 1.833, "fim": 2.037, "cena": 0},
    {"p": "em", "ini": 2.049, "fim": 2.109, "cena": 0},
    {"p": "contato", "ini": 2.121, "fim": 2.542, "cena": 0},
    {"p": "comigo", "ini": 2.554, "fim": 3.058, "cena": 0},
    {"p": "Antes,", "ini": 4.382, "fim": 5.262, "cena": 1},
    {"p": "eu", "ini": 5.502, "fim": 5.662, "cena": 1},
    {"p": "atendia", "ini": 5.662, "fim": 6.062, "cena": 1},
    {"p": "muitos", "ini": 6.062, "fim": 6.362, "cena": 1},
    {"p": "curiosos", "ini": 6.362, "fim": 6.942, "cena": 1},
    {"p": "no", "ini": 6.942, "fim": 7.102, "cena": 1},
    {"p": "direct", "ini": 7.102, "fim": 7.562, "cena": 1},
    {"p": "que", "ini": 7.562, "fim": 8.062, "cena": 1},
    {"p": "não", "ini": 8.062, "fim": 8.362, "cena": 1},
    {"p": "tinham", "ini": 8.362, "fim": 8.562, "cena": 1},
    {"p": "perfil", "ini": 8.562, "fim": 9.062, "cena": 1},
    {"p": "para", "ini": 9.062, "fim": 9.282, "cena": 1},
    {"p": "comprar", "ini": 9.282, "fim": 9.562, "cena": 1},
    {"p": "meu", "ini": 9.562, "fim": 9.782, "cena": 1},
    {"p": "produto.", "ini": 9.782, "fim": 10.182, "cena": 1},
    {"p": "Agora,", "ini": 10.632, "fim": 11.172, "cena": 2},
    {"p": "minha", "ini": 11.472, "fim": 11.492, "cena": 2},
    {"p": "landing", "ini": 11.492, "fim": 11.892, "cena": 2},
    {"p": "page", "ini": 11.892, "fim": 12.352, "cena": 2},
    {"p": "pronta", "ini": 12.352, "fim": 12.892, "cena": 2},
    {"p": "com", "ini": 12.892, "fim": 13.192, "cena": 2},
    {"p": "vídeo", "ini": 13.192, "fim": 13.572, "cena": 2},
    {"p": "demo", "ini": 13.572, "fim": 13.992, "cena": 2},
    {"p": "apresenta", "ini": 14.432, "fim": 14.832, "cena": 2},
    {"p": "tudo", "ini": 14.832, "fim": 15.232, "cena": 2},
    {"p": "e", "ini": 15.232, "fim": 15.712, "cena": 2},
    {"p": "filtra", "ini": 15.712, "fim": 16.232, "cena": 2},
    {"p": "quem", "ini": 16.232, "fim": 16.552, "cena": 2},
    {"p": "tem", "ini": 16.552, "fim": 17.032, "cena": 2},
    {"p": "interesse", "ini": 17.032, "fim": 17.772, "cena": 2},
    {"p": "real.", "ini": 17.772, "fim": 18.172, "cena": 2},
    {"p": "Hoje", "ini": 18.393, "fim": 18.873, "cena": 3},
    {"p": "recebo", "ini": 19.213, "fim": 19.393, "cena": 3},
    {"p": "contatos", "ini": 19.393, "fim": 20.033, "cena": 3},
    {"p": "qualificados", "ini": 20.033, "fim": 21.133, "cena": 3},
    {"p": "que", "ini": 21.133, "fim": 21.433, "cena": 3},
    {"p": "já", "ini": 21.433, "fim": 21.873, "cena": 3},
    {"p": "entendem", "ini": 21.873, "fim": 22.253, "cena": 3},
    {"p": "meu", "ini": 22.413, "fim": 22.673, "cena": 3},
    {"p": "produto", "ini": 22.673, "fim": 23.013, "cena": 3},
    {"p": "e", "ini": 23.013, "fim": 23.593, "cena": 3},
    {"p": "transformo", "ini": 23.593, "fim": 24.313, "cena": 3},
    {"p": "visitas", "ini": 24.313, "fim": 25.213, "cena": 3},
    {"p": "em", "ini": 25.213, "fim": 25.453, "cena": 3},
    {"p": "clientes.", "ini": 25.453, "fim": 26.093, "cena": 3},
    {"p": "Chame", "ini": 26.647, "fim": 26.996, "cena": 4},
    {"p": "a", "ini": 27.008, "fim": 27.068, "cena": 4},
    {"p": "gente", "ini": 27.08, "fim": 27.404, "cena": 4},
    {"p": "no", "ini": 27.416, "fim": 27.512, "cena": 4},
    {"p": "direct", "ini": 27.525, "fim": 28.138, "cena": 4}
  ]
};

const CenaPergunta: React.FC<{cena: typeof briefing.cenas[0]}> = ({cena}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  // Zoom/pan maior no fundo e elementos entrando ao longo de toda a cena (medida_movimento & leve movimento)
  const scale = interpolate(t, [0, cena.fim - cena.ini], [1, 1.25], {extrapolateRight: 'clamp'});
  const flashOpacity = Math.sin(t * 15) > 0.5 && t < 1.0 ? 0.3 : 0;
  const badgeScale = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 150},
  });

  return (
    <AbsoluteFill style={{backgroundColor: briefing.cores.fundo_escuro, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${scale})`}}>
        <img
          src={staticFile(cena.foto)}
          style={{width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55}}
        />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.85), rgba(24,24,27,0.95))'}} />
        <div style={{position: 'absolute', inset: 0, backgroundColor: '#ffffff', opacity: flashOpacity}} />
      </div>

      {/* Gancho badge com zoom dinâmico e subtítulo visual contrastante */}
      <div style={{
        position: 'absolute',
        top: 160,
        left: 60,
        right: 60,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        transform: `scale(${badgeScale})`,
      }}>
        <div style={{
          background: 'rgba(236, 72, 153, 0.25)',
          border: '2px solid #EC4899',
          padding: '12px 28px',
          borderRadius: 35,
          fontFamily,
          fontSize: 32,
          fontWeight: 900,
          color: '#F472B6',
          textTransform: 'uppercase',
          letterSpacing: 1.5,
          boxShadow: '0 10px 30px rgba(236,72,153,0.4)',
          textAlign: 'center',
        }}>
          {briefing.gancho_tela}
        </div>
      </div>

      {/* Main question title in center */}
      <div style={{
        position: 'absolute',
        top: '45%',
        left: 80,
        right: 80,
        transform: 'translateY(-50%)',
        textAlign: 'center',
        fontFamily,
        fontSize: 62,
        fontWeight: 900,
        color: '#FFFFFF',
        lineHeight: 1.2,
        textShadow: '0 10px 30px rgba(0,0,0,0.9)',
      }}>
        {cena.fala}
      </div>
    </AbsoluteFill>
  );
};

const CenaDono: React.FC<{cena: typeof briefing.cenas[1]}> = ({cena}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const scale = interpolate(t, [0, cena.fim - cena.ini], [1, 1.08], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: briefing.cores.fundo_escuro, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${scale})`}}>
        {cena.video && (
          <OffthreadVideo
            src={staticFile(cena.video)}
            muted
            style={{width: '100%', height: '100%', objectFit: 'cover'}}
          />
        )}
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(24,24,27,0.7) 0%, transparent 30%, transparent 70%, rgba(24,24,27,0.85) 100%)'}} />
      </div>

      {/* Rotulo / Tag */}
      {cena.rotulo && (
        <div style={{position: 'absolute', top: 180, left: 60, display: 'flex'}}>
          <div style={{
            background: briefing.cores.marca,
            padding: '8px 22px',
            borderRadius: 16,
            fontFamily,
            fontSize: 28,
            fontWeight: 800,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            boxShadow: '0 6px 20px rgba(236,72,153,0.4)',
          }}>
            {cena.rotulo}
          </div>
        </div>
      )}

      {/* Badge superior mais limpo e minimalista para landing page (Cena 2) */}
      {cena.n === 2 && (
        <div style={{
          position: 'absolute',
          top: 180,
          right: 60,
          background: 'rgba(24, 24, 27, 0.9)',
          border: '1px solid rgba(236, 72, 153, 0.6)',
          padding: '10px 20px',
          borderRadius: 14,
          boxShadow: '0 8px 25px rgba(0,0,0,0.6)',
          fontFamily,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}>
          <div style={{color: '#EC4899', fontSize: 22, fontWeight: 900}}>LANDING PAGE</div>
          <div style={{color: '#A1A1AA', fontSize: 20, fontWeight: 600}}>+ Vídeo Demo</div>
        </div>
      )}

      {cena.n === 3 && (
        <div style={{
          position: 'absolute',
          top: 180,
          right: 60,
          background: 'rgba(24, 24, 27, 0.9)',
          border: '1px solid rgba(236, 72, 153, 0.6)',
          padding: '10px 20px',
          borderRadius: 14,
          boxShadow: '0 8px 25px rgba(0,0,0,0.6)',
          fontFamily,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}>
          <div style={{color: '#EC4899', fontSize: 22, fontWeight: 900}}>CLIENTES</div>
          <div style={{color: '#A1A1AA', fontSize: 20, fontWeight: 600}}>✓ Vendas no direct</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

const CenaCartao: React.FC<{cena: typeof briefing.cenas[4]}> = ({cena}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const pulse = Math.sin(t * 6) * 0.04 + 1;

  return (
    <AbsoluteFill style={{backgroundColor: briefing.cores.fundo_escuro, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0}}>
        <img
          src={staticFile(cena.foto)}
          style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(8px)', opacity: 0.5}}
        />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(24,24,27,0.85), rgba(11,13,19,0.95))'}} />
      </div>

      <div style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 60,
        textAlign: 'center',
        fontFamily,
      }}>
        <div style={{
          fontSize: 54,
          fontWeight: 900,
          color: '#EC4899',
          textTransform: 'uppercase',
          letterSpacing: 2,
          textShadow: '0 5px 20px rgba(236,72,153,0.5)',
          marginBottom: 16,
        }}>
          {briefing.marca}
        </div>

        <div style={{
          fontSize: 36,
          fontWeight: 700,
          color: '#FFFFFF',
          maxWidth: 800,
          lineHeight: 1.3,
          marginBottom: 50,
        }}>
          Página de vendas pronta e vídeo de demonstração para apresentar seu produto e transformar visita em cliente.
        </div>

        <div style={{
          transform: `scale(${pulse})`,
          background: '#EC4899',
          color: '#FFFFFF',
          padding: '24px 60px',
          borderRadius: 30,
          fontSize: 42,
          fontWeight: 900,
          textTransform: 'uppercase',
          boxShadow: '0 15px 40px rgba(236,72,153,0.6)',
          letterSpacing: 1,
          marginBottom: 40,
        }}>
          {briefing.convite}
        </div>

        {/* @ da marca com maior destaque visual e ícone do Instagram ao lado */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          background: 'rgba(236, 72, 153, 0.15)',
          border: '1.5px solid rgba(236, 72, 153, 0.4)',
          padding: '12px 32px',
          borderRadius: 25,
        }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#EC4899" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
          </svg>
          <span style={{
            fontSize: 36,
            fontWeight: 900,
            color: '#FFFFFF',
            letterSpacing: 1.5,
          }}>
            {briefing.arroba}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Main: React.FC = () => {
  const {fps} = useVideoConfig();

  return (
    <AbsoluteFill style={{backgroundColor: briefing.cores.fundo_escuro}}>
      {/* Background audio narration */}
      <Audio src={staticFile('narracao.mp3')} volume={1.0} />
      <Audio src={staticFile('trilha.mp3')} volume={0.15} />

      {briefing.cenas.map((cena) => {
        const startFrame = Math.round(cena.ini * fps);
        const durationFrames = Math.round((cena.fim - cena.ini) * fps);

        return (
          <Sequence key={cena.n} from={startFrame} durationInFrames={durationFrames}>
            {cena.tipo === 'pergunta' && <CenaPergunta cena={cena} />}
            {cena.tipo === 'dono' && <CenaDono cena={cena} />}
            {cena.tipo === 'cartao' && <CenaCartao cena={cena} />}
          </Sequence>
        );
      })}

      {/* Global Karaoke subtitles */}
      <Karaoke
        palavras={briefing.palavras}
        fontFamily={fontFamily}
        destaque={briefing.cores.destaque}
        tamanho={46}
        base={320}
      />
    </AbsoluteFill>
  );
};

