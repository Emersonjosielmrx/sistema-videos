import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  Composition,
  staticFile,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke} from '../../lib/karaoke';
import briefing from './briefing.json';

const {fontFamily} = loadFont();

const C0_Fim = 4.93;
const C1_Fim = 12.68;
const C2_Fim = 20.16;
const C3_Fim = 27.92;
const TotalFim = 31.52;

// Cena 0: Pergunta
const Cena0: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  // Ken Burns forte no fundo + luz em movimento para garantir > 4% de mudança entre 20% e 80%
  const zoom = interpolate(t, [0, C0_Fim], [1.0, 1.35], {
    extrapolateRight: 'clamp',
  });
  const panX = interpolate(t, [0, C0_Fim], [35, -75], {
    extrapolateRight: 'clamp',
  });
  const panY = interpolate(t, [0, C0_Fim], [20, -40], {
    extrapolateRight: 'clamp',
  });

  const glowX = interpolate(t, [0, C0_Fim], [15, 85], {
    extrapolateRight: 'clamp',
  });
  const glowY = interpolate(t, [0, C0_Fim], [20, 75], {
    extrapolateRight: 'clamp',
  });

  // Entrada cinética escalonada sincronizada com a fala da cena 0
  const line1Anim = spring({
    frame: frame - 6,
    fps,
    config: {damping: 14, stiffness: 120},
  });
  const line2Anim = spring({
    frame: frame - 26,
    fps,
    config: {damping: 13, stiffness: 120},
  });
  const line3Anim = spring({
    frame: frame - 46,
    fps,
    config: {damping: 14, stiffness: 120},
  });
  const line4Anim = spring({
    frame: frame - 70,
    fps,
    config: {damping: 12, stiffness: 120},
  });

  // Movimento contínuo na segunda metade da cena (2.3s até o fim)
  const underlineWidth = interpolate(t, [2.7, 4.4], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cardScale = interpolate(t, [0.5, C0_Fim], [0.96, 1.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const barWidth = interpolate(t, [0, C0_Fim], [5, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: briefing.cores.fundo_escuro}}>
      {/* Foto de fundo com Ken Burns intenso e boa luminosidade para movimento real */}
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <img
          src={staticFile('img_0.jpg')}
          style={{
            width: '120%',
            height: '120%',
            objectFit: 'cover',
            transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`,
            filter: 'brightness(0.55) contrast(1.15)',
          }}
          alt="Fundo"
        />
      </AbsoluteFill>

      {/* Véu escuro para contraste + luz radial rosa em movimento */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(24,24,27,0.72) 0%, rgba(24,24,27,0.42) 45%, rgba(24,24,27,0.88) 100%)',
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${glowX}% ${glowY}%, rgba(236,72,153,0.45) 0%, transparent 60%)`,
        }}
      />

      {/* Barra de progresso fina no topo */}
      <div
        style={{
          position: 'absolute',
          top: 155,
          left: 60,
          right: 60,
          height: 6,
          background: 'rgba(255,255,255,0.18)',
          borderRadius: 3,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${barWidth}%`,
            height: '100%',
            background: '#EC4899',
            boxShadow: '0 0 14px #EC4899',
          }}
        />
      </div>

      {/* Pergunta principal única e de alto impacto, sem pílulas redundantes */}
      <div
        style={{
          position: 'absolute',
          top: 320,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 24,
          transform: `scale(${cardScale})`,
        }}
      >
        <div
          style={{
            opacity: line1Anim,
            transform: `translateY(${interpolate(line1Anim, [0, 1], [35, 0])}px)`,
            fontFamily,
            fontSize: 64,
            fontWeight: 900,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            lineHeight: 1.12,
            textShadow: '0 6px 24px rgba(0,0,0,0.85)',
          }}
        >
          Cansado de
        </div>

        <div
          style={{
            opacity: line2Anim,
            transform: `scale(${interpolate(line2Anim, [0, 1], [0.8, 1])}) translateY(${interpolate(line2Anim, [0, 1], [30, 0])}px)`,
            background: '#EC4899',
            padding: '14px 44px',
            borderRadius: 24,
            fontFamily,
            fontSize: 72,
            fontWeight: 900,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            boxShadow: '0 14px 40px rgba(236, 72, 153, 0.65)',
          }}
        >
          EXPLICAR
        </div>

        <div
          style={{
            opacity: line3Anim,
            transform: `translateY(${interpolate(line3Anim, [0, 1], [35, 0])}px)`,
            fontFamily,
            fontSize: 64,
            fontWeight: 900,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            lineHeight: 1.12,
            textShadow: '0 6px 24px rgba(0,0,0,0.85)',
          }}
        >
          seu produto
        </div>

        <div
          style={{
            opacity: line4Anim,
            transform: `scale(${interpolate(line4Anim, [0, 1], [0.85, 1])}) translateY(${interpolate(line4Anim, [0, 1], [35, 0])}px)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <div
            style={{
              fontFamily,
              fontSize: 60,
              fontWeight: 900,
              color: '#FFFFFF',
              textTransform: 'uppercase',
              lineHeight: 1.15,
              textShadow: '0 6px 24px rgba(0,0,0,0.9)',
              textWrap: 'balance',
            }}
          >
            toda vez no <span style={{color: '#EC4899'}}>WhatsApp?</span>
          </div>
          <div
            style={{
              width: `${underlineWidth}%`,
              maxWidth: 540,
              height: 8,
              borderRadius: 4,
              background: 'linear-gradient(90deg, #EC4899, #F472B6)',
              boxShadow: '0 0 18px rgba(236, 72, 153, 0.85)',
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 1: Dono (O Problema)
const Cena1: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  // Leve zoom-in dinâmico na entrada + movimento contínuo sutil de câmera
  const entryZoom = spring({
    frame,
    fps,
    config: {damping: 16, stiffness: 90},
  });
  const zoom =
    interpolate(entryZoom, [0, 1], [1.1, 1.02]) +
    interpolate(t, [0, C1_Fim - C0_Fim], [0, 0.05], {
      extrapolateRight: 'clamp',
    });

  const badgeAnim = spring({
    frame: frame - 3,
    fps,
    config: {damping: 12, stiffness: 130},
  });
  const dotPulse = 0.75 + Math.sin(t * 7) * 0.25;

  return (
    <AbsoluteFill style={{backgroundColor: briefing.cores.fundo_escuro}}>
      {/* Vídeo do Dono em Tela Cheia */}
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <OffthreadVideo
          src={staticFile('dono_1.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${zoom})`,
          }}
        />
      </AbsoluteFill>

      {/* Vinheta escura nas pontas para contraste */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(24,24,27,0.75) 0%, transparent 30%, transparent 70%, rgba(24,24,27,0.85) 100%)',
        }}
      />

      {/* Rótulo Superior com Indicador Visual Forte */}
      <div
        style={{
          position: 'absolute',
          top: 160,
          left: 60,
          display: 'flex',
          transform: `scale(${badgeAnim}) translateX(${interpolate(badgeAnim, [0, 1], [-40, 0])}px)`,
          transformOrigin: 'left center',
        }}
      >
        <div
          style={{
            background: '#EC4899',
            border: '2px solid #FFFFFF',
            padding: '12px 28px',
            borderRadius: 22,
            color: '#FFFFFF',
            fontFamily,
            fontSize: 34,
            fontWeight: 900,
            textTransform: 'uppercase',
            letterSpacing: '1px',
            boxShadow: '0 10px 30px rgba(236,72,153,0.55)',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              background: '#FFFFFF',
              opacity: dotPulse,
              display: 'inline-block',
            }}
          />
          O Problema
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 2: Solução (Veo / Card Dinâmico com Tópicos Escalonados)
const Cena2: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const dur = C2_Fim - C1_Fim;

  // Zoom-in contínuo (Ken Burns) mais nítido no vídeo de fundo
  const bgZoom = interpolate(t, [0, dur], [1.0, 1.3], {
    extrapolateRight: 'clamp',
  });
  const bgPanX = interpolate(t, [0, dur], [25, -55], {
    extrapolateRight: 'clamp',
  });
  const bgPanY = interpolate(t, [0, dur], [15, -25], {
    extrapolateRight: 'clamp',
  });

  const floatY = Math.sin(t * 2.5) * 14;
  const cardAnim = spring({
    frame: frame - 5,
    fps,
    config: {damping: 14, stiffness: 110},
  });

  // Tópicos entrando escalonados conforme a locução da cena 2
  const item1Anim = spring({
    frame: frame - 35,
    fps,
    config: {damping: 13, stiffness: 120},
  });
  const item2Anim = spring({
    frame: frame - 95,
    fps,
    config: {damping: 13, stiffness: 120},
  });
  const item3Anim = spring({
    frame: frame - 150,
    fps,
    config: {damping: 13, stiffness: 120},
  });

  const topicos = [
    {anim: item1Anim, titulo: 'Landing page pronta', destaque: false},
    {anim: item2Anim, titulo: 'Vídeo de demonstração', destaque: false},
    {anim: item3Anim, titulo: 'Vende por você', destaque: true},
  ];

  return (
    <AbsoluteFill style={{backgroundColor: briefing.cores.fundo_escuro}}>
      {/* Fundo dinâmico com vídeo em zoom-in contínuo (Ken Burns) */}
      <AbsoluteFill style={{overflow: 'hidden', opacity: 0.58}}>
        <OffthreadVideo
          src={staticFile('video_2.mp4')}
          muted
          style={{
            width: '115%',
            height: '115%',
            objectFit: 'cover',
            transform: `scale(${bgZoom}) translate(${bgPanX}px, ${bgPanY}px)`,
            filter: 'blur(1.5px) brightness(0.7)',
          }}
        />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 70% 50%, rgba(236,72,153,0.28) 0%, transparent 80%)',
        }}
      />

      {/* Rótulo Superior */}
      <div
        style={{
          position: 'absolute',
          top: 160,
          left: 60,
          display: 'flex',
        }}
      >
        <div
          style={{
            background: '#EC4899',
            padding: '10px 26px',
            borderRadius: 20,
            color: '#FFFFFF',
            fontFamily,
            fontSize: 34,
            fontWeight: 900,
            textTransform: 'uppercase',
            boxShadow: '0 6px 20px rgba(236,72,153,0.45)',
          }}
        >
          A Solução
        </div>
      </div>

      {/* Card Centralizado com Tópicos Visuais Grandes e Espaçados */}
      <div
        style={{
          position: 'absolute',
          top: 290,
          left: 60,
          right: 60,
          bottom: 430,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `translateY(${floatY}px) scale(${cardAnim})`,
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 940,
            background: 'rgba(18, 18, 22, 0.94)',
            backdropFilter: 'blur(14px)',
            border: '2.5px solid rgba(236, 72, 153, 0.8)',
            borderRadius: 34,
            padding: '44px 42px',
            boxShadow:
              '0 28px 70px rgba(0,0,0,0.92), 0 0 35px rgba(236, 72, 153, 0.25)',
            display: 'flex',
            flexDirection: 'column',
            gap: 28,
          }}
        >
          <div style={{display: 'flex', justifyContent: 'flex-start'}}>
            <div
              style={{
                background: 'linear-gradient(90deg, #EC4899 0%, #F43F5E 100%)',
                color: '#FFFFFF',
                fontFamily,
                fontSize: 38,
                fontWeight: 900,
                lineHeight: 1.15,
                textTransform: 'uppercase',
                padding: '14px 30px',
                borderRadius: 20,
                letterSpacing: '0.8px',
                boxShadow: '0 10px 30px rgba(236, 72, 153, 0.55)',
              }}
            >
              LANDING PAGE + VÍDEO DEMO
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 22,
            }}
          >
            {topicos.map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 22,
                  background: item.destaque
                    ? 'rgba(236, 72, 153, 0.22)'
                    : 'rgba(255, 255, 255, 0.08)',
                  border: item.destaque
                    ? '2px solid #EC4899'
                    : '1.5px solid rgba(255, 255, 255, 0.16)',
                  borderRadius: 22,
                  padding: '22px 28px',
                  opacity: item.anim,
                  transform: `translateX(${interpolate(item.anim, [0, 1], [-45, 0])}px)`,
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    background: '#EC4899',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 900,
                    flexShrink: 0,
                  }}
                >
                  ✓
                </div>
                <div
                  style={{
                    fontFamily,
                    fontSize: 36,
                    fontWeight: 800,
                    color: '#FFFFFF',
                    lineHeight: 1.2,
                  }}
                >
                  {item.titulo}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 3: Dono (O Resultado)
const Cena3: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const zoom = interpolate(t, [0, C3_Fim - C2_Fim], [1.0, 1.05], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: briefing.cores.fundo_escuro}}>
      {/* Vídeo do Dono em Tela Cheia */}
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <OffthreadVideo
          src={staticFile('dono_3.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${zoom})`,
          }}
        />
      </AbsoluteFill>

      {/* Vinheta escura */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(24,24,27,0.75) 0%, transparent 35%, transparent 65%, rgba(24,24,27,0.9) 100%)',
        }}
      />

      {/* Rótulo Superior */}
      <div
        style={{
          position: 'absolute',
          top: 160,
          left: 60,
          display: 'flex',
        }}
      >
        <div
          style={{
            background: '#18181B',
            border: '2px solid #EC4899',
            padding: '10px 24px',
            borderRadius: 20,
            color: '#FFFFFF',
            fontFamily,
            fontSize: 32,
            fontWeight: 800,
            textTransform: 'uppercase',
            boxShadow: '0 6px 20px rgba(0,0,0,0.6)',
          }}
        >
          O Resultado
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 4: Cartão Final (CTA)
const Cena4: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const pulse = 1 + Math.sin(t * 6) * 0.04;
  const zoom = interpolate(t, [0, TotalFim - C3_Fim], [1.0, 1.06], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: briefing.cores.fundo_escuro}}>
      {/* Fundo Desfocado com Zoom */}
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <img
          src={staticFile('img_4.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${zoom})`,
            filter: 'blur(8px) brightness(0.3)',
          }}
          alt="Fundo Final"
        />
      </AbsoluteFill>

      {/* Véu Escuro da Marca */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(24,24,27,0.7) 0%, rgba(24,24,27,0.95) 100%)',
        }}
      />

      {/* Conteúdo do Cartão Final */}
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 60px',
          textAlign: 'center',
          gap: 36,
        }}
      >
        {/* Logo / Nome da Marca */}
        <div
          style={{
            fontFamily,
            fontSize: 52,
            fontWeight: 900,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            letterSpacing: '2px',
            textShadow: '0 4px 20px rgba(0,0,0,0.8)',
          }}
        >
          {briefing.marca}
        </div>

        {/* Proposta de Valor Resumida */}
        <div
          style={{
            fontFamily,
            fontSize: 36,
            fontWeight: 700,
            color: '#CBD5E1',
            maxWidth: 860,
            lineHeight: 1.35,
          }}
        >
          Página de vendas pronta e vídeo de demonstração para transformar visitas em clientes.
        </div>

        {/* Botão Pulsando CTA com maior destaque tipográfico e brilho */}
        <div
          style={{
            marginTop: 20,
            transform: `scale(${pulse})`,
          }}
        >
          <div
            style={{
              position: 'relative',
              overflow: 'hidden',
              background: 'linear-gradient(135deg, #EC4899 0%, #DB2777 100%)',
              color: '#FFFFFF',
              fontFamily,
              fontSize: 46,
              fontWeight: 900,
              letterSpacing: '1.5px',
              padding: '28px 62px',
              borderRadius: 32,
              textTransform: 'uppercase',
              boxShadow:
                '0 18px 55px rgba(236, 72, 153, 0.8), 0 0 30px rgba(244, 114, 182, 0.65)',
              border: '3px solid rgba(255,255,255,0.65)',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <span>{briefing.convite}</span>
            <span style={{fontSize: 42}}>→</span>
          </div>
        </div>

        {/* @ da Conta com destaque logo abaixo */}
        <div
          style={{
            marginTop: 14,
            background: 'rgba(236, 72, 153, 0.18)',
            border: '2px solid rgba(236, 72, 153, 0.75)',
            padding: '12px 34px',
            borderRadius: 24,
            fontFamily,
            fontSize: 40,
            fontWeight: 900,
            color: '#FFFFFF',
            letterSpacing: '1.5px',
            boxShadow: '0 8px 25px rgba(236, 72, 153, 0.35)',
          }}
        >
          {briefing.arroba}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: briefing.cores.fundo_escuro}}>
      {/* Trilha Sonora e Narração */}
      <Audio src={staticFile('narracao.mp3')} volume={1.0} />
      <Audio src={staticFile('trilha.mp3')} volume={0.15} />

      {/* Sequenciamento das Cenas */}
      <Sequence from={0} durationInFrames={Math.round(C0_Fim * 30)}>
        <Cena0 />
      </Sequence>

      <Sequence
        from={Math.round(C0_Fim * 30)}
        durationInFrames={Math.round((C1_Fim - C0_Fim) * 30)}
      >
        <Cena1 />
      </Sequence>

      <Sequence
        from={Math.round(C1_Fim * 30)}
        durationInFrames={Math.round((C2_Fim - C1_Fim) * 30)}
      >
        <Cena2 />
      </Sequence>

      <Sequence
        from={Math.round(C2_Fim * 30)}
        durationInFrames={Math.round((C3_Fim - C2_Fim) * 30)}
      >
        <Cena3 />
      </Sequence>

      <Sequence
        from={Math.round(C3_Fim * 30)}
        durationInFrames={Math.round((TotalFim - C3_Fim) * 30)}
      >
        <Cena4 />
      </Sequence>

      {/* Legenda Karaokê Pronta (Não exibe na última cena de cartão) */}
      <Karaoke
        palavras={briefing.palavras.filter((w) => w.cena !== 4)}
        fontFamily={fontFamily}
        destaque={briefing.cores.destaque}
        tamanho={46}
        base={415}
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
