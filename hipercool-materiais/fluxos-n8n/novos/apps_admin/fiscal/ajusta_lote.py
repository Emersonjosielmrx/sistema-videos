# -*- coding: utf-8 -*-
"""Ajuste único: envio em lotes (roda uma vez no notebook)."""
import re
from pathlib import Path

A = Path(__file__).parent


def edita(arq, pares):
    t = (A / arq).read_text(encoding="utf-8")
    for a, b in pares:
        assert t.count(a) == 1, (arq, t.count(a), a[:80])
        t = t.replace(a, b)
    (A / arq).write_text(t, encoding="utf-8", newline="\n")


edita("monta_sql.py", [('ACESSO = r"""\n', '''ACESSO = r"""
  -- várias notas numa chamada só; cada uma entra ou falha sozinha
  IF a IN ('receber_lote','envio_lote') THEN
    IF jsonb_typeof(p->'xmls') IS DISTINCT FROM 'array' OR jsonb_array_length(p->'xmls') NOT BETWEEN 1 AND 50 THEN
      RETURN jsonb_build_object('ok',false,'erro','Mande de 1 a 50 arquivos por vez.'); END IF;
    FOR v_t IN SELECT value FROM jsonb_array_elements_text(p->'xmls') WITH ORDINALITY ORDER BY ordinality LOOP
      BEGIN
        r := af_api(jsonb_build_object('acao', CASE a WHEN 'envio_lote' THEN 'envio_nota' ELSE 'receber_nota' END, 'token',p->>'token','link',p->>'link','ip',v_ip,'xml',v_t));
      EXCEPTION WHEN OTHERS THEN r := jsonb_build_object('ok',false,'erro','Não consegui ler esta nota.'); END;
      IF r ? 'sair' THEN RETURN r; END IF;
      v_itens := v_itens || jsonb_build_array(r);
    END LOOP;
    RETURN jsonb_build_object('ok',true,'itens',v_itens);
  END IF;
''')])

t = (A / "arquivos.js").read_text(encoding="utf-8")
ini, fim = t.index("async function emLotes"), t.index("const zonaHtml")
t = t[:ini] + '''// até 25 notas ou 2 MB por chamada, 2 chamadas de cada vez. aoItem(arquivo, resposta)
async function enviaLotes(arqs, acao, extra, aoItem) {
  const lotes = []; let tam = 0;
  for (const a of arqs) { if (!lotes.length || lotes[lotes.length - 1].length >= 25 || tam + a.xml.length > 2e6) { lotes.push([]); tam = 0; } lotes[lotes.length - 1].push(a); tam += a.xml.length; }
  let i = 0, feitos = 0;
  const vai = async () => { while (i < lotes.length) { const l = lotes[i++], j = await api(acao, { ...extra, xmls: l.map(a => a.xml) });
    l.forEach((a, n) => aoItem(a, j.ok ? j.itens[n] : { ok: false, erro: j.erro })); andamento(feitos += l.length, arqs.length); } };
  await Promise.all([vai(), vai()]);
}
''' + t[fim:]
(A / "arquivos.js").write_text(t, encoding="utf-8", newline="\n")

edita("envio.html", [("await emLotes(arqs, async a => { const j = await api('envio_nota', { link: LINK, xml: a.xml }); if (!j.ok)", "await enviaLotes(arqs, 'envio_lote', { link: LINK }, (a, j) => { if (!j.ok)"),
                     ("else ok++; }, andamento);", "else ok++; });")])
edita("painel.html", [
    ("await emLotes(arqs, async a => { const j = await api('receber_nota', { xml: a.xml }); if (!j.ok)", "await enviaLotes(arqs, 'receber_lote', {}, (a, j) => { if (!j.ok)"),
    ("if (m) meses.add(m[1]); }, andamento);", "if (m) meses.add(m[1]); });"),
    ("async function carrega() { const j = await api('listar', { oque: 'painel', periodo: PER });", "async function carrega() {\n  const [j, n] = await Promise.all([api('listar', { oque: 'painel', periodo: PER }), ABA === 'notas' ? api('listar', { oque: 'notas', periodo: PER, ...F }) : null]); NOVAS = n && n.ok ? n : null;"),
    ("let VEZ = 0;", "let VEZ = 0, NOVAS = null; // NOVAS = lista que já veio junto com o painel"),
    ("  await buscaNotas();\n}", "  if (NOVAS) { VEZ++; N = NOVAS; NOVAS = null; listaNotas(); } else await buscaNotas();\n}"),
])
edita("teste.py", [('acao("link não lista"', '''acao("lote", f"'acao','receber_lote','xmls',jsonb_build_array({Q(nfe(80))},'<a/>',{Q(nfe(81))})", OK + " AND (r->'itens'->0->>'ok')::boolean AND NOT (r->'itens'->1->>'ok')::boolean AND (r->'itens'->2->>'ok')::boolean")
acao("lote pelo link", f"'acao','envio_lote','link',lk,'xmls',jsonb_build_array({Q(nfe(82))},{Q(nfe(83, emi=S, dest=None))})", "(r->'itens'->0->>'ok')::boolean AND NOT (r->'itens'->1->>'ok')::boolean", False)
acao("lote sem acesso", f"'acao','receber_lote','token','x','xmls',jsonb_build_array({Q(nfe(84))})", NAO, False)
acao("link não lista"''')])

# teste no navegador: espera as chamadas terminarem, não um tempo fixo
t = (A / "prints.py").read_text(encoding="utf-8")
t = t.replace("ctx.set_default_timeout(15000)", "ctx.set_default_timeout(30000)")
t = t.replace("        aba = lambda a:", '''
        def quieto():
            pg.wait_for_timeout(500)
            for _ in range(150):
                n = sum(" > " in x for x in LOG) - sum(" < " in x for x in LOG)
                if n <= 0:
                    break
                pg.wait_for_timeout(200)
            pg.wait_for_timeout(200)
        aba = lambda a:''')
t = re.sub(r"pg\.wait_for_timeout\((1000|1200|1500|1800)\)", "quieto()", t)
t = t.replace('        n.goto(B + "af-notas-view")', '        n.set_default_timeout(30000)\n        n.goto(B + "af-notas-view")').replace('        cel.on("pageerror"', '        cel.set_default_timeout(30000)\n        cel.on("pageerror"')
t = t.replace('    print("\\n".join(LOG[-30:]))\n', "").replace('print("LOG\\n" + "\\n".join(LOG))', 'if erros:\n    print("LOG\\n" + "\\n".join(LOG[-20:]))').replace("        PG = {}\n", "")
t = t.replace('        ok(t and "4 nota', '        ok("4 nota')
# 200 notas de uma vez
t = t.replace('        pg.select_option("#f2", "suspeita")', '''        muitos = [{"name": f"m{i}.xml", "mimeType": "text/xml", "buffer": T.nfe(1000 + i).encode()} for i in range(200)]
        ini = time.time()
        pg.set_input_files("#arq", muitos)
        pg.wait_for_function("document.querySelector('#ret').innerText.includes('200 nota(s) recebida(s)')", timeout=90000)
        ok(True, f"200 notas de uma vez em {time.time() - ini:.0f} s")
        pg.select_option("#f2", "suspeita")''', 1)
(A / "prints.py").write_text(t, encoding="utf-8", newline="\n")
print("ajustado")
