from pathlib import Path
A = Path(__file__).parent
def edita(nome, *pares):
    p = A / nome; t = p.read_text(encoding="utf-8"); n = t
    for a, b in pares:
        assert n.count(a) == 1, (nome, n.count(a), a)
        n = n.replace(a, b)
    (A / (nome + ".bak3")).write_text(t, encoding="utf-8", newline="\n"); p.write_text(n, encoding="utf-8", newline="\n"); print("ok", nome)
edita("painel.html",
  ("junta(i.files); i.value = '';", "junta([...i.files]); i.value = '';"),
  ("junta(e.dataTransfer.files);", "junta([...e.dataTransfer.files]);"),
  ("async function junta(fs) {\n  try { await motor(); } catch (e) { return", "async function junta(fs) {\n  if (!fs.length) return;\n  $('#lista').innerHTML = '<p class=\"mu pq\" style=\"margin-top:10px\"><span class=\"girando\"></span> Abrindo os áudios…</p>';\n  try { await motor(); } catch (e) { listaArqs(); return"),
  ("c.p.map(w => ({ palavra: w[0], inicio: t + w[1], fim: t + w[2] }))", "c.p.map((w, k) => ({ palavra: w[0], inicio: t + w[1], fim: t + w[2], ultima: k === c.p.length - 1 }))"))
edita("camadas.js", ("    if (/[.!?…]+", "    if (w.ultima || /[.!?…]+"))
