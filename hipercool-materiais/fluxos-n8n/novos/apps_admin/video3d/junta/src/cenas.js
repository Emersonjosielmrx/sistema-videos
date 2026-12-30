// Do roteiro (partes com tempo) para as cenas 3D. Mesmas peças dos vídeos do YouTube (cenas_l2.py / cenas_zv2.py).
const g = (id, m, h, x, z, y = 0, k = {}) => ({ id, asset: `glb:${m}`, pos: [x, y, z], giro: 0, params: { altura: h }, ...k });
const f = (id, t, cor, x, y, z, tipo = 'caixa', k = {}) => ({ id, asset: 'forma', pos: [x, y, z], params: { tipo, tamanho: t, cor }, ...k });
const pulsa = (n) => ({ anim: { pulsa: n } });
const mesa = (x, z = -0.3) => g('mesa', 'furniture/table', 0.75, x, z);
const bicho = (x, y, z, c, cab, ore, foc) => [f('cao', [0.34, 0.36, 0.3], c, x, y, z), f('cab', [0.3, 0.27, 0.28], cab, x, y + 0.35, z + 0.08, 'caixa', { anim: { oscila: { eixo: 'y', amp: 0.02, freq: 1.2 } } }),
  f('foc', [0.14, 0.11, 0.14], foc, x, y + 0.38, z + 0.25), f('nar', [0.06, 0.05, 0.04], '#1c1c1c', x, y + 0.45, z + 0.32),
  f('or1', ore === 'gato' ? [0.09, 0.12, 0.08] : [0.08, 0.2, 0.1], ore === 'gato' ? cab : '#7a4a24', x - (ore === 'gato' ? 0.09 : 0.17), y + (ore === 'gato' ? 0.61 : 0.4), z + 0.08, ore === 'gato' ? 'cone' : 'caixa'),
  f('or2', ore === 'gato' ? [0.09, 0.12, 0.08] : [0.08, 0.2, 0.1], ore === 'gato' ? cab : '#7a4a24', x + (ore === 'gato' ? 0.09 : 0.17), y + (ore === 'gato' ? 0.61 : 0.4), z + 0.08, ore === 'gato' ? 'cone' : 'caixa'),
  f('ol1', [0.05, 0.05, 0.03], '#111111', x - 0.08, y + 0.52, z + 0.22), f('ol2', [0.05, 0.05, 0.03], '#111111', x + 0.08, y + 0.52, z + 0.22),
  f('pa1', [0.09, 0.2, 0.1], cab, x - 0.1, y, z + 0.17), f('pa2', [0.09, 0.2, 0.1], cab, x + 0.1, y, z + 0.17)];
const ctrl = (i, x, y, z, cor, e = 1) => [f(i, [0.5 * e, 0.26 * e, 0.14 * e], cor, x, y, z), f(`${i}e`, [0.15 * e, 0.36 * e, 0.15 * e], cor, x - 0.22 * e, y - 0.12 * e, z, 'capsula'),
  f(`${i}d`, [0.15 * e, 0.36 * e, 0.15 * e], cor, x + 0.22 * e, y - 0.12 * e, z, 'capsula'), f(`${i}1`, [0.07 * e, 0.07 * e, 0.05 * e], '#ff5d5d', x + 0.15 * e, y + 0.13 * e, z + 0.08 * e, 'esfera'),
  f(`${i}2`, [0.07 * e, 0.07 * e, 0.05 * e], '#4ea3ff', x + 0.21 * e, y + 0.07 * e, z + 0.08 * e, 'esfera'), f(`${i}3`, [0.12 * e, 0.04 * e, 0.04 * e], '#dfe5ec', x - 0.17 * e, y + 0.11 * e, z + 0.07 * e)];

// cada objeto: nome que aparece na tela, peças (x = lado do objeto) e onde fica o brilho
export const OBJETOS = {
  nada: ['Nada', () => [], 1.5], celular: ['Celular', (x) => [f('fone', [0.85, 1.55, 0.09], '#20242b', x, 0.35, 0.1), f('fonet', [0.74, 1.35, 0.03], '#38c172', x, 0.45, 0.15, 'caixa', pulsa(0.015))], 1.3],
  papel: ['Papel, conta ou documento', (x) => [f('pap', [0.9, 1.25, 0.05], '#d9dde2', x, 0.5, 0.1, 'caixa', pulsa(0.02)), ...[0, 1, 2].map((n) => f(`papl${n}`, [0.62, 0.05, 0.03], '#5b6470', x, 1.52 - 0.16 * n, 0.14)),
    ...[...Array(8).keys()].map((n) => f(`papb${n}`, [0.03 + 0.02 * (n % 2), 0.24, 0.03], '#111111', x - 0.3 + 0.085 * n, 0.64, 0.14))], 1.4],
  dinheiro: ['Dinheiro', (x) => [...[...Array(7).keys()].map((n) => f(`moe${n}`, [0.46, 0.08, 0.46], n % 2 ? '#d99a1c' : '#f2c230', x - 0.26 + 0.03 * (n % 3), 0.085 * n, 0.3, 'cilindro')), ...[0, 1, 2, 3].map((n) => f(`not${n}`, [0.62, 0.07, 0.34], n % 2 ? '#2f8f4e' : '#4fb56c', x + 0.3, 0.075 * n, 0.4)), f('notf', [0.12, 0.31, 0.36], '#e9e2c0', x + 0.3, 0, 0.4)], 0.9],
  presente: ['Presente', (x) => [f('pres', [0.8, 0.5, 0.6], '#e8586a', x, 0, 0.4, 'caixa', pulsa(0.03)), f('fita', [0.14, 0.52, 0.62], '#ffe066', x, 0, 0.4)], 0.8],
  caixa: ['Caixas de papelão', (x) => [g('c1', 'furniture/cardboardBoxClosed', 0.6, x, 0.2), g('c2', 'furniture/cardboardBoxClosed', 0.5, x, 0.2, 0.6)], 1.2],
  mala: ['Mala de viagem', (x) => [f('m1', [0.5, 0.95, 0.28], '#e8586a', x, 0, 0.6), f('m1a', [0.22, 0.16, 0.06], '#30343b', x, 0.95, 0.6)], 1.2],
  carro: ['Carro', () => [{ id: 'carro', asset: 'carro_sedan', variante: 'azul', pos: [0, 0, -2.6], giro: 0, anim: { pulsa: 0.006 } }], 1.6],
  casa: ['Casa', () => [{ id: 'casa', asset: 'casa_simples', variante: 'verde', pos: [0, 0, -7] }], 1.8], arvore: ['Árvore', (x) => [{ id: 'arv', asset: 'arvore_redonda', pos: [x * 2.4, 0, -3] }], 1.6],
  cachorro: ['Cachorro', (x) => bicho(x * 0.8, 0.02, 0.6, '#c98a4b', '#d79a5c', 'cao', '#f3dcc0'), 0.9], gato: ['Gato', (x) => bicho(x * 0.8, 0.02, 0.6, '#8d95a1', '#a3abb7', 'gato', '#eef1f5'), 0.9],
  cama: ['Cama', (x) => [g('cama', 'furniture/bedDouble', 0.75, x * 1.2, -1.2)], 1.1], sofa: ['Sofá', (x) => [g('sofa', 'furniture/loungeSofa', 0.85, x * 0.6, -1)], 1.3],
  cadeira: ['Cadeira', (x) => [g('cad', 'furniture/chair', 1, x, 0)], 1.2], geladeira: ['Geladeira', (x) => [g('gela', 'furniture/kitchenFridgeLarge', 1.85, x * 1.15, -0.3)], 1.4],
  fogao: ['Fogão com panela', (x) => [g('fog', 'furniture/kitchenStove', 0.95, x * 1.15, -0.3), g('panela', 'food/pot', 0.3, x * 1.15, -0.3, 0.95)], 1.4, 'vapor'],
  televisao: ['Televisão', (x) => [g('tv', 'furniture/televisionModern', 1, x, 0.2, 0, pulsa(0.015))], 1.2], computador: ['Computador', (x) => [mesa(x), g('note', 'furniture/laptop', 0.4, x, -0.2, 0.75, pulsa(0.02))], 1.3],
  videogame: ['Videogame', (x) => [mesa(x, 0.2), f('vg', [1, 0.2, 0.6], '#1b1f26', x, 0.75, 0.35), f('vgl', [0.96, 0.03, 0.03], '#3aa0ff', x, 0.85, 0.66, 'caixa', pulsa(0.02)), ...ctrl('k1', x, 1.45, 0.4, '#c0392b', 1.2)], 1.75],
  bolo: ['Bolo', (x) => [mesa(x), g('bolo', 'food/cake-birthday', 0.4, x, -0.3, 0.75, pulsa(0.03))], 1.2], pizza: ['Pizza', (x) => [mesa(x), g('pizza', 'food/pizza', 0.06, x, -0.3, 0.76, { anim: { gira: 40 } })], 1.1],
  hamburguer: ['Hambúrguer', (x) => [mesa(x), g('burg', 'food/burger-cheese', 0.42, x, -0.3, 0.75, pulsa(0.05))], 1.3], carne: ['Assado', (x) => [mesa(x), g('assado', 'food/turkey', 0.4, x, -0.3, 0.75, pulsa(0.02))], 1.3, 'vapor'],
  cafe: ['Café', (x) => [mesa(x), g('cafe', 'food/cup-coffee', 0.32, x, -0.2, 0.75, pulsa(0.03))], 1.2, 'vapor'], pao: ['Pão', (x) => [mesa(x), g('pao', 'food/loaf-baguette', 0.24, x, -0.2, 0.75, pulsa(0.03))], 1.1],
  sorvete: ['Sorvete ou açaí', (x) => [mesa(x, 0.1), f('ac', [0.4, 0.4, 0.4], '#f4f1ea', x, 0.75, 0.15, 'cilindro'), f('acc', [0.36, 0.18, 0.36], '#4a1a55', x, 1.07, 0.15, 'esfera', pulsa(0.03))], 1.4],
  bebida: ['Bebida', (x) => [mesa(x), g('lata', 'food/soda-can', 0.4, x, -0.2, 0.75, pulsa(0.03))], 1.3], compras: ['Sacola de compras', (x) => [g('sacola', 'food/bag', 0.8, x, 0.4, 0, pulsa(0.02))], 1],
  fruta: ['Fruta', (x) => [mesa(x), g('fruta', 'food/apple', 0.36, x, -0.2, 0.75, pulsa(0.04))], 1.2], livros: ['Estante de livros', (x) => [g('estante', 'furniture/bookcaseOpen', 1.8, x * 1.2, -0.6), g('livros', 'furniture/books', 0.3, x * 1.2, -0.45, 0.62)], 1.4],
  planta: ['Planta', (x) => [g('planta', 'furniture/pottedPlant', 1.1, x, 0)], 1.2], radio: ['Som ou música', (x) => [mesa(x), g('radio', 'furniture/radio', 0.45, x, -0.2, 0.75, pulsa(0.05))], 1.3],
  lavadora: ['Máquina de lavar', (x) => [g('lava', 'furniture/washer', 1.05, x, -0.2, 0, pulsa(0.012))], 1.2], banheiro: ['Vaso sanitário', (x) => [g('vaso', 'furniture/toilet', 0.95, x * 0.9, 0)], 1.1],
  remedio: ['Remédio', (x) => [f('rem', [0.9, 0.6, 0.3], '#d9dde2', x, 0.5, 0.2, 'caixa', pulsa(0.02)), f('re1', [0.34, 0.1, 0.04], '#e53935', x, 0.75, 0.36), f('re2', [0.1, 0.34, 0.04], '#e53935', x, 0.63, 0.36)], 1.1],
  bola: ['Bola', (x) => [f('bola', [0.6, 0.6, 0.6], '#f4f6fb', x, 0.05, 0.5, 'esfera', { anim: { oscila: { eixo: 'y', amp: 0.12, freq: 0.9 } } })], 0.9],
};
export const LUGARES = { interior: 'Dentro de casa', cidade: 'Rua da cidade', campo: 'Campo', litoral: 'Praia', floresta: 'Mata', industrial: 'Fábrica ou obra', deserto: 'Deserto' };
export const PESSOAS = { homem: 'Homem', mulher: 'Mulher', velhinho: 'Senhor', velhinha: 'Senhora', crianca: 'Menino', menina: 'Menina', motorista: 'Homem de barba e boné', engenheiro: 'Homem com prancheta' };
export const ICONES = { nenhum: 'Nenhum', x: 'X vermelho', v: 'Certo', alerta: 'Alerta', interrogacao: 'Interrogação', exclamacao: 'Exclamação', coracao: 'Coração', estrela: 'Estrela', lampada: 'Ideia', relogio: 'Relógio', dinheiro: 'Dinheiro', fogo: 'Fogo', proibido: 'Proibido', raio: 'Raio' };
// emoção: [nome, rosto falando, rosto parado, gesto]
export const EMOCOES = { normal: ['Normal', 'happy', 'neutral', 'nod'], feliz: ['Feliz', 'happy', 'happy', 'cheer'], rindo: ['Rindo', 'laugh', 'laugh', 'shrug'], triste: ['Triste', 'sad', 'sad', 'shake_head'], bravo: ['Bravo', 'angry', 'angry', 'shake_head'],
  surpreso: ['Surpreso', 'surprised', 'surprised', 'surprised'], preocupado: ['Preocupado', 'worried', 'worried', 'think'], pensando: ['Pensando', 'thinking', 'thinking', 'think'], sono: ['Com sono', 'sleepy', 'sleepy', 'idle'] };

const em = (m, v, p) => (Object.hasOwn(m, v) ? v : p);
export function arrumaCena(c = {}) {
  c = c || {};
  return { lugar: em(LUGARES, c.lugar, 'interior'), objeto: em(OBJETOS, c.objeto, 'nada'), icone: em(ICONES, c.icone, 'nenhum'), emocao: em(EMOCOES, c.emocao, 'normal'),
    segundo: !!c.segundo, placa: String(c.placa || '').trim().slice(0, 90) };
}
export const modelosUsados = (sb) => [...new Set(sb.cenas.flatMap((c) => c.objetos).map((o) => o.asset).filter((a) => a.startsWith('glb:')).map((a) => a.slice(4)))];

const OUTRA_ROUPA = { top: { color: '#3aa6a0' } };
const r2 = (x) => Math.round(x * 100) / 100;

// partes: [{ tipo: 'real'|'ia', ini, dur, cena }] já no tempo final do vídeo
export function montaCenas({ partes, elenco = {}, duracao }) {
  const pri = em(PESSOAS, elenco.principal, 'homem');
  const seg = em(PESSOAS, elenco.segundo, 'mulher');
  const cenas = [];
  let nc = 0;
  partes.forEach((p, k) => {
    const a0 = k === 0 ? 0 : r2(p.ini - 0.06);
    const b0 = k === partes.length - 1 ? duracao : r2(partes[k + 1].ini - 0.06);
    const n = b0 - a0 > 4.6 ? Math.round((b0 - a0) / 3.1) : 1; // troca de câmera a cada ~3 s
    const c = arrumaCena(p.cena);
    const ponta = k === 0 || k === partes.length - 1;
    const [, falando, parado, gesto] = EMOCOES[c.emocao];
    const lado = k % 3 === 2 ? -1 : 1;
    const [, pecas, altBrilho, fluxoObj] = OBJETOS[c.objeto];
    const sozinho = c.objeto === 'nada' && !c.segundo;
    for (let i = 0; i < n; i++, nc++) {
      const a = r2(a0 + ((b0 - a0) * i) / n);
      const b = i === n - 1 ? b0 : r2(a0 + ((b0 - a0) * (i + 1)) / n);
      const atras = ['carro', 'casa', 'arvore'].includes(c.objeto);
      const x = sozinho ? 0 : -(c.segundo ? 0.7 : atras ? 0.3 : 0.52) * lado;
      const entra = i === 0 && k % 3 !== 1;
      const chega = entra ? r2(a + Math.min(1, (b - a) * 0.35)) : a;
      const gente = [{ id: 'ele', preset: pri, x, z: 0.65, fala: p.tipo === 'real', olha: c.segundo && i % 2 ? 'ela' : 'camera' }];
      if (c.segundo) gente.push({ id: 'ela', preset: seg, x: 0.72 * lado, z: 0.6, fala: false, olha: 'ele', ov: seg === pri ? OUTRA_ROUPA : null });
      const personagens = gente.map((q) => {
        const anda = q.id === 'ele' && entra;
        const o = { id: q.id, preset: q.preset, pos: [anda ? r2(q.x - 1.15 * lado) : q.x, 0, q.z], giro: 0, acoes: [], viraPara: [{ em: anda ? chega : a, alvo: q.olha }] };
        if (q.ov) o.overrides = q.ov;
        if (anda) o.movimentos = [{ de: a, ate: chega, para: [q.x, q.z], clip: 'walk' }];
        const de = anda ? chega : a;
        const fim = q.fala ? Math.min(b, r2(p.ini + p.dur)) : de;
        if (q.fala && fim - de > 0.3) o.acoes.push({ clip: 'talk', de, ate: fim, fala: true, expressao: falando });
        const resto = q.fala && fim - de > 0.3 ? fim : de;
        if (b - resto > 0.35) o.acoes.push({ clip: q.id === 'ela' && i % 2 === 0 ? 'nod' : gesto, de: resto, ate: b, expressao: parado });
        return o;
      });
      // com alguém do lado, o objeto vai para trás dos dois
      const objetos = pecas(c.segundo && !atras ? 0 : 0.76 * lado).map((o) => (c.segundo && !atras ? { ...o, pos: [o.pos[0], o.pos[1], r2(o.pos[2] - 1.1)] } : o));
      const perto = !ponta && n > 1 && i % 2 === 1;
      const dx = sozinho ? 0 : (c.segundo ? 0.7 : atras ? 0.3 : perto ? 0.38 : 0.55) * lado;
      const camera = { tipo: 'enquadrar', alvo: 'ele', plano: perto && !c.segundo ? 'medio' : 'geral', angulo: [0, -8, 7, -5, 9][nc % 5], elevacao: 8, deriva: nc % 2 ? -14 : 14, aproxima: c.segundo ? 0.96 : 0.9, fov: 38, olhaDesloca: [dx, 0, 0] };
      const bx = c.segundo || atras || sozinho ? 0 : 0.76 * lado;
      const fluxos = [];
      if (fluxoObj === 'vapor') fluxos.push({ material: 'vapor', origem: [bx, altBrilho, c.segundo ? -1.3 : -0.25], taxa: 5, dispersao: 0.08, tamanho: 0.1, de: a, ate: b });
      else if (c.emocao === 'bravo') fluxos.push({ material: 'fagulha', origem: [x, 1.9, 0.7], destino: [x, 1.4, 1], taxa: 10, de: a, ate: b });
      else fluxos.push({ material: 'luz', origem: [bx - 0.5, altBrilho + 0.7, 0.4], destino: [bx, altBrilho, 0.4], taxa: 9, dispersao: 0.2, espalha: 0.3, de: a, ate: b });
      const placaEmCima = c.placa && ponta;
      const elementos = c.icone !== 'nenhum' && i === 0 ? [{ tipo: 'icone', icone: c.icone, pos: [sozinho ? 0.76 : 0.5 + 0.22 * lado, placaEmCima ? 0.29 : 0.24], tamanho: 0.16, pulsa: true, de: r2(a + 0.3), ate: r2(b - 0.1) }] : [];
      // a primeira e a última placa ficam a parte inteira; as do meio só na primeira tomada
      const textos = c.placa && (ponta || i === 0) ? [{ texto: ponta ? c.placa : c.placa.toUpperCase(), estilo: ponta ? 'pergunta' : 'titulo', de: i ? a : r2(a + 0.1), ate: i === n - 1 || !ponta ? r2(b - 0.05) : b, semEntrada: i > 0, semSaida: ponta && i < n - 1 }] : [];
      cenas.push({ inicio: a, fim: b, ambiente: { fundo: c.lugar }, objetos, personagens, camera, fluxos, elementos, textos });
    }
  });
  return { versao: 1, titulo: 'video', formato: { largura: 1080, altura: 1920, fps: 30 }, duracao, legendas: { palavrasPorBloco: 3, corDestaque: '#ffd60a' }, ambiente: { horario: 'dia', fundo: 'interior' }, cenas };
}
