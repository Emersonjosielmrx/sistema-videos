import sys
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
with sync_playwright() as p:
    nav = p.chromium.launch(executable_path=r"C:\Program Files\Google\Chrome\Application\chrome.exe", headless=True)
    pg = nav.new_page()
    pg.on("pageerror", lambda e: print("JS", e))
    pg.on("console", lambda m: print("console", m.type, m.text[:300]))
    pg.on("requestfailed", lambda r: print("falhou", r.url[:120], r.failure))
    r = pg.goto("https://n8n6.inovareinteligenciaartificial.com/webhook/af-painel")
    print(r.status, len(r.text()), r.headers.get("content-security-policy", "")[:60])
    pg.wait_for_timeout(5000)
    print("URL", pg.url, "| corpo:", pg.inner_text("body")[:400])
    print(pg.evaluate("document.querySelector('#app') && document.querySelector('#app').innerHTML.slice(0,600)"))
    nav.close()
