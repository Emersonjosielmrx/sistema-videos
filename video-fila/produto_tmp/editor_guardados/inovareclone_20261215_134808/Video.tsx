import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
  interpolate,
  spring,
} from 'remotion';
import {Audio} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke} from '../../lib/karaoke';

const {fontFamily} = loadFont();

const COR_MARCA = '#8B5CF6';
const COR_BG = '#111827';

const BarraProgresso: React.FC<{duracao: number}> = ({duracao}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const progresso = interpolate(frame, [0, duracao * fps], [0, 100], {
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
        height: 8,
        background: 'rgba(255,255,255,0.15)',
        zIndex: 100,
      }}
    >
      <div
        style={{
          width: `${progresso}%`,
          height: '100%',
          background: `linear-gradient(90deg, ${COR_MARCA}, #C084FC)`,
          boxShadow: `0 0 12px ${COR_MARCA}`,
        }}
      />
    </div>
  );
};

const Cena0: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const zoom = interpolate(t, [0, 4.38], [1, 1.08], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const animBadge = spring({
    frame,
    fps,
    config: {damping: 12},
  });

  return (
    <AbsoluteFill style={{backgroundColor: COR_BG, overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${zoom})`,
          backgroundImage: `url(${staticFile('img_0.jpg')})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.35) contrast(1.1)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(17,24,39,0.8) 0%, rgba(17,24,39,0.4) 50%, rgba(17,24,39,0.9) 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 180,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          opacity: animBadge,
          transform: `translateY(${interpolate(animBadge, [0, 1], [-30, 0])}px)`,
          zIndex: 20,
        }}
      >
        <div
          style={{
            background: 'rgba(139, 92, 246, 0.25)',
            border: `2px solid ${COR_MARCA}`,
            padding: '12px 32px',
            borderRadius: 30,
            backdropFilter: 'blur(10px)',
            boxShadow: '0 8px 32px rgba(139, 92, 246, 0.4)',
          }}
        >
          <span
            style={{
              fontFamily,
              color: '#FFFFFF',
              fontSize: 36,
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: 1.5,
            }}
          >
            Medo de gravar vídeos?
          </span>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 550,
          left: 80,
          right: 80,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          zIndex: 30,
        }}
      >
        <span
          style={{
            fontFamily,
            color: '#FFFFFF',
            fontSize: 64,
            fontWeight: 900,
            lineHeight: 1.2,
            textShadow: '0 4px 20px rgba(0,0,0,0.9)',
          }}
        >
          E se eu não souber{' '}
          <span
            style={{
              background: COR_MARCA,
              padding: '2px 14px',
              borderRadius: 12,
              color: '#FFFFFF',
              boxShadow: `0 0 25px ${COR_MARCA}`,
            }}
          >
            falar direito
          </span>{' '}
          na frente do vídeo?
        </span>
      </div>
    </AbsoluteFill>
  );
};

const Cena1: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const zoomVideo = interpolate(t, [0, 6.2], [1, 1.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: COR_BG, overflow: 'hidden'}}>
      <video
        src={staticFile('dono_1.mp4')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${zoomVideo})`,
          filter: 'brightness(0.9)',
        }}
        muted
        playsInline
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 500,
          background: 'linear-gradient(180deg, rgba(17,24,39,0.9) 0%, rgba(17,24,39,0) 100%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 180,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          zIndex: 30,
        }}
      >
        <div
          style={{
            background: 'rgba(239, 68, 68, 0.25)',
            border: '2px solid #EF4444',
            padding: '8px 24px',
            borderRadius: 20,
            marginBottom: 16,
            backdropFilter: 'blur(8px)',
          }}
        >
          <span
            style={{
              fontFamily,
              color: '#FCA5A5',
              fontSize: 32,
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: 1.2,
            }}
          >
            O Problema
          </span>
        </div>
        <div
          style={{
            background: 'rgba(17, 24, 39, 0.85)',
            border: '1.5px solid rgba(255,255,255,0.15)',
            padding: '20px 32px',
            borderRadius: 24,
            backdropFilter: 'blur(12px)',
            boxShadow: '0 12px 30px rgba(0,0,0,0.7)',
            textAlign: 'center',
          }}
        >
          <span
            style={{
              fontFamily,
              color: '#FFFFFF',
              fontSize: 42,
              fontWeight: 800,
              lineHeight: 1.25,
            }}
          >
            Sem tempo e sem jeito para gravar
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Cena2: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const zoomBg = interpolate(t, [0, 7.5], [1, 1.08], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: COR_BG, overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${zoomBg})`,
          backgroundImage: `url(${staticFile('img_2.jpg')})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.3) contrast(1.1)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(17, 24, 39, 0.75)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 170,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 30,
        }}
      >
        <div
          style={{
            background: 'rgba(139, 92, 246, 0.25)',
            border: `2px solid ${COR_MARCA}`,
            padding: '8px 28px',
            borderRadius: 20,
            backdropFilter: 'blur(8px)',
          }}
        >
          <span
            style={{
              fontFamily,
              color: '#C084FC',
              fontSize: 32,
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: 1.2,
            }}
          >
            Como Funciona
          </span>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 300,
          left: 60,
          right: 60,
          bottom: 380,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 30,
        }}
      >
        <div
          style={{
            width: 920,
            height: '100%',
            background: '#1F2937',
            border: '2px solid rgba(139, 92, 246, 0.4)',
            borderRadius: 36,
            padding: '36px',
            boxShadow: '0 25px 50px rgba(0,0,0,0.8)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 20,
              right: 36,
              background: 'rgba(255,255,255,0.1)',
              padding: '4px 14px',
              borderRadius: 12,
            }}
          >
            <span style={{fontFamily, color: '#9CA3AF', fontSize: 22, fontWeight: 600}}>
              Simulação
            </span>
          </div>

          <div style={{fontFamily, color: '#FFFFFF', fontSize: 28, fontWeight: 700, marginBottom: 20}}>
            💬 Inovare Clone - Atendimento
          </div>

          <div style={{display: 'flex', flexDirection: 'column', gap: 24, justifyContent: 'center', flex: 1}}>
            <div
              style={{
                alignSelf: 'flex-start',
                background: '#374151',
                padding: '22px 28px',
                borderRadius: '24px 24px 24px 4px',
                maxWidth: '80%',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <span style={{fontFamily, color: '#F3F4F6', fontSize: 34, fontWeight: 600, lineHeight: 1.3}}>
                Como faço para aparecer nos vídeos sem precisar gravar?
              </span>
            </div>

            <div
              style={{
                alignSelf: 'flex-end',
                background: COR_MARCA,
                padding: '22px 28px',
                borderRadius: '24px 24px 4px 24px',
                maxWidth: '80%',
                boxShadow: `0 8px 25px rgba(139, 92, 246, 0.5)`,
              }}
            >
              <span style={{fontFamily, color: '#FFFFFF', fontSize: 34, fontWeight: 700, lineHeight: 1.3}}>
                Seu avatar com IA fala em português e faz tudo com posturas automáticas.
              </span>
            </div>

            <div
              style={{
                alignSelf: 'flex-start',
                background: '#374151',
                padding: '22px 28px',
                borderRadius: '24px 24px 24px 4px',
                maxWidth: '80%',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <span style={{fontFamily, color: '#F3F4F6', fontSize: 34, fontWeight: 600, lineHeight: 1.3}}>
                E fica parecendo comigo mesmo?
              </span>
            </div>

            <div
              style={{
                alignSelf: 'flex-end',
                background: COR_MARCA,
                padding: '22px 28px',
                borderRadius: '24px 24px 4px 24px',
                maxWidth: '80%',
                boxShadow: `0 8px 25px rgba(139, 92, 246, 0.5)`,
              }}
            >
              <span style={{fontFamily, color: '#FFFFFF', fontSize: 34, fontWeight: 700, lineHeight: 1.3}}>
                Sim, cem por cento seu e pronto para o uso.
              </span>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Cena3: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const zoomVideo = interpolate(t, [0, 8.18], [1, 1.06], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: COR_BG, overflow: 'hidden'}}>
      <video
        src={staticFile('dono_3.mp4')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${zoomVideo})`,
          filter: 'brightness(0.9)',
        }}
        muted
        playsInline
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 500,
          background: 'linear-gradient(180deg, rgba(17,24,39,0.9) 0%, rgba(17,24,39,0) 100%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 180,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          zIndex: 30,
        }}
      >
        <div
          style={{
            background: 'rgba(16, 185, 129, 0.25)',
            border: '2px solid #10B981',
            padding: '8px 24px',
            borderRadius: 20,
            marginBottom: 16,
            backdropFilter: 'blur(8px)',
          }}
        >
          <span
            style={{
              fontFamily,
              color: '#34D399',
              fontSize: 32,
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: 1.2,
            }}
          >
            O Resultado
          </span>
        </div>
        <div
          style={{
            background: 'rgba(17, 24, 39, 0.85)',
            border: '1.5px solid rgba(255,255,255,0.15)',
            padding: '20px 32px',
            borderRadius: 24,
            backdropFilter: 'blur(12px)',
            boxShadow: '0 12px 30px rgba(0,0,0,0.7)',
            textAlign: 'center',
          }}
        >
          <span
            style={{
              fontFamily,
              color: '#FFFFFF',
              fontSize: 42,
              fontWeight: 800,
              lineHeight: 1.25,
            }}
          >
            Postando todo dia com seu Avatar IA
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Cena4: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const pulse = Math.sin(t * 8) * 0.04 + 1;

  return (
    <AbsoluteFill style={{backgroundColor: COR_BG, overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${staticFile('img_4.jpg')})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(12px) brightness(0.35)',
          transform: 'scale(1.1)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(17, 24, 39, 0.82)',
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
          padding: '80px 60px',
          textAlign: 'center',
          zIndex: 30,
        }}
      >
        <div
          style={{
            background: 'rgba(139, 92, 246, 0.2)',
            border: `2px solid ${COR_MARCA}`,
            padding: '16px 40px',
            borderRadius: 30,
            marginBottom: 36,
            boxShadow: `0 0 40px rgba(139, 92, 246, 0.4)`,
          }}
        >
          <span
            style={{
              fontFamily,
              color: '#FFFFFF',
              fontSize: 48,
              fontWeight: 900,
              letterSpacing: 2,
            }}
          >
            Inovare Clone
          </span>
        </div>

        <span
          style={{
            fontFamily,
            color: '#F3F4F6',
            fontSize: 54,
            fontWeight: 800,
            lineHeight: 1.25,
            marginBottom: 50,
            maxWidth: 900,
            textShadow: '0 4px 20px rgba(0,0,0,0.8)',
          }}
        >
          Tenha seu próprio avatar com IA postando todo dia nas redes.
        </span>

        <div
          style={{
            transform: `scale(${pulse})`,
            background: `linear-gradient(135deg, ${COR_MARCA}, #C084FC)`,
            padding: '28px 60px',
            borderRadius: 36,
            boxShadow: `0 15px 40px rgba(139, 92, 246, 0.7)`,
            marginBottom: 40,
            border: '2px solid rgba(255,255,255,0.3)',
          }}
        >
          <span
            style={{
              fontFamily,
              color: '#FFFFFF',
              fontSize: 46,
              fontWeight: 900,
              textTransform: 'uppercase',
              letterSpacing: 2,
            }}
          >
            Chame no direct
          </span>
        </div>

        <span
          style={{
            fontFamily,
            color: '#9CA3AF',
            fontSize: 36,
            fontWeight: 700,
            letterSpacing: 1.5,
          }}
        >
          @inovareclone
        </span>
      </div>
    </AbsoluteFill>
  );
};

export const Raiz: React.FC = () => {
  const duracao_s = 28.8;
  const fps = 30;

  const palavras = [
    {p: "E", ini: 0.318, fim: 0.402, cena: 0},
    {p: "se", ini: 0.414, fim: 0.51, cena: 0},
    {p: "eu", ini: 0.522, fim: 0.595, cena: 0},
    {p: "não", ini: 0.607, fim: 0.763, cena: 0},
    {p: "souber", ini: 0.775, fim: 1.123, cena: 0},
    {p: "falar", ini: 1.135, fim: 1.472, cena: 0},
    {p: "direito", ini: 1.484, fim: 1.881, cena: 0},
    {p: "na", ini: 1.893, fim: 2.025, cena: 0},
    {p: "frente", ini: 2.037, fim: 2.361, cena: 0},
    {p: "do", ini: 2.373, fim: 2.482, cena: 0},
    {p: "vídeo", ini: 2.494, fim: 2.902, cena: 0, quebraApos: true},
    {p: "Eu", ini: 4.808, fim: 5.348, cena: 1},
    {p: "achava", ini: 5.348, fim: 5.688, cena: 1},
    {p: "que", ini: 5.688, fim: 5.808, cena: 1},
    {p: "não", ini: 5.808, fim: 5.948, cena: 1},
    {p: "levava", ini: 5.948, fim: 6.208, cena: 1},
    {p: "jeito", ini: 6.208, fim: 6.428, cena: 1},
    {p: "para", ini: 6.428, fim: 6.648, cena: 1},
    {p: "falar", ini: 6.648, fim: 6.768, cena: 1},
    {p: "em", ini: 6.768, fim: 6.988, cena: 1},
    {p: "público", ini: 6.988, fim: 7.288, cena: 1},
    {p: "e", ini: 7.828, fim: 8.048, cena: 1},
    {p: "deixava", ini: 8.048, fim: 8.348, cena: 1},
    {p: "a", ini: 8.348, fim: 8.428, cena: 1},
    {p: "empresa", ini: 8.428, fim: 8.788, cena: 1},
    {p: "sem", ini: 8.788, fim: 9.048, cena: 1},
    {p: "vídeos.", ini: 9.048, fim: 9.428, cena: 1, quebraApos: true},
    {p: "O", ini: 10.371, fim: 10.455, cena: 2},
    {p: "avatar", ini: 10.467, fim: 10.912, cena: 2},
    {p: "com", ini: 10.924, fim: 11.068, cena: 2},
    {p: "IA", ini: 11.08, fim: 12.294, cena: 2},
    {p: "fala", ini: 12.306, fim: 12.571, cena: 2},
    {p: "em", ini: 12.583, fim: 12.655, cena: 2},
    {p: "português", ini: 12.667, fim: 13.172, cena: 2},
    {p: "com", ini: 13.184, fim: 13.34, cena: 2},
    {p: "clareza", ini: 13.352, fim: 13.905, cena: 2},
    {p: "e", ini: 13.917, fim: 14.049, cena: 2},
    {p: "usa", ini: 14.061, fim: 14.265, cena: 2},
    {p: "posturas", ini: 14.277, fim: 14.698, cena: 2},
    {p: "automáticas", ini: 14.71, fim: 15.491, cena: 2},
    {p: "para", ini: 15.503, fim: 15.696, cena: 2},
    {p: "você", ini: 15.708, fim: 16.092, cena: 2, quebraApos: true},
    {p: "Agora", ini: 17.876, fim: 18.616, cena: 3},
    {p: "meu", ini: 18.816, fim: 18.856, cena: 3},
    {p: "avatar", ini: 18.856, fim: 19.336, cena: 3},
    {p: "com", ini: 19.336, fim: 19.556, cena: 3},
    {p: "IA", ini: 19.556, fim: 20.036, cena: 3},
    {p: "aparece", ini: 20.036, fim: 20.556, cena: 3},
    {p: "nas", ini: 20.556, fim: 20.816, cena: 3},
    {p: "redes", ini: 20.816, fim: 21.256, cena: 3},
    {p: "com", ini: 21.256, fim: 21.716, cena: 3},
    {p: "fala", ini: 21.716, fim: 21.996, cena: 3},
    {p: "clara", fim: 22.616, ini: 21.996, cena: 3},
    {p: "e", ini: 22.616, fim: 22.836, cena: 3},
    {p: "posturas", ini: 22.836, fim: 23.396, cena: 3},
    {p: "automáticas.", ini: 23.396, fim: 24.176, cena: 3, quebraApos: true},
    {p: "Chame", ini: 25.352, fim: 25.701, cena: 4},
    {p: "a", ini: 25.713, fim: 25.773, cena: 4},
    {p: "gente", ini: 25.785, fim: 26.109, cena: 4},
    {p: "no", ini: 26.121, fim: 26.217, cena: 4},
    {p: "direct", ini: 26.23, fim: 26.843, cena: 4}
  ];

  return (
    <>
      <Audio src={staticFile('narracao.mp3')} />
      <Audio src={staticFile('trilha.mp3')} volume={0.15} />

      <BarraProgresso duracao={duracao_s} />

      <Sequence from={0} durationInFrames={Math.round(4.38 * fps)}>
        <Cena0 />
      </Sequence>
      <Sequence from={Math.round(4.03 * fps)} durationInFrames={Math.round((10.23 - 4.03) * fps)}>
        <Cena1 />
      </Sequence>
      <Sequence from={Math.round(9.88 * fps)} durationInFrames={Math.round((17.38 - 9.88) * fps)}>
        <Cena2 />
      </Sequence>
      <Sequence from={Math.round(17.03 * fps)} durationInFrames={Math.round((25.21 - 17.03) * fps)}>
        <Cena3 />
      </Sequence>
      <Sequence from={Math.round(24.86 * fps)} durationInFrames={Math.round((28.80 - 24.86) * fps)}>
        <Cena4 />
      </Sequence>

      <Karaoke
        palavras={palavras.filter((w) => w.cena < 4)}
        fontFamily={fontFamily}
        destaque={COR_MARCA}
        tamanho={46}
        base={360}
      />
    </>
  );
};
