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
import briefing from './briefing.json';
import {Karaoke} from '../../lib/karaoke';

const {fontFamily} = loadFont('normal', {
  weights: ['400', '600', '700', '900'],
});

const Cores = briefing.cores;

// Componente de Fundo Dinâmico com Zoom/Pan intenso (medida de movimento cena 0)
const FundoDinamico: React.FC<{src: string; duracao: number}> = ({src, duracao}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const progress = frame / (duracao * fps);
  const scale = interpolate(progress, [0, 1], [1.0, 1.45]);
  const translateX = interpolate(progress, [0, 1], [0, -50]);
  const translateY = interpolate(progress, [0, 1], [0, -30]);
  const rotate = interpolate(progress, [0, 1], [0, 2]);

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <img
        src={staticFile(src)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale}) translateX(${translateX}px) translateY(${translateY}px) rotate(${rotate}deg)`,
          filter: 'blur(3px) brightness(0.65)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(49,6,15,0.75) 0%, rgba(11,13,19,0.9) 60%, rgba(11,13,19,0.98) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};

// Tarja de Contexto / Badge Superior
const BadgeContexto: React.FC<{texto: string}> = ({texto}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const spr = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 120},
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 130,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 50,
        transform: `scale(${spr})`,
      }}
    >
      <div
        style={{
          background: Cores.marca,
          color: Cores.texto_sobre_marca,
          padding: '10px 28px',
          borderRadius: 30,
          fontFamily,
          fontSize: 28,
          fontWeight: 900,
          letterSpacing: '1px',
          textTransform: 'uppercase',
          boxShadow: '0 8px 25px rgba(225,29,72,0.5)',
          border: '2px solid rgba(255,255,255,0.3)',
        }}
      >
        {texto}
      </div>
    </div>
  );
};

// Cena 0: Pergunta (0.0s - 4.69s) — Fundo imersivo com fila de açaí e elementos animados
const CenaPergunta: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const progress = frame / (4.69 * fps);

  const spr = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 120},
  });

  const floatY = Math.sin(frame * 0.2) * 12;
  const cardScale = interpolate(progress, [0, 1], [0.95, 1.05]);

  return (
    <AbsoluteFill>
      <FundoDinamico src={briefing.cenas[0].foto} duracao={4.69} />
      <BadgeContexto texto={briefing.gancho_tela} />

      {/* Elemento gráfico imersivo simulando balcão / fila de açaí cheia em destaque */}
      <div
        style={{
          position: 'absolute',
          top: 260,
          left: 50,
          right: 50,
          height: 180,
          borderRadius: 24,
          overflow: 'hidden',
          border: `2px solid ${Cores.apoio}`,
          boxShadow: '0 15px 35px rgba(0,0,0,0.8)',
        }}
      >
        <img
          src={staticFile(briefing.cenas[0].foto)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'blur(4px) brightness(0.8)',
            transform: `scale(${1.2 + progress * 0.2})`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(225, 29, 72, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              fontFamily,
              fontSize: 26,
              fontWeight: 900,
              color: '#FFFFFF',
              background: 'rgba(11, 13, 19, 0.85)',
              padding: '8px 20px',
              borderRadius: 20,
              border: `1px solid ${Cores.apoio}`,
              letterSpacing: '1px',
              textTransform: 'uppercase',
            }}
          >
            🔥 Balcão lotado de clientes
          </span>
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 480,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          transform: `scale(${spr * cardScale}) translateY(${floatY}px)`,
        }}
      >
        <div
          style={{
            background: 'rgba(11, 13, 19, 0.92)',
            padding: '35px 30px',
            borderRadius: 32,
            border: `3px solid ${Cores.apoio}`,
            boxShadow: '0 25px 60px rgba(0,0,0,0.95)',
          }}
        >
          <div
            style={{
              fontFamily,
              fontSize: 52,
              fontWeight: 900,
              color: '#FFFFFF',
              lineHeight: 1.2,
              textTransform: 'uppercase',
              textShadow: '0 4px 12px rgba(0,0,0,0.8)',
            }}
          >
            Sua açaiteria lota e o WhatsApp <span style={{color: Cores.apoio}}>não para</span> de apitar?
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 1: Dono (4.34s - 11.84s)
const CenaDono1: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const duracao = 11.84 - 4.34;
  const progress = frame / (duracao * fps);
  const scale = interpolate(progress, [0, 1], [1.0, 1.06]);

  return (
    <AbsoluteFill style={{background: '#0B0D13'}}>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <OffthreadVideo
          src={staticFile(briefing.cenas[1].video!)}
          muted
          style={{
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
            background: 'linear-gradient(180deg, rgba(11,13,19,0.85) 0%, rgba(11,13,19,0.2) 40%, rgba(11,13,19,0.85) 85%)',
          }}
        />
      </div>

      <BadgeContexto texto="O problema" />

      <div
        style={{
          position: 'absolute',
          top: 320,
          left: 60,
          right: 60,
          background: 'rgba(11, 13, 19, 0.85)',
          padding: '24px 30px',
          borderRadius: 24,
          border: `2px solid ${Cores.marca}`,
          textAlign: 'center',
          boxShadow: '0 12px 30px rgba(0,0,0,0.8)',
        }}
      >
        <p
          style={{
            fontFamily,
            fontSize: 38,
            fontWeight: 800,
            color: '#FFFFFF',
            margin: 0,
            lineHeight: 1.3,
          }}
        >
          Largava o balcão para responder no WhatsApp!
        </p>
      </div>
    </AbsoluteFill>
  );
};

// Cena 2: Veo / Como funciona (11.49s - 20.50s) — Simulação avançada de cardápio digital com scroll e IA
const CenaVeo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const duracao = 20.50 - 11.49;
  const progress = frame / (duracao * fps);
  const scale = interpolate(progress, [0, 1], [1.0, 1.08]);
  const scrollY = interpolate(progress, [0, 1], [0, -120]);

  return (
    <AbsoluteFill style={{background: '#0B0D13'}}>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <OffthreadVideo
          src={staticFile(briefing.cenas[2].video!)}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${scale})`,
            filter: 'brightness(0.55)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle, rgba(49,6,15,0.5) 0%, rgba(11,13,19,0.92) 100%)',
          }}
        />
      </div>

      <BadgeContexto texto="Como funciona" />

      {/* Mockup Celular com Scroll Animado e IA */}
      <div
        style={{
          position: 'absolute',
          top: 250,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20,
        }}
      >
        <div
          style={{
            background: 'rgba(255, 255, 255, 0.96)',
            borderRadius: 36,
            padding: '28px 36px',
            width: '100%',
            maxWidth: 940,
            boxShadow: '0 30px 70px rgba(0,0,0,0.9)',
            border: `4px solid ${Cores.apoio}`,
            overflow: 'hidden',
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'between', marginBottom: 18}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <div style={{width: 16, height: 16, borderRadius: '50%', background: Cores.marca}} />
              <span style={{fontFamily, fontSize: 30, fontWeight: 900, color: '#111', textTransform: 'uppercase'}}>
                Cardápio Digital Interativo
              </span>
            </div>
            <span style={{fontFamily, fontSize: 20, fontWeight: 700, background: '#FEF3C7', color: '#92400E', padding: '6px 14px', borderRadius: 12}}>
              📱 Celular do Cliente
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              transform: `translateY(${scrollY}px)`,
              transition: 'transform 0.1s linear',
            }}
          >
            <div style={{background: '#F8FAFC', padding: '18px 22px', borderRadius: 18, borderLeft: `6px solid ${Cores.marca}`, display: 'flex', alignItems: 'center', gap: 16}}>
              <span style={{fontSize: 36}}>🍓</span>
              <div>
                <div style={{fontFamily, fontSize: 28, fontWeight: 800, color: '#1E293B'}}>Açaí Tradicional com Fotos e Complementos</div>
                <div style={{fontFamily, fontSize: 22, fontWeight: 600, color: '#64748B'}}>Leite condensado, morango, granola...</div>
              </div>
            </div>

            <div style={{background: '#FEF3C7', padding: '18px 22px', borderRadius: 18, borderLeft: `6px solid ${Cores.apoio}`, display: 'flex', alignItems: 'center', gap: 16}}>
              <span style={{fontSize: 36}}>🤖</span>
              <div>
                <div style={{fontFamily, fontSize: 28, fontWeight: 800, color: '#78350F'}}>IA Atendendo no WhatsApp</div>
                <div style={{fontFamily, fontSize: 22, fontWeight: 600, color: '#92400E'}}>“O xarope de guaraná tem açúcar?” Responde na hora!</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 3: Dono Resultado (20.15s - 27.13s)
const CenaDono2: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const duracao = 27.13 - 20.15;
  const progress = frame / (duracao * fps);
  const scale = interpolate(progress, [0, 1], [1.0, 1.06]);

  return (
    <AbsoluteFill style={{background: '#0B0D13'}}>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <OffthreadVideo
          src={staticFile(briefing.cenas[3].video!)}
          muted
          style={{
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
            background: 'linear-gradient(180deg, rgba(11,13,19,0.85) 0%, rgba(11,13,19,0.3) 50%, rgba(11,13,19,0.9) 90%)',
          }}
        />
      </div>

      <BadgeContexto texto="O resultado" />

      <div
        style={{
          position: 'absolute',
          top: 300,
          left: 60,
          right: 60,
          background: 'rgba(11, 13, 19, 0.9)',
          padding: '28px 32px',
          borderRadius: 24,
          border: `3px solid ${Cores.apoio}`,
          textAlign: 'center',
          boxShadow: '0 15px 40px rgba(0,0,0,0.85)',
        }}
      >
        <p
          style={{
            fontFamily,
            fontSize: 40,
            fontWeight: 900,
            color: '#FFFFFF',
            margin: 0,
            lineHeight: 1.3,
          }}
        >
          Fila anda e pedido pronto no WhatsApp!
        </p>
      </div>
    </AbsoluteFill>
  );
};

// Cena 4: Cartão Final (26.78s - 30.63s) — CTA agressivo com botão ampliado e seta animada
const CenaCartaoFinal: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const duracao = 30.63 - 26.78;
  const progress = frame / (duracao * fps);
  const scale = interpolate(progress, [0, 1], [1.0, 1.1]);

  const spr = spring({
    frame,
    fps,
    config: {damping: 10, stiffness: 150},
  });

  const arrowOffset = Math.sin(frame * 0.3) * 12;

  return (
    <AbsoluteFill style={{background: Cores.fundo_escuro}}>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <img
          src={staticFile(briefing.cenas[4].foto)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${scale})`,
            filter: 'blur(8px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(49, 6, 15, 0.92)',
          }}
        />
      </div>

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
          gap: 32,
        }}
      >
        <div
          style={{
            transform: `scale(${spr})`,
            background: 'rgba(11, 13, 19, 0.9)',
            padding: '45px 40px',
            borderRadius: 36,
            border: `3px solid ${Cores.apoio}`,
            boxShadow: '0 30px 80px rgba(0,0,0,0.95)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 26,
            width: '100%',
          }}
        >
          <div
            style={{
              fontFamily,
              fontSize: 52,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '1px',
              textTransform: 'uppercase',
            }}
          >
            {briefing.marca}
          </div>

          <div
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 700,
              color: '#E2E8F0',
              lineHeight: 1.4,
              maxWidth: 800,
            }}
          >
            Cardápio digital com pedido no WhatsApp e atendimento com IA.
          </div>

          {/* Botão de CTA altamente agressivo e destacado com ícone animado */}
          <div
            style={{
              background: `linear-gradient(135deg, ${Cores.marca} 0%, #BE123C 100%)`,
              color: Cores.texto_sobre_marca,
              padding: '28px 55px',
              borderRadius: 32,
              fontFamily,
              fontSize: 44,
              fontWeight: 900,
              textTransform: 'uppercase',
              boxShadow: '0 18px 45px rgba(225,29,72,0.7)',
              border: `3px solid ${Cores.apoio}`,
              transform: `scale(${1 + Math.sin(frame * 0.2) * 0.06})`,
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              cursor: 'pointer',
            }}
          >
            <span>{briefing.convite}</span>
            <span style={{transform: `translateX(${arrowOffset}px)`, fontSize: 48, color: Cores.apoio}}>👉</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Componente Principal Raiz
const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{background: '#0B0D13'}}>
      {/* Trilha Sonora e Narração */}
      <Audio src={staticFile('trilha.mp3')} volume={0.12} />
      <Audio src={staticFile('narracao.mp3')} volume={1.0} />

      {/* Sequenciamento exato das Cenas */}
      <Sequence from={Math.round(briefing.cenas[0].ini * 30)} durationInFrames={Math.round((briefing.cenas[0].fim - briefing.cenas[0].ini) * 30)}>
        <CenaPergunta />
      </Sequence>

      <Sequence from={Math.round(briefing.cenas[1].ini * 30)} durationInFrames={Math.round((briefing.cenas[1].fim - briefing.cenas[1].ini) * 30)}>
        <CenaDono1 />
      </Sequence>

      <Sequence from={Math.round(briefing.cenas[2].ini * 30)} durationInFrames={Math.round((briefing.cenas[2].fim - briefing.cenas[2].ini) * 30)}>
        <CenaVeo />
      </Sequence>

      <Sequence from={Math.round(briefing.cenas[3].ini * 30)} durationInFrames={Math.round((briefing.cenas[3].fim - briefing.cenas[3].ini) * 30)}>
        <CenaDono2 />
      </Sequence>

      <Sequence from={Math.round(briefing.cenas[4].ini * 30)} durationInFrames={Math.round((briefing.cenas[4].fim - briefing.cenas[4].ini) * 30)}>
        <CenaCartaoFinal />
      </Sequence>

      {/* Legenda Karaokê pronta do framework (ativa em todas as cenas exceto cartão final) */}
      <Karaoke
        palavras={briefing.palavras}
        fontFamily={fontFamily}
        destaque={Cores.apoio}
        textoDestaque="#111111"
        tamanho={46}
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
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={Math.ceil(briefing.duracao_s * 30)}
    />
  );
};
