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
import briefing from '../../../trabalhos/sintetizerisada_20261130_134805/public/briefing.json';
import {CORES} from './types';
import {Cena0} from './Cena0';
import {Cena1} from './Cena1';
import {Cena2} from './Cena2';
import {Cena3} from './Cena3';
import {Cena4} from './Cena4';

const {fontFamily} = loadFont();

// Preparação das palavras para a legenda karaokê
// Regras obrigatórias:
// 1. Quebra explícita no fim de cada cena para nunca misturar falas
// 2. Blocos harmônicos de 4 a 6 palavras com tamanho similar (sem palavras órfãs nem artigos soltos)
// 3. Mantém a última palavra ativa até a transição da cena (regra 7 APRENDIDO.md)
// 4. NUNCA exibir karaokê no cartão final (cena 4) — regra explícita do EDITOR.md
const karaokePalavras: PalavraK[] = (briefing.palavras as Array<{
  p: string;
  ini: number;
  fim: number;
  cena: number;
}>)
  .filter((w) => w.cena !== 4)
  .map((w, i, arr) => {
    const isFimCena = i + 1 === arr.length || arr[i + 1].cena !== w.cena;
    let quebraAntes = false;
    if (w.p === 'ao' && w.ini > 1.5 && w.cena === 0) quebraAntes = true;
    if (w.p === 'deixar' && w.ini > 6.5 && w.cena === 1) quebraAntes = true;
    if (w.p === 'vigiando' && w.ini > 7.5 && w.cena === 1) quebraAntes = true;
    if (w.p === 'para' && w.ini > 9.0 && w.cena === 1) quebraAntes = true;
    if (w.p === 'no' && w.ini > 13.5 && w.ini < 14.0 && w.cena === 2) quebraAntes = true;
    if (w.p === 'atualiza' && w.ini > 14.3 && w.cena === 2) quebraAntes = true;
    if (w.p === 'sem' && w.ini > 15.0 && w.cena === 2) quebraAntes = true;
    if (w.p === 'e' && w.ini > 20.0 && w.cena === 3) quebraAntes = true;
    if (w.p === 'rodam' && w.ini > 22.0 && w.cena === 3) quebraAntes = true;

    const iniAjustado = w.ini;

    let fimAjustado = w.fim;
    if (isFimCena) {
      if (w.cena === 0) fimAjustado = 4.15;
      else if (w.cena === 1) fimAjustado = 11.85;
      else if (w.cena === 2) fimAjustado = 18.40;
      else if (w.cena === 3) fimAjustado = 25.25;
    }
    return {
      p: w.p,
      ini: iniAjustado,
      fim: fimAjustado,
      quebraApos: isFimCena,
      quebraAntes: quebraAntes || (i > 0 && arr[i - 1].cena !== w.cena),
    };
  });

const SceneWrapper: React.FC<{
  children: React.ReactNode;
  hasFadeIn?: boolean;
}> = ({children, hasFadeIn = true}) => {
  const frame = useCurrentFrame();
  const opacity = hasFadeIn
    ? interpolate(frame, [0, 10], [0, 1], {extrapolateRight: 'clamp'})
    : 1;
  return <div style={{position: 'absolute', inset: 0, opacity}}>{children}</div>;
};

const Main: React.FC = () => {
  const frame = useCurrentFrame();
  const duracaoFrames = Math.ceil(briefing.duracao_s * 30); // 879 frames

  return (
    <div
      style={{
        position: 'relative',
        width: 1080,
        height: 1920,
        backgroundColor: CORES.fundoEscuro,
        overflow: 'hidden',
      }}
    >
      {/* Trilha Sonora com Ducking e Fade in / Fade out */}
      <Audio
        src={staticFile('trilha.mp3')}
        volume={(f) => {
          if (f < 15) return interpolate(f, [0, 15], [0, 0.1]);
          if (f < 820) return 0.1;
          if (f < 860) return interpolate(f, [820, 860], [0.1, 0.18]);
          return interpolate(f, [860, 879], [0.18, 0], {
            extrapolateRight: 'clamp',
          });
        }}
      />

      {/* Narração Completa */}
      <Audio src={staticFile('narracao.mp3')} />

      {/* Sequências de Vídeo com Transições Suaves */}
      {/* Cena 0: Pergunta (0.0s - 4.57s) */}
      <Sequence from={0} durationInFrames={137}>
        <SceneWrapper hasFadeIn={false}>
          <Cena0 fontFamily={fontFamily} />
        </SceneWrapper>
      </Sequence>

      {/* Cena 1: Dono (4.22s - 11.82s) */}
      <Sequence from={127} durationInFrames={228}>
        <SceneWrapper hasFadeIn={true}>
          <Cena1 fontFamily={fontFamily} />
        </SceneWrapper>
      </Sequence>

      {/* Cena 2: Conversa WhatsApp (11.47s - 18.39s) */}
      <Sequence from={344} durationInFrames={208}>
        <SceneWrapper hasFadeIn={true}>
          <Cena2 fontFamily={fontFamily} />
        </SceneWrapper>
      </Sequence>

      {/* Cena 3: O Resultado (18.04s - 25.64s) */}
      <Sequence from={541} durationInFrames={228}>
        <SceneWrapper hasFadeIn={true}>
          <Cena3 fontFamily={fontFamily} />
        </SceneWrapper>
      </Sequence>

      {/* Cena 4: Cartão Final CTA (25.29s - 29.28s) */}
      <Sequence from={759} durationInFrames={120}>
        <SceneWrapper hasFadeIn={true}>
          <Cena4 fontFamily={fontFamily} />
        </SceneWrapper>
      </Sequence>

      {/* Barra de Progresso Fina no Topo (y >= 150) */}
      <div
        style={{
          position: 'absolute',
          top: 152,
          left: 60,
          right: 60,
          height: 5,
          borderRadius: 3,
          backgroundColor: 'rgba(255, 255, 255, 0.15)',
          overflow: 'hidden',
          zIndex: 95,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${Math.min(100, (frame / duracaoFrames) * 100)}%`,
            backgroundColor: CORES.marca,
            boxShadow: `0 0 10px ${CORES.marca}`,
          }}
        />
      </div>

      {/* Legenda Karaokê Oficial (apenas nas cenas 0 a 3 — nunca no cartão final conforme manual) */}
      {frame < 759 && (
        <Karaoke
          palavras={karaokePalavras}
          fontFamily={fontFamily}
          destaque={CORES.destaque}
          textoDestaque="#111827"
          base={360}
          tamanho={46}
          maxLetras={30}
        />
      )}
    </div>
  );
};

export const Raiz: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={Main}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={Math.ceil(briefing.duracao_s * 30)}
    />
  );
};
