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
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import briefing from './brief.json';
import {Karaoke} from '../../lib/karaoke';

const {fontFamily} = loadFont();

// Barra de progresso superior
const TopProgressBar: React.FC<{duracao: number}> = ({duracao}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, duracao * 30], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 6,
        background: 'rgba(255, 255, 255, 0.2)',
        zIndex: 100,
      }}
    >
      <div
        style={{
          width: `${progress}%`,
          height: '100%',
          background: briefing.cores.marca,
        }}
      />
    </div>
  );
};

// Cena 0: Pergunta
const Cena0: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const zoom = interpolate(frame, [0, 150], [1.0, 1.08], {
    extrapolateRight: 'clamp',
  });

  const titleSpring = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 100},
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#000', overflow: 'hidden'}}>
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
            filter: 'brightness(0.4)',
          }}
        />
      </div>

      {/* Gancho badge */}
      <div
        style={{
          position: 'absolute',
          top: 100,
          left: 60,
          background: briefing.cores.marca,
          color: briefing.cores.texto_sobre_marca,
          padding: '8px 24px',
          borderRadius: 30,
          fontFamily,
          fontSize: 28,
          fontWeight: 800,
          textTransform: 'uppercase',
          boxShadow: '0 8px 20px rgba(0,0,0,0.5)',
          transform: `scale(${titleSpring})`,
        }}
      >
        {briefing.gancho_tela}
      </div>

      {/* Main question typography */}
      <div
        style={{
          position: 'absolute',
          top: '35%',
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        <div
          style={{
            fontFamily,
            fontSize: 64,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.2,
            textShadow: '0 4px 20px rgba(0,0,0,0.8)',
          }}
        >
          Consigo atender meus clientes{' '}
          <span style={{color: briefing.cores.marca, backgroundColor: 'rgba(31,41,55,0.7)', padding: '2px 10px', borderRadius: 8}}>
            sem parar
          </span>{' '}
          para mexer no celular?
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 1: Dono (O problema)
const Cena1: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 240], [1.0, 1.05], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#000', overflow: 'hidden'}}>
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

      {/* Dark overlay for contrast */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, transparent 40%, transparent 70%, rgba(0,0,0,0.7) 100%)',
        }}
      />

      {/* Rotulo superior */}
      <div
        style={{
          position: 'absolute',
          top: 100,
          left: 60,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: '50%',
            backgroundColor: briefing.cores.marca,
            boxShadow: `0 0 12px ${briefing.cores.marca}`,
          }}
        />
        <span
          style={{
            fontFamily,
            fontSize: 32,
            fontWeight: 800,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            letterSpacing: 2,
            textShadow: '0 2px 10px rgba(0,0,0,0.8)',
          }}
        >
          O problema
        </span>
      </div>
    </AbsoluteFill>
  );
};

// Cena 2: Veo (Como funciona - Chat 3D & Agenda)
const Cena2: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const floatAnim = Math.sin(frame / 15) * 10;
  const slideIn = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 90},
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#1F2937', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, opacity: 0.25}}>
        <OffthreadVideo
          src={staticFile('video_2.mp4')}
          muted
          style={{width: '100%', height: '100%', objectFit: 'cover'}}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          top: 100,
          left: 60,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: '50%',
            backgroundColor: briefing.cores.marca,
            boxShadow: `0 0 12px ${briefing.cores.marca}`,
          }}
        />
        <span
          style={{
            fontFamily,
            fontSize: 32,
            fontWeight: 800,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            letterSpacing: 2,
          }}
        >
          Como funciona
        </span>
      </div>

      {/* Mockup WhatsApp & Agenda Container */}
      <div
        style={{
          position: 'absolute',
          top: '25%',
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 30,
          transform: `translateY(${interpolate(slideIn, [0, 1], [60, 0])}px)`,
          opacity: slideIn,
        }}
      >
        {/* Celular Mockup simulado */}
        <div
          style={{
            width: 480,
            backgroundColor: '#0B0D13',
            borderRadius: 36,
            padding: 24,
            border: '2px solid rgba(255,169,77,0.4)',
            boxShadow: '0 25px 50px rgba(0,0,0,0.8)',
            transform: `translateY(${floatAnim}px) rotate(2deg)`,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: 12}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <div style={{width: 36, height: 36, borderRadius: '50%', background: briefing.cores.marca, display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 900, color: '#111'}}>IA</div>
              <div>
                <div style={{fontFamily, color: '#FFF', fontSize: 18, fontWeight: 700}}>Agenda IA (WhatsApp)</div>
                <div style={{fontFamily, color: '#22c55e', fontSize: 12, fontWeight: 600}}>● Online 24h</div>
              </div>
            </div>
            <span style={{background: 'rgba(255,255,255,0.1)', color: '#AAA', fontSize: 11, padding: '4px 8px', borderRadius: 8}}>Simulação</span>
          </div>

          <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
            <div style={{alignSelf: 'flex-start', background: '#2A2F3C', padding: '12px 16px', borderRadius: '16px 16px 16px 4px', maxWidth: '85%'}}>
              <span style={{fontFamily, color: '#FFF', fontSize: 16}}>Olá! Tem horário livre amanhã às 14h?</span>
            </div>
            <div style={{alignSelf: 'flex-end', background: briefing.cores.marca, padding: '12px 16px', borderRadius: '16px 16px 4px 16px', maxWidth: '85%'}}>
              <span style={{fontFamily, color: '#111', fontSize: 16, fontWeight: 700}}>Horário confirmado às 14:00! Agenda atualizada sem conflitos. ✓</span>
            </div>
          </div>
        </div>

        {/* Inventory / Feature Card */}
        <div
          style={{
            width: '100%',
            backgroundColor: 'rgba(11, 13, 19, 0.85)',
            borderRadius: 24,
            padding: 24,
            border: '1.5px solid rgba(255,169,77,0.3)',
            display: 'flex',
            justifyContent: 'space-around',
            alignItems: 'center',
          }}
        >
          <div style={{textAlign: 'center'}}>
            <div style={{fontFamily, color: briefing.cores.marca, fontSize: 24, fontWeight: 900}}>24h</div>
            <div style={{fontFamily, color: '#AAA', fontSize: 14}}>Atendimento</div>
          </div>
          <div style={{width: 1, height: 40, backgroundColor: 'rgba(255,255,255,0.1)'}} />
          <div style={{textAlign: 'center'}}>
            <div style={{fontFamily, color: briefing.cores.marca, fontSize: 24, fontWeight: 900}}>0 Conflito</div>
            <div style={{fontFamily, color: '#AAA', fontSize: 14}}>Sem Duplicidade</div>
          </div>
          <div style={{width: 1, height: 40, backgroundColor: 'rgba(255,255,255,0.1)'}} />
          <div style={{textAlign: 'center'}}>
            <div style={{fontFamily, color: briefing.cores.marca, fontSize: 24, fontWeight: 900}}>WhatsApp</div>
            <div style={{fontFamily, color: '#AAA', fontSize: 14}}>Direto no Chat</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 3: Dono (O resultado)
const Cena3: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 215], [1.0, 1.06], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#000', overflow: 'hidden'}}>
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
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, transparent 40%, transparent 70%, rgba(0,0,0,0.7) 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 100,
          left: 60,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: '50%',
            backgroundColor: briefing.cores.marca,
            boxShadow: `0 0 12px ${briefing.cores.marca}`,
          }}
        />
        <span
          style={{
            fontFamily,
            fontSize: 32,
            fontWeight: 800,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            letterSpacing: 2,
            textShadow: '0 2px 10px rgba(0,0,0,0.8)',
          }}
        >
          O resultado
        </span>
      </div>
    </AbsoluteFill>
  );
};

// Cena 4: Cartão final
const Cena4: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const pulse = Math.sin(frame / 10) * 0.05 + 1.0;
  const entry = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 100},
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#1F2937', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, filter: 'blur(8px) brightness(0.3)'}}>
        <img src={staticFile('img_4.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(31, 41, 55, 0.85)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: 60,
          textAlign: 'center',
          gap: 32,
          transform: `scale(${entry})`,
        }}
      >
        <div
          style={{
            fontFamily,
            fontSize: 60,
            fontWeight: 900,
            color: briefing.cores.marca,
            textTransform: 'uppercase',
            letterSpacing: 3,
            textShadow: '0 4px 20px rgba(0,0,0,0.8)',
          }}
        >
          {briefing.marca}
        </div>

        <div
          style={{
            fontFamily,
            fontSize: 32,
            fontWeight: 600,
            color: '#FFFFFF',
            maxWidth: 800,
            lineHeight: 1.4,
            textShadow: '0 2px 10px rgba(0,0,0,0.8)',
          }}
        >
          {briefing.fatos[0]} — agendamentos automáticos que trabalham 24h para sua empresa.
        </div>

        <div
          style={{
            backgroundColor: briefing.cores.marca,
            color: briefing.cores.texto_sobre_marca,
            fontFamily,
            fontSize: 36,
            fontWeight: 900,
            padding: '24px 60px',
            borderRadius: 30,
            textTransform: 'uppercase',
            boxShadow: `0 15px 35px rgba(255, 169, 77, 0.4)`,
            transform: `scale(${pulse})`,
            marginTop: 20,
          }}
        >
          {briefing.convite}
        </div>

        <div
          style={{
            fontFamily,
            fontSize: 28,
            fontWeight: 700,
            color: '#CBD5E1',
            marginTop: 10,
          }}
        >
          {briefing.arroba}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Main: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: '#0B0D13', fontFamily}}>
      <Audio src={staticFile('narracao.mp3')} />
      <Audio src={staticFile('trilha.mp3')} volume={0.12} />

      <Sequence from={0} durationInFrames={Math.ceil(briefing.cenas[0].fim * 30)}>
        <Cena0 />
      </Sequence>

      <Sequence
        from={Math.floor(briefing.cenas[1].ini * 30)}
        durationInFrames={Math.ceil((briefing.cenas[1].fim - briefing.cenas[1].ini) * 30)}
      >
        <Cena1 />
      </Sequence>

      <Sequence
        from={Math.floor(briefing.cenas[2].ini * 30)}
        durationInFrames={Math.ceil((briefing.cenas[2].fim - briefing.cenas[2].ini) * 30)}
      >
        <Cena2 />
      </Sequence>

      <Sequence
        from={Math.floor(briefing.cenas[3].ini * 30)}
        durationInFrames={Math.ceil((briefing.cenas[3].fim - briefing.cenas[3].ini) * 30)}
      >
        <Cena3 />
      </Sequence>

      <Sequence
        from={Math.floor(briefing.cenas[4].ini * 30)}
        durationInFrames={Math.ceil((briefing.cenas[4].fim - briefing.cenas[4].ini) * 30)}
      >
        <Cena4 />
      </Sequence>

      {/* Karaokê e Progresso Globais */}
      <Karaoke
        palavras={briefing.palavras as any}
        fontFamily={fontFamily}
        destaque={briefing.cores.marca}
        tamanho={48}
        base={320}
      />
      <TopProgressBar duracao={briefing.duracao_s} />
    </AbsoluteFill>
  );
};
