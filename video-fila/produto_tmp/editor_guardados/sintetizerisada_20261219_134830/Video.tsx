import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  Audio,
  staticFile,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Img,
  OffthreadVideo,
  Composition,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import briefing from './briefing.json';
import {Karaoke} from '../../lib/karaoke';

const {fontFamily} = loadFont();

const COR_marca = briefing.cores.marca;
const COR_apoio = briefing.cores.apoio;
const COR_texto_sobre = briefing.cores.texto_sobre_marca;

const palavrasKaraoke = briefing.palavras
  .filter((w) => w.cena !== 4 && w.cena !== 0 && w.cena !== 1 && w.cena !== 3)
  .map((w, idx, arr) => ({
    ...w,
    quebraAntes: idx > 0 && w.cena !== arr[idx - 1].cena,
  }));

const Raiz: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const progresso = Math.min(100, Math.max(0, (frame / durationInFrames) * 100));

  return (
    <AbsoluteFill style={{backgroundColor: '#0B0D13', fontFamily}}>
      <Audio src={staticFile('narracao.mp3')} volume={1.0} />
      <Audio src={staticFile('trilha.mp3')} volume={0.12} />

      {briefing.cenas.map((cena) => {
        const from = Math.round(cena.ini * 30);
        const duration = Math.round((cena.fim - cena.ini) * 30);
        return (
          <Sequence key={cena.n} from={from} durationInFrames={duration}>
            <CenaItem cena={cena} />
          </Sequence>
        );
      })}

      <div
        style={{
          position: 'absolute',
          top: 152,
          left: 60,
          right: 60,
          height: 8,
          borderRadius: 4,
          backgroundColor: 'rgba(255, 255, 255, 0.16)',
          overflow: 'hidden',
          zIndex: 95,
        }}
      >
        <div
          style={{
            width: `${progresso}%`,
            height: '100%',
            backgroundColor: COR_marca,
            borderRadius: 4,
          }}
        />
      </div>

      <Karaoke
        palavras={palavrasKaraoke}
        fontFamily={fontFamily}
        destaque={COR_marca}
        textoDestaque={COR_texto_sobre}
        base={360}
        tamanho={48}
      />
    </AbsoluteFill>
  );
};

const CenaItem: React.FC<{cena: (typeof briefing.cenas)[0]}> = ({cena}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const zoom = interpolate(frame, [0, 150], [1.0, 1.08], {
    extrapolateRight: 'clamp',
  });

  const fadeIn = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 100},
  });

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      {cena.tipo === 'pergunta' && (() => {
        const durFrames = Math.max(1, Math.round((cena.fim - cena.ini) * fps));
        const bgZoom = interpolate(frame, [0, durFrames], [1.0, 1.24], {
          extrapolateRight: 'clamp',
        });
        const bgPanX = interpolate(frame, [0, durFrames], [0, -48], {
          extrapolateRight: 'clamp',
        });
        const bgPanY = interpolate(frame, [0, durFrames], [0, -24], {
          extrapolateRight: 'clamp',
        });
        const palavrasCena0 = briefing.palavras.filter((w) => w.cena === 0);
        const seloSpring = spring({
          frame: Math.max(0, frame - 48),
          fps,
          config: {damping: 12, stiffness: 110},
        });
        const barraLargura = interpolate(frame, [25, 115], [0, 100], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const tLocal = frame / fps;

        return (
          <AbsoluteFill>
            {cena.foto && (
              <Img
                src={staticFile(cena.foto)}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transform: `scale(${bgZoom}) translate(${bgPanX}px, ${bgPanY}px)`,
                }}
              />
            )}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(11,13,19,0.58) 0%, rgba(17,24,39,0.52) 48%, rgba(11,13,19,0.88) 100%)',
              }}
            />

            <div
              style={{
                position: 'absolute',
                top: 195,
                left: 60,
                right: 60,
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  backgroundColor: COR_marca,
                  color: COR_texto_sobre,
                  padding: '14px 32px',
                  borderRadius: 32,
                  fontSize: 32,
                  fontWeight: 900,
                  letterSpacing: '0.8px',
                  textTransform: 'uppercase',
                  boxShadow: '0 10px 28px rgba(255, 169, 77, 0.45)',
                  transform: `scale(${seloSpring}) translateY(${(1 - seloSpring) * -20}px)`,
                  opacity: seloSpring,
                }}
              >
                {briefing.gancho_tela}
              </div>
            </div>

            <div
              style={{
                position: 'absolute',
                top: '33%',
                left: 60,
                right: 60,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 28,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  columnGap: 18,
                  rowGap: 14,
                  textAlign: 'center',
                }}
              >
                {palavrasCena0.map((w, idx) => {
                  const wFrame = Math.max(0, Math.round(w.ini * fps) - 4);
                  const pop = spring({
                    frame: Math.max(0, frame - wFrame),
                    fps,
                    config: {damping: 13, stiffness: 140},
                  });
                  const destaquePalavra = idx === 1 || idx === 2 || idx === 5 || idx === 6;
                  const jaFalou = tLocal >= w.ini;
                  return (
                    <span
                      key={idx}
                      style={{
                        color: destaquePalavra && jaFalou ? COR_texto_sobre : '#FFFFFF',
                        backgroundColor:
                          destaquePalavra && jaFalou ? COR_marca : 'transparent',
                        padding: destaquePalavra && jaFalou ? '4px 16px' : '4px 2px',
                        borderRadius: 16,
                        fontSize: 66,
                        fontWeight: 900,
                        lineHeight: 1.15,
                        textShadow:
                          destaquePalavra && jaFalou
                            ? 'none'
                            : '0 6px 24px rgba(0,0,0,0.9)',
                        transform: `scale(${0.75 + pop * 0.25}) translateY(${(1 - pop) * 28}px)`,
                        opacity: pop,
                      }}
                    >
                      {idx === palavrasCena0.length - 1 ? `${w.p}?` : w.p}
                    </span>
                  );
                })}
              </div>

              <div
                style={{
                  width: 320,
                  height: 10,
                  borderRadius: 5,
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${barraLargura}%`,
                    height: '100%',
                    backgroundColor: COR_marca,
                    borderRadius: 5,
                  }}
                />
              </div>
            </div>
          </AbsoluteFill>
        );
      })()}

      {(cena.tipo === 'dono' || cena.tipo === 'real') && (
        <AbsoluteFill>
          {cena.video && (
            <OffthreadVideo
              src={staticFile(cena.video)}
              muted
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${zoom})`,
              }}
            />
          )}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(11,13,19,0.7) 0%, transparent 40%, transparent 60%, rgba(11,13,19,0.85) 100%)',
            }}
          />

          {cena.rotulo && (
            <div
              style={{
                position: 'absolute',
                top: 180,
                left: 60,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                backgroundColor: 'rgba(31, 41, 55, 0.88)',
                padding: '12px 28px',
                borderRadius: 24,
                border: `1.5px solid ${COR_marca}40`,
                boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
                transform: `scale(${fadeIn})`,
              }}
            >
              <div
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: '50%',
                  backgroundColor: COR_marca,
                  boxShadow: `0 0 12px ${COR_marca}`,
                }}
              />
              <span
                style={{
                  color: '#FFFFFF',
                  fontSize: 32,
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                }}
              >
                {cena.rotulo}
              </span>
            </div>
          )}

          {cena.n === 3 && (
            <div
              style={{
                position: 'absolute',
                top: 180,
                right: 60,
                backgroundColor: COR_marca,
                color: COR_texto_sobre,
                padding: '12px 24px',
                borderRadius: 20,
                fontSize: 32,
                fontWeight: 900,
                boxShadow: '0 8px 25px rgba(255,169,77,0.5)',
              }}
            >
              ✓ 24h Automático
            </div>
          )}

          <div
            style={{
              position: 'absolute',
              top: 310,
              left: 60,
              right: 60,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              pointerEvents: 'none',
              zIndex: 80,
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(11, 13, 19, 0.88)',
                color: '#FFFFFF',
                padding: '16px 32px',
                borderRadius: 24,
                border: `1.5px solid ${COR_marca}60`,
                boxShadow: '0 12px 35px rgba(0,0,0,0.7)',
                fontSize: 42,
                fontWeight: 900,
                textAlign: 'center',
                lineHeight: 1.25,
                textTransform: 'uppercase',
                maxWidth: 960,
              }}
            >
              {cena.n === 1 ? 'WhatsApp apitando sem parar' : 'Agenda cheia de forma automática'}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {cena.tipo === 'veo' && (
        <AbsoluteFill>
          {cena.video && (
            <OffthreadVideo
              src={staticFile(cena.video)}
              muted
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${zoom})`,
              }}
            />
          )}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(11,13,19,0.85) 0%, rgba(31,41,55,0.75) 50%, rgba(11,13,19,0.9) 100%)',
            }}
          />

          {cena.rotulo && (
            <div
              style={{
                position: 'absolute',
                top: 180,
                left: 60,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                backgroundColor: 'rgba(31, 41, 55, 0.9)',
                padding: '12px 28px',
                borderRadius: 24,
                border: `1.5px solid ${COR_marca}40`,
                boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
              }}
            >
              <div
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: '50%',
                  backgroundColor: COR_marca,
                  boxShadow: `0 0 12px ${COR_marca}`,
                }}
              />
              <span
                style={{
                  color: '#FFFFFF',
                  fontSize: 32,
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                }}
              >
                {cena.rotulo}
              </span>
            </div>
          )}

          <div
            style={{
              position: 'absolute',
              top: 310,
              left: 60,
              right: 60,
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
              backgroundColor: 'rgba(11, 13, 19, 0.90)',
              padding: '32px 28px',
              borderRadius: 32,
              border: `2px solid ${COR_marca}55`,
              boxShadow: '0 18px 45px rgba(0, 0, 0, 0.75)',
            }}
          >
            <div
              style={{
                alignSelf: 'flex-start',
                backgroundColor: '#1F2937',
                color: '#FFFFFF',
                padding: '22px 30px',
                borderRadius: '26px 26px 26px 6px',
                maxWidth: '88%',
                fontSize: 36,
                fontWeight: 700,
                lineHeight: 1.3,
                boxShadow: '0 8px 22px rgba(0,0,0,0.6)',
                border: '1.5px solid rgba(255,255,255,0.22)',
                transform: `scale(${spring({frame: Math.max(0, frame - 6), fps, config: {damping: 14, stiffness: 130}})})`,
              }}
            >
              Tem horário livre hoje às 15h? 💇‍♂️
            </div>

            <div
              style={{
                alignSelf: 'flex-end',
                backgroundColor: COR_marca,
                color: '#111827',
                padding: '24px 32px',
                borderRadius: '26px 26px 6px 26px',
                maxWidth: '90%',
                fontSize: 38,
                fontWeight: 900,
                lineHeight: 1.28,
                boxShadow: `0 10px 30px ${COR_marca}66`,
                border: '2px solid rgba(255,255,255,0.35)',
                transform: `scale(${spring({frame: Math.max(0, frame - 32), fps, config: {damping: 13, stiffness: 120}})})`,
              }}
            >
              🤖 Horário confirmado automaticamente! Tudo certo para às 15h.
            </div>

            <div
              style={{
                alignSelf: 'center',
                backgroundColor: 'rgba(255,255,255,0.08)',
                color: '#E5E7EB',
                padding: '10px 24px',
                borderRadius: 16,
                fontSize: 32,
                fontWeight: 700,
                letterSpacing: '0.8px',
                border: '1px solid rgba(255,255,255,0.16)',
              }}
            >
              Simulação • WhatsApp
            </div>
          </div>
        </AbsoluteFill>
      )}

      {cena.tipo === 'cartao' && (
        <AbsoluteFill>
          {cena.foto && (
            <Img
              src={staticFile(cena.foto)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'blur(8px)',
                transform: `scale(${zoom})`,
              }}
            />
          )}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(11, 13, 19, 0.88)',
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
              padding: '0 60px',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontSize: 76,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '2px',
                marginBottom: 24,
                textShadow: `0 0 40px ${COR_marca}60`,
              }}
            >
              {briefing.marca}
            </div>

            <div
              style={{
                fontSize: 38,
                fontWeight: 700,
                color: '#E5E7EB',
                maxWidth: 850,
                lineHeight: 1.3,
                marginBottom: 45,
              }}
            >
              {briefing.gancho_tela}
            </div>

            <div
              style={{
                backgroundColor: 'rgba(255,255,255,0.08)',
                color: COR_marca,
                padding: '14px 36px',
                borderRadius: 24,
                fontSize: 32,
                fontWeight: 800,
                letterSpacing: '1px',
                marginBottom: 45,
                border: `1.5px solid ${COR_marca}40`,
              }}
            >
              {briefing.arroba}
            </div>

            <div
              style={{
                backgroundColor: COR_marca,
                color: COR_texto_sobre,
                padding: '24px 50px',
                borderRadius: 36,
                fontSize: 40,
                fontWeight: 900,
                textTransform: 'uppercase',
                letterSpacing: '1.5px',
                boxShadow: `0 15px 45px ${COR_marca}70`,
                transform: `scale(${1 + Math.sin(frame * 0.15) * 0.04})`,
              }}
            >
              {briefing.convite}
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={Raiz}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={Math.ceil(briefing.duracao_s * 30)}
    />
  );
};
