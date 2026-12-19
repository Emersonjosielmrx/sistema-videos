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

const {fontFamily} = loadFont();

const COR_MARCA = '#FFA94D';
const COR_APOIO = '#1F2937';

const BRIEFING = {
  gancho_tela: 'Mesmas perguntas o dia todo?',
  arroba: '@sintetizerisada',
  convite: 'CHAME NO DIRECT',
  palavras: [
    { p: 'Cansado', ini: 0.319, fim: 0.809, cena: 0 },
    { p: 'de', ini: 0.821, fim: 0.907, cena: 0 },
    { p: 'responder', ini: 0.92, fim: 1.446, cena: 0 },
    { p: 'sempre', ini: 1.459, fim: 1.839, cena: 0 },
    { p: 'o', ini: 1.851, fim: 1.888, cena: 0 },
    { p: 'mesmo', ini: 1.9, fim: 2.304, cena: 0 },
    { p: 'no', ini: 2.317, fim: 2.415, cena: 0 },
    { p: 'WhatsApp', ini: 2.427, fim: 3.125, cena: 0, quebraApos: true },
    { p: 'Todo', ini: 4.268, fim: 4.748, cena: 1 },
    { p: 'dia', ini: 4.748, fim: 5.048, cena: 1 },
    { p: 'eu', ini: 5.048, fim: 5.388, cena: 1 },
    { p: 'respondia', ini: 5.388, fim: 5.788, cena: 1 },
    { p: 'as', ini: 5.788, fim: 6.088, cena: 1 },
    { p: 'mesmas', ini: 6.088, fim: 6.528, cena: 1 },
    { p: 'perguntas', ini: 6.528, fim: 7.148, cena: 1 },
    { p: 'sobre', ini: 7.148, fim: 7.428, cena: 1 },
    { p: 'tabela', ini: 7.428, fim: 7.848, cena: 1 },
    { p: 'de', ini: 7.848, fim: 8.168, cena: 1 },
    { p: 'preços', ini: 8.168, fim: 8.688, cena: 1 },
    { p: 'e', ini: 8.688, fim: 9.008, cena: 1 },
    { p: 'horários', ini: 9.008, fim: 9.408, cena: 1 },
    { p: 'livres,', ini: 9.408, fim: 9.868, cena: 1 },
    { p: 'e', ini: 10.288, fim: 10.448, cena: 1 },
    { p: 'isso', ini: 10.448, fim: 10.868, cena: 1 },
    { p: 'me', ini: 10.868, fim: 11.168, cena: 1 },
    { p: 'esgotava.', ini: 11.168, fim: 11.848, cena: 1, quebraApos: true },
    { p: 'A', ini: 12.523, fim: 12.621, cena: 2 },
    { p: 'Agenda', ini: 12.633, fim: 13.013, cena: 2 },
    { p: 'IA', ini: 13.025, fim: 14.324, cena: 2 },
    { p: 'assume', ini: 14.349, fim: 14.704, cena: 2 },
    { p: 'o', ini: 14.717, fim: 14.778, cena: 2 },
    { p: 'WhatsApp', ini: 14.79, fim: 15.476, cena: 2 },
    { p: 'responde', ini: 15.709, fim: 16.175, cena: 2 },
    { p: 'preços', ini: 16.187, fim: 16.518, cena: 2 },
    { p: 'e', ini: 16.53, fim: 16.653, cena: 2 },
    { p: 'horários', ini: 16.665, fim: 17.07, cena: 2 },
    { p: 'disponíveis', ini: 17.082, fim: 17.817, cena: 2 },
    { p: 'agenda', ini: 18.038, fim: 18.491, cena: 2 },
    { p: 'e', ini: 18.503, fim: 18.552, cena: 2 },
    { p: 'confirma', ini: 18.565, fim: 19.079, cena: 2 },
    { p: 'sozinha', ini: 19.092, fim: 19.631, cena: 2 },
    { p: 'sem', ini: 19.741, fim: 19.949, cena: 2 },
    { p: 'conflito.', ini: 19.962, fim: 20.574, cena: 2, quebraApos: true },
    { p: 'Hoje', ini: 22.023, fim: 22.366, cena: 3 },
    { p: 'a', ini: 22.378, fim: 22.415, cena: 3 },
    { p: 'IA', ini: 22.427, fim: 23.739, cena: 3 },
    { p: 'atende', ini: 23.775, fim: 24.155, cena: 3 },
    { p: 'meus', ini: 24.168, fim: 24.364, cena: 3 },
    { p: 'clientes', ini: 24.376, fim: 24.829, cena: 3 },
    { p: 'direto', ini: 24.842, fim: 25.271, cena: 3 },
    { p: 'no', ini: 25.283, fim: 25.356, cena: 3 },
    { p: 'WhatsApp', ini: 25.369, fim: 25.981, cena: 3 },
    { p: 'e', ini: 26.239, fim: 26.312, cena: 3 },
    { p: 'eu', ini: 26.325, fim: 26.557, cena: 3 },
    { p: 'uso', ini: 26.57, fim: 26.778, cena: 3 },
    { p: 'meu', ini: 26.79, fim: 26.949, cena: 3 },
    { p: 'tempo', ini: 26.974, fim: 27.305, cena: 3 },
    { p: 'para', ini: 27.317, fim: 27.464, cena: 3 },
    { p: 'atender', ini: 27.476, fim: 27.881, cena: 3 },
    { p: 'com', ini: 27.893, fim: 28.077, cena: 3 },
    { p: 'calma.', ini: 28.089, fim: 28.494, cena: 3, quebraApos: true },
    { p: 'Chame', ini: 29.939, fim: 30.294, cena: 4 },
    { p: 'a', ini: 30.307, fim: 30.368, cena: 4 },
    { p: 'gente', ini: 30.38, fim: 30.711, cena: 4 },
    { p: 'no', ini: 30.723, fim: 30.821, cena: 4 },
    { p: 'direct.', ini: 30.834, fim: 31.459, cena: 4 },
  ],
};

const BarraProgresso: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const progresso = interpolate(frame, [0, durationInFrames], [0, 100]);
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
          width: `${progresso}%`,
          height: '100%',
          background: `linear-gradient(90deg, ${COR_MARCA}, #FFE066)`,
          boxShadow: `0 0 12px ${COR_MARCA}`,
        }}
      />
    </div>
  );
};

const CenaPergunta: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 139], [1, 1.22], {extrapolateRight: 'clamp'});
  const panX = interpolate(frame, [0, 139], [0, -70], {extrapolateRight: 'clamp'});
  const springGancho = spring({frame, fps: 30, config: {damping: 12}});
  const ganchoY = interpolate(springGancho, [0, 1], [-40, 0]);
  const springTitulo = spring({frame: frame - 4, fps: 30, config: {damping: 14}});
  const tituloY = interpolate(springTitulo, [0, 1], [50, 0]);

  const notif1 = spring({frame: frame - 8, fps: 30, config: {damping: 11, stiffness: 180}});
  const notif2 = spring({frame: frame - 26, fps: 30, config: {damping: 11, stiffness: 180}});
  const notifFloat = Math.sin(frame * 0.12) * 6;

  return (
    <AbsoluteFill style={{backgroundColor: '#0B0D13', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${scale}) translateX(${panX}px)`}}>
        <img
          src={staticFile('img_0.jpg')}
          style={{
            width: '1080px',
            height: '1920px',
            objectFit: 'cover',
            filter: 'brightness(0.32) contrast(1.12)',
          }}
          alt=""
        />
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at center, rgba(31,41,55,0.35) 0%, rgba(11,13,19,0.88) 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 165,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          opacity: springGancho,
          transform: `translateY(${ganchoY}px) scale(${interpolate(springGancho, [0, 1], [0.9, 1])})`,
        }}
      >
        <div
          style={{
            background: 'rgba(255, 169, 77, 0.22)',
            border: `3px solid ${COR_MARCA}`,
            padding: '14px 34px',
            borderRadius: 32,
            boxShadow: '0 8px 24px rgba(0,0,0,0.65)',
          }}
        >
          <span
            style={{
              fontFamily,
              color: COR_MARCA,
              fontSize: 32,
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: 1.5,
            }}
          >
            {BRIEFING.gancho_tela}
          </span>
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 310,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          transform: `translateY(${notifFloat}px)`,
        }}
      >
        <div
          style={{
            opacity: notif1,
            transform: `translateX(${interpolate(notif1, [0, 1], [-120, 0])}px) scale(${interpolate(notif1, [0, 1], [0.85, 1])})`,
            background: '#FFFFFF',
            borderLeft: '10px solid #25D366',
            borderRadius: 20,
            padding: '18px 28px',
            boxShadow: '0 14px 36px rgba(0,0,0,0.75)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{fontFamily, color: '#0B0D13', fontSize: 32, fontWeight: 800}}>
            💬 "Qual o valor e tem horário hoje?"
          </div>
          <div
            style={{
              background: '#25D366',
              color: '#FFFFFF',
              fontFamily,
              fontSize: 32,
              fontWeight: 900,
              borderRadius: 999,
              padding: '4px 16px',
            }}
          >
            +1
          </div>
        </div>

        <div
          style={{
            opacity: notif2,
            transform: `translateX(${interpolate(notif2, [0, 1], [120, 0])}px) scale(${interpolate(notif2, [0, 1], [0.85, 1])})`,
            background: '#1F2937',
            border: `3px solid ${COR_MARCA}`,
            borderRadius: 20,
            padding: '18px 28px',
            boxShadow: '0 14px 36px rgba(0,0,0,0.75)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{fontFamily, color: '#FFFFFF', fontSize: 32, fontWeight: 800}}>
            💬 "Manda a tabela de preços?"
          </div>
          <div
            style={{
              background: COR_MARCA,
              color: '#0B0D13',
              fontFamily,
              fontSize: 32,
              fontWeight: 900,
              borderRadius: 999,
              padding: '4px 16px',
            }}
          >
            +1
          </div>
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 670,
          left: 60,
          right: 60,
          textAlign: 'center',
          opacity: springTitulo,
          transform: `translateY(${tituloY}px)`,
        }}
      >
        <h1
          style={{
            fontFamily,
            color: '#FFFFFF',
            fontSize: 66,
            fontWeight: 900,
            lineHeight: 1.2,
            textShadow: '0 10px 30px rgba(0,0,0,0.9)',
            margin: 0,
            textWrap: 'balance',
          }}
        >
          CANSADO DE{' '}
          <span
            style={{
              color: COR_APOIO,
              background: COR_MARCA,
              padding: '2px 16px',
              borderRadius: 12,
              transform: `scale(${interpolate(frame, [0, 69, 139], [1, 1.08, 1])})`,
              display: 'inline-block',
            }}
          >
            RESPONDER
          </span>{' '}
          SEMPRE O MESMO NO WHATSAPP?
        </h1>
      </div>
    </AbsoluteFill>
  );
};

const CenaDono: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 243], [1, 1.05], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: '#0B0D13', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${scale})`}}>
        <OffthreadVideo
          src={staticFile('dono_1.mp4')}
          muted
          style={{
            width: '1080px',
            height: '1920px',
            objectFit: 'cover',
          }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(11,13,19,0.7) 0%, rgba(11,13,19,0.2) 40%, rgba(11,13,19,0.85) 80%)',
        }}
      />

      <div style={{position: 'absolute', top: 140, left: 60}}>
        <div
          style={{
            background: COR_APOIO,
            color: COR_MARCA,
            padding: '8px 24px',
            borderRadius: 20,
            fontFamily,
            fontSize: 28,
            fontWeight: 800,
            border: `1.5px solid ${COR_MARCA}`,
            boxShadow: '0 4px 16px rgba(0,0,0,0.5)',
          }}
        >
          O PROBLEMA
        </div>
      </div>

      <div style={{position: 'absolute', top: 240, left: 60, right: 60, textAlign: 'left'}}>
        <p
          style={{
            fontFamily,
            color: '#FFFFFF',
            fontSize: 44,
            fontWeight: 800,
            textShadow: '0 4px 12px rgba(0,0,0,0.9)',
            margin: 0,
            lineHeight: 1.3,
          }}
        >
          Tabela de preços e horários livres esgotavam o dia.
        </p>
      </div>
    </AbsoluteFill>
  );
};

const CenaVeo: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 295], [1, 1.25], {extrapolateRight: 'clamp'});
  const panX = interpolate(frame, [0, 295], [-40, 40], {extrapolateRight: 'clamp'});

  const pBalao1 = spring({frame: frame - 10, fps: 30, config: {damping: 14}});
  const pBalao2 = spring({frame: frame - 55, fps: 30, config: {damping: 14}});
  const pBalao3 = spring({frame: frame - 100, fps: 30, config: {damping: 14}});

  return (
    <AbsoluteFill style={{backgroundColor: '#0B0D13', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${scale}) translateX(${panX}px)`}}>
        <OffthreadVideo
          src={staticFile('video_2.mp4')}
          muted
          style={{
            width: '1080px',
            height: '1920px',
            objectFit: 'cover',
            filter: 'brightness(0.35)',
          }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle, rgba(31,41,55,0.6) 0%, rgba(11,13,19,0.9) 100%)',
        }}
      />

      <div style={{position: 'absolute', top: 140, left: 60}}>
        <div
          style={{
            background: COR_APOIO,
            color: COR_MARCA,
            padding: '8px 24px',
            borderRadius: 20,
            fontFamily,
            fontSize: 28,
            fontWeight: 800,
            border: `1.5px solid ${COR_MARCA}`,
            boxShadow: '0 4px 16px rgba(0,0,0,0.5)',
          }}
        >
          COMO FUNCIONA
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 260,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          background: 'rgba(15, 23, 42, 0.92)',
          border: '3px solid rgba(255, 255, 255, 0.28)',
          borderRadius: 28,
          padding: '28px 28px',
          boxShadow: '0 20px 50px rgba(0,0,0,0.85)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '2px solid rgba(255,255,255,0.16)',
            paddingBottom: 14,
          }}
        >
          <div style={{fontFamily, color: '#34D399', fontSize: 32, fontWeight: 900}}>
            WhatsApp • Agenda IA
          </div>
          <div
            style={{
              fontFamily,
              color: '#E2E8F0',
              fontSize: 32,
              fontWeight: 700,
              background: 'rgba(255,255,255,0.12)',
              padding: '4px 16px',
              borderRadius: 12,
            }}
          >
            Simulação
          </div>
        </div>

        <div
          style={{
            transform: `translateX(${interpolate(pBalao1, [0, 1], [-80, 0])}px) scale(${interpolate(frame, [0, 147, 295], [1, 1.02, 1])})`,
            opacity: pBalao1,
            background: '#2D3748',
            padding: '22px 28px',
            borderRadius: '22px 22px 22px 6px',
            border: `3px solid ${COR_MARCA}`,
            boxShadow: '0 10px 28px rgba(0,0,0,0.75)',
          }}
        >
          <div style={{fontFamily, color: COR_MARCA, fontSize: 32, fontWeight: 800, marginBottom: 6}}>
            CLIENTE
          </div>
          <div style={{fontFamily, color: '#FFFFFF', fontSize: 34, fontWeight: 800, lineHeight: 1.3}}>
            "Qual o valor e horário livre amanhã?"
          </div>
        </div>

        <div
          style={{
            transform: `translateX(${interpolate(pBalao2, [0, 1], [80, 0])}px)`,
            opacity: pBalao2,
            background: '#064E3B',
            padding: '22px 28px',
            borderRadius: '22px 22px 6px 22px',
            border: '3px solid #34D399',
            boxShadow: '0 10px 28px rgba(0,0,0,0.75)',
          }}
        >
          <div style={{fontFamily, color: '#6EE7B7', fontSize: 32, fontWeight: 800, marginBottom: 6}}>
            AGENDA IA
          </div>
          <div style={{fontFamily, color: '#FFFFFF', fontSize: 34, fontWeight: 800, lineHeight: 1.3}}>
            "Olá! Temos às 14h ou 16h. Posso confirmar?"
          </div>
        </div>

        <div
          style={{
            transform: `translateY(${interpolate(pBalao3, [0, 1], [40, 0])}px) scale(${Math.sin(frame * 0.15) * 0.03 + 1})`,
            opacity: pBalao3,
            background: COR_MARCA,
            padding: '20px 28px',
            borderRadius: 20,
            boxShadow: '0 12px 32px rgba(255,169,77,0.45)',
            textAlign: 'center',
            border: '3px solid #FFFFFF',
          }}
        >
          <div style={{fontFamily, color: '#0B0D13', fontSize: 34, fontWeight: 900}}>
            ✓ AGENDADO E CONFIRMADO SOZINHA
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const CenaImagem: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 248], [1.05, 1.28], {extrapolateRight: 'clamp'});
  const panX = interpolate(frame, [0, 248], [-45, 45], {extrapolateRight: 'clamp'});
  const panY = interpolate(frame, [0, 248], [20, -65], {extrapolateRight: 'clamp'});
  const glowX = interpolate(frame, [0, 248], [-200, 900], {extrapolateRight: 'clamp'});
  const pCheck1 = spring({frame: frame - 10, fps: 30, config: {damping: 13}});
  const pCheck2 = spring({frame: frame - 75, fps: 30, config: {damping: 13}});
  const pCheck3 = spring({frame: frame - 140, fps: 30, config: {damping: 13}});
  const pulseDestaque = Math.sin(frame * 0.14) * 0.03 + 1;

  return (
    <AbsoluteFill style={{backgroundColor: '#0B0D13', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${scale}) translate(${panX}px, ${panY}px)`}}>
        <img
          src={staticFile('img_3.jpg')}
          style={{
            width: '1080px',
            height: '1920px',
            objectFit: 'cover',
            filter: 'brightness(0.5) contrast(1.15)',
          }}
          alt=""
        />
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(11,13,19,0.78) 0%, rgba(31,41,55,0.58) 50%, rgba(11,13,19,0.88) 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 200,
          left: glowX,
          width: 420,
          height: 1100,
          background: 'radial-gradient(circle, rgba(255,169,77,0.22) 0%, rgba(255,169,77,0) 70%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{position: 'absolute', top: 160, left: 60}}>
        <div
          style={{
            background: COR_APOIO,
            color: COR_MARCA,
            padding: '10px 26px',
            borderRadius: 20,
            fontFamily,
            fontSize: 32,
            fontWeight: 800,
            border: `2px solid ${COR_MARCA}`,
            boxShadow: '0 4px 16px rgba(0,0,0,0.5)',
          }}
        >
          O RESULTADO
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 280,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        <div
          style={{
            transform: `translateY(${interpolate(pCheck1, [0, 1], [60, 0])}px) scale(${interpolate(pCheck1, [0, 1], [0.92, 1])})`,
            opacity: pCheck1,
            background: 'rgba(31,41,55,0.95)',
            border: `3px solid ${COR_MARCA}`,
            padding: '24px 28px',
            borderRadius: 22,
            boxShadow: '0 14px 36px rgba(0,0,0,0.8)',
          }}
        >
          <div style={{fontFamily, color: COR_MARCA, fontSize: 32, fontWeight: 900, marginBottom: 8}}>
            ✓ ATENDIMENTO DIRETO
          </div>
          <div style={{fontFamily, color: '#FFFFFF', fontSize: 32, fontWeight: 800, lineHeight: 1.3}}>
            Agenda IA responde tudo o que o cliente precisa.
          </div>
        </div>

        <div
          style={{
            transform: `translateY(${interpolate(pCheck2, [0, 1], [60, 0])}px) scale(${interpolate(pCheck2, [0, 1], [0.92, 1])})`,
            opacity: pCheck2,
            background: 'rgba(31,41,55,0.95)',
            border: `3px solid ${COR_MARCA}`,
            padding: '24px 28px',
            borderRadius: 22,
            boxShadow: '0 14px 36px rgba(0,0,0,0.8)',
          }}
        >
          <div style={{fontFamily, color: COR_MARCA, fontSize: 32, fontWeight: 900, marginBottom: 8}}>
            ✓ TEMPO LIVRE COM CALMA
          </div>
          <div style={{fontFamily, color: '#FFFFFF', fontSize: 32, fontWeight: 800, lineHeight: 1.3}}>
            Foco total no serviço prestado, sem celular vibrando.
          </div>
        </div>

        <div
          style={{
            transform: `translateY(${interpolate(pCheck3, [0, 1], [50, 0])}px) scale(${interpolate(pCheck3, [0, 1], [0.9, 1]) * pulseDestaque})`,
            opacity: pCheck3,
            background: COR_MARCA,
            padding: '22px 28px',
            borderRadius: 22,
            border: '3px solid #FFFFFF',
            boxShadow: '0 14px 38px rgba(255,169,77,0.45)',
            textAlign: 'center',
          }}
        >
          <div style={{fontFamily, color: '#0B0D13', fontSize: 34, fontWeight: 900}}>
            ⚡ MAIS PRODUTIVIDADE NO DIA A DIA
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const CenaCartao: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 120], [1, 1.18], {extrapolateRight: 'clamp'});
  const pulse = Math.sin(frame * 0.22) * 0.08 + 1.02;
  const shimmerX = interpolate(frame % 45, [0, 45], [-260, 720]);

  return (
    <AbsoluteFill style={{backgroundColor: '#0B0D13', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${scale})`}}>
        <img
          src={staticFile('img_4.jpg')}
          style={{
            width: '1080px',
            height: '1920px',
            objectFit: 'cover',
            filter: 'blur(12px) brightness(0.25)',
          }}
          alt=""
        />
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at center, rgba(31,41,55,0.7) 0%, rgba(11,13,19,0.95) 100%)',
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
          padding: 80,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily,
            color: '#FFFFFF',
            fontSize: 72,
            fontWeight: 900,
            letterSpacing: 3,
            marginBottom: 20,
            textShadow: `0 0 30px ${COR_MARCA}`,
          }}
        >
          AGENDA IA
        </div>

        <div
          style={{
            fontFamily,
            color: '#CBD5E1',
            fontSize: 36,
            fontWeight: 700,
            maxWidth: 800,
            lineHeight: 1.4,
            marginBottom: 56,
          }}
        >
          Agendamentos automáticos com IA direto no WhatsApp, sem conflito.
        </div>

        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            transform: `scale(${pulse})`,
            background: `linear-gradient(135deg, ${COR_MARCA} 0%, #FF8C1A 100%)`,
            padding: '32px 68px',
            borderRadius: 44,
            boxShadow: '0 0 55px rgba(255, 169, 77, 0.85), 0 18px 40px rgba(0,0,0,0.7)',
            marginBottom: 48,
            border: '4px solid #FFFFFF',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: shimmerX,
              width: 140,
              background: 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.55) 50%, rgba(255,255,255,0) 100%)',
              transform: 'skewX(-20deg)',
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'relative',
              fontFamily,
              color: '#0B0D13',
              fontSize: 48,
              fontWeight: 900,
              letterSpacing: 2,
            }}
          >
            {BRIEFING.convite} →
          </div>
        </div>

        <div
          style={{
            background: COR_APOIO,
            border: `3px solid ${COR_MARCA}`,
            padding: '16px 40px',
            borderRadius: 30,
            boxShadow: '0 10px 25px rgba(0,0,0,0.8)',
          }}
        >
          <div
            style={{
              fontFamily,
              color: COR_MARCA,
              fontSize: 36,
              fontWeight: 900,
              letterSpacing: 2,
            }}
          >
            {BRIEFING.arroba}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Main: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{backgroundColor: '#0B0D13'}}>
      <Audio src={staticFile('trilha.mp3')} volume={0.12} />
      <Audio src={staticFile('narracao.mp3')} volume={1.0} />

      <BarraProgresso />

      <Sequence from={0} durationInFrames={139}>
        <CenaPergunta />
      </Sequence>

      <Sequence from={128} durationInFrames={244}>
        <CenaDono />
      </Sequence>

      <Sequence from={361} durationInFrames={296}>
        <CenaVeo />
      </Sequence>

      <Sequence from={646} durationInFrames={249}>
        <CenaImagem />
      </Sequence>

      <Sequence from={884} durationInFrames={121}>
        <CenaCartao />
      </Sequence>

      {frame < 884 && (
        <Karaoke
          palavras={BRIEFING.palavras}
          fontFamily={fontFamily}
          destaque={COR_MARCA}
          textoDestaque={COR_APOIO}
          tamanho={48}
          base={360}
        />
      )}
    </AbsoluteFill>
  );
};

export const Raiz: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={Main}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={Math.ceil(33.44 * 30)}
    />
  );
};
