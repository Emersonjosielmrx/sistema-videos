import React from 'react';
import {
  Composition,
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
import {Karaoke} from '../../lib/karaoke';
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
  "convite": "Comente AGENDA ou chame no direct",
  "convite_voz": "Chame a gente no direct.",
  "titulo": "Responda no WhatsApp imediatamente com IA",
  "gancho_tela": "Cliente demora e vai pro concorrente?",
  "duracao_s": 29.9,
  "cenas": [
   {
    "n": 0,
    "ini": 0.0,
    "fim": 5.39,
    "tipo": "pergunta",
    "fala": "Demora horas para responder e o cliente fecha com o concorrente?",
    "rotulo": null,
    "conversa": null,
    "foto": "img_0.jpg"
   },
   {
    "n": 1,
    "ini": 5.04,
    "fim": 11.88,
    "tipo": "dono",
    "fala": "Eu demorava horas para responder no WhatsApp e o cliente fechava com o concorrente.",
    "rotulo": "O problema",
    "conversa": null,
    "video": "dono_1.mp4"
   },
   {
    "n": 2,
    "ini": 11.53,
    "fim": 19.71,
    "tipo": "dono",
    "fala": "Com os agendamentos automáticos com inteligência artificial, a resposta é imediata direto no aplicativo.",
    "rotulo": "Como funciona",
    "conversa": null,
    "video": "dono_2.mp4"
   },
   {
    "n": 3,
    "ini": 19.36,
    "fim": 26.26,
    "tipo": "imagem",
    "fala": "A tecnologia trabalha vinte e quatro horas por dia sem conflito e sem duplo agendamento.",
    "rotulo": "O resultado",
    "conversa": null,
    "foto": "img_3.jpg"
   },
   {
    "n": 4,
    "ini": 25.91,
    "fim": 29.9,
    "tipo": "cartao",
    "fala": "Chame a gente no direct.",
    "rotulo": null,
    "conversa": null,
    "foto": "img_4.jpg"
   }
  ],
  "palavras": [
   {
    "p": "Demora",
    "ini": 0.319,
    "fim": 0.76,
    "cena": 0
   },
   {
    "p": "horas",
    "ini": 0.772,
    "fim": 1.103,
    "cena": 0
   },
   {
    "p": "para",
    "ini": 1.116,
    "fim": 1.287,
    "cena": 0
   },
   {
    "p": "responder",
    "ini": 1.299,
    "fim": 1.912,
    "cena": 0
   },
   {
    "p": "e",
    "ini": 1.924,
    "fim": 2.01,
    "cena": 0
   },
   {
    "p": "o",
    "ini": 2.022,
    "fim": 2.071,
    "cena": 0
   },
   {
    "p": "cliente",
    "ini": 2.084,
    "fim": 2.5,
    "cena": 0
   },
   {
    "p": "fecha",
    "ini": 2.513,
    "fim": 2.917,
    "cena": 0
   },
   {
    "p": "com",
    "ini": 2.929,
    "fim": 3.064,
    "cena": 0
   },
   {
    "p": "o",
    "ini": 3.076,
    "fim": 3.113,
    "cena": 0
   },
   {
    "p": "concorrente",
    "ini": 3.125,
    "fim": 3.897,
    "cena": 0
   },
   {
    "p": "Eu",
    "ini": 5.976,
    "fim": 6.176,
    "cena": 1
   },
   {
    "p": "demorava",
    "ini": 6.176,
    "fim": 6.856,
    "cena": 1
   },
   {
    "p": "horas",
    "ini": 6.856,
    "fim": 7.356,
    "cena": 1
   },
   {
    "p": "para",
    "ini": 7.356,
    "fim": 7.656,
    "cena": 1
   },
   {
    "p": "responder",
    "ini": 7.656,
    "fim": 8.116,
    "cena": 1
   },
   {
    "p": "no",
    "ini": 8.116,
    "fim": 8.276,
    "cena": 1
   },
   {
    "p": "WhatsApp",
    "ini": 8.276,
    "fim": 8.856,
    "cena": 1
   },
   {
    "p": "e",
    "ini": 8.856,
    "fim": 9.356,
    "cena": 1
   },
   {
    "p": "o",
    "ini": 9.356,
    "fim": 9.496,
    "cena": 1
   },
   {
    "p": "cliente",
    "ini": 9.496,
    "fim": 9.856,
    "cena": 1
   },
   {
    "p": "fechava",
    "ini": 9.856,
    "fim": 10.236,
    "cena": 1
   },
   {
    "p": "com",
    "ini": 10.236,
    "fim": 10.456,
    "cena": 1
   },
   {
    "p": "o",
    "ini": 10.456,
    "fim": 10.656,
    "cena": 1
   },
   {
    "p": "concorrente.",
    "ini": 10.596,
    "fim": 11.076,
    "cena": 1
   },
   {
    "p": "Com",
    "ini": 12.246,
    "fim": 12.806,
    "cena": 2
   },
   {
    "p": "os",
    "ini": 12.806,
    "fim": 13.006,
    "cena": 2
   },
   {
    "p": "agendamentos",
    "ini": 13.006,
    "fim": 13.606,
    "cena": 2
   },
   {
    "p": "automáticos",
    "ini": 13.606,
    "fim": 14.346,
    "cena": 2
   },
   {
    "p": "com",
    "ini": 14.346,
    "fim": 14.546,
    "cena": 2
   },
   {
    "p": "inteligência",
    "ini": 14.546,
    "fim": 15.086,
    "cena": 2
   },
   {
    "p": "artificial,",
    "ini": 15.086,
    "fim": 15.706,
    "cena": 2
   },
   {
    "p": "a",
    "ini": 16.226,
    "fim": 16.446,
    "cena": 2
   },
   {
    "p": "resposta",
    "ini": 16.446,
    "fim": 16.826,
    "cena": 2
   },
   {
    "p": "é",
    "ini": 16.826,
    "fim": 17.246,
    "cena": 2
   },
   {
    "p": "imediata",
    "ini": 17.246,
    "fim": 17.846,
    "cena": 2
   },
   {
    "p": "direto",
    "ini": 17.846,
    "fim": 18.266,
    "cena": 2
   },
   {
    "p": "no",
    "ini": 18.266,
    "fim": 18.386,
    "cena": 2
   },
   {
    "p": "aplicativo.",
    "ini": 18.386,
    "fim": 18.986,
    "cena": 2
   },
   {
    "p": "A",
    "ini": 19.853,
    "fim": 19.976,
    "cena": 3
   },
   {
    "p": "tecnologia",
    "ini": 19.988,
    "fim": 20.76,
    "cena": 3
   },
   {
    "p": "trabalha",
    "ini": 20.772,
    "fim": 21.226,
    "cena": 3
   },
   {
    "p": "vinte",
    "ini": 21.238,
    "fim": 21.507,
    "cena": 3
   },
   {
    "p": "e",
    "ini": 21.52,
    "fim": 21.544,
    "cena": 3
   },
   {
    "p": "quatro",
    "ini": 21.556,
    "fim": 21.912,
    "cena": 3
   },
   {
    "p": "horas",
    "ini": 21.924,
    "fim": 22.243,
    "cena": 3
   },
   {
    "p": "por",
    "ini": 22.255,
    "fim": 22.439,
    "cena": 3
   },
   {
    "p": "dia",
    "ini": 22.451,
    "fim": 22.733,
    "cena": 3
   },
   {
    "p": "sem",
    "ini": 22.745,
    "fim": 22.953,
    "cena": 3
   },
   {
    "p": "conflito",
    "ini": 22.966,
    "fim": 23.554,
    "cena": 3
   },
   {
    "p": "e",
    "ini": 23.628,
    "fim": 23.664,
    "cena": 3
   },
   {
    "p": "sem",
    "ini": 23.677,
    "fim": 23.909,
    "cena": 3
   },
   {
    "p": "duplo",
    "ini": 23.922,
    "fim": 24.216,
    "cena": 3
   },
   {
    "p": "agendamento",
    "ini": 24.228,
    "fim": 24.951,
    "cena": 3
   },
   {
    "p": "Chame",
    "ini": 26.401,
    "fim": 26.756,
    "cena": 4
   },
   {
    "p": "a",
    "ini": 26.769,
    "fim": 26.83,
    "cena": 4
   },
   {
    "p": "gente",
    "ini": 26.842,
    "fim": 27.173,
    "cena": 4
   },
   {
    "p": "no",
    "ini": 27.185,
    "fim": 27.283,
    "cena": 4
   },
   {
    "p": "direct",
    "ini": 27.296,
    "fim": 27.921,
    "cena": 4
   }
  ]
};

const {fontFamily} = loadFont();

export const Raiz: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={VideoMain}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={Math.ceil(briefing.duracao_s * 30)}
    />
  );
};

const VideoMain: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  return (
    <AbsoluteFill style={{backgroundColor: briefing.cores.fundo_escuro, fontFamily, overflow: 'hidden'}}>
      {/* Trilha sonora e Narração global */}
      <Audio src={staticFile('narracao.mp3')} volume={1.0} />
      <Audio src={staticFile('trilha.mp3')} volume={0.12} />

      {/* Barra de progresso fina no topo */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: 8,
          backgroundColor: 'rgba(255,255,255,0.15)',
          zIndex: 100,
        }}
      >
        <div
          style={{
            width: `${(frame / (briefing.duracao_s * 30)) * 100}%`,
            height: '100%',
            backgroundColor: briefing.cores.marca,
            boxShadow: `0 0 12px ${briefing.cores.marca}`,
          }}
        />
      </div>

      {/* CENA 0: Pergunta (0.00 - 5.39s) */}
      <Sequence from={0} durationInFrames={Math.ceil(5.39 * 30)}>
        <CenaPergunta />
      </Sequence>

      {/* CENA 1: Dono - Problema (5.04 - 11.88s) */}
      <Sequence from={Math.floor(5.04 * 30)} durationInFrames={Math.ceil((11.88 - 5.04) * 30)}>
        <CenaDono1 />
      </Sequence>

      {/* CENA 2: Dono/Celular - Como funciona (11.53 - 19.71s) */}
      <Sequence from={Math.floor(11.53 * 30)} durationInFrames={Math.ceil((19.71 - 11.53) * 30)}>
        <CenaComoFunciona />
      </Sequence>

      {/* CENA 3: Imagem/Checklist - O resultado (19.36 - 26.26s) */}
      <Sequence from={Math.floor(19.36 * 30)} durationInFrames={Math.ceil((26.26 - 19.36) * 30)}>
        <CenaResultado />
      </Sequence>

      {/* CENA 4: Cartão Final (25.91 - 29.90s) */}
      <Sequence from={Math.floor(25.91 * 30)} durationInFrames={Math.ceil((29.90 - 25.91) * 30)}>
        <CenaCartao />
      </Sequence>

      {/* Legenda Karaoke global (exceto cartão final) */}
      {t < 25.91 && (
        <Karaoke
          palavras={briefing.palavras}
          fontFamily={fontFamily}
          destaque={briefing.cores.destaque}
          textoDestaque="#1F2937"
          tamanho={40}
          base={400}
        />
      )}
    </AbsoluteFill>
  );
};

/* --- CENA 0 --- */
const CenaPergunta: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 161], [1, 1.35], {extrapolateRight: 'clamp'});
  const translateX = interpolate(frame, [0, 161], [-20, 30], {extrapolateRight: 'clamp'});
  const translateY = interpolate(frame, [0, 161], [-10, 40], {extrapolateRight: 'clamp'});
  const pulse = Math.sin(frame * 0.15) * 0.05 + 1;

  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <div style={{position: 'absolute', width: '100%', height: '100%', overflow: 'hidden'}}>
        <img
          src={staticFile('img_0.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${scale}) translate(${translateX}px, ${translateY}px)`,
            filter: 'brightness(0.35)',
          }}
          alt=""
        />
      </div>
      <div
        style={{
          position: 'absolute',
          top: 150,
          left: 60,
          backgroundColor: briefing.cores.marca,
          padding: '8px 24px',
          borderRadius: 30,
          color: '#1F2937',
          fontWeight: 900,
          fontSize: 28,
          textTransform: 'uppercase',
          letterSpacing: 1.5,
          boxShadow: '0 8px 20px rgba(0,0,0,0.5)',
          transform: `scale(${pulse})`,
        }}
      >
        {briefing.gancho_tela}
      </div>
      <div
        style={{
          position: 'absolute',
          top: 380,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        <h1
          style={{
            color: '#FFFFFF',
            fontSize: 68,
            fontWeight: 900,
            lineHeight: 1.15,
            textShadow: '0 6px 20px rgba(0,0,0,0.9)',
            margin: 0,
          }}
        >
          Cliente demora e vai pro <span style={{color: briefing.cores.marca}}>concorrente</span>?
        </h1>
      </div>
    </AbsoluteFill>
  );
};

/* --- CENA 1 --- */
const CenaDono1: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <div style={{position: 'absolute', width: '100%', height: '100%', overflow: 'hidden'}}>
        <OffthreadVideo
          src={staticFile('dono_1.mp4')}
          muted
          style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.05) brightness(0.9)'}}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to bottom, rgba(31,41,55,0.85) 0%, transparent 35%, transparent 60%, rgba(31,41,55,0.9) 100%)',
          }}
        />
      </div>
      {/* Rótulo e faixa superior */}
      <div style={{position: 'absolute', top: 150, left: 60, right: 60, display: 'flex', flexDirection: 'column', gap: 14}}>
        <div
          style={{
            alignSelf: 'flex-start',
            backgroundColor: 'rgba(255,169,77,0.2)',
            border: `2px solid ${briefing.cores.marca}`,
            padding: '6px 20px',
            borderRadius: 20,
            color: briefing.cores.marca,
            fontWeight: 800,
            fontSize: 24,
            textTransform: 'uppercase',
          }}
        >
          {briefing.cenas[1].rotulo}
        </div>
        <div
          style={{
            backgroundColor: 'rgba(15, 23, 42, 0.85)',
            border: '1px solid rgba(255,255,255,0.15)',
            padding: '24px 30px',
            borderRadius: 24,
            boxShadow: '0 12px 30px rgba(0,0,0,0.7)',
          }}
        >
          <p style={{color: '#FFFFFF', fontSize: 40, fontWeight: 800, margin: 0, lineHeight: 1.25}}>
            Eu demorava horas para responder no WhatsApp...
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* --- CENA 2 --- */
const CenaComoFunciona: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const bgScale = interpolate(frame, [0, 245], [1, 1.3], {extrapolateRight: 'clamp'});
  const chatTranslateY = interpolate(frame, [0, 245], [20, -20], {extrapolateRight: 'clamp'});
  const pulse = Math.sin(frame * 0.12) * 0.04 + 1;

  // Animação de chat simulado entrando
  const showMsg1 = t > 0.5;
  const showMsg2 = t > 2.0;
  const showMsg3 = t > 3.5;

  return (
    <AbsoluteFill style={{backgroundColor: '#1F2937'}}>
      <div style={{position: 'absolute', width: '100%', height: '100%', overflow: 'hidden', opacity: 0.25}}>
        <OffthreadVideo
          src={staticFile('dono_2.mp4')}
          muted
          style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${bgScale})`}}
        />
      </div>

      <div style={{position: 'absolute', top: 150, left: 60, right: 60, display: 'flex', flexDirection: 'column', gap: 16}}>
        <div
          style={{
            alignSelf: 'flex-start',
            backgroundColor: briefing.cores.marca,
            padding: '6px 20px',
            borderRadius: 20,
            color: '#1F2937',
            fontWeight: 900,
            fontSize: 24,
            textTransform: 'uppercase',
            transform: `scale(${pulse})`,
          }}
        >
          {briefing.cenas[2].rotulo}
        </div>
        <h2 style={{color: '#FFFFFF', fontSize: 46, fontWeight: 900, margin: 0, lineHeight: 1.2, textShadow: '0 4px 12px rgba(0,0,0,0.8)'}}>
          Agendamentos automáticos com inteligência artificial
        </h2>
      </div>

      {/* Mockup de Celular com WhatsApp simulado posicionado na lateral/fundo para não cobrir o apresentador central */}
      <div
        style={{
          position: 'absolute',
          bottom: 300,
          left: '50%',
          transform: `translateX(-50%) translateY(${chatTranslateY}px) perspective(1000px) rotateY(8deg) rotateX(4deg) scale(0.95)`,
          width: 860,
          backgroundColor: 'rgba(11, 13, 19, 0.95)',
          border: `3px solid ${briefing.cores.marca}`,
          borderRadius: 36,
          boxShadow: '0 25px 60px rgba(0,0,0,0.9)',
          overflow: 'hidden',
          padding: '30px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          backdropFilter: 'blur(10px)',
        }}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: 16}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <div style={{width: 48, height: 48, borderRadius: '50%', backgroundColor: briefing.cores.marca, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 24, color: '#1F2937'}}>
              AI
            </div>
            <div>
              <div style={{color: '#FFFFFF', fontWeight: 800, fontSize: 26}}>Agenda IA</div>
              <div style={{color: '#22c55e', fontWeight: 600, fontSize: 18}}>Atendimento Automático</div>
            </div>
          </div>
          <div style={{backgroundColor: 'rgba(255,255,255,0.1)', padding: '6px 14px', borderRadius: 12, color: '#94a3b8', fontSize: 16, fontWeight: 700}}>
            Simulação
          </div>
        </div>

        <div style={{display: 'flex', flexDirection: 'column', gap: 16, minHeight: 280, justifyContent: 'flex-end'}}>
          {showMsg1 && (
            <div style={{alignSelf: 'flex-start', backgroundColor: '#334155', padding: '16px 22px', borderRadius: '20px 20px 20px 4px', maxWidth: '80%', color: '#FFFFFF', fontSize: 24, fontWeight: 600, boxShadow: '0 4px 15px rgba(0,0,0,0.3)'}}>
              Olá! Tem horário para corte hoje às 15h?
            </div>
          )}
          {showMsg2 && (
            <div style={{alignSelf: 'flex-end', backgroundColor: briefing.cores.marca, padding: '16px 22px', borderRadius: '20px 20px 4px 20px', maxWidth: '80%', color: '#1F2937', fontSize: 24, fontWeight: 800, boxShadow: '0 4px 15px rgba(0,0,0,0.3)'}}>
              Olá! Verifiquei aqui e temos horário sim! Posso confirmar às 15h? ✓
            </div>
          )}
          {showMsg3 && (
            <div style={{alignSelf: 'flex-start', backgroundColor: '#334155', padding: '14px 20px', borderRadius: '20px 20px 20px 4px', maxWidth: '80%', color: '#FFFFFF', fontSize: 22, fontWeight: 600}}>
              Por favor, pode confirmar! Obrigado!
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* --- CENA 3 --- */
const CenaResultado: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 207], [1, 1.35], {extrapolateRight: 'clamp'});
  const translateX = interpolate(frame, [0, 207], [0, -30], {extrapolateRight: 'clamp'});
  const translateY = interpolate(frame, [0, 207], [0, 30], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <div style={{position: 'absolute', width: '100%', height: '100%', overflow: 'hidden'}}>
        <img
          src={staticFile('img_3.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${scale}) translate(${translateX}px, ${translateY}px)`,
            filter: 'brightness(0.3)',
          }}
          alt=""
        />
      </div>

      <div style={{position: 'absolute', top: 150, left: 60, right: 60, display: 'flex', flexDirection: 'column', gap: 16}}>
        <div
          style={{
            alignSelf: 'flex-start',
            backgroundColor: briefing.cores.marca,
            padding: '6px 20px',
            borderRadius: 20,
            color: '#1F2937',
            fontWeight: 900,
            fontSize: 24,
            textTransform: 'uppercase',
          }}
        >
          {briefing.cenas[3].rotulo}
        </div>
        <h2 style={{color: '#FFFFFF', fontSize: 44, fontWeight: 900, margin: 0, lineHeight: 1.15, textShadow: '0 4px 12px rgba(0,0,0,0.8)'}}>
          Tecnologia inteligente
        </h2>
      </div>

      {/* Cards simplificados na cena 3 */}
      <div style={{position: 'absolute', top: 420, left: 60, right: 60, display: 'flex', flexDirection: 'column', gap: 24}}>
        {[
          {titulo: 'Atendimento 24h', desc: 'Respostas imediatas sem pausas', trigger: 0.6},
          {titulo: 'Sem Conflito', desc: 'Sincronização automática de horários', trigger: 2.5},
        ].map((item, idx) => {
          const itemActive = frame / 30 > item.trigger;
          const staggerProgress = itemActive ? Math.min(1, (frame / 30 - item.trigger) * 3) : 0;
          const transY = interpolate(staggerProgress, [0, 1], [40, 0]);
          const opacity = interpolate(staggerProgress, [0, 1], [0.3, 1]);

          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                backgroundColor: itemActive ? 'rgba(31, 41, 55, 0.95)' : 'rgba(31, 41, 55, 0.4)',
                border: itemActive ? `2px solid ${briefing.cores.marca}` : '1px solid rgba(255,255,255,0.1)',
                padding: '28px 30px',
                borderRadius: 24,
                boxShadow: '0 15px 35px rgba(0,0,0,0.7)',
                transform: `translateY(${transY}px) scale(${itemActive ? 1.02 : 1})`,
                opacity: opacity,
              }}
            >
              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: '50%',
                  backgroundColor: itemActive ? briefing.cores.marca : 'rgba(255,255,255,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 32,
                  fontWeight: 900,
                  color: itemActive ? '#1F2937' : '#94a3b8',
                }}
              >
                ✓
              </div>
              <div>
                <div style={{color: '#FFFFFF', fontSize: 32, fontWeight: 900, marginBottom: 4}}>{item.titulo}</div>
                <div style={{color: '#cbd5e1', fontSize: 22, fontWeight: 600}}>{item.desc}</div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* --- CENA 4 --- */
const CenaCartao: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const pulse = Math.sin(t * 8) * 0.05 + 1;

  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <div style={{position: 'absolute', width: '100%', height: '100%', overflow: 'hidden'}}>
        <img
          src={staticFile('img_4.jpg')}
          style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(15px) brightness(0.25)', transform: 'scale(1.1)'}}
          alt=""
        />
        <div style={{position: 'absolute', inset: 0, backgroundColor: briefing.cores.fundo_escuro, opacity: 0.85}} />
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 80,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          gap: 36,
        }}
      >
        <div
          style={{
            width: 140,
            height: 140,
            borderRadius: '50%',
            backgroundColor: briefing.cores.marca,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 64,
            fontWeight: 900,
            color: '#1F2937',
            boxShadow: `0 0 50px ${briefing.cores.marca}`,
            transform: `scale(${pulse})`,
          }}
        >
          AI
        </div>

        <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
          <h1 style={{color: '#FFFFFF', fontSize: 64, fontWeight: 900, margin: 0, letterSpacing: 1}}>
            {briefing.marca}
          </h1>
          <p style={{color: '#cbd5e1', fontSize: 30, fontWeight: 600, maxWidth: 800, margin: 0, lineHeight: 1.4}}>
            Agendamentos automáticos com inteligência artificial direto no seu WhatsApp.
          </p>
        </div>

        <div
          style={{
            backgroundColor: briefing.cores.marca,
            color: '#1F2937',
            padding: '28px 60px',
            borderRadius: 30,
            fontSize: 36,
            fontWeight: 900,
            textTransform: 'uppercase',
            boxShadow: `0 15px 40px rgba(255, 169, 77, 0.4)`,
            transform: `scale(${pulse})`,
            letterSpacing: 1,
          }}
        >
          {briefing.convite}
        </div>

        <div style={{color: '#94a3b8', fontSize: 28, fontWeight: 800, marginTop: 20}}>
          {briefing.arroba}
        </div>
      </div>
    </AbsoluteFill>
  );
};
