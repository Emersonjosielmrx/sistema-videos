# -*- coding: utf-8 -*-
"""Fluxo temporário: quais modelos do roteador transcrevem áudio hoje, e com que precisão de tempo.
Usa só voz de IA (nenhum áudio de pessoa). Desliga o fluxo no fim."""
import base64
import json
import re
import sys
import time
import unicodedata
import urllib.request
import uuid
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

A = Path(__file__).parent
sys.path.insert(0, str(A.parent / "comum"))
sys.path.insert(0, r"D:\hipercool-materiais\fluxos-n8n\ferramentas")
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
from hermes_base import Fluxo, grava, oficina, para_arquivo, ROTEADOR  # noqa: E402
import n8n_servidor as s  # noqa: E402

PUB = "https://webhookn8n6.inovareinteligenciaartificial.com"
BASE = "http://157.173.207.22:20128/v1"
cam, job = "teste-" + uuid.uuid4().hex, "z3dteste" + uuid.uuid4().hex[:8]
TEXTO = ("Rapaz, é um negócio muito engraçado! Bicho, mas eu não vou te contar nada. Se ligar e eu não te atender, é porque eu tô dormindo. "
         "Eu paguei, deu uma horinha, já estava aqui em casa.")
f = Fluxo("🧪 teste de transcrição do vídeo 3D (temporário, desligado)", tempo_max=150)
w = f.webhook("🔔 teste", cam, [0, 0], metodo="POST")
modo = lambda m: "={{ $json.body.modo === '" + m + "' }}"  # noqa: E731
s1, s2, s3 = f.se("🔀 narra?", modo("narra"), [200, 0]), f.se("🔀 lista?", modo("lista"), [400, 100]), f.se("🔀 whisper?", modo("whisper"), [600, 200])
nar = oficina(f, "🛠️ narra", "narrar", "={{ JSON.stringify({ job: '" + job + "', segmentos: [{ n: 0, texto: $json.body.texto }] }) }}", [400, -200], tempo=60000)
rot = lambda nome, d, pos: f.no(nome, "n8n-nodes-base.httpRequest", 4.2, {"authentication": "predefinedCredentialType", "nodeCredentialType": "openAiApi",  # noqa: E731
                                "options": {"timeout": 90000, "response": {"response": {"neverError": True}}}, **d}, pos, ROTEADOR, onError="continueRegularOutput")
lis = rot("🌐 modelos", {"url": BASE + "/models"}, [600, 0])
arq = para_arquivo(f, "🧩 arquivo", "body.b64", "audio/mpeg", [800, 100])
whi = rot("👂 whisper", {"method": "POST", "url": BASE + "/audio/transcriptions", "sendBody": True, "contentType": "multipart-form-data", "bodyParameters": {"parameters": [
    {"parameterType": "formBinaryData", "name": "file", "inputDataFieldName": "data"}, {"name": "model", "value": "={{ $('🔔 teste').first().json.body.m }}"},
    {"name": "response_format", "value": "verbose_json"}, {"name": "timestamp_granularities[]", "value": "word"}]}}, [1000, 100])
cht = rot("🤖 ouve", {"method": "POST", "url": BASE + "/chat/completions", "sendBody": True, "specifyBody": "json", "jsonBody":
    "={{ JSON.stringify({ model: $json.body.m, temperature: 0, max_tokens: 4000, messages: [{ role: 'user', content: [{ type: 'text', text: $json.body.p }, "
    "{ type: 'input_audio', input_audio: { data: $json.body.b64, format: 'mp3' } }] }] }) }}"}, [800, 300])
f.liga(w, s1); f.liga(s1, nar, 0); f.liga(s1, s2, 1); f.liga(s2, lis, 0); f.liga(s2, s3, 1); f.liga(s3, arq, 0); f.liga(s3, cht, 1); f.liga(arq, whi)  # noqa: E702
f.liga(lis, f.responde_json("📤 modelos", "($json.data || []).map(m => m.id).filter(i => /whisper|transcri|audio|speech|stt|scribe|nova-|gemini\\//i.test(i))", [800, -100]))
for i, n in enumerate((nar, whi, cht)):
    f.liga(n, f.responde_json(f"📤 cru {i}", "$json", [1250, i * 200 - 100]))
grava(f, A, "teste_ouvir.json")
wid = s.importa(A / "teste_ouvir.json")
norm = lambda t: re.sub("[^a-z0-9]", "", "".join(c for c in unicodedata.normalize("NFKD", t.lower()) if not unicodedata.combining(c)))  # noqa: E731


def chama(**d):
    t = time.time()
    try:
        r = urllib.request.urlopen(urllib.request.Request(PUB + "/webhook/" + cam, data=json.dumps(d).encode(), headers={"Content-Type": "application/json", "User-Agent": "Mozilla/5.0"}, method="POST"), timeout=130)
        return json.loads(r.read().decode()), time.time() - t
    except Exception as e:  # noqa: BLE001
        return {"falhou": str(e)[:200]}, time.time() - t


try:
    time.sleep(2)
    n, _ = chama(modo="narra", texto=TEXTO)
    certo = [(norm(x["w"]), x["t"], x["t"] + x["d"]) for x in n["trechos"][0]["palavras"]]
    b64 = base64.b64encode(urllib.request.urlopen(urllib.request.Request(f"{PUB}/videos/arquivo/trabalho/{job}/narra_00.mp3", headers={"User-Agent": "Mozilla/5.0"}), timeout=40).read()).decode()
    ms, _ = chama(modo="lista")
    print("duração", n["trechos"][0]["duracao"], "s |", len(certo), "palavras | modelos:", json.dumps(ms)[:2500])
    P = 'Transcreva este áudio em português do Brasil, palavra por palavra, sem corrigir a fala. Devolva SOMENTE JSON: {"palavras":[{"w":"palavra","i":inicio_em_segundos,"f":fim_em_segundos}]} com 2 casas decimais.'
    lista = ms if isinstance(ms, list) else []
    wh = [m for m in lista if re.search("whisper|transcri|scribe|nova-", m, re.I) and not m.startswith("groq/")][:5]
    ped = [("whisper", "openrouter/openai/whisper-large-v3-turbo"), ("whisper", "openrouter/openai/whisper-1"), ("chat", "gemini/gemini-2.5-flash-lite"), ("chat", "gemini/gemini-2.5-flash"), ("chat", "gemini/gemini-3.1-flash-lite")]
    with ThreadPoolExecutor(1) as ex:
        res = list(ex.map(lambda x: chama(modo=x[0], m=x[1], b64=b64, p=P), ped))
    for (mo, m), (r, seg) in zip(ped, res):
        ws = [(norm(x["word"]), x["start"], x["end"]) for x in r.get("words") or []]
        if mo == "chat" and r.get("choices"):
            c = r["choices"][0]["message"].get("content") or ""
            c = "".join(x.get("text", "") for x in c) if isinstance(c, list) else c
            try:
                ws = [(norm(x["w"]), float(x["i"]), float(x["f"])) for x in json.loads(c[c.index("{"):c.rindex("}") + 1])["palavras"]]
            except (ValueError, KeyError, TypeError):
                r = {"cru": c[:300]}
        if not ws:
            print(f"-- {m} {seg:.1f}s SEM PALAVRAS", json.dumps(r, ensure_ascii=False)[:300])
            continue
        iguais = [(a, b) for a, b in zip(certo, ws) if a[0] == b[0]]
        er = sorted(abs(a[1] - b[1]) for a, b in iguais) or [9]
        print("   respondeu como:", r.get("model"), "| uso:", json.dumps(r.get("usage"))[:200], "| primeiras:", ws[:3])
        print(f"OK {m} {seg:.1f}s | {len(ws)} palavras, {len(iguais)} na mesma posição | erro do início: meio {er[len(er) // 2]:.2f} s, pior {er[-1]:.2f} s")
finally:
    print("desliga:", s.api("POST", f"/workflows/{wid}/deactivate")[0], wid)
