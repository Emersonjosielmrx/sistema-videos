# -*- coding: utf-8 -*-
"""Peças dos fluxos novos com visual Hermes (Proposta, Sorteio, Figurinhas, Mascote, Salão/Barbearia).
Reaproveita gera_base (Postgres, IA, switch...) e troca só as páginas: hermes.css + hermes.js."""
import json
import sys
from pathlib import Path

AQUI = Path(__file__).parent
sys.path.insert(0, str(AQUI))
from gera_base import Fluxo, postgres, ia_http, para_arquivo, switch, grava, IP, PG, ROTEADOR  # noqa: E402,F401

PUBLICO = "https://webhookn8n6.inovareinteligenciaartificial.com"
OFICINA = "http://video-oficina:8000/videos/api"
SVG_OK = ('<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" '
          'stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>')


def pagina(arquivo, cor="#10b981", **troca):
    """HTML da página com o CSS e o JS do visual Hermes. Vai direto no 📤 (resposta rápida, sem Code)."""
    t = Path(arquivo).read_text(encoding="utf-8")
    css = (AQUI / "hermes.css").read_text(encoding="utf-8").replace("__COR__", cor)
    t = t.replace("__CSS__", css).replace("__BASE__", (AQUI / "hermes.js").read_text(encoding="utf-8"))
    troca.setdefault("IC_OK", SVG_OK)
    for k, v in troca.items():
        t = t.replace(f"__{k}__", v)
    assert "{{" not in t, f"{arquivo}: tem '{{{{' (o n8n tentaria avaliar)"
    resto = [m for m in ("__CSS__", "__BASE__") if m in t]
    assert not resto, f"{arquivo}: marcador sem troca {resto}"
    return t


def chat(sistema, usuario_expr, modelo="antigravity/gemini-3-flash", tokens=1500, temp=0.4):
    """Corpo do pedido ao roteador (formato OpenAI). As chaves do texto do sistema viram \\u007b/\\u007d (o n8n não confunde com {{ }})."""
    s = json.dumps(sistema, ensure_ascii=False).replace("{", "\\u007b").replace("}", "\\u007d")
    return ("={{ JSON.stringify({ model: '" + modelo + "', max_tokens: " + str(tokens) + ", temperature: " + str(temp) +
            ", messages: [{ role: 'system', content: " + s + " }, { role: 'user', content: " + usuario_expr + " }] }) }}")


def oficina(f, nome, rota, corpo_expr, pos, tempo=240000):
    """Chama a oficina (render de PDF/PNG, guardar imagens). Nunca derruba o fluxo: o erro volta no item."""
    return f.http(nome, f"{OFICINA}/{rota}", pos, metodo="POST", corpo_json=corpo_expr, tempo=tempo,
                  nunca_erro=True, continua_no_erro=True)


def paginas(f, lista, x=-420, y0=-440, passo=170, cor="#10b981", pasta=None):
    """lista = [(nome, caminho, arquivo.html)] → um 🔔 + 📤 por página."""
    for i, (nome, caminho, arq) in enumerate(lista):
        y = y0 + i * passo
        w = f.webhook(f"🔔 {nome}", caminho, [x, y])
        r = f.responde(f"📤 {nome}", pagina(Path(pasta) / arq, cor=cor), [x + 240, y])
        f.liga(w, r)


def imagem(f, caminho, funcao_sql, pos):
    """🔔 GET ?id= → 🐘 lê (mime, b64) → arquivo com cache de 1 dia (ou 404)."""
    x, y = pos
    wi = f.webhook("🔔 Imagem (GET)", caminho, [x, y])
    li = postgres(f, "🐘 Lê a imagem", f"SELECT mime, b64 FROM {funcao_sql}($1)",
                  "={{ String($json.query.id || '').replace(/[^0-9a-f-]/g, '').slice(0, 36) || '0' }}", [x + 220, y])
    ex = f.se("🔀 Achou?", "={{ !!$json.b64 }}", [x + 420, y])
    ar = para_arquivo(f, "🧩 Vira arquivo", "b64", "={{ $json.mime }}", [x + 620, y - 60])
    ri = f.responde_arquivo("📤 Entrega a imagem", [x + 820, y - 60])
    nf = f.responde("📤 Sem imagem", "não encontrada", [x + 620, y + 80], tipo="text/plain; charset=UTF-8", status=404)
    f.cadeia(wi, li, ex)
    f.liga(ex, ar, 0)
    f.liga(ex, nf, 1)
    f.liga(ar, ri)
