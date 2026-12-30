// Som e gravação do MP4, tudo dentro do navegador.
import { Muxer, ArrayBufferTarget } from 'mp4-muxer';

export const SR = 48000;
// devolve o controle ao navegador sem usar timer (timer fica lento em aba de fundo)
const respira = () => new Promise((r) => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); r(); }; c.port2.postMessage(0); });

export async function abreAudio(buffer) {
  const a = await new OfflineAudioContext(1, 1, SR).decodeAudioData(buffer);
  const s = new Float32Array(a.length);
  for (let c = 0; c < a.numberOfChannels; c++) { const d = a.getChannelData(c); for (let i = 0; i < s.length; i++) s[i] += d[i] / a.numberOfChannels; }
  return s;
}

// tira o ruído de fundo (RNNoise) sem cortar o tempo da fala
export async function limpaRuido(s) {
  // baixado só quando usa (4 MB): deixa a página e o fluxo leves
  const { Rnnoise } = await import('https://cdn.jsdelivr.net/npm/@shiguredo/rnnoise-wasm@2025.1.5/+esm');
  const rn = await Rnnoise.load();
  const st = rn.createDenoiseState();
  const n = rn.frameSize;
  const out = new Float32Array(s.length);
  const q = new Float32Array(n);
  for (let i = 0, k = 0; i < s.length; i += n, k++) {
    q.fill(0);
    for (let j = 0; j < n && i + j < s.length; j++) q[j] = s[i + j] * 32768;
    st.processFrame(q);
    for (let j = 0; j < n && i + j < s.length; j++) out[i + j] = q[j] / 32768;
    if (k % 400 === 399) await respira();
  }
  st.destroy();
  return out;
}

const rmsJanelas = (s, ms = 50) => { const n = Math.round((SR * ms) / 1000); const r = []; for (let i = 0; i + n <= s.length; i += n) { let e = 0; for (let j = 0; j < n; j++) e += s[i + j] * s[i + j]; r.push(Math.sqrt(e / n)); } return r; };
export const nivel = (s) => { const r = rmsJanelas(s).sort((a, b) => a - b); return r.length ? r[Math.floor(r.length * 0.8)] : 0; };

// equalização leve + volume padrão (-16,5 dB na fala) + limitador suave
export async function tratar(s, real) {
  if (!s.length) return s;
  const c = new OfflineAudioContext(1, s.length, SR);
  const b = c.createBuffer(1, s.length, SR); b.copyToChannel(s, 0);
  const f = c.createBufferSource(); f.buffer = b;
  let no = f;
  const filtro = (type, freq, gain = 0, Q = 0.9) => { const x = c.createBiquadFilter(); x.type = type; x.frequency.value = freq; x.gain.value = gain; x.Q.value = Q; no.connect(x); no = x; };
  filtro('highpass', 80, 0, 0.7);
  if (real) { filtro('peaking', 260, -2); filtro('peaking', 3200, 3); }
  no.connect(c.destination); f.start();
  const o = new Float32Array((await c.startRendering()).getChannelData(0));
  const g = Math.min(12, 10 ** (-16.5 / 20) / Math.max(1e-4, nivel(o)));
  for (let i = 0; i < o.length; i++) { const x = o[i] * g; const a = Math.abs(x); o[i] = a < 0.6 ? x : Math.sign(x) * (0.6 + 0.35 * Math.tanh((a - 0.6) / 0.35)); }
  const fd = Math.min(Math.round(SR * 0.03), o.length >> 1);
  for (let i = 0; i < fd; i++) { o[i] *= i / fd; o[o.length - 1 - i] *= i / fd; }
  return o;
}

// ponto mais silencioso perto de t (para não cortar no meio da palavra)
export function calmo(s, t, antes, depois) {
  const n = Math.round(SR * 0.02);
  let melhor = t; let menor = Infinity;
  for (let x = Math.max(0, t - antes); x <= t + depois; x += 0.01) {
    const i = Math.round(x * SR); if (i + n > s.length) break;
    let e = 0; for (let j = 0; j < n; j++) e += s[i + j] * s[i + j];
    if (e < menor) { menor = e; melhor = x + 0.01; }
  }
  return melhor;
}

// WAV 16 kHz mono em base64 (menor para mandar transcrever)
export async function wav16(s) {
  const n = Math.ceil(s.length / 3);
  const c = new OfflineAudioContext(1, n, 16000);
  const b = c.createBuffer(1, s.length, SR); b.copyToChannel(s, 0);
  const f = c.createBufferSource(); f.buffer = b; f.connect(c.destination); f.start();
  const o = (await c.startRendering()).getChannelData(0);
  const v = new DataView(new ArrayBuffer(44 + n * 2));
  const w = (p, t) => [...t].forEach((x, i) => v.setUint8(p + i, x.charCodeAt(0)));
  w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, 16000, true); v.setUint32(28, 32000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, o[i])) * 32767, true);
  const u = new Uint8Array(v.buffer); let t = '';
  for (let i = 0; i < u.length; i += 32768) t += String.fromCharCode(...u.subarray(i, i + 32768));
  return btoa(t);
}

export async function podeGravar(W = 1080, H = 1920) {
  if (typeof VideoEncoder !== 'function' || typeof AudioEncoder !== 'function') return null;
  for (const codec of ['avc1.640028', 'avc1.4d0028', 'avc1.42e028']) {
    const cfg = { codec, width: W, height: H, bitrate: 9e6, framerate: 30, avc: { format: 'avc' } };
    if (!(await VideoEncoder.isConfigSupported(cfg)).supported) continue;
    for (const a of ['mp4a.40.2', 'opus']) {
      const ac = { codec: a, sampleRate: SR, numberOfChannels: 1, bitrate: 128000 };
      if ((await AudioEncoder.isConfigSupported(ac)).supported) return { cfg, ac };
    }
  }
  return null;
}

export async function gravarMP4({ player, audio, progresso = () => {}, parar = () => false }) {
  const { W, H, FPS, DUR, tela, renderAt } = player;
  const pode = await podeGravar(W, H);
  if (!pode) throw new Error('Este navegador não grava MP4. Abra no Chrome ou no Edge do computador.');
  let falha = null;
  const mux = new Muxer({ target: new ArrayBufferTarget(), fastStart: 'in-memory', video: { codec: 'avc', width: W, height: H, frameRate: FPS },
    audio: { codec: pode.ac.codec === 'opus' ? 'opus' : 'aac', sampleRate: SR, numberOfChannels: 1 } });
  const ve = new VideoEncoder({ output: (a, b) => mux.addVideoChunk(a, b), error: (e) => { falha = e; } }); ve.configure(pode.cfg);
  const ae = new AudioEncoder({ output: (a, b) => mux.addAudioChunk(a, b), error: (e) => { falha = e; } }); ae.configure(pode.ac);
  const N = Math.round(DUR * FPS);
  try {
    const tot = Math.round((N / FPS) * SR);
    for (let i = 0; i < tot; i += SR) {
      const d = new Float32Array(Math.min(SR, tot - i)); d.set(audio.subarray(i, Math.min(audio.length, i + d.length)));
      const a = new AudioData({ format: 'f32-planar', sampleRate: SR, numberOfFrames: d.length, numberOfChannels: 1, timestamp: Math.round((i / SR) * 1e6), data: d }); ae.encode(a); a.close();
    }
    for (let i = 0; i < N; i++) {
      if (falha) throw falha;
      if (parar()) throw new Error('Cancelado.');
      renderAt(i / FPS);
      const q = new VideoFrame(tela, { timestamp: Math.round((i * 1e6) / FPS), duration: Math.round(1e6 / FPS) });
      ve.encode(q, { keyFrame: i % (FPS * 2) === 0 }); q.close();
      do { await respira(); } while (ve.encodeQueueSize > 4 && !falha);
      if (i % 10 === 0) progresso(i / N);
    }
    await ve.flush(); await ae.flush();
    if (falha) throw falha;
    mux.finalize(); progresso(1);
    return new Blob([mux.target.buffer], { type: 'video/mp4' });
  } finally { for (const e of [ve, ae]) if (e.state !== 'closed') e.close(); }
}
