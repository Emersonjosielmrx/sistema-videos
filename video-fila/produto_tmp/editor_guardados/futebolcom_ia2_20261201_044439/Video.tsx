import React from 'react';
import {
  Audio,
  Composition,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke, PalavraK} from '../../lib/karaoke';
import {CORES} from './types';
import {Cena0} from './Cena0';
import {Cena1} from './Cena1';
import {Cena2} from './Cena2';
import {Cena3} from './Cena3';
import {Cena4} from './Cena4';

const {fontFamily} = loadFont();

// Palavras formatadas para Karaokê com quebras harmônicas por fala (Regra 13: 2-4 palavras por linha, sem preposição órfã)
const PALAVRAS_KARAOKE: PalavraK[] = [
  // Cena 0 (0.00s a 4.67s)
  {p: 'Cliente', ini: 0.316, fim: 0.687},
  {p: 'desiste', ini: 0.698, fim: 1.15},
  {p: 'da', ini: 1.161, fim: 1.289},
  {p: 'compra', ini: 1.3, fim: 1.636, quebraApos: true},
  {p: 'por', ini: 1.647, fim: 1.798, quebraAntes: true},
  {p: 'dúvida', ini: 1.809, fim: 2.191},
  {p: 'nos', ini: 2.203, fim: 2.307},
  {p: 'ingredientes', ini: 2.319, fim: 3.233, quebraApos: true},

  // Cena 1 (4.32s a 11.78s)
  {p: 'Eu', ini: 5.196, fim: 5.736, quebraAntes: true},
  {p: 'parava', ini: 5.736, fim: 6.136},
  {p: 'tudo', ini: 6.136, fim: 6.336},
  {p: 'na', ini: 6.336, fim: 6.616},
  {p: 'chapa', ini: 6.616, fim: 6.856, quebraApos: true},
  {p: 'para', ini: 6.856, fim: 7.096, quebraAntes: true},
  {p: 'explicar', ini: 7.096, fim: 7.736},
  {p: 'pelo', ini: 7.736, fim: 8.076},
  {p: 'WhatsApp', ini: 8.076, fim: 8.876, quebraApos: true},
  {p: 'se', ini: 8.876, fim: 9.216, quebraAntes: true},
  {p: 'o', ini: 9.216, fim: 9.376},
  {p: 'lanche', ini: 9.376, fim: 9.596},
  {p: 'vinha', ini: 9.596, fim: 9.776, quebraApos: true},
  {p: 'com', ini: 9.776, fim: 9.976, quebraAntes: true},
  {p: 'maionese', ini: 9.976, fim: 10.376},
  {p: 'ou', ini: 10.376, fim: 10.556},
  {p: 'cebola.', ini: 10.556, fim: 10.976, quebraApos: true},

  // Cena 2 (11.43s a 18.73s)
  {p: 'No', ini: 11.917, fim: 12.021, quebraAntes: true},
  {p: 'cardápio', ini: 12.033, fim: 12.531},
  {p: 'digital', ini: 12.542, fim: 13.075, quebraApos: true},
  {p: 'o', ini: 13.318, fim: 13.376, quebraAntes: true},
  {p: 'cliente', ini: 13.387, fim: 13.792},
  {p: 'confere', ini: 13.804, fim: 14.163},
  {p: 'os', ini: 14.174, fim: 14.278},
  {p: 'pratos', ini: 14.29, fim: 14.649, quebraApos: true},
  {p: 'e', ini: 14.66, fim: 14.776, quebraAntes: true},
  {p: 'tira', ini: 14.788, fim: 14.996},
  {p: 'essas', ini: 15.008, fim: 15.251},
  {p: 'dúvidas', ini: 15.262, fim: 15.656, quebraApos: true},
  {p: 'direto', ini: 15.667, fim: 16.061, quebraAntes: true},
  {p: 'com', ini: 16.072, fim: 16.188},
  {p: 'a', ini: 16.2, fim: 16.223},
  {p: 'inteligência', ini: 16.234, fim: 16.802, quebraLinha: true},
  {p: 'artificial', ini: 16.813, fim: 17.461, quebraApos: true},

  // Cena 3 (18.38s a 25.77s)
  {p: 'A', ini: 19.232, fim: 19.732, quebraAntes: true},
  {p: 'pessoa', ini: 19.732, fim: 20.092},
  {p: 'fecha', ini: 20.092, fim: 20.492},
  {p: 'a', ini: 20.492, fim: 20.672},
  {p: 'compra', ini: 20.672, fim: 20.852, quebraApos: true},
  {p: 'com', ini: 20.852, fim: 21.212, quebraAntes: true},
  {p: 'segurança', ini: 21.212, fim: 21.772, quebraApos: true},
  {p: 'e', ini: 21.772, fim: 22.712, quebraAntes: true},
  {p: 'o', ini: 22.712, fim: 22.892},
  {p: 'pedido', ini: 22.892, fim: 23.252},
  {p: 'entra', ini: 23.252, fim: 23.552},
  {p: 'pronto', ini: 23.552, fim: 24.112, quebraApos: true},
  {p: 'no', ini: 24.112, fim: 24.332, quebraAntes: true},
  {p: 'meu', ini: 24.332, fim: 24.432},
  {p: 'WhatsApp.', ini: 24.432, fim: 24.972, quebraApos: true},
  // Cartão final (Cena 4): SEM Karaokê (regra obrigatória)
];

const MainComponent: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  // Volume da trilha: ducking sutil (0.10 com fala, 0.20 sem fala)
  const t = frame / 30;
  const isFala =
    (t >= 0.3 && t <= 3.3) ||
    (t >= 5.1 && t <= 11.0) ||
    (t >= 11.9 && t <= 17.5) ||
    (t >= 19.2 && t <= 25.0) ||
    (t >= 25.9 && t <= 27.5);

  const baseVolume = isFala ? 0.1 : 0.2;
  const fadeIn = interpolate(frame, [0, 20], [0, 1], {extrapolateRight: 'clamp'});
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 25, durationInFrames],
    [1, 0],
    {extrapolateLeft: 'clamp'}
  );
  const volumeTrilha = baseVolume * fadeIn * fadeOut;

  // Barra de progresso contínua no topo (y=152)
  const progresso = (frame / (durationInFrames - 1)) * 100;

  return (
    <div
      style={{
        position: 'relative',
        width: 1080,
        height: 1920,
        backgroundColor: '#000000',
        overflow: 'hidden',
      }}
    >
      {/* Áudio Oficial do Vídeo */}
      <Audio src={staticFile('narracao.mp3')} />
      <Audio src={staticFile('trilha.mp3')} volume={volumeTrilha} />

      {/* SEQUÊNCIAS DAS CENAS (com transições e sobreposições suaves) */}
      {/* Cena 0: 0.00s a 4.67s (frames 0 a 140) */}
      <Sequence from={0} durationInFrames={140}>
        <Cena0 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 1: 4.32s a 11.78s (frames 130 a 353) */}
      <Sequence from={130} durationInFrames={224}>
        <Cena1 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 2: 11.43s a 18.73s (frames 343 a 562) */}
      <Sequence from={343} durationInFrames={220}>
        <Cena2 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 3: 18.38s a 25.77s (frames 551 a 773) */}
      <Sequence from={551} durationInFrames={223}>
        <Cena3 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 4: 25.42s a 29.27s (frames 763 a 879) */}
      <Sequence from={763} durationInFrames={116}>
        <Cena4 fontFamily={fontFamily} />
      </Sequence>

      {/* Barra de Progresso Fina no Topo (Safe Zone: y >= 150) */}
      <div
        style={{
          position: 'absolute',
          top: 152,
          left: 60,
          right: 60,
          height: 6,
          borderRadius: 3,
          backgroundColor: 'rgba(255, 255, 255, 0.18)',
          overflow: 'hidden',
          zIndex: 80,
        }}
      >
        <div
          style={{
            width: `${progresso}%`,
            height: '100%',
            background: `linear-gradient(90deg, ${CORES.marca} 0%, ${CORES.apoio} 100%)`,
            boxShadow: `0 0 10px ${CORES.marca}`,
          }}
        />
      </div>

      {/* Karaokê Dinâmico (Nas cenas 0 a 3; omitido automaticamente no cartão final) */}
      {frame < 763 && (
        <Karaoke
          palavras={PALAVRAS_KARAOKE}
          fontFamily={fontFamily}
          destaque={CORES.marca}
          textoDestaque="#FFFFFF"
          tamanho={46}
          base={360}
          maxLetras={34}
        />
      )}
    </div>
  );
};

export const Raiz: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={MainComponent}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={Math.ceil(29.27 * 30)}
    />
  );
};
