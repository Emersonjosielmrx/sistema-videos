import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Composition,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke} from '../../lib/karaoke';
import {COR, DURACAO_FRAMES, DURACAO_S, FPS, PALAVRAS} from './consts';
import {Cena0Pergunta} from './Cena0Pergunta';
import {Cena1DonoProblema} from './Cena1DonoProblema';
import {Cena2ComoFunciona} from './Cena2ComoFunciona';
import {Cena3DonoResultado} from './Cena3DonoResultado';
import {Cena4Cartao} from './Cena4Cartao';

const {fontFamily} = loadFont('normal', {
  weights: ['600', '700', '800', '900'],
  subsets: ['latin'],
});

const VideoPrincipal: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const t = frame / fps;

  const progressPct = interpolate(frame, [0, durationInFrames], [0, 100], {
    extrapolateRight: 'clamp',
  });

  // Volume da trilha: ~0.10 com fala, ~0.22 nos respiros, fade in/out
  const trilhaVolume = (f: number) => {
    const sec = f / fps;
    const fadeIn = interpolate(sec, [0, 0.8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    const fadeOut = interpolate(sec, [DURACAO_S - 1.2, DURACAO_S], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const temFala =
      (sec >= 0.3 && sec <= 3.6) ||
      (sec >= 4.8 && sec <= 11.9) ||
      (sec >= 12.9 && sec <= 21.8) ||
      (sec >= 23.2 && sec <= 30.0) ||
      (sec >= 30.9 && sec <= 32.6);
    const baseVol = temFala ? 0.1 : 0.22;
    return baseVol * fadeIn * fadeOut;
  };

  // Karaoke ativo apenas nas cenas com fala explicativa (Cenas 1, 2 e 3)
  // Oculto na Cena 0 para remover redundância de texto duplicado na abertura, e no cartão final
  const mostrarKaraoke = t >= 4.63 && t < 30.48;

  return (
    <AbsoluteFill style={{backgroundColor: COR.fundoEscuro}}>
      {/* Áudios oficiais */}
      <Audio src={staticFile('narracao.mp3')} />
      <Audio src={staticFile('trilha.mp3')} volume={trilhaVolume} />

      {/* Cenas com sobreposição suave de transição */}
      <Sequence from={0} durationInFrames={150}>
        <Cena0Pergunta fontFamily={fontFamily} />
      </Sequence>
      <Sequence from={139} durationInFrames={246}>
        <Cena1DonoProblema fontFamily={fontFamily} />
      </Sequence>
      <Sequence from={374} durationInFrames={317}>
        <Cena2ComoFunciona fontFamily={fontFamily} />
      </Sequence>
      <Sequence from={680} durationInFrames={246}>
        <Cena3DonoResultado fontFamily={fontFamily} />
      </Sequence>
      <Sequence from={915} durationInFrames={DURACAO_FRAMES - 915}>
        <Cena4Cartao fontFamily={fontFamily} />
      </Sequence>

      {/* Barra de progresso contínua no topo (y = 152) */}
      <div
        style={{
          position: 'absolute',
          top: 152,
          left: 60,
          right: 60,
          height: 6,
          borderRadius: 3,
          backgroundColor: 'rgba(255,255,255,0.2)',
          overflow: 'hidden',
          zIndex: 95,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progressPct}%`,
            backgroundColor: COR.marcaClaro,
          }}
        />
      </div>

      {/* Legenda Karaokê oficial (ancorada em y <= 1520, respeitando a margem y=1530-1540 do Reels) */}
      {mostrarKaraoke && (
        <Karaoke
          palavras={PALAVRAS}
          fontFamily={fontFamily}
          destaque={COR.marca}
          textoDestaque={COR.branco}
          tamanho={46}
          base={400}
        />
      )}
    </AbsoluteFill>
  );
};

export const Raiz: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={VideoPrincipal}
      fps={FPS}
      width={1080}
      height={1920}
      durationInFrames={DURACAO_FRAMES}
    />
  );
};
