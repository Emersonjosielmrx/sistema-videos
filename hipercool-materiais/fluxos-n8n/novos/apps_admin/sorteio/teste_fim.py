# -*- coding: utf-8 -*-
"""Continua o teste: botão confirmar (ensaio finge que segue) → sorteio → anúncio → página pública."""
import json
import sys
import time
import urllib.request

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
B = "https://webhookn8n6.inovareinteligenciaartificial.com"
SEG = open(".segredo_eventos").read().strip()


def post(c, d):
    r = urllib.request.Request(B + c, data=json.dumps(d).encode(), headers={"Content-Type": "application/json"}, method="POST")
    return json.load(urllib.request.urlopen(r, timeout=120))


def api(**d):
    return post("/webhook/srt-api", d)


ids = json.load(open("teste_real_ids.json"))
t = api(acao="login", conta=ids["conta"], login="dono", senha="<SEGREDO_REMOVIDO>")["token"]
cod = ids["codigo"]
igid = "ensaio-" + str(api(token=t, acao="eu")["conta"]["id"])
if "--botao" in sys.argv: post("/webhook/srt-eventos", {"segredo": SEG, "evento": {"eventType": "message", "entryId": igid, "senderId": "u-joana", "quickReplyPayload": "srt:" + cod, "text": "Quero participar ✅"}})
time.sleep(15 if "--botao" in sys.argv else 0)
v = api(token=t, acao="sorteio_ver", codigo=cod)
print("participantes:", [(p["username"], bool(p["confirmado_em"]), p["segue"]) for p in v["participantes"]], "| válidas:", v["sorteio"]["validas"])
r = api(token=t, acao="sorteio_sortear", codigo=cod)
print("sorteio:", [(g["numero"], g["username"]) for g in r["resultado"]["ganhadores"]], "suplentes:", [g["username"] for g in r["resultado"]["suplentes"]])
a = api(token=t, acao="sorteio_anunciar", codigo=cod)
print("anúncio:", [(x["tipo"], x["teste"]) for x in a["acoes"]])
p = api(acao="pub_sorteio", codigo=cod)["sorteio"]
print("público:", p["status"], p["validas"], "cadeado ok:", bool(p["semente_hash"]), "chave revelada:", bool(p["resultado"]["semente"]))
print("ações:", [(x["tipo"], x["status"]) for x in api(token=t, acao="acoes")["acoes"]][:8])
