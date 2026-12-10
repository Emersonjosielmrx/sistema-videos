"""Um passo na aba de autorização do rclone no Chrome da 2032 já aberto (CDP 9717). Uso:
  python drive_2032_passo.py ver                 -> só mostra a tela
  python drive_2032_passo.py ir                  -> leva a aba ao link local atual do rclone (rclone_url.txt)
  python drive_2032_passo.py clicar "<texto>"    -> clica no botão/link visível com esse texto e mostra a tela seguinte
Nunca digita senha (a senha é a dona quem põe). Print em D:\\logins-google\\drive_2032.png."""
import sys, time
from playwright.sync_api import sync_playwright

acao = sys.argv[1]
alvo = sys.argv[2] if len(sys.argv) > 2 else ""
with sync_playwright() as p:
    br = p.chromium.connect_over_cdp("http://127.0.0.1:9717")
    ctx = br.contexts[0]
    pgs = [x for x in ctx.pages if "accounts.google.com" in x.url or "127.0.0.1:53682" in x.url]
    pg = pgs[-1] if pgs else ctx.pages[-1]
    pg.bring_to_front()
    if acao == "ir":
        url = open(r"C:\Users\Haylla\AppData\Local\Temp\rclone_url.txt", encoding="ascii").read().strip()
        pg.goto(url, wait_until="domcontentloaded", timeout=60000)
        time.sleep(6)
    elif acao == "clicar":
        loc = pg.get_by_role("button", name=alvo).or_(pg.get_by_role("link", name=alvo)).or_(pg.get_by_text(alvo, exact=True))
        loc.first.click(timeout=15000)
        print("clicado:", alvo)
        time.sleep(6)
    print("URL:", pg.url[:160])
    print("TITULO:", pg.title())
    print("TEXTO:", pg.inner_text("body")[:1800].replace("\n", " | "))
    print("BOTOES:", [b.inner_text()[:50] for b in pg.query_selector_all("button, [role=button], [role=link]") if b.is_visible()][:30])
    pg.screenshot(path=r"D:\logins-google\drive_2032.png")
