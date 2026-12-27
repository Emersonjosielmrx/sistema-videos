import {
  AbsoluteFill,
  Audio,
  Composition,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {OffthreadVideo} from 'remotion';
import {Karaoke} from '../../lib/karaoke';

const {fontFamily} = loadFont();

const briefing = {
  "marca": "Agenda IA",
  "produto": "Agenda IA",
  "publico": "clínicas, consultórios, salões, barbearias, estúdios e prestadores de serviço que vivem de horário marcado",
  "fatos": [
    "Agendamentos automaticos com IA",
    "Agendamentos automáticos 24h",
    "IA agenda, confirma e reagenda sozinha, direto no WhatsApp, sem conflito e sem duplo agendamento. Recepção humana custa 2500 por mês; a Agenda IA trabalha 24 horas a partir de 199."
  ],
  "cliente_real": false,
  "cores": {
    "marca": "#FFA94D",
    "apoio": "#1F2937",
    "fundo_escuro": "#1F2937",
    "destaque": "#FFA94D",
    "texto_sobre_marca": "#1F2937"
  },
  "arroba": "@sintetizerisada",
  "convite": "Chame no direct",
  "convite_voz": "Chame a gente no direct.",
  "titulo": "Como evitar agendamentos duplicados",
  "gancho_tela": "Agenda sem conflitos",
  "duracao_s": 28.58,
  "cenas": [
    {
      "n": 0,
      "ini": 0.0,
      "fim": 4.52,
      "tipo": "pergunta",
      "fala": "Tem risco de marcar dois clientes no mesmo horário?",
      "rotulo": null,
      "conversa": null,
      "foto": "img_0.jpg"
    },
    {
      "n": 1,
      "ini": 4.17,
      "fim": 10.09,
      "tipo": "dono",
      "fala": "Eu vivia com medo de marcar duas pessoas no mesmo horário e causar confusão.",
      "rotulo": "O problema",
      "conversa": null,
      "video": "dono_1.mp4"
    },
    {
      "n": 2,
      "ini": 9.74,
      "fim": 17.91,
      "tipo": "veo",
      "fala": "A tecnologia gerencia o WhatsApp, agenda e reagenda sozinha, bloqueando o horário para evitar conflitos.",
      "rotulo": "Como funciona",
      "conversa": null,
      "video": "video_2.mp4"
    },
    {
      "n": 3,
      "ini": 17.56,
      "fim": 24.94,
      "tipo": "dono",
      "fala": "Hoje minha agenda funciona vinte e quatro horas a partir de cento e noventa e nove reais.",
      "rotulo": "O resultado",
      "conversa": null,
      "video": "dono_3.mp4"
    },
    {
      "n": 4,
      "ini": 24.59,
      "fim": 28.58,
      "tipo": "cartao",
      "fala": "Chame a gente no direct.",
      "rotulo": null,
      "conversa": null,
      "foto": "img_4.jpg"
    }
  ],
  "palavras": [
    { "p": "Tem", "ini": 0.319, "fim": 0.478, "cena": 0 },
    { "p": "risco", "ini": 0.491, "fim": 0.846, "cena": 0 },
    { "p": "de", "ini": 0.858, "fim": 0.944, "cena": 0 },
    { "p": "marcar", "ini": 0.956, "fim": 1.324, "cena": 0 },
    { "p": "dois", "ini": 1.336, "fim": 1.643, "cena": 0 },
    { "p": "clientes", "ini": 1.655, "fim": 2.133, "cena": 0 },
    { "p": "no", "ini": 2.145, "fim": 2.231, "cena": 0 },
    { "p": "mesmo", "ini": 2.243, "fim": 2.574, "cena": 0 },
    { "p": "horário", "ini": 2.586, "fim": 3.04, "cena": 0 },
    { "p": "Eu", "ini": 4.172, "fim": 4.572, "cena": 1 },
    { "p": "vivia", "ini": 4.572, "fim": 4.892, "cena": 1 },
    { "p": "com", "ini": 4.892, "fim": 5.152, "cena": 1 },
    { "p": "medo", "ini": 5.152, "fim": 5.472, "cena": 1 },
    { "p": "de", "ini": 5.472, "fim": 5.712, "cena": 1 },
    { "p": "marcar", "ini": 5.712, "fim": 6.212, "cena": 1 },
    { "p": "duas", "ini": 6.212, "fim": 6.532, "cena": 1 },
    { "p": "pessoas", "ini": 6.532, "fim": 7.112, "cena": 1 },
    { "p": "no", "ini": 7.112, "fim": 7.332, "cena": 1 },
    { "p": "mesmo", "ini": 7.332, "fim": 7.652, "cena": 1 },
    { "p": "horário", "ini": 7.652, "fim": 8.132, "cena": 1 },
    { "p": "e", "ini": 8.132, "fim": 8.392, "cena": 1 },
    { "p": "causar", "ini": 8.392, "fim": 8.792, "cena": 1 },
    { "p": "confusão.", "ini": 8.792, "fim": 9.292, "cena": 1 },
    { "p": "A", "ini": 10.236, "fim": 10.346, "cena": 2 },
    { "p": "tecnologia", "ini": 10.359, "fim": 11.118, "cena": 2 },
    { "p": "gerencia", "ini": 11.131, "fim": 11.694, "cena": 2 },
    { "p": "o", "ini": 11.707, "fim": 11.743, "cena": 2 },
    { "p": "WhatsApp", "ini": 11.756, "fim": 12.442, "cena": 2 },
    { "p": "agenda", "ini": 12.503, "fim": 13.006, "cena": 2 },
    { "p": "e", "ini": 13.018, "fim": 13.091, "cena": 2 },
    { "p": "reagenda", "ini": 13.104, "fim": 13.631, "cena": 2 },
    { "p": "sozinha", "ini": 13.643, "fim": 14.182, "cena": 2 },
    { "p": "bloqueando", "ini": 14.305, "fim": 14.832, "cena": 2 },
    { "p": "o", "ini": 14.844, "fim": 14.868, "cena": 2 },
    { "p": "horário", "ini": 14.881, "fim": 15.297, "cena": 2 },
    { "p": "para", "ini": 15.31, "fim": 15.469, "cena": 2 },
    { "p": "evitar", "ini": 15.481, "fim": 15.849, "cena": 2 },
    { "p": "conflitos", "ini": 15.861, "fim": 16.609, "cena": 2 },
    { "p": "Hoje", "ini": 17.562, "fim": 18.082, "cena": 3 },
    { "p": "minha", "ini": 18.282, "fim": 18.362, "cena": 3 },
    { "p": "agenda", "ini": 18.362, "fim": 18.682, "cena": 3 },
    { "p": "funciona", "ini": 18.682, "fim": 19.322, "cena": 3 },
    { "p": "vinte", "ini": 19.322, "fim": 19.632, "cena": 3 },
    { "p": "e", "ini": 19.632, "fim": 19.932, "cena": 3 },
    { "p": "quatro", "ini": 19.932, "fim": 20.242, "cena": 3 },
    { "p": "horas", "ini": 20.242, "fim": 20.922, "cena": 3 },
    { "p": "a", "ini": 20.922, "fim": 21.302, "cena": 3 },
    { "p": "partir", "ini": 21.302, "fim": 21.642, "cena": 3 },
    { "p": "de", "ini": 21.642, "fim": 22.282, "cena": 3 },
    { "p": "cento", "ini": 22.282, "fim": 22.592, "cena": 3 },
    { "p": "e", "ini": 22.592, "fim": 22.902, "cena": 3 },
    { "p": "noventa", "ini": 22.902, "fim": 23.212, "cena": 3 },
    { "p": "e", "ini": 23.212, "fim": 23.522, "cena": 3 },
    { "p": "nove", "ini": 23.522, "fim": 23.832, "cena": 3 },
    { "p": "reais.", "ini": 23.832, "fim": 24.142, "cena": 3 },
    { "p": "Chame", "ini": 25.086, "fim": 25.441, "cena": 4 },
    { "p": "a", "ini": 25.454, "fim": 25.515, "cena": 4 },
    { "p": "gente", "ini": 25.527, "fim": 25.858, "cena": 4 },
    { "p": "no", "ini": 25.87, "fim": 25.968, "cena": 4 },
    { "p": "direct", "ini": 25.981, "fim": 26.606, "cena": 4 }
  ]
};

const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  return (
    <AbsoluteFill style={{ backgroundColor: '#0B0D13', fontFamily }}>
      {/* Audio narracao & trilha */}
      <Audio src={staticFile('narracao.mp3')} />
      <Audio src={staticFile('trilha.mp3')} volume={0.15} />

      {/* CENA 0: Pergunta (0.0 - 4.52) */}
      {t >= 0.0 && t < 4.52 && (
        <AbsoluteFill>
          <div style={{ position: 'absolute', inset: 0 }}>
            <img
              src={staticFile('img_0.jpg')}
              style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${interpolate(t, [0, 4.52], [1, 1.08])})` }}
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(11,13,19,0.95), rgba(11,13,19,0.4))' }} />
          </div>

          {/* Gancho / Tag */}
          <div style={{ position: 'absolute', top: 120, left: 60, right: 60, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ background: briefing.cores.marca, color: '#111', padding: '8px 20px', borderRadius: 20, fontWeight: 900, fontSize: 24, textTransform: 'uppercase' }}>
              {briefing.gancho_tela}
            </div>
            <div style={{ color: '#fff', fontSize: 24, fontWeight: 700, opacity: 0.8 }}>
              {briefing.arroba}
            </div>
          </div>

          {/* Texto grande central */}
          <div style={{ position: 'absolute', top: '35%', left: 80, right: 80, textAlign: 'center' }}>
            <h1 style={{ color: '#ffffff', fontSize: 64, fontWeight: 900, lineHeight: 1.1, textTransform: 'uppercase', textShadow: '0 4px 20px rgba(0,0,0,0.8)' }}>
              Tem risco de marcar <span style={{ color: briefing.cores.marca }}>dois clientes</span> no mesmo horário?
            </h1>
          </div>
        </AbsoluteFill>
      )}

      {/* CENA 1: Dono - Problema (4.17 - 10.09) */}
      {t >= 4.17 && t < 10.09 && (
        <AbsoluteFill>
          <div style={{ position: 'absolute', inset: 0 }}>
            <OffthreadVideo
              src={staticFile('dono_1.mp4')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              muted
              startFrom={Math.round((4.17) * fps)}
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(11,13,19,0.9) 0%, transparent 50%, rgba(11,13,19,0.8) 100%)' }} />
          </div>

          {/* Rótulo no alto */}
          <div style={{ position: 'absolute', top: 150, left: 60 }}>
            <div style={{ background: 'rgba(255,169,77,0.2)', border: `2px solid ${briefing.cores.marca}`, color: briefing.cores.marca, padding: '8px 24px', borderRadius: 16, fontWeight: 800, fontSize: 28, textTransform: 'uppercase' }}>
              O problema
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* CENA 2: Veo - Como funciona (9.74 - 17.91) */}
      {t >= 9.74 && t < 17.91 && (
        <AbsoluteFill>
          <div style={{ position: 'absolute', inset: 0 }}>
            <OffthreadVideo
              src={staticFile('video_2.mp4')}
              style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${interpolate(t, [9.74, 17.91], [1.02, 1.1])})` }}
              muted
            />
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(11,13,19,0.6)' }} />
          </div>

          {/* Rótulo */}
          <div style={{ position: 'absolute', top: 150, left: 60 }}>
            <div style={{ background: briefing.cores.marca, color: '#111', padding: '8px 24px', borderRadius: 16, fontWeight: 900, fontSize: 28, textTransform: 'uppercase' }}>
              Como funciona
            </div>
          </div>

          {/* Mockup / Card informativo */}
          <div style={{ position: 'absolute', top: '30%', left: 60, right: 60, background: 'rgba(31, 41, 55, 0.85)', border: '2px solid rgba(255,169,77,0.3)', padding: 30, borderRadius: 24, backdropFilter: 'blur(10px)' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 15 }}>
              <div style={{ width: 16, height: 16, borderRadius: '50%', backgroundColor: '#22c55e', marginRight: 10 }} />
              <span style={{ color: '#fff', fontSize: 24, fontWeight: 700 }}>WhatsApp Automático 24h</span>
            </div>
            <p style={{ color: '#cbd5e1', fontSize: 32, fontWeight: 600, lineHeight: 1.4 }}>
              IA agenda, confirma e reagenda sozinha, sem conflitos.
            </p>
          </div>
        </AbsoluteFill>
      )}

      {/* CENA 3: Dono - O resultado (17.56 - 24.94) */}
      {t >= 17.56 && t < 24.94 && (
        <AbsoluteFill>
          <div style={{ position: 'absolute', inset: 0 }}>
            <OffthreadVideo
              src={staticFile('dono_3.mp4')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              muted
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(11,13,19,0.9) 0%, transparent 50%, rgba(11,13,19,0.8) 100%)' }} />
          </div>

          {/* Rótulo */}
          <div style={{ position: 'absolute', top: 150, left: 60 }}>
            <div style={{ background: 'rgba(255,169,77,0.2)', border: `2px solid ${briefing.cores.marca}`, color: briefing.cores.marca, padding: '8px 24px', borderRadius: 16, fontWeight: 800, fontSize: 28, textTransform: 'uppercase' }}>
              O resultado
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* CENA 4: Cartão Final (24.59 - 28.58) */}
      {t >= 24.59 && (
        <AbsoluteFill style={{ backgroundColor: '#0B0D13', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ position: 'absolute', inset: 0 }}>
            <img
              src={staticFile('img_4.jpg')}
              style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(8px)', opacity: 0.4 }}
            />
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(11, 13, 19, 0.85)' }} />
          </div>

          <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 60px', width: '100%' }}>
            <div style={{ color: briefing.cores.marca, fontSize: 36, fontWeight: 900, textTransform: 'uppercase', marginBottom: 20 }}>
              {briefing.marca}
            </div>

            <h2 style={{ color: '#ffffff', fontSize: 56, fontWeight: 900, lineHeight: 1.2, marginBottom: 40 }}>
              Chega de agendamentos duplicados!
            </h2>

            {/* Botão pulsando */}
            <div style={{
              background: briefing.cores.marca,
              color: '#111',
              padding: '24px 48px',
              borderRadius: 30,
              fontSize: 40,
              fontWeight: 900,
              textTransform: 'uppercase',
              boxShadow: '0 10px 30px rgba(255,169,77,0.4)',
              transform: `scale(${1 + Math.sin(t * 10) * 0.03})`,
              display: 'inline-block',
              marginBottom: 30
            }}>
              {briefing.convite}
            </div>

            <div style={{ color: '#94a3b8', fontSize: 32, fontWeight: 700 }}>
              {briefing.arroba}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* KARAOKÊ (exceto no cartão final) */}
      {t < 24.59 && (
        <Karaoke
          palavras={briefing.palavras as any}
          fontFamily={fontFamily}
          destaque={briefing.cores.marca}
          tamanho={46}
          base={320}
        />
      )}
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
