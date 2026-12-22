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
import {Karaoke} from '../../lib/karaoke';
import {CORES, DURACAO_FRAMES, DURACAO_S, FPS, PALAVRAS_KARAOKE} from './dados';

const {fontFamily} = loadFont('normal', {
  weights: ['500', '600', '700', '800', '900'],
  subsets: ['latin'],
});

const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

// ---------- Cena 0: Pergunta (0.00s - 5.89s | frames 0 - 177) ----------
const Cena0Pergunta: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const bgScale = interpolate(frame, [0, 177], [1.04, 1.18], clamp);
  const bgX = interpolate(frame, [0, 177], [-18, 22], clamp);
  const orbX = interpolate(frame, [0, 177], [120, 860], clamp);
  const orbY = interpolate(frame, [0, 177], [420, 980], clamp);

  const iconScale = spring({frame: frame - 2, fps, config: {damping: 10, stiffness: 220}});
  const iconFloat = Math.sin(frame * 0.12) * 8;

  // Zoom-in dinâmico inicial e efeito de destaque progressivo nas palavras da pergunta (0 a 60 frames)
  const hookZoom = interpolate(frame, [0, 25], [1.15, 1.0], clamp);
  const hookGlow = interpolate(frame, [0, 20, 45], [0, 1, 0.4], clamp);

  const b1 = spring({frame: frame - 6, fps, config: {damping: 14, stiffness: 180}});
  const b2 = spring({frame: frame - 60, fps, config: {damping: 14, stiffness: 180}});
  const markWidth = interpolate(frame, [70, 90], [0, 100], clamp);
  const b3 = spring({frame: frame - 92, fps, config: {damping: 14, stiffness: 180}});

  const ganchoIn = spring({frame: frame - 125, fps, config: {damping: 14, stiffness: 180}});
  const exitOpacity = interpolate(frame, [166, 177], [1, 0], clamp);

  return (
    <AbsoluteFill style={{backgroundColor: CORES.fundoEscuro, opacity: exitOpacity, overflow: 'hidden'}}>
      <Img
        src={staticFile('img_0.jpg')}
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${bgScale}) translateX(${bgX}px)`,
          filter: 'brightness(0.65) contrast(1.1)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: orbX - 280,
          top: orbY - 280,
          width: 560,
          height: 560,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${CORES.marca}55 0%, transparent 70%)`,
          filter: 'blur(40px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '90px 90px',
          transform: `translateY(${(frame * 1.4) % 90}px)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 210,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 28,
          transform: `scale(${hookZoom})`,
        }}
      >
        <div
          style={{
            transform: `scale(${iconScale}) translateY(${iconFloat}px)`,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            padding: '14px 32px',
            borderRadius: 999,
            background: 'rgba(24, 24, 27, 0.88)',
            border: `2px solid ${CORES.marca}`,
            boxShadow: `0 12px 32px ${CORES.marca}66, 0 0 ${hookGlow * 35}px ${CORES.marca}`,
          }}
        >
          <span
            style={{
              width: 42,
              height: 42,
              borderRadius: '50%',
              background: CORES.marca,
              color: '#FFFFFF',
              fontFamily,
              fontSize: 32,
              fontWeight: 900,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ?
          </span>
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: 1.5,
              textTransform: 'uppercase',
            }}
          >
            DÚVIDA COMUM
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 16,
            marginTop: 10,
          }}
        >
          <div
            style={{
              fontFamily,
              fontSize: 66,
              fontWeight: 900,
              lineHeight: 1.12,
              color: '#FFFFFF',
              textWrap: 'balance',
              textShadow: '0 8px 28px rgba(0,0,0,0.65)',
              opacity: b1,
              transform: `translateY(${interpolate(b1, [0, 1], [35, 0])}px) scale(${interpolate(b1, [0, 1], [0.95, 1])})`,
            }}
          >
            Como posso explicar meu produto
          </div>

          <div
            style={{
              position: 'relative',
              display: 'inline-block',
              padding: '6px 20px',
              opacity: b2,
              transform: `scale(${interpolate(b2, [0, 1], [0.8, 1])})`,
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 4,
                bottom: 4,
                width: `${markWidth}%`,
                background: CORES.marca,
                borderRadius: 16,
                zIndex: 0,
              }}
            />
            <span
              style={{
                position: 'relative',
                zIndex: 1,
                fontFamily,
                fontSize: 66,
                fontWeight: 900,
                lineHeight: 1.12,
                color: '#FFFFFF',
              }}
            >
              de um jeito simples
            </span>
          </div>

          <div
            style={{
              fontFamily,
              fontSize: 60,
              fontWeight: 800,
              lineHeight: 1.15,
              color: '#F4F4F5',
              textWrap: 'balance',
              textShadow: '0 8px 28px rgba(0,0,0,0.65)',
              opacity: b3,
              transform: `translateY(${interpolate(b3, [0, 1], [35, 0])}px) scale(${interpolate(b3, [0, 1], [0.95, 1])})`,
            }}
          >
            para qualquer pessoa entender?
          </div>
        </div>

        {t >= 4.1 && (
          <div
            style={{
              marginTop: 16,
              padding: '20px 34px',
              borderRadius: 24,
              background: 'rgba(24, 24, 27, 0.92)',
              border: `2.5px solid ${CORES.marca}`,
              boxShadow: '0 16px 40px rgba(0,0,0,0.6)',
              opacity: ganchoIn,
              transform: `translateY(${interpolate(ganchoIn, [0, 1], [25, 0])}px) scale(${1 + Math.sin(frame * 0.15) * 0.015})`,
            }}
          >
            <span
              style={{
                fontFamily,
                fontSize: 34,
                fontWeight: 800,
                color: '#FFFFFF',
                textAlign: 'center',
                display: 'block',
              }}
            >
              Proposta confusa afasta comprador
            </span>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cena 1: O Problema (dono_1.mp4 | 5.54s - 13.65s | frames 166 - 410) ----------
const Cena1Problema: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const dur = 244;
  const tAbs = 5.54 + frame / fps;

  const vidScale = interpolate(frame, [0, dur], [1.0, 1.09], clamp);
  const vidX = interpolate(frame, [0, dur], [0, -14], clamp);

  const enterY = interpolate(frame, [0, 10], [40, 0], clamp);
  const enterOp = interpolate(frame, [0, 8], [0, 1], clamp);
  const exitOp = interpolate(frame, [dur - 10, dur], [1, 0], clamp);

  const isAlert = tAbs >= 9.4;
  const alertSpring = spring({frame: frame - Math.round((9.4 - 5.54) * fps), fps, config: {damping: 14, stiffness: 170}});
  const pillIn = spring({frame: frame - 3, fps, config: {damping: 16, stiffness: 160}});
  const progressBar = interpolate(frame, [10, 110], [12, 68], clamp);

  return (
    <AbsoluteFill style={{backgroundColor: CORES.fundoEscuro, opacity: enterOp * exitOp, overflow: 'hidden'}}>
      <OffthreadVideo
        src={staticFile('dono_1.mp4')}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${vidScale}) translateX(${vidX}px)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 480,
          background: 'linear-gradient(180deg, rgba(24,24,27,0.88) 0%, rgba(24,24,27,0.45) 68%, transparent 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 175,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
          transform: `translateY(${enterY}px)`,
        }}
      >
        <div
          style={{
            padding: '10px 28px',
            borderRadius: 999,
            background: isAlert ? '#EF4444' : CORES.marca,
            color: '#FFFFFF',
            fontFamily,
            fontSize: 32,
            fontWeight: 900,
            letterSpacing: 1.5,
            textTransform: 'uppercase',
            transform: `scale(${pillIn})`,
            boxShadow: '0 8px 24px rgba(0,0,0,0.45)',
          }}
        >
          01 • O PROBLEMA
        </div>

        <div
          style={{
            width: '100%',
            maxWidth: 920,
            padding: '22px 32px',
            borderRadius: 24,
            background: 'rgba(24, 24, 27, 0.90)',
            border: `2px solid ${isAlert ? '#EF4444' : 'rgba(255,255,255,0.18)'}`,
            boxShadow: '0 14px 36px rgba(0,0,0,0.55)',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            transform: isAlert ? `scale(${interpolate(alertSpring, [0, 1], [0.94, 1])})` : 'none',
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16}}>
            <span
              style={{
                fontFamily,
                fontSize: 34,
                fontWeight: 800,
                color: isAlert ? '#FCA5A5' : '#FFFFFF',
              }}
            >
              {isAlert ? 'Visitante sai sem ver o valor' : 'Tentando descrever benefícios...'}
            </span>
            <span
              style={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                background: isAlert ? '#EF4444' : 'rgba(255,255,255,0.12)',
                color: '#FFFFFF',
                fontFamily,
                fontSize: 32,
                fontWeight: 900,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              {isAlert ? '✕' : '…'}
            </span>
          </div>
          <div
            style={{
              width: '100%',
              height: 10,
              borderRadius: 999,
              background: 'rgba(255,255,255,0.12)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                width: isAlert ? `${interpolate(alertSpring, [0, 1], [68, 100])}%` : `${progressBar}%`,
                background: isAlert ? '#EF4444' : CORES.marca,
                borderRadius: 999,
              }}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cena 2: Como Funciona (img_2.jpg + 3D Landing Page Mockup com scroll simulado | 13.30s - 20.68s | frames 399 - 621) ----------
const Cena2ComoFunciona: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const dur = 222;
  const tAbs = 13.3 + frame / fps;

  const bgScale = interpolate(frame, [0, dur], [1.05, 1.2], clamp);
  const glowX = interpolate(frame, [0, dur], [820, 180], clamp);

  const rotY = interpolate(frame, [0, dur], [-14, 6], clamp);
  const rotX = interpolate(frame, [0, dur], [5, -2], clamp);
  const cardScale = interpolate(frame, [0, dur], [0.95, 1.04], clamp);
  const enterIn = spring({frame: frame - 2, fps, config: {damping: 15, stiffness: 140}});
  const exitOp = interpolate(frame, [dur - 10, dur], [1, 0], clamp);

  // Scroll simulado interno na janela do navegador (conteúdo rolando suavemente para cima)
  const innerScroll = interpolate(frame, [15, dur - 15], [0, 85], clamp);

  const stepVisual = tAbs >= 15.43;
  const stepVisualSpring = spring({frame: frame - Math.round((15.43 - 13.3) * fps), fps, config: {damping: 14, stiffness: 160}});

  const stepVideo = tAbs >= 17.85;
  const stepVideoSpring = spring({frame: frame - Math.round((17.85 - 13.3) * fps), fps, config: {damping: 14, stiffness: 160}});
  const videoBar = interpolate(frame, [Math.round((17.85 - 13.3) * fps), dur - 12], [5, 92], clamp);
  const playPulse = 1 + Math.sin(frame * 0.22) * 0.08;

  return (
    <AbsoluteFill style={{backgroundColor: CORES.fundoEscuro, opacity: exitOp, overflow: 'hidden'}}>
      <Img
        src={staticFile('img_2.jpg')}
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${bgScale})`,
          filter: 'brightness(0.55)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: glowX - 300,
          top: 460,
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${CORES.marca}55 0%, transparent 70%)`,
          filter: 'blur(48px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 175,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          opacity: enterIn,
        }}
      >
        <div
          style={{
            padding: '10px 28px',
            borderRadius: 999,
            background: CORES.marca,
            color: '#FFFFFF',
            fontFamily,
            fontSize: 32,
            fontWeight: 900,
            letterSpacing: 1.5,
            textTransform: 'uppercase',
            boxShadow: `0 10px 28px ${CORES.marca}55`,
          }}
        >
          02 • COMO FUNCIONA
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 255,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          perspective: 1500,
        }}
      >
        <div
          style={{
            width: 920,
            borderRadius: 36,
            background: 'rgba(24, 24, 27, 0.96)',
            border: `3px solid ${stepVideo ? CORES.marca : 'rgba(255,255,255,0.22)'}`,
            boxShadow: '0 36px 80px rgba(0,0,0,0.8), 0 0 40px rgba(236,72,153,0.25)',
            overflow: 'hidden',
            transform: `scale(${cardScale * interpolate(enterIn, [0, 1], [0.9, 1])}) rotateY(${rotY}deg) rotateX(${rotX}deg)`,
          }}
        >
          {/* Mockup Top Bar (Dispositivo de Alta Fidelidade com leve inclinação e reflexos) */}
          <div
            style={{
              height: 66,
              padding: '0 28px',
              background: 'linear-gradient(90deg, #27272A 0%, #3F3F46 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid rgba(255,255,255,0.12)',
            }}
          >
            <div style={{display: 'flex', gap: 12}}>
              <div style={{width: 16, height: 16, borderRadius: '50%', background: '#EF4444', boxShadow: '0 0 8px #EF4444'}} />
              <div style={{width: 16, height: 16, borderRadius: '50%', background: '#F59E0B'}} />
              <div style={{width: 16, height: 16, borderRadius: '50%', background: '#22C55E'}} />
            </div>
            <div
              style={{
                fontFamily,
                fontSize: 30,
                fontWeight: 700,
                color: '#E4E4E7',
                letterSpacing: 0.5,
              }}
            >
              inovaresites.com.br
            </div>
            <div
              style={{
                padding: '4px 14px',
                borderRadius: 99,
                background: 'rgba(255,255,255,0.1)',
                fontFamily,
                fontSize: 22,
                color: '#A1A1AA',
              }}
            >
              Secure
            </div>
          </div>

          {/* Área com Scroll Simulado Interno */}
          <div style={{padding: 32, display: 'flex', flexDirection: 'column', gap: 24, transform: `translateY(${-innerScroll}px)`, transition: 'transform 0.1s linear'}}>
            <div
              style={{
                padding: '22px 26px',
                borderRadius: 22,
                background: stepVisual ? `${CORES.marca}24` : 'rgba(255,255,255,0.05)',
                border: `2px solid ${stepVisual ? CORES.marca : 'rgba(255,255,255,0.12)'}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 20,
                transform: stepVisual ? `scale(${interpolate(stepVisualSpring, [0, 1], [0.96, 1])})` : 'none',
              }}
            >
              <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
                <span style={{fontFamily, fontSize: 30, fontWeight: 700, color: CORES.marca, textTransform: 'uppercase'}}>
                  Apresentação
                </span>
                <span style={{fontFamily, fontSize: 38, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.15}}>
                  Solução de forma visual
                </span>
              </div>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: '50%',
                  background: stepVisual ? CORES.marca : 'rgba(255,255,255,0.1)',
                  color: '#FFFFFF',
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                ✓
              </div>
            </div>

            <div
              style={{
                padding: 26,
                borderRadius: 24,
                background: 'linear-gradient(135deg, #27272A 0%, #18181B 100%)',
                border: `2.5px solid ${stepVideo ? CORES.marca : 'rgba(255,255,255,0.12)'}`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 20,
                transform: stepVideo ? `scale(${interpolate(stepVideoSpring, [0, 1], [0.95, 1])})` : 'none',
              }}
            >
              <div
                style={{
                  width: 98,
                  height: 98,
                  borderRadius: '50%',
                  background: CORES.marca,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: `0 0 36px ${CORES.marca}88`,
                  transform: `scale(${stepVideo ? playPulse : 0.92})`,
                }}
              >
                <div
                  style={{
                    width: 0,
                    height: 0,
                    marginLeft: 8,
                    borderTop: '20px solid transparent',
                    borderBottom: '20px solid transparent',
                    borderLeft: '34px solid #FFFFFF',
                  }}
                />
              </div>

              <span style={{fontFamily, fontSize: 36, fontWeight: 800, color: '#FFFFFF', textAlign: 'center'}}>
                Vídeo de demonstração claro
              </span>

              <div
                style={{
                  width: '100%',
                  height: 10,
                  borderRadius: 999,
                  background: 'rgba(255,255,255,0.15)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${stepVideo ? videoBar : 8}%`,
                    background: CORES.marca,
                    borderRadius: 999,
                  }}
                />
              </div>
            </div>

            <div
              style={{
                padding: '18px 28px',
                borderRadius: 18,
                background: CORES.marca,
                textAlign: 'center',
                fontFamily,
                fontSize: 34,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: 0.5,
              }}
            >
              Página de vendas pronta
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cena 3: O Resultado (dono_3.mp4 | 20.33s - 28.44s | frames 610 - 854) ----------
const Cena3Resultado: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const dur = 244;
  const tAbs = 20.33 + frame / fps;

  const vidScale = interpolate(frame, [0, dur], [1.02, 1.11], clamp);
  const vidX = interpolate(frame, [0, dur], [-8, 12], clamp);

  const enterOp = interpolate(frame, [0, 8], [0, 1], clamp);
  const exitOp = interpolate(frame, [dur - 10, dur], [1, 0], clamp);

  const step1 = tAbs >= 21.8;
  const step1Sp = spring({frame: frame - Math.round((21.8 - 20.33) * fps), fps, config: {damping: 14, stiffness: 160}});
  const step2 = tAbs >= 25.4;
  const step2Sp = spring({frame: frame - Math.round((25.4 - 20.33) * fps), fps, config: {damping: 14, stiffness: 160}});
  const pulse2 = step2 ? 1 + Math.sin(frame * 0.2) * 0.03 : 1;

  return (
    <AbsoluteFill style={{backgroundColor: CORES.fundoEscuro, opacity: enterOp * exitOp, overflow: 'hidden'}}>
      <OffthreadVideo
        src={staticFile('dono_3.mp4')}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${vidScale}) translateX(${vidX}px)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 480,
          background: 'linear-gradient(180deg, rgba(24,24,27,0.88) 0%, rgba(24,24,27,0.45) 68%, transparent 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 175,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
        }}
      >
        <div
          style={{
            padding: '10px 28px',
            borderRadius: 999,
            background: CORES.marca,
            color: '#FFFFFF',
            fontFamily,
            fontSize: 32,
            fontWeight: 900,
            letterSpacing: 1.5,
            textTransform: 'uppercase',
            boxShadow: `0 8px 24px ${CORES.marca}66`,
          }}
        >
          03 • O RESULTADO
        </div>

        <div
          style={{
            width: '100%',
            maxWidth: 940,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 18,
          }}
        >
          <div
            style={{
              flex: 1,
              padding: '22px 24px',
              borderRadius: 24,
              background: step1 ? 'rgba(24, 24, 27, 0.92)' : 'rgba(24, 24, 27, 0.72)',
              border: `2.5px solid ${step1 ? '#22C55E' : 'rgba(255,255,255,0.18)'}`,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              transform: step1 ? `scale(${interpolate(step1Sp, [0, 1], [0.92, 1])})` : 'none',
            }}
          >
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: '50%',
                background: step1 ? '#22C55E' : 'rgba(255,255,255,0.12)',
                color: '#FFFFFF',
                fontFamily,
                fontSize: 32,
                fontWeight: 900,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              ✓
            </div>
            <span style={{fontFamily, fontSize: 34, fontWeight: 800, color: '#FFFFFF', lineHeight: 1.15}}>
              Proposta clara
            </span>
          </div>

          <div
            style={{
              fontFamily,
              fontSize: 42,
              fontWeight: 900,
              color: '#FFFFFF',
              textShadow: '0 4px 12px rgba(0,0,0,0.6)',
            }}
          >
            ➔
          </div>

          <div
            style={{
              flex: 1,
              padding: '22px 24px',
              borderRadius: 24,
              background: step2 ? 'rgba(24, 24, 27, 0.96)' : 'rgba(24, 24, 27, 0.72)',
              border: `2.5px solid ${step2 ? CORES.marca : 'rgba(255,255,255,0.18)'}`,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              transform: step2 ? `scale(${interpolate(step2Sp, [0, 1], [0.92, 1]) * pulse2})` : 'none',
              boxShadow: step2 ? `0 12px 32px ${CORES.marca}55` : 'none',
            }}
          >
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: '50%',
                background: step2 ? CORES.marca : 'rgba(255,255,255,0.12)',
                color: '#FFFFFF',
                fontFamily,
                fontSize: 32,
                fontWeight: 900,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              $
            </div>
            <span style={{fontFamily, fontSize: 34, fontWeight: 800, color: '#FFFFFF', lineHeight: 1.15}}>
              Cliente fechado
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cena 4: Cartão Final (28.09s - 32.03s | frames 843 - 961) ----------
const Cena4CartaoFinal: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const bgScale = interpolate(frame, [0, 118], [1.05, 1.16], clamp);
  const enterIn = spring({frame, fps, config: {damping: 14, stiffness: 150}});
  const pulseBtn = 1 + Math.sin(frame * 0.18) * 0.05;
  const btnGlow = interpolate(Math.sin(frame * 0.18), [-1, 1], [20, 50], clamp);
  const floatArroba = Math.sin(frame * 0.1) * 6;

  return (
    <AbsoluteFill style={{backgroundColor: CORES.fundoEscuro, overflow: 'hidden'}}>
      <Img
        src={staticFile('img_4.jpg')}
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${bgScale})`,
          filter: 'brightness(0.35) blur(6px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle, rgba(24,24,27,0.7) 0%, rgba(24,24,27,0.95) 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 320,
          top: 360,
          width: 440,
          height: 440,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${CORES.marca}44 0%, transparent 70%)`,
          filter: 'blur(50px)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 240,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 36,
          transform: `scale(${interpolate(enterIn, [0, 1], [0.9, 1])})`,
          opacity: enterIn,
        }}
      >
        <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: CORES.marca,
              letterSpacing: 3,
              textTransform: 'uppercase',
            }}
          >
            INOVARE SITES
          </span>
          <span
            style={{
              fontFamily,
              fontSize: 68,
              fontWeight: 900,
              color: '#FFFFFF',
              lineHeight: 1.12,
              textWrap: 'balance',
              textShadow: '0 8px 30px rgba(0,0,0,0.7)',
            }}
          >
            Landing page pronta e vídeo de demonstração
          </span>
        </div>

        <div
          style={{
            maxWidth: 860,
            padding: '24px 36px',
            borderRadius: 24,
            background: 'rgba(24, 24, 27, 0.88)',
            border: '2px solid rgba(255,255,255,0.15)',
            boxShadow: '0 16px 40px rgba(0,0,0,0.6)',
          }}
        >
          <span
            style={{
              fontFamily,
              fontSize: 36,
              fontWeight: 700,
              color: '#E4E4E7',
              lineHeight: 1.3,
              display: 'block',
            }}
          >
            Apresente seu produto e transforme visita em cliente.
          </span>
        </div>

        {/* Botão com Maior Contraste, Fonte Mais Pesada e Brilho/Pulso Sutil */}
        <div
          style={{
            marginTop: 20,
            padding: '30px 60px',
            borderRadius: 999,
            background: `linear-gradient(135deg, ${CORES.marca} 0%, #DB2777 100%)`,
            boxShadow: `0 20px 56px ${CORES.marca}99, 0 0 ${btnGlow}px ${CORES.marca}`,
            border: '2px solid rgba(255,255,255,0.35)',
            transform: `scale(${pulseBtn})`,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <span
            style={{
              fontFamily,
              fontSize: 44,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: 2,
              textTransform: 'uppercase',
              textShadow: '0 2px 8px rgba(0,0,0,0.4)',
            }}
          >
            CHAME NO DIRECT
          </span>
        </div>

        {/* @inovaresites com peso da fonte aumentado e destaque visual */}
        <div
          style={{
            marginTop: 24,
            transform: `translateY(${floatArroba}px)`,
            padding: '14px 36px',
            borderRadius: 999,
            background: 'rgba(24,24,27,0.92)',
            border: `2.5px solid ${CORES.marca}`,
            boxShadow: `0 12px 32px rgba(0,0,0,0.6), 0 0 20px ${CORES.marca}44`,
          }}
        >
          <span
            style={{
              fontFamily,
              fontSize: 38,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: 1.5,
            }}
          >
            @inovaresites
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Raiz Principal ----------
const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{backgroundColor: CORES.fundoEscuro}}>
      {/* Background Audio / Narracao / Trilha */}
      <Audio src={staticFile('narracao.mp3')} />
      <Audio src={staticFile('trilha.mp3')} volume={0.15} />

      {/* Cenas baseadas exatamente em cenas[i].ini/fim */}
      <Sequence from={0} durationInFrames={177}>
        <Cena0Pergunta />
      </Sequence>
      <Sequence from={166} durationInFrames={244}>
        <Cena1Problema />
      </Sequence>
      <Sequence from={399} durationInFrames={222}>
        <Cena2ComoFunciona />
      </Sequence>
      <Sequence from={610} durationInFrames={244}>
        <Cena3Resultado />
      </Sequence>
      <Sequence from={843} durationInFrames={118}>
        <Cena4CartaoFinal />
      </Sequence>

      {/* Legenda Karaoke Global (sem aparecer no cartão final) */}
      <Sequence from={0} durationInFrames={843}>
        <Karaoke
          palavras={PALAVRAS_KARAOKE}
          fontFamily={fontFamily}
          destaque={CORES.marca}
          textoDestaque="#FFFFFF"
          tamanho={46}
          base={360}
          maxLetras={28}
        />
      </Sequence>
    </AbsoluteFill>
  );
};

export const Raiz: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={MainVideo}
      fps={FPS}
      width={1080}
      height={1920}
      durationInFrames={DURACAO_FRAMES}
    />
  );
};
