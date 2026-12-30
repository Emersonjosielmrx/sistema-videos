# -*- coding: utf-8 -*-
"""Teste no ar, como uma pessoa usaria: conta, exemplo (voz de IA), roteiro, prévia, edição, MP4, reabrir. Nada é postado."""
import json
import random
import sys
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

A = Path(__file__).parent
S = A / "saida"
S.mkdir(exist_ok=True)
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
HOST = sys.argv[1] if len(sys.argv) > 1 else "webhookn8n6"
B = f"https://{HOST}.inovareinteligenciaartificial.com/webhook/v3d-painel"
t0 = time.time()
diz = lambda *a: print(f"[{time.time() - t0:5.0f}s]", *a, flush=True)  # noqa: E731
senha = "t" + str(random.randrange(10**9, 10**10))
erros = []
with sync_playwright() as pw:
    nav = pw.chromium.launch(executable_path=r"C:\Program Files\Google\Chrome\Application\chrome.exe", headless=True,
                             args=["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist", "--autoplay-policy=no-user-gesture-required"])
    pg = nav.new_page(viewport={"width": 1366, "height": 900}, accept_downloads=True)
    pg.on("console", lambda m: erros.append(m.text[:300]) if m.type == "error" else None)
    pg.on("response", lambda r: erros.append(f"{r.status} {r.url[:150]}") if r.status >= 400 else None)
    pg.on("pageerror", lambda e: erros.append("PAGINA " + str(e)[:400]))
    toast = lambda: pg.evaluate("[...document.querySelectorAll('.toast')].map(x=>x.textContent).join('|')")  # noqa: E731
    try:
        pg.goto(B, timeout=60000)
        pg.fill("#l-a", "Teste Video 3D")
        pg.fill("#l-b", senha)
        pg.click("#l-ok")
        pg.wait_for_selector("#cod-conta", timeout=30000)
        diz("conta", pg.inner_text("#cod-conta"))
        pg.click("[data-fechar]")
        pg.reload()
        pg.wait_for_selector("#exemplo", timeout=40000)
        diz("F5 manteve a sessão")
        pg.click("#exemplo")
        pg.wait_for_selector(".arq", timeout=150000)
        diz("exemplo carregado:", pg.inner_text(".arq").replace("\n", " "))
        pg.screenshot(path=str(S / "p1.png"))
        pg.click("#criar")
        pg.wait_for_selector("#partes .parte", timeout=520000)
        diz("roteiro pronto")
        pg.wait_for_function("MONTADO && !OCUPADO", timeout=90000)
        P = pg.evaluate("({titulo:P.titulo,desc:P.descricao,tags:P.hashtags,avisos:P.avisos,elenco:P.elenco,frases:P.frases.map(f=>[f.i,f.f,f.t]),partes:P.partes,dur:MONTADO.duracao,pico:MONTADO.audio.reduce((a,b)=>Math.max(a,Math.abs(b)),0)})")
        print(json.dumps(P, ensure_ascii=False, indent=1))
        pg.wait_for_timeout(800)
        pg.screenshot(path=str(S / "p2.png"), full_page=True)
        # editar: troca o objeto, atualiza e toca
        pg.select_option(".parte >> nth=0 >> [data-c=objeto]", "cachorro")
        pg.click("#atualiza")
        pg.wait_for_function("!SUJO && !OCUPADO", timeout=60000)
        t1 = pg.evaluate("TEMPO")
        pg.click("#toca")
        pg.wait_for_timeout(2500)
        diz("tocou:", t1, "->", pg.evaluate("TEMPO"))
        pg.click("#toca")
        with pg.expect_download(timeout=200000) as d:
            pg.click("#baixar")
        d.value.save_as(str(S / "real.mp4"))
        diz("baixou:", d.value.suggested_filename, (S / "real.mp4").stat().st_size, "| aviso:", toast())
        pg.wait_for_function("!OCUPADO", timeout=30000)
        pg.click("[data-aba=videos]")
        pg.wait_for_selector(".proj", timeout=30000)
        pg.wait_for_timeout(1200)
        diz("lista:", pg.inner_text(".proj").replace("\n", " "))
        pg.click(".proj")
        pg.wait_for_selector("#de-novo", timeout=40000)
        diz("reabriu e pediu os áudios de novo; objeto salvo:", pg.evaluate("P.partes[0].cena.objeto"))
        pg.set_viewport_size({"width": 390, "height": 844})
        pg.wait_for_timeout(500)
        pg.screenshot(path=str(S / "p3.png"))
        diz("celular: sobra para o lado =", pg.evaluate("document.documentElement.scrollWidth - innerWidth"))
        diz("PASSOU")
    except Exception as e:  # noqa: BLE001
        diz("PAROU:", str(e)[:700], "| toast:", toast())
        pg.screenshot(path=str(S / "falha.png"))
    print("erros do navegador:", erros[:8])
    nav.close()
