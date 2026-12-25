import React from 'react';
import {
  Composition,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
  OffthreadVideo,
  Img,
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
  "convite": "Chame no direct",
  "convite_voz": "Chame a gente no direct.",
  "titulo": "Como gerenciar reagendamentos no WhatsApp com inteligência artificial",
  "gancho_tela": "Mudança de horário",
  "duracao_s": 30.62,
  "cenas": [
    {"n": 0, "ini": 0.0, "fim": 4.76, "tipo": "pergunta", "fala": "Como é feito o reagendamento quando o cliente quer mudar?", "rotulo": null, "conversa": null, "foto": "img_0.jpg"},
    {"n": 1, "ini": 4.41, "fim": 12.51, "tipo": "dono", "fala": "Quando o cliente pede para mudar o horário, gerenciar os pedidos manualmente gera confusão e perda de tempo.", "rotulo": "O problema", "conversa": null, "video": "dono_1.mp4"},
    {"n": 2, "ini": 12.16, "fim": 19.56, "tipo": "veo", "fala": "A inteligência artificial gerencia o pedido de alteração e reagenda sozinha direto no WhatsApp.", "rotulo": "Como funciona", "conversa": null, "video": "video_2.mp4"},
    {"n": 3, "ini": 19.21, "fim": 26.97, "tipo": "dono", "fala": "Tudo acontece sem conflito e sem duplo agendamento para manter minha agenda organizada com economia.", "rotulo": "O resultado", "conversa": null, "video": "dono_3.mp4"},
    {"n": 4, "ini": 26.62, "fim": 30.62, "tipo": "cartao", "fala": "Chame a gente no direct.", "rotulo": null, "conversa": null, "foto": "img_4.jpg"}
  ],
  "palavras": [
    {"p": "Como", "ini": 0.319, "fim": 0.54, "cena": 0}, {"p": "é", "ini": 0.552, "fim": 0.589, "cena": 0}, {"p": "feito", "ini": 0.601, "fim": 0.981, "cena": 0}, {"p": "o", "ini": 0.993, "fim": 1.018, "cena": 0}, {"p": "reagendamento", "ini": 1.03, "fim": 1.863, "cena": 0}, {"p": "quando", "ini": 1.875, "fim": 2.12, "cena": 0}, {"p": "o", "ini": 2.133, "fim": 2.157, "cena": 0}, {"p": "cliente", "ini": 2.17, "fim": 2.611, "cena": 0}, {"p": "quer", "ini": 2.623, "fim": 2.831, "cena": 0}, {"p": "mudar", "ini": 2.844, "fim": 3.272, "cena": 0},
    {"p": "Quando", "ini": 4.412, "fim": 4.692, "cena": 1}, {"p": "o", "ini": 4.692, "fim": 4.872, "cena": 1}, {"p": "cliente", "ini": 4.872, "fim": 5.292, "cena": 1}, {"p": "pede", "ini": 5.292, "fim": 5.552, "cena": 1}, {"p": "para", "ini": 5.552, "fim": 5.772, "cena": 1}, {"p": "mudar", "ini": 5.772, "fim": 6.112, "cena": 1}, {"p": "o", "ini": 6.112, "fim": 6.372, "cena": 1}, {"p": "horário,", "ini": 6.372, "fim": 6.832, "cena": 1}, {"p": "gerenciar", "ini": 7.132, "fim": 7.572, "cena": 1}, {"p": "os", "ini": 7.572, "fim": 7.772, "cena": 1}, {"p": "pedidos", "ini": 7.772, "fim": 8.252, "cena": 1}, {"p": "manualmente", "ini": 8.252, "fim": 9.192, "cena": 1}, {"p": "gera", "ini": 9.192, "fim": 9.532, "cena": 1}, {"p": "confusão", "ini": 9.532, "fim": 10.452, "cena": 1}, {"p": "e", "ini": 10.452, "fim": 10.732, "cena": 1}, {"p": "perda", "ini": 10.732, "fim": 11.092, "cena": 1}, {"p": "de", "ini": 11.092, "fim": 11.332, "cena": 1}, {"p": "tempo.", "ini": 11.332, "fim": 11.552, "cena": 1},
    {"p": "A", "ini": 12.656, "fim": 12.742, "cena": 2}, {"p": "inteligência", "ini": 12.754, "fim": 13.404, "cena": 2}, {"p": "artificial", "ini": 13.416, "fim": 14.029, "cena": 2}, {"p": "gerencia", "ini": 14.041, "fim": 14.654, "cena": 2}, {"p": "o", "ini": 14.666, "fim": 14.727, "cena": 2}, {"p": "pedido", "ini": 14.739, "fim": 15.168, "cena": 2}, {"p": "de", "ini": 15.181, "fim": 15.254, "cena": 2}, {"p": "alteração", "ini": 15.266, "fim": 15.916, "cena": 2}, {"p": "e", "ini": 15.989, "fim": 16.038, "cena": 2}, {"p": "reagenda", "ini": 16.051, "fim": 16.565, "cena": 2}, {"p": "sozinha", "ini": 16.578, "fim": 17.068, "cena": 2}, {"p": "direto", "ini": 17.08, "fim": 17.509, "cena": 2}, {"p": "no", "ini": 17.521, "fim": 17.595, "cena": 2}, {"p": "WhatsApp", "ini": 17.607, "fim": 18.256, "cena": 2},
    {"p": "Tudo", "ini": 19.214, "fim": 19.874, "cena": 3}, {"p": "acontece", "ini": 19.874, "fim": 20.474, "cena": 3}, {"p": "sem", "ini": 20.474, "fim": 20.794, "cena": 3}, {"p": "conflito", "ini": 20.794, "fim": 21.414, "cena": 3}, {"p": "e", "ini": 21.414, "fim": 21.654, "cena": 3}, {"p": "sem", "ini": 21.654, "fim": 21.854, "cena": 3}, {"p": "duplo", "ini": 21.854, "fim": 22.174, "cena": 3}, {"p": "agendamento", "ini": 22.174, "fim": 22.834, "cena": 3}, {"p": "para", "ini": 22.834, "fim": 23.174, "cena": 3}, {"p": "manter", "ini": 23.174, "fim": 23.534, "cena": 3}, {"p": "minha", "ini": 23.534, "fim": 23.774, "cena": 3}, {"p": "agenda", "ini": 23.774, "fim": 24.134, "cena": 3}, {"p": "organizada", "ini": 24.134, "fim": 25.174, "cena": 3}, {"p": "com", "ini": 25.174, "fim": 25.534, "cena": 3}, {"p": "economia.", "ini": 25.534, "fim": 26.174, "cena": 3},
    {"p": "Chame", "ini": 27.118, "fim": 27.473, "cena": 4}, {"p": "a", "ini": 27.486, "fim": 27.547, "cena": 4}, {"p": "gente", "ini": 27.559, "fim": 27.89, "cena": 4}, {"p": "no", "ini": 27.902, "fim": 28.0, "cena": 4}, {"p": "direct", "ini": 28.013, "fim": 28.638, "cena": 4}
  ]
};

const {fontFamily} = loadFont();

const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  return (
    <div style={{flex: 1, backgroundColor: '#1F2937', position: 'relative', overflow: 'hidden', fontFamily}}>
      {/* Áudio Narracao e Trilha */}
      <audio src={staticFile('narracao.mp3')} />
      <audio src={staticFile('trilha.mp3')} volume={0.12} />

      {/* Barra de Progresso Fina no Topo */}
      <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 6, backgroundColor: 'rgba(255,255,255,0.15)', zIndex: 100}}>
        <div style={{width: `${(frame / (briefing.duracao_s * fps)) * 100}%`, height: '100%', backgroundColor: briefing.cores.marca}} />
      </div>

      {/* ==================== CENA 0: PERGUNTA (0.00 - 4.76) ==================== */}
      <Sequence from={Math.round(briefing.cenas[0].ini * fps)} durationInFrames={Math.round((briefing.cenas[0].fim - briefing.cenas[0].ini) * fps)}>
        {(() => {
          const localFrame = frame - Math.round(briefing.cenas[0].ini * fps);
          const zoom = interpolate(localFrame, [0, 143], [1.0, 1.08], {extrapolateRight: 'clamp'});
          const pop = spring({frame: localFrame, fps, config: {damping: 12}});

          return (
            <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
              <Img src={staticFile(briefing.cenas[0].foto!)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`}} />
              <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(31,41,55,0.7) 0%, rgba(31,41,55,0.92) 100%)'}} />

              {/* Selo Gancho Tela */}
              <div style={{position: 'absolute', top: 80, left: 60, backgroundColor: briefing.cores.marca, color: briefing.cores.texto_sobre_marca, padding: '10px 24px', borderRadius: 30, fontSize: 32, fontWeight: 900, transform: `scale(${pop})`, boxShadow: '0 8px 25px rgba(255,169,77,0.4)'}}>
                🎯 {briefing.gancho_tela}
              </div>

              {/* Texto Grande da Pergunta */}
              <div style={{position: 'absolute', top: 400, left: 60, right: 60, display: 'flex', flexDirection: 'column', gap: 20}}>
                <div style={{fontSize: 64, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.15, textTransform: 'uppercase', textShadow: '0 4px 20px rgba(0,0,0,0.8)'}}>
                  Como é feito o <span style={{color: briefing.cores.marca, backgroundColor: 'rgba(255,169,77,0.15)', padding: '0 10px', borderRadius: 8}}>reagendamento</span> quando o cliente quer mudar?
                </div>
              </div>
            </div>
          );
        })()}
      </Sequence>

      {/* ==================== CENA 1: DONO / PROBLEMA (4.41 - 12.51) ==================== */}
      <Sequence from={Math.round(briefing.cenas[1].ini * fps)} durationInFrames={Math.round((briefing.cenas[1].fim - briefing.cenas[1].ini) * fps)}>
        {(() => {
          const localFrame = frame - Math.round(briefing.cenas[1].ini * fps);
          const zoom = interpolate(localFrame, [0, 243], [1.0, 1.05], {extrapolateRight: 'clamp'});

          return (
            <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#0B0D13'}}>
              <OffthreadVideo src={staticFile(briefing.cenas[1].video!)} muted style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`}} />
              <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(11,13,19,0.85) 0%, transparent 40%, transparent 60%, rgba(11,13,19,0.9) 100%)'}} />

              {/* Rótulo Superior */}
              <div style={{position: 'absolute', top: 80, left: 60, display: 'flex', alignItems: 'center', gap: 12, backgroundColor: 'rgba(239,68,68,0.2)', border: '1.5px solid #EF4444', padding: '10px 22px', borderRadius: 25}}>
                <span style={{fontSize: 28}}>⚠️</span>
                <span style={{color: '#FCA5A5', fontSize: 30, fontWeight: 900, textTransform: 'uppercase'}}>O Problema</span>
              </div>

              {/* Título Forte no Alto */}
              <div style={{position: 'absolute', top: 220, left: 60, right: 60}}>
                <div style={{fontSize: 52, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.2, textShadow: '0 4px 15px rgba(0,0,0,0.9)'}}>
                  Gerenciar <span style={{color: '#EF4444'}}>manualmente</span> gera confusão e perda de tempo.
                </div>
              </div>
            </div>
          );
        })()}
      </Sequence>

      {/* ==================== CENA 2: VEO / WHATSAPP (12.16 - 19.56) ==================== */}
      <Sequence from={Math.round(briefing.cenas[2].ini * fps)} durationInFrames={Math.round((briefing.cenas[2].fim - briefing.cenas[2].ini) * fps)}>
        {(() => {
          const localFrame = frame - Math.round(briefing.cenas[2].ini * fps);
          const zoom = interpolate(localFrame, [0, 222], [1.0, 1.06], {extrapolateRight: 'clamp'});
          const chatAnim = spring({frame: localFrame, fps, config: {damping: 14}});

          return (
            <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
              <OffthreadVideo src={staticFile(briefing.cenas[2].video!)} muted style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`}} />
              <div style={{position: 'absolute', inset: 0, background: 'rgba(15,23,42,0.82)'}} />

              {/* Rótulo Superior */}
              <div style={{position: 'absolute', top: 80, left: 60, display: 'flex', alignItems: 'center', gap: 12, backgroundColor: 'rgba(255,169,77,0.2)', border: `1.5px solid ${briefing.cores.marca}`, padding: '10px 22px', borderRadius: 25}}>
                <span style={{fontSize: 28}}>⚙️</span>
                <span style={{color: briefing.cores.marca, fontSize: 30, fontWeight: 900, textTransform: 'uppercase'}}>Como Funciona</span>
              </div>

              {/* Mockup WhatsApp Interativo 3D */}
              <div style={{position: 'absolute', top: 240, left: 60, right: 60, bottom: 420, display: 'flex', justifyContent: 'center', alignItems: 'center', transform: `perspective(1000px) rotateY(10deg) scale(${chatAnim})`}}>
                <div style={{width: 720, backgroundColor: '#0B141A', borderRadius: 32, border: '3px solid rgba(255,255,255,0.15)', overflow: 'hidden', boxShadow: '0 25px 50px rgba(0,0,0,0.9)', display: 'flex', flexDirection: 'column'}}>
                  {/* WhatsApp Header */}
                  <div style={{backgroundColor: '#202C33', padding: '24px 30px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)'}}>
                    <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                      <div style={{width: 56, height: 56, borderRadius: 28, backgroundColor: briefing.cores.marca, display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: 30, fontWeight: 900, color: '#1F2937'}}>AI</div>
                      <div>
                        <div style={{color: '#FFF', fontSize: 28, fontWeight: 700}}>Agenda IA (Oficial)</div>
                        <div style={{color: '#22C55E', fontSize: 20}}>Online 24h • Reagendamento Automático</div>
                      </div>
                    </div>
                    <div style={{backgroundColor: 'rgba(239,68,68,0.2)', color: '#FCA5A5', padding: '6px 14px', borderRadius: 12, fontSize: 16, fontWeight: 700}}>Simulação</div>
                  </div>

                  {/* WhatsApp Messages */}
                  <div style={{padding: 35, display: 'flex', flexDirection: 'column', gap: 24, flex: 1, backgroundColor: '#0b141a'}}>
                    <div style={{alignSelf: 'flex-end', backgroundColor: '#005C4B', color: '#FFF', padding: '18px 24px', borderRadius: '20px 20px 4px 20px', maxWidth: '80%', fontSize: 24, boxShadow: '0 4px 10px rgba(0,0,0,0.3)'}}>
                      Oi! Preciso mudar meu horário de amanhã para quinta às 15h.
                    </div>
                    {localFrame > 45 && (
                      <div style={{alignSelf: 'flex-start', backgroundColor: '#202C33', color: '#FFF', padding: '18px 24px', borderRadius: '20px 20px 20px 4px', maxWidth: '85%', fontSize: 24, boxShadow: '0 4px 10px rgba(0,0,0,0.3)', borderLeft: `5px solid ${briefing.cores.marca}`}}>
                        🤖 Horário verificado! Reagendado com sucesso para quinta-feira às 15h. Sem conflitos! ✅
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })()}
      </Sequence>

      {/* ==================== CENA 3: DONO / RESULTADO (19.21 - 26.97) ==================== */}
      <Sequence from={Math.round(briefing.cenas[3].ini * fps)} durationInFrames={Math.round((briefing.cenas[3].fim - briefing.cenas[3].ini) * fps)}>
        {(() => {
          const localFrame = frame - Math.round(briefing.cenas[3].ini * fps);
          const zoom = interpolate(localFrame, [0, 233], [1.0, 1.06], {extrapolateRight: 'clamp'});

          return (
            <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#0B0D13'}}>
              <OffthreadVideo src={staticFile(briefing.cenas[3].video!)} muted style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`}} />
              <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(11,13,19,0.85) 0%, transparent 40%, transparent 60%, rgba(11,13,19,0.9) 100%)'}} />

              {/* Rótulo Superior */}
              <div style={{position: 'absolute', top: 80, left: 60, display: 'flex', alignItems: 'center', gap: 12, backgroundColor: 'rgba(34,197,94,0.2)', border: '1.5px solid #22C55E', padding: '10px 22px', borderRadius: 25}}>
                <span style={{fontSize: 28}}>✨</span>
                <span style={{color: '#86EFAC', fontSize: 30, fontWeight: 900, textTransform: 'uppercase'}}>O Resultado</span>
              </div>

              {/* Título no Alto */}
              <div style={{position: 'absolute', top: 220, left: 60, right: 60}}>
                <div style={{fontSize: 50, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.2, textShadow: '0 4px 15px rgba(0,0,0,0.9)'}}>
                  Tudo acontece <span style={{color: '#22C55E'}}>sem conflito</span> e com total economia para sua agenda.
                </div>
              </div>
            </div>
          );
        })()}
      </Sequence>

      {/* ==================== CENA 4: CARTÃO FINAL (26.62 - 30.62) ==================== */}
      <Sequence from={Math.round(briefing.cenas[4].ini * fps)} durationInFrames={Math.round((briefing.cenas[4].fim - briefing.cenas[4].ini) * fps)}>
        {(() => {
          const localFrame = frame - Math.round(briefing.cenas[4].ini * fps);
          const zoom = interpolate(localFrame, [0, 120], [1.0, 1.05], {extrapolateRight: 'clamp'});
          const pulse = 1 + 0.05 * Math.sin(localFrame * 0.2);

          return (
            <div style={{position: 'absolute', inset: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
              <Img src={staticFile(briefing.cenas[4].foto!)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`, filter: 'blur(8px)'}} />
              <div style={{position: 'absolute', inset: 0, backgroundColor: 'rgba(31,41,55,0.9)'}} />

              {/* Conteúdo Central do Cartão Final */}
              <div style={{position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '0 60px', gap: 35}}>
                <div style={{fontSize: 36, fontWeight: 900, color: briefing.cores.marca, textTransform: 'uppercase', letterSpacing: 4}}>
                  {briefing.marca}
                </div>

                <div style={{fontSize: 68, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.15, textShadow: '0 6px 25px rgba(0,0,0,0.8)'}}>
                  Agendamentos automáticos e inteligentes 24h por dia.
                </div>

                <div style={{fontSize: 30, color: '#CBD5E1', maxWidth: 800, lineHeight: 1.4}}>
                  IA agenda, confirma e reagenda sozinha direto no WhatsApp, sem duplo agendamento.
                </div>

                {/* Botão Pulsando */}
                <div style={{marginTop: 20, backgroundColor: briefing.cores.marca, color: briefing.cores.texto_sobre_marca, padding: '24px 60px', borderRadius: 40, fontSize: 40, fontWeight: 900, transform: `scale(${pulse})`, boxShadow: '0 15px 40px rgba(255,169,77,0.5)', textTransform: 'uppercase'}}>
                  CHAME NO DIRECT
                </div>

                <div style={{marginTop: 15, fontSize: 28, fontWeight: 700, color: '#94A3B8'}}>
                  {briefing.arroba}
                </div>
              </div>
            </div>
          );
        })()}
      </Sequence>

      {/* Karaoke Global (Omitido apenas no Cartão Final) */}
      {t < briefing.cenas[4].ini ? (
        <Karaoke palavras={briefing.palavras} fontFamily={fontFamily} destaque={briefing.cores.destaque} tamanho={46} base={320} />
      ) : null}
    </div>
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
