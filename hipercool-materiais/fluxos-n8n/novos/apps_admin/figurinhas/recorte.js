// ── Recorte da figurinha em JS puro (só zlib do Node): PNG → tira o fundo → borda branca → 512×512 com espaço p/ a frase ──
const zlib = require('zlib');

function crc32(buf) {
  let c, crc = 0xFFFFFFFF;
  if (!crc32.t) { crc32.t = []; for (let n = 0; n < 256; n++) { c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; crc32.t[n] = c >>> 0; } }
  for (let i = 0; i < buf.length; i++) crc = crc32.t[(crc ^ buf[i]) & 0xFF] ^ (crc >>> 8);
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

function pngLe(buf) {
  if (buf.readUInt32BE(0) !== 0x89504E47) throw new Error('não é PNG');
  let p = 8, w = 0, h = 0, bd = 8, ct = 2, pal = null, trns = null; const idat = [];
  while (p < buf.length) {
    const len = buf.readUInt32BE(p), tipo = buf.toString('ascii', p + 4, p + 8), d = buf.subarray(p + 8, p + 8 + len);
    if (tipo === 'IHDR') { w = d.readUInt32BE(0); h = d.readUInt32BE(4); bd = d[8]; ct = d[9]; if (d[12]) throw new Error('PNG entrelaçado'); }
    else if (tipo === 'PLTE') pal = d; else if (tipo === 'tRNS') trns = d; else if (tipo === 'IDAT') idat.push(d); else if (tipo === 'IEND') break;
    p += 12 + len;
  }
  const canais = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[ct], bpp = Math.max(1, canais * bd / 8), linha = Math.ceil(w * canais * bd / 8);
  const raw = zlib.inflateSync(Buffer.concat(idat)), px = Buffer.alloc(linha * h);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (linha + 1)], s = y * (linha + 1) + 1, o = y * linha;
    for (let x = 0; x < linha; x++) {
      const a = x >= bpp ? px[o + x - bpp] : 0, b = y ? px[o - linha + x] : 0, c = x >= bpp && y ? px[o - linha + x - bpp] : 0;
      let v = raw[s + x];
      if (f === 1) v += a; else if (f === 2) v += b; else if (f === 3) v += (a + b) >> 1;
      else if (f === 4) { const q = a + b - c, pa = Math.abs(q - a), pb = Math.abs(q - b), pc = Math.abs(q - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
      px[o + x] = v & 255;
    }
  }
  const rgba = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4, o = y * linha;
    const amostra = k => bd === 16 ? px[o + (x * canais + k) * 2] : bd === 8 ? px[o + x * canais + k] : ((px[o + ((x * bd) >> 3)] >> (8 - bd - (x * bd) % 8)) & ((1 << bd) - 1)) * (255 / ((1 << bd) - 1));
    if (ct === 3) { const ix = amostra(0); rgba[i] = pal[ix * 3]; rgba[i + 1] = pal[ix * 3 + 1]; rgba[i + 2] = pal[ix * 3 + 2]; rgba[i + 3] = trns && ix < trns.length ? trns[ix] : 255; }
    else if (ct === 0 || ct === 4) { const g = amostra(0); rgba[i] = rgba[i + 1] = rgba[i + 2] = g; rgba[i + 3] = ct === 4 ? amostra(1) : 255; }
    else { rgba[i] = amostra(0); rgba[i + 1] = amostra(1); rgba[i + 2] = amostra(2); rgba[i + 3] = ct === 6 ? amostra(3) : 255; }
  }
  return { w, h, rgba };
}

function pngGrava(w, h, rgba) {
  const linha = w * 4, raw = Buffer.alloc((linha + 1) * h);
  for (let y = 0; y < h; y++) { raw[y * (linha + 1)] = 0; Buffer.from(rgba.buffer, rgba.byteOffset + y * linha, linha).copy(raw, y * (linha + 1) + 1); }
  const pedaco = (tipo, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(tipo, 'ascii'), d]); const c = Buffer.alloc(4); c.writeUInt32BE(crc32(td)); return Buffer.concat([l, td, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]), pedaco('IHDR', ihdr), pedaco('IDAT', zlib.deflateSync(raw, { level: 9 })), pedaco('IEND', Buffer.alloc(0))]);
}

// tira o fundo: inunda a partir das bordas (cor parecida com a do vizinho E com o fundo médio), fica só o personagem
function recorta(img, opc = {}) {
  const { w, h, rgba } = img, N = w * h, fundo = new Uint8Array(N);
  const tolViz = opc.tolViz || 18, tolFundo = opc.tolFundo || 62;
  // cor média do fundo = mediana das bordas
  const bordas = [];
  for (let x = 0; x < w; x += 2) bordas.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y += 2) bordas.push(y * w, y * w + w - 1);
  const med = k => { const v = bordas.map(i => rgba[i * 4 + k]).sort((a, b) => a - b); return v[v.length >> 1]; };
  const F = [med(0), med(1), med(2)];
  const dist = (i, c) => Math.abs(rgba[i * 4] - c[0]) + Math.abs(rgba[i * 4 + 1] - c[1]) + Math.abs(rgba[i * 4 + 2] - c[2]);
  const pilha = new Int32Array(N); let topo = 0;
  for (const i of bordas) if (!fundo[i] && (dist(i, F) < tolFundo * 1.6 || rgba[i * 4 + 3] < 30)) { fundo[i] = 1; pilha[topo++] = i; }
  const tenta = (i, j) => {
    if (fundo[j]) return;
    const dv = Math.abs(rgba[j * 4] - rgba[i * 4]) + Math.abs(rgba[j * 4 + 1] - rgba[i * 4 + 1]) + Math.abs(rgba[j * 4 + 2] - rgba[i * 4 + 2]);
    if (rgba[j * 4 + 3] < 30 || (dv < tolViz && dist(j, F) < tolFundo)) { fundo[j] = 1; pilha[topo++] = j; }
  };
  while (topo) {
    const i = pilha[--topo], x = i % w;
    if (x > 0) tenta(i, i - 1); if (x < w - 1) tenta(i, i + 1); if (i >= w) tenta(i, i - w); if (i < N - w) tenta(i, i + w);
  }
  // pedaços soltos: fica o maior e os que tiverem pelo menos 4% dele (some a marca d'água e sujeira)
  const rot = new Int32Array(N).fill(-1), areas = [];
  for (let s = 0; s < N; s++) {
    if (fundo[s] || rot[s] >= 0) continue;
    const id = areas.length; let a = 0; rot[s] = id; pilha[topo++] = s;
    while (topo) {
      const i = pilha[--topo], x = i % w; a++;
      if (x > 0 && !fundo[i - 1] && rot[i - 1] < 0) { rot[i - 1] = id; pilha[topo++] = i - 1; }
      if (x < w - 1 && !fundo[i + 1] && rot[i + 1] < 0) { rot[i + 1] = id; pilha[topo++] = i + 1; }
      if (i >= w && !fundo[i - w] && rot[i - w] < 0) { rot[i - w] = id; pilha[topo++] = i - w; }
      if (i < N - w && !fundo[i + w] && rot[i + w] < 0) { rot[i + w] = id; pilha[topo++] = i + w; }
    }
    areas.push(a);
  }
  const maior = Math.max(0, ...areas), fica = areas.map(a => a >= maior * 0.04);
  // furos internos pequenos de fundo (entre braço e corpo) também saem: já saíram se ligados à borda; os presos ficam (normal)
  const masc = new Uint8Array(N);
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let i = 0; i < N; i++) if (!fundo[i] && fica[rot[i]]) { masc[i] = 1; const x = i % w, y = (i / w) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (x1 < 0) throw new Error('não achei o personagem na imagem');
  const cobre = (x1 - x0 + 1) * (y1 - y0 + 1) / N;
  return { masc, caixa: [x0, y0, x1, y1], cobre, fundo: F, pedacos: areas.length };
}

// monta a figurinha 512×512: personagem centrado (área de cima se tiver frase), borda branca grossa, bordas suaves
function monta(img, r, opc = {}) {
  const S = 512, margem = 14, borda = opc.borda === false ? 0 : (opc.raioBorda || 9), altTexto = opc.comTexto ? (opc.altTexto || 120) : 0;
  const [x0, y0, x1, y1] = r.caixa, bw = x1 - x0 + 1, bh = y1 - y0 + 1;
  const caixaW = S - 2 * (margem + borda), caixaH = S - 2 * (margem + borda) - altTexto + (altTexto ? margem : 0);
  const esc = Math.min(caixaW / bw, caixaH / bh), nw = Math.round(bw * esc), nh = Math.round(bh * esc);
  const ox = Math.round((S - nw) / 2), oy = Math.round(margem + borda + (caixaH - nh) / 2);
  const out = new Uint8Array(S * S * 4), alfa = new Float32Array(S * S);
  // reamostra (bilinear) cor e máscara
  for (let y = 0; y < nh; y++) for (let x = 0; x < nw; x++) {
    const sx = x0 + (x + 0.5) / esc - 0.5, sy = y0 + (y + 0.5) / esc - 0.5;
    const ax = Math.max(0, Math.min(img.w - 1, Math.floor(sx))), ay = Math.max(0, Math.min(img.h - 1, Math.floor(sy)));
    const bx = Math.min(img.w - 1, ax + 1), by = Math.min(img.h - 1, ay + 1), fx = Math.max(0, Math.min(1, sx - ax)), fy = Math.max(0, Math.min(1, sy - ay));
    let m = 0, cr = 0, cg = 0, cb = 0, pm = 0;
    const soma = (i, p) => { if (r.masc[i]) { m += p; cr += img.rgba[i * 4] * p; cg += img.rgba[i * 4 + 1] * p; cb += img.rgba[i * 4 + 2] * p; pm += p; } };
    soma(ay * img.w + ax, (1 - fx) * (1 - fy)); soma(ay * img.w + bx, fx * (1 - fy)); soma(by * img.w + ax, (1 - fx) * fy); soma(by * img.w + bx, fx * fy);
    const o = ((oy + y) * S + ox + x);
    alfa[o] = m;
    if (pm) { out[o * 4] = cr / pm; out[o * 4 + 1] = cg / pm; out[o * 4 + 2] = cb / pm; }
  }
  // borda branca: dilata a máscara em disco (com borda suave)
  const fundoBranco = new Float32Array(S * S);
  if (borda) {
    const R = borda, offs = [];
    for (let dy = -R - 1; dy <= R + 1; dy++) for (let dx = -R - 1; dx <= R + 1; dx++) { const d = Math.hypot(dx, dy); if (d <= R + 1) offs.push([dx, dy, Math.max(0, Math.min(1, R + 1 - d))]); }
    const solido = [];  // só a beirada do personagem (o miolo já está coberto)
    for (let i = 0; i < S * S; i++) {
      if (alfa[i] <= 0.5) continue;
      const x = i % S;
      if (x === 0 || x === S - 1 || i < S || i >= S * S - S || alfa[i - 1] <= 0.5 || alfa[i + 1] <= 0.5 || alfa[i - S] <= 0.5 || alfa[i + S] <= 0.5) solido.push(i);
    }
    for (const i of solido) {
      const x = i % S, y = (i / S) | 0;
      for (const [dx, dy, p] of offs) { const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= S || yy >= S) continue; const j = yy * S + xx; if (p > fundoBranco[j]) fundoBranco[j] = p; }
    }
  }
  for (let i = 0; i < S * S; i++) {
    const a = Math.min(1, alfa[i]), b = fundoBranco[i];
    const A = a + b * (1 - a);
    if (A <= 0) { out[i * 4 + 3] = 0; continue; }
    for (let k = 0; k < 3; k++) out[i * 4 + k] = Math.round((out[i * 4 + k] * a + 255 * b * (1 - a)) / A);
    out[i * 4 + 3] = Math.round(A * 255);
  }
  return { w: S, h: S, rgba: out, topoTexto: S - altTexto - 6 };
}

// reduz (média de caixa) — ícone da bandeja 96×96
function reduz(img, T) {
  const out = new Uint8Array(T * T * 4), f = img.w / T;
  for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) {
    let s = [0, 0, 0, 0], n = 0;
    for (let yy = Math.floor(y * f); yy < Math.floor((y + 1) * f); yy++) for (let xx = Math.floor(x * f); xx < Math.floor((x + 1) * f); xx++) {
      const i = (yy * img.w + xx) * 4, a = img.rgba[i + 3] / 255; s[0] += img.rgba[i] * a; s[1] += img.rgba[i + 1] * a; s[2] += img.rgba[i + 2] * a; s[3] += a; n++;
    }
    const o = (y * T + x) * 4; out[o + 3] = Math.round(s[3] / n * 255);
    if (s[3]) { out[o] = s[0] / s[3]; out[o + 1] = s[1] / s[3]; out[o + 2] = s[2] / s[3]; }
  }
  return { w: T, h: T, rgba: out };
}

// ZIP simples (sem compressão: webp/png já são comprimidos)
function zipa(arquivos) {
  const partes = [], central = []; let off = 0;
  for (const a of arquivos) {
    const nome = Buffer.from(a.nome, 'utf8'), d = a.dados, crc = crc32(d);
    const lh = Buffer.alloc(30); lh.writeUInt32LE(0x04034b50, 0); lh.writeUInt16LE(20, 4); lh.writeUInt16LE(0x0800, 6); lh.writeUInt16LE(0, 8);
    lh.writeUInt32LE(crc, 14); lh.writeUInt32LE(d.length, 18); lh.writeUInt32LE(d.length, 22); lh.writeUInt16LE(nome.length, 26);
    partes.push(lh, nome, d);
    const ch = Buffer.alloc(46); ch.writeUInt32LE(0x02014b50, 0); ch.writeUInt16LE(20, 4); ch.writeUInt16LE(20, 6); ch.writeUInt16LE(0x0800, 8);
    ch.writeUInt32LE(crc, 16); ch.writeUInt32LE(d.length, 20); ch.writeUInt32LE(d.length, 24); ch.writeUInt16LE(nome.length, 28); ch.writeUInt32LE(off, 42);
    central.push(ch, nome);
    off += 30 + nome.length + d.length;
  }
  const cd = Buffer.concat(central), fim = Buffer.alloc(22);
  fim.writeUInt32LE(0x06054b50, 0); fim.writeUInt16LE(arquivos.length, 8); fim.writeUInt16LE(arquivos.length, 10); fim.writeUInt32LE(cd.length, 12); fim.writeUInt32LE(off, 16);
  return Buffer.concat([...partes, cd, fim]);
}

// frase em até 2 linhas + tamanho da letra para caber em ~470 px (Verdana Bold ≈ 0,64 da altura por letra)
function frase(t) {
  t = String(t || '').trim();
  let l1 = t, l2 = '';
  if (t.length > 13) {
    const meio = t.length / 2; let corte = -1, melhor = 1e9;
    for (let i = 0; i < t.length; i++) if (t[i] === ' ' && Math.abs(i - meio) < melhor) { melhor = Math.abs(i - meio); corte = i; }
    if (corte > 0) { l1 = t.slice(0, corte); l2 = t.slice(corte + 1); }
  }
  const maior = Math.max(l1.length, l2.length, 4);
  const tam = Math.max(26, Math.min(58, Math.floor(470 / (maior * 0.64))));
  const larg = s => Math.round(s.length * tam * 0.64);
  return { l1, l2, tam, x1: Math.max(4, Math.round((512 - larg(l1)) / 2)), x2: Math.max(4, Math.round((512 - larg(l2)) / 2)) };
}
