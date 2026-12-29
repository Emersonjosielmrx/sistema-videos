// ── leitura de XML e ZIP no navegador (igual no painel e no link do cliente) ──
async function leZip(buf) {
  const v = new DataView(buf), u = new Uint8Array(buf); let f = buf.byteLength - 22;
  while (f >= 0 && v.getUint32(f, true) !== 0x06054b50) f--;
  if (f < 0) throw new Error('ZIP com defeito.');
  const total = v.getUint16(f + 10, true), saida = []; let p = v.getUint32(f + 16, true), soma = 0;
  for (let i = 0; i < total; i++) {
    if (v.getUint32(p, true) !== 0x02014b50) throw new Error('ZIP com defeito.');
    const flags = v.getUint16(p + 8, true), met = v.getUint16(p + 10, true), tam = v.getUint32(p + 20, true), real = v.getUint32(p + 24, true);
    const nl = v.getUint16(p + 28, true), xl = v.getUint16(p + 30, true), cl = v.getUint16(p + 32, true), ini = v.getUint32(p + 42, true);
    const nome = new TextDecoder().decode(u.subarray(p + 46, p + 46 + nl)); p += 46 + nl + xl + cl;
    if (!/\.xml$/i.test(nome) || /(^|\/)(__MACOSX|\._)/.test(nome)) continue;
    if (flags & 1) throw new Error('ZIP com senha não dá para abrir.');
    soma += real; if (real > 5e6 || soma > 3e8) throw new Error('ZIP grande demais. Divida em partes.');
    const d = ini + 30 + v.getUint16(ini + 26, true) + v.getUint16(ini + 28, true), bruto = u.subarray(d, d + tam);
    if (met !== 0 && met !== 8) throw new Error('Tipo de ZIP não aceito.');
    const bytes = met === 0 ? bruto : new Uint8Array(await new Response(new Blob([bruto]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
    saida.push({ nome: nome.split('/').pop(), xml: textoXml(bytes) });
  }
  return saida;
}
function textoXml(bytes) {
  const ini = new TextDecoder('latin1').decode(bytes.subarray(0, 120)), m = ini.match(/encoding=["']([\w-]+)/i);
  try { return new TextDecoder(m ? m[1] : 'utf-8').decode(bytes); } catch (e) { return new TextDecoder().decode(bytes); }
}
async function leArquivos(lista) {
  const notas = [], erros = [];
  for (const a of lista) {
    try {
      const b = await a.arrayBuffer();
      if (/\.zip$/i.test(a.name)) { const z = await leZip(b); if (!z.length) erros.push([a.name, 'Nenhum XML dentro do ZIP.']); for (const x of z) notas.push(x); }
      else if (/\.xml$/i.test(a.name)) notas.push({ nome: a.name, xml: textoXml(new Uint8Array(b)) });
      else erros.push([a.name, 'Só XML ou ZIP.']);
    } catch (e) { erros.push([a.name, e.message || 'Não consegui abrir.']); }
  }
  // cancelamento por último: a nota precisa entrar antes
  notas.sort((x, y) => /<(\w+:)?infEvento/.test(x.xml) - /<(\w+:)?infEvento/.test(y.xml));
  return { notas, erros };
}
// até 25 notas ou 2 MB por chamada, 2 chamadas de cada vez. aoItem(arquivo, resposta)
async function enviaLotes(arqs, acao, extra, aoItem) {
  const lotes = []; let tam = 0;
  for (const a of arqs) { if (!lotes.length || lotes[lotes.length - 1].length >= 25 || tam + a.xml.length > 2e6) { lotes.push([]); tam = 0; } lotes[lotes.length - 1].push(a); tam += a.xml.length; }
  let i = 0, feitos = 0;
  const vai = async () => { while (i < lotes.length) { const l = lotes[i++], j = await api(acao, { ...extra, xmls: l.map(a => a.xml) });
    l.forEach((a, n) => aoItem(a, j.ok ? j.itens[n] : { ok: false, erro: j.erro })); andamento(feitos += l.length, arqs.length); } };
  await Promise.all([vai(), vai()]);
}
const zonaHtml = () => `<label class="zona" id="zona">${ic('baixar')}<b>Escolha ou arraste os arquivos</b><span class="mu">XML ou ZIP, quantos quiser</span><input type="file" id="arq" accept=".xml,.zip" multiple></label><div id="prog" hidden><div class="barra-prog"><i style="width:0"></i></div><div class="dica"></div></div>`;
const andamento = (n, t) => { const p = $('#prog'); if (!p) return; p.hidden = n >= t; $('i', p).style.width = (100 * n / t) + '%'; $('.dica', p).textContent = n + ' de ' + t; };
const errosHtml = l => l.length ? `<div class="tabela" style="margin-top:12px;max-height:280px;overflow:auto"><table><tbody>${l.map(([n, e]) => `<tr><td>${esc(n)}</td><td><span class="selo er">não entrou</span><div class="dica">${esc(e)}</div></td></tr>`).join('')}</tbody></table></div>` : '';
function ligaZona(aoLer) {
  const z = $('#zona'), arq = $('#arq'); let ocup = false;
  const vai = async fs => { fs = [...fs]; if (!fs.length || ocup) return; ocup = true; z.classList.add('ocupada');
    try { const { notas, erros } = await leArquivos(fs); if (notas.length) { andamento(0, notas.length); await aoLer(notas); }
      if (erros.length && $('#ret')) $('#ret').insertAdjacentHTML('beforeend', errosHtml(erros)); }
    finally { ocup = false; z.classList.remove('ocupada'); arq.value = ''; } };
  arq.onchange = () => vai(arq.files);
  z.ondragover = e => { e.preventDefault(); z.classList.add('sobre'); }; z.ondragleave = () => z.classList.remove('sobre');
  z.ondrop = e => { e.preventDefault(); z.classList.remove('sobre'); vai(e.dataTransfer.files); };
}
