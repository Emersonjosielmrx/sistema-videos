# -*- coding: utf-8 -*-
"""Só lê: tamanho dos fluxos publicados e das notas (o que pesa ao abrir no n8n). Uma lista + 1 leitura por fluxo escolhido."""
import json
import sys
from concurrent.futures import ThreadPoolExecutor

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
sys.path.insert(0, r"D:\hipercool-materiais\fluxos-n8n\ferramentas")
import n8n_servidor as s  # noqa: E402

IDS = ["ZuqCqKmJSYbizPYe", "pgYN8N8hHBmpdUe8", "MR3RUzZzuskgdiYG", "1zR2eYFcYwnsDRoe"]
st, r = s.api("GET", "/workflows?limit=100", tempo=90)
rec = sorted(r.get("data", []), key=lambda w: w.get("updatedAt", ""), reverse=True)[:14]
IDS += [w["id"] for w in rec if w["id"] not in IDS]


def ve(i):
    st, w = s.api("GET", f"/workflows/{i}", tempo=60)
    if st != 200:
        return f"{i} ERRO {st}"
    ns = w["nodes"]
    notas = [n for n in ns if n["type"].endswith("stickyNote")]
    cod = sorted(((len(json.dumps(n["parameters"], ensure_ascii=False)), n["name"]) for n in ns), reverse=True)[:3]
    nt = [(n["parameters"].get("width"), n["parameters"].get("height"), len(n["parameters"].get("content", "")), n["parameters"].get("content", "").count("# ")) for n in notas]
    return f"{i} {'ON ' if w['active'] else 'off'} {len(ns):3} nós {len(json.dumps(w, ensure_ascii=False)) // 1024:5} KB | {w['name'][:75]}\n     maiores: {cod}\n     notas (larg, alt, letras): {nt}"


with ThreadPoolExecutor(3) as ex:
    print("\n".join(ex.map(ve, IDS)))
