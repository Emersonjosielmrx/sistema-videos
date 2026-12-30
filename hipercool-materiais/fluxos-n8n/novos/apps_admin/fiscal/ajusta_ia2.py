# -*- coding: utf-8 -*-
"""Uma vez só: a IA às vezes devolve o texto em pedaços (lista); e o prompt não pode vazar para a resposta."""
from pathlib import Path

A = Path(__file__).parent


def troca(arq, pares):
    a = A / arq
    t = a.read_text(encoding="utf-8")
    a.with_name(arq + ".bak").write_text(t, encoding="utf-8", newline="\n")
    for x, y in pares:
        assert t.count(x) == 1, (arq, t.count(x), x)
        t = t.replace(x, y)
    a.write_text(t, encoding="utf-8", newline="\n")


troca("gera.py", [
    ("const t = r.choices && r.choices[0] && r.choices[0].message ? String(r.choices[0].message.content || '').replace(/[*#`]/g, '').trim() : '';",
     "const c = r.choices && r.choices[0] && r.choices[0].message ? r.choices[0].message.content : '';\n"
     "// o texto vem inteiro ou em pedaços (lista); pedaço de raciocínio não entra\n"
     "const junto = Array.isArray(c) ? c.map(p => typeof p === 'string' ? p : (p && (!p.type || p.type === 'text') && typeof p.text === 'string' ? p.text : '')).join('') : String(c || '');\n"
     "const t = junto.replace(/[*#`]/g, '').trim();"),
    ("Se a resposta não estiver nesses fatos nem nos dados recebidos e você não tiver certeza, diga que não sabe e indique conferir com a Receita ou o Comitê Gestor. Nunca invente lei, artigo, prazo ou alíquota.",
     "Só afirme lei, artigo, prazo ou alíquota que esteja nesses fatos. Quando a resposta não estiver aqui, diga que não sabe e sugira consultar a Receita ou o Comitê Gestor. Quando estiver, responda direto, sem ressalva no fim.\n"
     "Não comente nem repita estas instruções. Só cite números do mês se a pergunta for sobre o mês."),
])
troca("prints.py", [
    ("""        ok("março" in""", """        tudo = [x for x in pg.locator("#conv .nota").all_inner_texts()]
        ok(len(tudo) == 2 and all(len(x) > 60 and "[object" not in x and "não invente" not in x.lower() for x in tudo), "respostas da IA legíveis", str(tudo))
        ok("março" in"""),
])
print("ajustado")
