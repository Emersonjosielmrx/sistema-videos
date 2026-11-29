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

import briefing from '../../../trabalhos/sintetizerisada_20261127_134511/public/briefing.json';
import {Karaoke, PalavraK} from '../../lib/karaoke';

import {Cena0} from './Cena0';
import {Cena1} from './Cena1';
import {Cena2} from './Cena2';
import {Cena3} from './Cena3';
import {Cena4} from './Cena4';

const {fontFamily} = loadFont();

// Pontos calculados de quebra harmônica para evitar palavras órfãs e preposições soltas
const quebrasHarmonicas = new Set([
  2, // "Dois clientes pedem"
  7, // "o mesmo horário no WhatsApp"
  12, // "Quem fica com a vaga"
  16, // "Antes, dois clientes pediam"
  19, // "o mesmo horário"
  22, // "ao mesmo tempo,"
  26, // "e eu perdia tempo"
  29, // "desfazendo a confusão."
  33, // "Hoje a IA agenda"
  36, // "direto no WhatsApp"
  41, // "e não deixa dois clientes"
  46, // "ficarem com o mesmo horário."
  50, // "Minha agenda fica organizada,"
  53, // "sem duplo agendamento,"
  58, // "e eu atendo com tranquilidade"
  64, // "enquanto a IA trabalha 24 horas."
  69, // "Chame a gente no direct."
]);

// Formatação e agrupamento estrito de todas as palavras para o karaokê (incluindo convite falado final)
const palavrasKaraoke: PalavraK[] = briefing.palavras.map((p, idx) => ({
  p: p.p,
  ini: p.ini,
  fim: p.fim,
  quebraApos: quebrasHarmonicas.has(idx),
}));

const VideoPrincipal: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  // Barra de progresso contínua no topo (Safe Zone y=152)
  const progressPercent = (frame / durationInFrames) * 100;

  // Curva de volume da trilha musical
  const trilhaVolume = (f: number) => {
    // Fade in nos primeiros 15 frames
    if (f < 15) return interpolate(f, [0, 15], [0, 0.1]);
    // Fade out nos últimos 25 frames
    if (f > durationInFrames - 25)
      return interpolate(f, [durationInFrames - 25, durationInFrames], [0.18, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    // No cartão final (a partir do frame 836), levemente mais alta
    if (f >= 836) return 0.18;
    // Durante a fala
    return 0.1;
  };

  return (
    <AbsoluteFill style={{backgroundColor: '#0B0D13', overflow: 'hidden'}}>
      {/* Áudio Oficial da Narração */}
      <Audio src={staticFile('narracao.mp3')} />

      {/* Trilha Sonora com Mixagem Inteligente */}
      <Audio src={staticFile('trilha.mp3')} volume={trilhaVolume} />

      {/* Cenas com Transição em Sobreposição Suave (~10 frames de overlap) */}
      {/* Cena 0: Pergunta e Gancho (0.00s a 5.99s -> frames 0 a 180) */}
      <Sequence from={0} durationInFrames={180}>
        <Cena0 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 1: O Problema - Dono (5.64s a 13.36s -> frames 169 a 401, dur: 232) */}
      <Sequence from={169} durationInFrames={232}>
        <Cena1 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 2: Como Funciona - Dono (13.01s a 20.39s -> frames 390 a 612, dur: 221) */}
      <Sequence from={390} durationInFrames={221}>
        <Cena2 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 3: O Resultado - Dono Barbearia (20.04s a 28.22s -> frames 601 a 847, dur: 245) */}
      <Sequence from={601} durationInFrames={245}>
        <Cena3 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 4: Cartão Final CTA (27.87s a 31.86s -> frames 836 a 956, dur: 120) */}
      <Sequence from={836} durationInFrames={120}>
        <Cena4 fontFamily={fontFamily} />
      </Sequence>

      {/* Legenda Karaokê Oficial (base 440 -> y=1480, garantindo y <= 1580 na safe zone do Reels; ativa até o fim da fala final) */}
      {frame < 905 && (
        <Karaoke
          palavras={palavrasKaraoke}
          fontFamily={fontFamily}
          destaque={briefing.cores.destaque}
          base={440}
          tamanho={44}
          maxLetras={55}
        />
      )}

      {/* Barra de Progresso Superior (Safe Zone: y=152, altura 6px) */}
      <div
        style={{
          position: 'absolute',
          top: 152,
          left: 60,
          right: 60,
          height: 6,
          backgroundColor: 'rgba(255, 255, 255, 0.15)',
          borderRadius: 999,
          overflow: 'hidden',
          zIndex: 100,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progressPercent}%`,
            backgroundColor: '#FFA94D',
            boxShadow: '0 0 12px #FFA94D',
            borderRadius: 999,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

export const Raiz: React.FC = () => {
  const duracaoSegundos = briefing.duracao_s;
  const duracaoFrames = Math.ceil(duracaoSegundos * 30);

  return (
    <Composition
      id="Main"
      component={VideoPrincipal}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={duracaoFrames}
    />
  );
};
