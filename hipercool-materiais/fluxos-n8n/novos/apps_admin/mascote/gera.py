# -*- coding: utf-8 -*-
"""Gera o fluxo 🐻 Mascote da empresa (IA cria o personagem: ficha, 3 opções, poses com fundo transparente e artes para post).
Importar com: python n8n_servidor.py importa mascote.json"""
import json
import sys
from pathlib import Path

AQUI = Path(__file__).parent
sys.path.insert(0, str(AQUI.parent / "comum"))
from hermes_base import Fluxo, paginas, postgres, ia_http, switch, grava, chat, IP  # noqa: E402,F401

f = Fluxo("🐻 Mascote da empresa com IA · ficha do personagem, 3 opções, poses sem fundo para posts e vídeos, artes prontas", tempo_max=600)
COR = "#F59E0B"
RECORTE = (AQUI.parent / "figurinhas" / "recorte.js").read_text(encoding="utf-8")

f.nota("""## 🐻 MASCOTE DA EMPRESA — comece aqui
O dono conta a ideia ("um urso padeiro simpático") e a IA cria o **mascote completo**:
1. 🤖 **Ficha**: nome, slogan, personalidade, história, jeito de falar, cores, bordões e ideias de posts.
2. 🎨 **3 opções** do personagem → o dono escolhe a preferida (vira o "rosto oficial").
3. 🎨 **Poses** com **fundo transparente** (acenando, joinha, apontando, comemorando...) para posts, stories, vídeos e figurinhas.
4. 🎨 **Artes com fundo** (quadrado, story, banner) prontas para postar.
5. 🌐 **Página do mascote** (kit de marca) para mostrar à equipe ou ao designer: `/webhook/msc-ver?c=<código>`.

**Links:** 🆕 `/webhook/msc-criar` · 🔐 `/webhook/msc-painel`
As imagens saem **1 a cada 2 minutos** (Figurinhas e Mascote se revezam) (o gerador grátis aceita 1 a cada 45 s). Pose sem fundo: o 🧩 tira o fundo azul e põe borda branca.

**Legenda:** 🔔 gatilho · 📤 resposta · 🐘 banco · 🔀 decisão · 🤖 IA · 🎨 gerador · 🧩 código · 🖌️ edita imagem · ⏰ agendado""", [-1300, -700], 780, 700, 6)
f.nota("## 1️⃣ PÁGINAS 📄\nCriar conta, painel e página pública (kit do mascote).", [-460, -700], 560, 700, 7)
f.nota("## 2️⃣ API 🔌 + 🤖 FICHA\n🐘 **msc_api(jsonb)**. Ao criar, o 📤 responde na hora e a 🤖 escreve a ficha (JSON) → 🐘 guarda e põe as 3 opções na fila.", [160, -700], 1500, 700, 4)
f.nota("## 3️⃣ ⏰ FÁBRICA DE IMAGENS (1 a cada 2 minutos)\n🐘 próxima → 🎨 desenha → (pose) 🖌️ BMP → 🧩 tira o fundo e põe borda → 🖌️ PNG comprimido → 🐘 guarda · (arte com fundo) guarda o JPG direto.", [-460, 60], 2400, 560, 5)
f.nota("## 🖼️ IMAGENS\n`/webhook/msc-img?id=...` entrega as imagens guardadas no banco (cache de 1 dia).", [-460, 680], 1100, 300, 3)

paginas(f, [("Criar conta", "msc-criar", "cadastro.html"), ("Painel", "msc-painel", "painel.html"), ("Página do mascote", "msc-ver", "ver.html")],
        x=-420, y0=-560, passo=220, cor=COR, pasta=AQUI)

# ── 2. API ──
w = f.webhook("🔔 API (POST)", "msc-api", [200, -560], metodo="POST")
db = postgres(f, "🐘 msc_api", "SELECT msc_api($1::jsonb) AS r",
              "={{ JSON.stringify(Object.assign({}, (typeof $json.body === 'object' && $json.body) || {}, { ip: " + IP + " })) }}", [420, -560])
sw = switch(f, "🔀 Precisa da IA?", [("ficha", "={{ $json.r && $json.r.ok && $json.r.ia === 'ficha' }}")], [640, -560])
f.cadeia(w, db, sw)
f.liga(sw, f.responde_json("📤 Responde", "$json.r || { ok: false, erro: 'Sem resposta do banco' }", [880, -680]), saida=1)
ja = f.responde_json("📤 Já responde (pensando)", "{ ok: true, codigo: $json.r.codigo, pensando: true }", [880, -560])
f.liga(sw, ja, saida=0)

SIS = """Você é diretor de criação de mascotes de marca para pequenos negócios brasileiros. Recebe a empresa, o ramo, o público e a ideia do dono.
Crie UM mascote memorável, simpático e fácil de desenhar, que combine com o ramo. Se o dono sugeriu nome, cores ou personalidade, respeite.
Devolva SOMENTE um JSON válido (sem markdown) com estas chaves:
{"nome":"nome curto e fácil de falar (pt-BR)","slogan":"frase curta do mascote (até 50 caracteres)","especie":"o que ele é (pt-BR, ex.: urso padeiro)",
"personalidade":"3 a 5 traços (pt-BR)","historia":"3 a 4 frases sobre quem ele é e por que trabalha nessa empresa (pt-BR)",
"voz":"como ele fala nos posts: tom, gírias, emojis preferidos (pt-BR, 1 a 2 frases)",
"bordoes":["5 frases que ele diria nos posts/atendimento (pt-BR)"],"cores":[{"hex":"#RRGGBB","nome":"nome da cor (pt-BR)"}] (3 a 4 cores),
"ideias_posts":["6 ideias de posts/vídeos curtos com o mascote (pt-BR)"],"nao_fazer":["3 cuidados ao usar o mascote (pt-BR)"],
"aparencia":"descrição VISUAL em INGLÊS para o gerador de imagem, até 70 palavras: espécie/forma, corpo, rosto, olhos, cores exatas, roupa e acessórios marcantes. NÃO fale de pose, vista (front view), fundo (background), estilo de render nem texto: só o personagem."}"""
CTX = "$('🐘 msc_api').first().json.r.contexto"
ia = ia_http(f, "🤖 IA cria a ficha do mascote", chat(SIS, "JSON.stringify(" + CTX + ")", tokens=2500, temp=0.8), [1100, -560], tempo=120000)
le = f.codigo("🧩 Lê a ficha", r"""// A IA devolve JSON (às vezes dentro de ```). Confere o principal; sem aparência = erro (o painel deixa tentar de novo).
const r = $input.first().json || {};
let t = r.choices && r.choices[0] ? String(r.choices[0].message.content || '') : '';
t = t.replace(/^```(json)?/i, '').replace(/```\s*$/, '').trim();
let F = null, erro = '';
try { F = JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)); } catch (e) { erro = r.error ? 'A IA não respondeu agora. Tente de novo.' : 'A IA respondeu fora do formato. Tente de novo.'; }
if (F) {
  F.aparencia = String(F.aparencia || '').replace(/\s+/g, ' ').trim().slice(0, 700);
  if (!F.nome || F.aparencia.length < 20) { erro = 'A IA respondeu incompleto. Tente de novo.'; F = null; }
}
if (F) {
  const arr = v => Array.isArray(v) ? v.filter(Boolean) : [];
  ['bordoes', 'ideias_posts', 'nao_fazer'].forEach(k => F[k] = arr(F[k]).map(String).slice(0, 8));
  F.cores = arr(F.cores).filter(c => /^#[0-9a-fA-F]{6}$/.test(c && c.hex)).slice(0, 5);
}
return [{ json: { id: """ + CTX + r""".mascote_id, ficha: F ? JSON.stringify(F) : null, erro } }];""", [1320, -560])
gf = postgres(f, "🐘 Guarda a ficha (e põe as 3 opções na fila)", "SELECT msc_int_ficha($1::int, $2::jsonb, $3) AS r", "={{ [$json.id, $json.ficha, $json.erro] }}", [1540, -560])
f.cadeia(ja, ia, le, gf)

# ── 3. ⏰ fábrica ──
# minutos ímpares (as Figurinhas usam os pares): o gerador grátis aceita 1 imagem a cada 45 s por IP
ag = f.agenda("⏰ A cada 2 minutos (ímpares)", "1-59/2 * * * *", [-420, 220])
px = postgres(f, "🐘 Pega a próxima da fila", "SELECT msc_int_proxima() AS t", "", [-200, 220])
tem = f.se("🔀 Tem imagem na fila?", "={{ !!$json.t }}", [20, 220])
f.cadeia(ag, px, tem)
gera = f.http("🎨 Gerador desenha (Pollinations)",
              "=https://image.pollinations.ai/prompt/{{ encodeURIComponent($json.t.prompt) }}?model=flux&width={{ $json.t.largura }}&height={{ $json.t.altura }}&nologo=true&seed={{ $json.t.seed }}",
              [240, 200], formato="file", tempo=150000, nunca_erro=True, continua_no_erro=True)
f.liga(tem, gera, 0)
T = "$('🐘 Pega a próxima da fila').first().json.t"
orig = f.codigo("🧩 Guarda o original", r"""// imagem do gerador (JPG) → base64 do original (as poses também guardam o original, com fundo)
const it = $input.first();
let orig = '', erro = '';
try {
  if (!it.binary || !it.binary.data) throw new Error(String((it.json && it.json.error && (it.json.error.message || it.json.error)) || 'o gerador não devolveu imagem').slice(0, 200));
  const buf = await this.helpers.getBinaryDataBuffer(0, 'data');
  if (buf.length < 3000) throw new Error('o gerador devolveu: ' + buf.toString('utf8').slice(0, 160));
  orig = buf.toString('base64');
} catch (e) { erro = String(e.message || e).slice(0, 250); }
return [{ json: { orig, erro, recortar: """ + T + r""".recortar }, binary: it.binary }];""", [460, 200])
f.liga(gera, orig)
ok = switch(f, "🔀 Saiu? Recorta?", [("recortar", "={{ !$json.erro && $json.recortar }}"), ("com_fundo", "={{ !$json.erro && !$json.recortar }}")], [680, 200])
f.liga(orig, ok)
bmp = f.no("🖌️ Vira BMP (para o código ler)", "n8n-nodes-base.editImage", 1, {"operation": "resize", "width": 768, "height": 768, "resizeOption": "onlyIfLarger",
                                                                          "options": {"format": "bmp"}}, [900, 80], onError="continueRegularOutput")
f.liga(ok, bmp, 0)
rc = f.codigo("🧩 Tira o fundo e põe a borda", RECORTE + r"""
// pose: tira o fundo azul, borda branca fina, 768×768 transparente (sem frase)
const it = $input.first();
let erro = '';
try {
  if (!it.binary || !it.binary.data) throw new Error('não consegui abrir a imagem');
  const img = bmpLe(await this.helpers.getBinaryDataBuffer(0, 'data'));
  const r = recorta(img);
  if (r.cobre > 0.97 || r.cobre < 0.06) throw new Error('não consegui separar o mascote do fundo');
  const fig = monta(img, r, { tam: 768, margem: 24, raioBorda: 7 });
  const bin = await this.helpers.prepareBinaryData(pngGrava(fig.w, fig.h, fig.rgba), 'pose.png', 'image/png');
  return [{ json: { ok: true }, binary: { data: bin } }];
} catch (e) { erro = String(e.message || e).slice(0, 250); }
return [{ json: { ok: false, erro } }];""", [1120, 80])
f.liga(bmp, rc)
rok = f.se("🔀 Recortou?", "={{ $json.ok }}", [1340, 80])
f.liga(rc, rok)
cmp = f.no("🖌️ Comprime o PNG", "n8n-nodes-base.editImage", 1, {"operation": "resize", "width": 768, "height": 768, "resizeOption": "onlyIfLarger",
                                                             "options": {"format": "png", "fileName": "pose.png"}}, [1560, 40], onError="continueRegularOutput")
f.liga(rok, cmp, 0)
lp = f.codigo("🧩 Lê o PNG", r"""const it = $input.first();
let b = '';
try { b = it.binary && it.binary.data ? (await this.helpers.getBinaryDataBuffer(0, 'data')).toString('base64') : ''; } catch (e) {}
return [{ json: { img: b, mime: 'image/png', orig: $('🧩 Guarda o original').first().json.orig, erro: b ? '' : 'não consegui gravar o PNG' } }];""", [1780, 40])
f.liga(cmp, lp)
gok = postgres(f, "🐘 Guarda a imagem", "SELECT msc_int_resultado($1::int, $2, $3, $4, $5) AS r",
               "={{ [" + T + ".id, $json.img, $json.mime, $json.orig, $json.erro] }}", [2000, 200])
f.liga(lp, gok)
# arte com fundo: guarda o JPG do gerador como está
cf = f.codigo("🧩 Arte com fundo (JPG)", "return [{ json: { img: $json.orig, mime: 'image/jpeg', orig: '', erro: '' } }];", [1120, 300])
f.liga(ok, cf, 1)
f.liga(cf, gok)
fal = f.codigo("🧩 Motivo da falha", "return [{ json: { img: '', mime: '', orig: '', erro: $json.erro || 'não saiu' } }];", [1560, 300])
f.liga(ok, fal, 2)
f.liga(rok, fal, 1)
f.liga(fal, gok)

# ── imagens ──
wi = f.webhook("🔔 Imagem (GET)", "msc-img", [-420, 820])
li = postgres(f, "🐘 Lê a imagem", "SELECT mime, b64 FROM msc_img($1)",
              "={{ String($json.query.id || '').replace(/[^0-9a-f-]/g, '').slice(0, 36) || '0' }}", [-200, 820])
ex = f.se("🔀 Achou?", "={{ !!$json.b64 }}", [20, 820])
ar = f.no("🧩 Vira arquivo", "n8n-nodes-base.convertToFile", 1.1, {
    "operation": "toBinary", "sourceProperty": "b64", "binaryPropertyName": "data",
    "options": {"mimeType": "={{ $json.mime }}", "fileName": "={{ 'mascote.' + ($json.mime === 'image/png' ? 'png' : 'jpg') }}"}}, [240, 760])
ri = f.responde_arquivo("📤 Entrega a imagem", [460, 760], cache="public, max-age=86400")
nf = f.responde("📤 Sem imagem", "não encontrada", [240, 900], tipo="text/plain; charset=UTF-8", status=404)
f.cadeia(wi, li, ex)
f.liga(ex, ar, 0)
f.liga(ex, nf, 1)
f.liga(ar, ri)

grava(f, AQUI, "mascote.json")
