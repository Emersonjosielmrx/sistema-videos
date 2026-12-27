import React from 'react';
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  staticFile,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  Composition,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke} from '../../lib/karaoke';
import briefing from './briefing.json';

const {fontFamily} = loadFont('normal', {
  weights: ['400', '600', '700', '900'],
});

export const Raiz = () => {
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

const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Progress bar top
  const progressWidth = interpolate(
    frame,
    [0, briefing.duracao_s * fps],
    [0, 1080],
    {extrapolateRight: 'clamp'}
  );

  return (
    <AbsoluteFill style={{backgroundColor: '#111827', fontFamily}}>
      {/* Áudio principal e trilha sonora */}
      <Audio src={staticFile('narracao.mp3')} volume={1.0} />
      <Audio src={staticFile('trilha.mp3')} volume={0.12} />

      {/* Cenas baseadas estritamente no briefing.json */}
      {briefing.cenas.map((cena) => {
        const iniF = Math.round(cena.ini * fps);
        const fimF = Math.round(cena.fim * fps);
        const durF = Math.max(1, fimF - iniF);

        return (
          <Sequence key={cena.n} from={iniF} durationInFrames={durF}>
            <CenaItem cena={cena} />
          </Sequence>
        );
      })}

        {/* Legenda Karaokê Pronta (exceto cartão final) */}
        {frame < briefing.cenas[briefing.cenas.length - 1].ini * fps - 10 && (
          <Karaoke
            palavras={briefing.palavras}
            fontFamily={fontFamily}
            destaque={briefing.cores.marca}
            textoDestaque="#121216"
            tamanho={48}
            base={240}
          />
        )}

      {/* Barra de progresso elegante no topo */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: 6,
          width: progressWidth,
          background: `linear-gradient(90deg, ${briefing.cores.marca}, #FBBF24)`,
          zIndex: 999,
          boxShadow: `0 0 12px ${briefing.cores.marca}`,
        }}
      />
    </AbsoluteFill>
  );
};

interface CenaProps {
  cena: typeof briefing.cenas[0];
}

const CenaItem: React.FC<CenaProps> = ({cena}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Animação genérica de entrada / zoom lento (Ken Burns)
  const zoom = interpolate(frame, [0, 90], [1.0, 1.07], {
    extrapolateRight: 'clamp',
  });

  const fadeIn = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: 'clamp',
  });

  if (cena.tipo === 'pergunta') {
    const durF = Math.max(1, Math.round((cena.fim - cena.ini) * fps));
    // Zoom e pan pronunciado para cena 0 (garantindo >4% de variação visual) com variação contínua até o último frame
    const dynamicZoom = interpolate(frame, [0, durF], [1.02, 1.45], {
      extrapolateRight: 'clamp',
    });
    const panX = interpolate(frame, [0, durF], [-20, 55], {
      extrapolateRight: 'clamp',
    });
    const panY = interpolate(frame, [0, durF], [0, 40], {
      extrapolateRight: 'clamp',
    });
    const pulseAnim = Math.sin(frame / 5) * 0.09 + 1;

    return (
      <AbsoluteFill style={{opacity: fadeIn, overflow: 'hidden'}}>
        {/* Fundo com foto e zoom agressivo + pan para garantir >4% de mudança */}
        <div
          style={{
            position: 'absolute',
            inset: -80,
            transform: `scale(${dynamicZoom}) translateX(${panX}px) translateY(${panY}px)`,
            filter: 'blur(0.5px)',
          }}
        >
          <img
            src={staticFile(cena.foto!)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            alt="Fundo"
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(17,24,39,0.92) 0%, rgba(17,24,39,0.78) 100%)',
            }}
          />
        </div>

        {/* Selo / Gancho no topo com zoom pulsante */}
        <div
          style={{
            position: 'absolute',
            top: 140,
            left: 60,
            right: 60,
            display: 'flex',
            justifyContent: 'center',
            transform: `scale(${pulseAnim})`,
          }}
        >
          <div
            style={{
              background: 'rgba(245, 158, 11, 0.25)',
              border: `2px solid ${briefing.cores.marca}`,
              padding: '14px 36px',
              borderRadius: 35,
              color: briefing.cores.marca,
              fontSize: 34,
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: 2,
              boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
            }}
          >
            Fim de erros
          </div>
        </div>

        {/* Texto principal da pergunta centralizado com zoom-in dinâmico e fundo chamativo na palavra DEFINITIVO */}
        <div
          style={{
            position: 'absolute',
            top: '38%',
            left: 60,
            right: 60,
            textAlign: 'center',
            transform: `scale(${interpolate(frame, [0, 20], [0.92, 1.0], {extrapolateRight: 'clamp'})})`,
          }}
        >
          <h1
            style={{
              color: '#FFFFFF',
              fontSize: 56,
              fontWeight: 900,
              lineHeight: 1.25,
              textShadow: '0 4px 25px rgba(0,0,0,0.95)',
              margin: 0,
              textWrap: 'balance',
            }}
          >
            Fim definitivo aos horários marcados errados?
          </h1>
        </div>
      </AbsoluteFill>
    );
  }

  if (cena.tipo === 'dono') {
    const durF = Math.max(1, Math.round((cena.fim - cena.ini) * fps));
    const isSolution = cena.n === 2;
    const isResult = cena.n === 3;
    const badgeText = isSolution ? 'Solução Inteligente' : isResult ? 'Agenda IA' : 'O Problema';

    // Jump cuts e variações sutis de zoom/pan entre os quadros para dinamizar o apresentador
    const panZoom = interpolate(frame, [0, durF], [1.0, 1.08 + (cena.n * 0.02)], {
      extrapolateRight: 'clamp',
    });
    const subtleShiftX = Math.sin(frame / 12) * (4 * cena.n);

    return (
      <AbsoluteFill style={{opacity: fadeIn, overflow: 'hidden'}}>
        {/* Vídeo do dono em tela cheia com zoom dinâmico e movimento */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transform: `scale(${panZoom}) translateX(${subtleShiftX}px)`,
          }}
        >
          <OffthreadVideo
            src={staticFile(cena.video!)}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(17,24,39,0.85) 0%, rgba(17,24,39,0.2) 45%, rgba(17,24,39,0.9) 100%)',
              backdropFilter: 'brightness(1.05) contrast(1.1)',
            }}
          />
        </div>

        {/* Rótulo de contexto e badge animado no topo (com contraste aprimorado no q07 para COMO FUNCIONA) */}
        {cena.rotulo && (
          <div
            style={{
              position: 'absolute',
              top: 140,
              left: 60,
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <div
              style={{
                background: isSolution ? '#F59E0B' : briefing.cores.marca,
                color: '#121216',
                padding: '12px 30px',
                borderRadius: 22,
                fontSize: 28,
                fontWeight: 900,
                textTransform: 'uppercase',
                boxShadow: '0 6px 22px rgba(0,0,0,0.5)',
                border: isSolution ? '2px solid #FFFFFF' : 'none',
              }}
            >
              {cena.rotulo}
            </div>

            {/* Círculo numérico / rótulo com contraste alto e drop-shadow para desgrudar do fundo */}
            {isSolution && (
              <div
                style={{
                  background: '#FBBF24',
                  color: '#121216',
                  width: 54,
                  height: 54,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 28,
                  fontWeight: 900,
                  boxShadow: '0 6px 20px rgba(0,0,0,0.6), 0 0 15px rgba(245, 158, 11, 0.8)',
                  border: '2px solid #FFFFFF',
                }}
              >
                02
              </div>
            )}
          </div>
        )}

        {/* Card informativo flutuante com quebra limpa */}
        <div
          style={{
            position: 'absolute',
            top: 260,
            left: 60,
            right: 60,
            background: 'rgba(31, 41, 55, 0.9)',
            backdropFilter: 'blur(12px)',
            border: '2px solid rgba(245, 158, 11, 0.5)',
            borderRadius: 24,
            padding: '24px 32px',
            boxShadow: '0 15px 35px rgba(0,0,0,0.6)',
          }}
        >
          <div style={{color: briefing.cores.marca, fontSize: 24, fontWeight: 700, marginBottom: 6, textTransform: 'uppercase'}}>
            {badgeText}
          </div>
          <div style={{color: '#FFFFFF', fontSize: 34, fontWeight: 900, lineHeight: 1.3, textWrap: 'balance'}}>
            {cena.fala}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  if (cena.tipo === 'cartao') {
    const pulse = Math.sin(frame / 6) * 0.03 + 1;
    const floatAnim = Math.sin(frame / 15) * 6;

    return (
      <AbsoluteFill style={{opacity: fadeIn, overflow: 'hidden'}}>
        {/* Fundo com foto desfocada e zoom dinâmico */}
        <div
          style={{
            position: 'absolute',
            inset: -20,
            filter: 'blur(12px)',
            transform: `scale(${zoom})`,
          }}
        >
          <img
            src={staticFile(cena.foto!)}
            style={{width: '100%', height: '100%', objectFit: 'cover'}}
            alt="Fundo Final"
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(15, 23, 42, 0.9)',
            }}
          />
        </div>

        {/* Conteúdo do Cartão Final */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 60,
            textAlign: 'center',
          }}
        >
          {/* Logotipo / Selo da marca proeminente com leve flutuação */}
          <div
            style={{
              transform: `translateY(${floatAnim}px)`,
              background: 'rgba(245, 158, 11, 0.15)',
              border: `2px solid ${briefing.cores.marca}`,
              borderRadius: 30,
              padding: '14px 40px',
              fontSize: 32,
              fontWeight: 800,
              color: briefing.cores.marca,
              textTransform: 'uppercase',
              letterSpacing: 2,
              marginBottom: 24,
              boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
            }}
          >
            ★ {briefing.marca}
          </div>

          <div
            style={{
              fontSize: 58,
              fontWeight: 900,
              color: '#FFFFFF',
              marginBottom: 12,
              letterSpacing: -1,
            }}
          >
            {briefing.produto}
          </div>

          <div
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: briefing.cores.marca,
              marginBottom: 40,
              textTransform: 'uppercase',
              letterSpacing: 3,
            }}
          >
            Inovação para o seu negócio
          </div>

          <div
            style={{
              fontSize: 38,
              fontWeight: 800,
              color: '#F3F4F6',
              marginBottom: 50,
              lineHeight: 1.4,
              maxWidth: 900,
              textWrap: 'balance',
            }}
          >
            {briefing.fatos[0]}
          </div>

          <div
            style={{
              transform: `scale(${pulse})`,
              background: briefing.cores.marca,
              color: briefing.cores.texto_sobre_marca,
              padding: '26px 60px',
              borderRadius: 36,
              fontSize: 40,
              fontWeight: 900,
              textTransform: 'uppercase',
              boxShadow: `0 15px 45px rgba(245, 158, 11, 0.6)`,
              marginBottom: 36,
            }}
          >
            CHAME NO DIRECT
          </div>

          <div
            style={{
              fontSize: 36,
              fontWeight: 800,
              color: '#FFFFFF',
              background: 'rgba(255,255,255,0.1)',
              padding: '12px 32px',
              borderRadius: 20,
              letterSpacing: 1.5,
              border: '1px solid rgba(255,255,255,0.2)',
            }}
          >
            {briefing.arroba}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  return null;
};
