import sys
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
JS = """() => { const r = {}; const t = (k, f) => { try { r[k] = f(); } catch (e) { r[k] = 'ERRO ' + e.name; } };
 t('state', () => JSON.stringify(history.state)); t('name', () => window.name); t('hash', () => location.hash); t('origin', () => self.origin); t('ls', () => localStorage.length); t('cookie', () => document.cookie); return r; }"""
with sync_playwright() as p:
    nav = p.chromium.launch(executable_path=r"C:\Program Files\Google\Chrome\Application\chrome.exe", headless=True)
    pg = nav.new_page()
    pg.goto("https://n8n6.inovareinteligenciaartificial.com/webhook/af-painel")
    pg.wait_for_selector("#em")
    print("antes ", pg.evaluate(JS))
    print("grava ", pg.evaluate("""() => { const r = []; try { history.replaceState({ probe: 1 }, ''); r.push('state ok'); } catch (e) { r.push('state ' + e.message); }
      window.name = 'probe2'; return r.concat(JSON.stringify(history.state)); }"""))
    pg.reload(); pg.wait_for_selector("#em")
    print("F5    ", pg.evaluate(JS))
    pg.evaluate("() => { location.hash = 'x=probe3'; }")
    pg.reload(); pg.wait_for_selector("#em")
    print("F5 #  ", pg.evaluate(JS))
    nav.close()
