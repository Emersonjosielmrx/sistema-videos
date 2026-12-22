import React from 'react';
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Composition,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke} from '../../lib/karaoke';

const {fontFamily} = loadFont('normal', {
  weights: ['700', '900'],
});

const briefing = {
  "marca": "Cardápio Digital",
  "produto": "Cardápio Digital",
  "publico": "donos de restaurante, lanchonete, açaiteria, pizzaria e delivery",
  "fatos": [
   "Cardápio digital para restaurante e lanchonete com pedido pelo WhatsApp e atendimento com IA",
   "Cardápio digital com pedido no WhatsApp",
   "O cliente vê o cardápio com fotos no celular e faz o pedido direto pelo WhatsApp, com a IA respondendo dúvidas na hora."
  ],
  "cliente_real": false,
  "cores": {
   "marca": "#E11D48",
   "apoio": "#FACC15",
   "fundo_escuro": "#31060F",
   "destaque": "#E11D48",
   "texto_sobre_marca": "#FFFFFF"
  },
  "arroba": "@futebolcom.ia2",
  "convite": "Chame no direct",
  "convite_voz": "Chame a gente no direct.",
  "titulo": "Como responder dúvidas de sabores de borda recheada no WhatsApp",
  "gancho_tela": "Sabores de borda",
  "duracao_s": 30.68,
  "cenas": [
   {
    "n": 0,
    "ini": 0.0,
    "fim": 4.83,
    "tipo": "pergunta",
    "fala": "Perdendo venda porque o cliente demora para escolher o sabor?",
    "rotulo": null,
    "conversa": null,
    "foto": "img_0.jpg"
   },
   {
    "n": 1,
    "ini": 4.48,
    "fim": 12.58,
    "tipo": "dono",
    "fala": "A noite na pizzaria virava uma maratona explicando os sabores de borda recheada um a um no WhatsApp.",
    "rotulo": "O problema",
    "conversa": null,
    "video": "dono_1.mp4"
   },
   {
    "n": 2,
    "ini": 12.23,
    "fim": 19.42,
    "tipo": "conversa",
    "fala": "O cliente vê as opções no cardápio digital e a inteligência artificial esclarece as dúvidas na hora.",
    "rotulo": "Como funciona",
    "conversa": [
     {
      "de": "cliente",
      "texto": "Quais são os sabores de borda recheada que vocês têm?"
     },
     {
      "de": "empresa",
      "texto": "Olá! Temos borda de catupiry, cheddar e chocolate. Todas descritas no cardápio."
     },
     {
      "de": "cliente",
      "texto": "Vou querer catupiry. Já escolhi a pizza pelo link."
     }
    ],
    "foto": "img_2.jpg"
   },
   {
    "n": 3,
    "ini": 19.07,
    "fim": 27.18,
    "tipo": "dono",
    "fala": "Agora o atendimento flui sozinho e o pedido completo chega direto no meu WhatsApp sem espera.",
    "rotulo": "O resultado",
    "conversa": null,
    "video": "dono_3.mp4"
   },
   {
    "n": 4,
    "ini": 26.83,
    "fim": 30.68,
    "tipo": "cartao",
    "fala": "Chame a gente no direct.",
    "rotulo": null,
    "conversa": null,
    "foto": "img_4.jpg"
   }
  ],
  "palavras": [
   {
    "p": "Perdendo",
    "ini": 0.316,
    "fim": 0.768,
    "cena": 0
   },
   {
    "p": "venda",
    "ini": 0.779,
    "fim": 1.103,
    "cena": 0
   },
   {
    "p": "porque",
    "ini": 1.115,
    "fim": 1.393,
    "cena": 0
   },
   {
    "p": "o",
    "ini": 1.404,
    "fim": 1.462,
    "cena": 0
   },
   {
    "p": "cliente",
    "ini": 1.474,
    "fim": 1.856,
    "cena": 0
   },
   {
    "p": "demora",
    "ini": 1.867,
    "fim": 2.284,
    "cena": 0
   },
   {
    "p": "para",
    "ini": 2.295,
    "fim": 2.457,
    "cena": 0
   },
   {
    "p": "escolher",
    "ini": 2.469,
    "fim": 2.886,
    "cena": 0
   },
   {
    "p": "o",
    "ini": 2.897,
    "fim": 2.944,
    "cena": 0
   },
   {
    "p": "sabor",
    "ini": 2.955,
    "fim": 3.395,
    "cena": 0
   },
   {
    "p": "A",
    "ini": 4.484,
    "fim": 4.664,
    "cena": 1
   },
   {
    "p": "noite",
    "ini": 4.664,
    "fim": 4.904,
    "cena": 1
   },
   {
    "p": "na",
    "ini": 4.904,
    "fim": 5.084,
    "cena": 1
   },
   {
    "p": "pizzaria",
    "ini": 5.084,
    "fim": 5.684,
    "cena": 1
   },
   {
    "p": "virava",
    "ini": 5.684,
    "fim": 6.084,
    "cena": 1
   },
   {
    "p": "uma",
    "ini": 6.084,
    "fim": 6.424,
    "cena": 1
   },
   {
    "p": "maratona",
    "ini": 6.424,
    "fim": 7.184,
    "cena": 1
   },
   {
    "p": "explicando",
    "ini": 7.184,
    "fim": 7.844,
    "cena": 1
   },
   {
    "p": "os",
    "ini": 7.844,
    "fim": 8.004,
    "cena": 1
   },
   {
    "p": "sabores",
    "ini": 8.004,
    "fim": 8.424,
    "cena": 1
   },
   {
    "p": "de",
    "ini": 8.424,
    "fim": 8.684,
    "cena": 1
   },
   {
    "p": "borda",
    "ini": 8.684,
    "fim": 9.104,
    "cena": 1
   },
   {
    "p": "recheada",
    "ini": 9.104,
    "fim": 9.984,
    "cena": 1
   },
   {
    "p": "um",
    "ini": 9.984,
    "fim": 10.264,
    "cena": 1
   },
   {
    "p": "a",
    "ini": 10.264,
    "fim": 10.464,
    "cena": 1
   },
   {
    "p": "um",
    "ini": 10.464,
    "fim": 10.844,
    "cena": 1
   },
   {
    "p": "no",
    "ini": 10.844,
    "fim": 11.044,
    "cena": 1
   },
   {
    "p": "WhatsApp.",
    "ini": 11.044,
    "fim": 11.624,
    "cena": 1
   },
   {
    "p": "O",
    "ini": 12.725,
    "fim": 12.806,
    "cena": 2
   },
   {
    "p": "cliente",
    "ini": 12.818,
    "fim": 13.246,
    "cena": 2
   },
   {
    "p": "vê",
    "ini": 13.258,
    "fim": 13.385,
    "cena": 2
   },
   {
    "p": "as",
    "ini": 13.397,
    "fim": 13.454,
    "cena": 2
   },
   {
    "p": "opções",
    "ini": 13.466,
    "fim": 13.998,
    "cena": 2
   },
   {
    "p": "no",
    "ini": 14.01,
    "fim": 14.091,
    "cena": 2
   },
   {
    "p": "cardápio",
    "ini": 14.103,
    "fim": 14.589,
    "cena": 2
   },
   {
    "p": "digital",
    "ini": 14.6,
    "fim": 15.179,
    "cena": 2
   },
   {
    "p": "e",
    "ini": 15.225,
    "fim": 15.306,
    "cena": 2
   },
   {
    "p": "a",
    "ini": 15.318,
    "fim": 15.341,
    "cena": 2
   },
   {
    "p": "inteligência",
    "ini": 15.353,
    "fim": 15.978,
    "cena": 2
   },
   {
    "p": "artificial",
    "ini": 15.989,
    "fim": 16.603,
    "cena": 2
   },
   {
    "p": "esclarece",
    "ini": 16.626,
    "fim": 17.147,
    "cena": 2
   },
   {
    "p": "as",
    "ini": 17.158,
    "fim": 17.274,
    "cena": 2
   },
   {
    "p": "dúvidas",
    "ini": 17.286,
    "fim": 17.714,
    "cena": 2
   },
   {
    "p": "na",
    "ini": 17.725,
    "fim": 17.864,
    "cena": 2
   },
   {
    "p": "hora",
    "ini": 17.876,
    "fim": 18.165,
    "cena": 2
   },
   {
    "p": "Agora",
    "ini": 19.07,
    "fim": 20.03,
    "cena": 3
   },
   {
    "p": "o",
    "ini": 20.19,
    "fim": 20.33,
    "cena": 3
   },
   {
    "p": "atendimento",
    "ini": 20.33,
    "fim": 20.93,
    "cena": 3
   },
   {
    "p": "flui",
    "ini": 20.93,
    "fim": 21.27,
    "cena": 3
   },
   {
    "p": "sozinho",
    "ini": 21.27,
    "fim": 21.91,
    "cena": 3
   },
   {
    "p": "e",
    "ini": 21.91,
    "fim": 22.25,
    "cena": 3
   },
   {
    "p": "o",
    "ini": 22.25,
    "fim": 22.43,
    "cena": 3
   },
   {
    "p": "pedido",
    "ini": 22.43,
    "fim": 22.75,
    "cena": 3
   },
   {
    "p": "completo",
    "ini": 22.75,
    "fim": 23.39,
    "cena": 3
   },
   {
    "p": "chega",
    "ini": 23.39,
    "fim": 23.85,
    "cena": 3
   },
   {
    "p": "direto",
    "ini": 23.85,
    "fim": 24.45,
    "cena": 3
   },
   {
    "p": "no",
    "ini": 24.45,
    "fim": 24.59,
    "cena": 3
   },
   {
    "p": "meu",
    "ini": 24.59,
    "fim": 24.71,
    "cena": 3
   },
   {
    "p": "WhatsApp",
    "ini": 24.71,
    "fim": 25.31,
    "cena": 3
   },
   {
    "p": "sem",
    "ini": 25.31,
    "fim": 25.95,
    "cena": 3
   },
   {
    "p": "espera.",
    "ini": 25.95,
    "fim": 26.39,
    "cena": 3
   },
   {
    "p": "Chame",
    "ini": 27.322,
    "fim": 27.658,
    "cena": 4
   },
   {
    "p": "a",
    "ini": 27.67,
    "fim": 27.727,
    "cena": 4
   },
   {
    "p": "gente",
    "ini": 27.739,
    "fim": 28.051,
    "cena": 4
   },
   {
    "p": "no",
    "ini": 28.167,
    "fim": 28.757,
    "cena": 4
   },
   {
    "p": "direct",
    "ini": 28.167,
    "fim": 28.757,
    "cena": 4
   }
  ]
};

// Barra de progresso horizontal fina animada no topo (estilo item 4 do aprendizado)
const TopProgressBar: React.FC<{duracao_s: number}> = ({duracao_s}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const progress = Math.min(1, frame / (duracao_s * fps));
  return (
    <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 4, zIndex: 100, background: 'rgba(255,255,255,0.2)'}}>
      <div style={{width: `${progress * 100}%`, height: '100%', background: '#FACC15', boxShadow: '0 0 10px #FACC15'}} />
    </div>
  );
};

// Top Header Badge
const TopBadge: React.FC<{text: string}> = ({text}) => {
  return (
    <div style={{position: 'absolute', top: 35, left: 60, right: 60, display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 95}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(225, 29, 72, 0.85)', padding: '8px 20px', borderRadius: 30, border: '1px solid rgba(250, 204, 21, 0.5)', boxShadow: '0 8px 20px rgba(0,0,0,0.6)'}}>
        <div style={{width: 10, height: 10, borderRadius: '50%', background: '#FACC15', boxShadow: '0 0 8px #FACC15'}} />
        <span style={{fontFamily, color: '#FFFFFF', fontSize: 24, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1}}>
          {text}
        </span>
      </div>
      <div style={{background: 'rgba(15, 23, 42, 0.85)', padding: '8px 18px', borderRadius: 30, border: '1px solid rgba(255,255,255,0.2)'}}>
        <span style={{fontFamily, color: '#FACC15', fontSize: 22, fontWeight: 700}}>
          {briefing.arroba}
        </span>
      </div>
    </div>
  );
};

// Cena 0: Pergunta
const CenaPergunta: React.FC<{cena: any}> = ({cena}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const localFrame = frame - cena.ini * fps;
  const zoom = interpolate(localFrame, [0, cena.fim * fps - cena.ini * fps], [1, 1.15], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: '#31060F', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`}}>
        <img src={staticFile(cena.foto)} style={{width: '100%', height: '100%', objectFit: 'cover', opacity: 0.35}} />
      </div>
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at center, rgba(49,6,15,0.6) 0%, rgba(49,6,15,0.95) 100%)'}} />

      <TopBadge text={briefing.gancho_tela} />

      <div style={{position: 'absolute', top: '32%', left: 80, right: 80, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', zIndex: 90}}>
        <div style={{background: 'rgba(225, 29, 72, 0.2)', border: '2px solid #E11D48', padding: '16px 32px', borderRadius: 20, marginBottom: 30, boxShadow: '0 10px 30px rgba(225,29,72,0.4)'}}>
          <span style={{fontFamily, color: '#FACC15', fontSize: 32, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 2}}>
            ATENÇÃO DONO DE DELIVERY
          </span>
        </div>
        <h1 style={{fontFamily, color: '#FFFFFF', fontSize: 62, fontWeight: 900, lineHeight: 1.15, textShadow: '0 4px 20px rgba(0,0,0,0.9)', margin: 0}}>
          PERDENDO <span style={{color: '#E11D48', textShadow: '0 0 25px rgba(225,29,72,0.8)'}}>VENDA</span> PORQUE O CLIENTE <span style={{color: '#FACC15'}}>DEMORA</span>?
        </h1>
      </div>
    </AbsoluteFill>
  );
};

// Cena 1 & 3: Dono (Vídeo)
const CenaDono: React.FC<{cena: any}> = ({cena}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const localFrame = frame - cena.ini * fps;
  const zoom = interpolate(localFrame, [0, (cena.fim - cena.ini) * fps], [1, 1.08], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: '#000000', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
        <OffthreadVideo src={staticFile(cena.video)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </div>
      {/* Véu sutil para destacar textos no alto */}
      <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 350, background: 'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 100%)'}} />

      <TopBadge text={cena.rotulo} />
    </AbsoluteFill>
  );
};

// Cena 2: Conversa WhatsApp 3D
const CenaConversa: React.FC<{cena: any}> = ({cena}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const localFrame = frame - cena.ini * fps;

  // Animação de entrada do celular em 3D leve
  const progress = spring({frame: localFrame, fps, config: {damping: 12}});
  const rotateY = interpolate(progress, [0, 1], [25, 0]);
  const opacity = interpolate(progress, [0, 1], [0, 1]);

  return (
    <AbsoluteFill style={{background: '#1a0508', overflow: 'hidden', perspective: 1200}}>
      <div style={{position: 'absolute', inset: 0}}>
        <img src={staticFile(cena.foto)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(8px)', opacity: 0.25}} />
      </div>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(25, 5, 10, 0.85)'}} />

      <TopBadge text={cena.rotulo} />

      <div style={{
        position: 'absolute',
        top: '22%',
        left: '50%',
        transform: `translateX(-50%) rotateY(${rotateY}deg)`,
        width: 920,
        height: 1100,
        background: '#0B141A',
        borderRadius: 40,
        border: '4px solid rgba(255,255,255,0.15)',
        boxShadow: '0 30px 80px rgba(0,0,0,0.9), 0 0 40px rgba(225,29,72,0.3)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        opacity,
      }}>
        {/* Topo do WhatsApp Mockup */}
        <div style={{background: '#202C33', padding: '24px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
            <div style={{width: 64, height: 64, borderRadius: '50%', background: '#E11D48', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: 32, fontWeight: 900, color: '#FFF'}}>
              PI
            </div>
            <div>
              <div style={{fontFamily, color: '#FFFFFF', fontSize: 28, fontWeight: 700}}>Pizzaria do Chef</div>
              <div style={{fontFamily, color: '#22c55e', fontSize: 20, fontWeight: 600}}>online • IA ativada</div>
            </div>
          </div>
          <div style={{background: 'rgba(225,29,72,0.3)', border: '1px solid #E11D48', padding: '6px 16px', borderRadius: 12}}>
            <span style={{fontFamily, color: '#FACC15', fontSize: 18, fontWeight: 700}}>Simulação</span>
          </div>
        </div>

        {/* Mensagens do chat */}
        <div style={{flex: 1, padding: 40, display: 'flex', flexDirection: 'column', gap: 32, overflowY: 'hidden', justifyContent: 'center'}}>
          {cena.conversa.map((msg: any, idx: number) => {
            // Atraso escalonado para cada mensagem aparecer conforme o tempo da fala
            const delayFrames = idx === 0 ? 15 : idx === 1 ? 75 : 140;
            const msgProgress = spring({frame: localFrame - delayFrames, fps, config: {damping: 14}});
            const msgOpacity = interpolate(msgProgress, [0, 1], [0, 1]);
            const msgScale = interpolate(msgProgress, [0, 1], [0.8, 1]);

            const isCliente = msg.de === 'cliente';

            if (localFrame < delayFrames) return null;

            return (
              <div key={idx} style={{
                alignSelf: isCliente ? 'flex-start' : 'flex-end',
                maxWidth: '80%',
                background: isCliente ? '#202C33' : '#005C4B',
                color: '#FFFFFF',
                padding: '24px 32px',
                borderRadius: 24,
                borderBottomLeftRadius: isCliente ? 4 : 24,
                borderBottomRightRadius: isCliente ? 24 : 4,
                boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                opacity: msgOpacity,
                transform: `scale(${msgScale})`,
                border: isCliente ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(34,197,94,0.3)',
              }}>
                <div style={{fontFamily, fontSize: 28, lineHeight: 1.4, fontWeight: 500}}>
                  {msg.texto}
                </div>
                <div style={{display: 'flex', justifyContent: 'flex-end', marginTop: 8, gap: 6}}>
                  <span style={{fontFamily, fontSize: 16, color: 'rgba(255,255,255,0.6)'}}>
                    {idx === 0 ? '12:23' : idx === 1 ? '12:23' : '12:24'}
                  </span>
                  {!isCliente && <span style={{color: '#53bdeb', fontSize: 18, fontWeight: 900}}>✓✓</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 4: Cartão Final
const CenaCartao: React.FC<{cena: any}> = ({cena}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const localFrame = frame - cena.ini * fps;

  const pulse = Math.sin(localFrame * 0.15) * 0.05 + 1;
  const progress = spring({frame: localFrame, fps, config: {damping: 12}});
  const scale = interpolate(progress, [0, 1], [0.85, 1]);
  const opacity = interpolate(progress, [0, 1], [0, 1]);

  return (
    <AbsoluteFill style={{background: '#31060F', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0}}>
        <img src={staticFile(cena.foto)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(12px)', opacity: 0.3}} />
      </div>
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at center, rgba(49,6,15,0.8) 0%, rgba(15,2,5,0.95) 100%)'}} />

      <div style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 80,
        textAlign: 'center',
        opacity,
        transform: `scale(${scale})`,
        zIndex: 90,
      }}>
        <div style={{width: 140, height: 140, borderRadius: '50%', background: '#E11D48', display: 'flex', justifyContent: 'center', alignItems: 'center', boxShadow: '0 0 50px rgba(225,29,72,0.8)', border: '4px solid #FACC15', marginBottom: 40}}>
          <span style={{fontFamily, fontSize: 64, fontWeight: 900, color: '#FFF'}}>CD</span>
        </div>

        <h1 style={{fontFamily, color: '#FFFFFF', fontSize: 68, fontWeight: 900, margin: '0 0 20px 0', textShadow: '0 4px 20px rgba(0,0,0,0.9)'}}>
          {briefing.marca}
        </h1>

        <p style={{fontFamily, color: '#FACC15', fontSize: 36, fontWeight: 700, maxWidth: 850, lineHeight: 1.3, margin: '0 0 60px 0', textShadow: '0 2px 10px rgba(0,0,0,0.8)'}}>
          {briefing.fatos[0]}
        </p>

        {/* Botão Pulsando */}
        <div style={{
          background: '#E11D48',
          border: '3px solid #FACC15',
          padding: '24px 60px',
          borderRadius: 40,
          boxShadow: '0 15px 40px rgba(225,29,72,0.6)',
          transform: `scale(${pulse})`,
          marginBottom: 40,
        }}>
          <span style={{fontFamily, color: '#FFFFFF', fontSize: 38, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 2}}>
            {briefing.convite}
          </span>
        </div>

        <div style={{background: 'rgba(0,0,0,0.6)', padding: '12px 30px', borderRadius: 25, border: '1px solid rgba(255,255,255,0.2)'}}>
          <span style={{fontFamily, color: '#FACC15', fontSize: 30, fontWeight: 700}}>
            {briefing.arroba}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{background: '#0B0D13', fontFamily}}>
      {/* Trilha Sonora (volume baixo) */}
      <Audio src={staticFile('trilha.mp3')} volume={0.15} />

      {/* Narração Completa (toda a voz montada) */}
      <Audio src={staticFile('narracao.mp3')} volume={1.0} />

      {/* Barra de Progresso no Topo */}
      <TopProgressBar duracao_s={briefing.duracao_s} />

      {/* Cenas baseadas exatamente no briefing */}
      {briefing.cenas.map((cena, i) => {
        const durationInFrames = Math.ceil((cena.fim - cena.ini) * 30);
        const fromFrame = Math.floor(cena.ini * 30);

        return (
          <Sequence key={i} from={fromFrame} durationInFrames={durationInFrames}>
            {cena.tipo === 'pergunta' && <CenaPergunta cena={cena} />}
            {(cena.tipo === 'dono' || cena.tipo === 'real') && <CenaDono cena={cena} />}
            {cena.tipo === 'conversa' && <CenaConversa cena={cena} />}
            {cena.tipo === 'cartao' && <CenaCartao cena={cena} />}
          </Sequence>
        );
      })}

      {/* Legenda Karaokê Pronta (exceto no cartão final) */}
      <Karaoke
        palavras={briefing.palavras}
        fontFamily={fontFamily}
        destaque={briefing.cores.marca}
        textoDestaque="#FFFFFF"
        tamanho={48}
        base={260}
      />
    </AbsoluteFill>
  );
};

export const Raiz: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={MainVideo}
      durationInFrames={Math.ceil(briefing.duracao_s * 30)}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
