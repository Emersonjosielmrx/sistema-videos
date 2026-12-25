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
import briefing from '../../../trabalhos/inovaresites_20261221_181200/public/briefing.json';
import {Karaoke, PalavraK} from '../../lib/karaoke';
import {ProgressBar} from './ProgressBar';
import {Cena0} from './Cena0';
import {Cena1} from './Cena1';
import {Cena2} from './Cena2';
import {Cena3} from './Cena3';
import {Cena4} from './Cena4';

const {fontFamily} = loadFont();

// Prepare Karaoke words: exclude final card (cena 4) and add scene break markers
const palavrasKaraoke: PalavraK[] = briefing.palavras
  .filter((p) => p.cena < 4)
  .map((p, i, arr) => {
    const isFirstOfScene = i > 0 && p.cena !== arr[i - 1].cena;
    const isLastOfScene = i < arr.length - 1 && p.cena !== arr[i + 1].cena;
    const cenaAtual = briefing.cenas.find((c) => c.n === p.cena);

    return {
      p: p.p,
      ini: p.ini,
      fim: p.fim,
      quebraAntes: isFirstOfScene,
      fimBloco: isLastOfScene && cenaAtual ? cenaAtual.fim - 0.15 : undefined,
    };
  });

const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  // Dynamic audio ducking for background music
  const getTrilhaVolume = (f: number) => {
    // Fade in
    if (f < 15) {
      return interpolate(f, [0, 15], [0, 0.09]);
    }
    // Fade out at end
    if (f > durationInFrames - 30) {
      return interpolate(f, [durationInFrames - 30, durationInFrames], [0.18, 0], {
        extrapolateRight: 'clamp',
      });
    }
    const t = f / 30;
    const isSpeaking = briefing.palavras.some(
      (p) => t >= p.ini - 0.12 && t <= p.fim + 0.12
    );
    return isSpeaking ? 0.08 : 0.18;
  };

  return (
    <AbsoluteFill style={{backgroundColor: '#18181B'}}>
      {/* 1. Audio Track: Full Voice Narration from start */}
      <Audio src={staticFile('narracao.mp3')} />

      {/* 2. Audio Track: Background Music with intelligent ducking */}
      <Audio
        src={staticFile('trilha.mp3')}
        volume={(f) => getTrilhaVolume(f)}
      />

      {/* 3. SCENE SEQUENCES */}
      {/* Cena 0: Pergunta (0.00s - 5.91s | frames 0 - 177) */}
      <Sequence from={0} durationInFrames={177}>
        <Cena0 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 1: Dono - O problema (5.56s - 13.75s | frames 167 - 413) */}
      <Sequence from={167} durationInFrames={246}>
        <Cena1 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 2: Dono - Como funciona (13.40s - 21.58s | frames 402 - 647) */}
      <Sequence from={402} durationInFrames={245}>
        <Cena2 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 3: Dono - O resultado (21.23s - 29.41s | frames 637 - 882) */}
      <Sequence from={637} durationInFrames={245}>
        <Cena3 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 4: Cartão Final (29.06s - 33.01s | frames 872 - 991) */}
      <Sequence from={872} durationInFrames={119}>
        <Cena4 fontFamily={fontFamily} />
      </Sequence>

      {/* 4. Top Progress Bar (y = 150) */}
      <ProgressBar />

      {/* 5. Subtitle Karaoke: strictly safe (y ~ 1480-1560), never shown in final card */}
      {frame < 872 && (
        <Karaoke
          palavras={palavrasKaraoke}
          fontFamily={fontFamily}
          destaque="#EC4899"
          textoDestaque="#FFFFFF"
          tamanho={46}
          base={360}
        />
      )}
    </AbsoluteFill>
  );
};

export const Raiz: React.FC = () => {
  const durationInFrames = Math.ceil(briefing.duracao_s * 30); // 991 frames

  return (
    <Composition
      id="Main"
      component={MainVideo}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={durationInFrames}
    />
  );
};
