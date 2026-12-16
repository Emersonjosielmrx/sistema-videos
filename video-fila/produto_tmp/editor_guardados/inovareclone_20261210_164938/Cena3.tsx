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

type Item = {
  titulo: string;
  sub: string;
  tEntrada: number; // relativo a 21.55s
};

const ITENS: Item[] = [
  {
    titulo: 'Vídeo todo dia nas redes',
    sub: 'Presença constante apresentando sua empresa',
    tEntrada: 1.1,
  },
  {
    titulo: 'Movimento contínuo e natural',
    sub: 'Posturas automáticas em toda a fala',
    tEntrada: 2.9,
  },
  {
    titulo: 'Cem por cento seu',
    sub: 'Sua aparência falando em português',
    tEntrada: 4.1,
  },
];

type Props = {
  fontFamily: string;
  duracaoFrames: number;
};

export const Cena3: React.FC<Props> = ({fontFamily, duracaoFrames}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const enter = spring({frame, fps, config: {damping: 15, stiffness: 170}});
  const fadeOut = interpolate(frame, [duracaoFrames - 10, duracaoFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const imgScale = interpolate(frame, [0, duracaoFrames], [1.04, 1.18], {
    extrapolateRight: 'clamp',
  });
  const imgX = interpolate(frame, [0, duracaoFrames], [-18, 22], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: COR_ESCURA, opacity: fadeOut, overflow: 'hidden'}}>
      {/* Fundo texturizado escuro com gradiente da marca */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 80% 15%, rgba(139,92,246,0.28) 0%, rgba(31,41,55,1) 55%)',
        }}
      />

      {/* Conteúdo principal na zona segura (y=175..1310) */}
      <div
        style={{
          position: 'absolute',
          top: 175,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        {/* Rótulo */}
        <div
          style={{
            alignSelf: 'flex-start',
            backgroundColor: COR_MARCA,
            color: '#FFFFFF',
            padding: '10px 24px',
            borderRadius: 999,
            fontFamily,
            fontSize: 32,
            fontWeight: 800,
            textTransform: 'uppercase',
            opacity: enter,
          }}
        >
          03 · O RESULTADO
        </div>

        {/* Foto recortada em janela panorâmica com movimento contínuo */}
        <div
          style={{
            width: '100%',
            height: 360,
            borderRadius: 32,
            overflow: 'hidden',
            border: '3px solid rgba(139,92,246,0.65)',
            boxShadow: '0 18px 40px rgba(0,0,0,0.45)',
            transform: `scale(${interpolate(enter, [0, 1], [0.95, 1])})`,
            opacity: enter,
          }}
        >
          <Img
            src={staticFile('img_3.jpg')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${imgScale}) translateX(${imgX}px)`,
            }}
          />
        </div>

        {/* Título */}
        <div
          style={{
            fontFamily,
            fontSize: 52,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.12,
            textWrap: 'balance',
            opacity: enter,
          }}
        >
          Sua empresa em vídeo todo dia
        </div>

        {/* Checklist de 3 benefícios com ✓ animado na palavra falada */}
        <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
          {ITENS.map((item, idx) => {
            const ativo = t >= item.tEntrada;
            const pop = spring({
              frame: Math.max(0, frame - Math.round(item.tEntrada * fps)),
              fps,
              config: {damping: 14, stiffness: 170},
            });
            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 22,
                  backgroundColor: ativo ? 'rgba(139,92,246,0.18)' : 'rgba(255,255,255,0.05)',
                  border: ativo
                    ? '2px solid #8B5CF6'
                    : '2px solid rgba(255,255,255,0.12)',
                  borderRadius: 24,
                  padding: '22px 26px',
                  transform: ativo
                    ? `translateX(${interpolate(pop, [0, 1], [36, 0])}px)`
                    : 'translateX(0px)',
                  opacity: ativo ? 1 : 0.45,
                }}
              >
                <div
                  style={{
                    width: 58,
                    height: 58,
                    borderRadius: 18,
                    backgroundColor: ativo ? COR_MARCA : 'rgba(255,255,255,0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    transform: `scale(${ativo ? interpolate(pop, [0, 1], [0.6, 1]) : 1})`,
                  }}
                >
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 13L9 17L19 7"
                      stroke="#FFFFFF"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 38,
                      fontWeight: 800,
                      color: '#FFFFFF',
                      lineHeight: 1.15,
                    }}
                  >
                    {item.titulo}
                  </span>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 500,
                      color: '#D1D5DB',
                      lineHeight: 1.2,
                    }}
                  >
                    {item.sub}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
