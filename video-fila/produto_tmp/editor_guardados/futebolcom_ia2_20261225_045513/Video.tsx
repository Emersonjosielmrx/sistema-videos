import React from 'react';
import {
  Audio,
  Composition,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke, PalavraK} from '../../lib/karaoke';
import {briefing} from './briefingData';
import {Cena0} from './Cena0';
import {Cena1} from './Cena1';
import {Cena2} from './Cena2';
import {Cena3} from './Cena3';
import {Cena4} from './Cena4';

const {fontFamily} = loadFont();

const DURATION_IN_FRAMES = Math.ceil(briefing.duracao_s * 30); // 881 frames

// Filter karaoke words: scenes 1, 2, 3 only.
// Scene 0 has its own kinetic typography, and Scene 4 is the final CTA card (karaoke forbidden).
const karaokePalavras: PalavraK[] = (briefing.palavras as PalavraK[]).filter(
  (p: any) => p.cena >= 1 && p.cena <= 3
);

export const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();

  // Thin Progress Bar at y=150
  const progressPercent = Math.min(100, Math.max(0, (frame / DURATION_IN_FRAMES) * 100));

  return (
    <div
      style={{
        position: 'relative',
        width: 1080,
        height: 1920,
        backgroundColor: briefing.cores.fundo_escuro,
        overflow: 'hidden',
        fontFamily
      }}
    >
      {/* Complete Audio Tracks */}
      <Audio src={staticFile('narracao.mp3')} />
      <Audio
        src={staticFile('trilha.mp3')}
        volume={(f) =>
          interpolate(f, [0, 30, DURATION_IN_FRAMES - 30, DURATION_IN_FRAMES], [0, 0.10, 0.10, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp'
          })
        }
      />

      {/* Cena 0: Pergunta (0.00s a 4.93s = frames 0 a 148) */}
      <Sequence from={0} durationInFrames={148}>
        <Cena0 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 1: Dono (4.58s a 12.68s = frames 137 a 380) */}
      <Sequence from={137} durationInFrames={243}>
        <Cena1 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 2: Veo / Solução (12.33s a 19.68s = frames 370 a 591) */}
      <Sequence from={370} durationInFrames={221}>
        <Cena2 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 3: Dono / Resultado (19.33s a 25.85s = frames 580 a 776) */}
      <Sequence from={580} durationInFrames={196}>
        <Cena3 fontFamily={fontFamily} />
      </Sequence>

      {/* Cena 4: Cartão Final (25.50s a 29.35s = frames 765 a 881) */}
      <Sequence from={765} durationInFrames={116}>
        <Cena4 fontFamily={fontFamily} />
      </Sequence>

      {/* Official Karaoke Subtitles (active for scenes 1, 2, 3) */}
      <Karaoke
        palavras={karaokePalavras}
        fontFamily={fontFamily}
        destaque={briefing.cores.destaque}
        textoDestaque="#FFFFFF"
        tamanho={44}
        base={360}
      />

      {/* Sleek Top Progress Bar at y=150 */}
      <div
        style={{
          position: 'absolute',
          top: 150,
          left: 60,
          right: 60,
          height: 5,
          backgroundColor: 'rgba(255, 255, 255, 0.22)',
          borderRadius: 3,
          overflow: 'hidden',
          zIndex: 100
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progressPercent}%`,
            background: 'linear-gradient(90deg, #E11D48, #FACC15)',
            borderRadius: 3,
            boxShadow: '0 0 10px rgba(225, 29, 72, 0.8)'
          }}
        />
      </div>
    </div>
  );
};

export const Raiz: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={MainVideo}
      durationInFrames={DURATION_IN_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
