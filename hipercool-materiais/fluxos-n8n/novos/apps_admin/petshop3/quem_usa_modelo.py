# -*- coding: utf-8 -*-
"""Só leitura: fluxos ATIVOS do n8n6 que chamam modelos antigravity/* (parados em 29/12/2026: erro 403 da conta)."""
import json
import re
import sys

sys.path.insert(0, r"D:\hipercool-materiais\fluxos-n8n\ferramentas")
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
import n8n_servidor as s  # noqa: E402

n = 0
for f in s.todos(ativos=True):
    t = json.dumps(f["nodes"], ensure_ascii=False)
    m = sorted(set(re.findall(r"antigravity/[\w.\-]+", t)))
    if m:
        n += 1
        print(f["id"], ",".join(x.split("/")[1] for x in m), "| reserva gemini/:", "gemini/gemini" in t, "|", f["name"][:80])
print("total:", n)
