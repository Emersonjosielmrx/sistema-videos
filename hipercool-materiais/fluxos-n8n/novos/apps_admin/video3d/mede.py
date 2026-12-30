# -*- coding: utf-8 -*-
"""Mede cada pedido da API no ar, um por vez (voz de IA). Cria uma conta de teste."""
import base64
import json
import random
import subprocess
import time
import urllib.error
import urllib.request

B = "https://webhookn8n6.inovareinteligenciaartificial.com/webhook/"
UA = {"User-Agent": "Mozilla/5.0", "Content-Type": "application/json"}
TK = ""


def chama(acao, **d):
    t = time.time()
    try:
        r = urllib.request.urlopen(urllib.request.Request(B + "v3d-api", data=json.dumps({"acao": acao, "token": TK, **d}).encode(), headers=UA), timeout=250)
        st, x = r.status, r.read().decode()
    except urllib.error.HTTPError as e:
        st, x = e.code, e.read().decode("utf-8", "replace")
    except Exception as e:  # noqa: BLE001
        st, x = 0, str(e)
    print(f"{acao}: {st} em {time.time() - t:.1f}s | {x[:260]}", flush=True)
    try:
        return json.loads(x)
    except ValueError:
        return {}


TK = chama("cadastro", nome="Teste Mede", senha="t" + str(random.randrange(10**9, 10**10))).get("token", "")
chama("eu")
n = chama("narrar", voz="homem", textos=["Rapaz, esse meu cachorro é muito engraçado. Eu comprei uma cama nova pra ele. Aí ele foi dormir em cima da minha!"])
mp3 = urllib.request.urlopen(urllib.request.Request(B + f"v3d-voz?j={n['job'][3:]}&n=0", headers=UA), timeout=60).read()
wav = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", "-", "-ar", "16000", "-ac", "1", "-f", "wav", "-"], input=mp3, capture_output=True).stdout
print("wav", len(wav))
for _ in range(2):
    chama("transcrever", b64=base64.b64encode(wav).decode())
fr = [{"a": 0, "d": 2.5, "t": "Rapaz, esse meu cachorro é muito engraçado."}, {"a": 0, "d": 2, "t": "Eu comprei uma cama nova pra ele."}, {"a": 0, "d": 2.5, "t": "Aí ele foi dormir em cima da minha!"}]
for _ in range(2):
    chama("roteiro", jeito="engracado", tamanho="curto", contexto="", frases=fr)
