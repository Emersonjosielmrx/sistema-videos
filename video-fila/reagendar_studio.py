"""reagendar_studio.py - muda a data de Shorts JA agendados pela tela do Studio (28/12: o metadata_update por HTTP recusa).
    python reagendar_studio.py <slug> <plano.json>     plano = [[video_id, "2027-01-04T13:00:00-03:00"], ...]
Confere cada um relendo o Studio (privado + hora nova); 1a falha = para. Nunca publica."""
import json, sys, os, time
from datetime import datetime
B = r"D:\recapd-ambientes\producao\bin"
sys.path[:0] = [r"D:\postador-de-videos\bin", B, r"D:\video-fila"]
os.chdir(r"D:\postador-de-videos\bin")
LOG = open(r"D:\video-fila\logs\reagendar_studio.log", "a", encoding="utf-8")
def log(*a):
    LOG.write(f"[{datetime.now():%d/%m %H:%M:%S}] " + " ".join(map(str, a)) + "\n"); LOG.flush()
def abrir(pg, vid, yw):
    """Espera o link do video certo e o quadro de Visibilidade."""
    pg.goto("about:blank"); pg.wait_for_timeout(500)  # sem isto a tela do video anterior continua aberta
    pg.goto(f"https://studio.youtube.com/video/{vid}/edit", wait_until="domcontentloaded", timeout=90000)
    pg.locator(f"a[href*='{vid}']").first.wait_for(state="attached", timeout=60000)
    pg.locator("ytcp-video-metadata-visibility").first.wait_for(state="visible", timeout=60000)
    pg.wait_for_timeout(2500)
    if vid not in pg.url: raise RuntimeError("abriu outra pagina: " + pg.url[:120])
def main():
    import youtube_web_poster as yw, youtube_studio_extras as ex, reagendar_nobre as rn, parceiro_diario as p
    slug, plano = sys.argv[1], json.load(open(sys.argv[2], encoding="utf-8-sig"))
    if rn._kaggle(slug):
        return log("conta do Kaggle: nao mexo")
    ent = dict(yw.ler_mapa()["canais"][slug]); ent.setdefault("slug", slug)
    en = rn._enviador(slug)
    ver = lambda vid: next((z for z in en.st.videos(80) if z["id"] == vid), None)
    led = {}
    for l in p.LEDGER.read_text(encoding="utf-8").splitlines():
        try: u = json.loads(l)
        except ValueError: continue
        if u.get("video_id"): led[u["video_id"]] = u
    its = {str(x["d"].get("posted_url") or "")[-11:]: x for x in p.itens(p.cfg()) if x["estado"] == "postado"}
    feitos = 0
    with ex.sessao(ent) as pg0:
        for vid, quando in plano:
            pg = pg0.context.new_page(); pg.set_viewport_size({"width": 1500, "height": 1000})  # aba nova por video
            pg.on("dialog", lambda d: d.accept())
            alvo = datetime.fromisoformat(quando); novo = int(alvo.timestamp()); v = ver(vid)
            if not v or v["privacidade"] != "private" or not v["agendado_para"]:
                log("PULA", vid, v and (v["privacidade"], v["agendado_para"])); continue
            try:
                if v["agendado_para"] != novo:
                    if v["agendado_para"] - time.time() < 3600:
                        log("PULA", vid, "abre em menos de 1 h"); continue
                    abrir(pg, vid, yw)
                    pg.bring_to_front(); pg.wait_for_timeout(1500)  # 29/12: aba de fundo = clique espera para sempre
                    q = pg.locator("ytcp-video-metadata-visibility #select-button, ytcp-video-metadata-visibility").first
                    try: q.click(timeout=12000)
                    except Exception as ec:
                        log("clique normal falhou, tento pelo DOM:", str(ec).replace("\n", " ")[-350:]); q.evaluate("e => e.click()")
                    pg.wait_for_timeout(2000)
                    if not pg.locator("#datepicker-trigger").first.is_visible():
                        pg.locator("#second-container-expand-button").first.click(timeout=8000); pg.wait_for_timeout(1000)
                    lang = yw._idioma(pg)
                    pg.locator("#datepicker-trigger").first.click(); pg.wait_for_timeout(800)
                    d = pg.locator("ytcp-date-picker tp-yt-paper-input input, ytcp-date-picker input").first
                    d.click(); d.fill(yw._fmt_data(alvo.astimezone(), lang)); d.press("Enter"); pg.wait_for_timeout(800)
                    h = pg.locator("#time-of-day-container input").first
                    h.click(); h.fill(yw._fmt_hora(alvo.astimezone(), lang)); h.press("Enter"); pg.wait_for_timeout(800)
                    if not yw._clicar_se_existe(pg, "ytcp-video-visibility-select #save-button, tp-yt-paper-dialog #save-button", 8000):
                        raise RuntimeError("sem botao Concluido")
                    pg.wait_for_timeout(1200); ex._salvar_pagina(pg)
                    for _ in range(4):
                        time.sleep(4); v = ver(vid)
                        if v and v["agendado_para"] == novo: break
                if not v or v["privacidade"] != "private" or v["agendado_para"] != novo:
                    yw._shot(pg, f"reagendar_{vid}"); log("NAO CONFIRMOU", vid, v and (v["privacidade"], v["agendado_para"]), "queria", novo); break
                l = rn._ledger_trocar(vid, (led.get(vid) or {}).get("publish_at"), alvo)
                if vid in its: p._gravar(its[vid]["pj"], agendado_para=alvo.isoformat(timespec="seconds"))
                feitos += 1; log("OK", vid, quando, "ledger", l, "postar.json", vid in its)
            except Exception as e:
                try: yw._shot(pg, f"reagendar_{vid}")
                except Exception: pass
                log("FALHOU", vid, type(e).__name__, str(e)[:400]); break
            finally:
                try: pg.close(run_before_unload=False)
                except Exception: pass
    log("FIM feitos", feitos, "de", len(plano))
try: main()
except BaseException as e: log("ERRO", type(e).__name__, str(e)[:500]); log("FIM")



