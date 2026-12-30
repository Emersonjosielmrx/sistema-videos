# -*- coding: utf-8 -*-
"""Gera os 3 fluxos do 🐶 Pet shop ao vivo v3 3D (fluxos NOVOS; os da v2 não são tocados).
  python gera3.py            só gera os .json
  python gera3.py publica    gera e publica pelo nome (cria na 1ª vez, atualiza depois)"""
import runpy
import sys
from pathlib import Path

AQUI = Path(__file__).parent
V2 = AQUI.parent / "petshop"
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
sys.path.insert(0, str(AQUI.parent / "comum"))
from hermes_base import Fluxo, pagina, postgres, grava, IP  # noqa: E402

runpy.run_path(str(AQUI / "faz_paginas.py"))
COR = "#14B8A6"
CENA = (V2 / "cena.js").read_text(encoding="utf-8")
CENA3 = (AQUI / "cena3d.js").read_text(encoding="utf-8")
css = lambda t, n: t.split(f"const {n} = `", 1)[1].split("`;", 1)[0]  # noqa: E731
assert "{{" not in CENA + CENA3


def paginas(f, lista, x=-420, y0=-420, passo=220):
    for i, (nome, caminho, arq) in enumerate(lista):
        y = y0 + i * passo
        w = f.webhook(f"🔔 {nome}", caminho, [x, y])
        html = pagina(AQUI / arq, cor=COR, CENA3=CENA3, CENA3_CSS=css(CENA3, "CENA3_CSS"), CENA=CENA, CENA_CSS=css(CENA, "CENA_CSS"))
        assert "__CENA" not in html, arq
        (AQUI / "saida").mkdir(exist_ok=True)
        (AQUI / "saida" / f"{caminho}.html").write_text(html, encoding="utf-8")
        f.liga(w, f.responde(f"📤 {nome}", html, [x + 240, y]))


API_EXPR = "={{ JSON.stringify(Object.assign({}, (typeof $json.body === 'object' && $json.body) || {}, { ip: " + IP + " })) }}"
NOMES = []


def fluxo(nome, arq):
    assert len(nome) <= 128, (len(nome), nome)
    NOMES.append(arq)
    return Fluxo(nome)


# ── 1. PAINEL ──
f = fluxo("🐶 Pet shop ao vivo v3 3D · 1 PAINEL DO DONO · conta, estações, serviços, equipe, IA, vans e operação do dia", "pet3_painel.json")
f.nota("""## 🐶 PET SHOP AO VIVO v3 3D — 1/3 PAINEL DO DONO
O dono **cria a conta sozinho**, monta o pet shop e opera o dia vendo o **escritório 3D**:
- 🛎️ **Estações** viram salas do prédio 3D · ✂️ **Serviços** (com ou sem **leva e traz**)
- 👥 **Equipe**: pessoas, **motorista** e **agentes de IA** · 🚐 **Vans**
- 🐾 Entrada, avanço de etapa, coleta, entrega, pagamento, carinho, limpeza, estoque e reunião: tudo aparece animado
- ⚡ **Preencher tudo** monta um exemplo completo com 1 clique · 🎮 liga/desliga a simulação

**Links:** 🆕 `/webhook/pet3-criar` · 🔐 `/webhook/pet3-painel`
**Os 3 fluxos:** 1 painel (este) · 2 tela 3D `/webhook/pet3-tv?t=<código>` · 3 simulador (desative para usar só dados reais).
A versão 2D anterior (`pet-criar`, `pet-painel`, `pet-tv`) continua funcionando separada.""", [-1080, -560], 580, 620, 6)
f.nota("## 1️⃣ PÁGINAS 📄\nCriar conta e painel do dono.", [-460, -560], 560, 500, 7)
f.nota("## 2️⃣ API 🔌\nTudo passa por 🐘 **pet3_api(jsonb)**: login, cadastros, etapas, leva e traz e interações. As regras ficam no banco.", [160, -560], 700, 360, 4)
paginas(f, [("Criar conta", "pet3-criar", "cadastro3.html"), ("Painel do dono", "pet3-painel", "painel3.html")])
w = f.webhook("🔔 API (POST)", "pet3-api", [200, -420], metodo="POST")
db = postgres(f, "🐘 pet3_api", "SELECT pet3_api($1::jsonb) AS r", API_EXPR, [420, -420])
r = f.responde_json("📤 Responde", "$json.r || { ok: false, erro: 'Sem resposta do banco' }", [640, -420])
f.cadeia(w, db, r)
grava(f, AQUI, "pet3_painel.json")

# ── 2. TELA 3D ──
f = fluxo("🐶 Pet shop ao vivo v3 3D · 2 TELA 3D AO VIVO · escritório virtual com pets, equipe, IA e van (TV e tutor)", "pet3_tela.json")
f.nota("""## 🐶 PET SHOP AO VIVO v3 3D — 2/3 TELA 3D
Um **escritório virtual em 3D** que mostra o que está no banco agora:
- 🐕 cada pet com a **cara da raça**, andando de sala em sala · 👩‍⚕️ pessoas trabalhando no pet que é delas
- 🤖 agentes de IA na sala deles, mandando mensagem para o tutor · 🚐 van buscando e levando em casa
- 💕 carinho, 🐶 latido, 🎾 brincadeira, 🧹 limpeza, 📦 estoque, 👥 reunião, ☕ café, 💳 pagamento, 🎉 pronto
- 🎥 a câmera passeia sozinha na TV; dá para girar, aproximar e tocar num pet para seguir

📺 **TV**: `/webhook/pet3-tv?t=<código da TV>` (sem tutor, preço nem endereço)
📱 **Tutor**: `/webhook/pet3-tv?a=<código do atendimento>` (câmera segue o pet dele)
Aparelho sem 3D mostra a cena 2D da versão anterior. Pergunta a situação a cada 3 s à API do fluxo 1.""", [-1080, -560], 580, 580, 6)
paginas(f, [("Tela 3D ao vivo", "pet3-tv", "tela3.html")])
grava(f, AQUI, "pet3_tela.json")

# ── 3. SIMULADOR ──
f = fluxo("🐶 Pet shop ao vivo v3 3D · 3 SIMULADOR · etapas, leva e traz e interações sem parar (DESATIVE para uso real)", "pet3_simula.json")
f.nota("""## 🐶 PET SHOP AO VIVO v3 3D — 3/3 SIMULADOR 🎮
A cada **15 segundos** chama 🐘 **pet3_simula()**, só nas contas com **simulação ligada** e tela aberta nos últimos 10 min:
1. 🐾 pets chegando (1 em cada 3 de **leva e traz**) · 2. 🚶 etapas · 3. 🚐 coleta e entrega
4. 💕🎾🧹📦👥☕📞 interações da equipe, dos pets e dos agentes de IA · 5. 🧹 faxina dos pets de mentira

**Para usar de verdade:** desligue a simulação no painel (por conta) **ou desative este fluxo** (todas as contas).
Os pets reais nunca são mexidos pelo simulador de etapas.""", [-1080, -560], 580, 480, 5)
ag = f.no("⏰ A cada 15 segundos", "n8n-nodes-base.scheduleTrigger", 1.2, {"rule": {"interval": [{"field": "seconds", "secondsInterval": 15}]}}, [-420, -300])
f.cadeia(ag, postgres(f, "🐘 pet3_simula()", "SELECT pet3_simula() AS r", "", [-200, -300]))
f.settings["saveDataSuccessExecution"] = "none"
f.settings["saveManualExecutions"] = False
grava(f, AQUI, "pet3_simula.json")

if "publica" in sys.argv:
    sys.path.insert(0, r"D:\hipercool-materiais\fluxos-n8n\ferramentas")
    import n8n_servidor as s  # noqa: E402
    for a in NOMES:
        print(a, s.importa(AQUI / a))
