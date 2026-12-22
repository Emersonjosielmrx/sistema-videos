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
import {briefing} from './briefing';
import {ProgressBar} from './ProgressBar';
import {Cena0} from './Cena0';
import {Cena1} from './Cena1';
import {Cena2} from './Cena2';
import {Cena3} from './Cena3';
import {Cena4} from './Cena4';

const {fontFamily} = loadFont();

// Palavras filtradas e estruturadas para o Karaokê oficial
// Paginação corrigida: blocos balanceados, sem palavras órfãs, sincronia estrita e sem corte de termos
const karaokePalavras: PalavraK[] = [
  // CENA 0: Legenda oculta para eliminar redundância com o card de pergunta (inicia na Cena 1)
  // CENA 1: 3 blocos equilibrados, incluindo o intermediário 'E ACABAVA PERDENDO CLIENTES'
  // Bloco 1: Eu esquecia pedidos de remarcação no WhatsApp
  {p: 'Eu', ini: 4.568, fim: 5.168, quebraAntes: true},
  {p: 'esquecia', ini: 5.168, fim: 5.608},
  {p: 'pedidos', ini: 5.608, fim: 6.088},
  {p: 'de', ini: 6.088, fim: 6.308},
  {p: 'remarcação', ini: 6.308, fim: 6.888, quebraLinha: true},
  {p: 'no', ini: 6.888, fim: 6.988},
  {p: 'WhatsApp', ini: 6.988, fim: 7.548, quebraApos: true},

  // Bloco 2: E acabava perdendo clientes (bloco intermediário corrigido)
  {p: 'e', ini: 7.548, fim: 8.308, quebraAntes: true},
  {p: 'acabava', ini: 8.308, fim: 8.748},
  {p: 'perdendo', ini: 8.748, fim: 9.168},
  {p: 'clientes', ini: 9.168, fim: 9.668, quebraApos: true},

  // Bloco 3: fiéis na barbearia.
  {p: 'fiéis', ini: 9.668, fim: 9.988, quebraAntes: true},
  {p: 'na', ini: 9.988, fim: 10.128},
  {p: 'barbearia.', ini: 10.128, fim: 10.708, quebraApos: true, fimBloco: 11.15},

  // CENA 2: Início com 'O SISTEMA ATUALIZA O' mantido e 'SEM DUPLO AGENDAMENTO' coeso
  // Bloco 1: O sistema atualiza o / calendário direto na conversa
  {p: 'O', ini: 11.651, fim: 11.735, quebraAntes: true},
  {p: 'sistema', ini: 11.747, fim: 12.144},
  {p: 'atualiza', ini: 12.156, fim: 12.697},
  {p: 'o', ini: 12.709, fim: 12.733},
  {p: 'calendário', ini: 12.745, fim: 13.298, quebraLinha: true},
  {p: 'direto', ini: 13.31, fim: 13.694},
  {p: 'na', ini: 13.706, fim: 13.815},
  {p: 'conversa', ini: 13.827, fim: 14.403, quebraApos: true},

  // Bloco 2: liberando o horário antigo
  {p: 'liberando', ini: 14.632, fim: 15.077, quebraAntes: true},
  {p: 'o', ini: 15.089, fim: 15.113},
  {p: 'horário', ini: 15.125, fim: 15.521},
  {p: 'antigo', ini: 15.533, fim: 15.99, quebraApos: true},

  // Bloco 3: sem duplo agendamento ('sem' nunca isolado)
  {p: 'sem', ini: 16.002, fim: 16.242, quebraAntes: true},
  {p: 'duplo', ini: 16.254, fim: 16.555},
  {p: 'agendamento', ini: 16.567, fim: 17.276, quebraApos: true, fimBloco: 18.20},

  // CENA 3: Quebra equilibrada com 'MINHA' acompanhado e término com 'HORAS.' garantido
  // Bloco 1: Hoje não perco mais / horários remarcados
  {p: 'Hoje', ini: 18.21, fim: 18.65, quebraAntes: true},
  {p: 'não', ini: 18.89, fim: 19.21},
  {p: 'perco', ini: 19.21, fim: 19.65},
  {p: 'mais', ini: 19.65, fim: 19.97},
  {p: 'horários', ini: 19.97, fim: 20.45, quebraLinha: true},
  {p: 'remarcados', ini: 20.45, fim: 21.39, quebraApos: true},

  // Bloco 2: e mantenho minha / recepção ativa
  {p: 'e', ini: 21.39, fim: 21.81, quebraAntes: true},
  {p: 'mantenho', ini: 21.81, fim: 22.33},
  {p: 'minha', ini: 22.33, fim: 22.51},
  {p: 'recepção', ini: 22.51, fim: 23.23, quebraLinha: true},
  {p: 'ativa', ini: 23.23, fim: 24.07, quebraApos: true},

  // Bloco 3: vinte e quatro horas. (completo com 'horas.')
  {p: 'vinte', ini: 24.07, fim: 24.47, quebraAntes: true},
  {p: 'e', ini: 24.47, fim: 24.87},
  {p: 'quatro', ini: 24.87, fim: 25.27},
  {p: 'horas.', ini: 25.27, fim: 25.69, quebraApos: true, fimBloco: 25.95},
];

const Main: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  // Curva de volume da trilha musical (volume ~0.10 com fala, ~0.20 sem fala, fade in/out)
  const getMusicVolume = (f: number) => {
    const fadeIn = interpolate(f, [0, 20], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const fadeOut = interpolate(f, [durationInFrames - 25, durationInFrames], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const t = f / 30;
    const isSpeaking = briefing.palavras.some(
      (w) => t >= w.ini - 0.15 && t <= w.fim + 0.15
    );
    const targetVol = isSpeaking ? 0.09 : 0.22;
    return targetVol * fadeIn * fadeOut;
  };

  return (
    <div
      style={{
        position: 'relative',
        width: 1080,
        height: 1920,
        backgroundColor: '#0F172A',
        overflow: 'hidden',
        fontFamily,
      }}
    >
      {/* Narração Completa (fala da narradora + falas do dono) */}
      <Audio src={staticFile('narracao.mp3')} />

      {/* Trilha Musical com Fade e Ducking Dinâmico */}
      <Audio src={staticFile('trilha.mp3')} volume={getMusicVolume} />

      {/* Barra de Progresso Fina no Topo (y = 152) */}
      <ProgressBar destaque={briefing.cores.destaque} />

      {/* CENA 0: Pergunta do Cliente (0.0s a 4.14s | Frames 0 a 124) */}
      <Sequence from={0} durationInFrames={124}>
        <Cena0 fontFamily={fontFamily} />
      </Sequence>

      {/* CENA 1: O Dono Relata o Problema (3.79s a 11.51s | Frames 114 a 345) */}
      <Sequence from={114} durationInFrames={232}>
        <div
          style={{
            width: '100%',
            height: '100%',
            opacity: interpolate(frame - 114, [0, 10], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <Cena1 fontFamily={fontFamily} />
        </div>
      </Sequence>

      {/* CENA 2: Como Funciona na Prática (11.16s a 18.56s | Frames 335 a 557) */}
      <Sequence from={335} durationInFrames={222}>
        <div
          style={{
            width: '100%',
            height: '100%',
            opacity: interpolate(frame - 335, [0, 10], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <Cena2 fontFamily={fontFamily} />
        </div>
      </Sequence>

      {/* CENA 3: O Dono Apresenta o Resultado (18.21s a 26.31s | Frames 546 a 789) */}
      <Sequence from={546} durationInFrames={243}>
        <div
          style={{
            width: '100%',
            height: '100%',
            opacity: interpolate(frame - 546, [0, 10], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <Cena3 fontFamily={fontFamily} />
        </div>
      </Sequence>

      {/* CENA 4: Cartão Final de Ação (25.96s a 29.90s | Frames 779 a 897) */}
      <Sequence from={779} durationInFrames={118}>
        <div
          style={{
            width: '100%',
            height: '100%',
            opacity: interpolate(frame - 779, [0, 10], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <Cena4 fontFamily={fontFamily} />
        </div>
      </Sequence>

      {/* Legenda Karaokê Oficial (Exclusivamente em y = 1560, sem sobreposição) */}
      <Karaoke
        palavras={karaokePalavras}
        fontFamily={fontFamily}
        destaque={briefing.cores.destaque}
        textoDestaque="#121216"
        tamanho={46}
        base={360}
        maxLetras={65}
      />
    </div>
  );
};

export const Raiz: React.FC = () => {
  const durationInFrames = Math.ceil(briefing.duracao_s * 30); // 897 frames

  return (
    <Composition
      id="Main"
      component={Main}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={durationInFrames}
    />
  );
};
