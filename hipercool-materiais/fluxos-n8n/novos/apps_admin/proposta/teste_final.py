# -*- coding: utf-8 -*-
"""Prova de ponta a ponta: proposta nova → IA → PDF sem ajuda; simulador → PDF; aceite com Pix; recusa. Depois apaga a agência de teste."""
import json
import sys
import time
import urllib.request

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
B = "https://webhookn8n6.inovareinteligenciaartificial.com"


def api(**d):
    r = urllib.request.Request(B + "/webhook/prp-api", data=json.dumps(d).encode(), headers={"Content-Type": "application/json"}, method="POST")
    return json.load(urllib.request.urlopen(r, timeout=120))


def espera(cod):
    t0 = time.time()
    while time.time() - t0 < 240:
        s = api(acao="pub_status", codigo=cod)
        if s.get("status") == "erro" or (s.get("pdf") and s.get("status") != "gerando"):
            return int(time.time() - t0), s
        time.sleep(5)
    return 240, s


ids = json.load(open("teste_real_ids.json"))
ag = ids["agencia"]
t = api(acao="login", agencia=ag, login="dono", senha="<SEGREDO_REMOVIDO>")["token"]
sv = api(acao="servicos", token=t)["servicos"]
cl = api(acao="clientes", token=t)["clientes"][0]
p = api(acao="proposta_salvar", token=t, cliente_id=cl["id"], dor="Quero vender mais no Instagram e responder rápido.", tom="direto",
        itens=[{"servico_id": s["id"], "qtd": 1} for s in sv if s["categoria"] == "Instagram"], gerar=True)
seg, s = espera(p["codigo"])
print("1) painel → IA → PDF:", seg, "s", s)
sc = api(acao="sim_catalogo", agencia=ag)
se = api(acao="sim_enviar", agencia=ag, nome="Ana Teste", whatsapp="91955554444", empresa="Doceria Ana", segmento="doceria",
         itens=[{"servico_id": sc["servicos"][0]["id"]}, {"servico_id": sc["servicos"][13]["id"]}])
seg, s2 = espera(se["codigo"])
print("2) simulador → IA → PDF:", seg, "s", s2)
v = api(acao="pub_ver", codigo=p["codigo"])
print("3) pub_ver:", v["ok"], v["proposta"]["status"])
a = api(acao="pub_aceitar", codigo=p["codigo"], nome="Carla Souza Teste", pagamento="À vista no Pix (−5%)")
print("4) aceite:", a["ok"], a["proposta"]["status"], "pix:", a.get("pix"))
r = api(acao="pub_recusar", codigo=se["codigo"], motivo="Vou deixar para depois")
print("5) recusa:", r)
k = api(acao="inicio", token=t)
print("6) KPIs:", k["kpi"], "| eventos:", [e["acao"] for e in k["eventos"]][:10])
