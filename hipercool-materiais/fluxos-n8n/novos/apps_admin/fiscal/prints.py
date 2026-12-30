# -*- coding: utf-8 -*-
"""Teste de ponta a ponta no navegador, no ar: conta de teste, ZIP, revisão, link do cliente, apuração, simulador, celular. Apaga a conta no fim."""
import io
import subprocess
import sys
import time
import zipfile
from pathlib import Path

from playwright.sync_api import sync_playwright

import teste as T

A = Path(__file__).parent
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
B = "https://n8n6.inovareinteligenciaartificial.com/webhook/"
SAI = A / "prints"
SAI.mkdir(exist_ok=True)
MAIL = f"teste-af-{int(time.time())}@teste.local"
erros = []
LOG = []

z = io.BytesIO()
with zipfile.ZipFile(z, "w", zipfile.ZIP_DEFLATED) as f:
    f.writestr("dez/nota1.xml", T.nfe(1))
    f.writestr("dez/nota2.xml", T.nfe(2, grupo=False))
    f.writestr("dez/cte.xml", T.CTE)
    f.writestr("dez/a_cancela.xml", T.canc(T.chave(3)))
    f.writestr("dez/nota3.xml", T.nfe(3))
    f.writestr("dez/leia.txt", "x")
    f.writestr("dez/estranho.xml", "<a>1</a>")
ZIP = {"name": "notas.zip", "mimeType": "application/zip", "buffer": z.getvalue()}


def ok(c, nome, extra=""):
    print("ok ·" if c else "FALHOU ·", nome, "" if c else extra)
    if not c:
        erros.append(nome)


try:
    with sync_playwright() as p:
        nav = p.chromium.launch(executable_path=r"C:\Program Files\Google\Chrome\Application\chrome.exe", headless=True)
        ctx = nav.new_context(viewport={"width": 1440, "height": 900}, accept_downloads=True)
        ctx.set_default_timeout(30000)
        pg = ctx.new_page()
        pg.on("pageerror", lambda e: erros.append(f"JS: {e}"))
        t0 = time.time()
        pg.on("request", lambda r: r.method == "POST" and LOG.append(f"{time.time()-t0:.1f} > {(r.post_data or '')[:60]}"))
        pg.on("requestfinished", lambda r: r.method == "POST" and LOG.append(f"{time.time()-t0:.1f} < {(r.post_data or '')[:60]}"))
        pg.on("requestfailed", lambda r: LOG.append(f"{time.time()-t0:.1f} X {r.url[:60]} {r.failure}"))
        foto = lambda n: pg.screenshot(path=str(SAI / f"{n}.png"), full_page=True)  # noqa: E731

        def quieto():
            pg.wait_for_timeout(500)
            for _ in range(150):
                n = sum(" > " in x for x in LOG) - sum(" < " in x for x in LOG)
                if n <= 0:
                    break
                pg.wait_for_timeout(200)
            pg.wait_for_timeout(200)
        aba = lambda a: (pg.click(f'[data-aba="{a}"]'), quieto())  # noqa: E731

        pg.goto(B + "af-painel")
        pg.click("#criar")
        for k, v in (("nm", "Contábil Teste"), ("rp", "Ana Teste"), ("em", MAIL), ("sn", "segredo12")):
            pg.fill("#" + k, v)
        pg.click("#entrar")
        pg.wait_for_selector("#exe")
        foto("01_vazio")
        pg.click("#exe")
        pg.wait_for_selector("#lim")
        foto("02_inicio")
        aba("apuracao")
        ok("102" in pg.inner_text("#tela") and "302" in pg.inner_text("#tela"), "apuração aponta as notas 102 e 302")
        foto("03_apuracao")
        pg.reload()
        pg.wait_for_selector("#a4")
        ok(True, "F5 mantém a sessão e a aba")

        aba("clientes")
        for cn, no in ((T.E, "Vende SA"), (T.C, "Compra Cia")):
            pg.click("#novo")
            pg.fill("#c1", cn)
            pg.fill("#c2", no)
            pg.select_option("#c3", "presumido")
            pg.click("#c6")
            pg.wait_for_selector(".modal", state="detached")
            quieto()
        foto("04_clientes")
        aba("notas")
        pg.set_input_files("#arq", ZIP)
        pg.wait_for_selector("#ret .nota")
        t = pg.inner_text("#ret")
        ok("4 nota(s) recebida(s), 1 para revisar, 1 cancelamento(s)" in t and "estranho.xml" in t, "ZIP lido no navegador", t)
        quieto()
        foto("05_notas")
        with pg.expect_download() as d:
            pg.click("#csv")
        ok(Path(d.value.path()).read_text(encoding="utf-8-sig").count("\n") > 5, "planilha baixada")
        muitos = [{"name": f"m{i}.xml", "mimeType": "text/xml", "buffer": T.nfe(1000 + i).encode()} for i in range(200)]
        ini = time.time()
        pg.set_input_files("#arq", muitos)
        pg.wait_for_function("document.querySelector('#ret').innerText.includes('200 nota(s) recebida(s)')", timeout=90000)
        ok(True, f"200 notas de uma vez em {time.time() - ini:.0f} s")
        pg.select_option("#f2", "suspeita")
        quieto()
        pg.fill("#f0", T.chave(2)[-12:])
        quieto()
        pg.click("[data-n]")
        pg.wait_for_selector("#nr")
        pg.click("#ne")
        pg.wait_for_selector("#nex .nota", timeout=90000)
        ok(len(pg.inner_text("#nex .nota")) > 60, "IA explica a nota", pg.inner_text("#nex"))
        print(pg.inner_text("#nex .nota"))
        foto("06_detalhe")
        pg.fill("#rv", "conferido")
        pg.click("#nr")
        pg.wait_for_selector(".modal", state="detached")
        quieto()
        pg.select_option("#f2", "revisada")
        quieto()
        ok(pg.locator("[data-n]").count() == 1, "nota revisada")

        aba("clientes")
        pg.locator("tr", has_text="Vende SA").locator("[data-lk]").click()
        pg.wait_for_selector("#lu")
        link = pg.input_value("#lu")
        cel = nav.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True).new_page()
        cel.set_default_timeout(30000)
        cel.on("pageerror", lambda e: erros.append(f"JS celular: {e}"))
        cel.goto(link)
        cel.wait_for_selector("#zona")
        cel.set_input_files("#arq", [{"name": "n60.xml", "mimeType": "text/xml", "buffer": T.nfe(60).encode()}, {"name": "n1.xml", "mimeType": "text/xml", "buffer": T.nfe(1).encode()}])
        cel.wait_for_selector("#ret .nota")
        ok("1 nota(s) recebida(s), 1 já" in cel.inner_text("#ret"), "cliente envia pelo link", cel.inner_text("#ret"))
        cel.screenshot(path=str(SAI / "07_envio_cel.png"))
        pg.mouse.click(5, 5)

        aba("simulador")
        for k, v in (("s3", "1.000.000"), ("s4", "200.000"), ("s5", "300000")):
            pg.fill("#" + k, v)
        pg.select_option("#s2", "III")
        pg.click("#s9")
        pg.wait_for_selector("#res .g3")
        ok("124.360,00" in pg.inner_text("#res"), "simulador entende 1.000.000", pg.inner_text("#res")[:200])
        foto("08_simulador")
        aba("relatorios")
        pg.click("#ger")
        pg.wait_for_selector("[data-im]")
        foto("09_relatorios")
        aba("assistente")
        for i in (1, 3):
            pg.locator("[data-px]").nth(i).click()
            pg.wait_for_function(f"document.querySelectorAll('#conv .card').length === {(i + 1) // 2}", timeout=90000)
            pg.wait_for_timeout(400)
            print("IA:", pg.inner_text("#conv .card >> nth=0"))
        tudo = [x for x in pg.locator("#conv .nota").all_inner_texts()]
        ok(len(tudo) == 2 and all(len(x) > 60 and "[object" not in x and "não invente" not in x.lower() for x in tudo), "respostas da IA legíveis", str(tudo))
        ok("março" in pg.inner_text("#conv") or "01/03/2027" in pg.inner_text("#conv"), "assistente responde a data certa")
        foto("12_assistente")
        aba("conta")
        foto("10_conta")
        pg.set_viewport_size({"width": 390, "height": 844})
        pg.click("#abre-menu")
        pg.wait_for_timeout(400)
        pg.click('[data-aba="inicio"]')
        quieto()
        pg.screenshot(path=str(SAI / "11_inicio_cel.png"))
        ok(pg.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), "celular sem rolagem lateral")
        # atalho antigo das notas
        n = ctx.new_page()
        n.set_default_timeout(30000)
        n.goto(B + "af-notas-view")
        n.wait_for_selector("#em")
        n.fill("#em", MAIL)
        n.fill("#sn", "segredo12")
        n.click("#entrar")
        n.wait_for_selector("#zona")
        ok(True, "link antigo de notas abre na aba Notas")
        nav.close()
except Exception as e:
    erros.append(f"PAROU: {e}"[:900])
finally:
    sql = (f"DO $$ DECLARE i int; x text; BEGIN SELECT id INTO STRICT i FROM af_escritorios WHERE email = '{MAIL}'; "
           "FOREACH x IN ARRAY ARRAY['af_sessoes','af_cancelamentos','af_documentos','af_apuracoes','af_divergencias','af_relatorios','af_simulacoes','af_alertas','af_clientes'] LOOP "
           "EXECUTE format('DELETE FROM %I WHERE escritorio_id = $1', x) USING i; END LOOP; DELETE FROM af_escritorios WHERE id = i; END $$; SELECT id, nome FROM af_escritorios;")
    r = subprocess.run([sys.executable, str(A.parent / "_ferr" / "sql.py"), "consulta", sql], capture_output=True, timeout=60)
    print("limpeza da conta de teste:", r.stdout.decode("utf-8", "replace")[-400:])
if erros:
    print("LOG\n" + "\n".join(LOG[-20:]))
print("\nTUDO OK" if not erros else "\nPROBLEMAS:\n" + "\n".join(erros))
