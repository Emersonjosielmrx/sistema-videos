# -*- coding: utf-8 -*-
"""Acrescenta no 'Sorteio parte 1' (zyUVNOKI9UPm3Tz6) UM nó que repassa os eventos para o Sorteio PRO. Não mexe em mais nada.
Backup: original_antes.json (baixado antes). Gera original_novo.json para importar."""
import json
import sys
import uuid

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
SEG = open(".segredo_eventos").read().strip()
w = json.load(open("original_antes.json", encoding="utf-8"))
NOME = "📨 Repassa para o Sorteio PRO"
if any(n["name"] == NOME for n in w["nodes"]):
    print("já tem o nó; nada a fazer"); sys.exit(0)
gat = next(n for n in w["nodes"] if n["type"].endswith("instagramTrigger"))
x, y = gat["position"]
w["nodes"].append({"parameters": {"method": "POST", "url": "https://webhookn8n6.inovareinteligenciaartificial.com/webhook/srt-eventos",
                                  "sendBody": True, "specifyBody": "json",
                                  "jsonBody": "={{ JSON.stringify({ segredo: '" + SEG + "', evento: $json }) }}",
                                  "options": {"timeout": 15000, "response": {"response": {"neverError": True}}}},
                   "id": str(uuid.uuid4()), "name": NOME, "type": "n8n-nodes-base.httpRequest", "typeVersion": 4.2,
                   "position": [x + 260, y + 420], "onError": "continueRegularOutput"})
saidas = w["connections"].setdefault(gat["name"], {"main": []})["main"]
while len(saidas) < 4:
    saidas.append([])
for i in (0, 1, 3):  # 0 = mensagens (inclui botão), 1 = postbacks, 3 = comentários
    saidas[i].append({"node": NOME, "type": "main", "index": 0})
json.dump(w, open("original_novo.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("ok:", len(w["nodes"]), "nós; saídas ligadas:", [len(s) for s in saidas])
