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
  Composition,
  registerRoot,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke, PalavraK} from '../../lib/karaoke';

const {fontFamily} = loadFont();

const PALAVRAS: PalavraK[] = [
  { p: 'Fica', ini: 0.316, fim: 0.594, cena: 0 },
  { p: 'melhor', ini: 0.606, fim: 0.988, cena: 0 },
  { p: 'para', ini: 0.999, fim: 1.15, cena: 0 },
  { p: 'o', ini: 1.161, fim: 1.196, cena: 0 },
  { p: 'cliente', ini: 1.208, fim: 1.636, cena: 0 },
  { p: 'do', ini: 1.647, fim: 1.751, cena: 0 },
  { p: 'que', ini: 1.763, fim: 1.844, cena: 0 },
  { p: 'mandar', ini: 1.856, fim: 2.18, cena: 0 },
  { p: 'foto', ini: 2.191, fim: 2.527, cena: 0 },
  { p: 'do', ini: 2.538, fim: 2.619, cena: 0 },
  { p: 'cardápio', ini: 2.631, fim: 3.117, cena: 0 },
  { p: 'de', ini: 3.129, fim: 3.21, cena: 0 },
  { p: 'papel', ini: 3.221, fim: 3.661, cena: 0, quebraApos: true },
  { p: 'Eu', ini: 4.928, fim: 5.328, cena: 1 },
  { p: 'perdia', ini: 5.328, fim: 5.888, cena: 1 },
  { p: 'tempo', ini: 5.888, fim: 6.128, cena: 1 },
  { p: 'enviando', ini: 6.128, fim: 6.608, cena: 1 },
  { p: 'fotos', ini: 6.608, fim: 7.048, cena: 1 },
  { p: 'borradas', ini: 7.048, fim: 7.728, cena: 1 },
  { p: 'do', ini: 7.728, fim: 7.908, cena: 1 },
  { p: 'cardápio', ini: 7.908, fim: 8.468, cena: 1 },
  { p: 'impresso', ini: 8.468, fim: 8.928, cena: 1 },
  { p: 'que', ini: 8.928, fim: 9.248, cena: 1 },
  { p: 'mal', ini: 9.248, fim: 9.628, cena: 1 },
  { p: 'davam', ini: 9.628, fim: 9.928, cena: 1 },
  { p: 'para', ini: 9.928, fim: 10.128, cena: 1 },
  { p: 'ler.', ini: 10.128, fim: 10.388, cena: 1 },
  { p: 'Era', ini: 10.908, fim: 11.128, cena: 1 },
  { p: 'muito', ini: 11.128, fim: 11.508, cena: 1 },
  { p: 'desgastante.', ini: 11.508, fim: 12.248, cena: 1, quebraApos: true },
  { p: 'Hoje', ini: 12.498, fim: 12.938, cena: 2 },
  { p: 'uso', ini: 12.938, fim: 13.358, cena: 2 },
  { p: 'o', ini: 13.358, fim: 13.538, cena: 2 },
  { p: 'cardápio', ini: 13.538, fim: 14.058, cena: 2 },
  { p: 'digital.', ini: 14.058, fim: 14.578, cena: 2 },
  { p: 'O', ini: 15.018, fim: 15.178, cena: 2 },
  { p: 'cliente', ini: 15.178, fim: 15.598, cena: 2 },
  { p: 'vê', ini: 15.598, fim: 15.738, cena: 2 },
  { p: 'fotos', ini: 15.738, fim: 16.278, cena: 2 },
  { p: 'claras', ini: 16.278, fim: 16.758, cena: 2 },
  { p: 'no', ini: 16.758, fim: 16.878, cena: 2 },
  { p: 'celular', ini: 16.878, fim: 17.358, cena: 2 },
  { p: 'e', ini: 17.358, fim: 17.838, cena: 2 },
  { p: 'a', ini: 17.838, fim: 18.018, cena: 2 },
  { p: 'inteligência', ini: 18.018, fim: 18.498, cena: 2 },
  { p: 'artificial', ini: 18.498, fim: 19.178, cena: 2 },
  { p: 'tira', ini: 19.178, fim: 19.658, cena: 2 },
  { p: 'dúvidas.', ini: 19.658, fim: 20.258, cena: 2, quebraApos: true },
  { p: 'O', ini: 20.248, fim: 20.588, cena: 3 },
  { p: 'cliente', ini: 20.588, fim: 21.048, cena: 3 },
  { p: 'decide', ini: 21.048, fim: 21.368, cena: 3 },
  { p: 'sozinho', ini: 21.368, fim: 21.968, cena: 3 },
  { p: 'pelas', ini: 21.968, fim: 22.308, cena: 3 },
  { p: 'imagens', ini: 22.308, fim: 22.948, cena: 3 },
  { p: 'e', ini: 22.948, fim: 23.128, cena: 3 },
  { p: 'o', ini: 23.128, fim: 23.288, cena: 3 },
  { p: 'pedido', ini: 23.288, fim: 23.548, cena: 3 },
  { p: 'chega', ini: 23.548, fim: 23.808, cena: 3 },
  { p: 'pronto', ini: 23.808, fim: 24.248, cena: 3 },
  { p: 'no', ini: 24.248, fim: 24.428, cena: 3 },
  { p: 'meu', ini: 24.428, fim: 24.528, cena: 3 },
  { p: 'WhatsApp.', ini: 24.528, fim: 25.068, cena: 3 },
  { p: 'Ganhei', ini: 25.508, fim: 25.828, cena: 3 },
  { p: 'muita', ini: 25.828, fim: 26.268, cena: 3 },
  { p: 'agilidade', ini: 26.268, fim: 26.848, cena: 3 },
  { p: 'operacional.', ini: 26.848, fim: 27.508, cena: 3, quebraApos: true },
  { p: 'Chame', ini: 28.5, fim: 28.836, cena: 4 },
  { p: 'a', ini: 28.848, fim: 28.905, cena: 4 },
  { p: 'gente', ini: 28.917, fim: 29.229, cena: 4 },
  { p: 'no', ini: 29.241, fim: 29.334, cena: 4 },
  { p: 'direct', ini: 29.345, fim: 29.935, cena: 4 }
];

const CORES = {
  marca: '#E11D48',
  apoio: '#FACC15',
  fundo_escuro: '#31060F',
  destaque: '#E11D48',
  texto_sobre_marca: '#FFFFFF',
};

const Cena0: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const scale = interpolate(t, [0, 5.1], [1, 1.08], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: CORES.fundo_escuro}}>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <Img
          src={staticFile('img_0.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${scale})`,
            opacity: 0.65,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(49,6,15,0.8) 0%, rgba(49,6,15,0.95) 100%)',
          }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          top: 180,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 10,
        }}
      >
        <div
          style={{
            background: CORES.destaque,
            color: CORES.texto_sobre_marca,
            padding: '10px 24px',
            borderRadius: 30,
            fontFamily,
            fontSize: 32,
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '1px',
            boxShadow: '0 8px 24px rgba(225, 29, 72, 0.4)',
          }}
        >
          Melhore seu atendimento agora
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 400,
          left: 80,
          right: 80,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          zIndex: 10,
        }}
      >
        <div
          style={{
            fontFamily,
            fontSize: 54,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.25,
            textShadow: '0 4px 16px rgba(0,0,0,0.8)',
          }}
        >
          Fica melhor para o cliente do que mandar foto do cardápio de papel?
        </div>
      </div>
    </AbsoluteFill>
  );
};

const CenaDono: React.FC<{
  videoSrc: string;
  rotulo: string;
  badgeText?: string;
}> = ({videoSrc, rotulo, badgeText}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const scale = interpolate(t, [0, 8], [1, 1.05], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: CORES.fundo_escuro}}>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <OffthreadVideo
          src={staticFile(videoSrc)}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${scale})`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(49,6,15,0.7) 0%, rgba(49,6,15,0.2) 40%, rgba(49,6,15,0.85) 85%)',
          }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          top: 170,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 10,
        }}
      >
        <div
          style={{
            background: CORES.marca,
            color: CORES.texto_sobre_marca,
            padding: '8px 20px',
            borderRadius: 20,
            fontFamily,
            fontSize: 32,
            fontWeight: 800,
            textTransform: 'uppercase',
            boxShadow: '0 4px 15px rgba(0,0,0,0.5)',
          }}
        >
          {rotulo}
        </div>
        {badgeText && (
          <div
            style={{
              background: 'rgba(255,255,255,0.15)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.3)',
              color: '#FFFFFF',
              padding: '8px 16px',
              borderRadius: 20,
              fontFamily,
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            {badgeText}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const CartaoFinal: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const pulse = Math.sin(t * 6) * 0.05 + 1;
  const scaleImg = interpolate(t, [0, 4], [1, 1.08], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: CORES.fundo_escuro}}>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <Img
          src={staticFile('img_4.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${scaleImg})`,
            filter: 'blur(6px)',
            opacity: 0.5,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle, rgba(49,6,15,0.85) 0%, rgba(25,3,8,0.95) 100%)',
          }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 60px',
          zIndex: 10,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily,
            fontSize: 42,
            fontWeight: 800,
            color: CORES.apoio,
            textTransform: 'uppercase',
            letterSpacing: '2px',
            marginBottom: 20,
            textShadow: '0 2px 10px rgba(0,0,0,0.8)',
          }}
        >
          Cardápio Digital
        </div>

        <div
          style={{
            fontFamily,
            fontSize: 64,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.15,
            marginBottom: 50,
            textShadow: '0 4px 20px rgba(0,0,0,0.9)',
          }}
        >
          Atendimento automático via WhatsApp
        </div>

        <div
          style={{
            background: CORES.marca,
            color: CORES.texto_sobre_marca,
            padding: '24px 48px',
            borderRadius: 36,
            fontFamily,
            fontSize: 40,
            fontWeight: 900,
            textTransform: 'uppercase',
            boxShadow: '0 10px 30px rgba(225, 29, 72, 0.6)',
            transform: `scale(${pulse})`,
            marginBottom: 40,
            border: '2px solid rgba(255,255,255,0.3)',
          }}
        >
          Chame no direct
        </div>

        <div
          style={{
            fontFamily,
            fontSize: 36,
            fontWeight: 700,
            color: '#CBD5E1',
            textShadow: '0 2px 8px rgba(0,0,0,0.8)',
          }}
        >
          @futebolcom.ia2
        </div>
      </div>
    </AbsoluteFill>
  );
};

const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const progressWidth = (frame / durationInFrames) * 100;

  return (
    <AbsoluteFill style={{backgroundColor: '#000000'}}>
      <Audio src={staticFile('narracao.mp3')} />
      <Audio src={staticFile('trilha.mp3')} volume={0.15} />

      <Sequence from={0} durationInFrames={Math.round(5.1 * 30)}>
        <Cena0 />
      </Sequence>

      <Sequence from={Math.round(4.75 * 30)} durationInFrames={Math.round((12.85 - 4.75) * 30)}>
        <CenaDono videoSrc="dono_1.mp4" rotulo="O problema" badgeText="Restaurantes & Delivery" />
      </Sequence>

      <Sequence from={Math.round(12.5 * 30)} durationInFrames={Math.round((20.6 - 12.5) * 30)}>
        <CenaDono videoSrc="dono_2.mp4" rotulo="Como funciona" badgeText="IA + WhatsApp" />
      </Sequence>

      <Sequence from={Math.round(20.25 * 30)} durationInFrames={Math.round((28.36 - 20.25) * 30)}>
        <CenaDono videoSrc="dono_3.mp4" rotulo="O resultado" badgeText="Agilidade Total" />
      </Sequence>

      <Sequence from={Math.round(28.01 * 30)} durationInFrames={Math.round((31.86 - 28.01) * 30)}>
        <CartaoFinal />
      </Sequence>

      <Karaoke
        palavras={PALAVRAS}
        fontFamily={fontFamily}
        destaque={CORES.destaque}
        textoDestaque={CORES.texto_sobre_marca}
        tamanho={46}
        base={320}
      />

      <div
        style={{
          position: 'absolute',
          top: 150,
          left: 60,
          right: 60,
          height: 6,
          backgroundColor: 'rgba(255,255,255,0.2)',
          borderRadius: 3,
          overflow: 'hidden',
          zIndex: 100,
        }}
      >
        <div
          style={{
            width: `${progressWidth}%`,
            height: '100%',
            backgroundColor: CORES.marca,
            borderRadius: 3,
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
      component={MainVideo}
      durationInFrames={Math.ceil(31.86 * 30)}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
