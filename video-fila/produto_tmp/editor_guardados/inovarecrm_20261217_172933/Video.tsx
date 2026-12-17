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
import briefing from '../../trabalhos/inovarecrm_20261217_172933/public/briefing.json';

const {fontFamily} = loadFont();

// Cores da marca
const COR_MARCA = briefing.cores.marca; // #0284C7
const COR_APOIO = briefing.cores.apoio; // #0F172A

// Cena 0: Pergunta (0.0 - 5.65s)
const CenaPergunta: React.FC<{durationInFrames: number}> = ({durationInFrames}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const zoom = interpolate(frame, [0, durationInFrames], [1.0, 1.08], {
    extrapolateRight: 'clamp',
  });

  const entrance = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 100},
  });

  return (
    <AbsoluteFill style={{backgroundColor: COR_APOIO, overflow: 'hidden'}}>
      {/* Fundo com foto e zoom */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${zoom})`,
        }}
      >
        <img
          src={staticFile('img_0.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.35) contrast(1.1)',
          }}
          alt="Fundo"
        />
      </div>

      {/* Gradiente superior/inferior */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(15,23,42,0.85) 0%, transparent 35%, transparent 65%, rgba(15,23,42,0.95) 100%)',
        }}
      />

      {/* Selo superior */}
      <div
        style={{
          position: 'absolute',
          top: 160,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `translateY(${interpolate(entrance, [0, 1], [-30, 0])}px)`,
          opacity: entrance,
          zIndex: 10,
        }}
      >
        <div
          style={{
            background: 'rgba(2, 132, 199, 0.25)',
            border: '1.5px solid #0284C7',
            padding: '10px 24px',
            borderRadius: 30,
            color: '#FFFFFF',
            fontFamily,
            fontSize: 32,
            fontWeight: 700,
            letterSpacing: '1px',
            textTransform: 'uppercase',
            boxShadow: '0 8px 25px rgba(2, 132, 199, 0.4)',
          }}
        >
          {briefing.gancho_tela}
        </div>
      </div>

      {/* Título Principal (Pergunta) centralizado e dinâmico */}
      <div
        style={{
          position: 'absolute',
          top: 420,
          left: 80,
          right: 80,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          transform: `scale(${interpolate(entrance, [0, 1], [0.9, 1])})`,
          opacity: entrance,
          zIndex: 10,
        }}
      >
        <h1
          style={{
            fontFamily,
            fontSize: 58,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.2,
            textShadow: '0 10px 30px rgba(0,0,0,0.8)',
            margin: 0,
          }}
        >
          {briefing.cenas[0].fala}
        </h1>
      </div>

      {/* Elemento gráfico flutuante de apoio */}
      <div
        style={{
          position: 'absolute',
          bottom: 420,
          left: 80,
          right: 80,
          display: 'flex',
          justifyContent: 'center',
          opacity: interpolate(t, [0.5, 1.5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        }}
      >
        <div
          style={{
            background: 'rgba(255, 255, 255, 0.08)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            padding: '16px 32px',
            borderRadius: 20,
            color: '#38BDF8',
            fontFamily,
            fontSize: 36,
            fontWeight: 800,
            boxShadow: '0 15px 35px rgba(0,0,0,0.5)',
          }}
        >
          💬 Chatwoot IA no Atendimento
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 1: Dono (5.3 - 13.48s)
const CenaDono1: React.FC<{durationInFrames: number}> = ({durationInFrames}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const zoom = interpolate(frame, [0, durationInFrames], [1.0, 1.05], {
    extrapolateRight: 'clamp',
  });

  const entrance = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  return (
    <AbsoluteFill style={{backgroundColor: COR_APOIO, overflow: 'hidden'}}>
      {/* Vídeo do Dono em tela cheia */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${zoom})`,
        }}
      >
        <OffthreadVideo
          src={staticFile('dono_1.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      {/* Vinheta escura nas pontas */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(15,23,42,0.8) 0%, transparent 30%, transparent 65%, rgba(15,23,42,0.9) 100%)',
        }}
      />

      {/* Tag "O problema" no alto */}
      <div
        style={{
          position: 'absolute',
          top: 160,
          left: 60,
          display: 'flex',
          transform: `translateX(${interpolate(entrance, [0, 1], [-50, 0])}px)`,
          opacity: entrance,
          zIndex: 10,
        }}
      >
        <div
          style={{
            background: 'rgba(2, 132, 199, 0.9)',
            padding: '12px 28px',
            borderRadius: 16,
            color: '#FFFFFF',
            fontFamily,
            fontSize: 34,
            fontWeight: 800,
            boxShadow: '0 8px 25px rgba(2, 132, 199, 0.5)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <span>⚠️</span> {briefing.cenas[1].rotulo}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 2: Veo / Como Funciona (13.13 - 23.13s)
const CenaFunciona: React.FC<{durationInFrames: number}> = ({durationInFrames}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const zoom = interpolate(frame, [0, durationInFrames], [1.0, 1.08], {
    extrapolateRight: 'clamp',
  });

  const entrance = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 100},
  });

  // Passos sincronizados com a fala
  // "O CRM Chatwoot IA faz a triagem inicial e organiza cada chamado, enquanto minha equipe resolve os casos complexos."
  const passo1 = t >= 2.5; // aprox 16.0s relativas (cena ini 13.13)
  const passo2 = t >= 5.0; // aprox 18.0s relativas
  const passo3 = t >= 7.5; // aprox 20.5s relativas

  return (
    <AbsoluteFill style={{backgroundColor: COR_APOIO, overflow: 'hidden'}}>
      {/* Fundo vídeo comercial com zoom */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${zoom})`,
        }}
      >
        <OffthreadVideo
          src={staticFile('video_2.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.4) contrast(1.1)',
          }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(15, 23, 42, 0.75)',
        }}
      />

      {/* Tag Superior */}
      <div
        style={{
          position: 'absolute',
          top: 160,
          left: 60,
          display: 'flex',
          transform: `translateY(${interpolate(entrance, [0, 1], [-30, 0])}px)`,
          opacity: entrance,
          zIndex: 10,
        }}
      >
        <div
          style={{
            background: 'rgba(2, 132, 199, 0.9)',
            padding: '12px 28px',
            borderRadius: 16,
            color: '#FFFFFF',
            fontFamily,
            fontSize: 34,
            fontWeight: 800,
            boxShadow: '0 8px 25px rgba(2, 132, 199, 0.5)',
          }}
        >
          ⚙️ {briefing.cenas[2].rotulo}
        </div>
      </div>

      {/* Cards de Etapas 3D / Mockup interativo */}
      <div
        style={{
          position: 'absolute',
          top: 320,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          zIndex: 10,
        }}
      >
        {/* Card 1 */}
        <div
          style={{
            background: passo1 ? 'rgba(2, 132, 199, 0.25)' : 'rgba(255, 255, 255, 0.05)',
            border: `2px solid ${passo1 ? '#38BDF8' : 'rgba(255, 255, 255, 0.1)'}`,
            padding: '24px 32px',
            borderRadius: 24,
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            gap: 24,
            transform: `translateX(${passo1 ? 0 : -30}px)`,
            opacity: passo1 ? 1 : 0.4,
            transition: 'all 0.4s ease',
            boxShadow: passo1 ? '0 15px 35px rgba(2, 132, 199, 0.3)' : 'none',
          }}
        >
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: '50%',
              background: passo1 ? '#0284C7' : 'rgba(255,255,255,0.1)',
              color: '#FFFFFF',
              fontFamily,
              fontSize: 28,
              fontWeight: 900,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            1
          </div>
          <div style={{flex: 1}}>
            <div style={{fontFamily, fontSize: 36, fontWeight: 800, color: '#FFFFFF'}}>
              Triagem Inicial com IA
            </div>
            <div style={{fontFamily, fontSize: 28, fontWeight: 500, color: '#94A3B8', marginTop: 4}}>
              Chatwoot IA categoriza e entende cada nova mensagem automaticamente.
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div
          style={{
            background: passo2 ? 'rgba(2, 132, 199, 0.25)' : 'rgba(255, 255, 255, 0.05)',
            border: `2px solid ${passo2 ? '#38BDF8' : 'rgba(255, 255, 255, 0.1)'}`,
            padding: '24px 32px',
            borderRadius: 24,
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            gap: 24,
            transform: `translateX(${passo2 ? 0 : -30}px)`,
            opacity: passo2 ? 1 : 0.4,
            transition: 'all 0.4s ease',
            boxShadow: passo2 ? '0 15px 35px rgba(2, 132, 199, 0.3)' : 'none',
          }}
        >
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: '50%',
              background: passo2 ? '#0284C7' : 'rgba(255,255,255,0.1)',
              color: '#FFFFFF',
              fontFamily,
              fontSize: 28,
              fontWeight: 900,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            2
          </div>
          <div style={{flex: 1}}>
            <div style={{fontFamily, fontSize: 36, fontWeight: 800, color: '#FFFFFF'}}>
              Organização de Chamados
            </div>
            <div style={{fontFamily, fontSize: 28, fontWeight: 500, color: '#94A3B8', marginTop: 4}}>
              Histórico unificado e tickets organizados em um só lugar.
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div
          style={{
            background: passo3 ? 'rgba(2, 132, 199, 0.25)' : 'rgba(255, 255, 255, 0.05)',
            border: `2px solid ${passo3 ? '#38BDF8' : 'rgba(255, 255, 255, 0.1)'}`,
            padding: '24px 32px',
            borderRadius: 24,
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            gap: 24,
            transform: `translateX(${passo3 ? 0 : -30}px)`,
            opacity: passo3 ? 1 : 0.4,
            transition: 'all 0.4s ease',
            boxShadow: passo3 ? '0 15px 35px rgba(2, 132, 199, 0.3)' : 'none',
          }}
        >
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: '50%',
              background: passo3 ? '#0284C7' : 'rgba(255,255,255,0.1)',
              color: '#FFFFFF',
              fontFamily,
              fontSize: 28,
              fontWeight: 900,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            3
          </div>
          <div style={{flex: 1}}>
            <div style={{fontFamily, fontSize: 36, fontWeight: 800, color: '#FFFFFF'}}>
              Casos Complexos com Equipe
            </div>
            <div style={{fontFamily, fontSize: 28, fontWeight: 500, color: '#94A3B8', marginTop: 4)}>
              Atendimento humano direcionado para o que importa.
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 3: Dono 2 / O Resultado (22.78 - 30.96s)
const CenaDono2: React.FC<{durationInFrames: number}> = ({durationInFrames}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const zoom = interpolate(frame, [0, durationInFrames], [1.0, 1.05], {
    extrapolateRight: 'clamp',
  });

  const entrance = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  return (
    <AbsoluteFill style={{backgroundColor: COR_APOIO, overflow: 'hidden'}}>
      {/* Vídeo do Dono em tela cheia */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${zoom})`,
        }}
      >
        <OffthreadVideo
          src={staticFile('dono_3.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(15,23,42,0.8) 0%, transparent 30%, transparent 65%, rgba(15,23,42,0.9) 100%)',
        }}
      />

      {/* Tag "O resultado" no alto */}
      <div
        style={{
          position: 'absolute',
          top: 160,
          left: 60,
          display: 'flex',
          transform: `translateX(${interpolate(entrance, [0, 1], [-50, 0])}px)`,
          opacity: entrance,
          zIndex: 10,
        }}
      >
        <div
          style={{
            background: 'rgba(2, 132, 199, 0.9)',
            padding: '12px 28px',
            borderRadius: 16,
            color: '#FFFFFF',
            fontFamily,
            fontSize: 34,
            fontWeight: 800,
            boxShadow: '0 8px 25px rgba(2, 132, 199, 0.5)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <span>🚀</span> {briefing.cenas[3].rotulo}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 4: Cartão Final (30.61 - 34.55s)
const CenaCartao: React.FC<{durationInFrames: number}> = ({durationInFrames}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const pulse = Math.sin(t * 8) * 0.04 + 1.0;
  const entrance = spring({
    frame,
    fps,
    config: {damping: 10, stiffness: 120},
  });

  return (
    <AbsoluteFill style={{backgroundColor: COR_APOIO, overflow: 'hidden'}}>
      {/* Fundo com foto desfocada e zoom */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${interpolate(frame, [0, durationInFrames], [1.0, 1.06])})`,
        }}
      >
        <img
          src={staticFile('img_4.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'blur(10px) brightness(0.35)',
          }}
          alt="Fundo Final"
        />
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at center, rgba(15,23,42,0.6) 0%, rgba(15,23,42,0.92) 100%)',
        }}
      />

      {/* Conteúdo do Cartão Final */}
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
          textAlign: 'center',
          transform: `scale(${interpolate(entrance, [0, 1], [0.85, 1])})`,
          opacity: entrance,
          zIndex: 10,
        }}
      >
        {/* Logo / Ícone da Marca */}
        <div
          style={{
            width: 130,
            height: 130,
            borderRadius: 36,
            background: 'linear-gradient(135deg, #0284C7 0%, #0369A1 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 20px 50px rgba(2, 132, 199, 0.6)',
            marginBottom: 36,
            border: '2px solid rgba(255,255,255,0.2)',
          }}
        >
          <span style={{fontSize: 64}}>⚡</span>
        </div>

        <h1
          style={{
            fontFamily,
            fontSize: 56,
            fontWeight: 900,
            color: '#FFFFFF',
            margin: '0 0 16px 0',
            textShadow: '0 10px 30px rgba(0,0,0,0.8)',
          }}
        >
          {briefing.marca}
        </h1>

        <p
          style={{
            fontFamily,
            fontSize: 34,
            fontWeight: 600,
            color: '#CBD5E1',
            margin: '0 0 50px 0',
            maxWidth: 820,
            lineHeight: 1.4,
          }}
        >
          {briefing.fatos[2]}
        </p>

        {/* Botão Pulsante CTA */}
        <div
          style={{
            background: 'linear-gradient(135deg, #0284C7 0%, #0284C7 100%)',
            color: '#FFFFFF',
            fontFamily,
            fontSize: 40,
            fontWeight: 900,
            padding: '24px 60px',
            borderRadius: 30,
            boxShadow: '0 15px 40px rgba(2, 132, 199, 0.7)',
            transform: `scale(${pulse})`,
            letterSpacing: '1px',
            textTransform: 'uppercase',
            border: '2px solid rgba(255,255,255,0.25)',
            marginBottom: 36,
          }}
        >
          {briefing.convite}
        </div>

        {/* Arroba */}
        <div
          style={{
            fontFamily,
            fontSize: 32,
            fontWeight: 700,
            color: '#38BDF8',
            letterSpacing: '1.5px',
          }}
        >
          {briefing.arroba}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Componente Raiz Principal
export const Raiz: React.FC = () => {
  const {fps} = useVideoConfig();

  const framesCena0 = Math.round((briefing.cenas[0].fim - briefing.cenas[0].ini) * fps);
  const framesCena1 = Math.round((briefing.cenas[1].fim - briefing.cenas[1].ini) * fps);
  const framesCena2 = Math.round((briefing.cenas[2].fim - briefing.cenas[2].ini) * fps);
  const framesCena3 = Math.round((briefing.cenas[3].fim - briefing.cenas[3].ini) * fps);
  const framesCena4 = Math.round((briefing.cenas[4].fim - briefing.cenas[4].ini) * fps);

  const startCena0 = Math.round(briefing.cenas[0].ini * fps);
  const startCena1 = Math.round(briefing.cenas[1].ini * fps);
  const startCena2 = Math.round(briefing.cenas[2].ini * fps);
  const startCena3 = Math.round(briefing.cenas[3].ini * fps);
  const startCena4 = Math.round(briefing.cenas[4].ini * fps);

  const totalFrames = Math.ceil(briefing.duracao_s * fps);

  return (
    <AbsoluteFill style={{backgroundColor: COR_APOIO}}>
      {/* Trilha Sonora de Fundo */}
      <Audio src={staticFile('trilha.mp3')} volume={0.12} />

      {/* Narração Oficial */}
      <Audio src={staticFile('narracao.mp3')} volume={1.0} />

      {/* Cenas Sequence */}
      <Sequence from={startCena0} durationInFrames={framesCena0}>
        <CenaPergunta durationInFrames={framesCena0} />
      </Sequence>

      <Sequence from={startCena1} durationInFrames={framesCena1}>
        <CenaDono1 durationInFrames={framesCena1} />
      </Sequence>

      <Sequence from={startCena2} durationInFrames={framesCena2}>
        <CenaFunciona durationInFrames={framesCena2} />
      </Sequence>

      <Sequence from={startCena3} durationInFrames={framesCena3}>
        <CenaDono2 durationInFrames={framesCena3} />
      </Sequence>

      <Sequence from={startCena4} durationInFrames={framesCena4}>
        <CenaCartao durationInFrames={framesCena4} />
      </Sequence>

      {/* Legenda Karaokê Global na base (exceto cartão final) */}
      <Karaoke
        palavras={briefing.palavras}
        fontFamily={fontFamily}
        destaque={COR_MARCA}
        textoDestaque="#FFFFFF"
        tamanho={46}
        base={340}
      />
    </AbsoluteFill>
  );
};

export const RemotionVideo: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={Raiz}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={Math.ceil(briefing.duracao_s * 30)}
    />
  );
};
