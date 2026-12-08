# -*- coding: utf-8 -*-
"""Teste de ponta a ponta das Figurinhas pelos webhooks públicos. Cria conta de teste (apagar no fim com teste_limpa.sql).
python teste_real.py [n_frases]  → salva as figurinhas em saida/ e mostra o tempo de cada uma."""
import base64
import json
import sys
import time
import urllib.request
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
B = "https://webhookn8n6.inovareinteligenciaartificial.com"
SAI = Path(__file__).parent / "saida"
SAI.mkdir(exist_ok=True)
N = int(sys.argv[1]) if len(sys.argv) > 1 else 4


def api(**d):
    r = urllib.request.Request(B + "/webhook/fig-api", data=json.dumps(d).encode(), headers={"Content-Type": "application/json"}, method="POST")
    return json.load(urllib.request.urlopen(r, timeout=120))


def get(c):
    with urllib.request.urlopen(B + c, timeout=60) as r:
        return r.status, r.headers.get("Content-Type"), r.read()


for p in ("/webhook/fig-criar", "/webhook/fig-painel", "/webhook/fig-ver?c=x"):
    s, t, d = get(p)
    print("página", p, s, len(d))
c = api(acao="cadastro", nome="Teste Fig Padaria", ramo="padaria", responsavel="Teste", whatsapp="91988887777", senha="<SEGREDO_REMOVIDO>")
print("cadastro", c)
tk = api(acao="login", conta=c["conta"], login="dono", senha="<SEGREDO_REMOVIDO>")["token"]
eu = api(acao="eu", token=tk)
frases = eu["frases"][:N]
p = api(acao="pacote_salvar", token=tk, nome="Padaria — atendimento", personagem="descricao",
        descricao="Um pãozinho francês fofo e sorridente, com chapéu de chef branco e avental verde", estilo="3d", frases=frases)
print("salvar", p)
cod = p["codigo"]
g = api(acao="pacote_gerar", token=tk, codigo=cod)
print("gerar", g)
t0 = time.time()
vistos = set()
while time.time() - t0 < 60 * (N + 4):
    time.sleep(20)
    v = api(acao="pacote_ver", token=tk, codigo=cod)["pacote"]
    for f in v["figurinhas"]:
        if f["id"] in vistos or f["status"] in ("gerando", "pendente"):
            continue
        vistos.add(f["id"])
        print(f"{time.time() - t0:5.0f}s  #{f['ordem']} {f['frase']!r}: {f['status']} {f['erro']} (tentativas {f['tentativas']})")
        if f["status"] == "pronta":
            s, t, d = get("/webhook/fig-img?id=" + f["arquivo"])
            (SAI / f"f{f['ordem']:02d}.webp").write_bytes(d)
            print("        webp", s, t, len(d), d[:4], d[8:12])
    if v["status"] != "gerando":
        break
print("status final", v["status"], v["prontas"], "/", v["total"], f"{time.time() - t0:.0f}s")
z = api(acao="pacote_zip", token=tk, codigo=cod)
print("zip", {k: z[k] for k in z if k != "pacote"})
for _ in range(10):
    if z.get("zip") or not z.get("ok"):
        break
    time.sleep(2)
    z = api(acao="pacote_zip", token=tk, codigo=cod)
if z.get("zip"):
    s, t, d = get("/webhook/fig-img?id=" + z["zip"])
    (SAI / "pacote.zip").write_bytes(d)
    print("zip baixado", s, t, len(d))
pub = api(acao="pub_pacote", codigo=cod)
print("público", pub["ok"], pub["pacote"]["prontas"], "| pub_zip", api(acao="pub_zip", codigo=cod).get("zip") == z.get("zip"))
s, t, d = get("/webhook/fig-ver?c=" + cod)
print("página pública", s, len(d))
(SAI / "teste.json").write_text(json.dumps({"conta": c["conta"], "codigo": cod}), encoding="utf-8")
