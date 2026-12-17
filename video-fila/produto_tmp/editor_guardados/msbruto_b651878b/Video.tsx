import React from 'react';
import {
  AbsoluteFill, Audio, Composition, Easing, Img, OffthreadVideo, Sequence, interpolate, spring,
  staticFile, useCurrentFrame, useVideoConfig,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import b from '../../../trabalhos/msbruto_b651878b/public/briefing.json';

// 15/12/2026 (dona): video BRUTO do cliente (fala real) no padrao "cards modernos" dos Reels Remotion, marca MS Energy.
const {fontFamily} = loadFont('normal', {weights: ['600', '700', '800', '900'], subsets: ['latin']});
const COR = {marca: '#C81E37', marcaEsc: '#A12038', fundo: '#0B0B10', card: 'rgba(11,11,16,0.88)',
  borda: 'rgba(200,30,55,0.55)', branco: '#FFFFFF', sec: '#E5E7EB', verde: '#22C55E', ouro: '#F5B301'};
const FPS = 30;
const toF = (s: number) => Math.round(s * FPS);
const TOTAL = Math.ceil(b.duracao_s * FPS);

type LegT = {src: string; ini: number; fim: number};
type CardT = {ini: number; fim: number; tipo: string; rotulo?: string; titulo?: string; valor?: string; sub?: string; pre?: string; pos?: string;
  itens?: string[]};

const entra = (f: number, fps: number, atraso = 0) => spring({frame: f - atraso, fps, config: {damping: 14, mass: 0.7}});

const Selo: React.FC<{texto: string; f: number}> = ({texto, f}) => {
  const {fps} = useVideoConfig();
  const s = entra(f, fps);
  return (
    <div style={{position: 'absolute', top: 150, left: 0, right: 0, display: 'flex', justifyContent: 'center',
      transform: `translateY(${(1 - s) * -40}px)`, opacity: s}}>
      <div style={{background: COR.marca, color: COR.branco, fontFamily, fontWeight: 800, fontSize: 30,
        letterSpacing: 3, padding: '10px 26px', borderRadius: 999, boxShadow: '0 8px 30px rgba(200,30,55,0.45)'}}>
        {texto}
      </div>
    </div>
  );
};

const Pergunta: React.FC<{c: CardT; f: number}> = ({c, f}) => {
  const {fps} = useVideoConfig();
  const s = entra(f, fps, 3);
  const palavras = (c.titulo || '').split(' ');
  return (
    <div style={{position: 'absolute', top: 240, left: 60, right: 60, transform: `scale(${0.85 + 0.15 * s})`,
      opacity: s}}>
      <div style={{background: COR.card, border: `3px solid ${COR.borda}`, borderRadius: 34, padding: '34px 40px',
        backdropFilter: 'blur(8px)', boxShadow: '0 20px 60px rgba(0,0,0,0.55)'}}>
        <div style={{fontFamily, fontWeight: 700, fontSize: 28, color: COR.ouro, letterSpacing: 2, marginBottom: 12}}>
          {c.rotulo}
        </div>
        <div style={{fontFamily, fontWeight: 900, fontSize: 70, lineHeight: 1.08, color: COR.branco}}>
          {palavras.map((p, i) => {
            const si = entra(f, fps, 6 + i * 3);
            const forte = /\d|R\$|200|1\.000/.test(p);
            return (
              <span key={i} style={{display: 'inline-block', marginRight: 16, opacity: si,
                transform: `translateY(${(1 - si) * 30}px)`, color: forte ? COR.marca : COR.branco}}>{p}</span>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const Numero: React.FC<{c: CardT; f: number}> = ({c, f}) => {
  const {fps} = useVideoConfig();
  const s = entra(f, fps);
  const alvo = Number((c.valor || '0').replace(/\D/g, ''));
  const n = Math.round(alvo * interpolate(f, [4, 26], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic)}));
  return (
    <div style={{position: 'absolute', top: 230, left: 70, right: 70, opacity: s,
      transform: `translateX(${(1 - s) * 120}px)`}}>
      <div style={{background: COR.card, borderLeft: `14px solid ${c.tipo === 'ganho' ? COR.verde : COR.marca}`,
        borderRadius: 28, padding: '28px 36px', boxShadow: '0 18px 50px rgba(0,0,0,0.5)'}}>
        <div style={{fontFamily, fontWeight: 700, fontSize: 32, color: COR.sec}}>{c.rotulo}</div>
        <div style={{fontFamily, fontWeight: 900, fontSize: 104, color: c.tipo === 'ganho' ? COR.verde : COR.branco,
          lineHeight: 1}}>{c.pre ?? 'R$ '}{n.toLocaleString('pt-BR')}{c.pos ?? ''}</div>
        {c.sub && <div style={{fontFamily, fontWeight: 600, fontSize: 30, color: COR.sec, marginTop: 8}}>{c.sub}</div>}
      </div>
    </div>
  );
};

const Lista: React.FC<{c: CardT; f: number}> = ({c, f}) => {
  const {fps} = useVideoConfig();
  return (
    <div style={{position: 'absolute', top: 230, left: 70, right: 70}}>
      <div style={{background: COR.card, border: `3px solid ${COR.borda}`, borderRadius: 30, padding: '26px 34px'}}>
        <div style={{fontFamily, fontWeight: 800, fontSize: 34, color: COR.ouro, marginBottom: 14}}>{c.titulo}</div>
        {(c.itens || []).map((it, i) => {
          const si = entra(f, fps, 4 + i * 9);
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 12, opacity: si,
              transform: `translateX(${(1 - si) * 60}px)`}}>
              <div style={{width: 46, height: 46, borderRadius: 999, background: COR.marca, display: 'flex',
                alignItems: 'center', justifyContent: 'center', color: COR.branco, fontFamily, fontWeight: 900,
                fontSize: 28}}>✓</div>
              <div style={{fontFamily, fontWeight: 800, fontSize: 46, color: COR.branco}}>{it}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Cartao: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = entra(f, fps);
  const pulso = 1 + 0.04 * Math.sin(f / 5);
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 35%, #2A0A12 0%, ${COR.fundo} 70%)`,
      alignItems: 'center', justifyContent: 'center', opacity: s}}>
      <Img src={staticFile('logo.png')} style={{width: 520, marginBottom: 40, transform: `scale(${0.8 + 0.2 * s})`}} />
      <div style={{fontFamily, fontWeight: 900, fontSize: 76, color: COR.branco, textAlign: 'center'}}>Orçamento grátis</div>
      <div style={{fontFamily, fontWeight: 600, fontSize: 38, color: COR.sec, textAlign: 'center', marginTop: 14,
        lineHeight: 1.3}}>Energia solar para casa,<br />comércio e campo</div>
      <div style={{marginTop: 60, background: COR.marca, color: COR.branco, fontFamily, fontWeight: 900, fontSize: 50,
        padding: '26px 64px', borderRadius: 999, transform: `scale(${pulso})`,
        boxShadow: '0 0 50px rgba(200,30,55,0.6)'}}>CHAME NO WHATSAPP</div>
      <div style={{fontFamily, fontWeight: 800, fontSize: 40, color: COR.branco, marginTop: 44}}>@msenergycap</div>
    </AbsoluteFill>
  );
};

const Barra: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 10, background: 'rgba(255,255,255,0.15)'}}>
      <div style={{height: '100%', width: `${(f / TOTAL) * 100}%`, background: COR.marca}} />
    </div>
  );
};

const Principal: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const fimFala = b.fim_fala_s as number;
  const zoom = interpolate(f, [0, toF(fimFala)], [1.0, 1.08]);
  return (
    <AbsoluteFill style={{background: COR.fundo}}>
      <Sequence durationInFrames={toF(fimFala) + 6}>
        <AbsoluteFill style={{transform: `scale(${zoom})`}}>
          <OffthreadVideo src={staticFile('video.mp4')} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </AbsoluteFill>
        <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 62%, rgba(0,0,0,0.6) 100%)'}} />
      </Sequence>
      <Audio src={staticFile('voz.wav')} />
      <Audio src={staticFile('trilha.mp3')} volume={(fr) => interpolate(fr, [0, 20, toF(fimFala), TOTAL],
        [0, 0.09, 0.09, 0.22], {extrapolateRight: 'clamp'})} />
      {(b.cards as CardT[]).map((c, i) => (
        <Sequence key={i} from={toF(c.ini)} durationInFrames={Math.max(1, toF(c.fim - c.ini))}>
          <CardVivo c={c} />
        </Sequence>
      ))}
      {(b.legendas as LegT[]).map((l, i) => (
        <Sequence key={`l${i}`} from={toF(l.ini)} durationInFrames={Math.max(1, toF(l.fim) - toF(l.ini))}>
          <AbsoluteFill><Img src={staticFile(l.src)} style={{width: '100%', height: '100%'}} /></AbsoluteFill>
        </Sequence>
      ))}
      <Sequence from={toF(fimFala)}><Cartao /></Sequence>
      <Barra />
    </AbsoluteFill>
  );
};

const CardVivo: React.FC<{c: CardT}> = ({c}) => {
  const f = useCurrentFrame();
  const dur = toF(c.fim - c.ini);
  const sai = interpolate(f, [dur - 8, dur], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{opacity: sai}}>
      {c.tipo === 'selo' && <Selo texto={c.titulo || ''} f={f} />}
      {c.tipo === 'pergunta' && <Pergunta c={c} f={f} />}
      {(c.tipo === 'numero' || c.tipo === 'ganho') && <Numero c={c} f={f} />}
      {c.tipo === 'lista' && <Lista c={c} f={f} />}
    </AbsoluteFill>
  );
};

export const Raiz: React.FC = () => (
  <Composition id="Main" component={Principal} fps={FPS} width={1080} height={1920} durationInFrames={TOTAL} />
);
