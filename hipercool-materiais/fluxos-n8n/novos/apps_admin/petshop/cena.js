// ───────── CENA ANIMADA DO PET SHOP (TV, link do tutor e painel do dono) ─────────
// Inspirado nos "escritórios virtuais de agentes" (ex.: Pixel Agents): cada estação é uma sala com postos de trabalho.
//  • Pets: desenhados pela RAÇA (pelo fofo, focinho curto, corpo comprido, máscara de husky, manchas, gato siamês...).
//  • Pessoas: ficam no SEU posto (banheira, mesa de tosa, balcão), usam a ferramenta da etapa no pet que é delas,
//    levam o pet até a próxima sala quando ele avança e vão tomar café quando entram em pausa.
//  • Agentes de IA: robozinhos sentados à mesa digitando no notebook; quando agem (evento com autor) a mensagem
//    "voa" até o pet ou até o celular do tutor, e o balão mostra o que fizeram.
//  • Tutores: chegam trazendo o pet na recepção e voltam para buscá-lo na saída.
// Uso: const cena = Cena(elemento, { publico, aoClicarPet, aoClicarEquipe }); cena.atualiza(situacao);
function Cena(raiz, opc = {}) {
  const NS = 'http://www.w3.org/2000/svg', W = 1600, H = 900;
  raiz.innerHTML = `<div class="cena-caixa"><svg class="cena-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
    <defs>
      <pattern id="piso" width="80" height="80" patternUnits="userSpaceOnUse"><rect width="80" height="80" fill="var(--piso1)"/><rect width="40" height="40" fill="var(--piso2)"/><rect x="40" y="40" width="40" height="40" fill="var(--piso2)"/></pattern>
      <filter id="sombra" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="5" stdDeviation="5" flood-opacity=".22"/></filter>
    </defs>
    <rect class="c-chao" width="${W}" height="${H}" fill="url(#piso)"/>
    <g class="c-salas"></g><g class="c-moveis"></g><g class="c-atores"></g><g class="c-fx"></g>
  </svg></div>`;
  const svg = raiz.querySelector('svg'), gSalas = svg.querySelector('.c-salas'), gMov = svg.querySelector('.c-moveis'), gAt = svg.querySelector('.c-atores'), gFx = svg.querySelector('.c-fx');
  const el = (tag, at = {}, pai) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (pai) pai.appendChild(e); return e; };
  const tx = (pai, x, y, t, at = {}) => { const e = el('text', { x, y, ...at }, pai); e.textContent = t; return e; };
  let salas = {}, chaveSalas = '', pets = {}, gente = {}, rodando = true, ultEvento = null, primeira = true;
  const movs = new Set();

  // ── tipo de sala pelo nome (define móveis, ferramenta e verbo) ──
  function tipoSala(nome, tipo) {
    const n = (nome || '').toLowerCase();
    if (tipo === 'saida' || /pronto|saida|saída|buscar|entrega/.test(n)) return 'saida';
    if (/banho|hidro|spa|lav/.test(n)) return 'banho';
    if (/sec/.test(n)) return 'seca';
    if (/tosa|corte|escov/.test(n)) return 'tosa';
    if (/vet|consult|vacina|clinic/.test(n)) return 'vet';
    if (tipo === 'entrada' || /recep|entrada|balc|check/.test(n)) return 'recep';
    if (/perfum|laço|laco|enfeit|acab/.test(n)) return 'perfume';
    return 'outro';
  }
  const FERR = { banho: '🚿', seca: '🌬️', tosa: '✂️', vet: '🩺', recep: '📋', perfume: '🎀', saida: '📱', outro: '🧽' };

  // ── salas em grade (até 4 por linha) ──
  function montaSalas(est) {
    const chave = est.map(e => e.id + e.nome + e.cor + e.emoji + e.tipo).join('|');
    if (chave === chaveSalas) return;
    chaveSalas = chave; gSalas.innerHTML = ''; gMov.innerHTML = ''; salas = {};
    const n = Math.max(1, est.length), col = n <= 4 ? n : n <= 6 ? 3 : 4, lin = Math.ceil(n / col);
    const mx = 30, my = 24, gap = 22, sw = (W - mx * 2 - gap * (col - 1)) / col, sh = (H - my * 2 - gap * (lin - 1)) / lin;
    est.forEach((e, i) => {
      const x = mx + (i % col) * (sw + gap), y = my + Math.floor(i / col) * (sh + gap), sc = Math.min(1, sh / 400, sw / 340);
      const g = el('g', { class: 'sala' }, gSalas);
      el('rect', { x, y, width: sw, height: sh, rx: 26, fill: e.cor, 'fill-opacity': .12, stroke: e.cor, 'stroke-opacity': .5, 'stroke-width': 3 }, g);
      el('rect', { x, y, width: sw, height: 58, rx: 26, fill: e.cor, 'fill-opacity': .92 }, g);
      el('rect', { x, y: y + 32, width: sw, height: 26, fill: e.cor, 'fill-opacity': .92 }, g);
      // tapete da área de trabalho
      el('rect', { x: x + 14, y: y + sh * .46, width: sw - 28, height: sh * .3, rx: 22, fill: e.cor, 'fill-opacity': .1 }, g);
      tx(g, x + 20, y + 39, `${e.emoji}  ${e.nome}`, { class: 'sala-nome' });
      const cont = tx(g, x + sw - 20, y + 39, '', { class: 'sala-cont', 'text-anchor': 'end' });
      const tp = tipoSala(e.nome, e.tipo);
      const mov = el('g', {}, gMov);
      if (tp === 'saida') { // porta com coração
        const p = el('g', { transform: `translate(${x + sw - 50 * sc},${y + sh * .62}) scale(${sc})` }, mov);
        el('rect', { x: -32, y: -70, width: 64, height: 104, rx: 8, fill: '#bbf7d0', stroke: '#22c55e', 'stroke-width': 4 }, p);
        el('circle', { cx: 20, cy: -14, r: 5, fill: '#22c55e' }, p); tx(p, 0, -28, '💚', { 'text-anchor': 'middle', 'font-size': 26, class: 'pulsa-c' });
      }
      if (tp === 'recep') { // porta de entrada
        const p = el('g', { transform: `translate(${x + 26 * sc},${y + sh * .62}) scale(${sc})` }, mov);
        el('rect', { x: -14, y: -70, width: 28, height: 104, rx: 6, fill: '#fde68a', stroke: '#f59e0b', 'stroke-width': 3 }, p);
        el('circle', { cx: 8, cy: -14, r: 3, fill: '#a16207' }, p);
      }
      { const v = el('g', { transform: `translate(${x + sw - 30 * sc},${y + 96 * sc}) scale(${sc})` }, mov); // vaso de planta
        [[-9, -14, -30], [0, -18, 0], [9, -14, 30]].forEach(([dx, dy, r]) => el('ellipse', { cx: dx, cy: dy, rx: 6, ry: 13, fill: '#4ade80', transform: `rotate(${r} ${dx} ${dy})` }, v));
        el('path', { d: 'M-11 -4 h22 l-3 18 h-16z', fill: '#c2410c' }, v); }
      salas[e.id] = { x, y, w: sw, h: sh, sc, cor: e.cor, cont, tipo: e.tipo, tp, alvo: e.alvo, nome: e.nome, mov: el('g', {}, mov), chaveMov: '' };
    });
  }

  // ── geometria dentro da sala ──
  const posto = (s, i, n) => ({ x: s.x + s.w * (i + .5) / Math.max(1, n) - 22 * s.sc, y: s.y + s.h * .62 });
  const ladoDoPosto = (s, i, n) => { const p = posto(s, i, n); return { x: p.x + 74 * s.sc, y: p.y + 12 * s.sc }; };
  function fila(s, i) {
    const passo = 82 * s.sc, cols = Math.max(1, Math.floor((s.w - 70 * s.sc) / passo));
    if (s.tp === 'saida') { const c2 = Math.max(1, Math.floor((s.w - 130 * s.sc) / passo)); return { x: s.x + 50 * s.sc + (i % c2) * passo, y: s.y + s.h * .6 - Math.floor(i / c2) * 70 * s.sc }; }
    const x0 = s.tp === 'recep' ? 76 : 48, c3 = Math.max(1, Math.floor((s.w - (x0 + 40) * s.sc) / passo));
    return { x: s.x + x0 * s.sc + (i % c3) * passo, y: s.y + 128 * s.sc + Math.floor(i / c3) * 62 * s.sc };
  }
  const mesaIA = (s, i) => ({ x: s.x + 62 * s.sc + i * 124 * s.sc, y: s.y + s.h - 46 * s.sc });
  const cafe = s => ({ x: s.x + s.w - 46 * s.sc, y: s.y + s.h - 40 * s.sc });

  // ── móveis dos postos (um por pessoa da sala) ──
  function moveisSala(s, nHum, temCafe) {
    const chave = nHum + '|' + temCafe; if (s.chaveMov === chave) return; s.chaveMov = chave; s.mov.innerHTML = '';
    const n = Math.max(1, nHum);
    if (s.tp !== 'saida') for (let i = 0; i < n; i++) {
      const p = posto(s, i, n), g = el('g', { transform: `translate(${p.x},${p.y}) scale(${s.sc})` }, s.mov);
      movel(g, s.tp);
    } else { // banco comprido para quem espera o tutor
      const g = el('g', { transform: `translate(${s.x + 24 * s.sc},${s.y + s.h * .6 + 22 * s.sc}) scale(${s.sc})` }, s.mov);
      el('rect', { x: 0, y: 0, width: (s.w - 120 * s.sc) / s.sc, height: 14, rx: 7, fill: '#d6a46b', stroke: '#a16207', 'stroke-width': 2 }, g);
    }
    if (temCafe) { const c = cafe(s), g = el('g', { transform: `translate(${c.x},${c.y}) scale(${s.sc})` }, s.mov);
      el('rect', { x: -22, y: 4, width: 44, height: 10, rx: 4, fill: '#a16207' }, g); tx(g, 0, 2, '☕', { 'text-anchor': 'middle', 'font-size': 20 }); }
  }
  function movel(g, tp) {
    if (tp === 'banho') {
      el('rect', { x: -58, y: -6, width: 116, height: 42, rx: 20, fill: '#e0f2fe', stroke: '#7dd3fc', 'stroke-width': 4 }, g);
      el('rect', { x: -50, y: -2, width: 100, height: 13, rx: 6, fill: '#7dd3fc' }, g);
      el('path', { d: 'M50 -6 v-26 h-16', stroke: '#94a3b8', 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' }, g);
      for (let i = 0; i < 4; i++) el('circle', { cx: -36 + i * 22, cy: -8 - (i % 2) * 8, r: 5 + (i % 2) * 2, fill: '#fff', stroke: '#bae6fd', class: 'bolha', style: `animation-delay:${i * .45}s` }, g);
    } else if (tp === 'seca') {
      el('rect', { x: -54, y: 0, width: 108, height: 14, rx: 6, fill: '#ede9fe', stroke: '#a78bfa', 'stroke-width': 3 }, g);
      el('rect', { x: -46, y: 14, width: 8, height: 24, fill: '#a78bfa' }, g); el('rect', { x: 38, y: 14, width: 8, height: 24, fill: '#a78bfa' }, g);
      el('rect', { x: 56, y: -54, width: 8, height: 90, fill: '#94a3b8' }, g); el('rect', { x: 40, y: -64, width: 34, height: 18, rx: 8, fill: '#c4b5fd' }, g);
    } else if (tp === 'tosa') {
      el('rect', { x: -54, y: 0, width: 108, height: 14, rx: 6, fill: '#fbcfe8', stroke: '#f472b6', 'stroke-width': 3 }, g);
      el('rect', { x: -6, y: 14, width: 12, height: 26, fill: '#f472b6' }, g); el('rect', { x: -30, y: 38, width: 60, height: 6, rx: 3, fill: '#f472b6' }, g);
      el('path', { d: 'M46 0 v-60 h-30 v10', stroke: '#9ca3af', 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' }, g);
    } else if (tp === 'vet') {
      el('rect', { x: -54, y: 0, width: 108, height: 14, rx: 6, fill: '#e2e8f0', stroke: '#94a3b8', 'stroke-width': 3 }, g);
      el('rect', { x: -46, y: 14, width: 8, height: 24, fill: '#94a3b8' }, g); el('rect', { x: 38, y: 14, width: 8, height: 24, fill: '#94a3b8' }, g);
      el('rect', { x: -18, y: -78, width: 36, height: 36, rx: 8, fill: '#fff', stroke: '#34d399', 'stroke-width': 3 }, g);
      el('path', { d: 'M0 -70 v20 M-10 -60 h20', stroke: '#ef4444', 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
    } else if (tp === 'recep') {
      el('rect', { x: -62, y: -4, width: 124, height: 46, rx: 10, fill: '#fde68a', stroke: '#f59e0b', 'stroke-width': 3 }, g);
      el('rect', { x: -62, y: -10, width: 124, height: 10, rx: 5, fill: '#f59e0b' }, g);
      el('rect', { x: 14, y: -40, width: 38, height: 28, rx: 4, fill: '#1e293b' }, g); el('rect', { x: 18, y: -36, width: 30, height: 20, rx: 2, fill: '#38bdf8', class: 'tela-pc' }, g);
      tx(g, -36, -14, '🛎️', { 'font-size': 18 });
    } else if (tp === 'perfume') {
      el('rect', { x: -54, y: 0, width: 108, height: 14, rx: 6, fill: '#ffe4e6', stroke: '#fb7185', 'stroke-width': 3 }, g);
      el('circle', { cx: 40, cy: -40, r: 20, fill: '#e0f2fe', stroke: '#fb7185', 'stroke-width': 3 }, g);
      tx(g, -40, -4, '🧴', { 'font-size': 20 }); tx(g, -16, -4, '🎀', { 'font-size': 18 });
    } else {
      el('rect', { x: -54, y: 0, width: 108, height: 14, rx: 6, fill: '#e5e7eb', stroke: '#9ca3af', 'stroke-width': 3 }, g);
    }
  }

  // ── PET pela raça ──
  function forma(p) {
    const r = (p.raca || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    return { fofo: /shih|poodle|lhasa|malt|spitz|lulu|pomer|york|persa|chow|samoi|bichon/.test(r), poodle: /poodle|bichon/.test(r),
      topete: /shih|lhasa|malt|york/.test(r), juba: /spitz|lulu|pomer|chow|samoi/.test(r), curto: /pug|bulldog|franc|boxer|persa|shih/.test(r),
      pug: /pug/.test(r), bull: /bulldog|franc/.test(r), longo: /dachs|salsich|teckel|basset|corgi/.test(r), husky: /husky|malamute/.test(r),
      beagle: /beagle|basset/.test(r), border: /border|collie/.test(r), siames: /siam/.test(r), dalmata: /dalmat/.test(r) };
  }
  function sombreia(hex, q) { const n = parseInt((hex || '#999999').slice(1), 16); const f = v => Math.max(0, Math.min(255, v + q)); return '#' + [f(n >> 16), f((n >> 8) & 255), f(n & 255)].map(v => v.toString(16).padStart(2, '0')).join(''); }
  function desenhaPet(p) {
    const g = el('g', { class: 'pet' + (p.meu ? ' meu' : ''), 'data-id': p.id }), F = forma(p), gato = p.especie === 'gato';
    const k = { pequeno: .8, medio: .95, grande: 1.15 }[p.porte] || .95;
    const corpo = el('g', { class: 'pet-corpo' }, g);
    const c1 = p.cor1 || '#D9A066', c2 = p.cor2 || '#FFFFFF', esc1 = sombreia(c1, -26), escuro = '#2B2B2B';
    el('ellipse', { cx: 0, cy: 34, rx: F.longo ? 44 : 34, ry: 8, fill: '#000', opacity: .18, class: 'pet-sombra' }, corpo);
    const pernas = el('g', { class: 'pernas' }, corpo), ph = F.longo ? 12 : 20, bx = F.longo ? 30 : 22;
    [[-bx, 0], [-bx + 12, 1], [bx - 12, 0], [bx, 1]].forEach(([x, q]) => el('rect', { x: x - 4, y: 34 - ph, width: 8, height: ph, rx: 4, fill: F.siames ? '#4A3426' : esc1, class: 'perna p' + q }, pernas));
    // rabo
    if (gato) el('path', { d: 'M24 2 q26 -6 20 -34', stroke: F.siames ? '#4A3426' : c1, 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round', class: 'rabo' }, corpo);
    else if (F.juba || F.fofo) el('circle', { cx: 32, cy: -8, r: 10, fill: c1, class: 'rabo' }, corpo);
    else el('path', { d: F.husky ? 'M24 -2 q22 -4 12 -26' : 'M24 0 q16 -10 14 -26', stroke: F.beagle ? '#FFFFFF' : c1, 'stroke-width': F.husky ? 11 : 8, fill: 'none', 'stroke-linecap': 'round', class: 'rabo' }, corpo);
    // corpo
    const rx = F.longo ? 40 : 30;
    if (F.fofo) { [[-16, 4, 15], [0, 0, 17], [16, 4, 15], [-8, 14, 13], [10, 14, 13]].forEach(([x, y, r]) => el('circle', { cx: x, cy: y, r, fill: c1 }, corpo)); }
    else el('ellipse', { cx: 0, cy: 6, rx, ry: 18, fill: c1 }, corpo);
    if (F.beagle) el('ellipse', { cx: 6, cy: 0, rx: 18, ry: 11, fill: escuro, opacity: .85 }, corpo);
    if (F.dalmata) [[-12, 2], [6, 10], [14, -2], [-2, 14]].forEach(([x, y]) => el('circle', { cx: x, cy: y, r: 3.5, fill: escuro }, corpo));
    el('ellipse', { cx: -6, cy: 12, rx: F.longo ? 22 : 15, ry: 8, fill: F.border || F.husky || F.beagle ? '#FFFFFF' : c2, opacity: .92 }, corpo);
    // cabeça
    const cab = el('g', { class: 'cabeca', transform: `translate(${F.longo ? -36 : -26},-16)` }, corpo);
    if (gato) el('path', { d: 'M-16 -10 l4 -20 l12 12 z M16 -10 l-4 -20 l-12 12 z', fill: F.siames ? '#4A3426' : c1 }, cab);
    else if (F.bull) el('path', { d: 'M-19 -6 l-2 -26 l16 12 z M19 -6 l2 -26 l-16 12 z', fill: esc1 }, cab);
    else if (p.orelha === 'empe' || F.husky || F.juba) el('path', { d: 'M-17 -8 l2 -22 l14 14 z M17 -8 l-2 -22 l-14 14 z', fill: F.husky ? escuro : esc1 }, cab);
    if (F.juba) el('circle', { cx: 2, cy: 6, r: 24, fill: sombreia(c1, 24) }, cab);
    el('circle', { cx: 0, cy: 0, r: 19, fill: c1 }, cab);
    if (F.husky) { el('path', { d: 'M-19 2 q8 -12 19 -2 q11 -10 19 2 q-2 16 -19 18 q-17 -2 -19 -18z', fill: '#FFFFFF' }, cab); el('circle', { cx: 0, cy: -12, r: 4, fill: '#FFFFFF' }, cab); }
    if (F.border) el('path', { d: 'M-3 -19 h6 v24 h-6z', fill: '#FFFFFF' }, cab);
    if (F.poodle) { el('circle', { cx: 0, cy: -18, r: 11, fill: c1 }, cab); el('circle', { cx: -8, cy: -14, r: 8, fill: c1 }, cab); el('circle', { cx: 8, cy: -14, r: 8, fill: c1 }, cab); }
    if (F.topete) { el('circle', { cx: 0, cy: -19, r: 7, fill: c2 }, cab); tx(cab, 2, -22, '🎀', { 'font-size': 10, 'text-anchor': 'middle' }); }
    // focinho
    const fx = F.curto ? -4 : -7, fr = F.curto ? 8 : 11;
    el('ellipse', { cx: fx, cy: 7, rx: fr, ry: F.curto ? 6 : 8, fill: F.pug || F.siames ? (F.siames ? '#4A3426' : escuro) : F.husky ? '#FFFFFF' : c2 }, cab);
    if (F.pug) el('path', { d: 'M-10 -6 q6 -4 12 0', stroke: escuro, 'stroke-width': 1.5, fill: 'none', opacity: .6 }, cab);
    // orelha caída (cachorro)
    if (!gato && !(p.orelha === 'empe' || F.husky || F.juba || F.bull)) {
      const ofofa = F.fofo, oc = F.beagle ? '#8B5A2B' : ofofa ? c1 : esc1;
      if (ofofa) { [[-18, 2], [-18, 12], [18, 2], [18, 12]].forEach(([x, y]) => el('circle', { cx: x, cy: y, r: 8, fill: oc, class: 'orelha' }, cab)); }
      else { el('ellipse', { cx: -16, cy: -2, rx: 7, ry: F.beagle ? 15 : 13, fill: oc, transform: 'rotate(18 -16 -2)', class: 'orelha' }, cab);
        el('ellipse', { cx: 16, cy: -2, rx: 7, ry: F.beagle ? 15 : 13, fill: oc, transform: 'rotate(-18 16 -2)', class: 'orelha' }, cab); }
    }
    const olho = F.husky ? '#60A5FA' : F.siames ? '#60A5FA' : '#1f2937';
    el('circle', { cx: -7, cy: -4, r: F.curto ? 4 : 3.4, fill: olho, class: 'olho' }, cab); el('circle', { cx: 6, cy: -4, r: F.curto ? 4 : 3.4, fill: olho, class: 'olho' }, cab);
    el('circle', { cx: -6, cy: -5, r: 1.1, fill: '#fff' }, cab); el('circle', { cx: 7, cy: -5, r: 1.1, fill: '#fff' }, cab);
    el('ellipse', { cx: fx - (F.curto ? 2 : 6), cy: 5, rx: 4, ry: 3, fill: '#1f2937' }, cab);
    if (gato) el('path', { d: 'M-22 8 h-12 M-22 11 h-11', stroke: '#1f2937', 'stroke-width': 1.2 }, cab);
    el('path', { d: 'M-10 12 q-3 3 -6 0', stroke: '#1f2937', 'stroke-width': 1.6, fill: 'none' }, cab);
    el('ellipse', { cx: -12, cy: 15, rx: 3, ry: 4, fill: '#fb7185', class: 'lingua' }, cab);
    el('g', { class: 'pet-fx' }, corpo);
    // nome, sinal (! atrasado, 🔔 pronto) e tempo
    const nome = el('g', { class: 'pet-nome', transform: `translate(0,${-54 * k})` }, g), larg = Math.max(56, p.nome.length * 10.5 + 22);
    el('rect', { x: -larg / 2, y: -15, width: larg, height: 27, rx: 13, fill: p.meu ? '#facc15' : '#fff', stroke: p.meu ? '#ca8a04' : 'rgba(0,0,0,.12)', 'stroke-width': 2, filter: 'url(#sombra)' }, nome);
    tx(nome, 0, 4, p.nome, { 'text-anchor': 'middle', class: 'pet-nome-tx' });
    tx(g, larg / 2 + 6, -54 * k + 2, '', { class: 'pet-sinal', 'font-size': 20, 'text-anchor': 'middle' });
    if (!opc.publico) tx(g, 0, 56 * k, '', { 'text-anchor': 'middle', class: 'pet-tempo' });
    g.addEventListener('click', () => opc.aoClicarPet && opc.aoClicarPet(p.id));
    return { g, corpo, k0: k, pet: true };
  }

  // ── pessoa (corpo, braços, pernas, rosto de emoji, ferramenta na mão) ──
  function desenhaPessoa(cor, rosto, nome, extra = '') {
    const g = el('g', { class: 'gente ' + extra });
    el('ellipse', { cx: 0, cy: 34, rx: 22, ry: 6, fill: '#000', opacity: .18 }, g);
    const corpo = el('g', { class: 'corpo-h' }, g);
    el('rect', { x: -12, y: 14, width: 9, height: 20, rx: 4, fill: '#334155', class: 'perna p0' }, corpo);
    el('rect', { x: 3, y: 14, width: 9, height: 20, rx: 4, fill: '#334155', class: 'perna p1' }, corpo);
    el('rect', { x: -17, y: -12, width: 34, height: 32, rx: 12, fill: cor }, corpo);
    el('rect', { x: -10, y: -4, width: 20, height: 18, rx: 4, fill: '#fff', opacity: .35 }, corpo); // avental
    el('rect', { x: -24, y: -8, width: 8, height: 22, rx: 4, fill: cor, class: 'braco b0' }, corpo);
    el('rect', { x: 16, y: -8, width: 8, height: 22, rx: 4, fill: cor, class: 'braco b1' }, corpo);
    el('circle', { cx: 0, cy: -28, r: 18, fill: '#fde7cf' }, corpo);
    tx(corpo, 0, -18, rosto || '🧑', { 'text-anchor': 'middle', 'font-size': 30 });
    tx(corpo, 26, 4, '', { class: 'ferr', 'font-size': 22, 'text-anchor': 'middle' });
    if (nome) tx(g, 0, 52, nome, { 'text-anchor': 'middle', class: 'eq-nome' });
    return g;
  }
  function desenhaHumano(q) {
    const g = desenhaPessoa(q.cor, q.emoji, q.nome, 'humano');
    const st = el('g', { class: 'eq-st', transform: 'translate(18,-48)' }, g); el('circle', { r: 7, class: 'eq-bola' }, st);
    balaoEm(g, -84);
    g.addEventListener('click', () => opc.aoClicarEquipe && opc.aoClicarEquipe(q.id));
    return { g, gente: true };
  }
  // robô de IA sentado à mesa com notebook
  function desenhaIA(q) {
    const g = el('g', { class: 'gente ia' });
    const b = el('g', { class: 'robo' }, g);
    el('line', { x1: 0, y1: -58, x2: 0, y2: -46, stroke: q.cor, 'stroke-width': 3 }, b);
    el('circle', { cx: 0, cy: -60, r: 5, fill: q.cor, class: 'antena' }, b);
    el('rect', { x: -22, y: -46, width: 44, height: 34, rx: 12, fill: '#e2e8f0', stroke: q.cor, 'stroke-width': 3 }, b);
    el('rect', { x: -15, y: -38, width: 30, height: 16, rx: 7, fill: '#0f172a' }, b);
    el('circle', { cx: -7, cy: -30, r: 3.5, fill: q.cor, class: 'olho-ia' }, b); el('circle', { cx: 7, cy: -30, r: 3.5, fill: q.cor, class: 'olho-ia' }, b);
    el('rect', { x: -18, y: -10, width: 36, height: 24, rx: 10, fill: q.cor }, b);
    el('rect', { x: -26, y: -6, width: 8, height: 16, rx: 4, fill: q.cor, class: 'braco-ia b0' }, b); el('rect', { x: 18, y: -6, width: 8, height: 16, rx: 4, fill: q.cor, class: 'braco-ia b1' }, b);
    // mesa + notebook (na frente do robô: parece sentado)
    el('rect', { x: -46, y: 8, width: 92, height: 14, rx: 5, fill: '#b98552', stroke: '#8b5a2b', 'stroke-width': 2 }, g);
    el('rect', { x: -40, y: 22, width: 6, height: 16, fill: '#8b5a2b' }, g); el('rect', { x: 34, y: 22, width: 6, height: 16, fill: '#8b5a2b' }, g);
    el('path', { d: 'M8 8 l6 -22 h30 l-6 22z', fill: '#1e293b' }, g);
    el('path', { d: 'M12 5 l5 -16 h22 l-4 16z', fill: q.cor, opacity: .85, class: 'tela-ia' }, g);
    tx(g, 0, 54, q.nome, { 'text-anchor': 'middle', class: 'eq-nome' });
    const st = el('g', { class: 'eq-st', transform: 'translate(22,-56)' }, g); el('circle', { r: 7, class: 'eq-bola' }, st);
    tx(g, -30, -40, '', { class: 'digitando', 'font-size': 14 });
    balaoEm(g, -96);
    g.addEventListener('click', () => opc.aoClicarEquipe && opc.aoClicarEquipe(q.id));
    return { g, gente: true, ia: true };
  }
  function balaoEm(g, y) {
    const bal = el('g', { class: 'balao', transform: `translate(0,${y})` }, g); bal.style.display = 'none';
    el('rect', { x: -10, y: -24, width: 20, height: 32, rx: 12, class: 'balao-fundo' }, bal);
    el('path', { d: 'M-6 8 l6 10 l6 -10 z', class: 'balao-ponta' }, bal);
    tx(bal, 0, -3, '', { 'text-anchor': 'middle', class: 'balao-tx' });
  }
  function fala(o, texto, sl, cx) {
    const bal = o.g.querySelector('.balao'); if (!bal) return;
    if (!texto) { bal.style.display = 'none'; return; }
    const t = bal.querySelector('text'); t.textContent = texto.length > 32 ? texto.slice(0, 31) + '…' : texto;
    const w = Math.max(60, t.textContent.length * 8.2 + 24), sc = sl ? sl.sc : 1;
    // não deixa o balão sair da sala
    let dx = 0; if (sl) { const esq = cx - (w / 2) * sc - (sl.x + 6), dir = cx + (w / 2) * sc - (sl.x + sl.w - 6); dx = (esq < 0 ? -esq : dir > 0 ? -dir : 0) / sc; }
    const r = bal.querySelector('rect'); r.setAttribute('x', -w / 2 + dx); r.setAttribute('width', w); t.setAttribute('x', dx);
    bal.style.display = '';
  }

  // ── movimento (pets, pessoas, tutores, mensagens) ──
  function pos(o) {
    o.g.setAttribute('transform', `translate(${o.pos.x.toFixed(1)},${o.pos.y.toFixed(1)})${o.pet ? '' : ` scale(${o.k || 1})`}`);
    if (o.pet) o.corpo.style.transform = `scale(${(o.dir || 1) * o.k},${o.k})`;
  }
  function mover(o, alvo, fim, ms) {
    o.alvo = { ...alvo }; o.fim = fim;
    if (!o.pos) { o.pos = { ...alvo }; pos(o); if (fim) fim(); return; }
    const d = Math.hypot(alvo.x - o.pos.x, alvo.y - o.pos.y);
    if (d < 2) { o.pos = { ...alvo }; pos(o); movs.delete(o); o.g.classList.remove('andando'); if (fim) fim(); return; }
    o.de = { ...o.pos }; o.t0 = performance.now(); o.dur = ms || Math.min(3600, 650 + d * 2.3);
    if (Math.abs(alvo.x - o.pos.x) > 4) o.dir = alvo.x < o.pos.x ? 1 : -1;
    o.g.classList.add('andando'); movs.add(o);
  }
  function quadro(agora) {
    for (const o of movs) {
      const k = Math.min(1, (agora - o.t0) / o.dur), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      const arco = o.pet ? Math.sin(Math.PI * k) * -36 : o.voa ? Math.sin(Math.PI * k) * -120 : Math.abs(Math.sin(k * Math.PI * 8)) * -3;
      o.pos = { x: o.de.x + (o.alvo.x - o.de.x) * e, y: o.de.y + (o.alvo.y - o.de.y) * e + arco };
      pos(o);
      if (k >= 1) { movs.delete(o); o.pos = { ...o.alvo }; pos(o); o.g.classList.remove('andando'); const f = o.fim; o.fim = null; if (f) f(); }
    }
    if (rodando) requestAnimationFrame(quadro);
  }
  requestAnimationFrame(quadro);
  // profundidade: quem está mais embaixo fica na frente
  const ordena = setInterval(() => { if (!rodando) return clearInterval(ordena);
    [...gAt.children].map(c => [c, (pets[c.dataset.id] || gente[c.dataset.q] || {}).pos?.y || 0]).sort((a, b) => a[1] - b[1]).forEach(([c]) => gAt.appendChild(c)); }, 600);

  function confete(x, y, cor) {
    for (let i = 0; i < 18; i++) {
      const c = el('rect', { x, y, width: 8, height: 12, rx: 2, fill: [cor, '#facc15', '#f472b6', '#38bdf8', '#4ade80'][i % 5], class: 'confete' }, gFx);
      c.style.setProperty('--dx', (Math.random() * 240 - 120) + 'px'); c.style.setProperty('--dy', (-80 - Math.random() * 160) + 'px'); c.style.setProperty('--r', (Math.random() * 720) + 'deg');
      setTimeout(() => c.remove(), 1600);
    }
  }
  function sobe(x, y, t) { const e = tx(gFx, x, y, t, { 'text-anchor': 'middle', 'font-size': 30, class: 'sobe' }); setTimeout(() => e.remove(), 1800); }
  // tutor que entra/sai (figura temporária)
  function tutor(de, para, fim) {
    const o = { g: desenhaPessoa(['#94a3b8', '#f97316', '#0ea5e9', '#a855f7', '#10b981'][Math.floor(Math.random() * 5)], ['🙂', '😀', '👩', '👨', '👵', '🧔'][Math.floor(Math.random() * 6)], '', 'tutor'), k: .85 };
    gAt.appendChild(o.g); o.pos = { ...de }; pos(o); mover(o, para, () => fim(o)); return o;
  }
  // mensagem que voa do agente de IA até o pet / celular do tutor
  function voa(de, para, emoji) {
    const o = { g: el('g', {}, gFx), k: 1, voa: true }; tx(o.g, 0, 0, emoji, { 'text-anchor': 'middle', 'font-size': 26 });
    o.pos = { ...de }; pos(o); mover(o, para, () => { o.g.classList.add('chegou'); setTimeout(() => o.g.remove(), 700); }, 1300);
  }

  // ── atualização ──
  function atualiza(s) {
    montaSalas(s.estacoes);
    const ativos = s.pets.filter(p => p.status !== 'entregue');
    const porSala = {}; ativos.forEach(p => (porSala[p.estacao_id] = porSala[p.estacao_id] || []).push(p));
    for (const id in salas) { const n = (porSala[id] || []).length; salas[id].cont.textContent = n ? `${n} 🐾` : ''; }

    // 1) quem trabalha onde: humanos no posto, pets do humano no posto dele, o resto na fila
    const lugarPet = {}, servico = {};
    for (const id in salas) {
      const sl = salas[id], hum = s.equipe.filter(q => q.tipo !== 'ia' && q.estacao_id == id && q.status !== 'fora').sort((a, b) => a.id - b.id);
      moveisSala(sl, hum.length, hum.length > 0);
      const lista = (porSala[id] || []).slice().sort((a, b) => Date.parse(a.desde) - Date.parse(b.desde)), usados = new Set();
      if (sl.tp !== 'saida') hum.forEach((h, i) => {
        if (h.status === 'pausa') return;
        const p = lista.find(x => x.responsavel_id === h.id && x.status === 'andamento' && !usados.has(x.id));
        if (p) { usados.add(p.id); const ps = posto(sl, i, hum.length); lugarPet[p.id] = { x: ps.x, y: ps.y - 14 * sl.sc, k: sl.sc }; servico[h.id] = p; }
      });
      let f = 0; lista.forEach(p => { if (!usados.has(p.id)) { const v = fila(sl, f++); lugarPet[p.id] = { x: v.x, y: v.y, k: sl.sc * (sl.tp === 'saida' ? 1 : .82) }; } });
      hum.forEach((h, i) => { h._casa = h.status === 'pausa' ? { x: cafe(sl).x - 30 * sl.sc, y: cafe(sl).y } : ladoDoPosto(sl, i, hum.length); h._sl = sl; });
      s.equipe.filter(q => q.tipo === 'ia' && q.estacao_id == id).forEach((q, i) => { q._casa = mesaIA(sl, i); q._sl = sl; });
    }

    // 2) pessoas e IA
    const vistosEq = new Set();
    s.equipe.forEach(q => {
      const sl = salas[q.estacao_id];
      if (!sl || !q._casa) { if (gente[q.id]) { gente[q.id].g.remove(); delete gente[q.id]; } return; }
      vistosEq.add(String(q.id));
      let o = gente[q.id];
      if (!o || o.ia !== (q.tipo === 'ia')) { if (o) o.g.remove(); o = gente[q.id] = q.tipo === 'ia' ? desenhaIA(q) : desenhaHumano(q); o.g.dataset.q = q.id; gAt.appendChild(o.g); }
      o.k = sl.sc; o.q = q;
      o.g.setAttribute('class', `gente ${q.tipo === 'ia' ? 'ia' : 'humano'} st-${q.status}${servico[q.id] ? ' trabalhando sala-' + sl.tp : ''}`);
      if (!o.escolta && (!o.alvo || Math.abs(o.alvo.x - q._casa.x) > 2 || Math.abs(o.alvo.y - q._casa.y) > 2)) mover(o, q._casa);
      const fe = o.g.querySelector('.ferr'); if (fe) fe.textContent = q.status === 'pausa' ? '☕' : servico[q.id] ? FERR[sl.tp] : '';
      const dig = o.g.querySelector('.digitando'); if (dig) dig.textContent = q.status === 'ocupado' ? '···' : '';
      // balões só quando dizem algo novo (menos poluição): IA quando age (até 7 s), pessoa em pausa ou com fala definida pelo dono
      if (q.tipo === 'ia') { if (o.falaAte && Date.now() > o.falaAte) { fala(o, ''); o.falaAte = 0; o.ultFala = ''; } }
      else { const txt = q.status === 'pausa' ? '☕ pausa' : q.fala || '';
        if (o.ultFala !== txt || o.ultX !== Math.round(q._casa.x)) { fala(o, txt, sl, q._casa.x); o.ultFala = txt; o.ultX = Math.round(q._casa.x); } }
    });
    for (const id in gente) if (!vistosEq.has(id)) { gente[id].g.remove(); delete gente[id]; }

    // 3) pets
    const vistos = new Set();
    s.pets.forEach(p => {
      const id = String(p.id); vistos.add(id);
      let o = pets[id]; const novo = !o;
      if (novo) { o = pets[id] = desenhaPet(p); o.g.dataset.id = id; gAt.appendChild(o.g); }
      o.g.classList.toggle('meu', !!p.meu);
      if (p.status === 'entregue') { // o tutor vem buscar e os dois saem pela porta
        if (o.st !== 'entregue' && o.pos) {
          o.st = 'entregue'; const sl = salas[o.est], saida = { x: W + 80, y: o.pos.y };
          sobe(o.pos.x, o.pos.y - 50, '💚');
          if (sl && !primeira) tutor({ x: sl.x + sl.w + 40, y: o.pos.y + 6 }, { x: o.pos.x + 46, y: o.pos.y + 6 }, t => { mover(o, saida); mover(t, { x: W + 120, y: o.pos.y + 6 }, () => t.g.remove()); });
          else mover(o, saida);
        }
        o.st = 'entregue'; return;
      }
      const sl = salas[p.estacao_id], lg = lugarPet[p.id]; if (!sl || !lg) return;
      o.k = o.k0 * lg.k;
      if (novo) {
        if (primeira || sl.tp !== 'recep') { o.pos = null; mover(o, lg); }
        else { // chega pela porta com o tutor, que volta para a rua
          o.pos = { x: sl.x - 40, y: lg.y }; pos(o); mover(o, lg);
          tutor({ x: sl.x - 80, y: lg.y + 8 }, { x: lg.x - 50, y: lg.y + 8 }, t => setTimeout(() => mover(t, { x: -120, y: lg.y + 8 }, () => t.g.remove()), 900));
        }
      } else if (o.est !== p.estacao_id) {
        // quem cuidava leva o pet até a porta da próxima sala e volta
        const h = Object.values(gente).find(g2 => g2.q && g2.q.id === o.resp && !g2.ia && g2.q.status !== 'pausa');
        if (h && o.pos) { h.escolta = true; mover(h, { x: (o.pos.x + lg.x) / 2 + 30, y: (o.pos.y + lg.y) / 2 + 10 }, () => setTimeout(() => { h.escolta = false; mover(h, h.q._casa); }, 500)); }
        mover(o, lg);
        if (p.status === 'pronto') setTimeout(() => confete(lg.x, lg.y - 30, sl.cor), 1000);
      } else if (!movs.has(o) && (Math.abs(o.alvo.x - lg.x) > 2 || Math.abs(o.alvo.y - lg.y) > 2)) mover(o, lg);
      else if (!movs.has(o)) pos(o);
      o.est = p.estacao_id; o.st = p.status; o.resp = p.responsavel_id;
      // efeitos da etapa no próprio pet
      const fx = o.g.querySelector('.pet-fx'), naMesa = Object.values(servico).some(x => x.id === p.id);
      const alvoFx = !naMesa && sl.tp !== 'saida' ? 'espera' : { banho: 'bolhas', seca: 'vento', perfume: 'laco', saida: 'feliz', tosa: 'pelos', vet: 'coracao' }[sl.tp] || '';
      if (fx.dataset.t !== alvoFx) {
        fx.dataset.t = alvoFx; fx.innerHTML = '';
        if (alvoFx === 'bolhas') for (let k = 0; k < 4; k++) el('circle', { cx: -30 + k * 18, cy: -24 - (k % 2) * 10, r: 5 + (k % 2) * 2, fill: '#fff', stroke: '#7dd3fc', class: 'bolha', style: `animation-delay:${k * .3}s` }, fx);
        if (alvoFx === 'laco') tx(fx, -40, -28, '🎀', { 'font-size': 22 });
        if (alvoFx === 'feliz') tx(fx, 20, -32, '✨', { 'font-size': 20, class: 'pulsa-c' });
        if (alvoFx === 'pelos') for (let k = 0; k < 3; k++) el('path', { d: `M${-10 + k * 12} -26 q3 -6 6 0`, stroke: p.cor1 || '#d9a066', 'stroke-width': 3, fill: 'none', class: 'pelo', style: `animation-delay:${k * .35}s` }, fx);
        if (alvoFx === 'vento') for (let k = 0; k < 2; k++) el('path', { d: `M30 ${-6 + k * 10} q14 -4 26 0`, stroke: '#c4b5fd', 'stroke-width': 3, fill: 'none', class: 'vento', style: `animation-delay:${k * .3}s` }, fx);
        if (alvoFx === 'coracao') tx(fx, -44, -30, '💗', { 'font-size': 16, class: 'pulsa-c' });
        if (alvoFx === 'espera') tx(fx, -44, -28, '💤', { 'font-size': 15, class: 'zzz' });
      }
      o.g.classList.toggle('feliz', p.status === 'pronto');
      const min = Math.floor((Date.parse(s.agora) - Date.parse(p.desde)) / 60000), atras = sl.alvo && min > sl.alvo && p.status === 'andamento';
      const sinal = o.g.querySelector('.pet-sinal'); sinal.textContent = p.status === 'pronto' ? '🔔' : atras && !opc.publico ? '❗' : '';
      const tempo = o.g.querySelector('.pet-tempo'); if (tempo) { tempo.textContent = `⏱ ${min} min`; tempo.classList.toggle('atrasado', !!atras); }
    });
    for (const id in pets) if (!vistos.has(id)) { const o = pets[id]; movs.delete(o); o.g.style.opacity = 0; setTimeout(() => o.g.remove(), 900); delete pets[id]; }

    // 4) ações dos agentes de IA: a mensagem voa até o pet ou até o celular do tutor
    const evs = (s.eventos || []).filter(e => e.equipe && (ultEvento === null || e.id > ultEvento)).sort((a, b) => a.id - b.id);
    if (ultEvento !== null) evs.slice(-3).forEach((e, i) => setTimeout(() => {
      const r = gente[e.equipe]; if (!r || !r.pos) return;
      r.g.classList.add('falando'); setTimeout(() => r.g.classList.remove('falando'), 2600);
      fala(r, e.texto, r.q && r.q._sl, r.pos.x); r.ultFala = e.texto; r.falaAte = Date.now() + 7000;
      const alvo = e.atendimento && pets[e.atendimento] && pets[e.atendimento].pos ? { x: pets[e.atendimento].pos.x, y: pets[e.atendimento].pos.y - 40 } : { x: W - 40, y: 30 };
      const t = e.texto || '', ic = /foto|📸/.test(t) ? '📸' : /vacina|💉|prontu|peso/.test(t) ? '💉' : /pix|💳/.test(t) ? '💳' : /agend|📅/.test(t) ? '📅' : /pronto|📲/.test(t) ? '📲' : '💬';
      voa({ x: r.pos.x + 20, y: r.pos.y - 40 }, alvo, ic);
    }, i * 900));
    const maxId = (s.eventos || []).reduce((m, e) => Math.max(m, e.id), ultEvento || 0); ultEvento = maxId;
    primeira = false;
  }

  // prévia de 1 pet só (formulário de entrada): redesenha a cada mudança, sem salas
  function previa(p) {
    svg.setAttribute('viewBox', '-80 -84 160 142'); svg.querySelector('.c-chao').setAttribute('display', 'none');
    gAt.innerHTML = ''; const o = desenhaPet(p); o.g.classList.add('andando'); gAt.appendChild(o.g);
    o.corpo.style.transform = `scale(${o.k0},${o.k0})`;
  }
  return { atualiza, previa, para() { rodando = false; } };
}
// o que cada pessoa/agente está fazendo agora (painel lateral "Equipe agora")
function atividadesEquipe(s) {
  const verbo = { banho: 'dando banho em', seca: 'secando', tosa: 'tosando', vet: 'examinando', recep: 'recebendo', perfume: 'perfumando', saida: 'entregando', outro: 'cuidando de' };
  const tipo = e => { const n = (e.nome || '').toLowerCase(); return e.tipo === 'saida' || /pronto|buscar/.test(n) ? 'saida' : /banho|hidro|spa/.test(n) ? 'banho' : /sec/.test(n) ? 'seca' : /tosa/.test(n) ? 'tosa' : /vet|consult/.test(n) ? 'vet' : e.tipo === 'entrada' || /recep/.test(n) ? 'recep' : /perfum|la[cç]o/.test(n) ? 'perfume' : 'outro'; };
  return s.equipe.map(q => {
    const e = s.estacoes.find(x => x.id === q.estacao_id) || {}, p = s.pets.find(x => x.responsavel_id === q.id && x.status === 'andamento');
    const faz = q.status === 'pausa' ? '☕ em pausa' : q.status === 'fora' ? 'fora hoje' : q.tipo === 'ia' ? (q.fala || 'atendendo') : p ? `${verbo[tipo(e)]} ${p.nome}` : 'livre';
    return { id: q.id, nome: q.nome, ia: q.tipo === 'ia', emoji: q.tipo === 'ia' ? '🤖' : q.emoji, cor: q.cor, status: q.status, sala: e.nome || '', faz };
  });
}
const CENA_CSS = `
.cena-caixa{width:100%;position:relative;border-radius:22px;overflow:hidden;background:var(--piso1);box-shadow:var(--sombra)}
.cena-svg{width:100%;height:auto;display:block;font-family:var(--fonte)}
:root{--piso1:#f4efe6;--piso2:#ece4d6}
:root[data-cena="noite"]{--piso1:#1b2130;--piso2:#171c29}
.sala-nome{fill:#fff;font-size:26px;font-weight:800;paint-order:stroke;stroke:rgba(0,0,0,.18);stroke-width:3px}
.sala-cont{fill:#fff;font-size:22px;font-weight:800}
.pet,.gente{cursor:pointer}.pet{transition:opacity .8s}.gente.tutor{cursor:default}
.pet-corpo{transform-box:fill-box;transform-origin:center}
.perna{transform-box:fill-box;transform-origin:top center}
.andando .perna.p0{animation:passo .3s infinite alternate}.andando .perna.p1{animation:passo .3s infinite alternate-reverse}
.pet .rabo{transform-box:fill-box;transform-origin:left bottom;animation:abana .5s infinite alternate}
.pet.andando .rabo,.pet.feliz .rabo{animation-duration:.18s}
.pet .cabeca{animation:respira 2.4s infinite ease-in-out}
.pet .olho{transform-box:fill-box;transform-origin:center;animation:pisca 4.5s infinite}
.pet .lingua{opacity:0}.pet.feliz .lingua,.pet.andando .lingua{opacity:1}
.pet-nome-tx{font-size:16px;font-weight:800;fill:#1f2937}
.pet.meu .pet-nome-tx{fill:#422006}.pet.meu .pet-sombra{fill:#facc15;opacity:.7}
.pet-sinal{animation:pula 1s infinite}
.pet-tempo{font-size:14px;font-weight:700;fill:#64748b;paint-order:stroke;stroke:rgba(255,255,255,.8);stroke-width:3px}
.pet-tempo.atrasado{fill:#ef4444}
.zzz{animation:zzz 2.4s infinite}
.pelo{animation:pelo 1.2s infinite;transform-box:fill-box}
.gente .corpo-h{animation:respira-h 2.6s infinite ease-in-out}
.gente.andando .corpo-h{animation:none}
.braco{transform-box:fill-box;transform-origin:top center}
.gente.andando .braco.b0{animation:passo .3s infinite alternate-reverse}.gente.andando .braco.b1{animation:passo .3s infinite alternate}
.gente.trabalhando .braco.b1{animation:trabalha .45s infinite alternate}
.ferr{transform-box:fill-box;transform-origin:center}
.gente.trabalhando .ferr{animation:trabalha .45s infinite alternate}
.gente.sala-banho.trabalhando .ferr{animation:chuveiro .6s infinite alternate}
.gente.st-fora{opacity:.35}
.eq-nome{font-size:14px;font-weight:800;fill:#334155;paint-order:stroke;stroke:rgba(255,255,255,.85);stroke-width:4px}
:root[data-cena="noite"] .eq-nome{fill:#e2e8f0;stroke:rgba(0,0,0,.6)}
.eq-bola{fill:#22c55e;stroke:#fff;stroke-width:2.5}
.st-pausa .eq-bola{fill:#f59e0b}.st-fora .eq-bola{fill:#94a3b8}.st-livre .eq-bola{fill:#38bdf8}
.ia .robo{animation:flutua 2.2s infinite ease-in-out}
.ia .antena{animation:pisca-ia 1.2s infinite}
.braco-ia{transform-box:fill-box;transform-origin:top center}
.ia.st-ocupado .braco-ia.b0{animation:digita .22s infinite alternate}.ia.st-ocupado .braco-ia.b1{animation:digita .22s infinite alternate-reverse}
.tela-ia{animation:tela 1.6s infinite}
.ia.falando .tela-ia{fill:#fff;animation:pisca-ia .25s infinite}
.ia.falando .robo{animation:pula .5s 3}
.digitando{font-weight:900;fill:#64748b;animation:pisca-ia 1s infinite}
.tela-pc{animation:tela 2.2s infinite}
.balao-fundo{fill:#fff;stroke:rgba(0,0,0,.12);stroke-width:2}.balao-ponta{fill:#fff}
.balao-tx{font-size:13.5px;font-weight:700;fill:#0f172a}
.ia .balao-fundo,.ia .balao-ponta{fill:#ecfeff}
.ia.falando .balao-fundo{stroke:#22d3ee;stroke-width:3}
.bolha{animation:bolha 1.8s infinite ease-in;transform-box:fill-box;transform-origin:center}
.vento{animation:vento .9s infinite;stroke-dasharray:30}
.pulsa-c{animation:pulsa-c 1.4s infinite;transform-box:fill-box;transform-origin:center}
.confete{animation:confete 1.5s ease-out forwards;transform-box:fill-box}
.sobe{animation:sobe 1.8s ease-out forwards}
.chegou{animation:pulsa-c .35s 2}
@keyframes passo{from{transform:rotate(-18deg)}to{transform:rotate(18deg)}}
@keyframes abana{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}
@keyframes respira{0%,100%{translate:0 0}50%{translate:0 -2px}}
@keyframes respira-h{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
@keyframes pisca{0%,94%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}}
@keyframes flutua{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
@keyframes pisca-ia{0%,100%{opacity:1}50%{opacity:.3}}
@keyframes digita{from{transform:rotate(-10deg)}to{transform:rotate(14deg)}}
@keyframes trabalha{from{transform:rotate(-22deg)}to{transform:rotate(18deg)}}
@keyframes chuveiro{from{transform:translate(-6px,0) rotate(-12deg)}to{transform:translate(4px,-4px) rotate(10deg)}}
@keyframes tela{0%,100%{opacity:.85}50%{opacity:.55}}
@keyframes pula{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes zzz{0%{opacity:0;transform:translate(0,0)}40%{opacity:1}100%{opacity:0;transform:translate(-8px,-14px)}}
@keyframes pelo{0%{opacity:1;transform:translate(0,0)}100%{opacity:0;transform:translate(4px,30px)}}
@keyframes bolha{0%{transform:translateY(0) scale(.6);opacity:0}30%{opacity:1}100%{transform:translateY(-34px) scale(1.15);opacity:0}}
@keyframes vento{from{stroke-dashoffset:30;opacity:1}to{stroke-dashoffset:-30;opacity:0}}
@keyframes pulsa-c{0%,100%{transform:scale(1)}50%{transform:scale(1.25)}}
@keyframes confete{to{transform:translate(var(--dx),var(--dy)) rotate(var(--r));opacity:0}}
@keyframes sobe{from{transform:translateY(0);opacity:1}to{transform:translateY(-90px);opacity:0}}
@media (prefers-reduced-motion:reduce){.pet *,.gente *,.bolha,.vento{animation:none!important}}
`;
