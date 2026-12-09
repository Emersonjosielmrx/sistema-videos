# -*- coding: utf-8 -*-
"""Gera o fluxo 😄 Figurinhas para WhatsApp (pacote de ~15 com o dono ou o mascote, com a frase escrita).
Importar com: python n8n_servidor.py importa figurinhas.json"""
import sys
from pathlib import Path

AQUI = Path(__file__).parent
sys.path.insert(0, str(AQUI.parent / "comum"))
from hermes_base import Fluxo, paginas, imagem, postgres, ia_http, switch, grava, chat, IP  # noqa: E402,F401

f = Fluxo("😄 Figurinhas para WhatsApp · pacote com o dono ou o mascote, frases prontas, fundo transparente e download", tempo_max=600)
COR = "#22C55E"
RECORTE = (AQUI / "recorte.js").read_text(encoding="utf-8")

f.nota("""## 😄 FIGURINHAS PARA WHATSAPP — comece aqui
O dono cria um **pacote de figurinhas** com ele mesmo ou com o mascote da empresa: "Obrigado pela preferência!", "Bom dia!", "Seu pedido saiu!"... (15 prontas, dá para trocar).

**Links:** 🆕 `/webhook/fig-criar` · 🔐 `/webhook/fig-painel` · 🌐 página pública para os clientes baixarem: `/webhook/fig-ver?c=<código>`

**Como sai cada figurinha:** 🤖 (se mandou foto) a IA descreve o personagem → ⏰ a cada 2 minutos pega **1** da fila → 🎨 o gerador de imagem desenha → 🧩 tira o fundo, põe a **borda branca** e centraliza em 512×512 → 🖌️ escreve a frase → WEBP transparente (o formato do WhatsApp) → 🐘 guarda no banco.
1 a cada 2 minutos porque o gerador grátis aceita 1 imagem a cada 45 s por IP (o Mascote usa os minutos ímpares). Falhou? tenta de novo até 3 vezes com outra semente.

**Pacote:** botão "Baixar pacote" → .zip com os WEBP + ícone 96×96. No celular: app *Sticker Maker* (ou similar) → importar.

**Legenda:** 🔔 gatilho · 📤 resposta · 🐘 banco · 🔀 decisão · 🤖 IA · 🎨 gerador de imagem · 🧩 código · 🖌️ edita a imagem · ⏰ agendado""", [-1300, -700], 780, 700, 6)
f.nota("## 1️⃣ PÁGINAS 📄\nCriar conta, painel e página pública do pacote.", [-460, -700], 560, 700, 7)
f.nota("## 2️⃣ API 🔌\n🐘 **fig_api(jsonb)**: login, pacotes, frases, foto, gerar, refazer, pacote .zip.\nAs funções `fig_int_*` só o fluxo chama.", [160, -700], 1500, 700, 4)
f.nota("## 3️⃣ ⏰ FÁBRICA (1 figurinha a cada 2 minutos)\n🐘 pega a próxima → 🎨 desenha → 🖌️ vira BMP → 🧩 recorta + borda → 🖌️ frase + WEBP → 🐘 guarda.", [-460, 60], 2400, 520, 5)
f.nota("## 🖼️ IMAGENS\n`/webhook/fig-img?id=...` entrega as figurinhas, ícones, fotos e o .zip guardados no banco.", [-460, 640], 1100, 300, 3)

# ── 1. páginas ──
paginas(f, [("Criar conta", "fig-criar", "cadastro.html"), ("Painel", "fig-painel", "painel.html"), ("Página pública do pacote", "fig-ver", "ver.html")],
        x=-420, y0=-560, passo=220, cor=COR, pasta=AQUI)

# ── 2. API ──
w = f.webhook("🔔 API (POST)", "fig-api", [200, -560], metodo="POST")
db = postgres(f, "🐘 fig_api", "SELECT fig_api($1::jsonb) AS r",
              "={{ JSON.stringify(Object.assign({}, (typeof $json.body === 'object' && $json.body) || {}, { ip: " + IP + " })) }}", [420, -560])
sw = switch(f, "🔀 Precisa de IA ou de montar o pacote?", [
    ("descrever", "={{ $json.r && $json.r.ok && $json.r.ia === 'descrever' }}"),
    ("zip", "={{ $json.r && $json.r.ok && $json.r.ia === 'zip' }}"),
], [640, -560])
f.cadeia(w, db, sw)
f.liga(sw, f.responde_json("📤 Responde", "$json.r || { ok: false, erro: 'Sem resposta do banco' }", [880, -680]), saida=2)

# 🤖 descreve o personagem da foto (o gerador grátis só aceita texto)
ja = f.responde_json("📤 Já responde (descrevendo)", "{ ok: true, codigo: $json.r.codigo, na_fila: true }", [880, -560])
f.liga(sw, ja, saida=0)
SIS = """You write character descriptions for an image generator that will draw cute sticker versions of a character.
Look at the photo (or, if there is no photo, create the character from the owner's notes). If it is a PERSON, describe them as a friendly cartoon version: apparent gender, approximate age range, skin tone, hair (color, length, style), facial hair, glasses, clothing (colors) and one or two striking features. Never name the person.
If it is a MASCOT/LOGO/DRAWING/OBJECT, describe its shape, colors, face, clothing/accessories precisely.
Use the owner's notes if given. Write ONE paragraph in English, max 60 words, only visual traits, no background, no pose, no text. Start directly with the description (e.g. "a smiling young man with...")."""
CTX = "$('🐘 fig_api').first().json.r.contexto"
corpo = ("={{ JSON.stringify({ model: 'antigravity/gemini-3-flash', max_tokens: 300, temperature: 0.3, messages: [{ role: 'system', content: "
         + __import__("json").dumps(SIS) + " }, { role: 'user', content: [{ type: 'text', text: 'Character type: ' + (" + CTX + ".personagem === 'dono' ? 'the business owner (a person)' : 'the company mascot')"
         " + '. Business: ' + (" + CTX + ".ramo || '-') + '. Owner notes (may be in Portuguese; translate): ' + (" + CTX + ".descricao || '-') + (" + CTX + ".foto ? '' : '. There is NO photo: invent the character from the notes.') }]"
         ".concat(" + CTX + ".foto ? [{ type: 'image_url', image_url: { url: 'data:image/jpeg;base64,' + " + CTX + ".foto } }] : []) }] }) }}")
ia = ia_http(f, "🤖 IA descreve o personagem", corpo, [1100, -560], tempo=90000)
gd = postgres(f, "🐘 Guarda a descrição", "SELECT fig_int_descricao($1::int, $2) AS r",
              "={{ [" + CTX + ".pacote_id, $json.choices && $json.choices[0] ? String($json.choices[0].message.content || '').replace(/\\S*\\/\\S*\\.(txt|md|json)\\b/gi, '').replace(/[*#`\"]/g, '').replace(/\\s+/g, ' ').trim() : ''] }}", [1320, -560])
f.cadeia(ja, ia, gd)

# 📦 pacote .zip (WEBP + ícone da bandeja)
pz = postgres(f, "🐘 Lê as figurinhas prontas", "SELECT fig_int_pacote($1) AS p", "={{ [$json.r.codigo] }}", [880, -420])
f.liga(sw, pz, saida=1)
zp = f.codigo("🧩 Monta o .zip", RECORTE + r"""
// .zip do pacote: 01.webp, 02.webp... + tray.png (96×96) + LEIA.txt (como pôr no WhatsApp)
const P = $input.first().json.p || {};
const figs = P.figurinhas || [];
const arquivos = figs.map((x, i) => ({ nome: String(i + 1).padStart(2, '0') + '.webp', dados: Buffer.from(x.webp, 'base64') }));
const capa = figs.find(x => x.png);
if (capa) arquivos.push({ nome: 'tray.png', dados: Buffer.from(capa.png, 'base64') });
const leia = `Pacote "${P.nome}" de ${P.autor}\r\n\r\nComo colocar no WhatsApp (Android ou iPhone):\r\n1) Instale um app de figurinhas, ex.: "Sticker Maker" ou "Sticker.ly".\r\n2) Crie um pacote novo e importe os arquivos .webp desta pasta (use tray.png como ícone).\r\n3) Toque em "Adicionar ao WhatsApp".\r\n\r\nEmojis de cada figurinha:\r\n` +
  figs.map((x, i) => String(i + 1).padStart(2, '0') + '.webp  ' + x.emoji).join('\r\n');
arquivos.push({ nome: 'LEIA.txt', dados: Buffer.from(leia, 'utf8') });
return [{ json: { pacote_id: P.pacote_id, zip: figs.length >= 3 ? zipa(arquivos).toString('base64') : '' } }];""", [1100, -420])
gz = postgres(f, "🐘 Guarda o .zip", "SELECT fig_int_zip($1::int, $2) AS r", "={{ [$json.pacote_id, $json.zip] }}", [1320, -420])
f.cadeia(pz, zp, gz)
f.liga(gz, f.responde_json("📤 Pacote pronto", "$json.r", [1540, -420]))

# ── 3. ⏰ fábrica ──
# minutos pares (o Mascote usa os ímpares): o gerador grátis aceita 1 imagem a cada 45 s por IP
ag = f.agenda("⏰ A cada 2 minutos (pares)", "*/2 * * * *", [-420, 220])
px = postgres(f, "🐘 Pega a próxima da fila", "SELECT fig_int_proxima() AS t", "", [-200, 220])
tem = f.se("🔀 Tem figurinha na fila?", "={{ !!$json.t }}", [20, 220])
f.cadeia(ag, px, tem)
gera = f.http("🎨 Gerador desenha (Pollinations)",
              "=https://image.pollinations.ai/prompt/{{ encodeURIComponent($json.t.prompt) }}?model=flux&width=768&height=768&nologo=true&seed={{ $json.t.seed }}",
              [240, 200], formato="file", tempo=150000, nunca_erro=True, continua_no_erro=True)
f.liga(tem, gera, 0)
png = f.no("🖌️ Vira BMP (para o código ler)", "n8n-nodes-base.editImage", 1, {"operation": "resize", "width": 768, "height": 768, "resizeOption": "onlyIfLarger",
                                                       "options": {"format": "bmp"}}, [460, 200], onError="continueRegularOutput")
f.liga(gera, png)
rc = f.codigo("🧩 Tira o fundo e põe a borda", RECORTE + r"""
// imagem do gerador (em BMP) → recorta o personagem → 512×512 transparente com borda branca (espaço embaixo para a frase)
const T = $('🐘 Pega a próxima da fila').first().json.t;
const it = $input.first();
let erro = '';
try {
  if (!it.binary || !it.binary.data) {
    const g = $('🎨 Gerador desenha (Pollinations)').first().json || {};
    throw new Error(String((g.error && (g.error.message || g.error)) || 'o gerador não devolveu imagem').slice(0, 200));
  }
  const buf = await this.helpers.getBinaryDataBuffer(0, 'data');
  if (buf.length < 3000) throw new Error('o gerador devolveu: ' + buf.toString('utf8').slice(0, 160));
  const img = bmpLe(buf);
  const r = recorta(img);
  if (r.cobre > 0.97 || r.cobre < 0.06) throw new Error('não consegui separar o personagem do fundo');
  const fig = monta(img, r, { comTexto: T.com_frase, borda: T.borda });
  const fr = frase(T.frase);
  const bin = await this.helpers.prepareBinaryData(pngGrava(fig.w, fig.h, fig.rgba), 'fig.png', 'image/png');
  const icone = pngGrava(96, 96, reduz(fig, 96).rgba).toString('base64');
  return [{ json: { ok: true, icone, texto: T.com_frase, l1: fr.l1, l2: fr.l2, tam: fr.tam, x1: fr.x1, x2: fr.x2,
    y1: fr.y1, y2: fr.y2, cor: T.cor }, binary: { data: bin } }];
} catch (e) { erro = String(e.message || e).slice(0, 250); }
return [{ json: { ok: false, erro } }];""", [680, 200])
f.liga(png, rc)
ok = f.se("🔀 Recortou?", "={{ $json.ok }}", [900, 200])
f.liga(rc, ok)


# frase: contorno (borda grossa escura em 8 direções) + texto branco por cima
def txt(dx, dy, cor):
    return {"operation": "text", "text": "={{ $json.l1 }}", "fontSize": "={{ $json.tam }}", "fontColor": cor,
            "positionX": "={{ $json.x1 + " + str(dx) + " }}", "positionY": "={{ $json.y1 + " + str(dy) + " }}", "lineLength": 200}


def txt2(dx, dy, cor):
    return {"operation": "text", "text": "={{ $json.l2 || ' ' }}", "fontSize": "={{ $json.tam }}", "fontColor": cor,
            "positionX": "={{ $json.x2 + " + str(dx) + " }}", "positionY": "={{ $json.y2 + " + str(dy) + " }}", "lineLength": 200}


# contorno grosso escuro (12 direções, 5 px) + sombra embaixo + texto branco = lê em qualquer fundo do WhatsApp
CONT = "#1F2937"
ops = []
for dx, dy in [(-5, 0), (5, 0), (0, -5), (0, 5), (-4, -3), (4, -3), (-4, 3), (4, 3), (-3, -4), (3, -4), (-3, 4), (3, 4), (0, 8), (3, 7), (-3, 7)]:
    ops += [txt(dx, dy, CONT), txt2(dx, dy, CONT)]
ops += [txt(0, 0, "#FFFFFF"), txt2(0, 0, "#FFFFFF")]
FONTE = "/usr/share/fonts/truetype/msttcorefonts/Verdana_Bold.ttf"
comfrase = f.se("🔀 Com frase?", "={{ $json.texto }}", [1120, 200])
f.liga(ok, comfrase, 0)
esc = f.no("🖌️ Escreve a frase e faz o WEBP", "n8n-nodes-base.editImage", 1, {
    "operation": "multiStep", "operations": {"operations": ops},
    "options": {"format": "webp", "quality": 90, "font": FONTE, "fileName": "figurinha.webp"}}, [1340, 120], onError="continueRegularOutput")
so = f.no("🖌️ Só faz o WEBP", "n8n-nodes-base.editImage", 1, {"operation": "resize", "width": 512, "height": 512, "resizeOption": "ignoreAspectRatio",
                                                            "options": {"format": "webp", "quality": 90, "fileName": "figurinha.webp"}}, [1340, 280], onError="continueRegularOutput")
f.liga(comfrase, esc, 0)
f.liga(comfrase, so, 1)
b64 = f.codigo("🧩 Lê o WEBP", r"""// WEBP pronto → base64 para o banco (+ o ícone 96×96 feito no recorte)
const it = $input.first();
let webp = '', erro = '';
try { webp = it.binary && it.binary.data ? (await this.helpers.getBinaryDataBuffer(0, 'data')).toString('base64') : ''; } catch (e) { erro = String(e.message || e); }
if (!webp) erro = erro || (it.json && it.json.error ? String(it.json.error.message || it.json.error) : 'não consegui escrever a frase');
return [{ json: { webp, icone: $('🧩 Tira o fundo e põe a borda').first().json.icone || '', erro } }];""", [1560, 200])
f.liga(esc, b64)
f.liga(so, b64)
T = "$('🐘 Pega a próxima da fila').first().json.t"
gok = postgres(f, "🐘 Guarda a figurinha", "SELECT fig_int_resultado($1::int, $2, $3, $4, $5) AS r",
               "={{ [" + T + ".id, $json.webp, $json.icone, $json.erro, 'pollinations/flux'] }}", [1780, 200])
f.liga(b64, gok)
gerr = postgres(f, "🐘 Marca a falha", "SELECT fig_int_resultado($1::int, '', '', $2, 'pollinations/flux') AS r",
                "={{ [" + T + ".id, $json.erro || 'não saiu'] }}", [1120, 380])
f.liga(ok, gerr, 1)

# ── imagens ──
wi = f.webhook("🔔 Imagem (GET)", "fig-img", [-420, 780])
li = postgres(f, "🐘 Lê a imagem", "SELECT mime, b64 FROM fig_img($1)",
              "={{ String($json.query.id || '').replace(/[^0-9a-f-]/g, '').slice(0, 36) || '0' }}", [-200, 780])
ex = f.se("🔀 Achou?", "={{ !!$json.b64 }}", [20, 780])
ar = f.no("🧩 Vira arquivo", "n8n-nodes-base.convertToFile", 1.1, {
    "operation": "toBinary", "sourceProperty": "b64", "binaryPropertyName": "data",
    "options": {"mimeType": "={{ $json.mime }}", "fileName": "={{ $json.mime === 'application/zip' ? 'figurinhas.zip' : ($json.mime === 'image/webp' ? 'figurinha.webp' : 'imagem') }}"}}, [240, 720])
ri = f.responde_arquivo("📤 Entrega a imagem", [460, 720], cache="public, max-age=86400",
                        cabecalhos={"Content-Disposition": "={{ $('🐘 Lê a imagem').first().json.mime === 'application/zip' ? 'attachment; filename=figurinhas.zip' : 'inline' }}"})
nf = f.responde("📤 Sem imagem", "não encontrada", [240, 860], tipo="text/plain; charset=UTF-8", status=404)
f.cadeia(wi, li, ex)
f.liga(ex, ar, 0)
f.liga(ex, nf, 1)
f.liga(ar, ri)

grava(f, AQUI, "figurinhas.json")
