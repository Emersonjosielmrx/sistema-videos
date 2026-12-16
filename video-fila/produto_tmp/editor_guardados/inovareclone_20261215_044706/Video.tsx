import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from 'remotion';
import {Karaoke, PalavraK} from '../../lib/karaoke';
// @ts-ignore
import briefingJson from './briefing.json';

interface Briefing {
  marca: string;
  produto: string;
  cores: {
    marca: string;
    apoio: string;
    fundo_escuro: string;
    destaque: string;
    texto_sobre_marca: string;
  };
  arroba: string;
  convite: string;
  convite_voz: string;
  titulo: string;
  gancho_tela: string;
  duracao_s: number;
  cenas: Array<{
    n: number;
    ini: number;
    fim: number;
    tipo: string;
    fala: string;
    rotulo?: string | null;
    foto?: string;
    video?: string;
  }>;
  palavras: PalavraK[];
}

const briefing = briefingJson as unknown as Briefing;
const FPS = 30;

const CyberneticMonitor: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = Math.sin(frame * 0.15) * 0.5 + 0.5;

  return (
    <div
      style={{
        position: 'absolute',
        top: 60,
        right: 60,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: 6,
        fontFamily: 'monospace',
        zIndex: 50,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          background: 'rgba(11, 13, 19, 0.85)',
          border: '1px solid rgba(239, 68, 68, 0.4)',
          borderRadius: 8,
          padding: '6px 12px',
          boxShadow: '0 0 15px rgba(239, 68, 68, 0.2)',
        }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: '#EF4444',
            boxShadow: `0 0 ${8 * pulse + 4}px #EF4444`,
          }}
        />
        <span style={{color: '#EF4444', fontSize: 13, fontWeight: 700, letterSpacing: 1}}>
          STATUS: ATENÇÃO CRÍTICA
        </span>
      </div>
      <div
        style={{
          background: 'rgba(11, 13, 19, 0.85)',
          border: '1px solid rgba(139, 92, 246, 0.3)',
          borderRadius: 8,
          padding: '8px 12px',
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
          fontSize: 11,
          color: '#A78BFA',
        }}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', width: 140}}>
          <span>ALCANCE:</span>
          <span style={{color: '#EF4444', fontWeight: 'bold'}}>-78.4%</span>
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', width: 140}}>
          <span>CLIENTES:</span>
          <span style={{color: '#EF4444', fontWeight: 'bold'}}>ZERADOS</span>
        </div>
        <div style={{height: 16, display: 'flex', alignItems: 'center', overflow: 'hidden'}}>
          <svg width="140" height="16" viewBox="0 0 140 16">
            <path
              d="M0 8 L20 8 L25 2 L30 14 L35 4 L40 12 L45 8 L140 8"
              fill="none"
              stroke="#EF4444"
              strokeWidth="1.5"
              strokeDasharray="140"
              strokeDashoffset={Math.sin(frame * 0.2) * 10}
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

const RPGGoldFrame: React.FC<{children: React.ReactNode; label?: string}> = ({children, label}) => {
  return (
    <div
      style={{
        position: 'relative',
        padding: '12px 20px',
        background: 'linear-gradient(135deg, rgba(20, 20, 30, 0.9), rgba(10, 10, 15, 0.9))',
        border: '2px solid rgba(139, 92, 246, 0.6)',
        borderRadius: 12,
        boxShadow: '0 8px 25px rgba(0,0,0,0.6)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4,
        maxWidth: 900,
        margin: '0 auto',
      }}
    >
      {label && (
        <div
          style={{
            position: 'absolute',
            top: -12,
            background: briefing.cores.marca,
            color: '#FFFFFF',
            fontWeight: 800,
            fontSize: 12,
            padding: '2px 14px',
            borderRadius: 6,
            letterSpacing: 1,
            boxShadow: '0 2px 8px rgba(0,0,0,0.4)',
            textTransform: 'uppercase',
          }}
        >
          {label}
        </div>
      )}
      {children}
    </div>
  );
};

export const VideoPrincipal: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const bgScale = interpolate(frame, [0, briefing.duracao_s * fps], [1, 1.08], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#07080C', fontFamily: 'system-ui, sans-serif', overflow: 'hidden'}}>
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 30%, rgba(139, 92, 246, 0.15), rgba(7, 8, 12, 0.95) 70%)',
        }}
      />

      {/* Cenas 0: Pergunta / Gancho Inicial */}
      <Sequence from={0} durationInFrames={Math.round(4.88 * fps)}>
        {(() => {
          const sceneFrame = frame;
          const zoomBg = interpolate(sceneFrame, [0, Math.round(4.88 * fps)], [1, 1.35], {
            extrapolateRight: 'clamp',
          });
          const floatY = Math.sin(sceneFrame * 0.1) * 15;
          const elementOpacity = interpolate(sceneFrame, [0, 15], [0, 1], {
            extrapolateRight: 'clamp',
          });
          const textScale = interpolate(sceneFrame, [0, 15], [0.85, 1], {
            extrapolateRight: 'clamp',
          });

          return (
            <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
              <Img
                src={staticFile('img_0.jpg')}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transform: `scale(${zoomBg})`,
                }}
              />
              <AbsoluteFill style={{background: 'linear-gradient(to top, rgba(7,8,12,0.95) 0%, rgba(7,8,12,0.4) 50%, rgba(7,8,12,0.7) 100%)'}} />

              <div
                style={{
                  position: 'absolute',
                  top: 180 + floatY,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 16,
                  padding: '0 40px',
                  textAlign: 'center',
                  opacity: elementOpacity,
                  transform: `scale(${textScale})`,
                }}
              >
                <div
                  style={{
                    background: 'rgba(139, 92, 246, 0.3)',
                    border: '2px solid rgba(139, 92, 246, 0.8)',
                    padding: '10px 24px',
                    borderRadius: 30,
                    color: '#FFFFFF',
                    fontSize: 20,
                    fontWeight: 800,
                    letterSpacing: 2,
                    textTransform: 'uppercase',
                    boxShadow: '0 0 20px rgba(139, 92, 246, 0.5)',
                  }}
                >
                  {briefing.marca}
                </div>
                <h1
                  style={{
                    color: '#FFFFFF',
                    fontSize: 56,
                    fontWeight: 900,
                    lineHeight: 1.15,
                    textShadow: '0 4px 25px rgba(0,0,0,0.9), 0 0 30px rgba(139,92,246,0.4)',
                    maxWidth: 900,
                    margin: 0,
                  }}
                >
                  {briefing.gancho_tela}
                </h1>
              </div>
            </AbsoluteFill>
          );
        })()}
      </Sequence>

      {/* Cenas 1, 2, 3: Vídeos do Dono com Overlay Cibernético e RPG */}
      {briefing.cenas.map((cena) => {
        if (!cena.video) return null;
        const iniFrame = Math.round(cena.ini * fps);
        const durFrames = Math.round((cena.fim - cena.ini) * fps);

        return (
          <Sequence key={cena.n} from={iniFrame} durationInFrames={durFrames}>
            <AbsoluteFill>
              <OffthreadVideo
                src={staticFile(cena.video)}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
              <AbsoluteFill style={{background: 'linear-gradient(to top, rgba(7,8,12,0.9) 0%, transparent 40%, rgba(7,8,12,0.4) 100%)'}} />

              {cena.rotulo && cena.n !== 1 && (
                <div style={{position: 'absolute', bottom: 320, left: 60, right: 60}}>
                  <RPGGoldFrame label={cena.rotulo}>
                    <div style={{color: '#FFFFFF', fontSize: 22, fontWeight: 700, textAlign: 'center', lineHeight: 1.4}}>
                      {cena.fala}
                    </div>
                  </RPGGoldFrame>
                </div>
              )}
            </AbsoluteFill>
          </Sequence>
        );
      })}

      {/* Cena 4: Cartão final / CTA */}
      <Sequence from={Math.round(28.03 * fps)} durationInFrames={Math.round((briefing.duracao_s - 28.03) * fps)}>
        {(() => {
          const localFrame = frame - Math.round(28.03 * fps);
          const bgScaleFinal = interpolate(localFrame, [0, Math.round((briefing.duracao_s - 28.03) * fps)], [1, 1.1], {
            extrapolateRight: 'clamp',
          });
          const glowAlpha = Math.sin(localFrame * 0.15) * 0.3 + 0.7;

          return (
            <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
              <Img
                src={staticFile('img_4.jpg')}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transform: `scale(${bgScaleFinal})`,
                }}
              />
              <AbsoluteFill style={{background: 'rgba(7, 8, 12, 0.85)'}} />
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 24,
                  padding: '0 60px',
                  textAlign: 'center',
                  zIndex: 10,
                  transform: 'translateY(-60px)',
                }}
              >
                <div
                  style={{
                    background: briefing.cores.marca,
                    color: briefing.cores.texto_sobre_marca,
                    fontSize: 26,
                    fontWeight: 800,
                    padding: '12px 36px',
                    borderRadius: 16,
                    letterSpacing: 1.5,
                    boxShadow: `0 8px 30px rgba(139, 92, 246, ${glowAlpha})`,
                  }}
                >
                  @inovareclone
                </div>
                <div
                  style={{
                    background: 'linear-gradient(135deg, #8B5CF6, #7C3AED)',
                    color: '#FFFFFF',
                    fontSize: 24,
                    fontWeight: 800,
                    padding: '18px 40px',
                    borderRadius: 18,
                    boxShadow: '0 10px 35px rgba(139,92,246,0.6)',
                    border: '2px solid rgba(255,255,255,0.3)',
                    letterSpacing: 1,
                    textTransform: 'uppercase',
                    textAlign: 'center',
                    lineHeight: 1.3,
                  }}
                >
                  CHAME A GENTE NO DIRECT
                </div>
                <div style={{color: '#9CA3AF', fontSize: 20, fontWeight: 600, marginTop: 10}}>
                  {briefing.produto} — {briefing.marca}
                </div>
              </div>
            </AbsoluteFill>
          );
        })()}
      </Sequence>

      {/* Trilha Sonora & Narração (Áudio) */}
      <Sequence from={0}>
        <Audio src={staticFile('narracao.mp3')} volume={1.0} />
      </Sequence>
      <Sequence from={0}>
        <Audio src={staticFile('trilha.mp3')} volume={0.12} />
      </Sequence>

      {/* Legendas Karaoke */}
      <Karaoke
        palavras={briefing.palavras}
        fontFamily="system-ui, sans-serif"
        destaque={briefing.cores.destaque}
        textoDestaque="#FFFFFF"
        tamanho={44}
        base={300}
        maxLetras={28}
        pausaQuebra={0.6}
      />
    </AbsoluteFill>
  );
};

import {Composition} from 'remotion';

export const Raiz: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={VideoPrincipal}
      fps={FPS}
      width={1080}
      height={1920}
      durationInFrames={Math.ceil(briefing.duracao_s * FPS)}
    />
  );
};

