// ── Recorte da figurinha em JS puro (o runner do n8n não deixa usar zlib): BMP → tira o fundo → borda branca → 512×512 → PNG ──

// BMP (o nó "Edit Image" do n8n converte para BMP sem compressão) → {w, h, rgba}
function bmpLe(buf) {
  if (buf.toString('ascii', 0, 2) !== 'BM') throw new Error('não é BMP');
  const off = buf.readUInt32LE(10), w = buf.readInt32LE(18), hh = buf.readInt32LE(22), bpp = buf.readUInt16LE(28), comp = buf.readUInt32LE(30);
  if (![24, 32].includes(bpp) || ![0, 3].includes(comp)) throw new Error('BMP de ' + bpp + ' bits não suportado');
  const h = Math.abs(hh), deBaixo = hh > 0, linha = Math.ceil(w * bpp / 32) * 4, rgba = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) {
    const o = off + (deBaixo ? h - 1 - y : y) * linha;
    for (let x = 0; x < w; x++) {
      const s = o + x * (bpp / 8), i = (y * w + x) * 4;
      rgba[i] = buf[s + 2]; rgba[i + 1] = buf[s + 1]; rgba[i + 2] = buf[s]; rgba[i + 3] = bpp === 32 && comp === 0 ? 255 : (bpp === 32 ? buf[s + 3] : 255);
    }
  }
  return { w, h, rgba };
}

// zlib "guardado" (sem compressão): o PNG continua válido e não precisa do módulo zlib
function zlibGuardado(d) {
  const partes = [Buffer.from([0x78, 0x01])];
  for (let p = 0; p < d.length || p === 0; p += 65535) {
    const n = Math.min(65535, d.length - p), cab = Buffer.alloc(5);
    cab[0] = p + n >= d.length ? 1 : 0; cab.writeUInt16LE(n, 1); cab.writeUInt16LE(~n & 0xFFFF, 3);
    partes.push(cab, d.subarray(p, p + n));
    if (!d.length) break;
  }
  let a = 1, b = 0;
  for (let i = 0; i < d.length; i++) { a = (a + d[i]) % 65521; b = (b + a) % 65521; }
  const ad = Buffer.alloc(4); ad.writeUInt32BE(((b << 16) | a) >>> 0);
  partes.push(ad);
  return Buffer.concat(partes);
}

function crc32(buf) {
  let c, crc = 0xFFFFFFFF;
  if (!crc32.t) { crc32.t = []; for (let n = 0; n < 256; n++) { c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; crc32.t[n] = c >>> 0; } }
  for (let i = 0; i < buf.length; i++) crc = crc32.t[(crc ^ buf[i]) & 0xFF] ^ (crc >>> 8);
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

function pngGrava(w, h, rgba) {
  const linha = w * 4, raw = Buffer.alloc((linha + 1) * h);
  for (let y = 0; y < h; y++) { raw[y * (linha + 1)] = 0; Buffer.from(rgba.buffer, rgba.byteOffset + y * linha, linha).copy(raw, y * (linha + 1) + 1); }
  const pedaco = (tipo, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(tipo, 'ascii'), d]); const c = Buffer.alloc(4); c.writeUInt32BE(crc32(td)); return Buffer.concat([l, td, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]), pedaco('IHDR', ihdr), pedaco('IDAT', zlibGuardado(raw)), pedaco('IEND', Buffer.alloc(0))]);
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
  // marca d'água do gerador no canto de baixo à direita: pinta com a cor do fundo
  if (opc.marca !== false) {
    const x0m = Math.round(w * 0.76), y0m = Math.round(h * 0.945);
    for (let y = y0m; y < h; y++) for (let x = x0m; x < w; x++) { const i = (y * w + x) * 4; rgba[i] = F[0]; rgba[i + 1] = F[1]; rgba[i + 2] = F[2]; }
  }
  // matiz (0-360) e saturação: a sombra no chão tem a MESMA cor do fundo, só mais escura
  const matiz = (r, g, b) => { const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; if (!d) return -1;
    let hh = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return (hh * 60 + 360) % 360; };
  const hF = matiz(F[0], F[1], F[2]);
  const mesmaCor = i => { if (hF < 0) return false; const r = rgba[i * 4], g = rgba[i * 4 + 1], b = rgba[i * 4 + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    if (mx - mn < 28 || mx < 40) return false; const hh = matiz(r, g, b); const d = Math.abs(hh - hF); return Math.min(d, 360 - d) < 14; };
  const pilha = new Int32Array(N); let topo = 0;
  for (const i of bordas) if (!fundo[i] && (dist(i, F) < tolFundo * 1.6 || rgba[i * 4 + 3] < 30)) { fundo[i] = 1; pilha[topo++] = i; }
  // fundo em degradê (escuro na borda, claro no meio): segue de vizinho em vizinho enquanto muda pouco E a cor é "de fundo"
  // (perto da cor da borda, ou pouco saturada se a borda for cinza/branca)
  const sat = i => Math.max(rgba[i * 4], rgba[i * 4 + 1], rgba[i * 4 + 2]) - Math.min(rgba[i * 4], rgba[i * 4 + 1], rgba[i * 4 + 2]);
  const satF = Math.max(F[0], F[1], F[2]) - Math.min(F[0], F[1], F[2]);
  const fundoCinza = satF < 40;
  const tenta = (i, j) => {
    if (fundo[j]) return;
    const dv = Math.abs(rgba[j * 4] - rgba[i * 4]) + Math.abs(rgba[j * 4 + 1] - rgba[i * 4 + 1]) + Math.abs(rgba[j * 4 + 2] - rgba[i * 4 + 2]);
    // (regra do cinza desligada: comia roupa branca; o pedido agora manda fundo verde-água liso, fácil de separar)
    const pareceFundo = dist(j, F) < tolFundo || (opc.cinza && fundoCinza && sat(j) < satF + 22);
    // sombra/degradê do fundo colorido: mesma matiz, muda devagar (passa mais que a regra de cor)
    if (rgba[j * 4 + 3] < 30 || (dv < tolViz && pareceFundo) || (!fundoCinza && dv < tolViz * 1.6 && mesmaCor(j))) { fundo[j] = 1; pilha[topo++] = j; }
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
  // com frase: o personagem fica de 0 a ~386 (a frase ocupa 394-506)
  const S = opc.tam || 512, margem = opc.margem ?? 14, borda = opc.borda === false ? 0 : (opc.raioBorda || 9), altTexto = opc.comTexto ? 118 : 0;
  const [x0, y0, x1, y1] = r.caixa, bw = x1 - x0 + 1, bh = y1 - y0 + 1;
  const caixaW = S - 2 * (margem + borda), caixaH = S - 2 * (margem + borda) - altTexto;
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
  // faixa de baixo (do y 394 ao 506) é só da frase; y do gm = linha de BASE do texto (não o topo)
  const maior = Math.max(l1.length, l2.length, 4);
  const tam = Math.max(26, Math.min(l2 ? 46 : 60, Math.floor(480 / (maior * 0.66))));
  const larg = s => Math.round(s.length * tam * 0.66);
  const topo = 394, alt = 112, alturaTexto = l2 ? tam * 2.05 : tam;
  const base1 = Math.round(topo + (alt - alturaTexto) / 2 + tam * 0.8);
  return { l1, l2, tam, x1: Math.max(4, Math.round((512 - larg(l1)) / 2)), x2: Math.max(4, Math.round((512 - larg(l2)) / 2)),
    y1: base1, y2: base1 + Math.round(tam * 1.05) };
}
