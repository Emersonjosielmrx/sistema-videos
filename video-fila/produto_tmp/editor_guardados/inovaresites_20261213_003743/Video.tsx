import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Composition,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke, PalavraK} from '../../lib/karaoke';
import briefingData from '../../../trabalhos/inovaresites_20261213_003743/public/briefing.json';

const {fontFamily} = loadFont('normal', {
  weights: ['600', '700', '800', '900'],
  subsets: ['latin'],
});

const FPS = 30;
const WIDTH = 1080;
const HEIGHT = 1920;
const DURACAO_S = briefingData.duracao_s;
const TOTAL_FRAMES = Math.ceil(DURACAO_S * FPS);

const COR = {
  marca: briefingData.cores.marca,
  apoio: briefingData.cores.apoio,
  fundoEscuro: briefingData.cores.fundo_escuro,
  destaque: briefingData.cores.destaque,
  textoSobreMarca: briefingData.cores.texto_sobre_marca,
  branco: '#FFFFFF',
  cinzaClaro: '#E4E4E7',
  cardBg: 'rgba(24, 24, 27, 0.92)',
};

const palavrasKaraoke: PalavraK[] = briefingData.palavras
  .filter((w) => w.cena < 4)
  .map((w, idx, arr) => {
    const mudouCena = idx > 0 && w.cena !== arr[idx - 1].cena;
    const proxMudaCena = idx + 1 < arr.length && arr[idx + 1].cena !== w.cena;
    const isLast = idx === arr.length - 1;
    return {
      p: w.p,
      ini: w.ini,
      fim: w.fim,
      quebraAntes: mudouCena,
      quebraApos: proxMudaCena,
      fimBloco: isLast ? 26.85 : undefined,
    };
  });

const BarraProgresso: React.FC = () => {
  const frame = useCurrentFrame();
  const progresso = interpolate(frame, [0, TOTAL_FRAMES], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 152,
        left: 60,
        right: 60,
        height: 8,
        borderRadius: 99,
        background: 'rgba(255, 255, 255, 0.18)',
        overflow: 'hidden',
        zIndex: 100,
      }}
    >
      <div
        style={{
          width: `${progresso}%`,
          height: '100%',
          background: COR.marca,
          borderRadius: 99,
          boxShadow: `0 0 14px ${COR.marca}`,
        }}
      />
    </div>
  );
};

const CheckIcon: React.FC<{size?: number; color?: string}> = ({
  size = 36,
  color = COR.branco,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M5 13L9.5 17.5L19 7"
      stroke={color}
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Cena0Pergunta: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const durFrames = Math.round(5.17 * fps);

  const scaleBg = interpolate(frame, [0, durFrames], [1.02, 1.16], {
    extrapolateRight: 'clamp',
  });
  const panX = interpolate(frame, [0, durFrames], [0, -28], {
    extrapolateRight: 'clamp',
  });

  const tagIn = spring({frame, fps, config: {damping: 14, stiffness: 160}});
  const l1In = spring({
    frame: Math.max(0, frame - Math.round(0.25 * fps)),
    fps,
    config: {damping: 13, stiffness: 150},
  });
  const l2In = spring({
    frame: Math.max(0, frame - Math.round(1.15 * fps)),
    fps,
    config: {damping: 13, stiffness: 150},
  });
  const l3In = spring({
    frame: Math.max(0, frame - Math.round(2.25 * fps)),
    fps,
    config: {damping: 13, stiffness: 150},
  });
  const l4In = spring({
    frame: Math.max(0, frame - Math.round(3.0 * fps)),
    fps,
    config: {damping: 12, stiffness: 170},
  });
  const ganchoIn = spring({
    frame: Math.max(0, frame - Math.round(3.65 * fps)),
    fps,
    config: {damping: 14, stiffness: 140},
  });

  const pulse = 1 + Math.sin(frame * 0.22) * 0.025;
  const exitSlide = interpolate(frame, [durFrames - 10, durFrames], [0, -1080], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        transform: `translateX(${exitSlide}px)`,
        backgroundColor: COR.fundoEscuro,
        overflow: 'hidden',
      }}
    >
      <Img
        src={staticFile('img_0.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scaleBg}) translateX(${panX}px)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(24,24,27,0.82) 0%, rgba(24,24,27,0.72) 50%, rgba(24,24,27,0.90) 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          left: 60,
          top: 260,
          width: 10,
          height: interpolate(frame, [0, 35], [0, 560], {
            extrapolateRight: 'clamp',
          }),
          background: COR.marca,
          borderRadius: 99,
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 245,
          left: 96,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          fontFamily,
        }}
      >
        <div
          style={{
            alignSelf: 'flex-start',
            background: COR.marca,
            color: COR.branco,
            fontSize: 32,
            fontWeight: 800,
            letterSpacing: 1.5,
            padding: '10px 24px',
            borderRadius: 12,
            textTransform: 'uppercase',
            opacity: tagIn,
            transform: `translateY(${(1 - tagIn) * 24}px)`,
          }}
        >
          Pergunta comum
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            marginTop: 10,
          }}
        >
          <div
            style={{
              fontSize: 66,
              fontWeight: 900,
              lineHeight: 1.08,
              color: COR.branco,
              textTransform: 'uppercase',
              opacity: l1In,
              transform: `translateY(${(1 - l1In) * 40}px)`,
              textShadow: '0 6px 24px rgba(0,0,0,0.65)',
            }}
          >
            Por que as pessoas
          </div>

          <div
            style={{
              fontSize: 66,
              fontWeight: 900,
              lineHeight: 1.12,
              color: COR.branco,
              textTransform: 'uppercase',
              opacity: l2In,
              transform: `translateY(${(1 - l2In) * 40}px)`,
              textShadow: '0 6px 24px rgba(0,0,0,0.65)',
            }}
          >
            <span
              style={{
                background: t >= 1.2 ? COR.marca : 'transparent',
                padding: '2px 14px',
                borderRadius: 12,
                color: COR.branco,
              }}
            >
              olham
            </span>{' '}
            meu produto
          </div>

          <div
            style={{
              fontSize: 66,
              fontWeight: 900,
              lineHeight: 1.08,
              color: COR.cinzaClaro,
              textTransform: 'uppercase',
              opacity: l3In,
              transform: `translateY(${(1 - l3In) * 40}px)`,
              textShadow: '0 6px 24px rgba(0,0,0,0.65)',
            }}
          >
            na internet
          </div>

          <div
            style={{
              fontSize: 72,
              fontWeight: 900,
              lineHeight: 1.08,
              color: COR.branco,
              textTransform: 'uppercase',
              opacity: l4In,
              transform: `scale(${0.92 + l4In * 0.08})`,
              transformOrigin: 'left center',
            }}
          >
            <span
              style={{
                background: COR.marca,
                padding: '6px 18px',
                borderRadius: 14,
                display: 'inline-block',
                boxShadow: '0 10px 30px rgba(236,72,153,0.45)',
              }}
            >
              e não compram?
            </span>
          </div>
        </div>

        {t >= 3.6 && (
          <div
            style={{
              marginTop: 48,
              alignSelf: 'flex-start',
              background: COR.cardBg,
              border: `2px solid ${COR.marca}`,
              borderRadius: 20,
              padding: '20px 32px',
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              opacity: ganchoIn,
              transform: `scale(${pulse}) translateY(${(1 - ganchoIn) * 30}px)`,
              boxShadow: '0 16px 36px rgba(0,0,0,0.55)',
            }}
          >
            <div
              style={{
                width: 18,
                height: 18,
                borderRadius: 99,
                background: COR.marca,
                boxShadow: `0 0 14px ${COR.marca}`,
              }}
            />
            <span
              style={{
                fontSize: 38,
                fontWeight: 800,
                color: COR.branco,
              }}
            >
              {briefingData.gancho_tela}
            </span>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const Cena1Dono: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tAbs = 4.82 + frame / fps;
  const durFrames = Math.round((13.0 - 4.82) * fps);

  const scaleVideo = interpolate(frame, [0, durFrames], [1.0, 1.07], {
    extrapolateRight: 'clamp',
  });
  const enterOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const fase2 = tAbs >= 9.2;
  const card1In = spring({
    frame: Math.max(0, frame - Math.round((5.65 - 4.82) * fps)),
    fps,
    config: {damping: 14, stiffness: 150},
  });
  const card2In = spring({
    frame: Math.max(0, frame - Math.round((9.2 - 4.82) * fps)),
    fps,
    config: {damping: 14, stiffness: 160},
  });

  const barraCrescendo = interpolate(tAbs, [5.7, 9.0], [20, 92], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const barraCaindo = interpolate(tAbs, [9.25, 12.6], [88, 18], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        opacity: enterOpacity,
        backgroundColor: COR.fundoEscuro,
        overflow: 'hidden',
      }}
    >
      <OffthreadVideo
        src={staticFile('dono_1.mp4')}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scaleVideo})`,
        }}
      />

      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(24,24,27,0.88) 0%, rgba(24,24,27,0.35) 26%, rgba(24,24,27,0.0) 42%, rgba(24,24,27,0.0) 70%, rgba(24,24,27,0.82) 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 176,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          fontFamily,
        }}
      >
        <div
          style={{
            alignSelf: 'flex-start',
            background: COR.marca,
            color: COR.branco,
            fontSize: 32,
            fontWeight: 800,
            padding: '8px 22px',
            borderRadius: 12,
            textTransform: 'uppercase',
            letterSpacing: 1.2,
          }}
        >
          01 • O problema
        </div>

        {!fase2 ? (
          <div
            style={{
              background: COR.cardBg,
              border: '2px solid rgba(255,255,255,0.16)',
              borderRadius: 22,
              padding: '22px 28px',
              opacity: card1In,
              transform: `translateY(${(1 - card1In) * 20}px)`,
              boxShadow: '0 14px 32px rgba(0,0,0,0.55)',
            }}
          >
            <div
              style={{
                fontSize: 40,
                fontWeight: 800,
                color: COR.branco,
                marginBottom: 14,
              }}
            >
              Muitos acessos ao perfil
            </div>
            <div
              style={{
                width: '100%',
                height: 14,
                borderRadius: 99,
                background: 'rgba(255,255,255,0.16)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${barraCrescendo}%`,
                  height: '100%',
                  background: COR.branco,
                  borderRadius: 99,
                }}
              />
            </div>
          </div>
        ) : (
          <div
            style={{
              background: COR.cardBg,
              border: `2.5px solid ${COR.marca}`,
              borderRadius: 22,
              padding: '22px 28px',
              opacity: card2In,
              transform: `translateY(${(1 - card2In) * 20}px)`,
              boxShadow: '0 14px 36px rgba(236,72,153,0.3)',
            }}
          >
            <div
              style={{
                fontSize: 40,
                fontWeight: 900,
                color: COR.branco,
                marginBottom: 8,
              }}
            >
              {tAbs >= 11.8
                ? 'Falta de explicação clara'
                : 'Iam embora sem comprar'}
            </div>
            <div
              style={{
                width: '100%',
                height: 14,
                borderRadius: 99,
                background: 'rgba(255,255,255,0.16)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${barraCaindo}%`,
                  height: '100%',
                  background: COR.marca,
                  borderRadius: 99,
                }}
              />
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const Cena2ComoFunciona: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tAbs = 12.65 + frame / fps;
  const durFrames = Math.round((20.34 - 12.65) * fps);

  const enterScale = interpolate(frame, [0, 10], [1.08, 1.0], {
    extrapolateRight: 'clamp',
  });
  const enterOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const bgScale = interpolate(frame, [0, durFrames], [1.02, 1.14], {
    extrapolateRight: 'clamp',
  });

  const phoneIn = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: {damping: 14, stiffness: 130},
  });

  const rotateY = interpolate(frame, [0, durFrames], [-18, -4], {
    extrapolateRight: 'clamp',
  });
  const floatY = Math.sin(frame * 0.09) * 10;

  const item1Ativo = tAbs >= 14.85;
  const item2Ativo = tAbs >= 16.05;
  const item3Ativo = tAbs >= 17.5;

  const videoProgress = interpolate(tAbs, [16.1, 20.2], [5, 96], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        opacity: enterOpacity,
        transform: `scale(${enterScale})`,
        backgroundColor: COR.fundoEscuro,
        overflow: 'hidden',
      }}
    >
      <OffthreadVideo
        src={staticFile('video_2.mp4')}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${bgScale})`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(24,24,27,0.85) 0%, rgba(24,24,27,0.68) 50%, rgba(24,24,27,0.88) 100%)',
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
          gap: 12,
          fontFamily,
        }}
      >
        <div
          style={{
            alignSelf: 'flex-start',
            background: COR.marca,
            color: COR.branco,
            fontSize: 32,
            fontWeight: 800,
            padding: '8px 22px',
            borderRadius: 12,
            textTransform: 'uppercase',
            letterSpacing: 1.2,
          }}
        >
          02 • Como funciona
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 295,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          perspective: 1400,
          fontFamily,
        }}
      >
        <div
          style={{
            width: 860,
            background: '#18181B',
            borderRadius: 46,
            border: `4px solid ${COR.marca}`,
            padding: '34px 36px',
            boxShadow: '0 30px 70px rgba(0,0,0,0.75)',
            transform: `translateY(${(1 - phoneIn) * 80 + floatY}px) rotateY(${rotateY}deg)`,
            opacity: phoneIn,
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1.5px solid rgba(255,255,255,0.12)',
              paddingBottom: 18,
            }}
          >
            <div style={{display: 'flex', gap: 10}}>
              <div style={{width: 16, height: 16, borderRadius: 99, background: COR.marca}} />
              <div style={{width: 16, height: 16, borderRadius: 99, background: 'rgba(255,255,255,0.3)'}} />
              <div style={{width: 16, height: 16, borderRadius: 99, background: 'rgba(255,255,255,0.3)'}} />
            </div>
            <div
              style={{
                fontSize: 32,
                fontWeight: 800,
                color: COR.branco,
                textTransform: 'uppercase',
              }}
            >
              Página de vendas pronta
            </div>
          </div>

          <div
            style={{
              background: item1Ativo
                ? 'rgba(236, 72, 153, 0.20)'
                : 'rgba(255,255,255,0.06)',
              border: `2.5px solid ${item1Ativo ? COR.marca : 'rgba(255,255,255,0.12)'}`,
              borderRadius: 24,
              padding: '24px 28px',
              display: 'flex',
              alignItems: 'center',
              gap: 20,
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                background: item1Ativo ? COR.marca : 'rgba(255,255,255,0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <CheckIcon size={34} />
            </div>
            <div style={{fontSize: 38, fontWeight: 800, color: COR.branco}}>
              Comunicação clara
            </div>
          </div>

          <div
            style={{
              background: item2Ativo
                ? 'rgba(236, 72, 153, 0.20)'
                : 'rgba(255,255,255,0.06)',
              border: `2.5px solid ${item2Ativo ? COR.marca : 'rgba(255,255,255,0.12)'}`,
              borderRadius: 24,
              padding: '24px 28px',
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: item2Ativo ? COR.marca : 'rgba(255,255,255,0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <div style={{fontSize: 38, fontWeight: 800, color: COR.branco}}>
                Vídeo demo do produto
              </div>
            </div>
            <div
              style={{
                width: '100%',
                height: 14,
                borderRadius: 99,
                background: 'rgba(255,255,255,0.16)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${videoProgress}%`,
                  height: '100%',
                  background: COR.marca,
                  borderRadius: 99,
                }}
              />
            </div>
          </div>

          <div
            style={{
              background: item3Ativo ? COR.marca : 'rgba(255,255,255,0.08)',
              borderRadius: 22,
              padding: '24px 28px',
              textAlign: 'center',
              fontSize: 38,
              fontWeight: 900,
              color: COR.branco,
              textTransform: 'uppercase',
              letterSpacing: 0.8,
              boxShadow: item3Ativo
                ? '0 12px 30px rgba(236,72,153,0.45)'
                : 'none',
            }}
          >
            Apresentação com total clareza
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Cena3Resultado: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tAbs = 19.99 + frame / fps;
  const durFrames = Math.round((27.32 - 19.99) * fps);

  const enterY = interpolate(frame, [0, 10], [80, 0], {
    extrapolateRight: 'clamp',
  });
  const enterOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const bgScale = interpolate(frame, [0, durFrames], [1.0, 1.16], {
    extrapolateRight: 'clamp',
  });
  const bgPanX = interpolate(frame, [0, durFrames], [-20, 24], {
    extrapolateRight: 'clamp',
  });

  const c1 = spring({
    frame: Math.max(0, frame - Math.round((20.65 - 19.99) * fps)),
    fps,
    config: {damping: 13, stiffness: 150},
  });
  const c2 = spring({
    frame: Math.max(0, frame - Math.round((21.65 - 19.99) * fps)),
    fps,
    config: {damping: 13, stiffness: 150},
  });
  const c3 = spring({
    frame: Math.max(0, frame - Math.round((23.4 - 19.99) * fps)),
    fps,
    config: {damping: 12, stiffness: 160},
  });
  const seloIn = spring({
    frame: Math.max(0, frame - Math.round((25.0 - 19.99) * fps)),
    fps,
    config: {damping: 14, stiffness: 140},
  });

  const pulse = 1 + Math.sin(frame * 0.2) * 0.02;

  const itens = [
    {titulo: 'Estrutura certa', sub: 'Página organizada para vender', anim: c1, destaque: false},
    {titulo: 'Comunicação alinhada', sub: 'Mensagem direta ao cliente', anim: c2, destaque: false},
    {titulo: 'Visita vira cliente', sub: 'Mais clareza na decisão', anim: c3, destaque: true},
  ];

  return (
    <AbsoluteFill
      style={{
        opacity: enterOpacity,
        transform: `translateY(${enterY}px)`,
        backgroundColor: COR.fundoEscuro,
        overflow: 'hidden',
      }}
    >
      <Img
        src={staticFile('img_3.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${bgScale}) translateX(${bgPanX}px)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(24,24,27,0.88) 0%, rgba(24,24,27,0.75) 55%, rgba(24,24,27,0.92) 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 185,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          fontFamily,
        }}
      >
        <div
          style={{
            alignSelf: 'flex-start',
            background: COR.marca,
            color: COR.branco,
            fontSize: 32,
            fontWeight: 800,
            padding: '8px 22px',
            borderRadius: 12,
            textTransform: 'uppercase',
            letterSpacing: 1.2,
          }}
        >
          03 • O resultado
        </div>

        <div
          style={{
            fontSize: 58,
            fontWeight: 900,
            color: COR.branco,
            lineHeight: 1.1,
            textWrap: 'balance',
          }}
        >
          Do acesso à venda
        </div>

        <div style={{display: 'flex', flexDirection: 'column', gap: 22, marginTop: 8}}>
          {itens.map((item, idx) => (
            <div
              key={idx}
              style={{
                background: item.destaque ? COR.marca : COR.cardBg,
                border: item.destaque
                  ? `3px solid ${COR.branco}`
                  : '2px solid rgba(255,255,255,0.16)',
                borderRadius: 26,
                padding: '26px 30px',
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                opacity: item.anim,
                transform: `translateX(${(1 - item.anim) * -80}px) scale(${item.destaque ? pulse : 1})`,
                boxShadow: item.destaque
                  ? '0 18px 42px rgba(236,72,153,0.5)'
                  : '0 14px 32px rgba(0,0,0,0.5)',
              }}
            >
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 18,
                  background: item.destaque
                    ? 'rgba(24,24,27,0.28)'
                    : COR.marca,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <CheckIcon size={38} color={COR.branco} />
              </div>
              <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
                <div
                  style={{
                    fontSize: 40,
                    fontWeight: 900,
                    color: COR.branco,
                    lineHeight: 1.1,
                  }}
                >
                  {item.titulo}
                </div>
                <div
                  style={{
                    fontSize: 32,
                    fontWeight: 600,
                    color: item.destaque ? COR.branco : COR.cinzaClaro,
                  }}
                >
                  {item.sub}
                </div>
              </div>
            </div>
          ))}
        </div>

        {tAbs >= 24.95 && (
          <div
            style={{
              alignSelf: 'center',
              marginTop: 10,
              background: COR.cardBg,
              border: `2px solid ${COR.marca}`,
              borderRadius: 99,
              padding: '14px 36px',
              fontSize: 34,
              fontWeight: 800,
              color: COR.branco,
              opacity: seloIn,
              transform: `scale(${0.9 + seloIn * 0.1})`,
            }}
          >
            Sem complicação
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const Cena4Cartao: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const durFrames = Math.round((30.92 - 26.97) * fps);

  const enterOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const bgScale = interpolate(frame, [0, durFrames], [1.06, 1.22], {
    extrapolateRight: 'clamp',
  });

  const logoIn = spring({frame, fps, config: {damping: 14, stiffness: 130}});
  const btnIn = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: {damping: 12, stiffness: 150},
  });

  const btnPulse = 1 + Math.sin(frame * 0.24) * 0.04;
  const shimmerX = interpolate(frame % 45, [0, 45], [-260, 820]);
  const glowY = interpolate(frame, [0, durFrames], [200, 1400]);

  return (
    <AbsoluteFill
      style={{
        opacity: enterOpacity,
        backgroundColor: COR.fundoEscuro,
        overflow: 'hidden',
      }}
    >
      <Img
        src={staticFile('img_4.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'blur(12px)',
          transform: `scale(${bgScale})`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(236,72,153,0.28) 0%, rgba(24,24,27,0.92) 70%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          left: -200,
          top: glowY,
          width: 1500,
          height: 180,
          background:
            'linear-gradient(90deg, transparent, rgba(236,72,153,0.22), transparent)',
          transform: 'rotate(-16deg)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 380,
          bottom: 380,
          left: 70,
          right: 70,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 38,
          fontFamily,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 16,
            opacity: logoIn,
            transform: `translateY(${(1 - logoIn) * 30}px)`,
          }}
        >
          <div
            style={{
              width: 110,
              height: 10,
              borderRadius: 99,
              background: COR.marca,
            }}
          />
          <div
            style={{
              fontSize: 78,
              fontWeight: 900,
              color: COR.branco,
              letterSpacing: 1.5,
              textTransform: 'uppercase',
            }}
          >
            {briefingData.marca}
          </div>
        </div>

        <div
          style={{
            fontSize: 40,
            fontWeight: 600,
            color: COR.cinzaClaro,
            lineHeight: 1.35,
            maxWidth: 860,
            textWrap: 'balance',
            opacity: logoIn,
          }}
        >
          Página de vendas pronta e vídeo demo para transformar visita em cliente.
        </div>

        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            marginTop: 18,
            background: COR.marca,
            color: COR.branco,
            fontSize: 44,
            fontWeight: 900,
            padding: '28px 64px',
            borderRadius: 99,
            textTransform: 'uppercase',
            letterSpacing: 1.2,
            boxShadow: '0 18px 46px rgba(236,72,153,0.55)',
            opacity: btnIn,
            transform: `scale(${btnPulse})`,
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: shimmerX,
              width: 140,
              height: '100%',
              background:
                'linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent)',
              transform: 'skewX(-20deg)',
            }}
          />
          <span style={{position: 'relative', zIndex: 2}}>
            {briefingData.convite}
          </span>
        </div>

        <div
          style={{
            fontSize: 38,
            fontWeight: 700,
            color: COR.branco,
            opacity: btnIn,
            marginTop: 8,
          }}
        >
          {briefingData.arroba}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const VideoPrincipal: React.FC = () => {
  const {fps} = useVideoConfig();

  const volumeTrilha = (f: number) => {
    const t = f / fps;
    const fadeIn = interpolate(f, [0, 20], [0, 1], {extrapolateRight: 'clamp'});
    const fadeOut = interpolate(f, [TOTAL_FRAMES - 25, TOTAL_FRAMES], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const base = t >= 26.8 ? 0.16 : 0.1;
    return base * fadeIn * fadeOut;
  };

  return (
    <AbsoluteFill style={{backgroundColor: COR.fundoEscuro}}>
      <Audio src={staticFile('narracao.mp3')} />
      <Audio src={staticFile('trilha.mp3')} volume={volumeTrilha} />

      <Sequence from={0} durationInFrames={Math.round(5.17 * FPS)}>
        <Cena0Pergunta />
      </Sequence>

      <Sequence
        from={Math.round(4.82 * FPS)}
        durationInFrames={Math.round((13.0 - 4.82) * FPS)}
      >
        <Cena1Dono />
      </Sequence>

      <Sequence
        from={Math.round(12.65 * FPS)}
        durationInFrames={Math.round((20.34 - 12.65) * FPS)}
      >
        <Cena2ComoFunciona />
      </Sequence>

      <Sequence
        from={Math.round(19.99 * FPS)}
        durationInFrames={Math.round((27.32 - 19.99) * FPS)}
      >
        <Cena3Resultado />
      </Sequence>

      <Sequence
        from={Math.round(26.97 * FPS)}
        durationInFrames={TOTAL_FRAMES - Math.round(26.97 * FPS)}
      >
        <Cena4Cartao />
      </Sequence>

      <BarraProgresso />

      <Karaoke
        palavras={palavrasKaraoke}
        fontFamily={fontFamily}
        destaque={COR.destaque}
        textoDestaque={COR.textoSobreMarca}
        tamanho={46}
        base={360}
      />
    </AbsoluteFill>
  );
};

export const Raiz: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={VideoPrincipal}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      durationInFrames={TOTAL_FRAMES}
    />
  );
};
