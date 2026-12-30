// Textos, ícones e legendas desenhados em canvas 2D por cima do 3D (no motor original eram HTML, que não entra no MP4).
const FONTE = '"Montserrat", "Arial Black", "Segoe UI Black", Impact, sans-serif';
const limita = (x, a, b) => Math.min(b, Math.max(a, x));
const pula = (x) => { const c = 1.70158; const k = x - 1; return 1 + (c + 1) * k * k * k + c * k * k; };

function quebra(g, texto, larg) {
  const linhas = [];
  let l = '';
  for (const p of String(texto).split(/\s+/)) {
    const n = l ? `${l} ${p}` : p;
    if (l && g.measureText(n).width > larg) { linhas.push(l); l = p; } else l = n;
  }
  if (l) linhas.push(l);
  return linhas;
}

const ESTILOS = {
  titulo: { topo: 0.06, tam: 58, cor: '#fff' }, destaque: { topo: 0.16, tam: 64, cor: '#ffd60a', gira: -3 },
  pergunta: { topo: 0.11, tam: 50, cor: '#111', caixa: true }, rodape: { topo: 0.74, tam: 44, cor: '#fff' },
};

export function desenhaTexto(g, W, H, x, t) {
  const u = H / 1920;
  const e = ESTILOS[x.estilo] || ESTILOS.destaque;
  const k = x.semEntrada ? 1 : limita((t - x.de) / 0.25, 0, 1);
  const sai = x.semSaida ? 1 : limita((x.ate - t) / 0.15, 0, 1);
  let tam = e.tam * u;
  const larg = (e.caixa ? 0.8 * W - 60 * u : 0.82 * W);
  g.save();
  g.font = `900 ${tam}px ${FONTE}`;
  let ls = quebra(g, x.texto, larg);
  // texto comprido ou palavra enorme: diminui até caber em 4 linhas
  while ((ls.length > 4 || ls.some((l) => g.measureText(l).width > larg)) && tam > 26 * u) {
    tam *= 0.92; g.font = `900 ${tam}px ${FONTE}`; ls = quebra(g, x.texto, larg);
  }
  const alt = tam * 1.08;
  const h = ls.length * alt + (e.caixa ? 48 * u : 0);
  const topo = e.topo * H;
  g.globalAlpha = Math.max(0, Math.min(k * 2, sai, 1));
  g.translate(W / 2, topo + h / 2);
  g.rotate(((e.gira || 0) * Math.PI) / 180);
  const s = 0.6 + 0.4 * pula(k);
  g.scale(s, s);
  if (e.caixa) {
    const w = 0.8 * W;
    g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.roundRect(-w / 2, -h / 2 + 10 * u, w, h, 30 * u); g.fill();
    g.fillStyle = '#ffd60a'; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 30 * u); g.fill();
  }
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  ls.forEach((l, i) => {
    const y = (i - (ls.length - 1) / 2) * alt + tam * 0.04;
    if (!e.caixa) { g.lineWidth = 13 * u; g.strokeStyle = '#000'; g.strokeText(l, 0, y); }
    g.fillStyle = e.cor; g.fillText(l, 0, y);
  });
  g.restore();
}

export function desenhaIcone(g, W, H, o, t) {
  const k = limita((t - o.de) / 0.3, 0, 1);
  const sai = limita((o.ate - t) / 0.2, 0, 1);
  const esc = pula(k) * (o.e.pulsa ? 1 + 0.06 * Math.sin(t * 12) : 1);
  const l = (o.e.tamanho ?? 0.22) * W * 1.12 * Math.max(0.001, esc);
  const [x, y] = o.e.pos || [0.5, 0.5];
  g.save();
  g.globalAlpha = Math.max(0, Math.min(k * 3, sai, 1));
  g.drawImage(o.img, x * W - l / 2, y * H - l / 2, l, l);
  g.restore();
}

export function criarLegenda(palavras, cfg = {}) {
  const por = cfg.palavrasPorBloco ?? 3;
  const blocos = [];
  let at = [];
  for (const w of palavras) {
    at.push(w);
    if (w.ultima || /[.!?…]+["”')\]]*$/.test(w.palavra) || (/[,;:]$/.test(w.palavra) && at.length >= 2) || at.length >= por) { blocos.push(at); at = []; }
  }
  if (at.length) blocos.push(at);
  const jan = blocos.map((b, i) => ({ b, de: b[0].inicio - 0.04, ate: Math.min(b[b.length - 1].fim + 0.35, blocos[i + 1] ? blocos[i + 1][0].inicio - 0.04 : Infinity) }));
  return (g, W, H, t, desce) => {
    const j = jan.find((x) => t >= x.de && t < x.ate);
    if (!j) return;
    const u = H / 1920;
    const tam = 62 * u;
    g.save();
    g.font = `900 ${tam}px ${FONTE}`;
    g.textBaseline = 'middle'; g.textAlign = 'left'; g.lineJoin = 'round';
    const esp = g.measureText(' ').width * 1.15;
    let ativa = -1;
    j.b.forEach((w, i) => { if (w.inicio <= t) ativa = i; });
    const linhas = [[]];
    let larg = 0;
    j.b.forEach((w, i) => {
      const lw = g.measureText(w.palavra).width;
      if (larg && larg + esp + lw > 0.84 * W) { linhas.push([]); larg = 0; }
      linhas[linhas.length - 1].push({ p: w.palavra, lw, i });
      larg += (larg ? esp : 0) + lw;
    });
    linhas.forEach((l, n) => {
      const tot = l.reduce((s, x) => s + x.lw, 0) + esp * (l.length - 1);
      const ap = Math.min(1, (0.92 * W) / tot);
      const y = (cfg.posicaoY ?? 0.68) * H + (desce ? 0.05 * H : 0) + (n + 0.5) * tam * 1.12;
      g.save(); g.translate(W / 2, y); g.scale(ap, ap);
      let x = -tot / 2;
      for (const c of l) { g.lineWidth = 14 * u; g.strokeStyle = '#000'; g.strokeText(c.p, x, 0); x += c.lw + esp; }
      x = -tot / 2;
      for (const c of l) { g.fillStyle = c.i === ativa ? cfg.corDestaque || '#ffd60a' : '#fff'; g.fillText(c.p, x, 0); x += c.lw + esp; }
      g.restore();
    });
    g.restore();
  };
}
