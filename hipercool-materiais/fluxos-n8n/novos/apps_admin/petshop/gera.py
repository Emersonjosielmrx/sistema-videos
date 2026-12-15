# -*- coding: utf-8 -*-
"""Gera os 3 fluxos do 🐶 Pet shop ao vivo:
  1. petshop_painel.json  — criar conta + painel do dono (admin e operação), com atalho "preencher tudo"
  2. petshop_tela.json    — tela ao vivo animada (TV da recepção, link do tutor) com os bonequinhos
  3. petshop_simula.json  — simulador: põe pets entrando e andando sem parar (desative para usar de verdade)
Importar com: python n8n_servidor.py importa <arquivo>.json"""
import sys
from pathlib import Path

AQUI = Path(__file__).parent
sys.path.insert(0, str(AQUI.parent / "comum"))
from hermes_base import Fluxo, pagina, postgres, grava, IP  # noqa: E402

COR = "#14B8A6"
CENA = (AQUI / "cena.js").read_text(encoding="utf-8")
CENA_CSS = CENA.split("const CENA_CSS = `", 1)[1].split("`;", 1)[0]
assert "{{" not in CENA


def paginas(f, lista, x=-420, y0=-420, passo=220, cor=COR, pasta=AQUI):
    """Igual ao paginas() comum, mas injeta o motor da cena animada (__CENA__ e __CENA_CSS__)."""
    for i, (nome, caminho, arq) in enumerate(lista):
        y = y0 + i * passo
        w = f.webhook(f"🔔 {nome}", caminho, [x, y])
        html = pagina(Path(pasta) / arq, cor=cor, CENA=CENA, CENA_CSS=CENA_CSS)
        assert "__CENA" not in html, arq
        f.liga(w, f.responde(f"📤 {nome}", html, [x + 240, y]))
API_EXPR = "={{ JSON.stringify(Object.assign({}, (typeof $json.body === 'object' && $json.body) || {}, { ip: " + IP + " })) }}"

# ── 1. PAINEL (criação + admin) ──
f = Fluxo("🐶 Pet shop ao vivo · 1 PAINEL DO DONO · cria a conta, monta estações, serviços e equipe (humanos e IA) e opera o dia")
f.nota("""## 🐶 PET SHOP AO VIVO — 1/3 PAINEL DO DONO
O dono **cria a conta sozinho** e monta o painel dele:
- 🛎️ **Estações** (Recepção, Banho, Secagem, Tosa, Vet, Pronto...) — viram as salas da tela animada.
- ✂️ **Serviços** (por quais estações o pet passa) · 👥 **Equipe**: humanos e **agentes de IA**, cada um numa estação.
- ⚡ **Atalho "Preencher tudo"**: monta um pet shop completo de exemplo com 1 clique.
- 🐾 **Operação**: dar entrada no pet, avançar de estação, entregar; o tutor recebe um link para acompanhar.
- 🎮 Liga/desliga a **simulação** (fluxo 3) e abre a **tela ao vivo** (fluxo 2).

**Links:** 🆕 `/webhook/pet-criar` · 🔐 `/webhook/pet-painel`
**Os 3 fluxos:** 1 painel (este) · 2 tela ao vivo `/webhook/pet-tv?t=<código>` · 3 simulador (desative para usar só dados reais).""", [-1300, -560], 780, 640, 6)
f.nota("## 1️⃣ PÁGINAS 📄\nCriar conta e painel do dono.", [-460, -560], 560, 520, 7)
f.nota("## 2️⃣ API 🔌\nTudo passa por 🐘 **pet_api(jsonb)**: login, cadastros, entrada e avanço dos pets. As regras ficam no banco.", [160, -560], 760, 420, 4)
paginas(f, [("Criar conta", "pet-criar", "cadastro.html"), ("Painel do dono", "pet-painel", "painel.html")], x=-420, y0=-420, passo=220, cor=COR, pasta=AQUI)
w = f.webhook("🔔 API (POST)", "pet-api", [200, -420], metodo="POST")
db = postgres(f, "🐘 pet_api", "SELECT pet_api($1::jsonb) AS r", API_EXPR, [420, -420])
r = f.responde_json("📤 Responde", "$json.r || { ok: false, erro: 'Sem resposta do banco' }", [640, -420])
f.cadeia(w, db, r)
grava(f, AQUI, "petshop_painel.json")

# ── 2. TELA AO VIVO ──
f = Fluxo("🐶 Pet shop ao vivo · 2 TELA AO VIVO · pets animados andando pelas estações, equipe e IA (TV e tutor)")
f.nota("""## 🐶 PET SHOP AO VIVO — 2/3 TELA AO VIVO
Um **cenário animado** do pet shop: cada estação é uma sala, cada pet é um **bonequinho com o nome dele** (cor, raça e porte de verdade)
que **anda** de uma sala para a outra quando muda de etapa. A equipe fica na sua estação — humanos e **agentes de IA** (com balão de fala).
- 📺 **TV da recepção**: `/webhook/pet-tv?t=<código da TV>` — sem nome do tutor nem preços.
- 📱 **Link do tutor**: `/webhook/pet-tv?a=<código do atendimento>` — destaca o pet dele e mostra a linha do tempo.
- 🧑‍💼 O dono abre a mesma tela pelo painel (com mais detalhes).
A página pergunta a situação a cada 3 s (🔔 API → 🐘 pet_api) e anima só o que mudou.""", [-1300, -560], 780, 520, 6)
paginas(f, [("Tela ao vivo", "pet-tv", "tela.html")], x=-420, y0=-420, passo=220, cor=COR, pasta=AQUI)
# a tela usa a mesma API (pet-api, do fluxo 1): aqui só a página — assim desligar o simulador ou o painel não derruba a TV
grava(f, AQUI, "petshop_tela.json")

# ── 3. SIMULADOR ──
f = Fluxo("🐶 Pet shop ao vivo · 3 SIMULADOR · põe pets entrando e andando sem parar para a tela nunca ficar parada (DESATIVE para uso real)")
f.nota("""## 🐶 PET SHOP AO VIVO — 3/3 SIMULADOR 🎮
A cada **15 segundos** chama 🐘 **pet_simula()**, que, só nas contas com **simulação ligada** no painel:
1. 🐾 põe **pets novos** chegando (nomes, raças e cores sorteados) — mantém de 4 a 9 na tela;
2. 🚶 faz **andar** quem já passou do tempo da estação (o tempo é acelerado, conforme o "ritmo");
3. 🎉 entrega os prontos; 👥 muda a equipe (ocupado, café ☕) e as **falas dos agentes de IA**;
4. 🧹 apaga os pets simulados que já foram embora há 2 h.

**Para usar de verdade:** desligue a simulação no painel (por conta) **ou desative este fluxo** (todas as contas).
Os pets reais (entrada pelo painel) nunca são mexidos pelo simulador.""", [-1300, -560], 780, 560, 5)
ag = f.no("⏰ A cada 15 segundos", "n8n-nodes-base.scheduleTrigger", 1.2,
          {"rule": {"interval": [{"field": "seconds", "secondsInterval": 15}]}}, [-420, -300])
sim = postgres(f, "🐘 pet_simula()", "SELECT pet_simula() AS r", "", [-200, -300])
f.cadeia(ag, sim)
f.settings["saveDataSuccessExecution"] = "none"  # roda 5760x por dia: não guarda execuções de sucesso (não enche o banco do n8n)
f.settings["saveManualExecutions"] = False
grava(f, AQUI, "petshop_simula.json")
