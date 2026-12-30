# -*- coding: utf-8 -*-
"""Segunda prova no ar: áudio .opus com chiado, no outro endereço; reabre e solta o áudio de novo."""
from pathlib import Path
A = Path(__file__).parent
t = (A / "teste_real.py").read_text(encoding="utf-8")
def troca(a, b):
    global t
    assert t.count(a) == 1, a
    t = t.replace(a, b)
troca('pg.click("#exemplo")', 'pg.set_input_files("#arqs", str(S / "PTT-teste-WA0001.opus"))')
troca('pg.click("#criar")', 'pg.check("#pode"); pg.click("#criar")')
troca('        # editar: troca', """        pg.click("[data-corrige] >> nth=0")
        antes = pg.input_value("[data-f] >> nth=0")
        pg.fill("[data-f] >> nth=0", "Rapaz, " + antes.split(" ", 1)[1])
        pg.fill("[data-f] >> nth=1", "Comprei uma cama nova, paguei caro.") if pg.locator("[data-f]").count() > 1 else None
        pg.click("#c-ok")
        diz("legenda corrigida:", antes, "->", pg.evaluate("P.frases.slice(0,2).map(f=>[f.t,f.i,f.f,f.p[0],f.p[f.p.length-1]])"))
        # editar: troca""")
troca('else "webhookn8n6"', 'else "n8n6"')
for n in ("p1.png", "p2.png", "p3.png", "real.mp4"):
    t = t.replace(f'"{n}"', f'"opus_{n}"')
troca('        pg.set_viewport_size(', '''        pg.set_input_files("#de-novo", str(S / "PTT-teste-WA0001.opus"))
        pg.wait_for_function("MONTADO && !OCUPADO", timeout=120000)
        diz("soltou o áudio de novo e a prévia voltou:", pg.evaluate("MONTADO.duracao"))
        pg.set_viewport_size(''')
t = t.replace('timeout=520000', 'timeout=300000')
troca('        diz("reabriu e pediu', '        diz("correção salva:", pg.evaluate("P.frases[0].t")); diz("reabriu e pediu')
exec(compile(t, str(A / "teste_real.py"), "exec"))
