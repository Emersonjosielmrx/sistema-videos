import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
  OffthreadVideo,
  Img,
  interpolate,
  Audio,
  Composition,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke} from '../../lib/karaoke';
import briefing from '../../../trabalhos/inovaresites_20261214_145828/public/briefing.json';

const {fontFamily} = loadFont();

const COR_MARCA = briefing.cores.marca; // '#EC4899'
const COR_APOIO = briefing.cores.apoio; // '#18181B'

// Cena 0: Pergunta (0.0s - 5.36s)
const CenaPergunta: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  // Zoom/pan maior no fundo (entre 1.05 e 1.35) e elementos entrando ao longo de toda a cena
  const scale = interpolate(t, [0, 5.36], [1.05, 1.35], {extrapolateRight: 'clamp'});
  const opacity = interpolate(t, [0, 0.3], [0, 1], {extrapolateRight: 'clamp'});
  const panX = interpolate(t, [0, 5.36], [0, -35], {extrapolateRight: 'clamp'});
  const panY = interpolate(t, [0, 5.36], [0, 25], {extrapolateRight: 'clamp'});

  // Rosto do apresentador com zoom-in sutil / movimento logo no frame 0 e contraste mais forte no gancho
  const introZoom = interpolate(t, [0, 0.6], [0.95, 1.0], {extrapolateRight: 'clamp'});
  const introSlide = interpolate(t, [0, 0.6], [-30, 0], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{opacity}}>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <Img
          src={staticFile('img_0.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${scale * introZoom}) translate(${panX}px, ${panY}px)`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(24,24,27,0.70) 0%, rgba(24,24,27,0.92) 100%)',
          }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          top: 190,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          transform: `translateY(${introSlide}px)`,
        }}
      >
        <div
          style={{
            backgroundColor: '#FF007F',
            border: '3px solid #FFFFFF',
            padding: '14px 36px',
            borderRadius: 30,
            color: '#FFFFFF',
            fontSize: 36,
            fontWeight: 900,
            textTransform: 'uppercase',
            letterSpacing: '1.5px',
            marginBottom: 25,
            boxShadow: '0 12px 30px rgba(255,0,127,0.6)',
            transform: `scale(${1 + Math.sin(t * 8) * 0.04})`,
          }}
        >
          {briefing.gancho_tela}
        </div>

        <h1
          style={{
            fontFamily,
            color: '#FFFFFF',
            fontSize: 62,
            fontWeight: 900,
            lineHeight: 1.15,
            textTransform: 'uppercase',
            textShadow: '0 6px 20px rgba(0,0,0,0.9)',
            margin: 0,
          }}
        >
          Perdendo <span style={{color: '#FF007F', textShadow: '0 0 20px rgba(255,0,127,0.8)'}}>cliente</span> em conversas longas?
        </h1>
      </div>
    </AbsoluteFill>
  );
};

// Cena 1: O Problema (5.01s - 12.7s)
const CenaProblema: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = (frame / fps) - 5.01;
  const dur = 12.7 - 5.01;

  // Zoom/pan maior no fundo (entre 1.0 e 1.35) e movimento contínuo ao longo de toda a cena
  const scale = interpolate(t, [0, dur], [1.0, 1.35], {extrapolateRight: 'clamp'});
  const translateX = interpolate(t, [0, dur], [0, -50], {extrapolateRight: 'clamp'});
  const translateY = interpolate(t, [0, dur], [0, 30], {extrapolateRight: 'clamp'});

  const fadeTitle = interpolate(t, [0, 0.4], [0, 1], {extrapolateRight: 'clamp'});
  const slideTitle = interpolate(t, [0, 0.4], [-40, 0], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <Img
          src={staticFile('img_1.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${scale}) translate(${translateX}px, ${translateY}px)`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(24,24,27,0.85) 0%, rgba(24,24,27,0.95) 100%)',
          }}
        />
      </div>

      <div style={{position: 'absolute', top: 180, left: 60, right: 60, opacity: fadeTitle, transform: `translateY(${slideTitle}px)`}}>
        <div
          style={{
            display: 'inline-block',
            backgroundColor: COR_MARCA,
            color: '#FFFFFF',
            padding: '10px 24px',
            borderRadius: 16,
            fontSize: 32,
            fontWeight: 800,
            textTransform: 'uppercase',
            marginBottom: 24,
            boxShadow: '0 6px 20px rgba(236,72,153,0.4)',
          }}
        >
          {briefing.cenas[1].rotulo}
        </div>

        <div
          style={{
            backgroundColor: 'rgba(24, 24, 27, 0.9)',
            border: '1.5px solid rgba(255, 255, 255, 0.15)',
            borderRadius: 24,
            padding: 32,
            boxShadow: '0 15px 40px rgba(0,0,0,0.7)',
            transform: `scale(${interpolate(t, [0, dur], [0.98, 1.02], {extrapolateRight: 'clamp'})})`,
          }}
        >
          <p
            style={{
              fontFamily,
              color: '#FFFFFF',
              fontSize: 42,
              fontWeight: 800,
              lineHeight: 1.3,
              margin: 0,
            }}
          >
            Horas explicando o produto no WhatsApp e vendas que <span style={{color: COR_MARCA}}>nunca fecham</span>.
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 2: Como Funciona (12.35s - 19.8s)
const CenaComoFunciona: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = (frame / fps) - 12.35;
  const dur = 19.8 - 12.35;

  // Efeito de slide / zoom suave na entrada da demonstração e cards numerados
  const entrySlide = interpolate(t, [0, 0.4], [80, 0], {extrapolateRight: 'clamp'});
  const opacity = interpolate(t, [0, 0.3], [0, 1], {extrapolateRight: 'clamp'});
  const scale = interpolate(t, [0, dur], [1.0, 1.2], {extrapolateRight: 'clamp'});
  const panX = interpolate(t, [0, dur], [0, -30], {extrapolateRight: 'clamp'});

  // Cards staggered entrada lateral
  const card1Slide = interpolate(t, [0.1, 0.5], [-60, 0], {extrapolateRight: 'clamp'});
  const card2Slide = interpolate(t, [0.3, 0.7], [60, 0], {extrapolateRight: 'clamp'});
  const card1Opacity = interpolate(t, [0.1, 0.4], [0, 1], {extrapolateRight: 'clamp'});
  const card2Opacity = interpolate(t, [0.3, 0.6], [0, 1], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{opacity}}>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <OffthreadVideo
          src={staticFile('video_2.mp4')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${scale}) translateX(${panX}px)`,
          }}
          muted
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(24, 24, 27, 0.60)',
          }}
        />
      </div>

      <div style={{position: 'absolute', top: 150, left: 60, right: 60, transform: `translateY(${entrySlide}px)`}}>
        <div
          style={{
            display: 'inline-block',
            backgroundColor: COR_MARCA,
            color: '#FFFFFF',
            padding: '10px 24px',
            borderRadius: 16,
            fontSize: 30,
            fontWeight: 800,
            textTransform: 'uppercase',
            marginBottom: 20,
            boxShadow: '0 6px 20px rgba(236,72,153,0.4)',
          }}
        >
          {briefing.cenas[2].rotulo}
        </div>

        <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
          {/* Pílula 1: Landing Page Pronta */}
          <div
            style={{
              backgroundColor: 'rgba(24, 24, 27, 0.9)',
              border: `2.5px solid ${COR_MARCA}`,
              borderRadius: 18,
              padding: '20px 24px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.8)',
              opacity: card1Opacity,
              transform: `translateX(${card1Slide}px)`,
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <div
              style={{
                backgroundColor: COR_MARCA,
                color: '#FFFFFF',
                width: 44,
                height: 44,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 24,
                fontWeight: 900,
                flexShrink: 0,
                boxShadow: '0 4px 15px rgba(236,72,153,0.5)',
              }}
            >
              01
            </div>
            <div>
              <div style={{color: COR_MARCA, fontSize: 24, fontWeight: 900, textTransform: 'uppercase', marginBottom: 2}}>Landing Page Pronta</div>
              <div style={{color: '#FFFFFF', fontSize: 28, fontWeight: 800, lineHeight: 1.15}}>
                Apresenta o seu produto perfeitamente.
              </div>
            </div>
          </div>

          {/* Pílula 2: Vídeo Demo */}
          <div
            style={{
              backgroundColor: 'rgba(24, 24, 27, 0.9)',
              border: `2.5px solid ${COR_MARCA}`,
              borderRadius: 18,
              padding: '20px 24px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.8)',
              opacity: card2Opacity,
              transform: `translateX(${card2Slide}px)`,
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <div
              style={{
                backgroundColor: COR_MARCA,
                color: '#FFFFFF',
                width: 44,
                height: 44,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 24,
                fontWeight: 900,
                flexShrink: 0,
                boxShadow: '0 4px 15px rgba(236,72,153,0.5)',
              }}
            >
              02
            </div>
            <div>
              <div style={{color: COR_MARCA, fontSize: 24, fontWeight: 900, textTransform: 'uppercase', marginBottom: 2}}>Vídeo Demo</div>
              <div style={{color: '#FFFFFF', fontSize: 28, fontWeight: 800, lineHeight: 1.15}}>
                Mostra tudo antes da pessoa chamar.
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 3: O Resultado (19.45s - 27.64s)
const CenaResultado: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = (frame / fps) - 19.45;
  const scale = interpolate(t, [0, 8.19], [1.0, 1.08], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: COR_APOIO}}>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <OffthreadVideo
          src={staticFile('dono_3.mp4')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${scale})`,
          }}
          muted
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(24,24,27,0.8) 0%, rgba(24,24,27,0.2) 50%, rgba(24,24,27,0.85) 100%)',
          }}
        />
      </div>

      <div style={{position: 'absolute', top: 180, left: 60, right: 60}}>
        <div
          style={{
            display: 'inline-block',
            backgroundColor: COR_MARCA,
            color: '#FFFFFF',
            padding: '10px 24px',
            borderRadius: 16,
            fontSize: 32,
            fontWeight: 800,
            textTransform: 'uppercase',
            marginBottom: 20,
            boxShadow: '0 6px 20px rgba(236,72,153,0.4)',
          }}
        >
          {briefing.cenas[3].rotulo}
        </div>

        <h2
          style={{
            fontFamily,
            color: '#FFFFFF',
            fontSize: 44,
            fontWeight: 900,
            lineHeight: 1.2,
            textTransform: 'uppercase',
            textShadow: '0 4px 12px rgba(0,0,0,0.9)',
            margin: 0,
          }}
        >
          Cliente chega ao WhatsApp <span style={{color: COR_MARCA}}>pronto para fechar</span>.
        </h2>
      </div>
    </AbsoluteFill>
  );
};

// Cena 4: Cartão Final (27.29s - 31.23s)
const CenaCartao: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const scalePulse = 1 + Math.sin(t * 8) * 0.04;
  const glowPulse = Math.sin(t * 6) * 15 + 25;

  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <Img
          src={staticFile('img_4.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'blur(8px) brightness(0.4)',
            transform: `scale(${1 + t * 0.02})`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle, rgba(236,72,153,0.25) 0%, rgba(24,24,27,0.9) 100%)',
          }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          top: 220,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontSize: 48,
            fontWeight: 900,
            color: COR_MARCA,
            textTransform: 'uppercase',
            letterSpacing: '2px',
            marginBottom: 16,
            textShadow: '0 4px 15px rgba(0,0,0,0.8)',
          }}
        >
          {briefing.marca}
        </div>

        {/* Texto descritivo reduzido para dar respiro */}
        <p
          style={{
            fontFamily,
            fontSize: 30,
            fontWeight: 700,
            color: 'rgba(255,255,255,0.85)',
            lineHeight: 1.25,
            marginBottom: 35,
            textShadow: '0 3px 10px rgba(0,0,0,0.8)',
            maxWidth: 850,
          }}
        >
          Landing page pronta e vídeo de demonstração para transformar visita em cliente.
        </p>

        {/* Botão rosa com destaque e respiro generoso */}
        <div
          style={{
            transform: `scale(${scalePulse})`,
            backgroundColor: COR_MARCA,
            color: '#FFFFFF',
            padding: '22px 55px',
            borderRadius: 30,
            fontSize: 38,
            fontWeight: 900,
            textTransform: 'uppercase',
            boxShadow: `0 15px ${glowPulse}px rgba(236,72,153,0.7)`,
            marginBottom: 25,
            border: '2.5px solid rgba(255,255,255,0.6)',
            display: 'flex',
            alignItems: 'center',
            gap: 15,
          }}
        >
          <span>{briefing.convite}</span>
          <span style={{fontSize: 34, transform: `translateX(${Math.sin(t * 12) * 6}px)`}}>→</span>
        </div>

        {/* Perfil (@inovaresites) com destaque e respiro */}
        <div
          style={{
            backgroundColor: 'rgba(24, 24, 27, 0.85)',
            border: `2.5px solid ${COR_MARCA}`,
            padding: '12px 34px',
            borderRadius: 24,
            fontSize: 34,
            fontWeight: 900,
            color: '#FFFFFF',
            letterSpacing: '1px',
            boxShadow: '0 8px 25px rgba(236,72,153,0.4)',
          }}
        >
          {briefing.arroba}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const VideoComponent: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  return (
    <AbsoluteFill style={{backgroundColor: COR_APOIO, fontFamily, overflow: 'hidden'}}>
      {/* Narração e Trilha */}
      <Audio src={staticFile('narracao.mp3')} />
      <Audio src={staticFile('trilha.mp3')} volume={0.15} />

      {/* Cenas */}
      <Sequence from={0} durationInFrames={Math.ceil(5.36 * fps)}>
        <CenaPergunta />
      </Sequence>

      <Sequence from={Math.round(5.01 * fps)} durationInFrames={Math.ceil((12.7 - 5.01) * fps)}>
        <CenaProblema />
      </Sequence>

      <Sequence from={Math.round(12.35 * fps)} durationInFrames={Math.ceil((19.8 - 12.35) * fps)}>
        <CenaComoFunciona />
      </Sequence>

      <Sequence from={Math.round(19.45 * fps)} durationInFrames={Math.ceil((27.64 - 19.45) * fps)}>
        <CenaResultado />
      </Sequence>

      <Sequence from={Math.round(27.29 * fps)} durationInFrames={Math.ceil((31.23 - 27.29) * fps)}>
        <CenaCartao />
      </Sequence>

      {/* Legenda Karaoke (oculta na cena do cartão final) */}
      {t < 27.29 && (
        <Karaoke
          palavras={briefing.palavras as any}
          fontFamily={fontFamily}
          destaque={COR_MARCA}
          textoDestaque="#FFFFFF"
          tamanho={44}
          base={340}
        />
      )}

      {/* Barra de progresso topo */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 6,
          backgroundColor: 'rgba(255,255,255,0.10)',
          zIndex: 100,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${(t / briefing.duracao_s) * 100}%`,
            backgroundColor: COR_MARCA,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

export const Raiz: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={VideoComponent}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={Math.ceil(briefing.duracao_s * 30)}
    />
  );
};
