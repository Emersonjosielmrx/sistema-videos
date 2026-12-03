"""Troca o perfil ativo para <nome> pelo menu da foto (canto direito): 'Seu perfil' -> 'Ver todos os perfis' -> <nome>.
Função usada pelos scripts de foto/capa/postagem. Teste: python fb_entrar_como.py <conta> "<nome>" """
import sys, time
from pathlib import Path
LOG = Path(__file__).resolve().parent.parent / "logs"


def _vis(loc):
    for i in range(loc.count()):
        if loc.nth(i).is_visible():
            return loc.nth(i)
    return None


def entrar_como_cookie(ctx, page_id, nome=None):
    """20/11 (do navegador-sem-navegador): o Facebook decide quem age pelo cookie i_user = id da Página. Põe o cookie no
    Chrome e confere na home (USER_ID). Sem menu, sem clique (o menu era o passo que travava). True/False."""
    if not page_id:
        return False
    ctx.add_cookies([{"name": "i_user", "value": str(page_id), "domain": ".facebook.com", "path": "/",
                      "secure": True, "sameSite": "None"}])
    pg = ctx.new_page()
    try:
        pg.goto("https://www.facebook.com/", wait_until="domcontentloaded", timeout=90000)
        time.sleep(5)
        h = pg.content()
        ok = f'"USER_ID":"{page_id}"' in h or (nome and f"No que você está pensando, {nome}?" in pg.inner_text("body"))
        return bool(ok)
    except Exception as ex:
        # 23/11: o cookie JÁ foi posto; só a CONFERÊNCIA na home estourou o tempo (proxy lento). Antes caía no menu, que
        # também não abria, e a página era pulada. O composer do Business Suite abre pelo asset_id da Página e o
        # fb_reel_bs._so_facebook recusa se "Postar em" não for exatamente ela — então seguir é seguro.
        # FB_COOKIE_ESTRITO=1 volta ao antigo (só segue com a conferência).
        import os
        if os.environ.get("FB_COOKIE_ESTRITO") != "1" and "Timeout" in type(ex).__name__ + str(ex):
            print("   conferência do cookie estourou o tempo; sigo (o composer confere a Página)", flush=True)
            return True
        return False
    finally:
        pg.close()


def entrar_como(pg, nome):
    pg.goto("https://www.facebook.com/", wait_until="domcontentloaded", timeout=90000)
    time.sleep(8)
    pg.locator('[aria-label="Seu perfil"]').first.click()
    time.sleep(3)
    # 03/12: o menu já mostra os perfis mais usados; clicar em "Ver todos os perfis" ANTES abria um diálogo por cima e
    # o clique no nome caía na camada dele ("subtree intercepts pointer events") - nenhuma Página nova desde 25/11.
    # Agora: nome no menu = clica direto; senao abre "Ver todos" e procura o nome DENTRO do diálogo.
    alvo = _vis(pg.get_by_text(nome, exact=True))
    if not alvo:
        ver = _vis(pg.get_by_text("Ver todos os perfis", exact=False))
        if ver:
            ver.click(); time.sleep(3)
        dlg = pg.get_by_role("dialog")
        alvo = _vis(dlg.last.get_by_text(nome, exact=True)) if dlg.count() else None
        alvo = alvo or _vis(pg.get_by_text(nome, exact=True))
    if not alvo:
        pg.screenshot(path=str(LOG / "fb_entrar_como_falhou.png"))
        raise RuntimeError(f"perfil '{nome}' não está no menu")
    alvo.click()
    time.sleep(12)
    for nome_b in ("Usar Página", "Agora não"):
        u = _vis(pg.get_by_role("button", name=nome_b, exact=True))
        if u:
            u.click(); time.sleep(3)
    # confere: o menu "Seu perfil" agora mostra o nome
    pg.goto("https://www.facebook.com/", wait_until="domcontentloaded", timeout=90000)
    time.sleep(6)
    txt = pg.inner_text("body")
    # 03/12: no perfil pessoal o Facebook mostra só o 1º nome ("No que você está pensando, Mund?" para "Mund Solar II")
    primeiro = nome.split()[0]
    ok = (f"No que você está pensando, {nome}?" in txt or f"No que você está pensando, {primeiro}?" in txt
          or _vis(pg.locator(f'[aria-label="{nome}"]')) is not None)
    return ok


if __name__ == "__main__":
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    from playwright.sync_api import sync_playwright
    import fb_contas
    porta, proc = fb_contas.abrir(sys.argv[1])
    try:
        with sync_playwright() as p:
            pg = p.chromium.connect_over_cdp(f"http://127.0.0.1:{porta}").contexts[0].new_page()
            pg.set_viewport_size({"width": 1366, "height": 900})
            print("entrou como", sys.argv[2], "->", entrar_como(pg, sys.argv[2]))
            pg.screenshot(path=str(LOG / "fb_entrar_como.png"))
            pg.close()
    finally:
        fb_contas.fechar(proc)
