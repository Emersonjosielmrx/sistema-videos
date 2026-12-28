# -*- coding: utf-8 -*-
"""Mercado Livre para as buscas do olx_buscas que têm "ml": true (28/12/2026, pedido da dona: PS4 até R$ 800 com frete).

Só leitura e aviso no Telegram. Usa o Chrome da OLX (olx_chat.navegador), porque o ML bloqueia acesso sem navegador.
Roda na mesma thread do chat, então os dois nunca disputam o Chrome. Campos da busca: ml, ml_termo, ml_tem (regex do título).
"""
import re, time
from datetime import datetime

import olx_buscas as o

VISTOS_ML = o.BASE / "estado" / "vistos_ml.json"
ESTADO_ML = o.BASE / "estado" / "ml_estado.json"

JS_LISTA = r"""() => Array.from(document.querySelectorAll('.poly-card')).map(e => {
  const t = e.querySelector('.poly-component__title');
  const c = e.querySelector('.poly-price__current .andes-money-amount__fraction');
  return {t: t && t.innerText, href: t && t.href, p: c ? parseInt(c.innerText.replace(/\./g, '')) : null, txt: e.innerText};
})"""
JS_ITEM = r"""() => {
  const um = s => { const e = document.querySelector(s); return e ? e.innerText.trim() : ''; };
  const c = document.querySelector('.ui-pdp-price__second-line .andes-money-amount__fraction');
  const f = document.querySelector('.ui-pdp-gallery img');
  return {titulo: um('h1'), sub: um('.ui-pdp-subtitle'), desc: um('.ui-pdp-description__content'),
          specs: um('.ui-vpp-highlighted-specs').slice(0, 800), foto: f ? f.src : null,
          preco: c ? parseInt(c.innerText.replace(/\./g, '')) : null,
          envio: Array.from(document.querySelectorAll('.ui-pdp-shipping, .ui-pdp-media__title, .ui-pdp-color--GREEN'))
                   .map(e => e.innerText.replace(/\s+/g, ' ')).filter(t => /cheg|frete|envio|receb|retir/i.test(t))};
}"""


def ler_frete(envio, cartao_gratis):
    """0 = grátis; número = valor mostrado; None = a página não disse (o total usa a estimativa)."""
    for t in envio:
        if re.search(r"gr[aá]tis", t, re.I):
            return 0.0
        m = re.search(r"R\$\s*([\d.]+)(?:\s*,\s*(\d{2}))?", t)
        if m:
            return float(m.group(1).replace(".", "") + "." + (m.group(2) or "00"))
    return 0.0 if cartao_gratis else None


def rodar(pg, b, ja, avisar=True, mostrar=False):
    termo = re.sub(r"\s+", "-", (b.get("ml_termo") or b.get("termo") or b["nome"]).strip())
    cands = {}
    for sufixo in ("usado/", ""):
        pg.goto(f"https://lista.mercadolivre.com.br/{'games/consoles/' + sufixo if b.get('ml_consoles') else ''}{termo}"
                f"_OrderId_PRICE_PriceRange_{int(b.get('min') or 1)}-{int(b['max'])}_NoIndex_True",
                wait_until="domcontentloaded", timeout=60000)
        pg.wait_for_timeout(5000)
        for _ in range(4):
            pg.mouse.wheel(0, 3000)
            pg.wait_for_timeout(600)
        cartoes = pg.evaluate(JS_LISTA)
        if not cartoes and not re.search(r"n[ãa]o h[áa] an[úu]ncios|n[ãa]o encontramos", pg.inner_text("body"), re.I):
            raise RuntimeError(f"Mercado Livre sem anúncios na tela: {pg.title()[:60]}")
        for x in cartoes:
            m = re.search(r"MLBU?-?(\d+)", x["href"] or "")
            if not m or "click1." in x["href"] or not x["t"] or not x["p"] or x["p"] > int(b["max"]):
                continue
            if "Internacional" in x["txt"] or (b.get("ml_tem") and not re.search(b["ml_tem"], x["t"], re.I)):
                continue
            cands[m.group(1)] = {"listId": m.group(1), "subject": x["t"], "p": x["p"], "priceValue": f"R$ {x['p']}",
                                 "url": x["href"].split("#")[0].split("?")[0], "location": "Mercado Livre",
                                 "site": "Mercado Livre", "gratis": bool(re.search(r"gr[áa]tis", x["txt"], re.I))}
    novos = [a for k, a in cands.items() if (ja.get(k) or {}).get("preco") != a["p"]]
    manter = o.triagem(novos, b)
    avisados = 0
    for a in novos:
        k, antigo = a["listId"], ja.get(a["listId"]) or {}
        if k not in manter:
            ja[k] = {"preco": a["p"], "v": "triagem", "tit": a["subject"][:60]}
            if mostrar:
                print(f"  ML corta R$ {a['p']} {a['subject'][:70]}", flush=True)
            continue
        pg.goto(a["url"], wait_until="domcontentloaded", timeout=60000)
        pg.wait_for_timeout(4000)
        i = pg.evaluate(JS_ITEM)
        if not i["titulo"]:
            continue  # página não carregou: tenta na próxima volta
        det = {"props": {"Condição": i["sub"], "Destaques": i["specs"]}, "descricao": i["desc"] or i["titulo"],
               "fotos": [i["foto"]] if i["foto"] else [], "frete": ler_frete(i["envio"], a["gratis"])}
        if i["preco"]:
            a["priceValue"] = f"R$ {i['preco']}"
        v = o.julgar(a, b, det)
        if v is None:
            continue  # IA fora: tenta na próxima volta
        pr = v.get("preco_real") if isinstance(v.get("preco_real"), (int, float)) else (i["preco"] or a["p"])
        v["frete"], v["total"] = det["frete"], o.total(pr, det)
        ok = o.aprovado(v, b) and v["total"] <= o.teto(b, v)
        if mostrar:
            print(f"  ML {'AVISA' if ok else 'pula '} R$ {a['p']} total {v['total']:.0f} teto {o.teto(b, v)} {a['subject'][:60]} | "
                  f"{v.get('motivo')} | envio {i['envio'][:3]}", flush=True)
        if ok and avisar and not (antigo.get("ok") and (antigo.get("preco") or 0) <= a["p"]):
            mid = o.mandar(o.texto_anuncio(a, b, det, v), (det["fotos"] or [None])[0])
            if not mid:
                continue  # Telegram falhou: não marca como visto
            o.registrar_aviso(mid, b, a, v)
            avisados += 1
        ja[k] = {"preco": a["p"], "v": v["estado"], "ok": ok, "tit": a["subject"][:60]}
    o.log(f"[{b['nome']}] ML ok: {len(cands)} na faixa, {len(novos)} novos, {avisados} avisados")
    return avisados


def ciclo():
    """Chamado a cada volta do laço do chat; só trabalha de ml_intervalo_min em ml_intervalo_min."""
    buscas = [b for b in o.ler(o.BUSCAS, []) if b.get("ativa", True) and b.get("ml")]
    est = o.ler(ESTADO_ML, {})
    if not buscas or time.time() - est.get("ultima", 0) < int(o.cfg().get("ml_intervalo_min", 60)) * 60:
        return
    import olx_chat
    vistos = o.ler(VISTOS_ML, {})
    try:
        with olx_chat.navegador() as pg:
            for b in buscas:
                try:
                    rodar(pg, b, vistos.setdefault(str(b["id"]), {}))
                finally:
                    o.gravar(VISTOS_ML, vistos)
        est = {"ultima": time.time(), "quando": datetime.now().strftime("%d/%m %H:%M"), "falhas": 0}
    except Exception as e:
        est["falhas"] = est.get("falhas", 0) + 1
        o.log(f"ML falhou ({est['falhas']}): {str(e)[:150]}")
        if est["falhas"] == 6:
            o.mandar("⚠️ A busca no Mercado Livre falhou 6 vezes seguidas. A da OLX continua. Veja estado\\olx.log")
    o.gravar(ESTADO_ML, est)