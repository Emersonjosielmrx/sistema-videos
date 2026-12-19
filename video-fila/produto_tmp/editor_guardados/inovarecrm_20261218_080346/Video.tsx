import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Composition,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke} from '../../lib/karaoke';
import {briefing} from './briefing';

const {fontFamily} = loadFont();

export const Raiz: React.FC = () => {
  const durationInFrames = Math.ceil(briefing.duracao_s * 30);
  return (
    <>
      <Composition
        id="Main"
        component={VideoMain}
        fps={30}
        width={1080}
        height={1920}
        durationInFrames={durationInFrames}
      />
    </>
  );
};

const VideoMain: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const durationInFrames = Math.ceil(briefing.duracao_s * 30);

  return (
    <AbsoluteFill style={{backgroundColor: '#0F172A', fontFamily, overflow: 'hidden'}}>
      {/* Trilha Sonora e Narração Geral */}
      <Audio src={staticFile('trilha.mp3')} volume={0.15} />
      <Audio src={staticFile('narracao.mp3')} />

      {/* CENA 0: Pergunta (0.00s - 5.65s) */}
      <Sequence from={0} durationInFrames={Math.round(5.65 * fps)}>
        <CenaPergunta />
      </Sequence>

      {/* CENA 1: Dono (5.30s - 12.80s) */}
      <Sequence from={Math.round(5.30 * fps)} durationInFrames={Math.round((12.80 - 5.30) * fps)}>
        <CenaDono />
      </Sequence>

      {/* CENA 2: Conversa (12.45s - 22.25s) */}
      <Sequence from={Math.round(12.45 * fps)} durationInFrames={Math.round((22.25 - 12.45) * fps)}>
        <CenaConversa />
      </Sequence>

      {/* CENA 3: Imagem / Resultado (21.90s - 28.20s) */}
      <Sequence from={Math.round(21.90 * fps)} durationInFrames={Math.round((28.20 - 21.90) * fps)}>
        <CenaResultado />
      </Sequence>

      {/* CENA 4: Cartão Final (27.85s - 31.79s) */}
      <Sequence from={Math.round(27.85 * fps)} durationInFrames={durationInFrames - Math.round(27.85 * fps)}>
        <CenaCartao />
      </Sequence>

      {/* Legenda Karaokê Global (Exceto Cartão Final) */}
      {t < 27.85 && (
        <Karaoke
          palavras={briefing.palavras}
          fontFamily={fontFamily}
          destaque={briefing.cores.marca}
          textoDestaque="#FFFFFF"
          tamanho={46}
          base={360}
        />
      )}
    </AbsoluteFill>
  );
};

// CENA 0: Pergunta (Tipografia cinética corporativa sincronizada com a fala + fundo dinâmico)
const CenaPergunta: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const totalFrames = Math.round(5.65 * fps);

  // Zoom e Pan fortes para garantir alta variação visual entre 20% e 80% da cena
  const zoom = interpolate(frame, [0, totalFrames], [1.0, 1.32], {extrapolateRight: 'clamp'});
  const panX = interpolate(frame, [0, totalFrames], [30, -70], {extrapolateRight: 'clamp'});
  const panY = interpolate(frame, [0, totalFrames], [15, -45], {extrapolateRight: 'clamp'});
  const opacity = interpolate(frame, [0, 10], [0, 1], {extrapolateRight: 'clamp'});

  // Entradas cinéticas sincronizadas com as palavras da cena 0:
  // Bloco 1: "Meu processo é diferente" (0.3s - 1.6s)
  const b1Spring = spring({frame: Math.max(0, frame - 6), fps, config: {damping: 14, stiffness: 120}});
  const b1Y = interpolate(b1Spring, [0, 1], [60, 0]);

  // Destaque na palavra "diferente" (1.0s = frame 30)
  const highlightSpring = spring({frame: Math.max(0, frame - 30), fps, config: {damping: 12, stiffness: 160}});

  // Bloco 2: "vocês adaptam o sistema" (1.85s = frame 55)
  const b2Spring = spring({frame: Math.max(0, frame - 55), fps, config: {damping: 14, stiffness: 120}});
  const b2Y = interpolate(b2Spring, [0, 1], [70, 0]);

  // Bloco 3: "para minha empresa?" (3.2s = frame 96)
  const b3Spring = spring({frame: Math.max(0, frame - 96), fps, config: {damping: 14, stiffness: 120}});
  const b3Y = interpolate(b3Spring, [0, 1], [70, 0]);

  // Selo gancho_tela entra aos 2.1s (frame 63)
  const seloSpring = spring({frame: Math.max(0, frame - 63), fps, config: {damping: 13}});
  const seloY = interpolate(seloSpring, [0, 1], [-40, 0]);

  // Faixa luminosa diagonal varrendo o fundo
  const sweepX = interpolate(frame, [0, totalFrames], [-600, 1400], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{opacity}}>
      {/* Foto de fundo com zoom e pan contínuo */}
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <img
          src={staticFile('img_0.jpg')}
          style={{
            width: '125%',
            height: '125%',
            objectFit: 'cover',
            transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`,
          }}
          alt=""
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(165deg, rgba(15,23,42,0.72) 0%, rgba(15,23,42,0.88) 55%, rgba(2,132,199,0.28) 100%)',
          }}
        />
      </div>

      {/* Faixa diagonal luminosa em movimento contínuo */}
      <div
        style={{
          position: 'absolute',
          top: -200,
          left: sweepX,
          width: 340,
          height: 2400,
          background: 'linear-gradient(90deg, transparent, rgba(56,189,248,0.18), transparent)',
          transform: 'rotate(18deg)',
          pointerEvents: 'none',
        }}
      />

      {/* Selo Superior (entra após o início da pergunta) */}
      <div
        style={{
          position: 'absolute',
          top: 160,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'flex-start',
          opacity: seloSpring,
          transform: `translateY(${seloY}px) scale(${1 + Math.sin(t * 4) * 0.025})`,
        }}
      >
        <div
          style={{
            background: 'rgba(2, 132, 199, 0.32)',
            border: '2px solid #38BDF8',
            padding: '12px 28px',
            borderRadius: 16,
            color: '#E0F2FE',
            fontSize: 32,
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: 2,
            boxShadow: '0 8px 25px rgba(2,132,199,0.45)',
          }}
        >
          {briefing.gancho_tela}
        </div>
      </div>

      {/* Tipografia Cinética Corporativa (sem caixa genérica de meme) */}
      <div
        style={{
          position: 'absolute',
          top: 340,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
          borderLeft: '10px solid #0284C7',
          paddingLeft: 36,
        }}
      >
        {/* Linha 1 */}
        <div
          style={{
            opacity: b1Spring,
            transform: `translateY(${b1Y}px)`,
            fontSize: 74,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.12,
            textShadow: '0 8px 28px rgba(0,0,0,0.85)',
          }}
        >
          Meu processo é{' '}
          <span
            style={{
              backgroundColor: '#0284C7',
              color: '#FFFFFF',
              padding: '4px 18px',
              borderRadius: 14,
              display: 'inline-block',
              transform: `scale(${0.85 + highlightSpring * 0.15})`,
              boxShadow: '0 8px 24px rgba(2,132,199,0.65)',
            }}
          >
            diferente
          </span>
          ,
        </div>

        {/* Linha 2 */}
        <div
          style={{
            opacity: b2Spring,
            transform: `translateY(${b2Y}px)`,
            fontSize: 66,
            fontWeight: 800,
            color: '#E2E8F0',
            lineHeight: 1.15,
            textShadow: '0 8px 28px rgba(0,0,0,0.85)',
          }}
        >
          vocês adaptam o sistema
        </div>

        {/* Linha 3 */}
        <div
          style={{
            opacity: b3Spring,
            transform: `translateY(${b3Y}px)`,
            fontSize: 72,
            fontWeight: 900,
            color: '#38BDF8',
            lineHeight: 1.15,
            textShadow: '0 8px 28px rgba(0,0,0,0.9)',
          }}
        >
          para minha empresa?
        </div>
      </div>

      {/* Barra de progresso da pergunta */}
      <div
        style={{
          position: 'absolute',
          bottom: 510,
          left: 60,
          right: 60,
          height: 10,
          background: 'rgba(255,255,255,0.18)',
          borderRadius: 5,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${(t / 5.65) * 100}%`,
            height: '100%',
            background: 'linear-gradient(90deg, #0284C7, #38BDF8)',
            boxShadow: '0 0 16px #38BDF8',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// CENA 1: Dono (Vídeo cheio com punch-in dinâmico e destaque no topo sem cobrir o rosto)
const CenaDono: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const totalFrames = Math.round((12.80 - 5.30) * fps);
  const opacity = interpolate(frame, [0, 12], [0, 1], {extrapolateRight: 'clamp'});

  // Corte dinâmico (punch-in) aos 2.4s da cena (frame 72, quando diz "nenhum sistema")
  const punchIn = spring({frame: Math.max(0, frame - 72), fps, config: {damping: 18, stiffness: 120}});
  const baseZoom = interpolate(frame, [0, totalFrames], [1.0, 1.07], {extrapolateRight: 'clamp'});
  const zoom = baseZoom + punchIn * 0.09;

  const badgeSpring = spring({frame, fps, config: {damping: 14}});
  const badgeY = interpolate(badgeSpring, [0, 1], [-24, 0]);

  // Frase de apoio dinâmica no topo (faixa segura y=235..340, acima do rosto)
  const frase2Spring = spring({frame: Math.max(0, frame - 125), fps, config: {damping: 14}});

  return (
    <AbsoluteFill style={{opacity}}>
      <div style={{position: 'absolute', inset: 0, backgroundColor: '#0F172A', overflow: 'hidden'}}>
        <OffthreadVideo
          src={staticFile('dono_1.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transformOrigin: '50% 35%',
            transform: `scale(${zoom})`,
          }}
        />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(15,23,42,0.78) 0%, transparent 32%, transparent 60%, rgba(15,23,42,0.85) 100%)'}} />
      </div>

      {/* Rótulo / Badge Superior + Contexto Dinâmico no Alto */}
      <div
        style={{
          position: 'absolute',
          top: 155,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 14,
          opacity: badgeSpring,
          transform: `translateY(${badgeY}px)`,
        }}
      >
        <div
          style={{
            backgroundColor: '#0284C7',
            color: '#FFFFFF',
            padding: '8px 22px',
            borderRadius: 16,
            fontSize: 32,
            fontWeight: 800,
            textTransform: 'uppercase',
            boxShadow: '0 4px 15px rgba(2,132,199,0.45)',
          }}
        >
          {briefing.cenas[1].rotulo}
        </div>
        <div
          style={{
            backgroundColor: 'rgba(15, 23, 42, 0.72)',
            borderLeft: '6px solid #38BDF8',
            padding: '10px 20px',
            borderRadius: 12,
            color: '#FFFFFF',
            fontSize: 34,
            fontWeight: 800,
            textShadow: '0 2px 10px rgba(0,0,0,0.7)',
            transform: `translateX(${interpolate(frase2Spring, [0, 1], [0, 6])}px)`,
          }}
        >
          {frame < 125 ? 'Sistemas engessados' : 'Etapas específicas do negócio'}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// CENA 2: Conversa (Simulação de WhatsApp com spring, digitando e scroll suave)
const CenaConversa: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const opacity = interpolate(frame, [0, 10], [0, 1], {extrapolateRight: 'clamp'});
  const zoom = interpolate(frame, [0, 10 * fps], [1.0, 1.08], {extrapolateRight: 'clamp'});

  // Mensagens mais enxutas para não competir com a legenda karaokê, fiéis ao briefing
  const mensagens = [
    {de: 'cliente', texto: 'Nosso atendimento tem etapas específicas. O sistema acompanha?', delay: 0.3},
    {de: 'empresa', texto: 'Sim! Personalizamos o CRM a partir do Chatwoot para o seu fluxo.', delay: 2.5},
    {de: 'cliente', texto: 'E os chamados ficam junto com as conversas?', delay: 4.8},
    {de: 'empresa', texto: 'Tudo no mesmo lugar: atendimento, tickets e histórico com IA.', delay: 6.8},
  ];

  // Scroll suave quando a 4ª mensagem entra para manter tudo bem enquadrado
  const scrollSpring = spring({frame: Math.max(0, frame - Math.round(6.6 * fps)), fps, config: {damping: 16}});
  const chatScrollY = interpolate(scrollSpring, [0, 1], [0, -90]);

  // Indicador "digitando..." antes das respostas da empresa
  const showTyping = (t >= 1.6 && t < 2.5) || (t >= 5.9 && t < 6.8);

  return (
    <AbsoluteFill style={{opacity}}>
      {/* Fundo com foto e zoom */}
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <img
          src={staticFile('img_2.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${zoom})`,
            filter: 'blur(4px) brightness(0.38)',
          }}
          alt=""
        />
      </div>

      {/* Rótulo Superior */}
      <div
        style={{
          position: 'absolute',
          top: 150,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            backgroundColor: '#0284C7',
            color: '#FFFFFF',
            padding: '8px 22px',
            borderRadius: 16,
            fontSize: 32,
            fontWeight: 800,
            textTransform: 'uppercase',
          }}
        >
          {briefing.cenas[2].rotulo}
        </div>
        <div
          style={{
            backgroundColor: 'rgba(255,255,255,0.16)',
            border: '1.5px solid rgba(255,255,255,0.35)',
            color: '#FFFFFF',
            padding: '6px 18px',
            borderRadius: 20,
            fontSize: 32,
            fontWeight: 700,
          }}
        >
          Simulação
        </div>
      </div>

      {/* Mockup do Chat / Conversa com máscara limpa */}
      <div
        style={{
          position: 'absolute',
          top: 250,
          left: 60,
          right: 60,
          bottom: 510,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            transform: `translateY(${chatScrollY}px)`,
          }}
        >
          {mensagens.map((msg, idx) => {
            const startFrame = Math.round(msg.delay * fps);
            const visivel = frame >= startFrame;
            const pop = visivel ? spring({frame: frame - startFrame, fps, config: {damping: 13, stiffness: 150}}) : 0;
            const translateY = interpolate(pop, [0, 1], [45, 0]);
            const scale = interpolate(pop, [0, 1], [0.88, 1]);

            const isCliente = msg.de === 'cliente';

            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  justifyContent: isCliente ? 'flex-start' : 'flex-end',
                  opacity: pop,
                  transform: `translateY(${translateY}px) scale(${scale})`,
                  transformOrigin: isCliente ? 'left bottom' : 'right bottom',
                }}
              >
                <div
                  style={{
                    maxWidth: '88%',
                    backgroundColor: isCliente ? '#0F172A' : '#0284C7',
                    color: '#FFFFFF',
                    padding: '18px 26px',
                    borderRadius: 24,
                    borderBottomLeftRadius: isCliente ? 4 : 24,
                    borderBottomRightRadius: isCliente ? 24 : 4,
                    boxShadow: isCliente ? '0 10px 28px rgba(0,0,0,0.65)' : '0 10px 28px rgba(2,132,199,0.5)',
                    border: isCliente ? '2px solid rgba(148,163,184,0.45)' : '2px solid rgba(56,189,248,0.65)',
                  }}
                >
                  <div style={{fontSize: 32, fontWeight: 800, color: isCliente ? '#38BDF8' : '#E0F2FE', marginBottom: 4}}>
                    {isCliente ? 'Cliente' : 'Inovare CRM'}
                  </div>
                  <div style={{fontSize: 34, fontWeight: 700, lineHeight: 1.25}}>
                    {msg.texto}
                  </div>
                </div>
              </div>
            );
          })}

          {showTyping && (
            <div style={{display: 'flex', justifyContent: 'flex-end'}}>
              <div
                style={{
                  backgroundColor: 'rgba(2, 132, 199, 0.85)',
                  color: '#FFFFFF',
                  padding: '12px 24px',
                  borderRadius: 20,
                  fontSize: 32,
                  fontWeight: 700,
                }}
              >
                digitando{'.'.repeat((Math.floor(t * 4) % 3) + 1)}
              </div>
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// CENA 3: Resultado (Cards em cascata sincronizados com a locução)
const CenaResultado: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const totalFrames = Math.round(6.3 * fps);
  const opacity = interpolate(frame, [0, 10], [0, 1], {extrapolateRight: 'clamp'});
  const zoom = interpolate(frame, [0, totalFrames], [1.05, 1.2], {extrapolateRight: 'clamp'});
  const panX = interpolate(frame, [0, totalFrames], [-30, 30], {extrapolateRight: 'clamp'});
  const glowY = interpolate(frame, [0, totalFrames], [260, 1100], {extrapolateRight: 'clamp'});

  // Sincronizados com: "rotina" (23.9s -> 2.0s), "atendimento" (24.9s -> 3.0s), "ticket" (25.6s -> 3.7s)
  const itens = [
    {titulo: 'Rotina alinhada', desc: 'Segue o ritmo da sua operação', delay: 0.6},
    {titulo: 'Atendimento integrado', desc: 'Conversas e histórico unificados', delay: 2.6},
    {titulo: 'Tickets no lugar certo', desc: 'Organização completa de chamados', delay: 3.6},
  ];

  return (
    <AbsoluteFill style={{opacity}}>
      {/* Fundo com foto, pan e zoom */}
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <img
          src={staticFile('img_3.jpg')}
          style={{
            width: '115%',
            height: '115%',
            objectFit: 'cover',
            transform: `scale(${zoom}) translateX(${panX}px)`,
            filter: 'brightness(0.38)',
          }}
          alt=""
        />
        <div
          style={{
            position: 'absolute',
            top: glowY,
            right: -120,
            width: 520,
            height: 520,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(2,132,199,0.35) 0%, transparent 70%)',
            filter: 'blur(36px)',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* Rótulo Superior */}
      <div
        style={{
          position: 'absolute',
          top: 150,
          left: 60,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            backgroundColor: '#0284C7',
            color: '#FFFFFF',
            padding: '8px 22px',
            borderRadius: 16,
            fontSize: 32,
            fontWeight: 800,
            textTransform: 'uppercase',
          }}
        >
          {briefing.cenas[3].rotulo}
        </div>
      </div>

      {/* Cards / Checklist em cascata */}
      <div
        style={{
          position: 'absolute',
          top: 270,
          left: 60,
          right: 60,
          bottom: 460,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          justifyContent: 'center',
        }}
      >
        {itens.map((item, idx) => {
          const startFrame = Math.round(item.delay * fps);
          const visivel = frame >= startFrame;
          const enter = visivel ? spring({frame: frame - startFrame, fps, config: {damping: 13, stiffness: 140}}) : 0;
          const translateY = interpolate(enter, [0, 1], [55, 0]);
          const checkPop = visivel ? spring({frame: Math.max(0, frame - startFrame - 6), fps, config: {damping: 10}}) : 0;

          return (
            <div
              key={idx}
              style={{
                backgroundColor: 'rgba(15, 23, 42, 0.88)',
                border: '2px solid rgba(56, 189, 248, 0.45)',
                borderRadius: 24,
                padding: '26px 32px',
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                opacity: enter,
                transform: `translateY(${translateY}px)`,
                boxShadow: '0 12px 32px rgba(0,0,0,0.65)',
              }}
            >
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: 34,
                  backgroundColor: '#0284C7',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 38,
                  color: '#FFFFFF',
                  fontWeight: 900,
                  flexShrink: 0,
                  transform: `scale(${checkPop})`,
                  boxShadow: '0 0 20px rgba(2,132,199,0.6)',
                }}
              >
                ✓
              </div>
              <div>
                <div style={{fontSize: 38, fontWeight: 800, color: '#FFFFFF', marginBottom: 4}}>
                  {item.titulo}
                </div>
                <div style={{fontSize: 32, color: '#CBD5E1', fontWeight: 600}}>
                  {item.desc}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// CENA 4: Cartão Final
const CenaCartao: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const opacity = interpolate(frame, [0, 10], [0, 1], {extrapolateRight: 'clamp'});
  const pulse = 1 + Math.sin(t * 6) * 0.045;
  const zoom = interpolate(frame, [0, 4 * fps], [1.0, 1.08], {extrapolateRight: 'clamp'});
  const ctaSpring = spring({frame: Math.max(0, frame - 8), fps, config: {damping: 12}});

  return (
    <AbsoluteFill style={{opacity}}>
      {/* Fundo com foto desfocada e zoom */}
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <img
          src={staticFile('img_4.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${zoom})`,
            filter: 'blur(8px) brightness(0.25)',
          }}
          alt=""
        />
        <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at center, rgba(2,132,199,0.22) 0%, rgba(15,23,42,0.95) 75%)'}} />
      </div>

      {/* Conteúdo Central */}
      <div
        style={{
          position: 'absolute',
          top: 260,
          left: 60,
          right: 60,
          bottom: 280,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
        }}
      >
        {/* Logo / Nome da Marca */}
        <div
          style={{
            fontSize: 58,
            fontWeight: 900,
            color: '#38BDF8',
            textTransform: 'uppercase',
            letterSpacing: 3,
            marginBottom: 20,
            textShadow: '0 4px 20px rgba(2,132,199,0.55)',
          }}
        >
          {briefing.marca}
        </div>

        {/* Subtítulo / Produto */}
        <div
          style={{
            fontSize: 40,
            fontWeight: 700,
            color: '#FFFFFF',
            marginBottom: 56,
            maxWidth: 840,
            lineHeight: 1.3,
            textWrap: 'balance',
          }}
        >
          {briefing.produto} — {briefing.titulo}
        </div>

        {/* Botão de CTA Pulsando com gradiente forte e brilho passando */}
        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            background: 'linear-gradient(135deg, #38BDF8 0%, #0284C7 50%, #0369A1 100%)',
            border: '3px solid #E0F2FE',
            color: '#FFFFFF',
            padding: '30px 68px',
            borderRadius: 34,
            fontSize: 46,
            fontWeight: 900,
            textTransform: 'uppercase',
            boxShadow: '0 0 65px rgba(56,189,248,0.8), 0 16px 40px rgba(2,132,199,0.85)',
            transform: `scale(${pulse * ctaSpring})`,
            marginBottom: 26,
            letterSpacing: 1.5,
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: `${((t * 110) % 180) - 40}%`,
              width: '34%',
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)',
              transform: 'skewX(-20deg)',
              pointerEvents: 'none',
            }}
          />
          <span style={{position: 'relative', zIndex: 1}}>{briefing.convite} →</span>
        </div>

        {/* Subtítulo de incentivo sob o botão (sem prazo inventado) */}
        <div
          style={{
            fontSize: 32,
            fontWeight: 700,
            color: '#E0F2FE',
            marginBottom: 34,
          }}
        >
          Personalizado para o seu fluxo
        </div>

        {/* @ Arroba Oficial */}
        <div
          style={{
            fontSize: 36,
            fontWeight: 800,
            color: '#94A3B8',
            letterSpacing: 1.5,
          }}
        >
          {briefing.arroba}
        </div>
      </div>
    </AbsoluteFill>
  );
};
