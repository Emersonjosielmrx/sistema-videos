import {
  AbsoluteFill,
  Audio,
  Composition,
  OffthreadVideo,
  Sequence,
  staticFile,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import briefing from './briefing.json';
import {Karaoke} from '../../lib/karaoke';

const {fontFamily} = loadFont();

const FPS = 30;

// Cena 0: Pergunta (0.00s - 5.53s)
const CenaPergunta: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  // Movimento dinâmico de zoom e pan acentuado (Ken Burns profundo) para eliminar cena parada
  const zoom = interpolate(t, [0, 5.53], [1.0, 1.25], {
    extrapolateRight: 'clamp',
  });

  const panX = interpolate(t, [0, 5.53], [0, -40], {
    extrapolateRight: 'clamp',
  });

  const fadeIn = spring({
    frame,
    fps,
    config: {damping: 12},
  });

  // Elementos flutuantes entrando ao longo de toda a cena (0 a 5.53s)
  const el1 = spring({frame, fps, config: {damping: 10}});
  const el2 = spring({frame: frame - 45, fps, config: {damping: 10}});
  const el3 = spring({frame: frame - 90, fps, config: {damping: 10}});

  return (
    <AbsoluteFill style={{backgroundColor: '#0F172A', overflow: 'hidden'}}>
      {/* Imagem de fundo com zoom e pan */}
      <div
        style={{
          position: 'absolute',
          inset: '-10%',
          transform: `scale(${zoom}) translateX(${panX}px)`,
        }}
      >
        <img
          src={staticFile('img_0.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.35) contrast(1.15)',
          }}
          alt=""
        />
      </div>

      {/* Gradiente de overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0.4) 50%, rgba(15,23,42,0.95) 100%)',
        }}
      />

      {/* Selo no topo com contraste aprimorado */}
      <div
        style={{
          position: 'absolute',
          top: 120,
          left: 60,
          opacity: fadeIn,
          transform: `translateY(${interpolate(fadeIn, [0, 1], [-30, 0])}px)`,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <div
          style={{
            backgroundColor: briefing.cores.marca,
            color: '#FFFFFF',
            fontFamily,
            fontSize: 30,
            fontWeight: 800,
            padding: '10px 28px',
            borderRadius: 30,
            boxShadow: '0 10px 25px rgba(2, 132, 199, 0.5)',
            textTransform: 'uppercase',
            letterSpacing: '1.5px',
          }}
        >
          {briefing.gancho_tela}
        </div>
      </div>

      {/* WhatsApp simulado central para prender atenção nos primeiros 2s */}
      <div
        style={{
          position: 'absolute',
          top: 300,
          left: 60,
          right: 60,
          backgroundColor: 'rgba(30, 41, 59, 0.85)',
          border: `2px solid ${briefing.cores.marca}`,
          borderRadius: 24,
          padding: '24px 32px',
          opacity: el1,
          transform: `translateY(${interpolate(el1, [0, 1], [40, 0])}px)`,
          boxShadow: '0 15px 35px rgba(0,0,0,0.6)',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div style={{fontFamily, fontSize: 22, color: '#94A3B8', fontWeight: 600}}>Simulação WhatsApp</div>
          <div style={{fontFamily, fontSize: 18, color: '#10B981', backgroundColor: 'rgba(16,185,129,0.15)', padding: '4px 12px', borderRadius: 12, fontWeight: 700}}>Cliente</div>
        </div>
        <div style={{fontFamily, fontSize: 32, color: '#FFFFFF', fontWeight: 700, lineHeight: 1.3}}>
          "Tem como meus clientes acompanharem o andamento do ticket sem confusão?"
        </div>
      </div>

      {/* Elementos secundários entrando progressivamente */}
      <div
        style={{
          position: 'absolute',
          top: 700,
          left: 60,
          right: 60,
          display: 'flex',
          gap: 20,
        }}
      >
        <div
          style={{
            flex: 1,
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: 20,
            padding: '20px',
            opacity: el2,
            transform: `translateY(${interpolate(el2, [0, 1], [30, 0])}px)`,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <div style={{width: 16, height: 16, borderRadius: '50%', backgroundColor: '#EF4444'}} />
          <div style={{fontFamily, fontSize: 24, color: '#FFFFFF', fontWeight: 600}}>Tickets Perdidos</div>
        </div>

        <div
          style={{
            flex: 1,
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            border: `1px solid ${briefing.cores.marca}`,
            borderRadius: 20,
            padding: '20px',
            opacity: el3,
            transform: `translateY(${interpolate(el3, [0, 1], [30, 0])}px)`,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <div style={{width: 16, height: 16, borderRadius: '50%', backgroundColor: '#10B981'}} />
          <div style={{fontFamily, fontSize: 24, color: '#FFFFFF', fontWeight: 600}}>Chatwoot + IA</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 1: Dono / O problema (5.18s - 13.29s)
const CenaDono1: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const zoom = interpolate(t, [0, 8.11], [1.0, 1.05], {
    extrapolateRight: 'clamp',
  });

  const slideIn = spring({
    frame,
    fps,
    config: {damping: 14},
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#0F172A', overflow: 'hidden'}}>
      {/* Vídeo do dono em tela cheia */}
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
            filter: 'brightness(0.9)',
          }}
        />
      </div>

      {/* Overlay escuro em cima e embaixo para contraste, deixando o rosto livre no centro */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0) 35%, rgba(15,23,42,0) 65%, rgba(15,23,42,0.9) 100%)',
        }}
      />

      {/* Rótulo / Selo no topo */}
      <div
        style={{
          position: 'absolute',
          top: 100,
          left: 60,
          opacity: slideIn,
          transform: `translateY(${interpolate(slideIn, [0, 1], [-20, 0])}px)`,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            backgroundColor: '#EF4444',
            color: '#FFFFFF',
            fontFamily,
            fontSize: 28,
            fontWeight: 700,
            padding: '8px 24px',
            borderRadius: 30,
            boxShadow: '0 8px 20px rgba(239, 68, 68, 0.4)',
            textTransform: 'uppercase',
            letterSpacing: '1px',
          }}
        >
          O problema
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 2: Veo / Como funciona (12.94s - 22.91s)
const CenaComoFunciona: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  // Zoom e Pan mais acentuados no fundo (Veo)
  const zoom = interpolate(t, [0, 9.97], [1.0, 1.2], {
    extrapolateRight: 'clamp',
  });

  const panY = interpolate(t, [0, 9.97], [0, -30], {
    extrapolateRight: 'clamp',
  });

  // Animação gradual e fluida (spring/slide) para cada card numerado
  const card1 = spring({frame: frame - 5, fps, config: {damping: 12}});
  const card2 = spring({frame: frame - 40, fps, config: {damping: 12}});
  const card3 = spring({frame: frame - 75, fps, config: {damping: 12}});

  return (
    <AbsoluteFill style={{backgroundColor: '#0F172A', overflow: 'hidden'}}>
      {/* Vídeo de fundo com desfoque maior (blur(6px)) para destacar os cards */}
      <div
        style={{
          position: 'absolute',
          inset: '-10%',
          transform: `scale(${zoom}) translateY(${panY}px)`,
        }}
      >
        <OffthreadVideo
          src={staticFile('video_2.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.3) blur(6px)',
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

      {/* Rótulo no topo */}
      <div
        style={{
          position: 'absolute',
          top: 100,
          left: 60,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            backgroundColor: briefing.cores.marca,
            color: '#FFFFFF',
            fontFamily,
            fontSize: 28,
            fontWeight: 700,
            padding: '8px 24px',
            borderRadius: 30,
            boxShadow: '0 8px 20px rgba(2, 132, 199, 0.4)',
            textTransform: 'uppercase',
            letterSpacing: '1px',
          }}
        >
          Como funciona
        </div>
      </div>

      {/* Cards numerados com animação de slide com spring e menos texto descritivo para evitar poluição */}
      <div
        style={{
          position: 'absolute',
          top: 260,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        {/* Card 1 */}
        <div
          style={{
            backgroundColor: 'rgba(30, 41, 59, 0.92)',
            border: `2px solid ${briefing.cores.marca}`,
            borderRadius: 22,
            padding: '24px 30px',
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            opacity: card1,
            transform: `translateX(${interpolate(card1, [0, 1], [-80, 0])}px) scale(${interpolate(card1, [0, 1], [0.95, 1])})`,
            boxShadow: '0 12px 30px rgba(0,0,0,0.5)',
          }}
        >
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: '50%',
              backgroundColor: briefing.cores.marca,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 26,
              color: '#FFFFFF',
              fontWeight: 800,
              fontFamily,
              flexShrink: 0,
            }}
          >
            1
          </div>
          <div>
            <div style={{fontFamily, fontSize: 30, fontWeight: 700, color: '#FFFFFF'}}>
              CRM & Helpdesk Integrados
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div
          style={{
            backgroundColor: 'rgba(30, 41, 59, 0.92)',
            border: `2px solid ${briefing.cores.marca}`,
            borderRadius: 22,
            padding: '24px 30px',
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            opacity: card2,
            transform: `translateX(${interpolate(card2, [0, 1], [80, 0])}px) scale(${interpolate(card2, [0, 1], [0.95, 1])})`,
            boxShadow: '0 12px 30px rgba(0,0,0,0.5)',
          }}
        >
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: '50%',
              backgroundColor: briefing.cores.marca,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 26,
              color: '#FFFFFF',
              fontWeight: 800,
              fontFamily,
              flexShrink: 0,
            }}
          >
            2
          </div>
          <div>
            <div style={{fontFamily, fontSize: 30, fontWeight: 700, color: '#FFFFFF'}}>
              Atendimento com IA
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div
          style={{
            backgroundColor: 'rgba(30, 41, 59, 0.92)',
            border: `2px solid ${briefing.cores.marca}`,
            borderRadius: 22,
            padding: '24px 30px',
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            opacity: card3,
            transform: `translateX(${interpolate(card3, [0, 1], [-80, 0])}px) scale(${interpolate(card3, [0, 1], [0.95, 1])})`,
            boxShadow: '0 12px 30px rgba(0,0,0,0.5)',
          }}
        >
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: '50%',
              backgroundColor: briefing.cores.marca,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 26,
              color: '#FFFFFF',
              fontWeight: 800,
              fontFamily,
              flexShrink: 0,
            }}
          >
            3
          </div>
          <div>
            <div style={{fontFamily, fontSize: 30, fontWeight: 700, color: '#FFFFFF'}}>
              Histórico de cada cliente
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 3: Dono / O resultado (22.56s - 30.32s)
const CenaDono2: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const zoom = interpolate(t, [0, 7.76], [1.0, 1.06], {
    extrapolateRight: 'clamp',
  });

  const slideIn = spring({
    frame,
    fps,
    config: {damping: 14},
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#0F172A', overflow: 'hidden'}}>
      {/* Vídeo do dono em tela cheia */}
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
            filter: 'brightness(0.9)',
          }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0) 35%, rgba(15,23,42,0) 65%, rgba(15,23,42,0.9) 100%)',
        }}
      />

      {/* Rótulo / Selo no topo */}
      <div
        style={{
          position: 'absolute',
          top: 100,
          left: 60,
          opacity: slideIn,
          transform: `translateY(${interpolate(slideIn, [0, 1], [-20, 0])}px)`,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            backgroundColor: '#10B981',
            color: '#FFFFFF',
            fontFamily,
            fontSize: 28,
            fontWeight: 700,
            padding: '8px 24px',
            borderRadius: 30,
            boxShadow: '0 8px 20px rgba(16, 185, 129, 0.4)',
            textTransform: 'uppercase',
            letterSpacing: '1px',
          }}
        >
          O resultado
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 4: Cartão Final (29.97s - 33.91s)
const CenaCartaoFinal: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const zoom = interpolate(t, [0, 3.94], [1.0, 1.1], {
    extrapolateRight: 'clamp',
  });

  const pulse = Math.sin(frame * 0.15) * 0.06 + 1.0;
  const fadeIn = spring({frame, fps, config: {damping: 12}});

  return (
    <AbsoluteFill style={{backgroundColor: '#0F172A', overflow: 'hidden'}}>
      {/* Fundo com foto desfocada */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${zoom})`,
        }}
      >
        <img
          src={staticFile('img_4.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.25) blur(10px)',
          }}
          alt=""
        />
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle, rgba(15,23,42,0.5) 0%, rgba(15,23,42,0.95) 100%)',
        }}
      />

      {/* Conteúdo do cartão com mais respiro vertical e handle destacado */}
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
          opacity: fadeIn,
          transform: `translateY(${interpolate(fadeIn, [0, 1], [30, 0])}px)`,
        }}
      >
        {/* Nome da Marca */}
        <div
          style={{
            fontFamily,
            fontSize: 60,
            fontWeight: 900,
            color: '#FFFFFF',
            letterSpacing: '2px',
            marginBottom: 20,
            textShadow: '0 4px 25px rgba(0,0,0,0.85)',
          }}
        >
          {briefing.marca}
        </div>

        {/* Descrição curta */}
        <div
          style={{
            fontFamily,
            fontSize: 32,
            fontWeight: 600,
            color: '#94A3B8',
            maxWidth: 820,
            lineHeight: 1.4,
            marginBottom: 70,
          }}
        >
          CRM Chatwoot IA para atendimento e tickets
        </div>

        {/* Botão CTA Pulsando com mais respiro */}
        <div
          style={{
            backgroundColor: briefing.cores.marca,
            color: '#FFFFFF',
            fontFamily,
            fontSize: 40,
            fontWeight: 800,
            padding: '28px 72px',
            borderRadius: 60,
            boxShadow: `0 20px 50px ${briefing.cores.marca}99`,
            transform: `scale(${pulse})`,
            textTransform: 'uppercase',
            letterSpacing: '1.5px',
            marginBottom: 50,
          }}
        >
          {briefing.convite}
        </div>

        {/* Handle @inovarecrm destacado com ícone / tamanho maior */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
            padding: '12px 32px',
            borderRadius: 30,
            border: '1px solid rgba(255, 255, 255, 0.15)',
          }}
        >
          <div style={{fontFamily, fontSize: 32, color: briefing.cores.destaque, fontWeight: 800}}>@</div>
          <div
            style={{
              fontFamily,
              fontSize: 38,
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: '1.5px',
            }}
          >
            inovarecrm
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Componente Principal
const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: '#0F172A'}}>
      {/* Trilha Sonora e Narração */}
      <Audio src={staticFile('narracao.mp3')} volume={1.0} />
      <Audio src={staticFile('trilha.mp3')} volume={0.12} />

      {/* Cenas baseadas exatamente nos tempos do briefing */}
      {briefing.cenas.map((cena) => {
        const startFrame = Math.round(cena.ini * FPS);
        const durationFrames = Math.round((cena.fim - cena.ini) * FPS);

        let Component = CenaPergunta;
        if (cena.tipo === 'dono' && cena.n === 1) Component = CenaDono1;
        if (cena.tipo === 'veo') Component = CenaComoFunciona;
        if (cena.tipo === 'dono' && cena.n === 3) Component = CenaDono2;
        if (cena.tipo === 'cartao') Component = CenaCartaoFinal;

        return (
          <Sequence key={cena.n} from={startFrame} durationInFrames={durationFrames}>
            <Component />
          </Sequence>
        );
      })}

      {/* Legenda Karaokê global sincronizada (exceto no cartão final) */}
      <Karaoke
        palavras={briefing.palavras.filter((w) => w.cena < 4)}
        fontFamily={fontFamily}
        destaque={briefing.cores.marca}
        textoDestaque="#FFFFFF"
        tamanho={48}
        base={320}
        maxLetras={32}
      />
    </AbsoluteFill>
  );
};

export const Raiz: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={MainVideo}
      fps={FPS}
      width={1080}
      height={1920}
      durationInFrames={Math.ceil(briefing.duracao_s * FPS)}
    />
  );
};
