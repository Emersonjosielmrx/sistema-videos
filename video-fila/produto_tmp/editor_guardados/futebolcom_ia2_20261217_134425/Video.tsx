import React from 'react';
import {
  Composition,
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
  Audio,
  OffthreadVideo,
  Img,
  interpolate,
  spring,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke, PalavraK} from '../../lib/karaoke';
import {briefing} from './briefing';

const {fontFamily} = loadFont();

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
  const t = frame / fps;

  return (
    <AbsoluteFill style={{backgroundColor: briefing.cores.fundo_escuro, fontFamily, overflow: 'hidden'}}>
      {/* Áudio principal (Narradora + Som do dono) */}
      <Audio src={staticFile('narracao.mp3')} />
      {/* Trilha sonora */}
      <Audio src={staticFile('trilha.mp3')} volume={0.15} />

      {/* Cenas baseadas no briefing */}
      {briefing.cenas.map((cena) => {
        const duracaoFrames = Math.round((cena.fim - cena.ini) * fps);
        const inicioFrames = Math.round(cena.ini * fps);

        return (
          <Sequence key={cena.n} from={inicioFrames} durationInFrames={duracaoFrames}>
            <CenaItem cena={cena} />
          </Sequence>
        );
      })}

      {/* Barra de progresso superior */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 8,
          background: 'rgba(255,255,255,0.15)',
          zIndex: 100,
        }}
      >
        <div
          style={{
            width: `${(t / briefing.duracao_s) * 100}%`,
            height: '100%',
            background: briefing.cores.marca,
            boxShadow: `0 0 12px ${briefing.cores.marca}`,
          }}
        />
      </div>

      {/* Legenda Karaoke global / por cena (exceto cartão final) */}
      {t < 26.08 && (
        <Karaoke
          palavras={briefing.palavras as PalavraK[]}
          fontFamily={fontFamily}
          destaque={briefing.cores.destaque}
          tamanho={44}
          base={320}
        />
      )}
    </AbsoluteFill>
  );
};

const CenaItem: React.FC<{cena: typeof briefing.cenas[0]}> = ({cena}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tLocal = frame / fps;
  const duracaoCenaFrames = Math.round((cena.fim - cena.ini) * fps);

  // Zoom de fundo dinâmico e forte para evitar cena parada (mínimo 4% de mudança entre 20% e 80%)
  const scale = interpolate(frame, [0, duracaoCenaFrames], [1.0, 1.25], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const panX = interpolate(frame, [0, duracaoCenaFrames], [0, 40], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  switch (cena.tipo) {
    case 'pergunta': {
      return (
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
          {/* Fundo com foto e zoom */}
          <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
            <Img
              src={staticFile(cena.foto!)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${scale})`,
                filter: 'brightness(0.35) contrast(1.1)',
              }}
            />
          </div>

          {/* Gradiente escuro superior/inferior */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(0,0,0,0.8) 0%, rgba(49,6,15,0.7) 50%, rgba(0,0,0,0.9) 100%)',
            }}
          />

          {/* Gancho / Selo Superior com animação de entrada contínua */}
          <div
            style={{
              position: 'absolute',
              top: 180 + Math.sin(tLocal * 4) * 15,
              background: briefing.cores.apoio,
              color: '#000000',
              padding: '12px 32px',
              borderRadius: 30,
              fontSize: 32,
              fontWeight: 900,
              textTransform: 'uppercase',
              boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
              letterSpacing: 1,
              transform: `scale(${interpolate(tLocal, [0, 0.5, duracaoCenaFrames/fps], [0.8, 1.05, 1.0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})})`,
            }}
          >
            CARDÁPIO QUE TRAVA NO CELULAR?
          </div>

          {/* Texto central gigante / cinético simplificado conforme briefing */}
          <div
            style={{
              position: 'absolute',
              left: 60,
              right: 60,
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
              alignItems: 'center',
              transform: `translateY(${Math.sin(tLocal * 5) * 10}px)`,
            }}
          >
            <div
              style={{
                fontSize: 64,
                fontWeight: 900,
                color: '#FFFFFF',
                lineHeight: 1.15,
                textTransform: 'uppercase',
                textShadow: '0 4px 25px rgba(0,0,0,0.9)',
                fontFamily,
              }}
            >
              CARDÁPIO QUE <span style={{color: briefing.cores.apoio, textShadow: `0 0 25px ${briefing.cores.apoio}`}}>TRAVA</span> NO <span style={{color: briefing.cores.apoio, textShadow: `0 0 25px ${briefing.cores.apoio}`}}>CELULAR</span>?
            </div>

            <div
              style={{
                fontSize: 36,
                fontWeight: 700,
                color: briefing.cores.apoio,
                background: 'rgba(0,0,0,0.6)',
                padding: '8px 24px',
                borderRadius: 16,
                border: `2px solid ${briefing.cores.apoio}`,
              }}
            >
              {briefing.marca}
            </div>
          </div>
        </AbsoluteFill>
      );
    }

    case 'dono': {
      const rotulo = cena.rotulo;
      return (
        <AbsoluteFill>
          {/* Vídeo do dono em tela cheia (mudo) */}
          <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
            <OffthreadVideo
              src={staticFile(cena.video!)}
              muted
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${scale})`,
              }}
            />
          </div>

          {/* Véu escuro suave nas bordas para destacar o texto superior e legenda */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(0,0,0,0.7) 0%, transparent 35%, transparent 65%, rgba(0,0,0,0.85) 100%)',
            }}
          />

          {/* Rótulo no alto (zona segura y 150–420, acima do rosto) */}
          {rotulo && (
            <div
              style={{
                position: 'absolute',
                top: 160,
                left: 60,
                display: 'flex',
                alignItems: 'center',
                gap: 16,
              }}
            >
              <div
                style={{
                  background: briefing.cores.marca,
                  color: '#FFFFFF',
                  padding: '10px 28px',
                  borderRadius: 20,
                  fontSize: 32,
                  fontWeight: 900,
                  textTransform: 'uppercase',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.6)',
                }}
              >
                {rotulo}
              </div>
              <div
                style={{
                  background: 'rgba(0,0,0,0.7)',
                  backdropFilter: 'blur(10px)',
                  border: '1.5px solid rgba(255,255,255,0.2)',
                  color: '#FFFFFF',
                  padding: '10px 24px',
                  borderRadius: 20,
                  fontSize: 28,
                  fontWeight: 700,
                }}
              >
                Restaurantes & Delivery
              </div>
            </div>
          )}

          {/* Se for a cena 2 (como funciona), adicionamos um card flutuante lateral simulando IA no WhatsApp */}
          {cena.n === 2 && (
            <div
              style={{
                position: 'absolute',
                right: 60,
                top: 450,
                width: 420,
                background: 'rgba(15, 23, 42, 0.9)',
                backdropFilter: 'blur(12px)',
                border: `2px solid ${briefing.cores.marca}`,
                borderRadius: 24,
                padding: 24,
                boxShadow: '0 20px 40px rgba(0,0,0,0.8)',
                transform: `translateY(${Math.sin(tLocal * 4) * 10}px)`,
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16}}>
                <div style={{width: 14, height: 14, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 10px #22c55e'}} />
                <span style={{color: '#FFFFFF', fontSize: 26, fontWeight: 800}}>IA no WhatsApp</span>
              </div>
              <div style={{fontSize: 22, color: '#E2E8F0', lineHeight: 1.4, marginBottom: 12}}>
                "Olá! Gostaria de ver o cardápio com fotos."
              </div>
              <div style={{fontSize: 20, color: briefing.cores.apoio, fontWeight: 700, background: 'rgba(250,204,21,0.1)', padding: '10px 14px', borderRadius: 12}}>
                🤖 Enviando cardápio digital interativo...
              </div>
            </div>
          )}
        </AbsoluteFill>
      );
    }

    case 'imagem': {
      const rotulo = cena.rotulo;
      return (
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
          {/* Fundo com foto e zoom */}
          <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
            <Img
              src={staticFile(cena.foto!)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${scale})`,
                filter: 'brightness(0.4) contrast(1.1)',
              }}
            />
          </div>

          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(0,0,0,0.8) 0%, rgba(49,6,15,0.6) 50%, rgba(0,0,0,0.9) 100%)',
            }}
          />

          {/* Rótulo */}
          {rotulo && (
            <div
              style={{
                position: 'absolute',
                top: 160,
                left: 60,
                background: briefing.cores.apoio,
                color: '#000000',
                padding: '10px 28px',
                borderRadius: 20,
                fontSize: 32,
                fontWeight: 900,
                textTransform: 'uppercase',
                boxShadow: '0 8px 20px rgba(0,0,0,0.6)',
              }}
            >
              {rotulo}
            </div>
          )}

          {/* Cards / Checklist interativo na tela com contraste alto e texto limpo */}
          <div
            style={{
              position: 'absolute',
              left: 60,
              right: 60,
              top: 350,
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
              transform: `translateY(${Math.sin(tLocal * 4) * 12}px)`,
            }}
          >
            <div
              style={{
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)',
                border: `3px solid ${briefing.cores.apoio}`,
                borderRadius: 24,
                padding: '28px 36px',
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                boxShadow: '0 20px 40px rgba(0,0,0,0.8)',
              }}
            >
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: '50%',
                  background: '#22c55e',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  color: '#FFFFFF',
                  fontSize: 28,
                  fontWeight: 900,
                  boxShadow: '0 0 15px #22c55e',
                }}
              >
                ✓
              </div>
              <div>
                <div style={{color: '#0F172A', fontSize: 32, fontWeight: 900}}>FOTOS REAIS</div>
                <div style={{color: '#334155', fontSize: 22, marginTop: 4, fontWeight: 700}}>Dão água na boca</div>
              </div>
            </div>

            <div
              style={{
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)',
                border: `3px solid ${briefing.cores.marca}`,
                borderRadius: 24,
                padding: '28px 36px',
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                boxShadow: '0 20px 40px rgba(0,0,0,0.8)',
              }}
            >
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: '50%',
                  background: briefing.cores.marca,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  color: '#FFFFFF',
                  fontSize: 28,
                  fontWeight: 900,
                  boxShadow: `0 0 15px ${briefing.cores.marca}`,
                }}
              >
                💬
              </div>
              <div>
                <div style={{color: '#0F172A', fontSize: 32, fontWeight: 900}}>SEM COMPLICAÇÃO</div>
                <div style={{color: '#334155', fontSize: 22, marginTop: 4, fontWeight: 700}}>Cardápio visual prático</div>
              </div>
            </div>
          </div>
        </AbsoluteFill>
      );
    }

    case 'cartao': {
      const pulse = Math.sin(tLocal * 6) * 0.05 + 1.0;
      return (
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
          {/* Fundo com foto desfocada e véu da marca */}
          <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
            <Img
              src={staticFile(cena.foto!)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${scale})`,
                filter: 'blur(8px) brightness(0.35)',
              }}
            />
          </div>

          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `radial-gradient(circle, ${briefing.cores.fundo_escuro} 0%, #000000 100%)`,
              opacity: 0.88,
            }}
          />

          {/* Conteúdo do Cartão Final */}
          <div
            style={{
              position: 'absolute',
              left: 60,
              right: 60,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: 40,
            }}
          >
            {/* Botão Pulsante CTA com Brilho Glow mais intenso e Contraste Agressivo */}
            <div
              style={{
                background: briefing.cores.apoio,
                color: '#000000',
                padding: '30px 72px',
                borderRadius: 40,
                fontSize: 48,
                fontWeight: 900,
                textTransform: 'uppercase',
                boxShadow: `0 0 50px ${briefing.cores.apoio}, 0 25px 60px rgba(0,0,0,0.9)`,
                border: '4px solid #FFFFFF',
                transform: `scale(${pulse})`,
                display: 'flex',
                alignItems: 'center',
                gap: 20,
              }}
            >
              <span>{briefing.convite}</span>
              <span style={{fontSize: 42}}>👉</span>
            </div>

            {/* Arroba obrigatório */}
            <div
              style={{
                fontSize: 38,
                fontWeight: 800,
                color: '#FFFFFF',
                letterSpacing: 2,
                background: 'rgba(0,0,0,0.6)',
                padding: '12px 36px',
                borderRadius: 20,
                border: `2px solid ${briefing.cores.marca}`,
              }}
            >
              {briefing.arroba}
            </div>
          </div>
        </AbsoluteFill>
      );
    }

    default:
      return null;
  }
};
