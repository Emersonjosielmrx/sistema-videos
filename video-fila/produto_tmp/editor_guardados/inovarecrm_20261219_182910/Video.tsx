import React from 'react';
import {
  AbsoluteFill,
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
import {Karaoke} from './karaoke';
import briefing from './briefing.json';

const {fontFamily} = loadFont();

const ProgressBar: React.FC<{duracao: number}> = ({duracao}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const progress = interpolate(frame, [0, duracao * fps], [0, 100], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 40,
        left: 60,
        right: 60,
        height: 6,
        background: 'rgba(255, 255, 255, 0.2)',
        borderRadius: 3,
        overflow: 'hidden',
        zIndex: 100,
      }}
    >
      <div
        style={{
          width: `${progress}%`,
          height: '100%',
          background: briefing.cores.marca,
          borderRadius: 3,
        }}
      />
    </div>
  );
};

const TopBadge: React.FC<{rotulo: string}> = ({rotulo}) => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 70,
        left: 60,
        display: 'inline-flex',
        alignItems: 'center',
        padding: '8px 20px',
        background: 'rgba(15, 23, 42, 0.85)',
        border: `1.5px solid ${briefing.cores.marca}`,
        borderRadius: 30,
        zIndex: 95,
        boxShadow: '0 8px 20px rgba(0,0,0,0.5)',
      }}
    >
      <span
        style={{
          fontFamily,
          fontSize: 28,
          fontWeight: 800,
          color: '#FFFFFF',
          textTransform: 'uppercase',
          letterSpacing: 1,
        }}
      >
        {rotulo}
      </span>
    </div>
  );
};

const Cena0: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // High zoom + pan movement to ensure high movement (>4%)
  const zoom = interpolate(frame, [0, 5.24 * fps], [1.1, 1.35], {
    extrapolateRight: 'clamp',
  });
  const panX = interpolate(frame, [0, 5.24 * fps], [0, -40], {
    extrapolateRight: 'clamp',
  });

  const springScale = spring({
    frame,
    fps,
    config: {damping: 10, stiffness: 120},
  });

  // Alert pulse and simulated WhatsApp notification pop in first 2 seconds
  const alertTranslateY = interpolate(frame, [0, 15], [-100, 0], {
    extrapolateRight: 'clamp',
  });
  const alertOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{background: '#0F172A', overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          inset: -60,
          transform: `scale(${zoom}) translateX(${panX}px)`,
        }}
      >
        <Img
          src={staticFile('img_0.jpg')}
          style={{width: '100%', height: '100%', objectFit: 'cover'}}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(15,23,42,0.8) 0%, rgba(15,23,42,0.95) 100%)',
          }}
        />
      </div>

      <TopBadge rotulo="INOVARE CRM" />

      {/* Simulated WhatsApp Notification alert in first 2 seconds */}
      <div
        style={{
          position: 'absolute',
          top: 200,
          left: 60,
          right: 60,
          background: 'rgba(15, 23, 42, 0.95)',
          border: `2px solid ${briefing.cores.marca}`,
          borderRadius: 20,
          padding: '20px 24px',
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          boxShadow: '0 15px 35px rgba(0,0,0,0.8)',
          transform: `translateY(${alertTranslateY}px)`,
          opacity: alertOpacity,
          zIndex: 95,
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 24,
            background: '#22C55E',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 24,
            color: '#FFFFFF',
            fontWeight: 900,
            flexShrink: 0,
            boxShadow: '0 0 15px rgba(34, 197, 94, 0.6)',
          }}
        >
          !
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
          <span style={{fontFamily, fontSize: 22, fontWeight: 800, color: '#FFFFFF'}}>
            WhatsApp: 3 conversas sem resposta
          </span>
          <span style={{fontFamily, fontSize: 18, fontWeight: 600, color: '#94A3B8'}}>
            Cliente aguardando retorno há mais de 2h...
          </span>
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 440,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          zIndex: 90,
          transform: `scale(${springScale})`,
        }}
      >
        <div
          style={{
            fontFamily,
            fontSize: 68,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.1,
            textTransform: 'uppercase',
            textShadow: '0 10px 30px rgba(0,0,0,0.8)',
          }}
        >
          CLIENTES <span style={{color: briefing.cores.marca}}>PERDIDOS</span> NO WHATSAPP?
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Cena1: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const zoom = interpolate(frame, [0, (12.99 - 4.89) * fps], [1, 1.08], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{background: '#0F172A', overflow: 'hidden'}}>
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
          style={{width: '100%', height: '100%', objectFit: 'cover'}}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(15,23,42,0.6) 0%, transparent 40%, rgba(15,23,42,0.8) 80%)',
          }}
        />
      </div>

      <TopBadge rotulo="O Problema" />
    </AbsoluteFill>
  );
};

const Cena2: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Ken Burns zoom and dynamic pan on background video/image with slower Ken Burns effect
  const zoom = interpolate(frame, [0, (23.55 - 12.64) * fps], [1.05, 1.2], {
    extrapolateRight: 'clamp',
  });

  const cardScale = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 100},
  });

  // Dynamic zoom in on computer screen / AI automation
  const highlightZoom = interpolate(frame, [0, 45, 120], [1, 1.12, 1.2], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{background: '#0F172A', overflow: 'hidden'}}>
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
            transform: `scale(${highlightZoom})`,
            transformOrigin: '50% 40%',
            filter: 'contrast(1.1) saturate(1.1)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(15,23,42,0.5) 0%, rgba(15,23,42,0.8) 100%)',
          }}
        />
      </div>

      <TopBadge rotulo="Como Funciona" />

      {/* Dynamic productivity & AI automation highlight card */}
      <div
        style={{
          position: 'absolute',
          top: 220,
          left: 60,
          right: 60,
          background: 'rgba(15, 23, 42, 0.92)',
          border: `2.5px solid ${briefing.cores.marca}`,
          borderRadius: 24,
          padding: 32,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          boxShadow: '0 25px 60px rgba(0,0,0,0.85)',
          transform: `scale(${cardScale})`,
          zIndex: 90,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <div
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 900,
              color: briefing.cores.marca,
              textTransform: 'uppercase',
            }}
          >
            IA + CHATWOOT
          </div>
          <div
            style={{
              background: '#22C55E',
              padding: '6px 16px',
              borderRadius: 20,
              fontFamily,
              fontSize: 20,
              fontWeight: 800,
              color: '#FFFFFF',
              boxShadow: '0 0 15px rgba(34, 197, 94, 0.5)',
            }}
          >
            AUTOMAÇÃO ATIVA
          </div>
        </div>
        <div
          style={{
            fontFamily,
            fontSize: 28,
            fontWeight: 700,
            color: '#FFFFFF',
            lineHeight: 1.3,
          }}
        >
          Atendimento organizado em tempo real, sem código e sem complexidade.
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Cena3: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const zoom = interpolate(frame, [0, (30.78 - 23.2) * fps], [1, 1.08], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{background: '#0F172A', overflow: 'hidden'}}>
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
          style={{width: '100%', height: '100%', objectFit: 'cover'}}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(15,23,42,0.6) 0%, transparent 40%, rgba(15,23,42,0.8) 80%)',
          }}
        />
      </div>

      <TopBadge rotulo="O Resultado" />
    </AbsoluteFill>
  );
};

const Cena4: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Subtle pulse on CTA button
  const pulse = Math.sin(frame / 6) * 0.06 + 1;
  const zoomBg = interpolate(frame, [0, (34.37 - 30.43) * fps], [1, 1.1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{background: '#0F172A', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: -40, transform: `scale(${zoomBg})`}}>
        <Img
          src={staticFile('img_4.jpg')}
          style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(12px)'}}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.9)',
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
          padding: '60px 40px',
          textAlign: 'center',
          gap: 36,
          zIndex: 90,
          // Shifted upward to ensure safety above y=1580
          paddingBottom: 220,
        }}
      >
        <div
          style={{
            fontFamily,
            fontSize: 56,
            fontWeight: 900,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            letterSpacing: 2,
            textShadow: '0 10px 30px rgba(0,0,0,0.8)',
          }}
        >
          {briefing.marca}
        </div>

        <div
          style={{
            fontFamily,
            fontSize: 34,
            fontWeight: 700,
            color: '#94A3B8',
            maxWidth: 820,
            lineHeight: 1.4,
          }}
        >
          Atendimento, tickets e histórico de cada cliente em um só lugar.
        </div>

        {/* Unified single clean CTA block with strong pulse */}
        <div
          style={{
            transform: `scale(${pulse})`,
            background: briefing.cores.marca,
            padding: '30px 64px',
            borderRadius: 36,
            boxShadow: `0 20px 50px ${briefing.cores.marca}99`,
            border: '2px solid rgba(255,255,255,0.2)',
          }}
        >
          <span
            style={{
              fontFamily,
              fontSize: 42,
              fontWeight: 900,
              color: '#FFFFFF',
              textTransform: 'uppercase',
              letterSpacing: 1.5,
              textShadow: '0 3px 10px rgba(0,0,0,0.4)',
            }}
          >
            CHAME NO DIRECT
          </span>
        </div>

        <div
          style={{
            fontFamily,
            fontSize: 40,
            fontWeight: 900,
            color: '#38BDF8',
            marginTop: 12,
            textShadow: '0 5px 20px rgba(56,189,248,0.5)',
          }}
        >
          {briefing.arroba}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const VideoMain: React.FC = () => {
  return (
    <AbsoluteFill style={{background: '#0F172A'}}>
      <ProgressBar duracao={briefing.duracao_s} />

      <Sequence from={0} durationInFrames={Math.round(5.24 * 30)}>
        <Cena0 />
      </Sequence>

      <Sequence
        from={Math.round(4.89 * 30)}
        durationInFrames={Math.round((12.99 - 4.89) * 30)}
      >
        <Cena1 />
      </Sequence>

      <Sequence
        from={Math.round(12.64 * 30)}
        durationInFrames={Math.round((23.55 - 12.64) * 30)}
      >
        <Cena2 />
      </Sequence>

      <Sequence
        from={Math.round(23.2 * 30)}
        durationInFrames={Math.round((30.78 - 23.2) * 30)}
      >
        <Cena3 />
      </Sequence>

      <Sequence
        from={Math.round(30.43 * 30)}
        durationInFrames={Math.round((34.37 - 30.43) * 30)}
      >
        <Cena4 />
      </Sequence>

      <Karaoke
        palavras={briefing.palavras}
        fontFamily={fontFamily}
        destaque={briefing.cores.marca}
        tamanho={48}
        base={320}
      />
    </AbsoluteFill>
  );
};

export const Raiz: React.FC = () => {
  const duracaoFrames = Math.ceil(briefing.duracao_s * 30);

  return (
    <Composition
      id="Main"
      component={VideoMain}
      durationInFrames={duracaoFrames}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};

export default Raiz;
