# -*- coding: utf-8 -*-
"""Teste de ponta a ponta do Sorteio PRO pelos webhooks (modo ensaio: nada vai ao Instagram). Apaga a conta de teste no fim."""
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


for p in ("/webhook/srt-criar", "/webhook/srt-painel", "/webhook/srt-ver?c=x"):
    with urllib.request.urlopen(B + p, timeout=60) as r:
        print("página", p, r.status, len(r.read()))
c = api(acao="cadastro", nome="Teste Srt Loja", responsavel="Teste", senha="<SEGREDO_REMOVIDO>",
        negocio="Doceria artesanal em Belém. Bolos de pote R$ 12, bolo inteiro a partir de R$ 90. Entrega em Belém. Aberto de terça a domingo, 9h às 19h.")
print("cadastro", c)
conta = c["conta"]
t = api(acao="login", conta=conta, login="dono", senha="<SEGREDO_REMOVIDO>")["token"]
s = api(token=t, acao="sorteio_salvar", titulo="Sorteio de teste", premio="Bolo inteiro de chocolate", media_id="midia-teste-1",
        exigir_marcar=1, max_entradas=3, fim="2026-12-31T23:00:00Z")
cod = s["codigo"]
print("ativar", api(token=t, acao="sorteio_ativar", codigo=cod))
igid = "ensaio-" + str(api(token=t, acao="eu")["conta"]["id"])
# a conta de ensaio ganha o ig_id 'ensaio-<id>' no 1º comentário simulado
print("sim", api(token=t, acao="teste_comentario", codigo=cod, usuario="maria.teste", texto="Quero! @joana", confirmar=False)["acoes"][0]["texto"])
# evento real pelo webhook repassado (como o fluxo original manda)
ev = {"eventType": "comment", "entryId": igid, "mediaId": "midia-teste-1", "commentId": "c-real-1", "fromUserId": "u-joana", "fromUsername": "joana.teste",
      "text": "Eu quero @maria.teste", "isReply": False}
print("evento comentário:", post("/webhook/srt-eventos", {"segredo": SEG, "evento": ev}))
print("evento sem segredo:", post("/webhook/srt-eventos", {"segredo": "errado", "evento": ev}))
time.sleep(4)
v = api(token=t, acao="sorteio_ver", codigo=cod)
print("entradas:", [(e["numero"], e["username"], e["resposta"][:50]) for e in v["entradas"]])
# botão confirmar no direct (postback de quick reply)
post("/webhook/srt-eventos", {"segredo": SEG, "evento": {"eventType": "message", "entryId": igid, "senderId": "u-joana", "quickReplyPayload": "srt:" + cod, "text": "Quero participar ✅"}})
time.sleep(6)
# pergunta no direct → IA
post("/webhook/srt-eventos", {"segredo": SEG, "evento": {"eventType": "message", "entryId": igid, "senderId": "u-joana", "text": "Oi! Quais são meus números e quanto custa o bolo de pote?"}})
time.sleep(14)
cv = api(token=t, acao="conversas")["conversas"]
jo = [x for x in cv if x["user_id"] == "u-joana"][0]
msgs = api(token=t, acao="conversa_ver", id=jo["id"])["mensagens"]
for m in msgs:
    print("  ", m["de"], "|", m["texto"][:220])
print("ações:", [(a["tipo"], a["status"], a["erro"][:60]) for a in api(token=t, acao="acoes")["acoes"]][:12])
json.dump({"conta": conta, "codigo": cod}, open("teste_real_ids.json", "w"))
