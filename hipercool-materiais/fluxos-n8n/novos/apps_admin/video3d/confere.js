// Lê a resposta da IA e só deixa passar o que está no formato certo.
const { tipo, total } = $('🧩 Prepara o pedido').first().json;
const r = $input.first().json || {};
const c = r.choices && r.choices[0] && r.choices[0].message ? r.choices[0].message.content : '';
const t = Array.isArray(c) ? c.map(x => typeof x === 'string' ? x : (x && typeof x.text === 'string' && (!x.type || x.type === 'text') ? x.text : '')).join('') : String(c || '');
let j = null, exato = false;
try { j = JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)); } catch (e) {}
// resposta do transcritor próprio (Whisper): já vem com o tempo certo de cada palavra
if (tipo === 'transcrever' && Array.isArray(r.words)) { exato = true; j = { palavras: r.words.map(x => ({ w: x.word, i: x.start, f: x.end })) }; }
const falhou = m => [{ json: { ok: false, erro: m } }];
if (!j) return falhou('A IA não respondeu agora. Tente de novo em instantes.');

if (tipo === 'transcrever') {
  if (!Array.isArray(j.palavras)) return falhou('Não consegui transcrever este áudio. Tente de novo.');
  // sem o fim da palavra: usa o começo da próxima
  const ps = j.palavras.map((x, k, l) => ({ w: String((x && x.w) || '').trim().slice(0, 60), i: Number(x && x.i), f: Number(x && x.f != null ? x.f : l[k + 1] ? l[k + 1].i : Number(x && x.i) + 0.4) })).filter(x => x.w && isFinite(x.i) && isFinite(x.f));
  if (j.palavras.length && !ps.length) return falhou('Não consegui transcrever este áudio. Tente de novo.');
  return [{ json: { ok: true, exato, palavras: ps } }];
}
const txt = (v, n) => typeof v === 'string' ? v.trim().slice(0, n) : '';
const lista = v => Array.isArray(v) ? v : [];
const partes = lista(j.partes).slice(0, 24).map(x => {
  if (!x) return null;
  const cena = x.cena && typeof x.cena === 'object' ? x.cena : {};
  if (x.tipo === 'ia') return txt(x.texto, 300) ? { tipo: 'ia', texto: txt(x.texto, 300), cena } : null;
  const de = parseInt(x.de, 10), ate = parseInt(x.ate == null ? x.de : x.ate, 10);
  return de >= 0 && ate >= de && ate < total ? { tipo: 'real', de, ate, cena } : null;
}).filter(Boolean);
if (!partes.some(x => x.tipo === 'real')) return falhou('A IA não escolheu nenhum trecho do áudio. Tente de novo ou conte o contexto.');
return [{ json: { ok: true, titulo: txt(j.titulo, 100), descricao: txt(j.descricao, 500), hashtags: lista(j.hashtags).map(x => txt(x, 40)).filter(Boolean).slice(0, 8),
  avisos: lista(j.avisos).map(x => txt(x, 200)).filter(Boolean).slice(0, 5), elenco: j.elenco && typeof j.elenco === 'object' ? j.elenco : {}, partes } }];
