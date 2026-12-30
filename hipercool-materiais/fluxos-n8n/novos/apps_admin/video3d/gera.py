# -*- coding: utf-8 -*-
"""Gera o fluxo 🎬 Vídeo 3D com áudios do WhatsApp (video3d.json). `gera.py publica` cria ou atualiza no n8n6 pelo nome."""
import base64
import hashlib
import json
import subprocess
import sys
from pathlib import Path

A = Path(__file__).parent
sys.path.insert(0, str(A.parent / "comum"))
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
from hermes_base import Fluxo, pagina, postgres, ia_http, switch, grava, para_arquivo, OFICINA, IP  # noqa: E402

COR = "#8B5CF6"
f = Fluxo("🎬 Vídeo 3D com áudios do WhatsApp · limpa o som, escolhe os cortes, monta as cenas e grava o MP4 no navegador", tempo_max=300)
# o áudio das pessoas passa pelo fluxo só para transcrever: nenhuma execução fica gravada
f.settings.update({"saveDataSuccessExecution": "none", "saveDataErrorExecution": "none", "saveManualExecutions": False, "timezone": "America/Sao_Paulo"})

f.nota("""## 🎬 VÍDEO 3D COM ÁUDIOS DO WHATSAPP
Solte os áudios na página. O sistema limpa o som, transcreve, escolhe os cortes, monta as cenas 3D e grava o MP4 vertical.

**Como usar**
1. Abra `/webhook/v3d-painel`
2. Crie a conta
3. Solte os áudios ou use o exemplo
4. Revise, veja a prévia e baixe

**Bom saber**
- O vídeo é gravado no computador de quem usa (Chrome ou Edge)
- O áudio não fica guardado no servidor
- **Nada é postado sozinho**""", [-640, -480], 420, 580, 6)
f.nota("## 1️⃣ PÁGINA 📄 e MOTOR 3D 📦\nO motor e os modelos ficam no banco, para o fluxo abrir leve.", [-180, -480], 740, 640, 7)
f.nota("## 2️⃣ API 🔌 + IA 🤖 + VOZ 🎙️\n🐘 **v3d_api** confere a conta e os limites. Responde na hora com o número da tarefa e trabalha em segundo plano: 👂 transcreve no servidor próprio, 🤖 escreve o roteiro. Se falhar, vai a reserva.", [600, -480], 1960, 640, 4)
f.nota("## 3️⃣ VOZ DA NARRAÇÃO 🔊\nEntrega o MP3 que a oficina gravou (some em 48 h).", [-180, 200], 740, 320, 3)
f.nota("## 4️⃣ FAXINA ⏰\nTodo dia às 4h apaga sessões vencidas.", [600, 200], 560, 320, 5)

# listas que a IA pode usar saem do próprio motor (uma fonte só)
js64 = base64.b64encode((A / "cenas.js").read_bytes()).decode()
cod = f"import('data:text/javascript;base64,{js64}').then(m => console.log(JSON.stringify(Object.fromEntries(['LUGARES','OBJETOS','EMOCOES','ICONES','PESSOAS'].map(k => [k, Object.keys(m[k])])))))"
r = subprocess.run(["node", "--input-type=module"], input=cod.encode(), capture_output=True, timeout=30)
assert r.returncode == 0, r.stderr.decode()[-500:]
prepara = (A / "prepara.js").read_text(encoding="utf-8")
for k, v in json.loads(r.stdout).items():
    assert f"__{k}__" in prepara, k
    prepara = prepara.replace(f"__{k}__", ", ".join(v))

# ── 1. página e arquivos do motor ──
versao = hashlib.sha1((A / "junta/motor.js").read_bytes() + (A / "junta/modelos.json").read_bytes()).hexdigest()[:10]
html = pagina(A / "painel.html", cor=COR, VERSAO=versao)
(A / "saida").mkdir(exist_ok=True)
(A / "saida/painel.html").write_text(html, encoding="utf-8")
w = f.webhook("🔔 Painel", "v3d-painel", [-120, -320])
f.liga(w, f.responde("📤 Painel", html, [120, -320]))
wa = f.webhook("🔔 Motor 3D (GET)", "v3d-arq", [-120, -80])
la = postgres(f, "🐘 Lê o arquivo", "SELECT tipo, corpo FROM v3d_arq($1)", "={{ String($json.query.n || '').replace(/[^a-z.]/g, '').slice(0, 30) || 'x' }}", [120, -80])
ra = f.responde("📤 Entrega o arquivo", "={{ $json.corpo }}", [360, -80], tipo="={{ $json.tipo }}", cache="public, max-age=31536000, immutable")
f.cadeia(wa, la, ra)

# ── 2. API ──
wp = f.webhook("🔔 API (POST)", "v3d-api", [660, -160], metodo="POST")
db = postgres(f, "🐘 v3d_api", "SELECT v3d_api($1::jsonb) AS r",
              "={{ JSON.stringify(Object.assign({}, (typeof $json.body === 'object' && $json.body) || {}, { b64: undefined, ip: " + IP + " })) }}", [880, -160])
sw = switch(f, "🔀 O que fazer?", [("IA", "={{ !!($json.r && $json.r.ok && $json.r.fazer === 'ia') }}"), ("narrar", "={{ !!($json.r && $json.r.ok && $json.r.fazer === 'narrar') }}")], [1100, -160])
f.cadeia(wp, db, sw)
ja = f.responde_json("📤 Já começou", "{ ok: true, tarefa: $json.r.tarefa }", [1320, -320])
pr = f.codigo("🧩 Prepara o pedido", prepara, [1500, -320])
au = f.se("🔀 É áudio?", "={{ $json.tipo === 'transcrever' }}", [1660, -320])
wa1 = para_arquivo(f, "🧩 Vira arquivo", "b64", "audio/wav", [1800, -400])
wh = f.no("👂 Transcritor (Whisper)", "n8n-nodes-base.httpRequest", 4.2, {
    "method": "POST", "url": "http://209.145.60.53:8000/v1/audio/transcriptions", "sendBody": True, "contentType": "multipart-form-data",
    "bodyParameters": {"parameters": [{"parameterType": "formBinaryData", "name": "file", "inputDataFieldName": "data"},
                                      {"name": "model", "value": "Systran/faster-whisper-small"}, {"name": "language", "value": "pt"},
                                      {"name": "response_format", "value": "verbose_json"}, {"name": "timestamp_granularities[]", "value": "word"}]},
    "options": {"timeout": 100000, "response": {"response": {"neverError": True}}}}, [1960, -400], onError="continueRegularOutput")
ia = ia_http(f, "🤖 IA escreve o roteiro", "={{ JSON.stringify($json.pedido) }}", [1880, -240], tempo=100000)
c1 = f.codigo("🧩 Confere", (A / "confere.js").read_text(encoding="utf-8"), [2120, -320])
ok = f.se("🔀 Deu certo?", "={{ !!$json.ok }}", [2260, -320])
i2 = ia_http(f, "🤖 IA reserva", "={{ JSON.stringify($('🧩 Prepara o pedido').first().json.reserva) }}", [2260, -120], tempo=100000)
for x in f.nos:  # sem repetir no mesmo modelo: a reserva entra mais rápido
    if x["name"].startswith("🤖"):
        x["retryOnFail"] = False
c2 = f.codigo("🧩 Confere a reserva", (A / "confere.js").read_text(encoding="utf-8"), [2400, -120])
ri = postgres(f, "🐘 Guarda a resposta", "SELECT v3d_guarda($1, $2::jsonb) AS r", "={{ [$('🐘 v3d_api').first().json.r.tarefa, JSON.stringify($json)] }}", [2380, -320])
f.liga(sw, ja, 0)
f.cadeia(ja, pr, au)
f.liga(au, wa1, 0)
f.liga(au, ia, 1)
f.cadeia(wa1, wh, c1, ok)
f.liga(ia, c1)
f.liga(ok, ri, 0)
f.liga(ok, i2, 1)
f.cadeia(i2, c2, ri)
nar = f.http("🎙️ Oficina narra", f"{OFICINA}/narrar", [1320, -120], metodo="POST", corpo_json="={{ JSON.stringify($json.r.pedido) }}", tempo=90000, nunca_erro=True, continua_no_erro=True)
rn = f.responde_json("📤 Responde (voz)", "Array.isArray($json.trechos) && $json.trechos.length && !$json.trechos.some(t => t.erro) ? { ok: true, job: $('🐘 v3d_api').first().json.r.pedido.job, trechos: $json.trechos } "
                     ": { ok: false, erro: 'A voz da narração não saiu agora. Tente de novo.' }", [1540, -120])
f.liga(sw, nar, 1)
f.liga(nar, rn)
f.liga(sw, f.responde_json("📤 Responde", "$json.r || { ok: false, erro: 'Sem resposta do banco' }", [1320, 20]), 2)

# ── 3. voz ──
wv = f.webhook("🔔 Voz (GET)", "v3d-voz", [-120, 340])
bv = f.http("🔊 Pega o MP3", OFICINA.replace("/api", "/arquivo") + "/trabalho/v3d{{ String($json.query.j || '').replace(/[^0-9a-f]/g, '').slice(0, 24) }}/narra_{{ String(parseInt($json.query.n, 10) || 0).padStart(2, '0') }}.mp3",
            [120, 340], formato="file", tempo=30000, continua_no_erro=True)
f.nos[-1]["parameters"]["url"] = "=" + f.nos[-1]["parameters"]["url"]
f.cadeia(wv, bv, f.responde_arquivo("📤 Entrega a voz", [360, 340], cache="private, max-age=3600"))

# ── 4. faxina ──
f.cadeia(f.agenda("⏰ Todo dia às 4h", "0 4 * * *", [660, 340]), postgres(f, "🐘 v3d_faxina", "SELECT v3d_faxina() AS r", "", [880, 340]))

arq = grava(f, A, "video3d.json")
print("tamanho:", arq.stat().st_size // 1024, "KB | motor", versao)
if "publica" in sys.argv:
    sys.path.insert(0, r"D:\hipercool-materiais\fluxos-n8n\ferramentas")
    import n8n_servidor as s  # noqa: E402
    print("id:", s.importa(arq))
