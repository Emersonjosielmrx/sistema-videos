# -*- coding: utf-8 -*-
"""Assistente Fiscal v2: monta o fluxo a partir do original (mesmos nós, webhooks e credencial) e gera fiscal.json.
   python gera.py            só gera
   python gera.py publica    atualiza o fluxo ZuqCqKmJSYbizPYe pelo ID (o original fica em fluxo_original_22dez.json)
   python gera.py volta      põe o fluxo original de volta"""
import copy
import json
import sys
from pathlib import Path

A = Path(__file__).parent
sys.path.insert(0, str(A.parent / "comum"))
sys.path.insert(0, r"D:\hipercool-materiais\fluxos-n8n\ferramentas")
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
from hermes_base import pagina  # noqa: E402

WID = "ZuqCqKmJSYbizPYe"
le = lambda n: (A / n).read_text(encoding="utf-8")  # noqa: E731
orig = json.loads(le("fluxo_original_22dez.json"))


def html(arq, aba="inicio"):
    return pagina(A / arq, cor="#10B981", AFCSS=le("af.css"), ARQ=le("arquivos.js"), ABA=aba)


NOTAS = [
    """## 🧾 ASSISTENTE FISCAL (IBS/CBS) — comece aqui
O escritório contábil **cria a conta sozinho**, cadastra os clientes e acompanha a reforma tributária em um painel só.
- 📄 **Notas**: solte XML ou ZIP (NF-e, NFC-e, CT-e, NFS-e nacional e cancelamentos). O sistema acha o cliente e marca o que está estranho.
- 🔗 **Link de envio**: o cliente do escritório manda as notas sozinho, sem senha.
- ⚖️ **Apuração**: compara o fisco com as notas e aponta qual nota explica a diferença.
- 📊 **Simulador 2027** · ✉️ **Relatórios** (WhatsApp, impressão ou PDF) · 📥 planilha.
- ⏰ **Todo dia às 7h** procura problemas; **dia 1º** gera os relatórios do mês anterior.

**Primeiro uso:** 1) rode o ⚙️ **Instalar banco**. 2) Ative o fluxo. 3) Abra o painel, crie a conta e use os **dados de exemplo** para conhecer.

**Links:** 🔐 `/webhook/af-painel` · 📄 `/webhook/af-notas-view` · 🔗 `/webhook/af-envio?c=...` · 🔌 `/webhook/af-api`

**Ainda não faz:** buscar nota na SEFAZ (precisa de certificado A1) e enviar WhatsApp ou e-mail sozinho.
O simulador é estimativa: o contador valida.

**Legenda:** 🔔 gatilho · 📤 resposta · 🐘 banco · ⏰ agenda · ⚙️ instalação""",
    "## 1️⃣ PÁGINAS 📄\nPainel do escritório, atalho direto para as notas e página de envio do cliente. O HTML sai direto daqui.",
    "## 2️⃣ API 🔌\nTudo passa por 🐘 **af_api(jsonb)**: o campo `acao` diz o que fazer. As regras ficam no banco.\n🔒 Abertas: `criar_conta`, `login` e o envio pelo link do cliente (só entrega nota). O resto exige a sessão do painel ou o código no cabeçalho `x-af-token`.",
    "## 3️⃣ INSTALAÇÃO ⚙️ (uma vez)\nClique em **Executar** aqui antes de ativar. Cria as tabelas `af_*` e as funções. Não apaga dados; rode de novo quando o banco mudar.",
]


def monta():
    w = {k: copy.deepcopy(orig[k]) for k in ("name", "nodes", "connections")}
    n = w["nodes"]
    for i, t in enumerate(NOTAS):
        assert n[i]["name"] == f"Nota {i + 1}"
        n[i]["parameters"]["content"] = t
    n[5]["parameters"]["responseBody"] = html("painel.html")
    n[7]["parameters"]["responseBody"] = html("painel.html", "notas")
    n[12]["parameters"]["query"] = le("schema.sql")
    n[1]["parameters"]["height"] = 760
    # página de envio do cliente (cópia dos nós de página, com ids próprios)
    dx = n[7]["position"][0] - n[6]["position"][0]
    x, y = n[6]["position"][0], n[6]["position"][1] + (n[6]["position"][1] - n[4]["position"][1] or 220)
    g, r = copy.deepcopy(n[6]), copy.deepcopy(n[7])
    g.update(name="🔔 Envio do cliente", id="af-envio-webhook", webhookId="af-envio-0001", position=[x, y])
    g["parameters"]["path"] = "af-envio"
    r.update(name="📤 Envio do cliente", id="af-envio-resposta", position=[x + dx, y])
    r["parameters"]["responseBody"] = html("envio.html")
    # rotina diária
    cx, cy = n[11]["position"]
    nota = copy.deepcopy(n[3])
    nota.update(name="Nota 5", id="af-nota-5", position=[n[3]["position"][0], n[3]["position"][1] + 440])
    nota["parameters"].update(content="## 4️⃣ ROTINA ⏰\nTodo dia às 7h procura problemas nas notas de todos os escritórios. No dia 1º, gera os relatórios do mês anterior.", height=360, color=5)
    ag = {"parameters": {"rule": {"interval": [{"field": "cronExpression", "expression": "0 7 * * *"}]}}, "id": "af-agenda", "name": "⏰ Todo dia às 7h",
          "type": "n8n-nodes-base.scheduleTrigger", "typeVersion": 1.2, "position": [cx, cy + 440]}
    ro = copy.deepcopy(n[12])
    ro.update(name="🐘 af_rotina", id="af-rotina", position=[n[12]["position"][0], n[12]["position"][1] + 440])
    ro["parameters"] = {"operation": "executeQuery", "query": "SELECT af_rotina() AS r", "options": {}}
    n += [g, r, nota, ag, ro]
    lig = lambda a, b: w["connections"].__setitem__(a, {"main": [[{"node": b, "type": "main", "index": 0}]]})  # noqa: E731
    lig(g["name"], r["name"])
    lig(ag["name"], ro["name"])
    w["settings"] = {**{k: v for k, v in orig["settings"].items() if k in ("executionOrder", "saveManualExecutions", "executionTimeout", "saveDataSuccessExecution")},
                     "saveDataErrorExecution": "all", "timezone": "America/Sao_Paulo"}
    return w


def envia(w):
    import n8n_servidor as s
    st, r = s.api("PUT", f"/workflows/{WID}", {k: w[k] for k in ("name", "nodes", "connections", "settings")})
    print("salvar:", st, r.get("message", ""))
    if st >= 300:
        raise SystemExit(2)
    # religar registra os webhooks e a agenda
    print("desliga:", s.api("POST", f"/workflows/{WID}/deactivate")[0])
    st, r = s.api("POST", f"/workflows/{WID}/activate")
    print("liga:", st, r.get("active"), r.get("message", ""))
    if st >= 300:
        raise SystemExit(3)


if __name__ == "__main__":
    acao = sys.argv[1] if len(sys.argv) > 1 else ""
    if acao == "volta":
        envia({**orig, "settings": {k: v for k, v in orig["settings"].items() if k in ("executionOrder", "saveManualExecutions", "executionTimeout", "saveDataErrorExecution", "saveDataSuccessExecution")}})
    else:
        w = monta()
        (A / "fiscal.json").write_text(json.dumps(w, ensure_ascii=False, indent=1), encoding="utf-8")
        print("fiscal.json:", len(w["nodes"]), "nós")
        if acao == "publica":
            envia(w)
