# -*- coding: utf-8 -*-
"""Só leitura: mostra as últimas respostas do nó de IA do Assistente Fiscal (e o modelo que os outros fluxos no ar usam)."""
import json
import re
import sys

sys.path.insert(0, r"D:\hipercool-materiais\fluxos-n8n\ferramentas")
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
import n8n_servidor as s  # noqa: E402

W = "ZuqCqKmJSYbizPYe"
st, w = s.api("GET", f"/workflows/{W}", tempo=40)
print("config:", w["settings"])
vistos = 0
for situacao in ("", "&status=error"):
    st, r = s.api("GET", f"/executions?workflowId={W}&limit=60&includeData=true{situacao}", tempo=60)
    lista = r.get("data", [])
    print("execuções", situacao or "todas", st, len(lista))
    for e in lista:
        passos = (((e.get("data") or {}).get("resultData") or {}).get("runData") or {})
        for nome, dados in passos.items():
            if "IA responde" in nome and vistos < 3:
                vistos += 1
                print(e["id"], e["status"], json.dumps(dados, ensure_ascii=False)[:1500])
st, r = s.api("GET", "/workflows?limit=100&active=true", tempo=60)
usa = {}
for f in r.get("data", []):
    for m in re.findall(r"model: '([^']+)'", json.dumps(f["nodes"], ensure_ascii=False)):
        usa.setdefault(m, set()).add(f["name"][:40])
print({k: sorted(v)[:3] for k, v in usa.items()})
