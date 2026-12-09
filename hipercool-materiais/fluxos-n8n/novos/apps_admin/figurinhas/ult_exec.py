# -*- coding: utf-8 -*-
"""Lista as últimas execuções do fluxo de Figurinhas e mostra os nós da última que pegou figurinha."""
import json
import sys
import urllib.request

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
k = open(r"D:\hipercool-materiais\fluxo-anuncio-api\n8n6_chave.txt", encoding="utf-8").read().strip()
W = sys.argv[1] if len(sys.argv) > 1 else "gXhykfcLTe4aHOuP"
B = "https://n8n6.inovareinteligenciaartificial.com/api/v1/executions"
ls = json.load(urllib.request.urlopen(urllib.request.Request(f"{B}?workflowId={W}&limit=12", headers={"X-N8N-API-KEY": k}), timeout=60))["data"]
for e in ls:
    print(e["id"], e["status"], e.get("mode"), e["startedAt"], e.get("stoppedAt"))
mostrados = 0
for e in ls:
    d = json.load(urllib.request.urlopen(urllib.request.Request(f"{B}/{e['id']}?includeData=true", headers={"X-N8N-API-KEY": k}), timeout=60))
    rd = d["data"]["resultData"]
    nomes = list(rd["runData"].keys())
    if len(nomes) <= 3 and not rd.get("error"):
        continue
    print("\n######", e["id"], e["status"], nomes)
    if rd.get("error"):
        print("ERRO:", json.dumps(rd["error"], ensure_ascii=False)[:1500])
    for nome, runs in rd["runData"].items():
        for r in runs:
            print("==", nome, r.get("executionStatus"), (r.get("error") or {}).get("message", ""), (r.get("error") or {}).get("description", ""))
            for saida in (r.get("data") or {}).get("main", []) or []:
                for it in (saida or [])[:1]:
                    js = json.dumps(it.get("json"), ensure_ascii=False)
                    print("   ", js[:600])
                    if it.get("binary"):
                        print("    binário:", {b: {kk: v for kk, v in x.items() if kk != "data"} for b, x in it["binary"].items()})
    mostrados += 1
    if mostrados >= 2:
        break
