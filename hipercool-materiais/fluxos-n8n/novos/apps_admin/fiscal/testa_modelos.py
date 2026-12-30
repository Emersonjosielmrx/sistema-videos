# -*- coding: utf-8 -*-
"""Fluxo temporário: faz a pergunta real do Assistente Fiscal a cada modelo do roteador e mostra a resposta crua. Desliga o fluxo no fim."""
import json
import sys
import time
import urllib.request
import uuid
from pathlib import Path

A = Path(__file__).parent
sys.path.insert(0, str(A.parent / "comum"))
sys.path.insert(0, r"D:\hipercool-materiais\fluxos-n8n\ferramentas")
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
from hermes_base import Fluxo, grava, chat, ia_http  # noqa: E402
import n8n_servidor as s  # noqa: E402
import gera  # noqa: E402

MODELOS = sys.argv[1:] or ["antigravity/gemini-3-flash", "gemini/gemini-3.5-flash-lite", "agy/gemini-3.8-flash-high", "gemini/gemini-2.5-flash-lite"]
CTX = {"pedido": "explicar nota", "documento": "55", "tipo": "saida", "emissao": "10/12/2026", "valor": 1000, "ibs": 0, "cbs": 0, "cst": None, "crt_do_emitente": "3", "motivo": "sem o grupo de IBS/CBS"}
cam = "teste-" + uuid.uuid4().hex
f = Fluxo("🧪 teste de modelos do fiscal (temporário, desligado)", tempo_max=120)
w = f.webhook("🔔 teste", cam, [0, 0], metodo="POST")
corpo = chat(gera.SIS, "JSON.stringify(" + json.dumps(CTX, ensure_ascii=False).replace("{", "{ ").replace("}", " }") + ")", modelo="__M__", tokens=900, temp=0.2).replace("'__M__'", "$json.body.m")
ia = ia_http(f, "🤖 IA", corpo, [220, 0], tempo=40000)
f.cadeia(w, ia, f.responde_json("📤 cru", "$json", [440, 0]))
grava(f, A, "teste_modelos.json")
wid = s.importa(A / "teste_modelos.json")
try:
    time.sleep(2)
    for m in MODELOS:
        t = time.time()
        try:
            r = json.load(urllib.request.urlopen(urllib.request.Request("https://webhookn8n6.inovareinteligenciaartificial.com/webhook/" + cam, data=json.dumps({"m": m}).encode(),
                                                 headers={"Content-Type": "application/json", "User-Agent": "Mozilla/5.0"}, method="POST"), timeout=100))
        except Exception as e:  # noqa: BLE001
            r = {"falhou": str(e)}
        txt = r["choices"][0]["message"].get("content") if r.get("choices") else None
        print(f"== {m} {time.time() - t:.1f}s", "\n" + txt if txt else json.dumps(r, ensure_ascii=False)[:700])
finally:
    print("desliga:", s.api("POST", f"/workflows/{wid}/deactivate")[0], wid)
