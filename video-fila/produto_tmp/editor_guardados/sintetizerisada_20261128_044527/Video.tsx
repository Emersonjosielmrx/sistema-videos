import React from 'react';
import {
  Audio,
  Composition,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke, PalavraK} from '../../lib/karaoke';
import {THEME, TOTAL_FRAMES, FPS} from './types';
import {ProgressBar} from './ProgressBar';
import {Cena0_Pergunta} from './Cena0_Pergunta';
import {Cena1_DonoProblema} from './Cena1_DonoProblema';
import {Cena2_VeoComoFunciona} from './Cena2_VeoComoFunciona';
import {Cena3_DonoResultado} from './Cena3_DonoResultado';
import {Cena4_CartaoFinal} from './Cena4_CartaoFinal';

const {fontFamily} = loadFont();

// Palavras da narração com marcação de quebra de cena e agrupamento inteligente
const PALAVRAS_KARAOKE: PalavraK[] = [
  // Cena 0: Pergunta
  {p: 'Dois', ini: 0.319, fim: 0.589},
  {p: 'clientes', ini: 0.601, fim: 1.152},
  {p: 'querem', ini: 1.165, fim: 1.471},
  {p: 'o', ini: 1.483, fim: 1.532},
  {p: 'mesmo', ini: 1.545, fim: 1.875},
  {p: 'horário', ini: 1.888, fim: 2.292, quebraApos: true},
  {p: 'e', ini: 2.304, fim: 2.329},
  {p: 'você', ini: 2.341, fim: 2.598},
  {p: 'perde', ini: 2.611, fim: 2.966},
  {p: 'a', ini: 2.978, fim: 3.04},
  {p: 'vez?', ini: 3.052, fim: 4.58, quebraApos: true},

  // Cena 1: O Problema
  {p: 'Quando', ini: 5.514, fim: 6.114},
  {p: 'dois', ini: 6.114, fim: 6.414},
  {p: 'clientes', ini: 6.414, fim: 6.934},
  {p: 'pedem', ini: 6.934, fim: 7.234},
  {p: 'a', ini: 7.234, fim: 7.354},
  {p: 'mesma', ini: 7.354, fim: 7.654},
  {p: 'vaga,', ini: 7.654, fim: 8.214, quebraApos: true},
  {p: 'eu', ini: 8.614, fim: 8.794},
  {p: 'preciso', ini: 8.794, fim: 8.994},
  {p: 'escolher', ini: 8.994, fim: 9.774},
  {p: 'um', ini: 9.774, fim: 10.034},
  {p: 'deles', ini: 10.034, fim: 10.394, quebraApos: true},
  {p: 'e', ini: 10.394, fim: 10.874},
  {p: 'explicar', ini: 10.874, fim: 11.154},
  {p: 'a', ini: 11.154, fim: 11.374},
  {p: 'troca', ini: 11.374, fim: 11.654},
  {p: 'ao', ini: 11.654, fim: 11.854},
  {p: 'outro.', ini: 11.854, fim: 12.034, quebraApos: true},

  // Cena 2: Como Funciona
  {p: 'A', ini: 12.931, fim: 13.029},
  {p: 'IA', ini: 13.042, fim: 14.353},
  {p: 'mostra', ini: 14.365, fim: 14.782},
  {p: 'só', ini: 14.794, fim: 15.051},
  {p: 'os', ini: 15.064, fim: 15.113},
  {p: 'horários', ini: 15.125, fim: 15.64},
  {p: 'livres', ini: 15.652, fim: 16.032},
  {p: 'no', ini: 16.044, fim: 16.142},
  {p: 'WhatsApp', ini: 16.154, fim: 16.779, quebraApos: true},
  {p: 'e', ini: 17.037, fim: 17.122},
  {p: 'a', ini: 17.135, fim: 17.22},
  {p: 'vaga', ini: 17.233, fim: 17.502},
  {p: 'ocupada', ini: 17.515, fim: 18.017},
  {p: 'some', ini: 18.029, fim: 18.397},
  {p: 'para', ini: 18.409, fim: 18.581},
  {p: 'os', ini: 18.593, fim: 18.63},
  {p: 'outros', ini: 18.642, fim: 19.059},
  {p: 'clientes', ini: 19.071, fim: 19.733, quebraApos: true},

  // Cena 3: O Resultado
  {p: 'Hoje', ini: 21.539, fim: 22.239},
  {p: 'a', ini: 22.239, fim: 22.379},
  {p: 'agenda', ini: 22.379, fim: 22.659},
  {p: 'trabalha', ini: 22.659, fim: 23.199},
  {p: 'vinte', ini: 23.199, fim: 23.369},
  {p: 'e', ini: 23.369, fim: 23.529},
  {p: 'quatro', ini: 23.529, fim: 23.699},
  {p: 'horas,', ini: 23.699, fim: 24.299, quebraApos: true},
  {p: 'sem', ini: 24.679, fim: 24.839},
  {p: 'duplo', ini: 24.839, fim: 25.179},
  {p: 'agendamento,', ini: 25.179, fim: 25.899, quebraApos: true},
  {p: 'e', ini: 25.899, fim: 26.499},
  {p: 'eu', ini: 26.499, fim: 26.719},
  {p: 'atendo', ini: 26.719, fim: 27.039},
  {p: 'com', ini: 27.039, fim: 27.399},
  {p: 'tranquilidade.', ini: 27.399, fim: 28.119, quebraApos: true},
];

const VideoPrincipal: React.FC = () => {
  const frame = useCurrentFrame();

  // Curva de volume da trilha musical
  const trilhaVolume = (f: number) => {
    // Fade in no início (0 a 15 frames)
    if (f < 15) {
      return interpolate(f, [0, 15], [0, 0.09]);
    }
    // Volume durante a narração do vídeo
    if (f < 855) {
      return 0.09;
    }
    // Aumento de volume no Cartão Final sem fala principal
    if (f < 940) {
      return interpolate(f, [855, 875], [0.09, 0.20], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    // Fade out nos últimos frames
    return interpolate(f, [940, 976], [0.20, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  };

  return (
    <div
      style={{
        position: 'relative',
        width: 1080,
        height: 1920,
        backgroundColor: '#0B0D13',
        overflow: 'hidden',
      }}
    >
      {/* Áudio contínuo da narração montada */}
      <Audio src={staticFile('narracao.mp3')} />

      {/* Trilha musical de fundo */}
      <Audio src={staticFile('trilha.mp3')} volume={trilhaVolume} />

      {/* Barra de progresso no topo (y=150) */}
      <ProgressBar />

      {/* Cenas sincronizadas */}
      {/* Cena 0: Pergunta (0.00s a 4.95s / 149 frames) */}
      <Sequence from={0} durationInFrames={149}>
        <Cena0_Pergunta fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 1: O Problema - Dono (4.60s a 12.79s / 246 frames) */}
      <Sequence from={138} durationInFrames={246}>
        <Cena1_DonoProblema fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 2: Como Funciona - VEO Comercial (12.44s a 21.04s / 258 frames) */}
      <Sequence from={373} durationInFrames={258}>
        <Cena2_VeoComoFunciona fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 3: O Resultado - Dono (20.69s a 28.87s / 246 frames) */}
      <Sequence from={620} durationInFrames={246}>
        <Cena3_DonoResultado fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 4: Cartão Final CTA (28.52s a 32.51s / 121 frames) */}
      <Sequence from={855} durationInFrames={121}>
        <Cena4_CartaoFinal fontFamily={fontFamily} />
      </Sequence>

      {/* Legenda Karaokê: Ativa somente até o início do cartão final (frame < 855) */}
      {frame < 855 && (
        <Karaoke
          palavras={PALAVRAS_KARAOKE}
          fontFamily={fontFamily}
          destaque={THEME.destaque}
          textoDestaque={THEME.textoSobreMarca}
          tamanho={36}
          base={360}
          maxLetras={50}
        />
      )}
    </div>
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
      durationInFrames={TOTAL_FRAMES}
    />
  );
};
