from pathlib import Path
A = Path(__file__).parent
p = A / "painel.html"; t = p.read_text(encoding="utf-8"); n = t
def tr(a, b):
    global n
    assert n.count(a) == 1, (n.count(a), a)
    n = n.replace(a, b)
tr('''.map(f => f.t).join(' '))}”</p>''', '''.map(f => f.t).join(' '))}” <button class="btn pq" data-corrige>Corrigir a legenda</button></p>''')
tr('''    $$('[data-m]', d).forEach(''', '''    const co = $('[data-corrige]', d); if (co) co.onclick = () => corrige(x);
    $$('[data-m]', d).forEach(''')
tr('''function desenhaPartes() {''', '''// texto corrigido → palavras com tempo: mesma quantidade mantém os tempos; senão divide a frase pelo tamanho das palavras
function refaz(f, txt) {
  const ws = txt.trim().split(/\\s+/).filter(Boolean); if (!ws.length || ws.join(' ') === f.t) return false;
  if (ws.length === f.p.length) f.p = f.p.map((p, i) => [ws[i], p[1], p[2]]);
  else { const tot = ws.reduce((s, w) => s + w.length + 1, 0); let t = f.i; f.p = ws.map(w => { const d = (f.f - f.i) * (w.length + 1) / tot, r = [w, +t.toFixed(2), +(t + d).toFixed(2)]; t += d; return r; }); }
  f.t = ws.join(' '); return true;
}
function corrige(x) {
  const fs = P.frases.slice(x.de, x.ate + 1);
  modal(`<h3>Corrigir a legenda</h3><p class="mu pq" style="margin:6px 0 10px">Muda só o texto escrito. O áudio continua igual.</p>${fs.map(f => `<textarea data-f maxlength="400" style="min-height:60px;margin-bottom:8px">${esc(f.t)}</textarea>`).join('')}<div class="acoes"><button class="btn" data-fechar>Cancelar</button><button class="btn pri" id="c-ok">Salvar</button></div>`,
    m => { $('#c-ok', m).onclick = () => { const mexeu = $$('[data-f]', m).map((e, i) => refaz(fs[i], e.value)).some(Boolean); m.fechar(); if (mexeu) { CORTES = {}; desenhaPartes(); mudou(); } }; });
}
function desenhaPartes() {''')
(A / "painel.html.bak4").write_text(t, encoding="utf-8", newline="\n"); p.write_text(n, encoding="utf-8", newline="\n")
q = A / "teste_opus.py"; s = q.read_text(encoding="utf-8-sig")
a = "troca('else \"webhookn8n6\"'"
assert s.count(a) == 1
s = s.replace(a, '''troca('        # editar: troca', """        pg.click("[data-corrige] >> nth=0")
        antes = pg.input_value("[data-f] >> nth=0")
        pg.fill("[data-f] >> nth=0", "Rapaz, " + antes.split(" ", 1)[1])
        pg.fill("[data-f] >> nth=1", "Comprei uma cama nova, paguei caro.") if pg.locator("[data-f]").count() > 1 else None
        pg.click("#c-ok")
        diz("legenda corrigida:", antes, "->", pg.evaluate("P.frases.slice(0,2).map(f=>[f.t,f.i,f.f,f.p[0],f.p[f.p.length-1]])"))
        # editar: troca""")
''' + a)
s = s.replace("exec(compile", '''troca('        diz("reabriu e pediu', '        diz("correção salva:", pg.evaluate("P.frases[0].t")); diz("reabriu e pediu')
exec(compile''')
q.write_text(s, encoding="utf-8", newline="\n"); print("ok")
