# -*- coding: utf-8 -*-
"""Refaz o PDF das propostas do teste e espera ficar pronto."""
import json
import sys
import time
import urllib.request

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
B = "https://webhookn8n6.inovareinteligenciaartificial.com"


def api(**d):
    r = urllib.request.Request(B + "/webhook/prp-api", data=json.dumps(d).encode(), headers={"Content-Type": "application/json"}, method="POST")
    return json.load(urllib.request.urlopen(r, timeout=120))


ids = json.load(open("teste_real_ids.json"))
t = api(acao="login", agencia=ids["agencia"], login="dono", senha="<SEGREDO_REMOVIDO>")["token"]
for cod in (ids["codigo"], ids["sim"]):
    st = api(acao="pub_status", codigo=cod)
    print(cod, "antes:", st)
    if not st.get("pdf"):
        print("refaz:", api(acao="proposta_pdf", token=t, codigo=cod))
    t0 = time.time()
    while time.time() - t0 < 200:
        s = api(acao="pub_status", codigo=cod)
        if s.get("pdf") or s.get("status") == "erro":
            break
        time.sleep(5)
    v = api(acao="proposta_ver", token=t, codigo=cod)["proposta"]
    print(cod, int(time.time() - t0), "s", v["status"], v["paginas"], "pág", B + "/videos/arquivo/" + v["pdf"] if v["pdf"] else "SEM PDF")
    if v["capa"]:
        print("   capa", B + "/videos/arquivo/" + v["capa"])
