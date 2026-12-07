import React from 'react';
import {
  AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame,
} from 'remotion';
import { loadFont } from '@remotion/google-fonts/Montserrat';
import { Surgir, Pulsar, Particulas, TextoQueCabe, Flutuar } from '../../../lib/efeitos';
import { Impacto } from '../../../lib/vivo';
import { Karaoke } from '../../../lib/karaoke';

// Vídeos de dúvida da Jacqueline (v2, 04/12): cenas do Veo no fundo + o MESMO padrão de cards dos vídeos atuais da
// MS Energy / Advance (título em pílula escura com borda da cor da marca, pílulas que pulsam, karaokê, cartão final).
loadFont();
const fontFamily = 'Montserrat';
const COR = '#2BB3B1';
const ESCURO = '#0E2436';
const W = 1080;

type Cena = { frames: number; selo?: string; titulo: string; cor_titulo?: string; pilulas?: string[] };
export type Dados = { cenas: Cena[]; final_frames: number; total: number; palavras: any[] };

// 06/12 (dona: "falta animação"): fundo entra com zoom rápido e segue com zoom + deslize lateral alternado por cena.
const FundoVideo: React.FC<{ src: string; dur: number; desfoque?: number; escurecer?: number; lado?: number }> =
  ({ src, dur, desfoque = 0, escurecer = 0.45, lado = 1 }) => {
  const f = useCurrentFrame();
  const entrada = interpolate(f, [0, 10], [1.18, 1.06], { extrapolateRight: 'clamp' });
  const s = entrada + interpolate(f, [0, dur], [0, 0.12], { extrapolateRight: 'clamp' });
  const x = interpolate(f, [0, dur], [-30 * lado, 30 * lado], { extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ overflow: 'hidden', background: '#000' }}>
      <OffthreadVideo src={staticFile(src)} muted style={{ width: '100%', height: '100%', objectFit: 'cover',
        transform: `translateX(${x}px) scale(${s})`, filter: desfoque ? `blur(${desfoque}px)` : undefined }} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(0,0,0,${escurecer * 0.7}) 0%, ` +
        `rgba(0,0,0,${escurecer * 0.3}) 45%, rgba(0,0,0,${escurecer}) 100%)` }} />
    </AbsoluteFill>
  );
};

const Titulo: React.FC<{ texto: string; cor?: string }> = ({ texto, cor = '#FFFFFF' }) => (
  <div style={{ position: 'absolute', top: 300, width: W, display: 'flex', justifyContent: 'center', zIndex: 10 }}>
    <Surgir como="carimbo" em={3} n={10}>
     <Flutuar amp={7} periodo={60}>
      <div style={{ backgroundColor: 'rgba(14,36,54,0.88)', padding: '26px 44px', borderRadius: 22,
        border: `3px solid ${COR}`, boxShadow: '0 12px 35px rgba(0,0,0,0.6)', textAlign: 'center', maxWidth: 960 }}>
        <TextoQueCabe texto={texto} largura={880} linhas={2} max={74} fonte={fontFamily}
          style={{ color: cor, fontSize: 74, textShadow: '0 4px 14px rgba(0,0,0,0.85)' }} />
      </div>
     </Flutuar>
    </Surgir>
  </div>
);

const Selo: React.FC<{ texto: string }> = ({ texto }) => (
  <div style={{ position: 'absolute', top: 190, width: W, display: 'flex', justifyContent: 'center', zIndex: 11 }}>
    <Surgir como="descer" em={0} n={10}>
      <div style={{ backgroundColor: COR, color: ESCURO, fontFamily, fontWeight: 900, fontSize: 30, letterSpacing: 2,
        padding: '10px 26px', borderRadius: 40 }}>{texto}</div>
    </Surgir>
  </div>
);

const Pilulas: React.FC<{ itens: string[] }> = ({ itens }) => (
  <div style={{ position: 'absolute', bottom: 470, left: 50, right: 50, display: 'flex', justifyContent: 'space-around',
    flexWrap: 'wrap', gap: 18, zIndex: 9 }}>
    {itens.map((item, i) => (
      <Surgir key={item} como="elastico" em={16 + i * 18} n={18}>
        <Pulsar forca={0.08} periodo={30 + i * 6}>
          <div style={{ backgroundColor: 'rgba(43,179,177,0.22)', border: `3px solid ${COR}`, padding: '18px 26px',
            borderRadius: 20, boxShadow: '0 8px 24px rgba(43,179,177,0.35)' }}>
            <span style={{ fontFamily, color: '#FFF', fontSize: 34, fontWeight: 900, letterSpacing: 1 }}>{item}</span>
          </div>
        </Pulsar>
      </Surgir>
    ))}
  </div>
);

const Topo: React.FC = () => (
  <>
    <div style={{ position: 'absolute', top: 70, left: 60, zIndex: 12, display: 'flex', alignItems: 'center', gap: 12,
      backgroundColor: 'rgba(14,36,54,0.7)', padding: '10px 20px', borderRadius: 30, border: `2px solid ${COR}` }}>
      <div style={{ width: 14, height: 14, borderRadius: 7, background: COR, boxShadow: `0 0 14px ${COR}` }} />
      <span style={{ fontFamily, color: '#FFF', fontWeight: 800, fontSize: 28 }}>Jacqueline Melo</span>
    </div>
  </>
);

const CenaCard: React.FC<{ c: Cena; i: number }> = ({ c, i }) => (
  <Impacto em={0} forca={i === 0 ? 0.5 : 0.8} flash={i > 0}>
    <FundoVideo src={`cena_${i}.mp4`} dur={c.frames} lado={i % 2 ? -1 : 1} />
    {c.selo ? <Selo texto={c.selo} /> : null}
    <Titulo texto={c.titulo} cor={c.cor_titulo} />
    {c.pilulas && c.pilulas.length ? <Pilulas itens={c.pilulas} /> : null}
  </Impacto>
);

const Final: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <FundoVideo src="cena_2.mp4" dur={dur} desfoque={7} escurecer={0.65} />
    <Particulas qtd={35} cor={COR} tamanho={8} />
    <div style={{ position: 'absolute', top: 400, width: W, display: 'flex', flexDirection: 'column', alignItems: 'center',
      zIndex: 10, padding: '0 60px' }}>
      <Surgir como="mola" em={0} n={14}>
        <div style={{ fontSize: 58, fontWeight: 900, color: COR, fontFamily, textTransform: 'uppercase', letterSpacing: 2,
          marginBottom: 16, textShadow: '0 4px 12px rgba(0,0,0,0.8)' }}>Jacqueline Melo</div>
      </Surgir>
      <Surgir como="subir" em={5} n={14}>
        <div style={{ fontSize: 76, fontWeight: 900, color: '#FFFFFF', fontFamily, textAlign: 'center', lineHeight: 1.1,
          marginBottom: 38, textShadow: '0 4px 18px rgba(0,0,0,0.9)' }}>TIRE SUA DÚVIDA</div>
      </Surgir>
      <Surgir como="pop" em={10} n={14}>
        <Pulsar forca={0.08} periodo={32}>
          <div style={{ backgroundColor: COR, color: ESCURO, padding: '26px 60px', borderRadius: 22, fontFamily,
            fontSize: 46, fontWeight: 900, boxShadow: '0 12px 35px rgba(43,179,177,0.6)', letterSpacing: 1 }}>
            CHAME NO DIRECT</div>
        </Pulsar>
      </Surgir>
      <Surgir como="fade" em={16} n={14}>
        <div style={{ fontSize: 42, fontWeight: 'bold', color: '#FFFFFF', fontFamily, marginTop: 36,
          textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}>@jacquelinemelo939</div>
      </Surgir>
    </div>
    <div style={{ position: 'absolute', bottom: 110, width: W, textAlign: 'center', zIndex: 10, fontFamily, fontSize: 26,
      fontWeight: 600, color: 'rgba(255,255,255,0.85)' }}>Assessoria · o pedido também pode ser feito grátis no Meu INSS</div>
  </AbsoluteFill>
);

export const Principal: React.FC<{ dados: Dados }> = ({ dados }) => {
  let ini = 0;
  const seqs = dados.cenas.map((c, i) => {
    const from = ini;
    ini += c.frames;
    return (
      <Sequence key={i} from={from} durationInFrames={c.frames}>
        <CenaCard c={c} i={i} />
      </Sequence>
    );
  });
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      <Audio src={staticFile('narracao.mp3')} />
      <Audio src={staticFile('trilha.mp3')} volume={0.13} />
      {seqs}
      <Sequence from={ini} durationInFrames={dados.final_frames}>
        <Final dur={dados.final_frames} />
      </Sequence>
      <Topo />
      <Karaoke palavras={dados.palavras} fontFamily={fontFamily} destaque={COR} base={260}
        entrada="pop" resposta="mola" />
    </AbsoluteFill>
  );
};
