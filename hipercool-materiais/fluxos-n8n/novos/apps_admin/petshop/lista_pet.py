# -*- coding: utf-8 -*-
"""Lista os fluxos do Pet shop no n8n6 (id, ativo, nome) e, com --resolve, desativa as cópias novas e atualiza as originais."""
import json
import sys
from pathlib import Path

sys.path.insert(0, r"D:\hipercool-materiais\fluxos-n8n\ferramentas")
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
import n8n_servidor as s  # noqa: E402

todos, cur = [], ""
while True:
    st, r = s.api("GET", "/workflows?limit=250" + (f"&cursor={cur}" if cur else ""))
    todos += r.get("data", [])
    cur = r.get("nextCursor")
    if not cur:
        break
pet = [w for w in todos if "Pet shop ao vivo" in w["name"]]
for w in pet:
    print(w["id"], "ON " if w["active"] else "off", w["updatedAt"][:19], repr(w["name"][:70]))
if "--resolve" in sys.argv:
    ORIG = {"1": "pgYN8N8hHBmpdUe8", "2": "MR3RUzZzuskgdiYG"}
    for num, arq in (("1", "petshop_painel.json"), ("2", "petshop_tela.json")):
        novo = json.loads(Path(arq).read_text(encoding="utf-8"))
        for w in pet:  # cópias criadas por engano: desativa (não apaga)
            if w["id"] not in ORIG.values() and w["name"].startswith(f"🐶 Pet shop ao vivo · {num} "):
                print("desativa cópia", w["id"], s.api("POST", f"/workflows/{w['id']}/deactivate")[0])
        corpo = {k: novo[k] for k in ("name", "nodes", "connections", "settings") if k in novo}
        print("atualiza", ORIG[num], s.api("PUT", f"/workflows/{ORIG[num]}", corpo)[0], s.api("POST", f"/workflows/{ORIG[num]}/activate")[0])
