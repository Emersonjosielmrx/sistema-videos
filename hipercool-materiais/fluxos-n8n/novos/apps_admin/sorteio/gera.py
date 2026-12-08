# -*- coding: utf-8 -*-
"""Gera o fluxo 🎁 Sorteio PRO no Instagram (cópia melhorada do 'Sorteio parte 1').
O fluxo original continua recebendo os eventos da Meta e repassa cada um para /webhook/srt-eventos.
Importar com: python n8n_servidor.py importa sorteio.json"""
import json
import sys
from pathlib import Path

AQUI = Path(__file__).parent
sys.path.insert(0, str(AQUI.parent / "comum"))
from hermes_base import Fluxo, paginas, imagem, postgres, ia_http, switch, grava, oficina, chat, IP, PUBLICO  # noqa: E402,F401

f = Fluxo("🎁 Sorteio PRO no Instagram · responde todo comentário, chama no direct, IA atende, sorteio verificável e posta o resultado", tempo_max=300)
COR = "#E1306C"
IG = {"instagramAccessTokenApi": {"id": "LWfbyGDT9j3MOBGq", "name": "_lucrocomia_"}}
SEGREDO = (AQUI / ".segredo_eventos").read_text().strip()


def ig(nome, params, pos, **extra):
    return f.no(nome, "n8n-nodes-instagram-token.instagram", 1, params, pos, IG, onError="continueRegularOutput", **extra)


# ── notas ──
f.nota("""## 🎁 SORTEIO PRO NO INSTAGRAM — comece aqui
Versão melhorada do *Sorteio parte 1*, com **painel** (`/webhook/srt-painel`) e **página pública** de transparência (`/webhook/srt-ver?c=...`).

**Como funciona:**
1. 💬 Cada comentário no post do sorteio vira **um número da sorte** (até o limite por pessoa). O robô **responde todo comentário** com frases que alternam.
2. 📩 No 1º comentário, chama a pessoa no **direct** com o botão **Quero participar**. Ao tocar, o robô **confere se ela segue** e confirma.
3. 🤖 Quem comentou e manda mensagem no direct é **atendido pela IA** (números, regras, dúvidas do negócio). Pediu humano → vai para o painel.
4. 🔒 Ao ativar, uma **chave secreta** é gerada e só o cadeado (SHA-256) é mostrado. O sorteio usa a chave + a lista → qualquer um confere depois.
5. ⏰ No fim do prazo **sorteia sozinho**, comenta no comentário do ganhador, manda **direct**, e **posta a arte** do resultado.

🧪 **Modo ensaio** (padrão): registra tudo o que faria, mas **não** comenta, não manda direct e não posta.

**Eventos da Meta:** o app só tem 1 endereço → continua no *Sorteio parte 1*, que repassa para `/webhook/srt-eventos` (nó 📨).

**Legenda:** 🔔 gatilho · 📤 resposta · 🐘 banco · 🔀 decisão · 🤖 IA · 📸 Instagram · 🛠️ oficina · ⏰ agendado""", [-1300, -700], 780, 760, 6)
f.nota("## 1️⃣ PÁGINAS 📄\nCriar conta, painel e página pública do sorteio.", [-460, -700], 560, 720, 7)
f.nota("## 2️⃣ API 🔌\n🐘 **srt_api(jsonb)**: login, sorteios, regras travadas depois de ativar, sorteio verificável, direct.\nO que precisa do Instagram (posts, perfil, mandar mensagem) volta para o n8n.", [160, -700], 1700, 720, 4)
f.nota("## 3️⃣ EVENTOS 📨 → 🐘 decide → 🧩 executa\n🐘 `srt_evento_in` decide **o que fazer** e devolve uma lista de **ações** (já registradas). O 🧩 abaixo executa cada uma no Instagram e marca ok/erro. No modo ensaio não chama o Instagram.", [-460, 60], 2620, 820, 5)
f.nota("## 4️⃣ ⏰ FIM DO PRAZO\nA cada 5 min: sorteios que terminaram → 🎲 sorteia → anuncia (mesmas ações).", [-460, 920], 1100, 300, 3)

# ── 1. páginas ──
paginas(f, [("Criar conta", "srt-criar", "cadastro.html"), ("Painel", "srt-painel", "painel.html"), ("Página pública do sorteio", "srt-ver", "ver.html")],
        x=-420, y0=-560, passo=220, cor=COR, pasta=AQUI)

# ── executor de ações (usado pela API, pelos eventos e pelo ⏰) ──
# Entrada: itens {acao: {...}} — um item por ação. Saída por tipo.
def executor(sufixo, x, y, origem_expr):
    sep = f.codigo(f"🧩 Separa as ações{sufixo}", """// Cada ação vira 1 item. No modo ensaio (teste) não vai ao Instagram: só fica registrada.
const lista = """ + origem_expr + """ || [];
return lista.filter(a => a && !a.teste).map(a => ({ json: a }));""", [x, y])
    sw = switch(f, f"🔀 Qual ação?{sufixo}", [
        ("comentar", "={{ $json.tipo === 'comentar' }}"),
        ("dm_privada", "={{ $json.tipo === 'dm_privada' }}"),
        ("dm_privada_botao", "={{ $json.tipo === 'dm_privada_botao' }}"),
        ("dm", "={{ $json.tipo === 'dm' }}"),
        ("dm_botao", "={{ $json.tipo === 'dm_botao' }}"),
        ("postar", "={{ $json.tipo === 'postar' }}"),
    ], [x + 220, y])
    f.liga(sep, sw)
    qr = {"quickReply": [{"title": "={{ $json.botao }}", "payload": "={{ $json.payload }}"}]}
    nos = [
        ig(f"📸 Responde o comentário{sufixo}", {"resource": "comment", "operation": "reply", "commentId": "={{ $json.comment_id }}", "message": "={{ $json.texto }}"}, [x + 460, y - 260]),
        ig(f"📸 Direct pelo comentário{sufixo}", {"resource": "message", "operation": "sendPrivateReply", "commentId": "={{ $json.comment_id }}", "messageText": "={{ $json.texto }}"}, [x + 460, y - 150]),
        ig(f"📸 Direct com botão (comentário){sufixo}", {"resource": "message", "operation": "sendPrivateReplyQuickReplies", "commentId": "={{ $json.comment_id }}",
                                                         "messageText": "={{ $json.texto }}", "quickReplies": qr}, [x + 460, y - 40]),
        ig(f"📸 Manda direct{sufixo}", {"resource": "message", "operation": "sendText", "recipientId": "={{ $json.user_id }}", "messageText": "={{ $json.texto }}"}, [x + 460, y + 70]),
        ig(f"📸 Direct com botão{sufixo}", {"resource": "message", "operation": "sendQuickReplies", "recipientId": "={{ $json.user_id }}", "messageText": "={{ $json.texto }}",
                                            "quickReplies": qr}, [x + 460, y + 180]),
    ]
    fim = postgres(f, f"🐘 Marca feito{sufixo}", "SELECT srt_acao_fim($1::bigint, $2::boolean, $3, $4)",
                   "={{ [$('🔀 Qual ação?" + sufixo + "').item.json.id, !$json.error, $json.error ? String($json.error.message || $json.error.description || $json.error).slice(0, 300) : '', String($json.id || $json.message_id || $json.recipient_id || '')] }}",
                   [x + 700, y - 40], sempre=False)
    for i, n in enumerate(nos):
        f.liga(sw, n, saida=i)
        f.liga(n, fim)
    # postar: desenha a arte 1080x1350 → oficina → cria o post → publica → guarda
    arte = f.codigo(f"🧩 Desenha a arte do resultado{sufixo}", ARTE_JS, [x + 460, y + 300])
    png = oficina(f, f"🛠️ Oficina desenha{sufixo}", "html_png", "={{ $json.corpo }}", [x + 680, y + 300], tempo=150000)
    cria = ig(f"📸 Cria o post{sufixo}", {"resource": "post", "operation": "createSinglePost",
                                          "postImageUrl": "=" + PUBLICO + "/videos/arquivo/{{ $json.arquivo }}",
                                          "postCaption": "={{ $('🧩 Desenha a arte do resultado" + sufixo + "').item.json.legenda }}", "postAdditionalOptions": {}}, [x + 900, y + 300])
    pub = ig(f"📸 Publica{sufixo}", {"resource": "post", "operation": "publishPost", "creationId": "={{ $json.id }}"}, [x + 1120, y + 300])
    gp = postgres(f, f"🐘 Guarda o post{sufixo}", "SELECT srt_post_ok($1::bigint, $2, $3, $4)",
                  "={{ [$('🧩 Desenha a arte do resultado" + sufixo + "').item.json.id, String($json.id || ''), $('🛠️ Oficina desenha" + sufixo + "').item.json.arquivo || '', "
                  "$json.error ? String($json.error.message || $json.error).slice(0, 300) : ($('🛠️ Oficina desenha" + sufixo + "').item.json.arquivo ? '' : 'a arte não saiu')] }}",
                  [x + 1340, y + 300], sempre=False)
    f.liga(sw, arte, saida=5)
    f.cadeia(arte, png, cria, pub, gp)
    return sep


ARTE_JS = r"""// Arte 1080x1350 do resultado (vira JPG na oficina) + legenda do post.
const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
return $input.all().map(it => {
  const a = it.json, r = a.arte || {}, cor = /^#[0-9a-fA-F]{6}$/.test(r.cor) ? r.cor : '#E1306C';
  const g = (r.ganhadores || []), s = (r.suplentes || []);
  const nomes = g.map(x => `<div class="g"><span>#${x.numero}</span>@${esc(x.username)}</div>`).join('');
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>*{margin:0;box-sizing:border-box}
  body{width:1080px;height:1350px;font-family:Inter,"Noto Color Emoji",sans-serif;color:#fff;overflow:hidden;position:relative;
  background:radial-gradient(900px 700px at 85% -10%,${cor}cc,transparent 60%),radial-gradient(800px 700px at -10% 110%,#8134afcc,transparent 60%),#0b0b12;
  display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:90px}
  .c{position:absolute;width:18px;height:34px;border-radius:4px;opacity:.85}
  .t{font-size:34px;font-weight:800;letter-spacing:10px;opacity:.85}.e{font-size:150px;margin:24px 0 6px}
  h1{font-size:88px;font-weight:800;line-height:1;margin-bottom:18px}.p{font-size:40px;font-weight:600;opacity:.9;margin-bottom:56px;max-width:860px}
  .g{font-size:${g.length > 2 ? 54 : 72}px;font-weight:800;background:rgba(255,255,255,.1);border:3px solid rgba(255,255,255,.35);border-radius:40px;padding:26px 50px;margin:10px 0}
  .g span{color:${cor};margin-right:22px;filter:brightness(1.3)}.s{margin-top:34px;font-size:30px;opacity:.8}
  .f{position:absolute;bottom:60px;left:0;right:0;font-size:26px;opacity:.7}</style></head><body>
  ${Array.from({ length: 34 }, (_, i) => `<i class="c" style="left:${(i * 97) % 1060}px;top:${(i * 53) % 1300}px;background:${['#f58529', '#dd2a7b', '#8134af', '#ffd166', '#06d6a0'][i % 5]};transform:rotate(${i * 37}deg)"></i>`).join('')}
  <div class="t">RESULTADO DO SORTEIO</div><div class="e">🏆</div><h1>${g.length > 1 ? 'GANHADORES' : 'GANHADOR(A)'}</h1><div class="p">${esc(r.premio)}</div>${nomes}
  ${s.length ? `<div class="s">Suplentes: ${s.map(x => '@' + esc(x.username)).join(' · ')}</div>` : ''}
  <div class="f">🔒 sorteio verificável · ${r.total} participações de ${r.pessoas} pessoas · @${esc(r.conta)}</div></body></html>`;
  return { json: { id: a.id, legenda: a.legenda, corpo: JSON.stringify({ area: 'eventos', deck: 'srt-' + a.codigo, nome: 'resultado', largura: 1080, altura: 1350, html }) } };
});"""

# ── 2. API ──
w = f.webhook("🔔 API (POST)", "srt-api", [200, -560], metodo="POST")
db = postgres(f, "🐘 srt_api", "SELECT srt_api($1::jsonb) AS r",
              "={{ JSON.stringify(Object.assign({}, (typeof $json.body === 'object' && $json.body) || {}, { ip: " + IP + " })) }}", [420, -560])
sw = switch(f, "🔀 Precisa do Instagram?", [
    ("posts", "={{ $json.r && $json.r.ok && $json.r.ia === 'posts' }}"),
    ("perfil", "={{ $json.r && $json.r.ok && $json.r.ia === 'perfil' }}"),
    ("acoes", "={{ $json.r && $json.r.ok && Array.isArray($json.r.acoes) && $json.r.acoes.some(a => !a.teste) }}"),
], [640, -560])
f.cadeia(w, db, sw)
f.liga(sw, f.responde_json("📤 Responde", "$json.r || { ok: false, erro: 'Sem resposta do banco' }", [880, -680]), saida=3)
lp = ig("📸 Lista os posts", {"resource": "media", "operation": "listMedia", "returnAll": False, "limit": 30,
                              "mediaFields": ["id", "caption", "media_type", "media_url", "thumbnail_url", "permalink", "timestamp"]}, [880, -560], alwaysOutputData=True)
f.liga(sw, lp, saida=0)
f.liga(lp, f.responde_json("📤 Posts", "{ ok: !$input.first().json.error, erro: 'Não consegui ler o Instagram (confira a credencial).', posts: $input.all().map(i => i.json).filter(p => p.id) }", [1100, -560]))
pf = ig("📸 Lê o meu perfil", {"resource": "user", "operation": "getMyProfile", "myProfileFields": ["id", "user_id", "username", "name", "profile_picture_url"]}, [880, -440], alwaysOutputData=True)
vin = postgres(f, "🐘 Liga a conta", "SELECT srt_int_vincular($1::int, $2::jsonb) AS r", "={{ [$('🐘 srt_api').first().json.r.conta_id, JSON.stringify($json.error ? {} : $json)] }}", [1100, -440])
f.liga(sw, pf, saida=1)
f.cadeia(pf, vin)
f.liga(vin, f.responde_json("📤 Conta ligada", "$json.r", [1320, -440]))
# ações pedidas pelo painel (anunciar, responder direct): responde já e executa
ja = f.responde_json("📤 Já responde (ações)", "$('🐘 srt_api').first().json.r", [880, -300])
f.liga(sw, ja, saida=2)
f.liga(ja, executor(" (painel)", 1100, -300, "$('🐘 srt_api').first().json.r.acoes"))

# ── 3. eventos repassados pelo Sorteio parte 1 ──
ev = f.webhook("🔔 Evento do Instagram (repassado)", "srt-eventos", [-420, 420], metodo="POST")
f.liga(ev, f.responde_json("📤 Recebido", "{ ok: true }", [-200, 300]))
nrm = f.codigo("🧩 Confere o evento", """// O Sorteio parte 1 repassa o item do Instagram Trigger com um segredo (ninguém de fora consegue mandar eventos falsos).
const b = (typeof $json.body === 'object' && $json.body) || {};
if (b.segredo !== '__SEGREDO__' || !b.evento) return [];
const e = b.evento;
if (!['comment', 'message', 'postback'].includes(e.eventType)) return [];
return [{ json: { evento: JSON.stringify(e) } }];""".replace("__SEGREDO__", SEGREDO), [-200, 420])
dec = postgres(f, "🐘 Decide o que fazer", "SELECT srt_evento_in($1::jsonb) AS r", "={{ [$json.evento] }}", [20, 420])
f.cadeia(ev, nrm, dec)
sw2 = switch(f, "🔀 IA, seguidor ou ações?", [
    ("ia", "={{ ($json.r.acoes || []).some(a => a.tipo === 'ia') }}"),
    ("seguidor", "={{ ($json.r.acoes || []).some(a => a.tipo === 'seguidor') }}"),
    ("acoes", "={{ ($json.r.acoes || []).length > 0 }}"),
], [240, 420])
f.liga(dec, sw2)
f.liga(sw2, executor("", 460, 640, "$('🐘 Decide o que fazer').first().json.r.acoes"), saida=2)

# 🤖 atendimento no direct
SIS = """Você atende no direct do Instagram de um negócio, em nome dele, em português do Brasil. Recebe: dados do negócio, os sorteios (com os números da pessoa) e o histórico da conversa.
Responda a ÚLTIMA mensagem do cliente de forma curta (até 3 frases, máximo 600 caracteres), natural, com 0 a 2 emojis, no tom pedido.
- Sobre o sorteio: use só os dados recebidos (prêmio, prazo, regras, números da pessoa, se confirmou, se segue). Se ela ainda não confirmou, diga para tocar no botão "Quero participar" que foi enviado. Nunca prometa que ela vai ganhar.
- Sobre o negócio: use só o "sobre" do negócio. Se não souber (preço, estoque, horário que não está lá), diga que vai chamar alguém da equipe.
- Se a pessoa pedir para falar com humano, reclamar, ou o assunto for pedido/compra/pagamento: responda gentilmente que vai chamar a equipe e termine com a marca [HUMANO].
- Nunca invente link, telefone, preço ou prazo. Não use markdown."""
C2 = "$('🐘 Decide o que fazer').first().json.r.acoes.find(a => a.tipo === 'ia')"
ia = ia_http(f, "🤖 IA responde no direct", chat(SIS, "JSON.stringify(" + C2 + ".contexto)", tokens=500, temp=0.6), [460, 220], tempo=60000)
gi = postgres(f, "🐘 Guarda a resposta", "SELECT srt_ia_resposta($1::bigint, $2) AS r",
              "={{ [" + C2 + ".id, $json.choices && $json.choices[0] ? String($json.choices[0].message.content || '') : ''] }}", [680, 220])
okia = f.se("🔀 Tem resposta?", "={{ $json.r && $json.r.ok }}", [900, 220])
dmia = ig("📸 Manda a resposta", {"resource": "message", "operation": "sendText", "recipientId": "={{ $json.r.user_id }}", "messageText": "={{ $json.r.texto }}"}, [1120, 160])
fia = postgres(f, "🐘 Marca a resposta", "SELECT srt_acao_fim($1::bigint, $2::boolean, $3, $4)",
               "={{ [" + C2 + ".id, !$json.error, $json.error ? String($json.error.message || $json.error).slice(0, 300) : '', String($json.message_id || '')] }}", [1340, 160])
f.liga(sw2, ia, saida=0)
f.cadeia(ia, gi, okia)
tst = f.se("🔀 É ensaio?", "={{ $json.r.teste }}", [1120, 280])
f.liga(okia, tst, 0)
f.liga(tst, dmia, 1)
f.liga(dmia, fia)

# 👤 confere se segue
C3 = "$('🐘 Decide o que fazer').first().json.r.acoes.find(a => a.tipo === 'seguidor')"
segue = ig("📸 Confere se segue", {"resource": "user", "operation": "getProfile", "userId": "={{ " + C3 + ".user_id }}", "fields": ["is_user_follow_business", "username"]},
           [460, 400], alwaysOutputData=True)
gs = postgres(f, "🐘 Confirma ou pede para seguir", "SELECT srt_seguidor($1::bigint, $2::jsonb) AS r",
              "={{ [" + C3 + ".id, JSON.stringify($json.error ? {} : $json)] }}", [680, 400])
ens = f.se("🔀 Ensaio? (seguidor)", "={{ !!" + C3 + ".teste }}", [240, 560])
fake = f.codigo("🧩 Finge que segue (ensaio)", "return [{ json: { is_user_follow_business: true, username: '' } }];", [460, 540])
f.liga(sw2, ens, saida=1)
f.liga(ens, fake, 0)
f.liga(ens, segue, 1)
f.liga(fake, gs)
f.cadeia(segue, gs)
f.liga(gs, executor(" (seguidor)", 900, 420, "[$json.r]"))

# ── 4. ⏰ fim do prazo ──
ag = f.agenda("⏰ A cada 5 minutos", "*/5 * * * *", [-420, 1040])
au = postgres(f, "🐘 Sorteia os que terminaram", "SELECT srt_auto() AS r", "", [-200, 1040])
f.cadeia(ag, au)
f.liga(au, executor(" (agendado)", 20, 1060, "$json.r.acoes"))

grava(f, AQUI, "sorteio.json")
