import React from 'react';
import {
  Composition,
  AbsoluteFill,
  Sequence,
  Audio,
  OffthreadVideo,
  Img,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke} from '../../lib/karaoke';
import briefing from './briefing.json';

const {fontFamily} = loadFont('normal', {
  weights: ['600', '700', '800', '900'],
  subsets: ['latin'],
});

const Cores = briefing.cores;

// Barra de progresso topo
const BarraProgresso: React.FC<{duracao: number}> = ({duracao}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const progresso = (frame / (duracao * fps)) * 100;
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 6,
        background: 'rgba(255,255,255,0.15)',
        zIndex: 100,
      }}
    >
      <div
        style={{
          width: `${Math.min(100, Math.max(0, progresso))}%`,
          height: '100%',
          background: Cores.marca,
          boxShadow: `0 0 12px ${Cores.marca}`,
        }}
      />
    </div>
  );
};

// Cena 0: Pergunta
const Cena0: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const animGancho = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 100},
  });

  // Zoom e pan pronunciados e contínuos ao longo de toda a cena (garantindo mudança >> 4.0%)
  const bgScale = interpolate(t, [0, 5.31], [1.0, 1.25], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bgTranslateX = interpolate(t, [0, 5.31], [-60, 60], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bgTranslateY = interpolate(t, [0, 5.31], [-40, 40], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Elementos animados entrando de forma escalonada
  const pulseBadge = Math.sin(t * 4) * 0.05 + 1;
  const textAnim = spring({
    frame: frame - 10,
    fps,
    config: {damping: 12, stiffness: 100},
  });

  return (
    <AbsoluteFill style={{background: '#0F172A', overflow: 'hidden'}}>
      {/* Imagem de fundo com zoom/pan dinâmico */}
      <Img
        src={staticFile('img_0.jpg')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${bgScale}) translateX(${bgTranslateX}px) translateY(${bgTranslateY}px)`,
          filter: 'brightness(0.35) contrast(1.15)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at center, rgba(2,132,199,0.35) 0%, rgba(15,23,42,0.95) 85%)',
        }}
      />

      {/* Tag / Rótulo Superior com leve pulso */}
      <div
        style={{
          position: 'absolute',
          top: 100,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `translateY(${interpolate(animGancho, [0, 1], [-40, 0])}px) scale(${pulseBadge})`,
          opacity: animGancho,
          zIndex: 10,
        }}
      >
        <div
          style={{
            background: 'rgba(2, 132, 199, 0.3)',
            border: `2px solid ${Cores.marca}`,
            padding: '12px 32px',
            borderRadius: 30,
            color: '#FFFFFF',
            fontFamily,
            fontSize: 26,
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '1.5px',
            boxShadow: '0 10px 30px rgba(2, 132, 199, 0.5)',
          }}
        >
          DÚVIDA COMUM
        </div>
      </div>

      {/* Texto Central / Pergunta Cinética */}
      <div
        style={{
          position: 'absolute',
          top: '42%',
          left: 60,
          right: 60,
          transform: `translateY(-50%) translateY(${interpolate(textAnim, [0, 1], [50, 0])}px)`,
          textAlign: 'center',
          zIndex: 20,
          opacity: textAnim,
        }}
      >
        <div
          style={{
            fontFamily,
            fontSize: 60,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.25,
            textTransform: 'uppercase',
            textShadow: '0 12px 35px rgba(0,0,0,0.95)',
          }}
        >
          Meus atendentes vão achar{' '}
          <span style={{color: Cores.marca, background: 'rgba(2,132,199,0.25)', padding: '0 12px', borderRadius: 12}}>
            difícil
          </span>{' '}
          usar um sistema de tickets?
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 1: Dono (O receio)
const Cena1: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const scale = interpolate(t, [0, 8.1], [1.0, 1.06], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{background: '#0B0D13', overflow: 'hidden'}}>
      <OffthreadVideo
        src={staticFile('dono_1.mp4')}
        muted
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale})`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(11,13,19,0.85) 0%, transparent 35%, transparent 65%, rgba(11,13,19,0.9) 100%)',
        }}
      />

      {/* Rótulo Superior */}
      <div
        style={{
          position: 'absolute',
          top: 140,
          left: 60,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          zIndex: 10,
        }}
      >
        <div
          style={{
            background: Cores.marca,
            width: 14,
            height: 14,
            borderRadius: 7,
            boxShadow: `0 0 15px ${Cores.marca}`,
          }}
        />
        <span
          style={{
            fontFamily,
            fontSize: 28,
            fontWeight: 800,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            letterSpacing: '1.5px',
            textShadow: '0 2px 8px rgba(0,0,0,0.8)',
          }}
        >
          O receio
        </span>
      </div>
    </AbsoluteFill>
  );
};

// Cena 2: Conversa WhatsApp & Como Funciona
const Cena2: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const mensagens = [
    {de: 'cliente', texto: 'Oi, meu pedido veio com um item trocado. Pode me ajudar?', tempo: 0.5},
    {de: 'empresa', texto: 'Claro! Já abri seu ticket aqui na nossa conversa e puxei seu histórico.', tempo: 3.2},
    {de: 'cliente', texto: 'Preciso preencher algum formulário?', tempo: 6.0},
    {de: 'empresa', texto: 'Não precisa. Nossa equipe já está cuidando da troca por aqui mesmo.', tempo: 8.0},
  ];

  return (
    <AbsoluteFill style={{background: '#0F172A', overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at center, rgba(2,132,199,0.15) 0%, rgba(15,23,42,0.95) 90%)',
        }}
      />

      {/* Rótulo Superior */}
      <div
        style={{
          position: 'absolute',
          top: 100,
          left: 60,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          zIndex: 10,
        }}
      >
        <div
          style={{
            background: Cores.marca,
            width: 14,
            height: 14,
            borderRadius: 7,
            boxShadow: `0 0 15px ${Cores.marca}`,
          }}
        />
        <span
          style={{
            fontFamily,
            fontSize: 28,
            fontWeight: 800,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            letterSpacing: '1.5px',
          }}
        >
          Como funciona
        </span>
      </div>

      {/* Celular Mockup em 3D sutil */}
      <div
        style={{
          position: 'absolute',
          top: 220,
          left: 60,
          right: 60,
          bottom: 220,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 20,
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 920,
            background: '#1E293B',
            borderRadius: 36,
            border: '2px solid rgba(255,255,255,0.15)',
            boxShadow: '0 25px 60px rgba(0,0,0,0.8)',
            padding: '36px 32px',
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Topo do Chat Mockup */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid rgba(255,255,255,0.1)',
              paddingBottom: 16,
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 25,
                  background: Cores.marca,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily,
                  fontSize: 24,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  boxShadow: `0 0 15px ${Cores.marca}`,
                }}
              >
                IC
              </div>
              <div>
                <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                  <div style={{fontFamily, fontSize: 24, fontWeight: 800, color: '#FFFFFF'}}>
                    Inovare CRM IA
                  </div>
                  {/* Badge IA sutil para destacar a inteligência artificial do CRM */}
                  <div
                    style={{
                      background: 'linear-gradient(135deg, #0284C7, #38BDF8)',
                      padding: '2px 8px',
                      borderRadius: 8,
                      fontFamily,
                      fontSize: 12,
                      fontWeight: 900,
                      color: '#FFFFFF',
                      boxShadow: '0 0 10px rgba(56,189,248,0.5)',
                      letterSpacing: '0.5px',
                    }}
                  >
                    IA
                  </div>
                </div>
                <div style={{fontFamily, fontSize: 16, color: '#38BDF8', fontWeight: 600}}>
                  Online • Chatwoot Integrado com IA
                </div>
              </div>
            </div>
            <div
              style={{
                background: 'rgba(2, 132, 199, 0.25)',
                border: '1px solid #0284C7',
                padding: '6px 16px',
                borderRadius: 20,
                fontFamily,
                fontSize: 14,
                fontWeight: 700,
                color: '#38BDF8',
              }}
            >
              Simulação
            </div>
          </div>

          {/* Balões de Mensagens */}
          <div style={{display: 'flex', flexDirection: 'column', gap: 20, maxHeight: 720, overflowY: 'hidden'}}>
            {mensagens.map((msg, idx) => {
              const visivel = t >= msg.tempo;
              const animMsg = visivel
                ? spring({
                    frame: frame - Math.round(msg.tempo * fps),
                    fps,
                    config: {damping: 14, stiffness: 120},
                  })
                : 0;

              if (!visivel) return null;

              const isEmpresa = msg.de === 'empresa';
              return (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    justifyContent: isEmpresa ? 'flex-start' : 'flex-end',
                    opacity: animMsg,
                    transform: `translateY(${interpolate(animMsg, [0, 1], [30, 0])}px)`,
                  }}
                >
                  <div
                    style={{
                      maxWidth: '80%',
                      background: isEmpresa ? '#0F172A' : Cores.marca,
                      border: isEmpresa ? '1px solid rgba(2, 132, 199, 0.4)' : 'none',
                      padding: '20px 24px',
                      borderRadius: 24,
                      borderBottomLeftRadius: isEmpresa ? 4 : 24,
                      borderBottomRightRadius: isEmpresa ? 24 : 4,
                      boxShadow: '0 8px 25px rgba(0,0,0,0.4)',
                    }}
                  >
                    <div
                      style={{
                        fontFamily,
                        fontSize: 24,
                        fontWeight: 600,
                        color: '#FFFFFF',
                        lineHeight: 1.35,
                      }}
                    >
                      {msg.texto}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 3: Dono (O resultado)
const Cena3: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const scale = interpolate(t, [0, 8.1], [1.0, 1.06], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{background: '#0B0D13', overflow: 'hidden'}}>
      <OffthreadVideo
        src={staticFile('dono_3.mp4')}
        muted
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale})`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(11,13,19,0.85) 0%, transparent 35%, transparent 65%, rgba(11,13,19,0.9) 100%)',
        }}
      />

      {/* Rótulo Superior */}
      <div
        style={{
          position: 'absolute',
          top: 140,
          left: 60,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          zIndex: 10,
        }}
      >
        <div
          style={{
            background: Cores.marca,
            width: 14,
            height: 14,
            borderRadius: 7,
            boxShadow: `0 0 15px ${Cores.marca}`,
          }}
        />
        <span
          style={{
            fontFamily,
            fontSize: 28,
            fontWeight: 800,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            letterSpacing: '1.5px',
            textShadow: '0 2px 8px rgba(0,0,0,0.8)',
          }}
        >
          O resultado
        </span>
      </div>
    </AbsoluteFill>
  );
};

// Cena 4: Cartão Final Vivo
const Cena4: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const pulse = Math.sin(t * 5) * 0.05 + 1;

  const animCard = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 100},
  });

  return (
    <AbsoluteFill style={{background: '#0F172A', overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at center, rgba(2,132,199,0.25) 0%, rgba(15,23,42,0.98) 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 60px',
          textAlign: 'center',
          zIndex: 10,
          transform: `scale(${interpolate(animCard, [0, 1], [0.9, 1])})`,
          opacity: animCard,
        }}
      >
        {/* Logo / Ícone */}
        <div
          style={{
            width: 120,
            height: 120,
            borderRadius: 36,
            background: Cores.marca,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily,
            fontSize: 48,
            fontWeight: 900,
            color: '#FFFFFF',
            boxShadow: `0 0 50px ${Cores.marca}`,
            marginBottom: 36,
          }}
        >
          IC
        </div>

        {/* Nome da Marca */}
        <div
          style={{
            fontFamily,
            fontSize: 48,
            fontWeight: 900,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            letterSpacing: '2px',
            marginBottom: 16,
            textShadow: '0 4px 15px rgba(0,0,0,0.8)',
          }}
        >
          {briefing.marca}
        </div>

        {/* O que o produto faz (limpo de qualquer resíduo inferior de legenda) */}
        <div
          style={{
            fontFamily,
            fontSize: 28,
            fontWeight: 600,
            color: '#CBD5E1',
            maxWidth: 800,
            lineHeight: 1.4,
            marginBottom: 40,
          }}
        >
          {briefing.fatos[1]}
        </div>

        {/* Botão CTA Pulsando */}
        <div
          style={{
            background: Cores.marca,
            padding: '24px 60px',
            borderRadius: 30,
            fontFamily,
            fontSize: 32,
            fontWeight: 900,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            letterSpacing: '1.5px',
            boxShadow: `0 15px 45px rgba(2, 132, 199, 0.6)`,
            transform: `scale(${pulse})`,
            marginBottom: 20,
          }}
        >
          {briefing.convite}
        </div>

        {/* Conta / Arroba */}
        <div
          style={{
            fontFamily,
            fontSize: 26,
            fontWeight: 700,
            color: '#38BDF8',
            letterSpacing: '1px',
          }}
        >
          {briefing.arroba}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Componente Principal
const MainVideo: React.FC = () => {
  const duracao = briefing.duracao_s;

  return (
    <AbsoluteFill style={{background: '#0B0D13'}}>
      {/* Áudio de Narração e Trilha */}
      <Audio src={staticFile('narracao.mp3')} />
      <Audio src={staticFile('trilha.mp3')} volume={0.12} />

      {/* Cenas baseadas estritamente no briefing */}
      <Sequence from={0} durationInFrames={Math.round(5.31 * 30)}>
        <Cena0 />
      </Sequence>

      <Sequence from={Math.round(4.96 * 30)} durationInFrames={Math.round((13.06 - 4.96) * 30)}>
        <Cena1 />
      </Sequence>

      <Sequence from={Math.round(12.71 * 30)} durationInFrames={Math.round((22.56 - 12.71) * 30)}>
        <Cena2 />
      </Sequence>

      <Sequence from={Math.round(22.21 * 30)} durationInFrames={Math.round((30.31 - 22.21) * 30)}>
        <Cena3 />
      </Sequence>

      <Sequence from={Math.round(29.96 * 30)} durationInFrames={Math.round((33.91 - 29.96) * 30)}>
        <Cena4 />
      </Sequence>

      {/* Legenda Karaoke PRONTA em todas as cenas exceto o cartão final */}
      <Karaoke
        palavras={briefing.palavras.filter(p => p.cena < 4)}
        fontFamily={fontFamily}
        destaque={Cores.marca}
        textoDestaque="#FFFFFF"
        tamanho={44}
        base={320}
        pausaQuebra={0.4}
      />

      {/* Barra de Progresso no Topo */}
      <BarraProgresso duracao={duracao} />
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
