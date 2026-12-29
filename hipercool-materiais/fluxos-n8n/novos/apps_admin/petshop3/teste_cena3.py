# -*- coding: utf-8 -*-
"""Abre as páginas geradas (saida/*.html) no Chrome com uma API de mentira que percorre TODAS as situações. Não toca no servidor."""
import json
import sys
import time
from datetime import datetime, timezone
from pathlib import Path

from playwright.sync_api import sync_playwright

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
A = Path(__file__).parent
SAI = A / "prints_cena"
SAI.mkdir(exist_ok=True)
B = "https://teste.local/webhook/"
agora = lambda: datetime.now(timezone.utc).isoformat()  # noqa: E731
EST = [dict(id=i + 1, nome=n, emoji=e, cor=c, tipo=t, alvo=20, minutos_alvo=20, ativo=True, ordem=i) for i, (n, e, c, t) in enumerate([
    ("Recepção", "🛎️", "#F59E0B", "entrada"), ("Banho", "🛁", "#38BDF8", "etapa"), ("Secagem", "💨", "#A78BFA", "etapa"), ("Tosa", "✂️", "#F472B6", "etapa"),
    ("Veterinário", "🩺", "#34D399", "etapa"), ("Perfume e laço", "🎀", "#FB7185", "etapa"), ("Pronto", "🏠", "#22C55E", "saida")])]
EQ = [dict(id=i + 1, nome=n, tipo=t, emoji=e, cor=c, estacao_id=s, status=st, fala=f, funcao="", motorista=n == "Seu Zé", atendendo=0, ativo=True) for i, (n, t, e, c, s, st, f) in enumerate([
    ("Carla", "humano", "👩", "#F59E0B", 1, "ocupado", ""), ("Rafa", "humano", "🧑", "#38BDF8", 2, "ocupado", ""), ("Bia", "humano", "👩‍🦱", "#A78BFA", 3, "livre", ""),
    ("Paty", "humano", "👩‍🎤", "#F472B6", 4, "ocupado", ""), ("Dra. Ana", "humano", "👩‍⚕️", "#34D399", 5, "ocupado", ""), ("Léo", "humano", "👨‍🦱", "#22C55E", 7, "pausa", ""),
    ("Seu Zé", "humano", "🧔", "#FB923C", None, "livre", ""), ("Luna IA", "ia", "🤖", "#22D3EE", 1, "ocupado", "Respondendo 3 conversas"), ("Pipo IA", "ia", "🤖", "#4ADE80", 7, "ocupado", ""),
    ("Rota IA", "ia", "🤖", "#FBBF24", 1, "ocupado", "Conferindo a rota da van"), ("Vita IA", "ia", "🤖", "#F472B6", 5, "ocupado", "")])]


def pet(i, nome, raca, porte, c1, c2, orelha, est, resp=None, especie="cao", **k):
    return dict(dict(id=i, codigo="c%d" % i, nome=nome, especie=especie, raca=raca, porte=porte, cor1=c1, cor2=c2, orelha=orelha, estacao_id=est, passo=2, total=4, rota=[1, 2, 3, 7], status="pronto" if est == 7 else "andamento",
                     servico="Banho", responsavel_id=resp, desde=agora(), entrou=agora(), simulado=True, leva_traz=False, logistica="na_loja", log_desde=agora(), motorista_id=None, van_id=None, pago=False, meu=False, tutor=dict(nome="Ana", whatsapp="")), **k)


PETS = [pet(1, "Thor", "Golden", "grande", "#E0A85A", "#F3D39C", "caida", 2, 2), pet(2, "Mel", "Shih-tzu", "pequeno", "#FFFFFF", "#D4A55A", "caida", 1), pet(3, "Mia", "Siamês", "medio", "#EFE2CC", "#4A3426", "empe", 5, 5, "gato"),
        pet(4, "Fred", "Pug", "pequeno", "#E3C79B", "#2B2B2B", "caida", 4, 4), pet(5, "Nina", "Poodle", "medio", "#FFFFFF", "#FFFFFF", "caida", 7), pet(6, "Zeus", "Husky", "grande", "#7C8794", "#FFFFFF", "empe", 3, 3),
        pet(7, "Bidu", "Vira-lata caramelo", "medio", "#D08A3E", "#F3D9B1", "empe", 1, leva_traz=True, logistica="aguardando_coleta"), pet(8, "Lola", "Dachshund", "pequeno", "#A0522D", "#C77A48", "caida", 6)]
S = dict(ok=True, versao=3, conta=dict(nome="Patinhas Pet Shop", cor="#14B8A6", mascote_nome="Totó", mascote_emoji="🐶", mensagem_tv="Seu pet em boas mãos 💚", tema="dia", whatsapp="11999990000", simulando=True, tv_codigo="x", simular=True, simular_ritmo=5, slug="p", ia_chave="k"),
         estacoes=EST, equipe=EQ, vans=[dict(id=1, nome="Van Leva e Traz", placa="PET", cor="#14B8A6", status="parada", atendimento=None, motorista=None, desde=agora(), ativo=True)], pets=PETS, eventos=[], hoje=dict(atendidos=9, entregues=5, tempo_medio=42, faturamento=350))
NE = [0]


def ev(tipo, texto, p=None, q=None, e=None):
    NE[0] += 1
    S["eventos"].insert(0, dict(id=NE[0], tipo=tipo, texto=texto, em=agora(), equipe=q, atendimento=p, estacao=e))


ev("sistema", "Início")


def api(rota):
    c = json.loads(rota.request.post_data or "{}")
    if c.get("acao") == "eu":
        r = dict(ok=True, usuario=dict(nome="Ana", papel="dono", login="dono"), conta=S["conta"], estacoes=EST, equipe=EQ, vans=S["vans"],
                 servicos=[dict(id=1, nome="Banho", preco=60, estacoes=[1, 2, 3, 7], ativo=True, leva_traz=False), dict(id=2, nome="Banho com leva e traz 🚐", preco=90, estacoes=[1, 2, 3, 7], ativo=True, leva_traz=True)])
    elif c.get("acao") == "login":
        r = dict(ok=True, token="t")
    else:
        r = dict(S, ok=True)
    rota.fulfill(status=200, content_type="application/json", body=json.dumps(r))


erros = []
P = {p["nome"]: p for p in PETS}
with sync_playwright() as p:
    nav = p.chromium.launch(executable_path=r"C:\Program Files\Google\Chrome\Application\chrome.exe", headless=True, args=["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"])
    ctx = nav.new_context(viewport={"width": 1600, "height": 900})

    def pagina(url, vp=None):
        g = ctx.new_page()
        if vp:
            g.set_viewport_size(vp)
        g.on("pageerror", lambda e: erros.append(f"{url} :: {e}"))
        g.on("console", lambda m: m.type in ("error", "warning") and "GPU stall" not in m.text and erros.append(f"{m.type} {url} :: {m.text[:300]}"))
        g.route("https://teste.local/**", lambda r: api(r) if "api" in r.request.url else r.fulfill(status=200, content_type="text/html; charset=utf-8", body=(A / "saida" / (r.request.url.split("/webhook/")[1].split("?")[0].split("#")[0] + ".html")).read_text(encoding="utf-8")))
        g.goto(B + url)
        return g

    tv = pagina("pet3-tv?t=x")
    tv.wait_for_selector(".c3 canvas", timeout=20000)
    foto = lambda n: tv.screenshot(path=str(SAI / f"{n}.png"))  # noqa: E731
    tv.wait_for_timeout(3000)
    print("placa:", tv.evaluate("(()=>{const g=CENA._d.ren.getContext(),x=g.getExtension('WEBGL_debug_renderer_info');return x?g.getParameter(x.UNMASKED_RENDERER_WEBGL):'?'})()"))
    print("quadros/s:", tv.evaluate("new Promise(r=>{let n=0,t=performance.now();const f=()=>{n++;performance.now()-t<2500?requestAnimationFrame(f):r(Math.round(n/2.5))};f()})"), tv.evaluate("JSON.stringify(CENA._d.ren.info.render)"))
    foto("01_geral")
    tv.evaluate("CENA._d.modo='geral'")
    ev("carinho", "💕 Carla fez carinho na Mel", 2, 1, 1); ev("latido", "🐶 Thor latiu", 1, None, 2); ev("ia", "📲 Avisou o tutor no WhatsApp: Nina está pronta!", 5, 9); ev("limpeza", "🧽 Bia limpou a sala Secagem", None, 3, 3)
    ev("reuniao", "👥 Reunião rápida", None, 8); ev("estoque", "📦 Chegou estoque", None, 6)
    S["vans"][0].update(status="coleta", atendimento=7, motorista=7); P["Bidu"].update(logistica="coletando", van_id=1); ev("coleta_saiu", "🚐 A van saiu", 7, 7)
    tv.wait_for_timeout(6000); foto("02_eventos")
    P["Thor"].update(estacao_id=3, responsavel_id=None); P["Lola"].update(estacao_id=7, status="pronto"); ev("pronto", "Lola pronta", 8)
    P["Zeus"].update(estacao_id=4, responsavel_id=None)
    tv.wait_for_timeout(5000); foto("03_andando")
    S["vans"][0].update(status="parada", atendimento=None); P["Bidu"].update(logistica="na_loja")
    P["Nina"].update(status="entregue", logistica="entregue_casa"); ev("brincadeira", "🎾 Mel brincando", 2, None, 1); ev("pagamento", "💠 Pix recebido: Nina", 5, 1, 7)
    tv.wait_for_timeout(5500); foto("04_entrega_balcao")
    tv.wait_for_timeout(8000)
    print("posições:", tv.evaluate("JSON.stringify([...CENA._d.pets.values()].map(o=>[o.d.nome,o.fase,o.g.visible,+o.g.position.x.toFixed(1),+o.g.position.z.toFixed(1),o.pts.length]))"))
    P["Bidu"].update(estacao_id=7, status="pronto")
    S["pets"].remove(P["Nina"])
    tv.wait_for_timeout(12000)
    S["vans"][0].update(status="entrega", atendimento=7, motorista=7); P["Bidu"].update(logistica="em_rota_entrega"); ev("entrega_saiu", "🚐 Bidu saiu", 7, 7)
    tv.wait_for_timeout(9000); foto("05_van")
    P["Bidu"].update(status="entregue", logistica="entregue_casa"); S["vans"][0].update(status="parada", atendimento=None); ev("entregue", "💚 Bidu em casa", 7, 7)
    tv.wait_for_timeout(9000); foto("06_casa")
    print("fim:", tv.evaluate("JSON.stringify([...CENA._d.pets.values()].map(o=>[o.d.nome,o.fase,o.g.visible,!!o.naVan,+o.g.position.x.toFixed(1),+o.g.position.z.toFixed(1)]))"))
    print("desenhos:", tv.evaluate("CENA._d.ren.info.render.calls"), "quadros/s geral:", tv.evaluate("new Promise(r=>{let n=0,t=performance.now();const f=()=>{n++;performance.now()-t<2500?requestAnimationFrame(f):r(Math.round(n/2.5))};f()})"))
    for nome in ("Thor", "Mia", "Fred"):
        tv.evaluate("n=>{const d=CENA._d,o=[...d.pets.values()].find(x=>x.d.nome===n),g=o.g.position;d.modo='livre';d.orb.minDistance=2;d.orb.target.set(g.x,g.y+.7,g.z);d.cam.position.set(g.x+1,g.y+2.4,g.z+5)}", nome)
        tv.wait_for_timeout(500); foto("13_" + nome)
    tv.close()

    P["Thor"]["meu"] = True
    cel = pagina("pet3-tv?a=c1", {"width": 390, "height": 844}); cel.wait_for_selector(".c3 canvas"); cel.wait_for_timeout(5000); cel.screenshot(path=str(SAI / "07_tutor_cel.png"), full_page=True); cel.close()
    P["Thor"]["meu"] = False
    pn = pagina("pet3-painel?c=p"); pn.fill("#sn", "x"); pn.click("#entrar"); pn.wait_for_selector(".c3 canvas"); pn.wait_for_timeout(4500); pn.screenshot(path=str(SAI / "08_painel.png"))
    pn.click("#fila .it"); pn.wait_for_timeout(500); pn.screenshot(path=str(SAI / "09_acoes.png")); pn.click("[data-fechar]")
    pn.click('[data-aba="entrada"]'); pn.fill("#ra", "Golden"); pn.click("text=🚐 Leva e traz (a van"); pn.wait_for_timeout(1200); pn.screenshot(path=str(SAI / "10_entrada.png"))
    for a in ("equipe", "vans", "montar", "simulacao", "tv", "vivo"):
        pn.click(f'[data-aba="{a}"]'); pn.wait_for_timeout(700)
    pn.reload(); pn.wait_for_selector(".c3 canvas", timeout=15000); print("ok · F5 mantém a sessão")
    pn.close()
    S["conta"]["tema"] = "noite"
    cr = pagina("pet3-criar"); cr.wait_for_timeout(4000); cr.screenshot(path=str(SAI / "11_criar.png")); cr.close()
    nt = pagina("pet3-tv?t=x"); nt.wait_for_selector(".c3 canvas"); nt.wait_for_timeout(3000); nt.screenshot(path=str(SAI / "12_noite.png")); nt.close()
    nav.close()
print("\n".join(dict.fromkeys(erros)) if erros else "sem erros de JavaScript")
