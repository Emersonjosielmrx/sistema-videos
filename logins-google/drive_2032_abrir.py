"""10/12 (dona: "reconectar o drive pela conta 2032"): abre a 2032 no cofre (porta CDP 9717, sessão interativa) e
leva a aba ao link local do `rclone authorize` (http://127.0.0.1:53682/auth?state=...). NÃO clica em nada: só mostra
a tela (texto, botões, print) para decidir o próximo passo. O Chrome fica aberto (o passo seguinte usa a mesma porta).
A 2032 não é conta do Kaggle (cofre.saida_kaggle = None): sai pela internet de casa, como no uso diário dela."""
import sys, time
sys.path.insert(0, r"D:\logins-google")
import cofre
from playwright.sync_api import sync_playwright

URL = open(r"C:\Users\Haylla\AppData\Local\Temp\rclone_url.txt", encoding="ascii").read().strip()
assert URL.startswith("http://127.0.0.1:53682/auth?state="), "link do rclone ausente"
assert cofre.saida_kaggle("emersonjosiel2032@gmail.com") is None, "2032 virou conta do Kaggle: parar"
porta, proc = cofre.abrir("emersonjosiel2032", "about:blank", visivel=True)
print("aberto porta", porta, "(proc novo)" if proc else "(já estava aberto)")
with sync_playwright() as p:
    br = p.chromium.connect_over_cdp(f"http://127.0.0.1:{porta}")
    ctx = br.contexts[0]
    pg = ctx.new_page()
    pg.goto(URL, wait_until="domcontentloaded", timeout=60000)
    for _ in range(20):
        if "accounts.google.com" in pg.url:
            break
        time.sleep(1)
    time.sleep(4)
    print("URL:", pg.url[:160])
    print("TITULO:", pg.title())
    print("TEXTO:", pg.inner_text("body")[:1500].replace("\n", " | "))
    print("BOTOES:", [b.inner_text()[:50] for b in pg.query_selector_all("button, [role=button], [role=link]") if b.is_visible()][:30])
    pg.screenshot(path=r"D:\logins-google\drive_2032.png")
    print("print: D:\\logins-google\\drive_2032.png")
