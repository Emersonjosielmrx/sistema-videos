"""Posta Reel numa Página do Facebook pelo Meta Business Suite (business.facebook.com/latest/reels_composer).
20/11/2026 — o facebook_cdp_poster (botão 'Criar reel' da página) parou: o layout novo não tem mais o botão.

Regras:
  - Só o FACEBOOK fica marcado em "Postar em" (o Instagram ligado à página é DESMARCADO; ele tem postador próprio).
  - Grupos nunca são marcados.
  - O Chrome tem que já estar aberto na saída da conta (fb_contas.abrir confere isso).
  - Confirma a postagem no fim (tela "Compartilhar"/sucesso) e devolve (ok, motivo).

Uso direto:  python fb_reel_bs.py <conta> <asset_id_da_pagina> <video.mp4> "<texto>"
"""
import sys, time
from pathlib import Path

LOG = Path(__file__).resolve().parent.parent / "logs"
COMPOSER = "https://business.facebook.com/latest/reels_composer?asset_id={}"


def _foto(pg, caminho):
    """24/11: o print é só conferência — com o PC1 lento ele estourava 30 s e derrubava o post (vídeo já enviado)."""
    try:
        pg.screenshot(path=caminho, timeout=15000)
    except Exception:  # noqa: BLE001
        pass


def _fechar_avisos(pg):
    for _ in range(3):
        pg.keyboard.press("Escape")
        time.sleep(0.8)
        for e in pg.query_selector_all('[aria-label="Fechar"], [aria-label="Close"]'):
            try:
                if e.is_visible():
                    e.click(); time.sleep(0.8)
            except Exception:
                pass


def _botao(pg, *nomes):
    """Botão visível com o nome. Com vários (20/11: a setinha das miniaturas também se chama 'Avançar'), fica com o
    MAIOR/mais embaixo — o do rodapé."""
    for n in nomes:
        loc = pg.get_by_role("button", name=n, exact=True)
        vis = []
        for i in range(loc.count()):
            el = loc.nth(i)
            try:  # 22/11: com o PC1 pesado is_visible/bounding_box estouravam 30 s e derrubavam a página inteira
                if not el.is_visible():
                    continue
                try:
                    bb = el.bounding_box(timeout=8000) or {"width": 0, "y": 0}
                except Exception:
                    bb = {"width": 0, "y": 0}
                vis.append((bb["width"] >= 60, bb["y"], el))
            except Exception:
                continue
        if vis:
            return max(vis, key=lambda t: (t[0], t[1]))[2]
    return None


def _so_facebook(pg, nome_pagina):
    """Abre 'Postar em' e deixa marcado só a página do Facebook (desmarca Instagram e grupos)."""
    caixa = pg.locator("text=Postar em").locator("xpath=following::div[@role='combobox' or @aria-haspopup][1]").first
    if not caixa.count():
        caixa = pg.locator("div[role=combobox]").first
    # 20/11: às vezes um aviso cobre a caixa e o clique estoura; se ela já mostra SÓ a página, segue
    rotulo0 = " ".join((caixa.inner_text(timeout=15000) or "").replace("​", " ").split())
    if nome_pagina and rotulo0.casefold() == nome_pagina.casefold():
        return True, [], rotulo0
    try:
        caixa.click(timeout=15000)
    except Exception:
        _fechar_avisos(pg)
        caixa.click(force=True, timeout=15000)
    time.sleep(2.5)
    itens = pg.locator("[role=listbox] [role=option], [role=option]")
    marcados_fb, desmarcou = False, []
    for i in range(itens.count()):
        it = itens.nth(i)
        if not it.is_visible():
            continue
        txt = (it.inner_text(timeout=8000) or "").strip()
        sel = (it.get_attribute("aria-selected") or it.get_attribute("aria-checked") or "").lower() == "true"
        tem_ig = it.locator("img[src*='instagram'], svg").count() and "Grupo" not in txt
        e_pagina = txt.split("\n")[0].strip().casefold() == nome_pagina.casefold()
        try:  # 20/11 11:05 (MS Energy): opção fora da tela travou o clique 30 s e derrubou a postagem
            if e_pagina:
                if not sel:
                    it.click(timeout=8000); time.sleep(1)
                marcados_fb = True
            elif sel:
                it.click(timeout=8000); time.sleep(1); desmarcou.append(txt.split("\n")[0])
        except Exception:
            if e_pagina:
                marcados_fb = sel  # não conseguiu marcar: só vale se já estava
            # não conseguiu desmarcar: o rótulo final é conferido logo abaixo (só a Página ou não posta)
    pg.keyboard.press("Escape")
    time.sleep(1.5)
    rotulo = " ".join((caixa.inner_text(timeout=8000) or "").replace("​", " ").split())
    return marcados_fb, desmarcou, rotulo


def postar(ctx, asset_id, nome_pagina, video, texto, tag="fb"):
    pg = ctx.new_page()
    pg.set_viewport_size({"width": 1366, "height": 900})
    try:
        for tent in range(2):  # pelo proxy o Business Suite às vezes demora a abrir
            try:
                pg.goto(COMPOSER.format(asset_id), wait_until="domcontentloaded", timeout=120000)
                break
            except Exception:
                if tent:
                    raise
                time.sleep(10)
        time.sleep(12)
        # 24/11 (noite, robustez.3): checkpoint/"confirme sua identidade" vinha como timeout genérico e só avisava depois de
        # 3 erros iguais no dia. Agora reconhece pela URL e pelo texto, e avisa NA HORA (1x por conta/motivo na janela).
        url = (pg.url or "").casefold()
        humano = None
        if "/checkpoint" in url or "two_step_verification" in url:
            humano = "checkpoint do Facebook (confirmar identidade/código)"
        elif "login" in url:
            humano = "conta deslogada"
        else:
            try:
                corpo = (pg.inner_text("body", timeout=5000) or "")[:3000].casefold()
                if any(t in corpo for t in ("confirme sua identidade", "confirm your identity", "insira o código",
                                            "enter the code", "sua conta foi bloqueada", "your account has been locked")):
                    humano = "Facebook pedindo confirmação de identidade"
            except Exception:  # noqa: BLE001
                pass
        if humano:
            try:
                sys.path.insert(0, r"D:\video-fila")
                import avisos
                avisos.enviar(f"🔐 Facebook {nome_pagina}: {humano}. A postagem desta conta parou até alguém resolver "
                              f"no Chrome da conta (nunca pela casa).", "facebook_paginas", importante=True,
                              chave=f"fb_humano:{humano}:{asset_id}")
            except Exception:  # noqa: BLE001
                pass
            return False, f"precisa de você: {humano}"
        _fechar_avisos(pg)
        # 21/11: a tela do composer às vezes não monta (caixa "Postar em" não aparece em 15 s -> a MS Energy queimou a
        # fila inteira assim). Recarrega 1x antes de desistir.
        try:
            ok_fb, desm, rotulo = _so_facebook(pg, nome_pagina)
        except Exception as ex:
            print(f"  'Postar em' não montou ({str(ex)[:50]}); recarrego o composer", flush=True)
            pg.goto(COMPOSER.format(asset_id), wait_until="domcontentloaded", timeout=120000)
            time.sleep(20)
            _fechar_avisos(pg)
            ok_fb, desm, rotulo = _so_facebook(pg, nome_pagina)
        print(f"  postar em: '{rotulo}' (desmarcou {desm})", flush=True)
        if not ok_fb or rotulo.casefold() != nome_pagina.casefold():
            _foto(pg, str(LOG / f"{tag}_erro_postar_em.png"))
            return False, f"'Postar em' ficou '{rotulo}' — esperado só '{nome_pagina}'"
        # upload: o botão abre o seletor de arquivo nativo. 20/11: o 1º upload da rodada (Chrome recém-aberto) às vezes
        # não entra no FileChooser e estoura; tenta 2x antes de desistir.
        enviado, ult_erro = False, ""
        arq = str(Path(video).resolve())
        # 23/11: prova do dia — todo upload que estourou era de 25-54 MB (mediana 48), todo que passou <= 38 MB. Pelo
        # proxy o arquivo grande não entra em 90 s. Tempo = 90 s + 6 s por MB (50 MB ~ 6,5 min), teto 10 min.
        mb = Path(arq).stat().st_size / 1e6
        t_up = int(min(600, 90 + 6 * mb) * 1000)
        for tent in range(3):  # 21/11: madrugada com PC carregado estoura mais; 3 tentativas, recarregando o composer
            try:
                # 23/11: 1º o <input type=file> escondido do composer (não depende do seletor nativo do Windows, que
                # com o PC1 em 100% não abria a tempo = "FileChooser timeout 3x", a maior causa de falha do dia).
                # O seletor nativo fica de reserva. FB_UPLOAD_NATIVO=1 volta ao antigo.
                import os as _os
                inp = pg.locator("input[type=file][accept*='video'], input[type=file]")
                if _os.environ.get("FB_UPLOAD_NATIVO") != "1" and inp.count():
                    inp.first.set_input_files(arq, timeout=t_up)
                    enviado = True
                    print(f"  upload pelo campo de arquivo ({mb:.0f} MB)", flush=True)
                    break
                bt = _botao(pg, "Adicionar vídeo", "Adicionar video", "Carregar", "Upload")
                if bt is None:
                    raise RuntimeError("botão 'Adicionar vídeo' não apareceu")
                with pg.expect_file_chooser(timeout=45000) as fc:
                    bt.click()
                fc.value.set_files(arq, timeout=t_up)
                enviado = True
                break
            except Exception as ex:
                ult_erro = str(ex).splitlines()[0][:80]
                print(f"  upload tent {tent + 1} falhou ({ult_erro}); recarrego e tento de novo", flush=True)
                # 09/12: timeout do envio (6+ min) quase nunca passa na 2a/3a (1 de 14 no log) e cada tentativa come
                # 6-12 min da rodada (73 de 264 rodadas encerradas aos 55 min). Desiste deste video e segue a rodada.
                if "set_files" in ult_erro and "Timeout" in ult_erro:
                    break
                if tent < 2:
                    try:
                        pg.goto(COMPOSER.format(asset_id), wait_until="domcontentloaded", timeout=120000)
                        time.sleep(12)
                        _fechar_avisos(pg)
                        _so_facebook(pg, nome_pagina)
                    except Exception:
                        time.sleep(5)
        if not enviado:
            return False, f"upload não entrou 3x ({ult_erro})"
        print("  vídeo enviado ao seletor", flush=True)
        # texto — a caixa só monta depois que o upload avança; espera até 3 min (MS Energy pela casa demora)
        caixa = pg.locator("[contenteditable=true][role=textbox]").first
        for _ in range(36):
            if caixa.count() and caixa.is_visible():
                break
            time.sleep(5)
        try:
            caixa.click(timeout=8000); time.sleep(0.5)
            pg.keyboard.insert_text(texto)
            time.sleep(1)
        except Exception:
            _foto(pg, str(LOG / f"{tag}_sem_caixa_texto.png"))
            print("  aviso: não digitei a legenda (caixa não apareceu); segue sem texto", flush=True)
        # espera o upload terminar (Avançar habilita)
        for i in range(120):
            b = _botao(pg, "Avançar")
            if b and (b.get_attribute("aria-disabled") or "false") == "false":
                break
            time.sleep(5)
        else:
            _foto(pg, str(LOG / f"{tag}_erro_upload.png"))
            return False, "upload não terminou em 10 min"
        _foto(pg, str(LOG / f"{tag}_1_criar.png"))
        # Avançar até aparecer Compartilhar/Publicar
        for passo in range(5):  # Criar -> Editar -> Compartilhar: clica Avançar enquanto existir
            b = _botao(pg, "Avançar")
            if not b:
                break
            for _ in range(30):
                if (b.get_attribute("aria-disabled") or "false") == "false":
                    break
                time.sleep(3)
            b.click(); time.sleep(8)
        _foto(pg, str(LOG / f"{tag}_2_final.png"))
        fim = _botao(pg, "Compartilhar", "Publicar", "Compartilhar agora")
        if not fim:
            return False, "botão Compartilhar não apareceu"
        for _ in range(60):  # espera habilitar (processamento)
            if (fim.get_attribute("aria-disabled") or "false") == "false":
                break
            time.sleep(5)
        fim.click()
        print("  Compartilhar clicado", flush=True)
        for i in range(60):
            time.sleep(3)
            corpo = (pg.inner_text("body") or "").lower()
            if any(x in corpo for x in ("reel compartilhado", "seu reel foi", "publicado", "foi compartilhado",
                                        "está sendo publicado", "sendo processado", "processando seu reel")) \
                    or "reels_composer" not in pg.url:
                _foto(pg, str(LOG / f"{tag}_3_ok.png"))
                return True, "ok"
        _foto(pg, str(LOG / f"{tag}_3_sem_confirmacao.png"))
        return False, "sem confirmação depois de Compartilhar (conferir na página)"
    except Exception as e:  # noqa: BLE001
        try:
            _foto(pg, str(LOG / f"{tag}_erro.png"))
        except Exception:
            pass
        return False, f"erro: {e}"[:300]
    finally:
        try:
            pg.close()
        except Exception:
            pass


if __name__ == "__main__":
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    from playwright.sync_api import sync_playwright
    import fb_contas
    conta, asset, video, texto = sys.argv[1:5]
    nome = sys.argv[5] if len(sys.argv) > 5 else None
    porta, proc = fb_contas.abrir(conta)
    try:
        with sync_playwright() as p:
            b = p.chromium.connect_over_cdp(f"http://127.0.0.1:{porta}")
            print(postar(b.contexts[0], asset, nome, video, texto, tag=f"fb_{conta}"))
    finally:
        fb_contas.fechar(proc)
