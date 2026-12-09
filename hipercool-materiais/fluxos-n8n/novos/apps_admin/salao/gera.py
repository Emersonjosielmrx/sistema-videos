# -*- coding: utf-8 -*-
"""Gera o fluxo 💈 Salão + Barbearia (o dono cria a conta e monta o próprio painel: agenda, agendamento online, comanda, caixa,
comissões, pacotes, fidelidade e relatórios). Importar com: python n8n_servidor.py importa salao.json"""
import sys
from pathlib import Path

AQUI = Path(__file__).parent
sys.path.insert(0, str(AQUI.parent / "comum"))
from hermes_base import Fluxo, paginas, postgres, grava, IP  # noqa: E402

f = Fluxo("💈 Salão + Barbearia · agenda, agendamento online, comanda, caixa, comissões, pacotes e fidelidade (o dono cria o próprio painel)")
COR = "#A855F7"

f.nota("""## 💈 SALÃO + BARBEARIA — comece aqui
O dono **cria a conta sozinho** (salão, barbearia ou os dois) e já recebe um catálogo de serviços pronto para editar.
**No painel:**
- 📅 **Agenda** do dia por profissional (encaixe, confirmar, faltou, cancelar).
- 🧾 **Comanda**: abre do agendamento ou avulsa; serviços, produtos e pacotes; desconto; pagamento dividido (dinheiro, Pix, débito, crédito) com troco.
- 💵 **Caixa**: abrir, sangria, suprimento, despesa, fechar conferindo o dinheiro.
- 💰 **Comissões** por profissional (por serviço ou padrão do profissional), com extrato.
- 🎟️ **Pacotes** (ex.: 4 cortes) e ⭐ **fidelidade** por pontos com resgate.
- 👥 **Clientes** com histórico, aniversariantes e quem sumiu há 45 dias (botão de WhatsApp).
- 📊 **Relatórios**: faturamento por dia, forma de pagamento, serviço e profissional; lucro estimado.
- 👤 **Equipe** com acesso de dono, recepção ou profissional (o profissional vê só a própria agenda e comissão).

**Links:** 🆕 `/webhook/sal-criar` · 🔐 `/webhook/sal-painel` · 📲 agendamento do cliente: `/webhook/sal-agendar?c=<código>`

**Legenda:** 🔔 gatilho · 📤 resposta · 🐘 banco · 🔀 decisão""", [-1300, -560], 780, 760, 6)
f.nota("## 1️⃣ PÁGINAS 📄\nCriar conta, painel do salão e página de agendamento do cliente.", [-460, -560], 560, 760, 7)
f.nota("## 2️⃣ API 🔌\nTudo passa por 🐘 **sal_api(jsonb)** (login, agenda, comanda, caixa...). As regras ficam no banco: horário livre, conflito, troco, estoque, pontos.", [160, -560], 760, 420, 4)

paginas(f, [("Criar conta", "sal-criar", "cadastro.html"), ("Painel do salão", "sal-painel", "painel.html"), ("Agendamento do cliente", "sal-agendar", "agendar.html")],
        x=-420, y0=-420, passo=220, cor=COR, pasta=AQUI)

w = f.webhook("🔔 API (POST)", "sal-api", [200, -420], metodo="POST")
db = postgres(f, "🐘 sal_api", "SELECT sal_api($1::jsonb) AS r",
              "={{ JSON.stringify(Object.assign({}, (typeof $json.body === 'object' && $json.body) || {}, { ip: " + IP + " })) }}", [420, -420])
r = f.responde_json("📤 Responde", "$json.r || { ok: false, erro: 'Sem resposta do banco' }", [640, -420])
f.cadeia(w, db, r)

grava(f, AQUI, "salao.json")
