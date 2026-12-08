# -*- coding: utf-8 -*-
"""Gera o fluxo 📄 Proposta em PDF com IA (painel do automatizador + simulador do cliente + aceite online).
Importar com: python n8n_servidor.py importa proposta.json"""
import sys
from pathlib import Path

AQUI = Path(__file__).parent
sys.path.insert(0, str(AQUI.parent / "comum"))
from hermes_base import Fluxo, pagina, paginas, imagem, postgres, ia_http, switch, grava, oficina, chat, IP, PUBLICO  # noqa: E402,F401

f = Fluxo("📄 Proposta em PDF com IA · painel do automatizador, simulador do cliente, aceite online e Pix", tempo_max=600)

# ── notas ──
f.nota("""## 📄 PROPOSTA EM PDF COM IA — comece aqui
Para **automatizadores e agências**: escolha as automações do catálogo, a IA escreve a proposta pensando no cliente e sai um **PDF moderno com a sua marca** (capa, objetivo, antes e depois, soluções, etapas, investimento, aceite por QR).

**Links (troque pelo seu domínio):**
• 🆕 Criar conta: `/webhook/prp-criar`
• 🔐 Painel (dono e vendedores): `/webhook/prp-painel`
• 🧮 Simulador público (o cliente monta sozinho): `/webhook/prp-simular?a=<código da agência>`
• 👀 Página da proposta (aceite + Pix): `/webhook/prp-ver?c=<código>`

**O painel:** visão geral com valores fechados e conversão · nova proposta com catálogo, desconto e tom · editar o texto da IA · refazer só o PDF · mandar no WhatsApp · histórico (abriu, aceitou, recusou) · clientes · catálogo com preços · equipe (vendedor tem limite de 10% de desconto) · marca, cores e Pix.

**Legenda:** 🔔 gatilho · 📤 resposta · 🐘 banco Postgres · 🔀 decisão · 🤖 IA · 🧩 código · 🛠️ oficina (PDF)""", [-1300, -620], 760, 600, 6)
f.nota("""## 1️⃣ PÁGINAS 📄
HTML fixo devolvido direto pelo 📤 (abre em menos de 1 s). Visual escuro estilo Hermes, com tema claro.
As páginas falam com a API (etapa 2) por `fetch`.""", [-460, -620], 560, 1020, 7)
f.nota("""## 2️⃣ API 🔌
🐘 **prp_api(jsonb)** guarda toda a regra: login com bcrypt, papéis, preços congelados na proposta (o simulador nunca aceita preço vindo do navegador), limites contra abuso.
O corpo inteiro vai como **$1** (nunca colado no SQL).
🔀 Se pedir IA, o 📤 **responde na hora** ("gerando") e o fluxo continua sozinho. A tela confere a cada 4 s.""", [160, -620], 700, 560, 4)
f.nota("""## 3️⃣ IA ✍️ + PDF 🛠️
🤖 escreve o texto (JSON) → 🐘 `prp_int_texto` guarda → 🧩 monta o HTML A4 (mesmo visual da proposta da Jacqueline, com as cores da agência) → 🛠️ a oficina imprime no Chromium → 🐘 `prp_int_pdf` guarda o link e marca **pronta**.
"Refazer só o PDF" entra direto no 🧩 (sem gastar IA).
As funções `prp_int_*` **não** estão na API pública: só este fluxo chama.""", [880, -620], 1500, 560, 5)
f.nota("""## 🖼️ LOGO
A logo da agência fica no banco. `/webhook/prp-img?id=...` entrega com cache de 1 dia (o PDF usa este link).""", [-460, 420], 1060, 330, 3)

# ── 1. páginas ──
paginas(f, [("Criar conta", "prp-criar", "cadastro.html"), ("Painel", "prp-painel", "painel.html"),
            ("Simulador do cliente", "prp-simular", "simulador.html"), ("Página da proposta", "prp-ver", "ver.html")],
        x=-420, y0=-480, passo=230, pasta=AQUI)

# ── 2. API ──
w = f.webhook("🔔 API (POST)", "prp-api", [200, -300], metodo="POST")
db = postgres(f, "🐘 prp_api", "SELECT prp_api($1::jsonb) AS r",
              "={{ JSON.stringify(Object.assign({}, (typeof $json.body === 'object' && $json.body) || {}, { ip: " + IP + " })) }}", [420, -300])
sw = switch(f, "🔀 Precisa de IA ou PDF?", [
    ("texto", "={{ $json.r && $json.r.ok && $json.r.ia === 'texto' }}"),
    ("pdf", "={{ $json.r && $json.r.ok && $json.r.ia === 'pdf' }}"),
], [640, -300])
resp = f.responde_json("📤 Responde", "$json.r || { ok: false, erro: 'Sem resposta do banco' }", [880, -120])
f.cadeia(w, db, sw)
f.liga(sw, resp, saida=2)

# responde já e continua em segundo plano
ja_t = f.responde_json("📤 Já responde (texto)", "{ ok: true, codigo: $json.r.codigo, gerando: true }", [880, -460])
ja_p = f.responde_json("📤 Já responde (PDF)", "{ ok: true, codigo: $json.r.codigo, gerando: true }", [880, -300])
f.liga(sw, ja_t, saida=0)
f.liga(sw, ja_p, saida=1)

SIS = """Você é redator sênior de propostas comerciais de uma agência de automação com IA. Escreve em português do Brasil, claro e humano, para o DONO de um pequeno negócio (leigo em tecnologia).
Recebe: a agência, o cliente, a necessidade (dor) e as automações escolhidas. Escreva uma proposta PERSONALIZADA para o ramo e a situação do cliente.
Regras:
- Fale de resultados práticos do dia a dia do cliente (atender rápido, não perder pedido, ganhar tempo, aparecer mais), nunca de tecnologia pela tecnologia.
- NÃO prometa números de faturamento nem porcentagens de aumento. NÃO invente fatos sobre o cliente (só use o que foi dito; se não souber o ramo, escreva de forma geral).
- NÃO escreva preços (o PDF mostra os valores). Sem jargão (API, webhook, LLM, n8n).
- Destaques: no título use *uma ou duas palavras* entre asteriscos simples (vira dourado). Nos parágrafos use **um trecho curto** entre asteriscos duplos (vira marca-texto), no máximo 1 por campo.
- Tom pedido: consultivo = explica e passa confiança; direto = frases curtas; premium = sofisticado e elegante; amigavel = leve e próximo.
Devolva SOMENTE um JSON válido, sem markdown, com exatamente estas chaves:
{"titulo":"até 60 caracteres, benefício principal","subtitulo":"1 frase até 160 caracteres","objetivo_titulo":"até 40 caracteres","objetivo_texto":"2 a 3 frases",
"hoje":["4 itens curtos: como está hoje (dores)"],"depois":["4 itens curtos: como fica, na mesma ordem"],"compromisso":"1 a 2 frases honestas sobre o que a agência garante (sem prometer vendas)",
"metricas":[{"icone":"1 emoji","nome":"até 22 caracteres","detalhe":"até 26 caracteres"}] (4 itens: o que vamos acompanhar),
"itens":[{"servico_id":número igual ao recebido,"como":"2 frases: como ESSA automação funciona no negócio do cliente","beneficio":"1 frase curta"}] (um para CADA automação),
"etapas":[{"titulo":"até 24 caracteres","texto":"1 frase","dias":"ex.: 2 dias"}] (3 a 5 etapas, somando perto do prazo informado),
"precisamos":["3 a 5 coisas que o cliente precisa mandar"],"fechamento_titulo":"até 40 caracteres","resumo":"2 a 3 frases","fechamento":"chamada final até 40 caracteres"}"""

C = "$('🐘 prp_api').first().json.r.contexto"
pedido = ("JSON.stringify({ agencia: { nome: " + C + ".agencia.nome, cidade: " + C + ".agencia.cidade, sobre: " + C + ".agencia.sobre, garantia: " + C + ".agencia.garantia }, "
          "cliente: " + C + ".cliente, necessidade: " + C + ".dor || '(não informada)', tom: " + C + ".tom || 'consultivo', "
          "titulo_sugerido: " + C + ".titulo || '', prazo_total_dias: " + C + ".prazo_dias, "
          "automacoes: " + C + ".itens.map(i => ({ servico_id: i.servico_id, nome: i.nome, categoria: i.categoria, resumo: i.resumo, entregaveis: i.entregaveis, quantidade: i.qtd || 1, prazo_dias: i.prazo_dias })) })")
ia = ia_http(f, "🤖 IA escreve a proposta", chat(SIS, pedido, tokens=4000, temp=0.6), [1100, -460], tempo=120000)
le = f.codigo("🧩 Lê o texto da IA", r"""// A IA devolve JSON (às vezes dentro de ```). Confere as chaves principais e completa o que faltar.
const ctx = $('🐘 prp_api').first().json.r.contexto;
const r = $input.first().json || {};
let txt = r.choices && r.choices[0] ? String(r.choices[0].message.content || '') : '';
txt = txt.replace(/^```(json)?/i, '').replace(/```\s*$/, '').trim();
const i = txt.indexOf('{'), j = txt.lastIndexOf('}');
let T = null, erro = '';
try { T = JSON.parse(txt.slice(i, j + 1)); } catch (e) { erro = r.error ? 'A IA não respondeu agora' : 'A IA respondeu fora do formato'; }
if (T && (!T.titulo || !Array.isArray(T.itens))) { erro = 'A IA respondeu incompleto'; T = null; }
if (T) {
  const arr = v => Array.isArray(v) ? v.filter(x => x && (typeof x !== 'string' || x.trim())) : [];
  ['hoje', 'depois', 'metricas', 'etapas', 'precisamos'].forEach(k => T[k] = arr(T[k]));
  // garante um texto para cada automação (mesmo que a IA pule alguma)
  const porId = {}; T.itens.forEach(x => porId[String(x.servico_id)] = x);
  T.itens = ctx.itens.map(it => porId[String(it.servico_id)] || { servico_id: it.servico_id, como: it.resumo, beneficio: '' });
  T.tom = ctx.tom || 'consultivo';
}
return [{ json: { codigo: ctx.codigo, texto: T ? JSON.stringify(T) : 'null', erro } }];""", [1320, -460])
gt = postgres(f, "🐘 Guarda o texto", "SELECT prp_int_texto($1, $2::jsonb, $3) AS r", "={{ [$json.codigo, $json.texto, $json.erro] }}", [1540, -460])
f.cadeia(ja_t, ia, le, gt)

PDF_JS = (AQUI / "pdf.js").read_text(encoding="utf-8")
monta = f.codigo("🧩 Monta o HTML do PDF", PDF_JS + r"""
// Entrada: a proposta completa (do 🐘 Guarda o texto, ou do pedido "refazer só o PDF").
const r = $input.first().json.r || {};
const P = r.proposta || r.contexto;
if (!r.ok || !P || !P.texto) return [];   // a IA falhou: o banco já marcou "erro"
const html = propostaHtml(P, '""" + PUBLICO + r"""');
return [{ json: { codigo: P.codigo, corpo: { area: 'decks', deck: 'prp-' + P.codigo, nome: 'proposta-' + Date.now().toString(36), html } } }];""", [1760, -380])
f.liga(gt, monta)
f.liga(ja_p, monta)
of = oficina(f, "🛠️ Oficina faz o PDF", "html_pdf", "={{ JSON.stringify($json.corpo) }}", [1980, -380])
res = f.codigo("🧩 Resultado do PDF", """const c = $('🧩 Monta o HTML do PDF').first().json.codigo;
const r = $input.first().json || {};
const erro = r.pdf ? '' : String((r.error && (r.error.message || r.error)) || r.erro || r.detail || 'a oficina não devolveu o PDF').slice(0, 250);
return [{ json: { args: [c, r.pdf || '', r.capa || '', Number(r.paginas) || 0, erro] } }];""", [2200, -380])
gp = postgres(f, "🐘 Guarda o PDF", "SELECT prp_int_pdf($1, $2, $3, $4::int, $5) AS r", "={{ $json.args }}", [2420, -380])
f.cadeia(monta, of, res, gp)

# ── 3. logo ──
imagem(f, "prp-img", "prp_img", [-420, 560])

grava(f, AQUI, "proposta.json")
