# -*- coding: utf-8 -*-
"""Teste de ponta a ponta do fluxo de Proposta pelos webhooks públicos (cria uma agência de teste: apagar no fim)."""
import json
import sys
import time
import urllib.request

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
B = "https://webhookn8n6.inovareinteligenciaartificial.com"


def api(**d):
    r = urllib.request.Request(B + "/webhook/prp-api", data=json.dumps(d).encode(), headers={"Content-Type": "application/json"}, method="POST")
    return json.load(urllib.request.urlopen(r, timeout=120))


def get(c):
    with urllib.request.urlopen(B + c, timeout=60) as r:
        return r.status, len(r.read())


for p in ("/webhook/prp-criar", "/webhook/prp-painel", "/webhook/prp-simular?a=x", "/webhook/prp-ver?c=x"):
    print("página", p, get(p))
c = api(acao="cadastro", nome="Teste Prp Agencia", responsavel="Teste", whatsapp="91988887777", cidade="Belém - PA", senha="<SEGREDO_REMOVIDO>", exemplo=True)
print("cadastro", c)
ag = c["agencia"]
t = api(acao="login", agencia=ag, login="dono", senha="<SEGREDO_REMOVIDO>")["token"]
api(acao="config_salvar", token=t, nome="Teste Prp Agencia", responsavel="Teste", whatsapp="91988887777", cidade="Belém - PA", pix_chave="<SEGREDO_REMOVIDO>",
    sobre="Agência de automação com IA para pequenos negócios.", garantia="Ajustes sem custo por 30 dias.", condicoes="Hospedagem inclusa\nSuporte em horário comercial",
    cor1="#0B132B", cor2="#10B981", cor3="#1C2541", desconto_avista=5, parcelas_max=3, sinal_pct=50, validade_dias=15, simulador_ativo=True, simulador_titulo="Monte a sua automação")
sv = api(acao="servicos", token=t)["servicos"]
cl = api(acao="cliente_salvar", token=t, nome="Carla Souza", empresa="Studio Carla Beleza", segmento="salão de beleza", cidade="Ananindeua - PA", whatsapp="91977776666")
ids = [s["id"] for s in sv if s["nome"].startswith(("Atendente", "Agenda", "Sistema de salão"))]
p = api(acao="proposta_salvar", token=t, cliente_id=cl["id"], dor="Salão com 4 profissionais. Agenda no caderno, clientes faltam e ninguém responde o WhatsApp quando está atendendo.",
        tom="consultivo", itens=[{"servico_id": i, "qtd": 1} for i in ids], desconto_pct=5, gerar=True)
print("proposta", p)
cod = p["codigo"]
t0 = time.time()
while time.time() - t0 < 240:
    s = api(acao="pub_status", codigo=cod)
    print(int(time.time() - t0), "s", s)
    if s.get("status") == "erro" or (s.get("pdf") and s.get("status") != "gerando"):
        break
    time.sleep(6)
v = api(acao="proposta_ver", token=t, codigo=cod)["proposta"]
print("titulo:", v["titulo"], "| total", v["total_implantacao"], v["total_mensal"], "| paginas", v["paginas"])
print("PDF:", B + "/videos/arquivo/" + v["pdf"] if v["pdf"] else "-")
print("texto:", json.dumps(v["texto"], ensure_ascii=False)[:1500])
# simulador
sc = api(acao="sim_catalogo", agencia=ag)
print("sim_catalogo", len(sc["servicos"]))
se = api(acao="sim_enviar", agencia=ag, nome="Pedro Lima", whatsapp="91966665555", empresa="Barbearia do Pedro", segmento="barbearia",
         itens=[{"servico_id": sc["servicos"][1]["id"], "implantacao": 1}], dor="Quero agenda online")
print("sim_enviar", {k: se.get(k) for k in ("ok", "codigo", "gerando", "erro")})
json.dump({"agencia": ag, "codigo": cod, "sim": se.get("codigo")}, open("teste_real_ids.json", "w"))
