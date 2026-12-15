// ───────── CENA ANIMADA DO PET SHOP (TV, link do tutor e painel do dono) ─────────
// Desenha as estações como salas num chão em perspectiva leve, os pets como bonequinhos SVG (cor, porte, orelha, espécie)
// e a equipe (humanos e IA) em cada sala. Os pets ANDAM de uma sala para outra quando a etapa muda.
// Uso: const cena = Cena(elemento, { publico, aoClicarPet, aoClicarEquipe }); cena.atualiza(situacao);
function Cena(raiz, opc = {}) {
  const NS = 'http://www.w3.org/2000/svg';
  const W = 1600, H = 900;
  raiz.innerHTML = `<div class="cena-caixa"><svg class="cena-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
    <defs>
      <pattern id="piso" width="80" height="80" patternUnits="userSpaceOnUse"><rect width="80" height="80" fill="var(--piso1)"/><rect width="40" height="40" fill="var(--piso2)"/><rect x="40" y="40" width="40" height="40" fill="var(--piso2)"/></pattern>
      <filter id="sombra" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-opacity=".25"/></filter>
      <radialGradient id="brilho"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#piso)"/>
    <g class="c-salas"></g><g class="c-equipe"></g><g class="c-pets"></g><g class="c-fx"></g>
  </svg></div>`;
  const svg = raiz.querySelector('svg'), gSalas = svg.querySelector('.c-salas'), gEq = svg.querySelector('.c-equipe'), gPets = svg.querySelector('.c-pets'), gFx = svg.querySelector('.c-fx');
  const el = (tag, at = {}, pai) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (pai) pai.appendChild(e); return e; };
  const esc2 = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let salas = {}, chaveSalas = '', pets = {}, equipe = {}, ultimo = null, rodando = true;

  // ── layout: salas em grade (até 4 por linha), a de saída sempre por último ──
  function montaSalas(est) {
    const chave = est.map(e => e.id + e.nome + e.cor + e.emoji).join('|');
    if (chave === chaveSalas) return;
    chaveSalas = chave; gSalas.innerHTML = ''; salas = {};
    const n = est.length, col = n <= 4 ? n : n <= 6 ? 3 : 4, lin = Math.ceil(n / col);
    const mx = 40, my = 30, gap = 26, sw = (W - mx * 2 - gap * (col - 1)) / col, sh = (H - my * 2 - gap * (lin - 1)) / lin;
    est.forEach((e, i) => {
      const cx = i % col, cy = Math.floor(i / col), x = mx + cx * (sw + gap), y = my + cy * (sh + gap);
      const g = el('g', { class: 'sala', 'data-id': e.id }, gSalas);
      el('rect', { x, y, width: sw, height: sh, rx: 28, fill: e.cor, 'fill-opacity': .13, stroke: e.cor, 'stroke-opacity': .55, 'stroke-width': 3 }, g);
      // parede/faixa do topo
      el('rect', { x, y, width: sw, height: 64, rx: 28, fill: e.cor, 'fill-opacity': .9 }, g);
      el('rect', { x, y: y + 36, width: sw, height: 28, fill: e.cor, 'fill-opacity': .9 }, g);
      const t = el('text', { x: x + 22, y: y + 43, class: 'sala-nome' }, g); t.textContent = `${e.emoji}  ${e.nome}`;
      const cont = el('text', { x: x + sw - 22, y: y + 43, class: 'sala-cont', 'text-anchor': 'end' }, g); cont.textContent = '';
      mobilia(g, e, x, y, sw, sh);
      salas[e.id] = { x, y, w: sw, h: sh, cor: e.cor, cont, tipo: e.tipo, alvo: e.alvo, nome: e.nome };
    });
  }
  // mobília simples desenhada conforme o nome da estação (dá identidade sem imagem externa)
  function mobilia(g, e, x, y, w, h) {
    const n = (e.nome || '').toLowerCase(), bx = x + w - 120, by = y + h - 110, cor = e.cor;
    const m = el('g', { opacity: .9 }, g);
    if (/banho|hidro|spa/.test(n)) { // banheira com bolhas
      el('rect', { x: bx - 20, y: by + 20, width: 130, height: 60, rx: 26, fill: '#e0f2fe', stroke: '#7dd3fc', 'stroke-width': 4 }, m);
      el('rect', { x: bx - 10, y: by + 24, width: 110, height: 22, rx: 11, fill: '#7dd3fc' }, m);
      for (let i = 0; i < 5; i++) el('circle', { cx: bx + i * 22, cy: by + 12 - (i % 2) * 10, r: 7 + (i % 3) * 3, fill: '#fff', stroke: '#bae6fd', class: 'bolha', style: `animation-delay:${i * .4}s` }, m);
    } else if (/sec|seca/.test(n)) { // secador
      el('rect', { x: bx + 30, y: by + 10, width: 70, height: 46, rx: 14, fill: '#ddd6fe', stroke: '#a78bfa', 'stroke-width': 4 }, m);
      el('rect', { x: bx + 56, y: by + 54, width: 18, height: 30, fill: '#a78bfa' }, m);
      for (let i = 0; i < 3; i++) el('path', { d: `M${bx + 20} ${by + 22 + i * 12} q-18 -6 -36 0`, stroke: '#a78bfa', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round', class: 'vento', style: `animation-delay:${i * .25}s` }, m);
    } else if (/tosa|corte/.test(n)) { // mesa de tosa + tesoura
      el('rect', { x: bx - 10, y: by + 30, width: 120, height: 18, rx: 6, fill: '#fbcfe8', stroke: '#f472b6', 'stroke-width': 3 }, m);
      el('rect', { x: bx + 44, y: by + 46, width: 12, height: 40, fill: '#f472b6' }, m);
      const t = el('text', { x: bx + 70, y: by + 18, 'font-size': 38, class: 'tesoura' }, m); t.textContent = '✂️';
    } else if (/vet|consult|vacina/.test(n)) { // maca + cruz
      el('rect', { x: bx - 10, y: by + 34, width: 120, height: 16, rx: 6, fill: '#d1fae5', stroke: '#34d399', 'stroke-width': 3 }, m);
      el('rect', { x: bx + 66, y: by - 4, width: 34, height: 34, rx: 8, fill: '#fff', stroke: '#34d399', 'stroke-width': 3 }, m);
      el('path', { d: `M${bx + 83} ${by + 4} v18 M${bx + 74} ${by + 13} h18`, stroke: '#ef4444', 'stroke-width': 5, 'stroke-linecap': 'round' }, m);
    } else if (/recep|entrada|balc/.test(n)) { // balcão
      el('rect', { x: bx - 30, y: by + 26, width: 150, height: 56, rx: 12, fill: '#fde68a', stroke: '#f59e0b', 'stroke-width': 4 }, m);
      el('rect', { x: bx - 30, y: by + 20, width: 150, height: 12, rx: 6, fill: '#f59e0b' }, m);
      const t = el('text', { x: bx + 30, y: by + 64, 'font-size': 26 }, m); t.textContent = '🛎️';
    } else if (/pronto|saida|buscar|entrega/.test(n)) { // porta com coração
      el('rect', { x: bx + 10, y: by - 30, width: 90, height: 120, rx: 10, fill: '#bbf7d0', stroke: '#22c55e', 'stroke-width': 4 }, m);
      el('circle', { cx: bx + 86, cy: by + 34, r: 6, fill: '#22c55e' }, m);
      const t = el('text', { x: bx + 34, y: by + 20, 'font-size': 30, class: 'pulsa-c' }, m); t.textContent = '💚';
    } else if (/perfum|laço|laco|enfeit/.test(n)) {
      const t = el('text', { x: bx + 20, y: by + 60, 'font-size': 54 }, m); t.textContent = '🎀';
    } else {
      const t = el('text', { x: bx + 30, y: by + 60, 'font-size': 54, opacity: .7 }, m); t.textContent = e.emoji || '📍';
    }
  }

  // ── posição livre dentro da sala para o i-ésimo pet / membro da equipe ──
  function vaga(s, i, total, area) {
    const pad = 46, topo = s.y + 92, alt = s.h - 92 - pad;
    if (area === 'eq') return { x: s.x + pad + 30 + i * 96, y: s.y + s.h - 40 };
    const cols = Math.max(2, Math.floor((s.w - pad * 2) / 130)), c = i % cols, l = Math.floor(i / cols);
    const linhas = Math.max(1, Math.ceil(total / cols)), dy = Math.min(120, (alt - 60) / Math.max(1, linhas));
    return { x: s.x + pad + 50 + c * ((s.w - pad * 2 - 100) / Math.max(1, cols - 1 || 1)), y: topo + 70 + l * dy };
  }

  // ── bonequinho do pet (SVG) ──
  function desenhaPet(p) {
    const g = el('g', { class: 'pet' + (p.meu ? ' meu' : ''), 'data-id': p.id });
    const esc = { pequeno: .78, medio: .95, grande: 1.15 }[p.porte] || .95;
    g.dataset.k = esc;
    const corpo = el('g', { class: 'pet-corpo' }, g); corpo.style.transform = `scale(${esc})`;
    const c1 = p.cor1 || '#D9A066', c2 = p.cor2 || '#fff', esc1 = sombreia(c1, -22);
    el('ellipse', { cx: 0, cy: 34, rx: 34, ry: 8, fill: '#000', opacity: .18, class: 'pet-sombra' }, corpo);
    const pernas = el('g', { class: 'pernas' }, corpo);
    [[-20, 0], [-8, 1], [10, 0], [22, 1]].forEach(([x, k]) => el('rect', { x: x - 4, y: 14, width: 8, height: 20, rx: 4, fill: esc1, class: 'perna p' + k }, pernas));
    if (p.especie === 'gato') {
      el('path', { d: 'M24 2 q26 -6 20 -34', stroke: c1, 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round', class: 'rabo' }, corpo);
    } else {
      el('path', { d: 'M24 0 q16 -10 14 -26', stroke: c1, 'stroke-width': 8, fill: 'none', 'stroke-linecap': 'round', class: 'rabo' }, corpo);
    }
    el('ellipse', { cx: 0, cy: 6, rx: 30, ry: 18, fill: c1 }, corpo);
    el('ellipse', { cx: -4, cy: 12, rx: 16, ry: 9, fill: c2, opacity: .9 }, corpo);
    const cab = el('g', { class: 'cabeca', transform: 'translate(-26,-16)' }, corpo);
    if (p.especie === 'gato') {
      el('path', { d: 'M-16 -10 l4 -20 l12 12 z M16 -10 l-4 -20 l-12 12 z', fill: c1 }, cab);
    } else if (p.orelha === 'empe') {
      el('path', { d: 'M-17 -8 l2 -22 l14 14 z M17 -8 l-2 -22 l-14 14 z', fill: esc1 }, cab);
    }
    el('circle', { cx: 0, cy: 0, r: 19, fill: c1 }, cab);
    el('ellipse', { cx: -6, cy: 7, rx: 11, ry: 8, fill: c2 }, cab);
    if (p.especie !== 'gato' && p.orelha !== 'empe') {
      el('ellipse', { cx: -16, cy: -2, rx: 7, ry: 13, fill: esc1, transform: 'rotate(18 -16 -2)', class: 'orelha' }, cab);
      el('ellipse', { cx: 16, cy: -2, rx: 7, ry: 13, fill: esc1, transform: 'rotate(-18 16 -2)', class: 'orelha' }, cab);
    }
    el('circle', { cx: -7, cy: -4, r: 3.4, fill: '#1f2937', class: 'olho' }, cab);
    el('circle', { cx: 6, cy: -4, r: 3.4, fill: '#1f2937', class: 'olho' }, cab);
    el('circle', { cx: -6, cy: -5, r: 1.1, fill: '#fff' }, cab); el('circle', { cx: 7, cy: -5, r: 1.1, fill: '#fff' }, cab);
    el('ellipse', { cx: -13, cy: 6, rx: 4, ry: 3, fill: '#1f2937' }, cab);
    if (p.especie === 'gato') { el('path', { d: 'M-22 8 h-12 M-22 11 h-11', stroke: '#1f2937', 'stroke-width': 1.2 }, cab); }
    el('path', { d: 'M-10 12 q-3 3 -6 0', stroke: '#1f2937', 'stroke-width': 1.6, fill: 'none' }, cab);
    // efeitos por estação (bolhas no banho, laço no perfume)
    el('g', { class: 'pet-fx' }, corpo);
    // plaquinha com o nome
    const nome = el('g', { class: 'pet-nome', transform: `translate(0,${-52 * esc})` }, g);
    const larg = Math.max(56, p.nome.length * 11 + 22);
    el('rect', { x: -larg / 2, y: -15, width: larg, height: 28, rx: 14, fill: p.meu ? '#facc15' : '#fff', stroke: p.meu ? '#ca8a04' : 'rgba(0,0,0,.12)', 'stroke-width': 2, filter: 'url(#sombra)' }, nome);
    const t = el('text', { x: 0, y: 5, 'text-anchor': 'middle', class: 'pet-nome-tx' }, nome); t.textContent = p.nome;
    // relógio (tempo na estação) — só no painel
    if (!opc.publico) { const r = el('text', { x: 0, y: 58 * esc, 'text-anchor': 'middle', class: 'pet-tempo' }, g); r.textContent = ''; }
    g.addEventListener('click', () => opc.aoClicarPet && opc.aoClicarPet(p.id));
    return g;
  }
  function sombreia(hex, q) { const n = parseInt(hex.slice(1), 16); const f = v => Math.max(0, Math.min(255, v + q)); return '#' + [f(n >> 16), f((n >> 8) & 255), f(n & 255)].map(v => v.toString(16).padStart(2, '0')).join(''); }

  // ── bonequinho da equipe: humano (corpo + emoji de rosto) ou IA (robozinho) ──
  function desenhaEquipe(q) {
    const g = el('g', { class: 'eq ' + q.tipo + ' st-' + q.status, 'data-id': q.id });
    el('ellipse', { cx: 0, cy: 30, rx: 26, ry: 7, fill: '#000', opacity: .18 }, g);
    if (q.tipo === 'ia') {
      const b = el('g', { class: 'robo' }, g);
      el('line', { x1: 0, y1: -46, x2: 0, y2: -34, stroke: q.cor, 'stroke-width': 3 }, b);
      el('circle', { cx: 0, cy: -48, r: 5, fill: q.cor, class: 'antena' }, b);
      el('rect', { x: -22, y: -34, width: 44, height: 34, rx: 12, fill: '#e2e8f0', stroke: q.cor, 'stroke-width': 3 }, b);
      el('rect', { x: -15, y: -26, width: 30, height: 16, rx: 7, fill: '#0f172a' }, b);
      el('circle', { cx: -7, cy: -18, r: 3.5, fill: q.cor, class: 'olho-ia' }, b); el('circle', { cx: 7, cy: -18, r: 3.5, fill: q.cor, class: 'olho-ia' }, b);
      el('rect', { x: -18, y: 2, width: 36, height: 26, rx: 10, fill: q.cor }, b);
      el('circle', { cx: 0, cy: 15, r: 5, fill: '#fff', opacity: .8, class: 'pulsa-c' }, b);
    } else {
      el('rect', { x: -18, y: -4, width: 36, height: 34, rx: 14, fill: q.cor }, g);
      el('circle', { cx: 0, cy: -22, r: 20, fill: '#fde7cf' }, g);
      const r = el('text', { x: 0, y: -12, 'text-anchor': 'middle', 'font-size': 32 }, g); r.textContent = q.emoji || '🧑';
    }
    const n = el('text', { x: 0, y: 50, 'text-anchor': 'middle', class: 'eq-nome' }, g); n.textContent = q.nome;
    const st = el('g', { class: 'eq-st', transform: 'translate(20,-40)' }, g);
    el('circle', { r: 7, class: 'eq-bola' }, st);
    const bal = el('g', { class: 'balao', transform: 'translate(0,-74)' }, g);
    bal.style.display = 'none';
    el('rect', { x: -10, y: -26, width: 20, height: 34, rx: 12, class: 'balao-fundo' }, bal);
    el('path', { d: 'M-6 8 l6 10 l6 -10 z', class: 'balao-ponta' }, bal);
    el('text', { x: 0, y: -4, 'text-anchor': 'middle', class: 'balao-tx' }, bal);
    g.addEventListener('click', () => opc.aoClicarEquipe && opc.aoClicarEquipe(q.id));
    return g;
  }
  function falaEquipe(g, q) {
    const bal = g.querySelector('.balao'), tx = q.status === 'pausa' ? '☕ pausa' : q.fala || (q.atendendo ? `cuidando de ${q.atendendo} 🐾` : '');
    g.setAttribute('class', 'eq ' + q.tipo + ' st-' + q.status);
    if (!tx || (q.tipo !== 'ia' && q.status !== 'pausa' && Math.random() < .5 && !q.fala)) { bal.style.display = 'none'; return; }
    const t = bal.querySelector('text'); t.textContent = tx.length > 34 ? tx.slice(0, 33) + '…' : tx;
    const w = Math.max(60, t.textContent.length * 8.4 + 26);
    const r = bal.querySelector('rect'); r.setAttribute('x', -w / 2); r.setAttribute('width', w);
    g.dataset.bw = w; bal.style.display = '';
  }

  // ── animação: cada pet tem posição atual e alvo; caminha em curva suave ──
  function anda(pv, alvo, imediato) {
    pv.alvo = alvo;
    if (imediato || !pv.pos) { pv.pos = { ...alvo }; pv.de = null; aplica(pv); return; }
    const d = Math.hypot(alvo.x - pv.pos.x, alvo.y - pv.pos.y);
    if (d < 3) return;
    pv.de = { ...pv.pos }; pv.t0 = performance.now(); pv.dur = Math.min(3200, 900 + d * 2.1);
    pv.g.classList.add('andando');
    pv.dir = alvo.x < pv.pos.x ? 1 : -1;
  }
  // o desenho olha para a esquerda; dir = -1 vira para a direita. O porte (k) entra junto, senão o style apagaria a escala.
  function aplica(pv) { pv.g.setAttribute('transform', `translate(${pv.pos.x.toFixed(1)},${pv.pos.y.toFixed(1)})`); const c = pv.g.querySelector('.pet-corpo'), k = +pv.g.dataset.k || 1; c.style.transform = `scale(${(pv.dir || 1) * k},${k})`; }
  function quadro(agora) {
    for (const id in pets) {
      const pv = pets[id];
      if (!pv.de) continue;
      let k = Math.min(1, (agora - pv.t0) / pv.dur); const e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      const arco = Math.sin(Math.PI * k) * -40;
      pv.pos = { x: pv.de.x + (pv.alvo.x - pv.de.x) * e, y: pv.de.y + (pv.alvo.y - pv.de.y) * e + arco };
      aplica(pv);
      if (k >= 1) { pv.de = null; pv.g.classList.remove('andando'); pv.pos = { ...pv.alvo }; aplica(pv); }
    }
    if (rodando) requestAnimationFrame(quadro);
  }
  requestAnimationFrame(quadro);

  function confete(x, y, cor) {
    for (let i = 0; i < 18; i++) {
      const c = el('rect', { x: x, y: y, width: 8, height: 12, rx: 2, fill: [cor, '#facc15', '#f472b6', '#38bdf8', '#4ade80'][i % 5], class: 'confete' }, gFx);
      c.style.setProperty('--dx', (Math.random() * 240 - 120) + 'px'); c.style.setProperty('--dy', (-80 - Math.random() * 160) + 'px'); c.style.setProperty('--r', (Math.random() * 720) + 'deg');
      setTimeout(() => c.remove(), 1600);
    }
  }
  function coracao(x, y) { const t = el('text', { x, y, 'text-anchor': 'middle', 'font-size': 34, class: 'sobe' }, gFx); t.textContent = '💚'; setTimeout(() => t.remove(), 1800); }

  // ── atualização a partir da situação do servidor ──
  function atualiza(s) {
    montaSalas(s.estacoes);
    const porSala = {}; s.pets.filter(p => p.status !== 'entregue').forEach(p => (porSala[p.estacao_id] = porSala[p.estacao_id] || []).push(p));
    const eqPorSala = {}; s.equipe.forEach(q => (eqPorSala[q.estacao_id] = eqPorSala[q.estacao_id] || []).push(q));
    for (const id in salas) { const n = (porSala[id] || []).length; salas[id].cont.textContent = n ? `${n} 🐾` : ''; }
    // equipe
    const vistosEq = new Set();
    s.equipe.forEach(q => {
      const sl = salas[q.estacao_id]; if (!sl) return; vistosEq.add(String(q.id));
      let ev = equipe[q.id];
      if (!ev) { ev = equipe[q.id] = { g: desenhaEquipe(q) }; gEq.appendChild(ev.g); }
      const lista = eqPorSala[q.estacao_id], i = lista.indexOf(q), v = vaga(sl, i, lista.length, 'eq');
      ev.g.setAttribute('transform', `translate(${v.x},${v.y})`);
      if (!ev.ult || ev.ult !== q.status + q.fala + q.atendendo) { falaEquipe(ev.g, q); ev.ult = q.status + q.fala + q.atendendo; }
      // balão não sai da sala: empurra o texto para dentro, a pontinha continua sobre a pessoa
      const bw = +ev.g.dataset.bw || 0, esq = v.x - bw / 2 - (sl.x + 8), dir = v.x + bw / 2 - (sl.x + sl.w - 8);
      const dx = esq < 0 ? -esq : dir > 0 ? -dir : 0, bal = ev.g.querySelector('.balao');
      bal.querySelector('rect').setAttribute('x', -bw / 2 + dx); bal.querySelector('text').setAttribute('x', dx);
    });
    for (const id in equipe) if (!vistosEq.has(id)) { equipe[id].g.remove(); delete equipe[id]; }
    // pets
    const vistos = new Set();
    s.pets.forEach(p => {
      const id = String(p.id); vistos.add(id);
      let pv = pets[id];
      const novo = !pv;
      if (novo) { pv = pets[id] = { g: desenhaPet(p), est: null, st: null }; gPets.appendChild(pv.g); }
      pv.g.classList.toggle('meu', !!p.meu);
      if (p.status === 'entregue') { // sai pela porta
        if (pv.st !== 'entregue') { const sl = salas[pv.est]; if (sl) { coracao(pv.pos.x, pv.pos.y - 40); anda(pv, { x: sl.x + sl.w + 60, y: pv.pos.y }); } pv.g.classList.add('saindo'); }
        pv.st = 'entregue'; return;
      }
      const sl = salas[p.estacao_id]; if (!sl) return;
      const lista = porSala[p.estacao_id], i = lista.findIndex(x => x.id === p.id), v = vaga(sl, i, lista.length, 'pet');
      if (novo) {
        // entra pela esquerda da primeira sala
        pv.pos = { x: sl.x - 60, y: v.y }; aplica(pv); anda(pv, v);
      } else if (pv.est !== p.estacao_id) {
        anda(pv, v);
        if (p.status === 'pronto') setTimeout(() => confete(v.x, v.y - 30, sl.cor), 900);
      } else if (!pv.de && (Math.abs(pv.alvo.x - v.x) > 2 || Math.abs(pv.alvo.y - v.y) > 2)) anda(pv, v);
      pv.est = p.estacao_id; pv.st = p.status;
      pv.g.querySelector('.pet-corpo').setAttribute('class', 'pet-corpo sala-' + (sl.nome || '').toLowerCase().replace(/[^a-z]/g, '').slice(0, 8));
      const fx = pv.g.querySelector('.pet-fx');
      const n = (sl.nome || '').toLowerCase(), alvo = /banho|hidro|spa/.test(n) ? 'bolhas' : /sec/.test(n) ? 'vento' : /perf|laç|lac/.test(n) ? 'laco' : /pronto|buscar/.test(n) ? 'feliz' : '';
      if (fx.dataset.t !== alvo) {
        fx.dataset.t = alvo; fx.innerHTML = '';
        if (alvo === 'bolhas') for (let k = 0; k < 4; k++) el('circle', { cx: -30 + k * 18, cy: -22 - (k % 2) * 10, r: 5 + (k % 2) * 2, fill: '#fff', stroke: '#7dd3fc', class: 'bolha', style: `animation-delay:${k * .3}s` }, fx);
        if (alvo === 'laco') { const t = el('text', { x: -36, y: -26, 'font-size': 22 }, fx); t.textContent = '🎀'; }
        if (alvo === 'feliz') { const t = el('text', { x: 20, y: -30, 'font-size': 20, class: 'pulsa-c' }, fx); t.textContent = '✨'; }
        if (alvo === 'vento') for (let k = 0; k < 2; k++) el('path', { d: `M30 ${-6 + k * 10} q14 -4 26 0`, stroke: '#c4b5fd', 'stroke-width': 3, fill: 'none', class: 'vento', style: `animation-delay:${k * .3}s` }, fx);
      }
      const tempo = pv.g.querySelector('.pet-tempo');
      if (tempo) {
        const min = Math.floor((Date.parse(s.agora) - Date.parse(p.desde)) / 60000);
        tempo.textContent = `⏱ ${min} min`; tempo.classList.toggle('atrasado', sl.alvo && min > sl.alvo && p.status === 'andamento');
      }
    });
    for (const id in pets) if (!vistos.has(id)) { const pv = pets[id]; pv.g.style.opacity = 0; setTimeout(() => pv.g.remove(), 900); delete pets[id]; }
    ultimo = s;
  }
  // prévia de 1 pet só (formulário de entrada): redesenha a cada mudança, sem salas
  function previa(p) {
    svg.setAttribute('viewBox', '-80 -82 160 140'); svg.querySelector(':scope > rect').setAttribute('display', 'none');
    gPets.innerHTML = ''; const g = desenhaPet(p); g.classList.add('andando'); gPets.appendChild(g);
    g.querySelector('.pet-corpo').style.transform = `scale(${-(+g.dataset.k)},${+g.dataset.k})`;
  }
  return { atualiza, previa, para() { rodando = false; } };
}
const CENA_CSS = `
.cena-caixa{width:100%;position:relative;border-radius:22px;overflow:hidden;background:var(--piso1);box-shadow:var(--sombra)}
.cena-svg{width:100%;height:auto;display:block;font-family:var(--fonte)}
:root{--piso1:#f4efe6;--piso2:#ece4d6}
:root[data-cena="noite"]{--piso1:#1b2130;--piso2:#171c29}
.sala-nome{fill:#fff;font-size:28px;font-weight:800;letter-spacing:.2px;paint-order:stroke;stroke:rgba(0,0,0,.18);stroke-width:3px}
.sala-cont{fill:#fff;font-size:24px;font-weight:800}
.pet{cursor:pointer;transition:opacity .8s}
.pet-corpo{transform-box:fill-box;transform-origin:center;transition:transform .2s}
.pet .pernas .perna{transform-box:fill-box;transform-origin:top center}
.pet.andando .perna.p0{animation:passo .32s infinite alternate}
.pet.andando .perna.p1{animation:passo .32s infinite alternate-reverse}
.pet .rabo{transform-box:fill-box;transform-origin:left bottom;animation:abana .5s infinite alternate}
.pet.andando .rabo{animation-duration:.22s}
.pet .cabeca{animation:respira 2.4s infinite ease-in-out}
.pet .olho{transform-box:fill-box;transform-origin:center;animation:pisca 4.5s infinite}
.pet-nome-tx{font-size:17px;font-weight:800;fill:#1f2937}
.pet.meu .pet-nome-tx{fill:#422006}
.pet.meu .pet-sombra{fill:#facc15;opacity:.6}
.pet-tempo{font-size:14px;font-weight:700;fill:#64748b}
.pet-tempo.atrasado{fill:#ef4444}
.eq{cursor:pointer}.eq-nome{font-size:15px;font-weight:800;fill:#334155;paint-order:stroke;stroke:rgba(255,255,255,.85);stroke-width:4px}
:root[data-cena="noite"] .eq-nome{fill:#e2e8f0;stroke:rgba(0,0,0,.6)}
.eq-bola{fill:#22c55e;stroke:#fff;stroke-width:2.5}
.eq.st-pausa .eq-bola{fill:#f59e0b}.eq.st-fora .eq-bola{fill:#94a3b8}.eq.st-livre .eq-bola{fill:#38bdf8}
.eq.st-fora{opacity:.4}
.eq .robo{animation:flutua 2.2s infinite ease-in-out}
.eq .antena{animation:pisca-ia 1.2s infinite}
.balao-fundo{fill:#fff;stroke:rgba(0,0,0,.12);stroke-width:2}.balao-ponta{fill:#fff}
.balao-tx{font-size:14px;font-weight:700;fill:#0f172a}
.eq.ia .balao-fundo,.eq.ia .balao-ponta{fill:#ecfeff}
.bolha{animation:bolha 1.8s infinite ease-in;transform-box:fill-box;transform-origin:center}
.vento{animation:vento .9s infinite;stroke-dasharray:30;}
.tesoura{animation:corta .6s infinite alternate;transform-box:fill-box;transform-origin:center}
.pulsa-c{animation:pulsa-c 1.4s infinite;transform-box:fill-box;transform-origin:center}
.confete{animation:confete 1.5s ease-out forwards;transform-box:fill-box}
.sobe{animation:sobe 1.8s ease-out forwards}
@keyframes passo{from{transform:rotate(-16deg)}to{transform:rotate(16deg)}}
@keyframes abana{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}
@keyframes respira{0%,100%{transform:translate(-26px,-16px)}50%{transform:translate(-26px,-18px)}}
@keyframes pisca{0%,94%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}}
@keyframes flutua{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
@keyframes pisca-ia{0%,100%{opacity:1}50%{opacity:.3}}
@keyframes bolha{0%{transform:translateY(0) scale(.6);opacity:0}30%{opacity:1}100%{transform:translateY(-34px) scale(1.15);opacity:0}}
@keyframes vento{from{stroke-dashoffset:30;opacity:1}to{stroke-dashoffset:-30;opacity:0}}
@keyframes corta{from{transform:rotate(-12deg)}to{transform:rotate(12deg)}}
@keyframes pulsa-c{0%,100%{transform:scale(1)}50%{transform:scale(1.25)}}
@keyframes confete{to{transform:translate(var(--dx),var(--dy)) rotate(var(--r));opacity:0}}
@keyframes sobe{from{transform:translateY(0);opacity:1}to{transform:translateY(-90px);opacity:0}}
@media (prefers-reduced-motion:reduce){.pet *,.eq *,.bolha,.vento,.tesoura{animation:none!important}}
`;
