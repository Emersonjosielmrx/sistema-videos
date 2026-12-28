import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  Audio,
  Composition,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Img,
  OffthreadVideo,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke} from '../../lib/karaoke';

const {fontFamily} = loadFont();

const briefing = {
  "marca": "Inovare CRM",
  "produto": "CRM Chatwoot IA",
  "cores": {
    "marca": "#0284C7",
    "apoio": "#0F172A",
    "fundo_escuro": "#0F172A",
    "destaque": "#0284C7",
    "texto_sobre_marca": "#FFFFFF"
  },
  "arroba": "@inovarecrm",
  "duracao_s": 35.35,
  "gancho_tela": "Fluxo de atendimento ágil",
  "fatos": [
    "CRM personalizado a partir do Chatwoot, integracao CRM e helpdesk/tickets",
    "CRM personalizado com IA",
    "Um CRM feito para o seu negócio a partir do Chatwoot, com atendimento, tickets e histórico de cada cliente em um só lugar."
  ],
  "cenas": [
    {
      "n": 0,
      "ini": 0.0,
      "fim": 6.2,
      "tipo": "pergunta",
      "fala": "Como a IA pode aliviar a sobrecarga de digitação da minha equipe?",
      "foto": "img_0.jpg"
    },
    {
      "n": 1,
      "ini": 5.85,
      "fim": 13.95,
      "tipo": "dono",
      "fala": "Minha equipe perdia horas digitando dados manualmente, sem conseguir manter o fluxo de atendimento atualizado.",
      "rotulo": "O problema",
      "video": "dono_1.mp4"
    },
    {
      "n": 2,
      "ini": 13.6,
      "fim": 24.0,
      "tipo": "veo",
      "fala": "O CRM Chatwoot IA usa inteligência artificial para organizar o fluxo de atendimento e registrar as informações automaticamente.",
      "rotulo": "Como funciona",
      "video": "video_2.mp4"
    },
    {
      "n": 3,
      "ini": 23.65,
      "fim": 31.75,
      "tipo": "dono",
      "fala": "Hoje a IA alivia a sobrecarga de digitação, e minha equipe foca no que realmente importa.",
      "rotulo": "O resultado",
      "video": "dono_3.mp4"
    },
    {
      "n": 4,
      "ini": 31.4,
      "fim": 35.35,
      "tipo": "cartao",
      "fala": "Chame a gente no direct.",
      "foto": "img_4.jpg"
    }
  ],
  "palavras": [
    {"p": "Como", "ini": 0.318, "fim": 0.546, "cena": 0},
    {"p": "a", "ini": 0.558, "fim": 0.594, "cena": 0},
    {"p": "IA", "ini": 0.607, "fim": 1.881, "cena": 0},
    {"p": "pode", "ini": 1.893, "fim": 2.121, "cena": 0},
    {"p": "aliviar", "ini": 2.133, "fim": 2.53, "cena": 0},
    {"p": "a", "ini": 2.542, "fim": 2.59, "cena": 0},
    {"p": "sobrecarga", "ini": 2.602, "fim": 3.263, "cena": 0},
    {"p": "de", "ini": 3.275, "fim": 3.371, "cena": 0},
    {"p": "digitação", "ini": 3.383, "fim": 3.972, "cena": 0},
    {"p": "da", "ini": 3.984, "fim": 4.104, "cena": 0},
    {"p": "minha", "ini": 4.116, "fim": 4.26, "cena": 0},
    {"p": "equipe", "ini": 4.272, "fim": 4.729, "cena": 0},
    {"p": "Minha", "ini": 5.852, "fim": 6.152, "cena": 1},
    {"p": "equipe", "ini": 6.152, "fim": 6.592, "cena": 1},
    {"p": "perdia", "ini": 6.592, "fim": 7.072, "cena": 1},
    {"p": "horas", "ini": 7.072, "fim": 7.572, "cena": 1},
    {"p": "digitando", "ini": 7.572, "fim": 8.252, "cena": 1},
    {"p": "dados", "ini": 8.252, "fim": 8.652, "cena": 1},
    {"p": "manualmente,", "ini": 8.652, "fim": 9.692, "cena": 1},
    {"p": "sem", "ini": 10.012, "fim": 10.192, "cena": 1},
    {"p": "conseguir", "ini": 10.192, "fim": 10.652, "cena": 1},
    {"p": "manter", "ini": 10.652, "fim": 10.992, "cena": 1},
    {"p": "o", "ini": 10.992, "fim": 11.352, "cena": 1},
    {"p": "fluxo", "ini": 11.352, "fim": 11.792, "cena": 1},
    {"p": "de", "ini": 11.792, "fim": 11.872, "cena": 1},
    {"p": "atendimento", "ini": 11.872, "fim": 12.432, "cena": 1},
    {"p": "atualizado.", "ini": 12.432, "fim": 13.192, "cena": 1},
    {"p": "O", "ini": 14.095, "fim": 14.203, "cena": 2},
    {"p": "CRM", "ini": 14.215, "fim": 14.852, "cena": 2},
    {"p": "Chatwoot", "ini": 14.864, "fim": 15.417, "cena": 2},
    {"p": "IA", "ini": 15.429, "fim": 16.727, "cena": 2},
    {"p": "usa", "ini": 16.739, "fim": 16.944, "cena": 2},
    {"p": "inteligência", "ini": 16.956, "fim": 17.593, "cena": 2},
    {"p": "artificial", "ini": 17.605, "fim": 18.242, "cena": 2},
    {"p": "para", "ini": 18.254, "fim": 18.422, "cena": 2},
    {"p": "organizar", "ini": 18.434, "fim": 18.987, "cena": 2},
    {"p": "o", "ini": 18.999, "fim": 19.035, "cena": 2},
    {"p": "fluxo", "ini": 19.047, "fim": 19.48, "cena": 2},
    {"p": "de", "ini": 19.492, "fim": 19.564, "cena": 2},
    {"p": "atendimento", "ini": 19.576, "fim": 20.261, "cena": 2},
    {"p": "e", "ini": 20.285, "fim": 20.333, "cena": 2},
    {"p": "registrar", "ini": 20.345, "fim": 20.874, "cena": 2},
    {"p": "as", "ini": 20.886, "fim": 20.934, "cena": 2},
    {"p": "informações", "ini": 20.946, "fim": 21.619, "cena": 2},
    {"p": "automaticamente", "ini": 21.631, "fim": 22.713, "cena": 2},
    {"p": "Hoje", "ini": 23.654, "fim": 24.274, "cena": 3},
    {"p": "a", "ini": 24.494, "fim": 24.674, "cena": 3},
    {"p": "IA", "ini": 24.674, "fim": 24.994, "cena": 3},
    {"p": "alivia", "ini": 24.994, "fim": 25.734, "cena": 3},
    {"p": "a", "ini": 25.734, "fim": 25.994, "cena": 3},
    {"p": "sobrecarga", "ini": 25.994, "fim": 26.634, "cena": 3},
    {"p": "de", "ini": 26.634, "fim": 26.914, "cena": 3},
    {"p": "digitação,", "ini": 26.914, "fim": 27.594, "cena": 3},
    {"p": "e", "ini": 27.594, "fim": 28.134, "cena": 3},
    {"p": "minha", "ini": 28.134, "fim": 28.314, "cena": 3},
    {"p": "equipe", "ini": 28.314, "fim": 28.914, "cena": 3},
    {"p": "foca", "ini": 28.914, "fim": 29.274, "cena": 3},
    {"p": "no", "ini": 29.274, "fim": 29.434, "cena": 3},
    {"p": "que", "ini": 29.434, "fim": 29.734, "cena": 3},
    {"p": "realmente", "ini": 29.734, "fim": 30.334, "cena": 3},
    {"p": "importa.", "ini": 30.334, "fim": 30.874, "cena": 3},
    {"p": "Chame", "ini": 31.897, "fim": 32.246, "cena": 4},
    {"p": "a", "ini": 32.258, "fim": 32.318, "cena": 4},
    {"p": "gente", "ini": 32.33, "fim": 32.654, "cena": 4},
    {"p": "no", "ini": 32.666, "fim": 32.762, "cena": 4},
    {"p": "direct", "ini": 32.775, "fim": 33.388, "cena": 4}
  ]
};

const Main: React.FC = () => {
  const {fps} = useVideoConfig();
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{backgroundColor: '#0F172A'}}>
      <Audio src={staticFile('narracao.mp3')} />
      <Audio src={staticFile('trilha.mp3')} volume={0.15} />

      {briefing.cenas.map((cena) => {
        const from = Math.floor(cena.ini * fps);
        const duration = Math.max(1, Math.floor((cena.fim - cena.ini) * fps));

        return (
          <Sequence key={cena.n} from={from} durationInFrames={duration}>
            {cena.tipo === 'pergunta' && (
              <AbsoluteFill>
                <Img
                  src={staticFile(cena.foto!)}
                  style={{
                    objectFit: 'cover',
                    width: '100%',
                    height: '100%',
                    transform: `scale(${interpolate(frame, [0, duration], [1, 1.08], {
                      extrapolateRight: 'clamp',
                    })})`,
                  }}
                />
                <AbsoluteFill style={{background: 'rgba(15, 23, 42, 0.75)'}} />
                <div
                  style={{
                    position: 'absolute',
                    top: 400,
                    left: 60,
                    right: 60,
                    color: 'white',
                    fontSize: 72,
                    fontWeight: 900,
                    textAlign: 'center',
                    fontFamily,
                    textShadow: '0 4px 20px rgba(0,0,0,0.8)',
                    lineHeight: 1.2,
                  }}
                >
                  {cena.fala}
                </div>
                <div
                  style={{
                    position: 'absolute',
                    top: 200,
                    left: 60,
                    background: briefing.cores.destaque,
                    color: briefing.cores.texto_sobre_marca,
                    padding: '8px 24px',
                    borderRadius: 30,
                    fontSize: 28,
                    fontWeight: 700,
                    fontFamily,
                  }}
                >
                  {briefing.gancho_tela}
                </div>
              </AbsoluteFill>
            )}

            {cena.tipo === 'dono' && (
              <AbsoluteFill>
                <OffthreadVideo
                  src={staticFile(cena.video!)}
                  muted
                  style={{
                    objectFit: 'cover',
                    width: '100%',
                    height: '100%',
                    transform: `scale(${interpolate(frame, [0, duration], [1, 1.05], {
                      extrapolateRight: 'clamp',
                    })})`,
                  }}
                />
                <AbsoluteFill style={{background: 'linear-gradient(to bottom, rgba(15, 23, 42, 0.8) 0%, transparent 40%, transparent 70%, rgba(15, 23, 42, 0.9) 100%)'}} />
                {cena.rotulo && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 180,
                      left: 60,
                      background: briefing.cores.destaque,
                      color: briefing.cores.texto_sobre_marca,
                      padding: '10px 28px',
                      borderRadius: 16,
                      fontSize: 32,
                      fontWeight: 800,
                      fontFamily,
                      boxShadow: '0 8px 20px rgba(2, 132, 199, 0.4)',
                    }}
                  >
                    {cena.rotulo}
                  </div>
                )}
              </AbsoluteFill>
            )}

            {cena.tipo === 'veo' && (
              <AbsoluteFill>
                <OffthreadVideo
                  src={staticFile(cena.video!)}
                  muted
                  style={{
                    objectFit: 'cover',
                    width: '100%',
                    height: '100%',
                    transform: `scale(${interpolate(frame, [0, duration], [1.05, 1], {
                      extrapolateRight: 'clamp',
                    })})`,
                  }}
                />
                <AbsoluteFill style={{background: 'rgba(15, 23, 42, 0.65)'}} />
                {cena.rotulo && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 180,
                      right: 60,
                      background: '#0F172A',
                      border: `2px solid ${briefing.cores.destaque}`,
                      color: '#ffffff',
                      padding: '10px 28px',
                      borderRadius: 16,
                      fontSize: 32,
                      fontWeight: 800,
                      fontFamily,
                    }}
                  >
                    {cena.rotulo}
                  </div>
                )}
                <div
                  style={{
                    position: 'absolute',
                    top: 400,
                    left: 60,
                    right: 60,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 20,
                  }}
                >
                  <div
                    style={{
                      background: 'rgba(15, 23, 42, 0.85)',
                      border: '1px solid rgba(255, 255, 255, 0.15)',
                      padding: 24,
                      borderRadius: 20,
                      color: '#ffffff',
                      fontFamily,
                      fontSize: 36,
                      fontWeight: 700,
                      boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                    }}
                  >
                    ✨ Chatwoot + CRM Inteligente
                  </div>
                  <div
                    style={{
                      background: 'rgba(15, 23, 42, 0.85)',
                      border: '1px solid rgba(255, 255, 255, 0.15)',
                      padding: 24,
                      borderRadius: 20,
                      color: '#ffffff',
                      fontFamily,
                      fontSize: 36,
                      fontWeight: 700,
                      boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                    }}
                  >
                    🤖 Automação e Tickets em um só lugar
                  </div>
                </div>
              </AbsoluteFill>
            )}

            {cena.tipo === 'cartao' && (
              <AbsoluteFill>
                <Img
                  src={staticFile(cena.foto!)}
                  style={{
                    objectFit: 'cover',
                    width: '100%',
                    height: '100%',
                    filter: 'blur(8px)',
                    transform: 'scale(1.1)',
                  }}
                />
                <AbsoluteFill style={{background: 'rgba(15, 23, 42, 0.85)'}} />
                <div
                  style={{
                    position: 'absolute',
                    top: 400,
                    left: 60,
                    right: 60,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    gap: 30,
                  }}
                >
                  <div
                    style={{
                      fontSize: 64,
                      fontWeight: 900,
                      color: '#ffffff',
                      fontFamily,
                      textShadow: '0 4px 20px rgba(0,0,0,0.8)',
                    }}
                  >
                    {briefing.marca}
                  </div>
                  <div
                    style={{
                      fontSize: 38,
                      fontWeight: 600,
                      color: '#94A3B8',
                      fontFamily,
                      maxWidth: 800,
                      lineHeight: 1.4,
                    }}
                  >
                    {briefing.fatos[2]}
                  </div>
                  <div
                    style={{
                      marginTop: 60,
                      background: briefing.cores.destaque,
                      color: briefing.cores.texto_sobre_marca,
                      padding: '24px 60px',
                      borderRadius: 40,
                      fontSize: 44,
                      fontWeight: 900,
                      fontFamily,
                      boxShadow: `0 15px 40px ${briefing.cores.destaque}66`,
                      transform: `scale(${1 + Math.sin(frame * 0.1) * 0.03})`,
                    }}
                  >
                    CHAME NO DIRECT
                  </div>
                  <div
                    style={{
                      marginTop: 20,
                      fontSize: 36,
                      fontWeight: 700,
                      color: '#ffffff',
                      fontFamily,
                    }}
                  >
                    {briefing.arroba}
                  </div>
                </div>
              </AbsoluteFill>
            )}
          </Sequence>
        );
      })}

      <Karaoke
        palavras={briefing.palavras as any}
        fontFamily={fontFamily}
        destaque={briefing.cores.destaque}
        base={360}
      />
    </AbsoluteFill>
  );
};

export const Raiz = () => {
  return (
    <Composition
      id="Main"
      component={Main}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={Math.ceil(briefing.duracao_s * 30)}
    />
  );
};
