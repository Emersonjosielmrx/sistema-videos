import React from 'react';
import {
  Composition,
  Sequence,
  Audio,
  staticFile,
  useCurrentFrame,
  interpolate,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke, PalavraK} from '../../lib/karaoke';
import {ProgressBar} from './ProgressBar';
import {Cena0Pergunta} from './Cena0Pergunta';
import {Cena1Dono} from './Cena1Dono';
import {Cena2Dono} from './Cena2Dono';
import {Cena3Dono} from './Cena3Dono';
import {Cena4Cartao} from './Cena4Cartao';

const {fontFamily} = loadFont();

// Palavras das cenas 0 a 4 com sincronia rigorosa e blocos semânticos completos
// Inclui todas as palavras do roteiro e a locução final da cena 4
const PALAVRAS_KARAOKE: PalavraK[] = [
  // Cena 0: Pergunta (0.0s – 5.24s)
  {p: 'Sua', ini: 0.316, fim: 0.594},
  {p: 'pizzaria', ini: 0.606, fim: 1.08},
  {p: 'se', ini: 1.092, fim: 1.219},
  {p: 'perde', ini: 1.231, fim: 1.589, quebraApos: true},
  {p: 'com', ini: 1.601, fim: 1.798},
  {p: 'tantos', ini: 1.821, fim: 2.157},
  {p: 'pedidos', ini: 2.168, fim: 2.573, quebraApos: true},
  {p: 'à', ini: 2.585, fim: 2.712},
  {p: 'noite', ini: 2.724, fim: 3.059},
  {p: 'no', ini: 3.071, fim: 3.14},
  {p: 'WhatsApp', ini: 3.152, fim: 3.812, quebraApos: true, fimBloco: 4.8},

  // Cena 1: O problema (4.89s – 13.08s)
  {p: 'À', ini: 5.322, fim: 5.922, quebraAntes: true},
  {p: 'noite,', ini: 5.922, fim: 6.362},
  {p: 'minha', ini: 6.362, fim: 6.662},
  {p: 'pizzaria', ini: 6.662, fim: 7.162, quebraApos: true},
  {p: 'travava', ini: 7.162, fim: 7.982},
  {p: 'respondendo', ini: 8.382, fim: 8.722},
  {p: 'mensagens', ini: 8.722, fim: 9.342, quebraApos: true},
  {p: 'sobre', ini: 9.342, fim: 9.662},
  {p: 'sabores', ini: 9.662, fim: 10.222},
  {p: 'e', ini: 10.222, fim: 10.362},
  {p: 'ingredientes', ini: 10.362, fim: 11.322, quebraApos: true},
  {p: 'pelo', ini: 11.322, fim: 11.522},
  {p: 'WhatsApp.', ini: 11.522, fim: 12.062, quebraApos: true, fimBloco: 12.6},

  // Cena 2: Como funciona (12.73s – 19.79s)
  {p: 'No', ini: 13.445, fim: 14.005, quebraAntes: true},
  {p: 'meu', ini: 14.005, fim: 14.185},
  {p: 'cardápio', ini: 14.185, fim: 14.605},
  {p: 'digital,', ini: 14.605, fim: 15.085, quebraApos: true},
  {p: 'o', ini: 15.525, fim: 15.565},
  {p: 'cliente', ini: 15.565, fim: 15.945},
  {p: 'vê', ini: 15.945, fim: 16.105},
  {p: 'fotos', ini: 16.105, fim: 16.525},
  {p: 'das', ini: 16.525, fim: 16.805},
  {p: 'pizzas', ini: 16.805, fim: 17.145, quebraApos: true},
  {p: 'e', ini: 17.145, fim: 17.705},
  {p: 'a', ini: 17.705, fim: 17.805},
  {p: 'IA', ini: 17.805, fim: 18.025},
  {p: 'responde', ini: 18.025, fim: 18.525},
  {p: 'na', ini: 18.525, fim: 18.745},
  {p: 'hora.', ini: 18.745, fim: 18.985, quebraApos: true, fimBloco: 19.3},

  // Cena 3: O resultado (19.44s – 26.47s)
  {p: 'Assim,', ini: 20.125, fim: 20.945, quebraAntes: true},
  {p: 'o', ini: 21.125, fim: 21.245},
  {p: 'pedido', ini: 21.245, fim: 21.585},
  {p: 'certo', ini: 21.585, fim: 21.905, quebraApos: true},
  {p: 'chega', ini: 21.905, fim: 22.205},
  {p: 'no', ini: 22.205, fim: 22.405},
  {p: 'meu', ini: 22.405, fim: 22.545},
  {p: 'WhatsApp', ini: 22.545, fim: 23.125, quebraApos: true},
  {p: 'e', ini: 23.125, fim: 23.845},
  {p: 'nossa', ini: 23.845, fim: 24.045},
  {p: 'equipe', ini: 24.045, fim: 24.485},
  {p: 'foca', ini: 24.485, fim: 24.865},
  {p: 'só', ini: 24.865, fim: 25.125, quebraLinha: true},
  {p: 'em', ini: 25.125, fim: 25.305},
  {p: 'assar.', ini: 25.305, fim: 25.665, quebraApos: true, fimBloco: 26.0},

  // Cena 4: Cartão Final (26.12s – 29.96s)
  {p: 'Chame', ini: 26.606, fim: 26.942, quebraAntes: true},
  {p: 'a', ini: 26.954, fim: 27.011},
  {p: 'gente', ini: 27.023, fim: 27.335},
  {p: 'no', ini: 27.347, fim: 27.44},
  {p: 'direct', ini: 27.451, fim: 28.041, quebraApos: true, fimBloco: 29.5},
];

const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();

  // Volume da trilha de fundo com ducking e fades
  const volumeTrilha = (() => {
    // Fade in nos primeiros 15 frames
    if (frame < 15) {
      return interpolate(frame, [0, 15], [0, 0.1]);
    }
    // Fade out nos últimos 30 frames
    if (frame > 869) {
      return interpolate(frame, [869, 899], [0.18, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    // Sem voz nos momentos de pausa ou cartão final
    if (frame >= 784) {
      return 0.18; // Cartão final: música sobe um pouco
    }
    // Pausa entre cena 0 e cena 1 (frames 120 a 147)
    if (frame >= 120 && frame <= 147) {
      return 0.16;
    }
    // Com fala ativa
    return 0.1;
  })();

  return (
    <div
      style={{
        position: 'relative',
        width: 1080,
        height: 1920,
        backgroundColor: '#31060F',
        overflow: 'hidden',
      }}
    >
      {/* Áudios */}
      <Audio src={staticFile('narracao.mp3')} />
      <Audio src={staticFile('trilha.mp3')} volume={volumeTrilha} />

      {/* Cenas com tempos exatos do briefing */}
      {/* Cena 0: Pergunta (0.0s – 5.24s = frames 0 a 157) */}
      <Sequence from={0} durationInFrames={157}>
        <Cena0Pergunta fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 1: O problema (4.89s – 13.08s = frames 147 a 392) */}
      <Sequence from={147} durationInFrames={246}>
        <Cena1Dono fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 2: Como funciona (12.73s – 19.79s = frames 382 a 593) */}
      <Sequence from={382} durationInFrames={212}>
        <Cena2Dono fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 3: O resultado (19.44s – 26.47s = frames 583 a 794) */}
      <Sequence from={583} durationInFrames={211}>
        <Cena3Dono fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 4: Cartão Final (26.12s – 29.96s = frames 784 a 899) */}
      <Sequence from={784} durationInFrames={115}>
        <Cena4Cartao fontFamily={fontFamily} />
      </Sequence>

      {/* Legenda Karaokê — ancorada na base (y=1480, acima da zona morta do Reels de y=1550) */}
      <Karaoke
        palavras={PALAVRAS_KARAOKE}
        fontFamily={fontFamily}
        destaque="#E11D48"
        textoDestaque="#FFFFFF"
        base={440}
        tamanho={46}
        maxLetras={36}
      />

      {/* Barra de progresso contínua no topo */}
      <ProgressBar corPrimaria="#E11D48" corSecundaria="#FACC15" />
    </div>
  );
};

export const Raiz: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={MainVideo}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={Math.ceil(29.96 * 30)}
    />
  );
};
