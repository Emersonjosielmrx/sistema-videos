import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const COR_MARCA = '#8B5CF6';
const COR_ESCURA = '#1F2937';

type Msg = {
  de: 'cliente' | 'empresa';
  texto: string;
  tEntrada: number; // segundos relativos ao início da cena (11.77s)
};

const MENSAGENS: Msg[] = [
  {
    de: 'cliente',
    texto: 'O avatar se mexe mesmo ou fica travado igual a uma foto?',
    tEntrada: 0.4,
  },
  {
    de: 'empresa',
    texto: 'Ele se movimenta com posturas automáticas durante toda a explicação.',
    tEntrada: 2.4,
  },
  {
    de: 'cliente',
    texto: 'E a fala sai em português com a minha aparência?',
    tEntrada: 4.4,
  },
  {
    de: 'empresa',
    texto: 'Sim, é cem por cento seu, falando em português todos os dias.',
    tEntrada: 6.4,
  },
];

type Props = {
  fontFamily: string;
  duracaoFrames: number;
};

export const Cena2: React.FC<Props> = ({fontFamily, duracaoFrames}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const enter = spring({frame, fps, config: {damping: 15, stiffness: 160}});
  const fadeOut = interpolate(frame, [duracaoFrames - 10, duracaoFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Movimento de fundo contínuo
  const bgScale = interpolate(frame, [0, duracaoFrames], [1.06, 1.18], {
    extrapolateRight: 'clamp',
  });
  const bgY = interpolate(frame, [0, duracaoFrames], [15, -25], {
    extrapolateRight: 'clamp',
  });

  // Rotação 3D suave do celular ao longo de toda a cena
  const rotY = interpolate(frame, [0, duracaoFrames], [11, -7], {
    extrapolateRight: 'clamp',
  });
  const phoneY = interpolate(enter, [0, 1], [80, 0]);

  // Scroll suave quando a 4ª mensagem entra para manter tudo visível e inteiro
  const chatScroll = interpolate(t, [5.8, 6.6], [0, -140], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const digitando1 = t >= 1.5 && t < 2.4;
  const digitando2 = t >= 5.5 && t < 6.4;
  const mostrandoDigitando = digitando1 || digitando2;

  return (
    <AbsoluteFill style={{backgroundColor: COR_ESCURA, opacity: fadeOut, overflow: 'hidden'}}>
      <Img
        src={staticFile('img_2.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'blur(8px)',
          transform: `scale(${bgScale}) translateY(${bgY}px)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(17,24,39,0.84) 0%, rgba(17,24,39,0.92) 100%)',
        }}
      />

      {/* Cabeçalho no topo */}
      <div
        style={{
          position: 'absolute',
          top: 175,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enter,
        }}
      >
        <div
          style={{
            backgroundColor: COR_MARCA,
            color: '#FFFFFF',
            padding: '10px 24px',
            borderRadius: 999,
            fontFamily,
            fontSize: 32,
            fontWeight: 800,
            textTransform: 'uppercase',
          }}
        >
          02 · COMO FUNCIONA
        </div>
        <div
          style={{
            backgroundColor: 'rgba(255,255,255,0.12)',
            border: '1.5px solid rgba(255,255,255,0.28)',
            color: '#FFFFFF',
            padding: '10px 22px',
            borderRadius: 999,
            fontFamily,
            fontSize: 32,
            fontWeight: 700,
          }}
        >
          Simulação
        </div>
      </div>

      {/* Celular inclinado em 3D (largura 880px, y=270..1300) */}
      <div
        style={{
          position: 'absolute',
          top: 270,
          left: 100,
          width: 880,
          height: 1030,
          perspective: 1400,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: '#111827',
            borderRadius: 48,
            border: '6px solid #374151',
            boxShadow: '0 30px 70px rgba(0,0,0,0.65)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            transform: `translateY(${phoneY}px) rotateY(${rotY}deg)`,
          }}
        >
          {/* Barra do topo do chat */}
          <div
            style={{
              backgroundColor: COR_ESCURA,
              padding: '24px 30px',
              borderBottom: '2px solid rgba(255,255,255,0.1)',
              display: 'flex',
              alignItems: 'center',
              gap: 18,
            }}
          >
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: '50%',
                backgroundColor: COR_MARCA,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily,
                fontSize: 32,
                fontWeight: 900,
                color: '#FFFFFF',
              }}
            >
              IC
            </div>
            <div style={{display: 'flex', flexDirection: 'column'}}>
              <span
                style={{
                  fontFamily,
                  fontSize: 36,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  lineHeight: 1.1,
                }}
              >
                Inovare Clone
              </span>
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 600,
                  color: '#A78BFA',
                  lineHeight: 1.1,
                }}
              >
                {mostrandoDigitando ? 'digitando...' : 'Avatar IA'}
              </span>
            </div>
          </div>

          {/* Área das mensagens */}
          <div
            style={{
              flex: 1,
              padding: '28px 26px',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 20,
                transform: `translateY(${chatScroll}px)`,
              }}
            >
              {MENSAGENS.map((m, idx) => {
                if (t < m.tEntrada) return null;
                const pop = spring({
                  frame: Math.max(0, frame - Math.round(m.tEntrada * fps)),
                  fps,
                  config: {damping: 14, stiffness: 170},
                });
                const isEmpresa = m.de === 'empresa';
                return (
                  <div
                    key={idx}
                    style={{
                      alignSelf: isEmpresa ? 'flex-end' : 'flex-start',
                      maxWidth: '88%',
                      backgroundColor: isEmpresa ? COR_MARCA : '#374151',
                      color: '#FFFFFF',
                      padding: '20px 26px',
                      borderRadius: 26,
                      borderBottomRightRadius: isEmpresa ? 6 : 26,
                      borderBottomLeftRadius: isEmpresa ? 26 : 6,
                      fontFamily,
                      fontSize: 34,
                      fontWeight: 600,
                      lineHeight: 1.28,
                      transform: `translateY(${interpolate(pop, [0, 1], [24, 0])}px) scale(${interpolate(pop, [0, 1], [0.94, 1])})`,
                      opacity: pop,
                      boxShadow: '0 8px 20px rgba(0,0,0,0.28)',
                    }}
                  >
                    {m.texto}
                  </div>
                );
              })}

              {mostrandoDigitando && (
                <div
                  style={{
                    alignSelf: 'flex-end',
                    backgroundColor: 'rgba(139,92,246,0.35)',
                    border: '2px solid #8B5CF6',
                    color: '#FFFFFF',
                    padding: '16px 26px',
                    borderRadius: 24,
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 700,
                  }}
                >
                  digitando...
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
