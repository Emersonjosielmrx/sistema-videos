import React from 'react';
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
import briefing from './briefing.json';
import {Karaoke} from '../../lib/karaoke';

export const Raiz: React.FC = () => {
  const {fps} = useVideoConfig();

  return (
    <AbsoluteFill style={{backgroundColor: '#0F172A', fontFamily: 'system-ui, -apple-system, sans-serif'}}>
      {/* Background audio / Trilha sonora */}
      <Audio src={staticFile('trilha.mp3')} volume={0.12} />
      <Audio src={staticFile('narracao.mp3')} volume={1.0} />

      {briefing.cenas.map((cena, index) => {
        const durationInFrames = Math.round((cena.fim - cena.ini) * fps);
        const fromFrame = Math.round(cena.ini * fps);

        return (
          <Sequence key={index} from={fromFrame} durationInFrames={durationInFrames}>
            <CenaItem cena={cena} index={index} />
          </Sequence>
        );
      })}

      {/* Karaoke subtitles across all scenes */}
      <Karaoke
        palavras={briefing.palavras as any}
        destaque="#0284C7"
        textoDestaque="#FFFFFF"
        tamanho={48}
        base={320}
      />
    </AbsoluteFill>
  );
};

const CenaItem: React.FC<{cena: any; index: number}> = ({cena, index}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  // Zoom/pan animation for images/videos across the entire scene (dynamic and noticeable)
  const durationFrames = Math.round((cena.fim - cena.ini) * fps);
  const scale = interpolate(
    frame,
    [0, Math.max(durationFrames, 30)],
    index === 0 ? [1.0, 1.45] : index === 1 ? [1.0, 1.25] : index === 2 ? [1.0, 1.35] : [1, 1.20],
    {extrapolateRight: 'clamp'}
  );
  const panX = interpolate(
    frame,
    [0, Math.max(durationFrames, 30)],
    index === 0 ? [0, -40] : index === 1 ? [0, 20] : index === 2 ? [0, 30] : [0, 0],
    {extrapolateRight: 'clamp'}
  );
  const panY = interpolate(
    frame,
    [0, Math.max(durationFrames, 30)],
    index === 0 ? [0, -30] : index === 1 ? [0, -15] : index === 2 ? [0, -20] : [0, 0],
    {extrapolateRight: 'clamp'}
  );
  const opacity = interpolate(frame, [0, 12], [0, 1], {extrapolateRight: 'clamp'});

  // Continuous subtle motion progress (0 to 1) throughout the scene
  const progress = Math.min(frame / Math.max(durationFrames, 30), 1);
  const pulse = Math.sin(frame * 0.15) * 0.08 + 1; // Pulsing effect for dynamic UI elements

  return (
    <AbsoluteFill style={{opacity, overflow: 'hidden'}}>
      {/* Background media (video or photo) */}
      {cena.video ? (
        <AbsoluteFill>
          <OffthreadVideo
            src={staticFile(cena.video)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${scale}) translate(${panX}px, ${panY}px)`,
            }}
          />
          {/* Dark gradient overlay for readability */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to bottom, rgba(15,23,42,0.4) 0%, rgba(15,23,42,0.1) 40%, rgba(15,23,42,0.7) 100%)',
            }}
          />
        </AbsoluteFill>
      ) : cena.foto ? (
        <AbsoluteFill>
          <img
            src={staticFile(cena.foto)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${scale}) translate(${panX}px, ${panY}px)`,
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to bottom, rgba(15,23,42,0.5) 0%, rgba(15,23,42,0.2) 40%, rgba(15,23,42,0.85) 100%)',
            }}
          />
        </AbsoluteFill>
      ) : (
        <AbsoluteFill style={{backgroundColor: '#0F172A'}} />
      )}

      {/* Top Branding Header */}
      <div
        style={{
          position: 'absolute',
          top: 60,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 50,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            background: 'rgba(15, 23, 42, 0.75)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(2, 132, 199, 0.4)',
            padding: '12px 24px',
            borderRadius: 16,
            boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              backgroundColor: '#0284C7',
              boxShadow: '0 0 12px #0284C7',
            }}
          />
          <span
            style={{
              color: '#FFFFFF',
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: '0.5px',
            }}
          >
            INOVARE CRM
          </span>
        </div>

        {cena.rotulo && (
          <div
            style={{
              background: 'rgba(2, 132, 199, 0.2)',
              backdropFilter: 'blur(10px)',
              border: '1px solid #0284C7',
              color: '#38BDF8',
              padding: '10px 22px',
              borderRadius: 14,
              fontSize: 22,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '1px',
              boxShadow: '0 4px 20px rgba(2, 132, 199, 0.3)',
            }}
          >
            {cena.rotulo}
          </div>
        )}
      </div>

      {/* Scene 0: Hook / Question */}
      {index === 0 && (() => {
        const entryProgress = spring({
          frame,
          fps,
          config: {damping: 12, stiffness: 100},
        });
        const translateY = interpolate(entryProgress, [0, 1], [60, 0]);
        const entryScale = interpolate(entryProgress, [0, 1], [0.9, 1]);

        return (
          <div
            style={{
              position: 'absolute',
              top: 260,
              left: 50,
              right: 50,
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
              zIndex: 40,
              opacity: entryProgress,
              transform: `translateY(${translateY}px) scale(${entryScale})`,
            }}
          >
            <div
              style={{
                background: 'rgba(15, 23, 42, 0.95)',
                backdropFilter: 'blur(16px)',
                border: '2px solid rgba(2, 132, 199, 0.9)',
                borderRadius: 28,
                padding: '48px 44px',
                boxShadow: '0 30px 70px rgba(0,0,0,0.9)',
                textAlign: 'center',
              }}
            >
              <div style={{color: '#38BDF8', fontSize: 26, fontWeight: 800, textTransform: 'uppercase', marginBottom: 16, letterSpacing: '1px'}}>
                {briefing.gancho_tela}
              </div>
              <div style={{color: '#FFFFFF', fontSize: 54, fontWeight: 900, lineHeight: 1.2}}>
                {cena.fala}
              </div>
            </div>
          </div>
        );
      })()}

      {/* Scene 2: Interactive Chatwoot AI Conversation HUD */}
      {index === 2 && cena.conversa && (
        <div
          style={{
            position: 'absolute',
            top: 140,
            left: 35,
            right: 35,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            zIndex: 40,
            transform: `scale(1.05)`,
            transformOrigin: 'top center',
          }}
        >
          {/* Futuristic HUD Header */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: 'rgba(15, 23, 42, 0.95)',
              border: '2px solid rgba(34, 197, 94, 0.8)',
              borderRadius: 18,
              padding: '16px 24px',
              boxShadow: '0 15px 40px rgba(0,0,0,0.7)',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <div style={{width: 14, height: 14, borderRadius: '50%', backgroundColor: '#22C55E', boxShadow: `0 0 ${12 * pulse}px #22C55E`}} />
              <span style={{color: '#E2E8F0', fontSize: 22, fontWeight: 800}}>CHATWOOT IA — TRIAGEM ATIVA</span>
            </div>
            <div
              style={{
                background: 'linear-gradient(135deg, #22C55E, #16A34A)',
                border: '2px solid #86EFAC',
                color: '#FFFFFF',
                padding: '8px 18px',
                borderRadius: 12,
                fontSize: 18,
                fontWeight: 900,
                boxShadow: '0 0 20px rgba(34, 197, 94, 0.7)',
                letterSpacing: '0.5px',
              }}
            >
              TICKET GERADO
            </div>
          </div>

          {cena.conversa.map((msg: any, mIdx: number) => {
            const isCliente = msg.de === 'cliente';
            const msgDelay = mIdx * 1.5;
            const showMsg = t >= msgDelay;
            if (!showMsg) return null;

            const msgOpacity = interpolate(t, [msgDelay, msgDelay + 0.25], [0, 1], {extrapolateRight: 'clamp'});
            const msgTranslate = interpolate(t, [msgDelay, msgDelay + 0.25], [25, 0], {extrapolateRight: 'clamp'});

            return (
              <div
                key={mIdx}
                style={{
                  display: 'flex',
                  justifyContent: isCliente ? 'flex-start' : 'flex-end',
                  opacity: msgOpacity,
                  transform: `translateY(${msgTranslate}px)`,
                }}
              >
                <div
                  style={{
                    maxWidth: '90%',
                    background: isCliente ? 'rgba(30, 41, 59, 0.95)' : 'rgba(2, 132, 199, 0.95)',
                    backdropFilter: 'blur(12px)',
                    border: isCliente ? '1px solid rgba(255,255,255,0.15)' : '2px solid rgba(56, 189, 248, 0.8)',
                    borderRadius: 22,
                    padding: '20px 28px',
                    boxShadow: '0 15px 35px rgba(0,0,0,0.6)',
                  }}
                >
                  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8}}>
                    <span style={{fontSize: 16, fontWeight: 800, color: isCliente ? '#94A3B8' : '#E0F2FE', textTransform: 'uppercase', letterSpacing: '0.5px'}}>
                      {isCliente ? 'Cliente (WhatsApp)' : 'Inovare CRM IA'}
                    </span>
                    {!isCliente && mIdx === 1 && (
                      <span
                        style={{
                          background: '#22C55E',
                          color: '#FFFFFF',
                          fontSize: 14,
                          fontWeight: 900,
                          padding: '3px 10px',
                          borderRadius: 8,
                          boxShadow: '0 0 12px #22C55E',
                          letterSpacing: '0.5px',
                        }}
                      >
                        TICKET GERADO
                      </span>
                    )}
                  </div>
                  <div style={{fontSize: 28, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.35}}>
                    {msg.texto}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Typing Indicator / Processing pulse */}
          {t < 4.5 && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                background: 'rgba(15, 23, 42, 0.9)',
                padding: '12px 20px',
                borderRadius: 14,
                width: 'fit-content',
                border: '1px solid rgba(2, 132, 199, 0.5)',
                boxShadow: '0 6px 20px rgba(0,0,0,0.4)',
              }}
            >
              <div style={{width: 10, height: 10, borderRadius: '50%', backgroundColor: '#0284C7', opacity: pulse}} />
              <span style={{fontSize: 18, color: '#38BDF8', fontWeight: 700}}>IA processando triagem automaticamente...</span>
            </div>
          )}
        </div>
      )}

      {/* Scene 4: Call to action card */}
      {index === 4 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 60,
            background: 'rgba(15, 23, 42, 0.94)',
            backdropFilter: 'blur(20px)',
            zIndex: 60,
          }}
        >
          <div
            style={{
              background: 'linear-gradient(135deg, rgba(2, 132, 199, 0.25), rgba(15, 23, 42, 0.85))',
              border: '2px solid #0284C7',
              borderRadius: 36,
              padding: '60px 44px',
              width: '100%',
              maxWidth: 900,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              boxShadow: '0 30px 70px rgba(2, 132, 199, 0.4)',
            }}
          >
            <div
              style={{
                background: '#0284C7',
                color: '#FFFFFF',
                padding: '12px 28px',
                borderRadius: 22,
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: '1.5px',
                marginBottom: 28,
                boxShadow: '0 0 25px rgba(2, 132, 199, 0.7)',
              }}
            >
              {briefing.marca}
            </div>

            <div style={{fontSize: 56, fontWeight: 900, color: '#FFFFFF', marginBottom: 28, lineHeight: 1.2}}>
              {briefing.convite}
            </div>

            <div
              style={{
                fontSize: 38,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '1.5px',
                background: 'linear-gradient(135deg, #0284C7, #0369A1)',
                padding: '16px 40px',
                borderRadius: 22,
                border: '2px solid rgba(56, 189, 248, 0.6)',
                boxShadow: '0 10px 35px rgba(2, 132, 199, 0.6)',
              }}
            >
              {briefing.arroba}
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
