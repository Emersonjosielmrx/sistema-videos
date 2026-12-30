# -*- coding: utf-8 -*-
"""Fluxo temporário: confere se narração (oficina) e transcrição (roteador) estão funcionando hoje. Usa só voz de IA, nenhum áudio de pessoa.
Desliga o fluxo no fim."""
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
from hermes_base import Fluxo, grava, oficina, OFICINA, ROTEADOR  # noqa: E402
import n8n_servidor as s  # noqa: E402

cam = "teste-" + uuid.uuid4().hex
job = "z3dteste" + uuid.uuid4().hex[:8]
f = Fluxo("🧪 teste de voz do vídeo 3D (temporário, desligado)", tempo_max=120)
w = f.webhook("🔔 teste", cam, [0, 0], metodo="POST")
nar = oficina(f, "🛠️ narra", "narrar", "={{ JSON.stringify({ job: '" + job + "', segmentos: [{ n: 0, texto: 'Quando a pessoa já avisa que vai sumir.' }] }) }}", [220, 0], tempo=60000)
mp3 = f.no("⬇️ mp3", "n8n-nodes-base.httpRequest", 4.2, {"url": OFICINA.replace("/api", "/arquivo") + f"/trabalho/{job}/narra_00.mp3",
           "options": {"response": {"response": {"responseFormat": "file", "neverError": True}}}}, [440, 0], onError="continueRegularOutput")
tr = f.no("👂 transcreve", "n8n-nodes-base.httpRequest", 4.2, {
    "method": "POST", "url": "http://157.173.207.22:20128/v1/audio/transcriptions", "authentication": "predefinedCredentialType", "nodeCredentialType": "openAiApi",
    "sendBody": True, "contentType": "multipart-form-data", "bodyParameters": {"parameters": [
        {"parameterType": "formBinaryData", "name": "file", "inputDataFieldName": "data"}, {"name": "model", "value": "groq/whisper-large-v3-turbo"},
        {"name": "response_format", "value": "verbose_json"}, {"name": "timestamp_granularities[]", "value": "word"}]},
    "options": {"timeout": 60000, "response": {"response": {"neverError": True}}}}, [660, 0], ROTEADOR, onError="continueRegularOutput")
f.cadeia(w, nar, mp3, tr, f.responde_json("📤 cru", "{ narra: $('🛠️ narra').first().json, ouviu: $json }", [880, 0]))
grava(f, A, "teste_voz.json")
wid = s.importa(A / "teste_voz.json")
try:
    time.sleep(2)
    t = time.time()
    r = urllib.request.urlopen(urllib.request.Request("https://webhookn8n6.inovareinteligenciaartificial.com/webhook/" + cam, data=b"{}",
                               headers={"Content-Type": "application/json", "User-Agent": "Mozilla/5.0"}, method="POST"), timeout=110).read().decode()
    print(f"{time.time() - t:.1f}s", r[:3500])
except Exception as e:  # noqa: BLE001
    print("FALHOU", e)
finally:
    print("desliga:", s.api("POST", f"/workflows/{wid}/deactivate")[0], wid)
