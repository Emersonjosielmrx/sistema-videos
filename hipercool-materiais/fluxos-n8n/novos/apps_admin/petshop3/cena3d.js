// ───────── ESCRITÓRIO 3D DO PET SHOP (three.js r147) ─────────
// Prédio aberto em 3D: cada estação é uma sala; tem ainda a sala dos agentes de IA, o café/reunião/estoque, a rua, a van e a casa do tutor.
// Tudo o que se mexe vem do banco: posição (pets/equipe/vans) e interações (eventos com quem/onde).
// Uso: const c = abreCena(elemento, { publico, tv, meu, aoClicarPet, aoClicarEquipe }); c.atualiza(situacao); c.para();
function tipoSala3(e) {
  const n = (e.nome || '').toLowerCase();
  if (e.tipo === 'saida' || /pronto|sa[ií]da|buscar|entrega/.test(n)) return 'saida';
  if (/banho|hidro|spa|lav/.test(n)) return 'banho';
  if (/sec/.test(n)) return 'seca';
  if (/tosa|corte|escov/.test(n)) return 'tosa';
  if (/vet|consult|vacina|cl[ií]nic/.test(n)) return 'vet';
  if (e.tipo === 'entrada' || /recep|entrada|balc|check/.test(n)) return 'recep';
  if (/perfum|la[cç]o|enfeit|acab/.test(n)) return 'perfume';
  return 'outro';
}
const FERR3 = { banho: '🚿', seca: '💨', tosa: '✂️', vet: '🩺', recep: '📋', perfume: '🎀', saida: '📱', outro: '🧽' };

// ── fábrica de peças (geometrias e materiais reaproveitados) ──
function Pecas3() {
  THREE.ColorManagement.legacyMode = false; // hex em sRGB: cores fiéis
  const G = { esf: new THREE.SphereGeometry(1, 18, 14), cil: new THREE.CylinderGeometry(1, 1, 1, 18), cubo: new THREE.BoxGeometry(1, 1, 1), cone: new THREE.ConeGeometry(1, 1, 14), telhado: new THREE.ConeGeometry(1, 1, 4).rotateY(Math.PI / 4),
    cap: new THREE.CapsuleGeometry(1, 1.2, 6, 14), anel: new THREE.TorusGeometry(1, .16, 8, 24), arco: new THREE.TorusGeometry(1, .14, 6, 14, Math.PI) };
  const M = {}, T = {};
  const mat = (cor, o = {}) => { const k = cor + JSON.stringify(o); return M[k] || (M[k] = new THREE.MeshStandardMaterial({ color: cor, roughness: .78, metalness: .02, ...o })); };
  function peca(pai, geo, cor, [x, y, z], [sx, sy, sz], o = {}) {
    const m = new THREE.Mesh(G[geo], cor.isMaterial ? cor : mat(cor, o.mat)); m.position.set(x, y, z); m.scale.set(sx, sy, sz);
    if (o.rot) m.rotation.set(...o.rot); m.castShadow = !o.semSombra; m.receiveShadow = !!o.recebe; pai.add(m); return m;
  }
  const grupo = (pai, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (pai) pai.add(g); return g; };
  function texEmoji(t) {
    if (T[t]) return T[t];
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
    x.font = '92px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    if (t === '🫧') { x.lineWidth = 7; for (const [a, b, r] of [[52, 72, 36], [98, 34, 18]]) { x.beginPath(); x.arc(a, b, r, 0, 7); x.fillStyle = 'rgba(186,230,253,.55)'; x.fill(); x.strokeStyle = '#38BDF8'; x.stroke(); x.beginPath(); x.arc(a - r * .35, b - r * .35, r * .2, 0, 7); x.fillStyle = '#fff'; x.fill(); } } // Windows 10 não tem este emoji
    else x.fillText(t, 64, 70);
    return (T[t] = new THREE.CanvasTexture(c));
  }
  const emoji = (t, tam = .6) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: texEmoji(t), transparent: true, depthWrite: false })); s.scale.set(tam, tam, 1); return s; };
  const solta = () => { Object.values(G).forEach(g => g.dispose()); Object.values(M).forEach(m => m.dispose()); Object.values(T).forEach(t => t.dispose()); };
  // junta as peças paradas numa malha só com cor por vértice (centenas de desenhos viram poucos)
  const matJ = new THREE.MeshLambertMaterial({ vertexColors: true });
  function funde(malhas, inv, pai) {
    const lotes = {}; malhas.forEach(m => { const k = +m.castShadow + '|' + +m.receiveShadow; (lotes[k] = lotes[k] || []).push(m); });
    for (const k in lotes) { const ms = lotes[k]; let nv = 0, ni = 0; ms.forEach(m => { nv += m.geometry.attributes.position.count; ni += m.geometry.index.count; });
      const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), C = new Float32Array(nv * 3), I = new Uint32Array(ni), v = new THREE.Vector3(), mt = new THREE.Matrix4(), nm = new THREE.Matrix3(); let o = 0, q = 0;
      ms.forEach(m => { if (inv) mt.multiplyMatrices(inv, m.matrixWorld); else { m.updateMatrix(); mt.copy(m.matrix); } nm.getNormalMatrix(mt); const g = m.geometry, p = g.attributes.position, n = g.attributes.normal, c = m.material.color;
        for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(mt).toArray(P, (o + i) * 3); v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize().toArray(N, (o + i) * 3); c.toArray(C, (o + i) * 3); }
        for (let i = 0; i < g.index.count; i++) I[q++] = g.index.getX(i) + o; o += p.count; m.parent.remove(m); });
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setIndex(new THREE.BufferAttribute(I, 1));
      const j = new THREE.Mesh(g, matJ); j.castShadow = k[0] === '1'; j.receiveShadow = k[2] === '1'; j.userData.junta = true; pai.add(j); }
  }
  const serve = (m, fora) => m.isMesh && !m.userData.junta && !fora.has(m) && !m.material.transparent && !m.material.wireframe && !(m.material.emissiveIntensity > 0 && m.material.emissive.getHex());
  function juntaTudo(raiz, fora = new Set()) { raiz.updateWorldMatrix(true, true); const l = []; raiz.traverse(m => { if (serve(m, fora)) l.push(m); }); if (l.length) funde(l, raiz.matrixWorld.clone().invert(), raiz); } // cenário: tudo parado
  function juntaPorGrupo(raiz, fora = new Set()) { const gs = []; raiz.traverse(g => { if (!g.isMesh && !g.isSprite) gs.push(g); }); gs.forEach(g => { const l = g.children.filter(m => serve(m, fora)); if (l.length > 1) funde(l, null, g); }); } // boneco: cada parte que mexe continua separada
  const descarta = raiz => raiz.traverse(m => { if (m.userData.junta) m.geometry.dispose(); });
  return { mat, peca, grupo, emoji, solta, juntaTudo, juntaPorGrupo, descarta };
}
const sombreia3 = (hex, q) => { const n = parseInt((/^#[0-9a-f]{6}$/i.test(hex || '') ? hex : '#999999').slice(1), 16), f = v => Math.max(0, Math.min(255, v + q)); return '#' + [f(n >> 16), f((n >> 8) & 255), f(n & 255)].map(v => v.toString(16).padStart(2, '0')).join(''); };

// ── PET com a cara da raça (olha para +z) ──
function fazPet3(K, p) {
  const { peca, grupo } = K, r = (p.raca || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), gato = p.especie === 'gato', tem = re => re.test(r);
  const F = { fofo: tem(/shih|poodle|lhasa|malt|spitz|lulu|pomer|york|persa|chow|samoi|bichon/), poodle: tem(/poodle|bichon/), juba: tem(/spitz|lulu|pomer|chow|samoi/), topete: tem(/shih|lhasa|malt|york/),
    curto: tem(/pug|bulldog|franc|boxer|persa|shih/), pug: tem(/pug/), bull: tem(/bulldog|franc/), longo: tem(/dachs|salsich|teckel|basset|corgi/), husky: tem(/husky|malamute/), beagle: tem(/beagle|basset/),
    border: tem(/border|collie/), siames: tem(/siam/), dalmata: tem(/dalmat/), golden: tem(/golden/), rott: tem(/rottw|doberm/), caramelo: tem(/caramelo|vira/) };
  const c1 = p.cor1 || '#D9A066', c2 = p.cor2 || '#FFFFFF', esc1 = sombreia3(c1, -28), preto = '#26221f', ponta = F.siames ? '#4A3426' : esc1;
  const k = ({ pequeno: .78, medio: .98, grange: 1.2, grande: 1.22 }[p.porte] || .98) * (gato ? .85 : 1);
  const g = grupo(null), corpo = grupo(g); g.scale.setScalar(k);
  const lp = F.longo ? .16 : gato ? .3 : F.fofo && !F.poodle ? .24 : .36, comp = F.longo ? .62 : .42, larg = F.bull || F.pug ? .27 : gato ? .19 : .235, y0 = lp + .2;
  // tronco
  if (F.fofo) { for (const [x, y, z, t] of [[0, 0, .24, .27], [0, .02, 0, .29], [0, 0, -.24, .27], [.13, -.06, .1, .2], [-.13, -.06, .1, .2], [.13, -.06, -.14, .2], [-.13, -.06, -.14, .2]]) peca(corpo, 'esf', c1, [x, y0 + y, z], [t, t, t]); }
  else {
    peca(corpo, 'cap', F.beagle ? '#2b2622' : c1, [0, y0, 0], [larg, comp / 1.6 + .1, larg], { rot: [Math.PI / 2, 0, 0] });
    peca(corpo, 'esf', c1, [0, y0 + .03, comp * .62], [larg * 1.12, larg * 1.18, larg * 1.1]);
    peca(corpo, 'esf', F.border || F.husky || F.beagle ? '#FFFFFF' : F.rott ? '#9A5A2A' : c2, [0, y0 - .04, comp * .72], [larg * .82, larg * .95, larg * .95]);
    if (F.dalmata) for (const [x, y, z] of [[.2, .08, .1], [-.2, .05, -.1], [.12, .2, -.2], [-.1, .21, .12], [.2, -.02, -.3]]) peca(corpo, 'esf', preto, [x, y0 + y, z], [.05, .05, .05], { semSombra: true });
    if (F.golden) for (const z of [-.3, -.1, .1, .3]) peca(corpo, 'esf', c2, [0, y0 - .17, z], [.13, .1, .13]);
  }
  // pernas
  const pernas = [], bx = larg * .68, bz = F.longo ? .5 : F.fofo ? .24 : .34;
  [[bx, bz, 0], [-bx, bz, 1], [bx, -bz, 1], [-bx, -bz, 0]].forEach(([x, z, f]) => { const pv = grupo(corpo, x, lp + .06, z); pv.userData.f = f;
    peca(pv, 'cil', F.siames ? ponta : c1, [0, -lp / 2, 0], [F.fofo ? .085 : .062, lp, F.fofo ? .085 : .062]); peca(pv, 'esf', F.siames ? ponta : F.husky || F.border || F.beagle ? '#FFFFFF' : F.rott ? '#9A5A2A' : c1, [0, -lp - .015, .03], [.085, .055, .11]); pernas.push(pv); });
  // rabo
  const rabo = grupo(corpo, 0, y0 + .1, -comp * .85 - .08);
  if (gato) { peca(rabo, 'cap', ponta, [0, .22, -.06], [.045, .2, .045], { rot: [-.25, 0, 0] }); }
  else if (F.juba || F.fofo) { peca(rabo, 'esf', F.poodle ? c1 : c1, [0, .12, -.02], [.14, .14, .14]); }
  else if (F.bull || F.pug) { peca(rabo, 'esf', c1, [0, .06, 0], [.07, .07, .07]); }
  else { peca(rabo, 'cap', F.beagle ? '#FFFFFF' : c1, [0, .16, -.1], [F.husky || F.golden ? .09 : .05, .15, F.husky || F.golden ? .09 : .05], { rot: [-.55, 0, 0] }); }
  // cabeça
  const cab = grupo(corpo, 0, y0 + (gato ? .3 : F.longo ? .3 : .38), comp * .8 + .16), t = gato ? .225 : F.fofo ? .27 : .25, cor = F.beagle ? '#B4783F' : c1;
  if (!F.fofo && !gato) peca(corpo, 'cap', cor, [0, y0 + .2, comp * .72 + .04], [.12, .12, .12], { rot: [.5, 0, 0] });
  if (F.juba) peca(cab, 'esf', sombreia3(c1, 18), [0, -.06, -.07], [.34, .34, .26]);
  peca(cab, 'esf', cor, [0, 0, 0], [t, t * .96, t]);
  if (F.husky) { peca(cab, 'esf', '#FFFFFF', [0, -.06, .06], [.215, .18, .22]); }
  if (F.border) peca(cab, 'cubo', '#FFFFFF', [0, .1, .19], [.07, .2, .12], { semSombra: true, rot: [-.5, 0, 0] });
  if (F.poodle) for (const [x, y, q] of [[0, .27, .19], [-.13, .2, .14], [.13, .2, .14]]) peca(cab, 'esf', c1, [x, y, -.02], [q, q, q]);
  if (F.topete) { peca(cab, 'esf', c2, [0, .27, 0], [.1, .12, .1]); peca(cab, 'esf', '#F472B6', [.07, .24, .06], [.055, .04, .03]); peca(cab, 'esf', '#F472B6', [-.07, .24, .06], [.055, .04, .03]); }
  // focinho, nariz, boca, língua
  const fz = F.curto ? .2 : gato ? .18 : .27, corF = F.pug ? preto : F.siames ? ponta : F.husky || F.border || F.beagle ? '#FFFFFF' : F.rott ? '#9A5A2A' : F.caramelo ? c2 : F.fofo ? c2 : c2;
  peca(cab, 'esf', corF, [0, -.07, fz], [gato ? .1 : .12, gato ? .075 : .095, F.curto || gato ? .1 : .17]);
  peca(cab, 'esf', gato ? '#E58A9B' : '#1f1b19', [0, -.02, fz + (F.curto || gato ? .09 : .155)], [gato ? .025 : .045, gato ? .02 : .035, .03], { semSombra: true });
  const lingua = peca(cab, 'esf', '#FB7185', [0, -.165, fz + .07], [.04, .055, .025], { semSombra: true }); lingua.visible = false;
  // olhos
  const olhos = []; for (const x of [-1, 1]) { const o = grupo(cab, x * .1, .05, t * .86);
    if (F.husky || gato || F.siames) peca(o, 'esf', F.siames || F.husky ? '#60A5FA' : '#A3E635', [0, 0, 0], [.047, .047, .025], { semSombra: true });
    peca(o, 'esf', '#171412', [0, 0, F.husky || gato ? .015 : 0], [F.husky || gato ? .024 : .042, .042, .024], { semSombra: true }); peca(o, 'esf', '#FFFFFF', [.012, .016, .026], [.012, .012, .01], { semSombra: true }); olhos.push(o); }
  // orelhas
  const pe = gato || p.orelha === 'empe' || F.husky || F.juba || F.bull, orelhas = [];
  for (const x of [-1, 1]) { const o = grupo(cab, x * t * .68, t * .62, -.02);
    if (pe) { peca(o, 'cone', F.siames ? ponta : F.husky ? '#4b5563' : esc1, [0, .08, 0], [.09, .22, .055], { rot: [0, 0, -x * .18] }); peca(o, 'cone', '#F3B5B5', [0, .065, .025], [.05, .15, .04], { rot: [0, 0, -x * .18], semSombra: true }); }
    else if (F.fofo) { peca(o, 'esf', F.topete ? c2 : c1, [x * .07, -.1, .02], [.1, .17, .11]); }
    else { peca(o, 'esf', F.beagle ? '#8B5A2B' : F.rott ? preto : esc1, [x * .07, -.1, .02], [.05, F.beagle || F.longo ? .2 : .16, .1], { rot: [0, 0, x * .22] }); }
    orelhas.push(o); }
  if (gato) for (const x of [-1, 1]) for (const y of [-.05, -.08]) peca(cab, 'cil', '#e5e7eb', [x * .17, y, fz], [.004, .18, .004], { rot: [0, 0, Math.PI / 2 + x * .1], semSombra: true });
  peca(corpo, 'anel', p.meu ? '#FACC15' : '#EF4444', [0, y0 + (gato ? .16 : .2), comp * .74 + .07], [.15, .15, .2], { rot: [Math.PI / 2 - .5, 0, 0] });
  let halo = null; if (p.meu) { halo = peca(g, 'anel', '#FACC15', [0, .03, 0], [.75, .75, .3], { rot: [Math.PI / 2, 0, 0], semSombra: true, mat: { emissive: '#FACC15', emissiveIntensity: .7 } }); }
  K.juntaPorGrupo(g, new Set([lingua, halo]));
  return { g, corpo, pernas, rabo, cab, olhos, orelhas, lingua, halo, alt: (y0 + .75) * k };
}

// ── PESSOA: pele, cabelo e roupa a partir do emoji escolhido no painel ──
function fazPessoa3(K, q) {
  const { peca, grupo } = K, e = q.emoji || '🧑', tem = s => e.includes(s), semente = [...(q.nome || 'x')].reduce((a, c) => a + c.charCodeAt(0), 0);
  const pele = q.pele || ['#F6CFA9', '#E8B58A', '#C98B5E', '#8D5A3B', '#F2C49B'][semente % 5], medico = tem('⚕');
  const cab = tem('🦰') ? '#C2410C' : tem('👱') ? '#E9C46A' : tem('🎤') ? '#A855F7' : tem('🦳') ? null : tem('🧔') ? '#3b2a20' : ['#2b1d16', '#4a2f20', '#1c1917', '#6b4226'][semente % 4];
  const mulher = tem('👩') || tem('♀'), g = grupo(null), corpo = grupo(g), roupa = medico ? '#F8FAFC' : q.cor || '#60A5FA', calca = medico ? '#0F766E' : '#334155';
  const pernas = [-1, 1].map(x => { const pv = grupo(corpo, x * .12, .68, 0); pv.userData.f = x > 0 ? 0 : 1; peca(pv, 'cap', calca, [0, -.29, 0], [.095, .2, .095]); peca(pv, 'esf', '#F8FAFC', [0, -.62, .05], [.1, .065, .16]); return pv; });
  peca(corpo, 'cap', roupa, [0, .98, 0], [.235, .2, .17]);
  if (!medico && !q.tutor) { peca(corpo, 'cubo', '#FFFFFF', [0, .93, .15], [.3, .42, .06]); peca(corpo, 'esf', q.cor || '#60A5FA', [0, 1.02, .185], [.055, .055, .02], { semSombra: true }); }
  if (medico) { peca(corpo, 'cubo', q.cor || '#34D399', [0, 1.02, .165], [.05, .42, .03]); peca(corpo, 'anel', '#334155', [0, 1.2, .06], [.13, .13, .12], { rot: [1.1, 0, 0] }); }
  const bracos = [-1, 1].map(x => { const pv = grupo(corpo, x * .27, 1.18, 0); pv.userData.f = x > 0 ? 1 : 0; peca(pv, 'cap', roupa, [0, -.13, 0], [.068, .09, .068]); peca(pv, 'cap', pele, [0, -.34, 0], [.055, .08, .055]); peca(pv, 'esf', pele, [0, -.47, 0], [.07, .07, .07]); pv.rotation.z = x * .1; return pv; });
  const c = grupo(corpo, 0, 1.56, 0); peca(corpo, 'cil', pele, [0, 1.33, 0], [.075, .12, .075]);
  peca(c, 'esf', pele, [0, 0, 0], [.235, .25, .235]);
  if (cab) {
    peca(c, 'esf', cab, [0, .07, -.045], [.255, .235, .235]);
    if (tem('🦱')) for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; peca(c, 'esf', cab, [Math.cos(a) * .2, .13 + (i % 2) * .06, Math.sin(a) * .16 - .05], [.1, .1, .1]); }
    if (mulher && !tem('🦱')) { peca(c, 'cap', cab, [0, -.13, -.14], [.2, .14, .1]); if (semente % 2) peca(c, 'esf', cab, [0, .26, -.12], [.11, .11, .11]); }
  }
  if (tem('🧔')) peca(c, 'esf', cab, [0, -.12, .06], [.2, .14, .185]);
  const olhos = [-1, 1].map(x => { const o = grupo(c, x * .085, .015, .215); peca(o, 'esf', '#1c1917', [0, 0, 0], [.026, .034, .015], { semSombra: true }); return o; });
  peca(c, 'esf', pele, [0, -.035, .235], [.028, .028, .03], { semSombra: true });
  peca(c, 'arco', '#B4534A', [0, -.085, .205], [.055, .05, .08], { rot: [Math.PI, 0, 0], semSombra: true });
  if (q.motorista) { peca(c, 'cil', q.cor || '#FB923C', [0, .2, -.02], [.25, .12, .25]); peca(c, 'cubo', q.cor || '#FB923C', [0, .16, .24], [.3, .03, .2]); }
  const mao = grupo(bracos[1], 0, -.52, .06); K.juntaPorGrupo(g);
  return { g, corpo, pernas, bracos, cab: c, olhos, mao, alt: 2.0 };
}

// ── AGENTE DE IA: robô flutuante de tela no rosto ──
function fazRobo3(K, q) {
  const { peca, grupo } = K, g = grupo(null), corpo = grupo(g), cor = q.cor || '#22D3EE', luz = { emissive: cor, emissiveIntensity: .9 };
  peca(corpo, 'esf', '#F1F5F9', [0, .86, 0], [.27, .32, .23]); peca(corpo, 'anel', cor, [0, .8, 0], [.265, .23, .35], { rot: [Math.PI / 2, 0, 0], mat: luz }); peca(corpo, 'esf', cor, [0, .95, .205], [.06, .06, .03], { mat: luz, semSombra: true });
  const c = grupo(corpo, 0, 1.4, 0); peca(c, 'esf', '#F8FAFC', [0, 0, 0], [.34, .275, .27]); peca(c, 'esf', '#0F172A', [0, 0, .1], [.27, .19, .19]);
  const olhos = [-1, 1].map(x => { const o = grupo(c, x * .1, .02, .275); peca(o, 'esf', cor, [0, 0, 0], [.04, .058, .02], { mat: luz, semSombra: true }); return o; });
  peca(c, 'arco', cor, [0, -.06, .27], [.05, .04, .08], { rot: [Math.PI, 0, 0], mat: luz, semSombra: true });
  for (const x of [-1, 1]) peca(c, 'cil', cor, [x * .33, 0, 0], [.09, .07, .09], { rot: [0, 0, Math.PI / 2] });
  peca(c, 'cil', '#94A3B8', [0, .33, 0], [.012, .16, .012]); const antena = peca(c, 'esf', cor, [0, .43, 0], [.05, .05, .05], { mat: luz });
  const bracos = [-1, 1].map(x => { const pv = grupo(corpo, x * .3, 1.0, .02); peca(pv, 'cap', '#CBD5E1', [0, -.13, 0], [.055, .1, .055]); peca(pv, 'esf', cor, [0, -.3, 0], [.07, .07, .07]); pv.rotation.x = -1.1; return pv; });
  peca(g, 'cil', cor, [0, .42, 0], [.16, .02, .16], { mat: { ...luz, transparent: true, opacity: .45 }, semSombra: true });
  K.juntaPorGrupo(g, new Set([antena]));
  return { g, corpo, bracos, cab: c, olhos, antena, pernas: [], mao: grupo(bracos[1], 0, -.35, 0), alt: 1.95, robo: true };
}
function fazVan3(K, v) {
  const { peca, grupo } = K, g = grupo(null), cor = v.cor || '#14B8A6';
  peca(g, 'cubo', cor, [-.35, 1.05, 0], [3.1, 1.45, 1.6]); peca(g, 'cubo', '#FFFFFF', [-.35, .62, 0], [3.12, .3, 1.62]); peca(g, 'cubo', cor, [1.55, .78, 0], [.95, .9, 1.55]);
  peca(g, 'cubo', '#BAE6FD', [1.32, 1.42, 0], [.62, .55, 1.4], { rot: [0, 0, -.32], mat: { roughness: .15 } });
  for (const z of [-.81, .81]) { peca(g, 'cubo', '#BAE6FD', [.55, 1.35, z], [.75, .45, .03], { mat: { roughness: .15 } }); const s = K.emoji('🐾', .85); s.position.set(-.75, 1.2, z * 1.06); g.add(s); }
  const rodas = []; for (const x of [-1.25, 1.35]) for (const z of [-.75, .75]) { const r = grupo(g, x, .34, z); peca(r, 'cil', '#1f2937', [0, 0, 0], [.34, .22, .34], { rot: [Math.PI / 2, 0, 0] }); peca(r, 'cubo', '#CBD5E1', [0, 0, z > 0 ? .115 : -.115], [.32, .09, .02]); rodas.push(r); }
  K.juntaPorGrupo(g);
  for (const z of [-.5, .5]) peca(g, 'esf', '#FEF9C3', [2.02, .75, z], [.06, .13, .13], { mat: { emissive: '#FDE68A', emissiveIntensity: .8 } });
  return { g, rodas };
}

function Cena3D(raiz, opc = {}) {
  raiz.innerHTML = '<div class="c3"><canvas></canvas><div class="c3-rot"></div><div class="c3-bts"><button data-c="passeio" title="Câmera passeando">🎥</button><button data-c="geral" title="Ver tudo">🏢</button><button data-c="mais" title="Aproximar">＋</button><button data-c="menos" title="Afastar">－</button></div></div>';
  const caixa = raiz.firstChild, tela = caixa.querySelector('canvas'), camR = caixa.querySelector('.c3-rot');
  const ren = new THREE.WebGLRenderer({ canvas: tela, antialias: true, powerPreference: 'high-performance' });
  ren.outputEncoding = THREE.sRGBEncoding; ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFSoftShadowMap;
  let prop = Math.min(window.devicePixelRatio || 1, 1.75); ren.setPixelRatio(prop);
  const K = Pecas3(), { peca, grupo, emoji } = K, cena = new THREE.Scene(), cam = new THREE.PerspectiveCamera(34, 1.6, .5, 220);
  const orb = new THREE.OrbitControls(cam, tela); orb.enableDamping = true; orb.maxPolarAngle = 1.32; orb.minDistance = 7; orb.maxDistance = 95; orb.zoomSpeed = .8;
  const hemi = new THREE.HemisphereLight('#ffffff', '#cbbfa8', .72), sol = new THREE.DirectionalLight('#fff4df', .95); sol.position.set(-16, 30, 20); sol.castShadow = true;
  sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -.0006; sol.shadow.normalBias = .03; cena.add(hemi, sol, sol.target);
  // medidas do prédio
  const LX = 7.4, LZ = 7.8, CZ = 1.6, RUA = CZ + LZ, VIA = RUA + 4.1;
  let predio = null, chave = '', celas = [], porEst = {}, agentes = null, cafe = null, larg = 0, casa = null, S = null, vivo = true, modo = opc.meu ? 'meu' : opc.tv ? 'passeio' : 'geral', seguindo = null, foco = null, ultEv = null, noite = null;
  const pets = new Map(), gente = new Map(), vans = new Map(), extras = new Set(), fx = [], rot = new Set(), moveis = [];
  const rnd = (a, b) => a + Math.random() * (b - a), V = (x, z, y = 0) => ({ x, z, y });

  // ── letreiros e balões em HTML por cima do 3D (texto sempre nítido) ──
  function rotulo(classe, txt) { const d = document.createElement('div'); d.className = 'c3-l ' + classe; d.textContent = txt || ''; camR.appendChild(d); const r = { d, p: new THREE.Vector3(), on: true }; rot.add(r); return r; }
  const tiraRot = r => { if (r) { r.d.remove(); rot.delete(r); } };
  const v3 = new THREE.Vector3();
  function poeRotulos(w, h) {
    const dist = cam.position.distanceTo(orb.target), esc = Math.max(.8, Math.min(1.15, 34 / dist));
    for (const r of rot) {
      if (r.segue) { r.segue(r.p); } v3.copy(r.p).project(cam);
      const ok = r.on && v3.z < 1 && Math.abs(v3.x) < 1.15 && Math.abs(v3.y) < 1.15;
      if (ok !== r.vis) { r.vis = ok; r.d.style.display = ok ? '' : 'none'; }
      if (ok) r.d.style.transform = `translate(${((v3.x + 1) / 2 * w).toFixed(1)}px,${((1 - v3.y) / 2 * h).toFixed(1)}px) translate(-50%,-100%) scale(${esc.toFixed(2)})`;
    }
  }

  // ── PRÉDIO ──
  function planta(est) {
    const ent = est.filter(e => tipoSala3(e) === 'recep'), sai = est.filter(e => tipoSala3(e) === 'saida'), eta = est.filter(e => !ent.includes(e) && !sai.includes(e));
    const frente = [...ent, { extra: 'agentes', nome: 'Agentes de IA', emoji: '🤖', cor: '#22D3EE' }, { extra: 'cafe', nome: 'Café, reunião e estoque', emoji: '☕', cor: '#A16207' }, ...sai], fundo = [...eta];
    while (fundo.length > frente.length + 1) frente.splice(1, 0, fundo.pop());
    while (frente.length > fundo.length + 1) { const i = frente.findIndex(e => e.extra); if (i < 0) break; fundo.push(...frente.splice(i, 1)); }
    const n = Math.max(frente.length, fundo.length); while (frente.length < n) frente.push({ extra: 'jardim', nome: 'Parquinho', emoji: '🎾', cor: '#4ADE80' }); while (fundo.length < n) fundo.push({ extra: 'jardim', nome: 'Parquinho', emoji: '🎾', cor: '#4ADE80' });
    return { n, frente, fundo };
  }
  function monta(est) {
    const k = est.map(e => [e.id, e.nome, e.cor, e.emoji, e.tipo].join('~')).join('|') + S.conta.nome; if (k === chave) return false;
    chave = k; if (predio) { K.descarta(predio); cena.remove(predio); } celas.forEach(c => tiraRot(c.rot)); moveis.length = 0;
    predio = grupo(cena); celas = []; porEst = {}; const { n, frente, fundo } = planta(est); larg = n * LX; const x0 = -larg / 2 + LX / 2;
    const cor = S.conta.cor || '#14B8A6';
    // chão, calçada e rua
    const chao = (c, x, y, z, w, d, o = {}) => peca(predio, 'cubo', c, [x, y, z], [w, .1, d], { semSombra: true, recebe: true, ...o });
    chao('#A7D98B', 0, -.16, 0, 240, 240); chao('#E9E2D4', 0, -.05, 0, larg + .5, CZ * 2 + LZ * 2 + .5); chao('#F5EFE3', 0, -.03, 0, larg, CZ * 2);
    chao('#D6D3CC', -4, -.08, RUA + .95, larg + 36, 1.9); chao('#565C66', -4, -.1, VIA, 240, 4.2); for (let x = -90; x < 90; x += 4) chao('#F8FAFC', x, -.085, VIA, 1.7, .14);
    fundo.forEach((e, i) => sala(e, x0 + i * LX, -1)); frente.forEach((e, i) => sala(e, x0 + i * LX, 1));
    // letreiro da loja no fundo
    peca(predio, 'cubo', cor, [0, 4.75, -(CZ + LZ) - .02], [Math.min(larg * .5, 14), 1.2, .2]); for (const s of [-1, 1]) peca(predio, 'cubo', '#94A3B8', [s * Math.min(larg * .22, 6), 3.5, -(CZ + LZ) - .02], [.14, 1.6, .14]);
    const l = rotulo('c3-loja', (S.conta.mascote_emoji || '🐶') + ' ' + S.conta.nome); l.p.set(0, 4.42, -(CZ + LZ) + .15); celas.push({ rot: l, letreiro: true });
    // árvores e casa do tutor
    for (const [x, z] of [[-larg / 2 - 3, -6], [larg / 2 + 2.4, -5], [larg / 2 + 3, 3], [-larg / 2 - 2.6, -1], [larg / 2 + 2.2, 7]]) arvore(x, z);
    const cx = -larg / 2 - 5.6; casa = { x: cx, z: RUA - 3.1 };
    const h = grupo(predio, cx, 0, RUA - 3.7); peca(h, 'cubo', '#FDE8D0', [0, 1.1, 0], [4, 2.2, 3.2], { recebe: true }); peca(h, 'telhado', '#C2410C', [0, 2.9, 0], [3.3, 1.5, 2.75]); peca(h, 'cubo', '#92400E', [1.2, 3.1, -.5], [.4, 1.1, .4]);
    peca(h, 'cubo', '#92400E', [.6, .75, 1.62], [.8, 1.5, .08]); peca(h, 'cubo', '#BAE6FD', [-.95, 1.3, 1.62], [.95, .8, .06]); peca(predio, 'cubo', '#E7E5E4', [cx + .6, -.06, RUA - 1], [1, .1, 2.2], { semSombra: true, recebe: true });
    const rc = rotulo('c3-sala', '🏡 Casa do tutor'); rc.d.style.setProperty('--c', '#C2410C'); rc.p.set(cx, 3.9, RUA - 3.7); celas.push({ rot: rc, letreiro: true });
    // sombra cobre o prédio
    const q = larg / 2 + 10; Object.assign(sol.shadow.camera, { left: -q, right: q, top: 20, bottom: -20, near: 1, far: 80 }); sol.shadow.camera.updateProjectionMatrix();
    K.juntaTudo(predio, new Set(moveis.map(m => m.o)));
    return true;
  }
  function arvore(x, z) { const g = grupo(predio, x, 0, z); peca(g, 'cil', '#8B5A2B', [0, .7, 0], [.16, 1.4, .16]); for (const [a, b, c, t] of [[0, 2, 0, 1], [.55, 1.7, .2, .7], [-.5, 1.75, -.2, .72]]) peca(g, 'esf', '#5FAE57', [a, b, c], [t, t, t]); }
  function planta3(pai, x, z) { const g = grupo(pai, x, 0, z); peca(g, 'cil', '#C2410C', [0, .18, 0], [.17, .36, .17]); for (let i = 0; i < 5; i++) peca(g, 'esf', '#4ADE80', [Math.cos(i * 1.26) * .13, .6 + (i % 2) * .1, Math.sin(i * 1.26) * .13], [.08, .26, .08], { rot: [Math.sin(i * 1.26) * .5, 0, -Math.cos(i * 1.26) * .5] }); }
  function sala(e, x, lado) {
    const z = lado * (CZ + LZ / 2), tp = e.extra || tipoSala3(e), g = grupo(predio, x, 0, z), cor = e.cor || '#94A3B8';
    // zMesa: linha das mesas; zGente: atrás da mesa; zLivre: corredor interno por onde os pets andam
    const c = { e, tp, x, z, lado, cor, g, zMesa: z - .75, zGente: z - 1.75, zLivre: z + 1.0, porta: x + LX / 2 - .85, portaRua: x - LX / 2 + .9, nPostos: 1, movG: null };
    celas.push(c); if (e.id) porEst[e.id] = c; if (tp === 'agentes') agentes = c; if (tp === 'cafe') cafe = c;
    const jd = tp === 'jardim'; const base = new THREE.Color(jd ? '#8ED17B' : cor).lerp(new THREE.Color('#ffffff'), jd ? 0 : .72);
    peca(g, 'cubo', '#' + base.getHexString(), [0, 0, 0], [LX - .16, .08, LZ - .16], { semSombra: true, recebe: true });
    if (!jd) peca(g, 'cubo', '#' + base.clone().lerp(new THREE.Color(cor), .3).getHexString(), [-.35, .045, -.6], [LX - 2.6, .02, 2.9], { semSombra: true, recebe: true });
    const par = (px, pz, w, d, a, corP) => peca(g, 'cubo', corP || '#FBF8F2', [px, a / 2, pz], [w, a, d], { recebe: true }), T = .14, zf = -LZ / 2, zp = LZ / 2;
    if (lado < 0) { par(0, zf, LX, T, 2.9); peca(g, 'cubo', cor, [0, .5, zf + .09], [LX - .1, .9, .03], { semSombra: true }); par(-1.0, zp, LX - 2.0, T, .55, cor); }
    else { par(-1.0, zf, LX - 2.0, T, .8, cor); const rua = tp === 'recep' || tp === 'saida'; par(rua ? .9 : 0, zp, rua ? LX - 1.8 : LX, T, .5, cor);
      if (rua) { for (const dx of [-LX / 2 + .12, -LX / 2 + 1.75]) peca(g, 'cil', cor, [dx, 1.1, zp], [.07, 2.2, .07]); peca(g, 'cubo', cor, [-LX / 2 + .93, 2.25, zp], [1.8, .22, .5]); peca(g, 'cubo', '#94A3B8', [-LX / 2 + .93, .06, zp - .5], [1.2, .02, .6], { semSombra: true }); } }
    for (const l of [-1, 1]) { peca(g, 'cubo', '#DDF3FB', [l * LX / 2, .75, 0], [.06, 1.5, LZ], { semSombra: true, mat: { transparent: true, opacity: .32, roughness: .1 } }); peca(g, 'cubo', '#FBF8F2', [l * LX / 2, .12, 0], [.13, .24, LZ]); }
    c.rot = rotulo('c3-sala', `${e.emoji || ''} ${e.nome}`); c.rot.d.style.setProperty('--c', cor); c.rot.p.set(x - .4, lado < 0 ? 3.2 : 2.45, z - LZ / 2 + .1);
    decora(c);
  }
  function decora(c) {
    const g = c.g, e = -LX / 2, f = -LZ / 2;
    if (c.tp === 'agentes') { for (let i = 0; i < 6; i++) { const p = mesaIA(i), m = grupo(g, p.x - c.x, 0, p.z - c.z + .72); peca(m, 'cubo', '#E2E8F0', [0, .72, 0], [1.35, .07, .62]); for (const x of [-.6, .6]) peca(m, 'cubo', '#94A3B8', [x, .35, 0], [.06, .7, .5]);
        peca(m, 'cubo', '#0F172A', [0, .98, .14], [.68, .42, .04], { rot: [.12, 0, 0] }); peca(m, 'cubo', '#22D3EE', [0, .98, .115], [.6, .34, .01], { rot: [.12, 0, 0], semSombra: true, mat: { emissive: '#22D3EE', emissiveIntensity: .6 } }); }
      const h = grupo(g, 2.6, 0, -2.3); peca(h, 'cil', '#1E293B', [0, .2, 0], [.42, .4, .42]); const globo = peca(h, 'esf', '#67E8F9', [0, 1.1, 0], [.4, .4, .4], { semSombra: true, mat: { transparent: true, opacity: .4, emissive: '#22D3EE', emissiveIntensity: .6, wireframe: true } }); moveis.push({ o: globo, f: (o, t) => { o.rotation.y = t * .8; o.position.y = 1.1 + Math.sin(t * 2) * .06; } }); }
    else if (c.tp === 'cafe') { peca(g, 'cil', '#C58B55', [-1.2, .74, .5], [1.0, .08, 1.0]); peca(g, 'cil', '#7C4A21', [-1.2, .36, .5], [.12, .72, .12]);
      for (const a of [0, 1.57, 3.14, 4.71]) peca(g, 'cil', '#F59E0B', [-1.2 + Math.cos(a) * 1.45, .24, .5 + Math.sin(a) * 1.45], [.26, .48, .26]);
      peca(g, 'cubo', '#7C4A21', [-1.6, .5, f + .6], [2.6, 1, .6]); peca(g, 'cubo', '#374151', [-2.3, 1.3, f + .6], [.55, .6, .45]); peca(g, 'cubo', '#EF4444', [-2.3, 1.42, f + .84], [.3, .1, .03]); peca(g, 'cil', '#FFFFFF', [-1.5, 1.08, f + .6], [.09, .16, .09]);
      const s = grupo(g, 1.5, 0, f + .5); for (const y of [.15, .85, 1.55]) { peca(s, 'cubo', '#94A3B8', [0, y, 0], [2, .06, .6]); for (let i = 0; i < 4; i++) peca(s, 'cubo', ['#FBBF24', '#38BDF8', '#F472B6', '#D6A46B'][(i + Math.round(y * 3)) % 4], [-.72 + i * .48, y + .24, 0], [.36, .4, .4]); } }
    else if (c.tp === 'jardim') { const t = peca(g, 'cil', '#F472B6', [-1.5, .55, -.9], [.55, 1.8, .55], { rot: [0, 0, Math.PI / 2] }); peca(g, 'cil', '#1f2937', [-1.5, .55, -.9], [.44, 1.83, .44], { rot: [0, 0, Math.PI / 2], semSombra: true }); for (const x of [.6, 2.2]) peca(g, 'cil', '#F59E0B', [x, .4, .6], [.05, .8, .05]); peca(g, 'cil', '#EF4444', [1.4, .5, .6], [.04, 1.6, .04], { rot: [0, 0, Math.PI / 2] }); const b = peca(g, 'esf', '#FACC15', [0, .2, 1.8], [.18, .18, .18]); moveis.push({ o: b, f: (o, s) => { o.position.y = .2 + Math.abs(Math.sin(s * 2.4)) * .5; } }); }
    else {
      planta3(g, LX / 2 - .5, f + .5);
      if (c.lado < 0) { // parede do fundo com quadros
        peca(g, 'cubo', '#FFFFFF', [-1.9, 1.95, f + .12], [1, .75, .05]); peca(g, 'cubo', c.cor, [-1.9, 1.95, f + .15], [.84, .6, .02], { semSombra: true }); const q = emoji('🐾', .5); q.position.set(-1.9, 1.95, f + .24); g.add(q); }
      if (c.tp === 'recep') { peca(g, 'cubo', '#F59E0B', [.55, .3, 2.75], [2.2, .42, .55]); peca(g, 'cubo', '#D97706', [.55, .62, 2.98], [2.2, .5, .14]); }
      if (c.tp === 'saida') { for (const x of [-.3, 1.5]) { peca(g, 'cil', '#86EFAC', [x, .1, .6], [.62, .14, .5]); peca(g, 'cil', '#DCFCE7', [x, .16, .6], [.46, .1, .36]); } const s = emoji('💚', .8); s.position.set(-LX / 2 + .93, 2.8, LZ / 2); g.add(s); moveis.push({ o: s, f: (o, t) => { const k = .8 + Math.sin(t * 3) * .1; o.scale.set(k, k, 1); } }); }
      if (c.tp === 'vet') { peca(g, 'cubo', '#F8FAFC', [1.4, 1.9, f + .2], [1.2, 1, .3]); peca(g, 'cubo', '#EF4444', [1.4, 1.9, f + .37], [.12, .5, .03], { semSombra: true }); peca(g, 'cubo', '#EF4444', [1.4, 1.9, f + .37], [.5, .12, .03], { semSombra: true }); }
      if (c.tp === 'perfume' && c.lado < 0) { peca(g, 'cil', '#BAE6FD', [1.2, 1.9, f + .15], [.6, .05, .6], { rot: [Math.PI / 2, 0, 0], mat: { roughness: .05, metalness: .4 } }); peca(g, 'anel', '#FB7185', [1.2, 1.9, f + .17], [.62, .62, .5]); }
    }
  }
  const posto = (c, i) => { const n = c.nPostos, ini = c.x - LX / 2 + 1.75, fim = c.x + LX / 2 - 1.85; return n === 1 ? (ini + fim) / 2 : ini + .35 + (fim - ini - .7) * i / (n - 1); };
  const ALT = { banho: .3, seca: .86, tosa: .86, vet: .9, perfume: .86, outro: .8, recep: 0, saida: 0 };
  function mesas(c, n) { // uma mesa/banheira por pessoa da sala
    if (c.movG && c.nPostos === n) return; c.nPostos = n; if (c.movG) { K.descarta(c.movG); c.g.remove(c.movG); } for (let i = moveis.length - 1; i >= 0; i--) if (moveis[i].c === c) moveis.splice(i, 1);
    c.movG = grupo(c.g); if (c.tp === 'saida' || c.e.extra) return;
    for (let i = 0; i < n; i++) { const m = grupo(c.movG, posto(c, i) - c.x, 0, c.zMesa - c.z), w = n > 1 ? 1.45 : 1.8;
      if (c.tp === 'recep') { peca(m, 'cubo', '#FDE9C8', [0, .5, 0], [w, 1, .55]); peca(m, 'cubo', c.cor, [0, 1.03, 0], [w + .16, .08, .7]); peca(m, 'cubo', '#1E293B', [.35, 1.32, -.05], [.55, .38, .05]); const s = emoji('🛎️', .32); s.position.set(-.45, 1.25, .1); m.add(s); const q = emoji('🐾', .5); q.position.set(0, .55, .33); m.add(q); }
      else if (c.tp === 'banho') { peca(m, 'cubo', '#F8FAFC', [0, .35, .48], [w, .6, .1]); peca(m, 'cubo', '#F8FAFC', [0, .35, -.48], [w, .6, .1]); for (const s of [-1, 1]) peca(m, 'cubo', '#F8FAFC', [s * w / 2, .35, 0], [.1, .6, 1.05]); peca(m, 'cubo', '#7DD3FC', [0, .4, 0], [w - .1, .06, .9], { semSombra: true, mat: { transparent: true, opacity: .8, roughness: .1 } });
        peca(m, 'cil', '#94A3B8', [w / 2 - .1, 1.1, -.42], [.035, 1.5, .035]); peca(m, 'cil', '#CBD5E1', [w / 2 - .35, 1.82, -.35], [.16, .06, .16]);
        for (let b = 0; b < 7; b++) { const o = peca(m, 'esf', '#FFFFFF', [rnd(-w / 2 + .15, w / 2 - .15), .48, rnd(-.35, .35)], [.1, .1, .1], { semSombra: true, mat: { transparent: true, opacity: .85 } }), d = Math.random() * 3; moveis.push({ o, c, f: (x, t) => { const q = ((t * .45 + d) % 1.6); x.position.y = .46 + q * .75; const k = .06 + .07 * Math.sin(q / 1.6 * Math.PI); x.scale.setScalar(k); } }); } }
      else { const topo = { seca: '#C4B5FD', tosa: '#F9A8D4', vet: '#CBD5E1', perfume: '#FDA4AF', outro: '#D1D5DB' }[c.tp] || '#D1D5DB', a = ALT[c.tp] - .08;
        peca(m, 'cubo', topo, [0, a, 0], [w, .1, .85], { recebe: true }); if (c.tp === 'tosa') { peca(m, 'cil', '#9CA3AF', [0, a / 2, 0], [.09, a, .09]); peca(m, 'cil', '#6B7280', [0, .05, 0], [.45, .08, .32]); peca(m, 'cil', '#9CA3AF', [w / 2 - .1, a + .6, -.3], [.025, 1.2, .025]); peca(m, 'cubo', '#9CA3AF', [w / 2 - .35, a + 1.2, -.3], [.55, .04, .04]); }
        else for (const x of [-1, 1]) for (const z of [-1, 1]) peca(m, 'cubo', '#94A3B8', [x * (w / 2 - .1), a / 2, z * .33], [.07, a, .07]);
        if (c.tp === 'seca') { peca(m, 'cil', '#7C3AED', [w / 2 + .1, .7, -.3], [.03, 1.4, .03]); peca(m, 'cil', '#A78BFA', [w / 2 - .05, 1.45, -.2], [.17, .42, .17], { rot: [0, 0, 1.1] }); for (let b = 0; b < 3; b++) { const o = peca(m, 'cap', '#E0F2FE', [0, 1.3, -.1 + b * .12], [.02, .1, .02], { rot: [0, 0, Math.PI / 2], semSombra: true, mat: { transparent: true, opacity: .75 } }); moveis.push({ o, c, f: (x, t) => { const q = (t * 1.6 + b * .33) % 1; x.position.x = w / 2 - .3 - q * .9; x.position.y = 1.32 - b * .07 - q * .15; } }); } }
        if (c.tp === 'perfume') for (const [x, k] of [[-.6, '#F472B6'], [-.42, '#A78BFA'], [.6, '#FBBF24']]) { peca(m, 'cil', k, [x, a + .17, -.3], [.06, .24, .06]); peca(m, 'esf', '#FFFFFF', [x, a + .32, -.3], [.045, .045, .045]); }
        if (c.tp === 'vet') { peca(m, 'cubo', '#34D399', [-w / 2 + .2, a + .12, -.28], [.26, .16, .2]); } }
    }
    K.juntaTudo(c.movG, new Set(moveis.map(m => m.o)));
  }
  const mesaIA = i => ({ x: agentes.x - 2.35 + (i % 3) * 1.75, z: agentes.z - 2.0 + Math.floor(i / 3) * 2.5 });
  const assento = i => { const a = [3.14, 0, 1.57, 4.71, .8, 2.3][i % 6]; return V(cafe.x - 1.2 + Math.cos(a) * 1.45, cafe.z + .5 + Math.sin(a) * 1.45); };
  const recep = () => celas.find(c => c.tp === 'recep') || celas.find(c => c.lado > 0), saida = () => celas.find(c => c.tp === 'saida' && c.lado > 0) || recep();
  const vagaVan = i => ({ x: recep().portaRua + 3.2 + i * 5, z: VIA - 1.0 }), paradaCasa = i => ({ x: casa.x + 1.2 - i * .6, z: VIA - 1.0 });

  // ── caminhos: sala → porta → corredor → porta → sala (ou rua) ──
  function caminho(a, dest, celDe, celPara, pet) {
    const p = [];
    if (celDe === celPara) { if (celDe && pet && a.y > .1) p.push(V(a.x, celDe.zLivre)); p.push(dest); return p; }
    if (celDe) { if (pet) p.push(V(a.x, celDe.zLivre)); if (!celPara) { const s = celDe.lado > 0 && (celDe.tp === 'recep' || celDe.tp === 'saida') ? celDe : null; if (s) { p.push(V(s.portaRua, s.zLivre), V(s.portaRua, RUA + .9), dest); return p; } }
      p.push(V(celDe.porta, pet ? celDe.zLivre : a.z), V(celDe.porta, 0)); }
    if (!celPara) { const s = saida(); p.push(V(s.porta, 0), V(s.porta, s.zLivre), V(s.portaRua, s.zLivre), V(s.portaRua, RUA + .9), dest); return p; }
    if (!celDe) { const r = recep(); p.push(V(r.portaRua, RUA + .9), V(r.portaRua, r.zLivre)); if (r === celPara) { p.push(dest); return p; } p.push(V(r.porta, r.zLivre), V(r.porta, 0)); }
    p.push(V(celPara.porta, 0), V(celPara.porta, pet ? celPara.zLivre : dest.z)); if (pet) p.push(V(dest.x, celPara.zLivre)); p.push(dest); return p;
  }
  function vai(o, dest, cel, vel, fim) { const k = [dest.x.toFixed(1), dest.z.toFixed(1), (dest.y || 0).toFixed(1), cel ? cel.x + '/' + cel.lado : 'rua'].join(); if (o.alvoK === k) { if (fim && !o.pts.length) fim(); return; }
    o.alvoK = k; o.pts = caminho(o.g.position, dest, o.cel, cel, o.pet); o.cel = cel; o.vel = vel || (o.pet ? 1.9 : 2.1); o.fim = fim || null; o.olha = dest.r; }
  function poe(o, dest, cel) { o.g.position.set(dest.x, dest.y || 0, dest.z); o.pts = []; o.cel = cel; o.alvoK = ''; if (dest.r != null) o.g.rotation.y = dest.r; }
  function anda(o, dt) {
    if (!o.pts.length) { if (o.olha != null) gira(o, o.olha, dt); o.passo = Math.max(0, (o.passo || 0) - dt * 5); return false; }
    const g = o.g.position, d = o.pts[0], dx = d.x - g.x, dz = d.z - g.z, r = Math.hypot(dx, dz), q = o.vel * dt * (o.pts.length > 4 ? 1.35 : 1); o.passo = Math.min(1, (o.passo || 0) + dt * 5);
    const y = d.y || 0; g.y += ((r < 1.1 ? y : 0) - g.y) * Math.min(1, dt * 7);
    if (r <= q) { g.x = d.x; g.z = d.z; o.pts.shift(); if (!o.pts.length) { g.y = y; const f = o.fim; o.fim = null; if (f) f(); } } else { g.x += dx / r * q; g.z += dz / r * q; gira(o, Math.atan2(dx, dz), dt * 1.6); }
    return true;
  }
  function gira(o, a, dt) { let d = a - o.g.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); o.g.rotation.y += d * Math.min(1, dt * 7); }

  // ── efeitos ──
  function sobe(txt, x, y, z, n = 1, tam = .55, esp = .5) { for (let i = 0; i < n && fx.length < 90; i++) { const s = emoji(txt, tam); s.position.set(x + rnd(-esp, esp), y + rnd(0, .3), z + rnd(-esp, esp) * .6); cena.add(s); fx.push({ s, t: -i * .16, d: 1.9, vx: rnd(-.25, .25), vy: rnd(.6, 1) }); } }
  function confete(x, y, z) { for (let i = 0; i < 26 && fx.length < 120; i++) { const m = peca(cena, 'cubo', ['#F472B6', '#38BDF8', '#FACC15', '#4ADE80', '#A78BFA'][i % 5], [x, y, z], [.09, .09, .02], { semSombra: true }); fx.push({ s: m, t: 0, d: 2, vx: rnd(-1.6, 1.6), vz: rnd(-1.2, 1.2), vy: rnd(2.4, 4.2), g: 5, malha: true }); } }
  function voa(txt, de, paraQuem, ao) { const s = emoji(txt, .6); s.position.copy(de); cena.add(s); fx.push({ s, t: 0, d: 1.5, de: de.clone(), para: paraQuem, ao }); }
  function tickFx(dt) { for (let i = fx.length - 1; i >= 0; i--) { const f = fx[i]; f.t += dt; f.s.visible = f.t >= 0; if (f.t < 0) continue; const q = f.t / f.d;
      if (q >= 1) { cena.remove(f.s); if (f.s.isSprite) f.s.material.dispose(); fx.splice(i, 1); if (f.ao) f.ao(); continue; }
      if (f.para) { const a = f.para(); f.s.position.lerpVectors(f.de, a, q); f.s.position.y += Math.sin(q * Math.PI) * 2.6; }
      else { if (f.g) f.vy -= f.g * dt; f.s.position.x += (f.vx || 0) * dt; f.s.position.z += (f.vz || 0) * dt; f.s.position.y = Math.max(.05, f.s.position.y + f.vy * dt); if (f.malha) { f.s.rotation.x += dt * 9; f.s.rotation.y += dt * 7; } else f.s.material.opacity = q > .6 ? (1 - q) / .4 : 1; } } }
  function fala(o, txt, seg = 5, cls = '') { if (!o || !txt) return; if (!o.bal) { o.bal = rotulo('c3-bal'); o.bal.segue = p => { p.copy(o.g.position); p.y += o.alt + (o.pet ? .42 : .4); }; } o.bal.d.className = 'c3-l c3-bal ' + cls; o.bal.d.textContent = txt; o.bal.on = true; o.balAte = T + seg; }

  // ── atores ──
  let T = 0;
  function criaPet(p) { const o = fazPet3(K, p); Object.assign(o, { id: p.id, pet: true, d: p, pts: [], cel: null, passo: 0, fase: '', f0: Math.random() * 9 }); o.g.userData.ator = o; cena.add(o.g);
    o.nome = rotulo('c3-pet' + (p.meu ? ' meu' : ''), p.nome); o.nome.segue = v => { v.copy(o.g.position); v.y += o.alt; }; pets.set(p.id, o); return o; }
  function criaGente(q) { const o = q.tipo === 'ia' ? fazRobo3(K, q) : fazPessoa3(K, q); Object.assign(o, { id: q.id, q, pts: [], cel: null, passo: 0, f0: Math.random() * 9 }); o.g.userData.ator = o; cena.add(o.g);
    o.nome = rotulo('c3-eq' + (q.tipo === 'ia' ? ' ia' : ''), q.nome); o.nome.d.style.setProperty('--c', q.cor || '#60A5FA'); o.nome.segue = v => { v.copy(o.g.position); v.y += o.alt; }; gente.set(q.id, o); return o; }
  function tira(o, mapa) { K.descarta(o.g); cena.remove(o.g); tiraRot(o.nome); tiraRot(o.bal); if (mapa) mapa.delete(o.id); if (seguindo === o) { seguindo = null; if (modo === 'seguir') modo = opc.tv ? 'passeio' : 'geral'; } }
  function ferramenta(o, txt) { if (o.ferr === txt) return; o.ferr = txt; while (o.mao.children.length) o.mao.remove(o.mao.children[0]); if (txt) { const s = emoji(txt, .46); s.position.set(0, -.05, .1); o.mao.add(s); } }
  // tutor de passagem: vem com o pet ou vem buscar
  function tutorVem(pet, busca) {
    if (extras.size > 5) return; const cores = ['#F97316', '#0EA5E9', '#A855F7', '#22C55E', '#E11D48', '#EAB308'], o = fazPessoa3(K, { nome: pet.d.nome + pet.id, emoji: ['👩', '👨', '👩‍🦱', '🧔', '👱‍♀️'][pet.id % 5], cor: cores[pet.id % 6], tutor: true });
    Object.assign(o, { pts: [], passo: 0, f0: Math.random() * 9, cel: null }); cena.add(o.g); extras.add(o); o.nome = rotulo('c3-eq tutor', 'Tutor'); o.nome.segue = v => { v.copy(o.g.position); v.y += o.alt; };
    const fim = () => { tira(o); extras.delete(o); }, longe = V(recep().portaRua + 13, RUA + .9);
    if (busca) { const s = saida(); poe(o, V(s.portaRua + 9, RUA + .9), null); vai(o, V(s.portaRua, s.zLivre + .6, 0), s, 2.6, () => { fala(o, 'Que lindo! 😍', 3); sobe('💚', o.g.position.x, 1.6, o.g.position.z, 4);
        setTimeout(() => { if (!vivo) return; if (pets.has(pet.id)) { vai(pet, V(s.portaRua + 13, RUA + 1.3), null, 2, () => { pet.g.visible = false; pet.nome.on = false; }); } vai(o, V(s.portaRua + 13.8, RUA + .7), null, 2, fim); }, 2600); }); }
    else { const r = recep(); poe(o, V(longe.x, longe.z), null); vai(o, V(r.portaRua + 1, r.zLivre + 1.2), r, 2.4, () => { fala(o, 'Volto já, ' + pet.d.nome + '! 💕', 3); setTimeout(() => vivo && vai(o, longe, null, 2.4, fim), 3000); }); }
  }

  // ── lugar de cada pet na sala ──
  const humanosDe = c => (S.equipe || []).filter(q => q.tipo !== 'ia' && !q.motorista && q.status !== 'fora' && c.e.id && q.estacao_id === c.e.id);
  function lugarPet(p) {
    const c = porEst[p.estacao_id] || recep(), hs = humanosDe(c), aqui = S.pets.filter(x => naLoja(x) && x.estacao_id === p.estacao_id);
    const donoDoPosto = i => aqui.find(x => x.responsavel_id && hs[i] && x.responsavel_id === hs[i].id);
    if (!['recep', 'saida'].includes(c.tp)) for (let i = 0; i < c.nPostos; i++) if ((donoDoPosto(i) || (!hs.length && aqui[i])) === p) return { c, d: { ...V(posto(c, i), c.zMesa, ALT[c.tp]), r: i % 2 ? -.9 : .9 }, mesa: i };
    const fila = aqui.filter(x => { for (let i = 0; i < c.nPostos; i++) if (!['recep', 'saida'].includes(c.tp) && (donoDoPosto(i) || (!hs.length && aqui[i])) === x) return false; return true; }), i = Math.max(0, fila.indexOf(p));
    return { c, d: { ...V(c.x - LX / 2 + 1.9 + (i % 4) * 1.12, c.zLivre + (c.tp === 'saida' ? -.45 : .1) + Math.floor(i / 4) * .95 + (i % 2) * .22), r: (i % 3 - 1) * .5 }, mesa: -1 };
  }
  const naLoja = p => p.status !== 'entregue' && !['aguardando_coleta', 'coletando', 'em_rota_entrega'].includes(p.logistica);
  const fase = p => p.status === 'entregue' ? (p.leva_traz ? 'casa_fim' : 'embora') : { aguardando_coleta: 'casa', coletando: 'van_casa', em_rota_entrega: 'van_loja' }[p.logistica] || 'loja';
  const vanDe = p => vans.get(p.van_id) || [...vans.values()].find(v => v.d.atendimento === p.id) || [...vans.values()][0];
  const lugarCasa = o => V(casa.x - 1.1 + (o.id % 4) * .8, RUA + .75 + (o.id % 2) * .35);
  function movePet(o, inicio) {
    const p = o.d, f = fase(p), mudou = f !== o.fase; o.fase = f;
    if (f === 'loja') {
      const l = lugarPet(p); o.mesa = l.mesa; o.sala = l.c; if (inicio) { poe(o, l.d, l.c); o.alvoK = ''; vai(o, l.d, l.c); return; }
      if (o.naVan) return; if (o.ocupado > T) return;
      const troca = o.cel && o.cel !== l.c && !mudou; if (mudou && !o.cel && !p.leva_traz) { poe(o, V(recep().portaRua + 12.4, RUA + 1.4), null); tutorVem(o, false); }
      if (troca && o.resp) { const h = gente.get(o.resp); if (h && !h.robo && !h.tarefa) h.tarefa = { ate: T + 7, d: { ...V(l.c.porta - .3, l.c.lado * .4), r: 0 }, c: null, corredor: true }; }
      vai(o, l.d, l.c); o.resp = p.responsavel_id;
    } else if (f === 'casa') { const d = lugarCasa(o); if (inicio || !o.cel) { if (inicio || mudou) { poe(o, d, null); o.g.visible = true; } } }
    else if (inicio && (f === 'van_casa' || f === 'van_loja')) { o.naVan = true; o.g.visible = false; o.nome.on = false; }
    else if (f === 'embora' && mudou) { if (inicio) { o.g.visible = false; o.nome.on = false; } else tutorVem(o, true); }
    else if (f === 'casa_fim' && inicio) { poe(o, lugarCasa(o), null); }
  }
  // entra e sai da van (a cada quadro)
  function tickVanPet(o) {
    if (o.fase === 'van_casa' || o.fase === 'van_loja') { if (o.naVan) return; const v = vanDe(o.d); if (!v) return; const lug = o.fase === 'van_casa' ? 'casa' : 'loja';
      if (v.em === lug) vai(o, V(v.g.position.x - 1, v.g.position.z - 1.3), null, 2.4, () => { o.naVan = true; o.g.visible = false; o.nome.on = false; sobe('🐾', v.g.position.x, 1.8, v.g.position.z, 2); });
      else if (o.fase === 'van_loja' && v.em !== 'loja') { o.naVan = true; o.g.visible = false; o.nome.on = false; } return; }
    if (o.fase === 'loja' && !o.naVan && !o.cel && o.d.leva_traz && !o.pts.length) { o.naVan = true; o.g.visible = false; o.nome.on = false; o.vanT = T; }
    if (o.naVan && (o.fase === 'loja' || o.fase === 'casa_fim')) { o.vanT = o.vanT || T; const v = vanDe(o.d), lug = o.fase === 'loja' ? 'loja' : 'casa';
      if (!v || v.em === lug || T - o.vanT > 16) { const b = v && v.em === lug ? v.g.position : { ...(lug === 'loja' ? vagaVan(0) : paradaCasa(0)) }; o.naVan = false; o.vanT = 0; poe(o, V(b.x - 1, b.z - 1.3), null); o.g.visible = true; o.nome.on = true;
        if (lug === 'casa') vai(o, lugarCasa(o), null, 2, () => { sobe('💚', o.g.position.x, 1.2, o.g.position.z, 6); fala(o, o.d.nome + ' em casa!', 5); }); else { const l = lugarPet(o.d); vai(o, l.d, l.c); } } }
  }
  function moveVan(o, dt, i) {
    const v = o.d, espera = v.status === 'entrega' && [...pets.values()].some(p => p.d.id === v.atendimento && !p.naVan) && T - o.st0 < 14, saindo = T - o.st0 < 1.6;
    const leva = [...pets.values()].some(p => p.naVan && p.fase === 'casa_fim'), lug = !leva && (v.status === 'parada' || espera || saindo && o.em === 'loja') ? 'loja' : 'casa', a = lug === 'loja' ? vagaVan(i) : paradaCasa(i), g = o.g.position, dx = a.x - g.x;
    if (Math.abs(dx) < .06) { o.em = lug; o.v = 0; return; } o.em = ''; const alvo = Math.min(9, Math.abs(dx) * 1.6 + .5); o.v += (alvo - o.v) * Math.min(1, dt * 2.2); const p = Math.sign(dx) * Math.min(Math.abs(dx), o.v * dt); g.x += p;
    let r = (dx > 0 ? 0 : Math.PI) - o.g.rotation.y; o.g.rotation.y += Math.atan2(Math.sin(r), Math.cos(r)) * Math.min(1, dt * 5); o.rodas.forEach(w => w.rotation.z -= Math.abs(p) / .34); g.y = Math.abs(Math.sin(T * 14)) * .025; }

  // ── gente: tarefa (evento) > pausa > atender o pet > posto ──
  function moveGente(o, inicio) {
    const q = o.q; if (o.robo) { if (inicio || !o.cel) { const i = o.ordem, m = mesaIA(i % 6); poe(o, { ...V(m.x, m.z), r: 0 }, agentes); } return; }
    const fora = q.status === 'fora'; let some = fora, d, c;
    if (q.motorista) { const v = [...vans.values()].find(v => v.d.motorista === q.id && v.d.status !== 'parada'), b = [...vans.values()][0]; const vg = vagaVan(0); some = some || !!v && !(v.em === 'loja' && T - v.st0 < 1.6); d = { ...V(vg.x + 1.4, RUA + .95), r: 0 }; c = null;
      if (v) { d = V(v.g.position.x + 1.3, v.g.position.z - 1.2); if (some && !o.sumido) sobe('🚐', o.g.position.x, 2, o.g.position.z, 1); } else if (o.sumido && b && b.em !== 'loja') some = true; }
    else if (o.tarefa && o.tarefa.ate > T) { d = o.tarefa.d; c = o.tarefa.corredor ? o.cel : o.tarefa.c; }
    else { o.tarefa = null; const e = porEst[q.estacao_id], livres = [...gente.values()].filter(x => !x.robo && !x.q.motorista); if (q.status === 'pausa' || !e) { d = { ...assento(livres.indexOf(o)), r: null }; c = cafe; d.r = Math.atan2(cafe.x - 1.2 - d.x, cafe.z + .5 - d.z); }
      else { const hs = humanosDe(e), i = Math.max(0, hs.indexOf(q)); d = { ...V(posto(e, Math.min(i, e.nPostos - 1)) + (i >= e.nPostos ? .6 : 0), e.tp === 'saida' ? e.z - 1.1 : e.zGente), r: 0 }; c = e; } }
    if (some !== !!o.sumido) { o.sumido = some; o.g.visible = !some; o.nome.on = !some; if (!some && q.motorista) poe(o, d, null); }
    if (some) return; if (inicio) poe(o, d, c); else if (o.tarefa && o.tarefa.corredor) { if (o.tarefa.k !== 1) { o.tarefa.k = 1; o.alvoK = 'corr'; o.pts = [V(o.cel ? o.cel.porta : o.g.position.x, o.g.position.z), V(o.cel ? o.cel.porta : o.g.position.x, 0), V(d.x, d.z)]; o.cel = celas.find(x => x.porta && Math.abs(x.porta - .3 - d.x) < .01 && Math.sign(d.z) === x.lado) || o.cel; } } else vai(o, d, c, 0, o.tarefa && o.tarefa.fim);
  }

  // ── EVENTOS → interações animadas ──
  const cabeca = o => new THREE.Vector3(o.g.position.x, o.g.position.y + o.alt, o.g.position.z);
  function evento(e) {
    const p = pets.get(e.atendimento), h = gente.get(e.equipe), c = porEst[e.estacao], g = h && !h.robo && !h.sumido ? h : null, livre = () => [...gente.values()].find(x => !x.robo && !x.q.motorista && !x.tarefa && !x.sumido && x.q.status === 'livre');
    foco = { t: T, o: p && p.g.visible ? p : h || null, c };
    if (e.tipo === 'ia' || e.tipo === 'ia_ligacao') { if (!h) return; fala(h, e.texto, 7, 'ia'); h.agita = T + 3; if (e.tipo === 'ia_ligacao') { sobe('📞', h.g.position.x, 2, h.g.position.z, 3, .5, .3); return; }
      const fora = /tutor|whats|agend|cobr|avali|ofere|respond/i.test(e.texto) || !p; const ic = /📸|foto/.test(e.texto) ? '📸' : /💳|pix/i.test(e.texto) ? '💳' : /📅|agend/i.test(e.texto) ? '📅' : '💬';
      voa(ic, cabeca(h), fora ? () => new THREE.Vector3(casa.x + .5, 2.4, casa.z + 1.6) : () => cabeca(p), () => { if (!vivo) return; if (fora) sobe('📱', casa.x + .5, 2.4, casa.z + 1.6, 1); else sobe('✨', p.g.position.x, p.alt, p.g.position.z, 2); }); }
    else if (e.tipo === 'carinho' && p && p.g.visible && !p.naVan) { const faz = () => { sobe('💕', p.g.position.x, p.g.position.y + .9, p.g.position.z, 6); p.feliz = T + 5; };
      if (g && p.mesa < 0) { g.tarefa = { ate: T + 8, carinho: true, c: p.cel, d: { ...V(p.g.position.x + .62, p.g.position.z - .25), r: -1.4 }, fim: faz }; moveGente(g); } else { if (g) g.agita = T + 4; faz(); } }
    else if (e.tipo === 'latido' && p) { p.pula = T + 2; p.feliz = T + 4; fala(p, p.d.especie === 'gato' ? 'Miau!' : 'Au au!', 3, 'som'); }
    else if (e.tipo === 'brincadeira' && p && p.g.visible && !p.naVan) { p.feliz = T + 9; if (p.mesa < 0) { p.ocupado = T + 9; p.brinca = { t0: T, x: p.g.position.x, z: p.g.position.z }; if (!p.bola) { p.bola = peca(cena, 'esf', '#FACC15', [0, .15, 0], [.15, .15, .15]); } } sobe('🎾', p.g.position.x, 1, p.g.position.z, 2); }
    else if (e.tipo === 'limpeza' && c) { const w = g || livre(); if (w) { w.tarefa = { ate: T + 11, limpa: true, c, d: { ...V(c.x - .6, c.zLivre + .7), r: 0 } }; moveGente(w); } setTimeout(() => vivo && sobe('🫧', c.x - .3, .4, c.zLivre + .6, 9, .42, 1.6), 3500); }
    else if (e.tipo === 'reuniao') { let i = 0; for (const x of gente.values()) if (!x.robo && !x.q.motorista && !x.sumido && x.q.status !== 'ocupado' && i < 4) { const d = assento(i++); x.tarefa = { ate: T + 16, c: cafe, d: { ...d, r: Math.atan2(cafe.x - 1.2 - d.x, cafe.z + .5 - d.z) } }; moveGente(x); } sobe('👥', cafe.x - 1.2, 2, cafe.z + .5, 2, .8); if (h) fala(h, e.texto, 7, 'ia'); }
    else if (e.tipo === 'estoque') { const w = g || livre(), r = recep(); if (w) { const cx = w.caixa = grupo(w.corpo, 0, 1.0, .42); peca(cx, 'cubo', '#D6A46B', [0, 0, 0], [.55, .42, .42]); peca(cx, 'cubo', '#F5E1C3', [0, .01, 0], [.1, .43, .43]); poe(w, V(r.portaRua, RUA + .9), null); w.tarefa = { ate: T + 14, caixa: true, c: cafe, d: { ...V(cafe.x + 1.5, cafe.z - LZ / 2 + 1.35), r: Math.PI }, fim: () => { if (w.caixa) { w.corpo.remove(w.caixa); w.caixa = null; } sobe('📦', w.g.position.x, 1.8, w.g.position.z, 3); } }; moveGente(w); } }
    else if (e.tipo === 'pagamento' || e.tipo === 'checkin') { const r = e.tipo === 'checkin' ? c || recep() : recep(), ic = e.tipo === 'checkin' ? '🛎️' : /pix/i.test(e.texto) ? '💠' : /dinheiro/i.test(e.texto) ? '💵' : '💳'; sobe(ic, r.x - .2, 1.6, r.zMesa, 3, .6, .4); if (g) { g.agita = T + 3; fala(g, e.tipo === 'checkin' ? 'Bem-vindo' + (p ? ', ' + p.d.nome : '') + '!' : 'Pago, obrigado!', 4); } }
    else if (e.tipo === 'pronto' && p) { setTimeout(() => { if (vivo && pets.has(p.id)) { confete(p.g.position.x, 1.4, p.g.position.z); p.feliz = T + 8; } }, 4500); }
    else if (e.tipo === 'cafe' && g) fala(g, '☕ Pausa!', 4);
    else if (/^coleta_saiu|^entrega_saiu/.test(e.tipo)) { const v = [...vans.values()][0]; if (v) sobe('💨', v.g.position.x - 1.8, .6, v.g.position.z, 4, .5, .4); }
  }

  // ── animação do corpo ──
  function animaPet(o, dt) {
    const a = anda(o, dt), f = T * (a ? o.vel * 5.2 : 1) + o.f0, k = o.passo || 0, feliz = o.feliz > T || o.fase === 'loja' && o.d.status === 'pronto';
    o.pernas.forEach(p => { p.rotation.x = Math.sin(f + p.userData.f * Math.PI) * .75 * k; }); o.rabo.rotation.z = Math.sin(T * (feliz ? 19 : a ? 12 : 4) + o.f0) * (o.d.especie === 'gato' ? .25 : feliz ? .75 : .42);
    o.corpo.position.y = Math.abs(Math.sin(f)) * .045 * k + (o.pula > T || o.feliz > T && !a ? Math.abs(Math.sin(T * 8)) * .16 : 0) + Math.sin(T * 2 + o.f0) * .008;
    o.cab.rotation.y = a ? 0 : Math.sin(T * .55 + o.f0) * .45; o.cab.rotation.x = Math.sin(T * 1.4 + o.f0) * .05; o.lingua.visible = feliz || a; const pis = (T + o.f0) % 4.3 < .12; o.olhos.forEach(x => x.scale.y = pis ? .1 : 1);
    if (o.halo) o.halo.scale.setScalar(.75 + Math.sin(T * 3) * .06);
    if (o.mesa >= 0 && !a && o.fase === 'loja') { if (o.sala.tp === 'banho' || o.sala.tp === 'seca') o.corpo.rotation.z = Math.sin(T * 17) * (((T + o.f0) % 6) < .9 ? .16 : 0); } else o.corpo.rotation.z = 0;
    if (o.brinca) { if (o.ocupado > T) { const q = (T - o.brinca.t0) * 2.1, r = .55, x = o.brinca.x + Math.cos(q) * r - r, z = o.brinca.z + Math.sin(q) * r; o.g.position.set(x, 0, z); o.g.rotation.y = -q; o.passo = 1; o.pernas.forEach(p => p.rotation.x = Math.sin(T * 13 + p.userData.f * Math.PI) * .7); o.bola.visible = true; o.bola.position.set(o.brinca.x + Math.cos(q + 1) * r - r, .15 + Math.abs(Math.sin(T * 6)) * .5, o.brinca.z + Math.sin(q + 1) * r); }
      else { o.brinca = null; o.alvoK = ''; if (o.bola) o.bola.visible = false; } }
    tickVanPet(o);
  }
  function animaGente(o, dt) {
    if (o.robo) { const oc = o.q.status === 'ocupado', ag = o.agita > T; o.corpo.position.y = Math.sin(T * 2 + o.f0) * .05 + (ag ? Math.abs(Math.sin(T * 9)) * .12 : 0); o.bracos.forEach((b, i) => b.rotation.x = -1.15 + (oc ? Math.sin(T * 15 + i * 2.4) * .22 : 0)); o.cab.rotation.y = Math.sin(T * .7 + o.f0) * .3; o.cab.rotation.z = ag ? Math.sin(T * 7) * .12 : 0; o.antena.scale.setScalar(.05 * (1 + (ag ? .8 : .25) * Math.sin(T * 8))); const p = (T + o.f0) % 3.6 < .1; o.olhos.forEach(x => x.scale.y = p ? .1 : 1); return; }
    if (o.sumido) return; const a = anda(o, dt), k = o.passo || 0, f = T * 9 + o.f0, tr = o.tarefa, pet = !tr && [...pets.values()].find(p => p.d.responsavel_id === o.id && p.fase === 'loja' && p.mesa >= 0 && !p.pts.length && p.cel === o.cel), trab = !a && (pet || o.agita > T), sent = !a && o.q.status === 'pausa' && !tr;
    o.pernas.forEach(p => p.rotation.x = sent ? -1.45 : Math.sin(f + p.userData.f * Math.PI) * .62 * k); o.corpo.position.y = sent ? -.2 : Math.abs(Math.sin(f)) * .03 * k; o.corpo.rotation.x = !a && tr && tr.carinho ? .45 : trab && pet ? .16 : 0;
    o.bracos.forEach((b, i) => { b.rotation.x = o.caixa ? -1.35 : tr && tr.limpa && !a ? -.9 + Math.sin(T * 6) * .35 : tr && tr.carinho && !a ? -1.1 + Math.sin(T * 8 + i) * .25 : trab ? -1.15 + Math.sin(T * 9 + i * 1.7) * .3 : sent ? (i ? -1.5 + Math.sin(T * 1.2) * .35 : -.5) : Math.sin(f + b.userData.f * Math.PI) * .55 * k; });
    if (tr && tr.limpa && !a) o.g.position.x = tr.d.x + Math.sin(T * 1.5) * 1.1;
    ferramenta(o, o.caixa ? '' : tr && tr.limpa ? '🧹' : sent ? '☕' : trab && o.cel ? FERR3[o.cel.tp] || '' : ''); o.cab.rotation.y = a ? 0 : Math.sin(T * .5 + o.f0) * .3; const p = (T + o.f0) % 4 < .11; o.olhos.forEach(x => x.scale.y = p ? .1 : 1);
    if (trab && pet && Math.random() < dt * .5) sobe({ banho: '🫧', seca: '💨', tosa: '✨', vet: '💚', perfume: '🌸' }[o.cel.tp] || '✨', pet.g.position.x, pet.g.position.y + .8, pet.g.position.z, 1, .38, .35);
    if (tr && tr.ate <= T) { if (o.caixa) { o.corpo.remove(o.caixa); o.caixa = null; } o.tarefa = null; o.alvoK = ''; moveGente(o); }
  }

  // ── câmera ──
  const alvo = new THREE.Vector3(), posc = new THREE.Vector3(); let roteiro = 0, tCam = -99, ajustada = '';
  // enquadra o prédio inteiro, a casa e a rua em qualquer formato de tela
  const camG = cam.clone(); let gK = '', gA = new THREE.Vector3(), gP = new THREE.Vector3();
  function geral() {
    const k = cam.aspect.toFixed(2) + larg; if (k !== gK) { gK = k; camG.aspect = cam.aspect; camG.updateProjectionMatrix(); let d = 60; const a = new THREE.Vector3(0, 0, 2), dir = new THREE.Vector3(0, .75, .66), h = Math.tan(cam.fov * Math.PI / 360), e = -larg / 2 - 8, r = larg / 2 + 2.6, f = -(CZ + LZ);
      const ps = [[e, 0, VIA + 1.6], [r, 0, VIA + 1.6], [e, 3.8, RUA - 5], [r, 2.9, f], [-larg / 2, 3.6, f], [0, 5.5, f]].map(p => new THREE.Vector3(...p));
      for (let i = 0; i < 14; i++) { camG.position.copy(a).addScaledVector(dir, d); camG.lookAt(a); camG.updateMatrixWorld(); let x0 = 9, x1 = -9, y0 = 9, y1 = -9; ps.forEach(p => { v3.copy(p).project(camG); x0 = Math.min(x0, v3.x); x1 = Math.max(x1, v3.x); y0 = Math.min(y0, v3.y); y1 = Math.max(y1, v3.y); });
        a.x += (x0 + x1) / 2 * d * h * cam.aspect; a.z -= (y0 + y1) / 2 * d * h / .75; d *= Math.max((x1 - x0) / 1.95, (y1 - y0) / 1.86); }
      gA.copy(a); gP.copy(a).addScaledVector(dir, d); }
    alvo.copy(gA); posc.copy(gP);
  }
  function perto(x, z, d) { alvo.set(x, .8, z); posc.set(x + d * .18, .8 + d * .62, z + d * .78); }
  function tickCam(dt) {
    if (modo === 'livre') { orb.update(); return; }
    if (modo === 'geral') geral();
    else if (modo === 'seguir' && seguindo) perto(seguindo.g.position.x, seguindo.g.position.z, 11);
    else if (modo === 'meu') { const o = [...pets.values()].find(p => p.d.meu); if (o) { const q = o.naVan ? (vanDe(o.d) || o).g.position : o.g.position; perto(q.x, q.z, cam.aspect < 1 ? 15 : 12.5); } else geral(); }
    else if (modo === 'passeio') { // visão geral ↔ sala onde algo acabou de acontecer
      if (T - tCam > (roteiro % 2 ? 9 : 13)) { tCam = T; roteiro++; }
      if (roteiro % 2 === 0 || !celas.length) geral(); else { if (foco && T - foco.t < 14 && !foco.usa) { foco.usa = true; tickCam.f = foco; } const f = tickCam.f; if (f && f.o && f.o.g.visible) perto(f.o.g.position.x, f.o.g.position.z, 14); else if (f && f.c) perto(f.c.x, f.c.z, 14); else { const cs = celas.filter(c => c.e && c.e.id); const c = cs[roteiro % cs.length] || celas[0]; perto(c.x || 0, c.z || 0, 15); } }
    }
    const q = ajustada ? Math.min(1, dt * 1.5) : 1; orb.target.lerp(alvo, q); cam.position.lerp(posc, q); ajustada = '1'; cam.lookAt(orb.target);
  }
  const marcaBt = () => caixa.querySelectorAll('.c3-bts button').forEach(b => b.classList.toggle('on', b.dataset.c === modo));
  caixa.querySelectorAll('.c3-bts button').forEach(b => b.onclick = () => { const c = b.dataset.c; if (c === 'mais' || c === 'menos') { modo = 'livre'; const d = cam.position.clone().sub(orb.target).multiplyScalar(c === 'mais' ? .78 : 1.28); d.setLength(Math.max(7, Math.min(95, d.length()))); cam.position.copy(orb.target).add(d); } else { modo = c; tCam = T; } marcaBt(); });
  orb.addEventListener('start', () => { modo = 'livre'; marcaBt(); });
  // toque/clique num pet ou pessoa
  const raio = new THREE.Raycaster(), pt = new THREE.Vector2(); let ini = null;
  tela.addEventListener('pointerdown', e => { ini = [e.clientX, e.clientY]; });
  tela.addEventListener('pointerup', e => { if (!ini || Math.hypot(e.clientX - ini[0], e.clientY - ini[1]) > 6) return; const r = tela.getBoundingClientRect(); pt.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); raio.setFromCamera(pt, cam);
    const lista = [...pets.values(), ...gente.values()].filter(o => o.g.visible); let o = null; const hit = raio.intersectObjects(lista.map(x => x.g), true).find(h => h.object.isMesh); if (hit) { let n = hit.object; while (n && !(n.userData && n.userData.ator)) n = n.parent; o = n && n.userData.ator; }
    if (!o) { let m = 34; for (const x of lista) { const v = cabeca(x); v.y -= .5; v.project(cam); const d = Math.hypot((v.x - pt.x) * r.width / 2, (v.y - pt.y) * r.height / 2); if (d < m) { m = d; o = x; } } } // dedo grande em tela pequena
    if (!o) return; if (o.pet && opc.aoClicarPet) opc.aoClicarPet(o.id); else if (!o.pet && opc.aoClicarEquipe) opc.aoClicarEquipe(o.id); else { seguindo = o; modo = 'seguir'; marcaBt(); } });

  // ── tamanho e laço ──
  let lw = 0, lh = 0; function tamanho() { const w = caixa.clientWidth, h = caixa.clientHeight; if (!w || !h || (w === lw && h === lh)) return; lw = w; lh = h; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  let ant = 0, lentos = 0, quadros = 0, par = false; ren.shadowMap.autoUpdate = false;
  function laco(t) {
    if (!vivo) return; requestAnimationFrame(laco); const cru = (t - ant) / 1000; ant = t; if (!S || cru <= 0) return; const dt = Math.min(.12, cru); T += dt; tamanho(); if (!lw) return;
    // aparelho fraco: tira resolução e depois a sombra, em vez de travar
    if (cru < 1) { quadros++; if (cru > .045) lentos++; if (quadros >= 90) { if (lentos > 55) { if (prop > 1) { prop = 1; ren.setPixelRatio(1); lw = 0; } else if (ren.shadowMap.enabled) { ren.shadowMap.enabled = false; sol.castShadow = false; cena.traverse(o => { if (o.material) o.material.needsUpdate = true; }); } } quadros = lentos = 0; } }
    let i = 0; for (const v of vans.values()) moveVan(v, dt, i++); for (const o of pets.values()) animaPet(o, dt); for (const o of gente.values()) { if (o.q.motorista) moveGente(o); animaGente(o, dt); }
    for (const o of extras) { const a = anda(o, dt), f = T * 9 + o.f0, k = o.passo; o.pernas.forEach(p => p.rotation.x = Math.sin(f + p.userData.f * Math.PI) * .6 * k); o.bracos.forEach(b => b.rotation.x = a ? Math.sin(f + b.userData.f * Math.PI) * .5 * k : 0); }
    for (const m of moveis) m.f(m.o, T); tickFx(dt); for (const o of [...pets.values(), ...gente.values(), ...extras]) if (o.bal && o.bal.on && (o.balAte < T || !o.g.visible)) o.bal.on = false;
    tickCam(dt); ren.shadowMap.needsUpdate = (par = !par); ren.render(cena, cam); poeRotulos(lw, lh);
  }
  requestAnimationFrame(laco);

  function pintaCeu(n) { if (n === noite) return; noite = n; cena.background = new THREE.Color(n ? '#131a2e' : '#CDEBFA'); cena.fog = new THREE.Fog(n ? '#131a2e' : '#CDEBFA', 70, 150); hemi.intensity = n ? .42 : .72; hemi.color.set(n ? '#9db4ff' : '#ffffff'); sol.intensity = n ? .5 : .95; sol.color.set(n ? '#b8c8ff' : '#fff4df'); caixa.classList.toggle('noite', n); }
  function atualiza(s) {
    const inicio = !S; S = s; pintaCeu(s.conta && s.conta.tema === 'noite'); if (!s.estacoes.length) return;
    s.conta = s.conta || { nome: '' }; const mudouPredio = monta(s.estacoes);
    // vans
    (s.vans || []).forEach((v, i) => { let o = vans.get(v.id); if (!o || o.cor !== v.cor) { if (o) cena.remove(o.g); o = { ...fazVan3(K, v), id: v.id, cor: v.cor, v: 0, em: v.status === 'parada' ? 'loja' : 'casa', st0: -99 }; const a = v.status === 'parada' ? vagaVan(i) : paradaCasa(i); o.g.position.set(a.x, 0, a.z); cena.add(o.g); vans.set(v.id, o); } if (o.d && o.d.status !== v.status) o.st0 = T; o.d = v; });
    for (const [id, o] of vans) if (!(s.vans || []).some(v => v.id === id)) { cena.remove(o.g); vans.delete(id); }
    // equipe
    let ia = 0; s.equipe.forEach(q => { let o = gente.get(q.id); const k = q.nome + q.cor + q.emoji + q.tipo + !!q.motorista, novo = !o || o.k !== k; if (o && o.k !== k) tira(o, gente); if (novo) { o = criaGente(q); o.k = k; o.novo = true; } o.q = q; if (o.robo) o.ordem = ia++; o.nome.d.dataset.st = q.status; });
    for (const [id, o] of gente) if (!s.equipe.some(q => q.id === id)) tira(o, gente);
    celas.forEach(c => { if (c.e && c.e.id) { mesas(c, Math.max(1, Math.min(2, humanosDe(c).length))); const n = s.pets.filter(p => naLoja(p) && p.estacao_id === c.e.id).length; c.rot.d.dataset.n = n || ''; } });
    gente.forEach(o => { moveGente(o, inicio || o.novo || mudouPredio); o.novo = false; });
    // pets
    s.pets.forEach(p => { let o = pets.get(p.id); const novo = !o; if (novo) o = criaPet(p); o.d = p; movePet(o, (novo && inicio) || mudouPredio); const e = porEst[p.estacao_id], atras = p.status === 'andamento' && naLoja(p) && e && e.e.alvo && !opc.publico && (Date.now() - Date.parse(p.desde)) / 60000 > e.e.alvo; o.nome.d.dataset.s = p.status === 'pronto' && naLoja(p) ? '🎉' : p.logistica === 'aguardando_coleta' ? '📅' : atras ? '⏰' : ''; });
    for (const [id, o] of pets) if (!s.pets.some(p => p.id === id)) { o.some = o.some || T + 9; if (!o.g.visible || T > o.some) { if (o.bola) cena.remove(o.bola); tira(o, pets); } }
    // eventos novos, espaçados (não tudo de uma vez)
    const ids = s.eventos.map(e => e.id), max = ids.length ? Math.max(...ids) : 0; if (ultEv !== null) s.eventos.filter(e => e.id > ultEv).sort((a, b) => a.id - b.id).slice(-8).forEach((e, i) => setTimeout(() => vivo && evento(e), i * 420)); ultEv = Math.max(ultEv || 0, max);
    if (inicio) { const o = [...gente.values()].find(o => o.robo && o.q.fala); if (o) fala(o, o.q.fala, 6, 'ia'); } marcaBt();
  }
  return { atualiza, para() { vivo = false; orb.dispose(); K.solta(); ren.dispose(); if (ren.forceContextLoss) ren.forceContextLoss(); raiz.innerHTML = ''; }, _d: { pets, gente, vans, cam, ren, orb, set modo(m) { modo = m; }, get modo() { return modo; } } };
}
// prévia girando de 1 pet (formulário de entrada)
function Previa3D(raiz) {
  if (!tem3D()) { const c = Cena(raiz, { publico: true }); return c; }
  raiz.innerHTML = '<canvas style="width:100%;height:100%;display:block"></canvas>'; const cv = raiz.firstChild, ren = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }), K = Pecas3(), cena = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1.3, .1, 30); let o = null, vivo = true;
  ren.outputEncoding = THREE.sRGBEncoding; ren.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); cena.add(new THREE.HemisphereLight('#fff', '#cbbfa8', .8)); const l = new THREE.DirectionalLight('#fff', .8); l.position.set(3, 6, 5); cena.add(l); cam.position.set(0, 1.25, 4); cam.lookAt(0, .6, 0);
  const laco = t => { if (!vivo) return; requestAnimationFrame(laco); const w = raiz.clientWidth, h = raiz.clientHeight; if (!w || !o) return; if (cv.width !== Math.round(w * ren.getPixelRatio())) { ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); } o.g.rotation.y = .6 + Math.sin(t / 1300) * .7; o.rabo.rotation.z = Math.sin(t / 60) * .5; ren.render(cena, cam); }; requestAnimationFrame(laco);
  return { previa(p) { if (o) cena.remove(o.g); o = fazPet3(K, p); cena.add(o.g); }, para() { vivo = false; K.solta(); ren.dispose(); ren.forceContextLoss(); } };
}
function tem3D() { if (typeof THREE === 'undefined' || !THREE.OrbitControls) return false; if (tem3D.r == null) { try { const c = document.createElement('canvas'), g = c.getContext('webgl2') || c.getContext('webgl'); tem3D.r = !!g; const x = g && g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } catch (e) { tem3D.r = false; } } return tem3D.r; }
// 3D quando o aparelho aguenta; senão a cena 2D da versão anterior (a tela nunca fica vazia)
function abreCena(raiz, opc = {}) {
  if (tem3D()) { try { return Cena3D(raiz, opc); } catch (e) { console.warn('3D falhou, usando 2D', e); } }
  const c = Cena(raiz, opc); return { ...c, atualiza: s => c.atualiza({ ...s, pets: s.pets.filter(p => !['aguardando_coleta', 'coletando', 'em_rota_entrega'].includes(p.logistica)) }) };
}
// ── textos da lateral (tela e painel) ──
function atividades3(s) {
  const v = s.vans || [], pet = id => (s.pets.find(p => p.id === id) || {}).nome || 'o pet';
  return atividadesEquipe(s).map(a => { const q = s.equipe.find(x => x.id === a.id); if (!q || !q.motorista || q.status === 'fora' || q.status === 'pausa') return a;
    const m = v.find(x => x.motorista === q.id && x.status !== 'parada'); return { ...a, faz: m ? (m.status === 'coleta' ? '🚐 buscando ' : '🚐 levando ') + pet(m.atendimento) : 'esperando a próxima corrida' }; });
}
const ehIA = (s, e) => { const q = s.equipe.find(x => x.id === e.equipe); return !!q && q.tipo === 'ia'; };
function textoVans(s) {
  const pet = id => (s.pets.find(p => p.id === id) || {}).nome || 'o pet', esp = s.pets.filter(p => p.logistica === 'aguardando_coleta').map(p => p.nome);
  return (s.vans || []).map(v => `<div>🚐 ${esc(v.nome)} <small>${v.status === 'coleta' ? 'indo buscar ' + esc(pet(v.atendimento)) : v.status === 'entrega' ? 'levando ' + esc(pet(v.atendimento)) + ' para casa' : 'na loja, pronta para sair'}</small></div>`).join('') + (esp.length ? `<div><small>📅 Coletas agendadas: ${esc(esp.join(', '))}</small></div>` : '');
}
const CENA3_CSS = `
.c3{position:relative;width:100%;height:100%;min-height:300px;border-radius:22px;overflow:hidden;box-shadow:var(--sombra);background:#CDEBFA;touch-action:none}
.c3.noite{background:#131a2e}.c3 canvas{width:100%;height:100%;display:block;cursor:grab}.c3 canvas:active{cursor:grabbing}
.c3-rot{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.c3-l{position:absolute;left:0;top:0;white-space:nowrap;font-weight:800;line-height:1.15;transform-origin:50% 100%;will-change:transform}
.c3-sala{background:var(--c,#64748b);color:#fff;border-radius:10px;padding:4px 10px;font-size:14px;box-shadow:0 3px 10px rgba(0,0,0,.25);text-shadow:0 1px 2px rgba(0,0,0,.45)}
.c3-sala[data-n]:not([data-n=""])::after{content:attr(data-n);background:#fff;color:#111827;text-shadow:none;border-radius:99px;padding:0 7px;margin-left:7px;font-size:12.5px}
.c3-loja{color:#fff;font-size:24px;text-shadow:0 2px 6px rgba(0,0,0,.45);z-index:0}
.c3-pet{background:#fff;color:#111827;border-radius:99px;padding:2px 9px;font-size:13px;box-shadow:0 2px 6px rgba(0,0,0,.25);z-index:3}.c3-pet.meu{background:#FACC15;font-size:16px;padding:4px 13px}
.c3-pet[data-s]:not([data-s=""])::after{content:attr(data-s);margin-left:4px}
.c3-eq{color:#fff;background:color-mix(in srgb,var(--c,#60A5FA) 45%,#0f172a);border-radius:7px;padding:1px 7px;font-size:11.5px;z-index:2}
.c3-eq::before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:#22c55e;margin-right:5px}.c3-eq[data-st=livre]::before{background:#38bdf8}.c3-eq[data-st=pausa]::before{background:#f59e0b}.c3-eq.tutor::before{display:none}
.c3-bal{background:#fff;color:#0f172a;border-radius:13px;padding:6px 11px;font-size:13px;max-width:230px;white-space:normal;width:max-content;box-shadow:0 5px 16px rgba(0,0,0,.28);z-index:5;margin-top:-6px}
.c3-bal.ia{background:#ecfeff;border:2px solid #22d3ee}.c3-bal.som{background:#fef08a}
.c3-bts{position:absolute;right:12px;top:12px;display:flex;flex-direction:column;gap:6px;z-index:6}.c3-bts button{width:40px;height:40px;border:0;border-radius:12px;background:rgba(255,255,255,.88);color:#111827;font-size:18px;font-weight:800;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.2)}.c3-bts button.on{outline:3px solid var(--pri)}
`;
