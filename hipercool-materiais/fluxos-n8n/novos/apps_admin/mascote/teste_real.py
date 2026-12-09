# -*- coding: utf-8 -*-
"""Teste de ponta a ponta do Mascote pelos webhooks públicos (conta de teste: apagar no fim).
Etapas: cadastro → criar (IA ficha) → 3 opções → escolher → 2 poses + 1 cena → página pública."""
import json
import sys
import time
import urllib.request
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
B = "https://webhookn8n6.inovareinteligenciaartificial.com"
SAI = Path(__file__).parent / "saida"
SAI.mkdir(exist_ok=True)


def api(**d):
    r = urllib.request.Request(B + "/webhook/msc-api", data=json.dumps(d).encode(), headers={"Content-Type": "application/json"}, method="POST")
    return json.load(urllib.request.urlopen(r, timeout=120))


def get(c):
    with urllib.request.urlopen(B + c, timeout=60) as r:
        return r.status, r.headers.get("Content-Type"), r.read()


def espera(tk, cod, cond, limite):
    t0 = time.time()
    while time.time() - t0 < limite:
        m = api(acao="mascote_ver", token=tk, codigo=cod)["mascote"]
        if cond(m):
            return m, time.time() - t0
        time.sleep(15)
    return m, time.time() - t0


def baixa(m, tipo):
    for a in m["artes"]:
        if a["tipo"] == tipo:
            print(f"   {tipo} #{a['ordem']} {a['nome']!r}: {a['status']} {a['erro']}")
            if a["status"] == "pronta":
                s, t, d = get("/webhook/msc-img?id=" + a["imagem"])
                (SAI / f"{tipo}{a['ordem']}.{'png' if 'png' in t else 'jpg'}").write_bytes(d)
                print("      ", s, t, len(d))


for p in ("/webhook/msc-criar", "/webhook/msc-painel", "/webhook/msc-ver?c=x"):
    print("página", p, get(p)[0])
c = api(acao="cadastro", nome="Teste Msc Pet Shop", ramo="pet shop", publico="famílias do bairro com cachorro e gato", responsavel="Teste", senha="<SEGREDO_REMOVIDO>")
print("cadastro", c)
tk = api(acao="login", conta=c["conta"], login="dono", senha="<SEGREDO_REMOVIDO>")["token"]
r = api(acao="criar", token=tk, tipo="animal", ideia="um cachorro vira-lata caramelo simpático, de bandana", personalidade="brincalhão e prestativo", cores="caramelo e azul", estilo="3d")
print("criar", r)
cod = r["codigo"]
m, t = espera(tk, cod, lambda m: m["ficha"] or m["status"] == "erro", 150)
print(f"ficha em {t:.0f}s:", m["status"], m["erro"])
if m["ficha"]:
    F = m["ficha"]
    print("   nome:", F.get("nome"), "| slogan:", F.get("slogan"), "| cores:", [x["hex"] for x in F.get("cores", [])])
    print("   aparência:", F.get("aparencia"))
    print("   bordões:", F.get("bordoes", [])[:3])
m, t = espera(tk, cod, lambda m: m["fila"] == 0 and m["status"] != "pensando", 60 * 6)
print(f"opções em {t:.0f}s:", m["status"])
baixa(m, "opcao")
ops = [a for a in m["artes"] if a["tipo"] == "opcao" and a["status"] == "pronta"]
if not ops:
    sys.exit("nenhuma opção saiu")
print("escolher", api(acao="escolher", token=tk, arte=ops[0]["id"]))
eu = api(acao="eu", token=tk)
print("artes", api(acao="gerar_artes", token=tk, codigo=cod, poses=eu["poses"][:2], cenas=eu["cenas"][:1]))
m, t = espera(tk, cod, lambda m: m["fila"] == 0, 60 * 6)
print(f"poses/cena em {t:.0f}s:", m["status"])
baixa(m, "pose")
baixa(m, "cena")
pub = api(acao="pub_mascote", codigo=cod)
print("público", pub["ok"], len(pub["mascote"]["artes"]) if pub["ok"] else pub)
print("página pública", get("/webhook/msc-ver?c=" + cod)[0])
(SAI / "teste.json").write_text(json.dumps({"conta": c["conta"], "codigo": cod}), encoding="utf-8")
