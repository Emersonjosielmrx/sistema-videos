# -*- coding: utf-8 -*-
"""Ponta a ponta da v3 no ar (webhooks públicos + Chrome). Cria a conta de demonstração 'Teste Pet3 ...' e a deixa com a simulação ligada.
Páginas, API e v2 são conferidas ao mesmo tempo; esperas terminam assim que o resultado aparece."""
import json
import secrets
import sys
import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from playwright.sync_api import sync_playwright

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
B = "https://webhookn8n6.inovareinteligenciaartificial.com/webhook/"
SAI = Path(__file__).parent / "prints_real"
SAI.mkdir(exist_ok=True)
SENHA = secrets.token_urlsafe(9)
falhas = []


def ok(c, msg, extra=""):
    print("ok ·" if c else "FALHOU ·", msg, "" if c else extra, flush=True)
    if not c:
        falhas.append(msg)
    return c


def get(rota):
    with urllib.request.urlopen(urllib.request.Request(B + rota, headers={"User-Agent": "teste"}), timeout=60) as r:
        return r.status, r.read().decode("utf-8")


def api(acao, **k):
    req = urllib.request.Request(B + "pet3-api", data=json.dumps({**k, "acao": acao}).encode(), headers={"Content-Type": "application/json", "User-Agent": "teste"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read().decode("utf-8"))


def pagina(x):
    s, t = get(x[0])
    return x[0], s == 200 and x[1] in t and "__CENA" not in t


with ThreadPoolExecutor(6) as ex:
    pags = ex.map(pagina, [("pet3-criar", "abreCena"), ("pet3-painel", "abreCena"), ("pet3-tv?t=x", "abreCena"), ("pet-criar", "function Cena"), ("pet-painel", "function Cena"), ("pet-tv?t=x", "function Cena")])
    cad = api("cadastro", nome="Teste Pet3 Patinhas", responsavel="Ana", whatsapp="11977776666", cidade="Santos", senha=SENHA, exemplo=True)
    for n, c in pags:
        ok(c, "página " + n)
if not ok(cad.get("ok"), "cadastro com exemplo", cad):
    sys.exit(1)
conta, tv = cad["conta"], cad["tv"]
tok = api("login", conta=conta, login="dono", senha=SENHA)["token"]
A = lambda acao, **k: api(acao, token=tok, **k)  # noqa: E731
eu = A("eu")
ok(len(eu["estacoes"]) == 7 and len(eu["servicos"]) == 7 and len(eu["vans"]) == 1 and any(q["motorista"] for q in eu["equipe"]), "exemplo tem leva e traz, motorista e van")

# operação real: um pet de leva e traz do começo ao fim (a simulação fica desligada para a van não ser disputada)
A("simular", ligado=False, ritmo=8)
A("limpar_simulados")
sv = next(s for s in eu["servicos"] if s["leva_traz"])
ok(not A("entrada", pet_nome="Sem Rua", raca="Pug", servico=sv["id"], leva_traz=True).get("ok"), "leva e traz sem endereço é recusado")
e = A("entrada", pet_nome="Thor", raca="Golden", porte="grande", cor1="#E0A85A", tutor_nome="Carlos", tutor_whatsapp="11955554444", servico=sv["id"], leva_traz=True, endereco="Rua das Flores, 10")
aid = e["id"]
acha = lambda: next((p for p in A("tela")["pets"] if p["id"] == aid), {})  # noqa: E731
ok(acha().get("logistica") == "aguardando_coleta", "coleta agendada")
pub = api("pub_tela", tv=tv)
t = json.dumps(pub, ensure_ascii=False)
ok("Carlos" not in t and "Rua das Flores" not in t and "11955554444" not in t, "TV não mostra tutor nem endereço")
ok(any(p.get("meu") for p in api("pub_tela", codigo=e["codigo"])["pets"]), "link do tutor destaca o pet")
A("avancar", id=aid)
ok(acha().get("logistica") == "coletando", "van saiu para buscar")
A("avancar", id=aid)
ok(acha().get("logistica") == "na_loja", "chegou na loja")
ok(A("interacao", tipo="carinho", id=aid).get("ok"), "carinho registrado")
for _ in range(8):
    if acha().get("status") == "pronto":
        break
    A("avancar", id=aid)
ok(acha().get("status") == "pronto", "passou por todas as etapas")
A("avancar", id=aid)
ok(acha().get("logistica") == "em_rota_entrega", "van saiu para entregar")
A("avancar", id=aid)
h = A("historico", simulados=False)
ok(h["itens"][0]["pet"] == "Thor" and h["itens"][0]["status"] == "entregue", "entregue em casa e no histórico")

A("simular", ligado=True, ritmo=10)
erros = []
with sync_playwright() as p:
    nav = p.chromium.launch(executable_path=r"C:\Program Files\Google\Chrome\Application\chrome.exe", headless=True, args=["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"])
    ctx = nav.new_context(viewport={"width": 1600, "height": 900})
    ctx.set_default_timeout(30000)

    def abre(url, vp=None):
        g = ctx.new_page()
        if vp:
            g.set_viewport_size(vp)
        g.on("pageerror", lambda x: erros.append(f"{url.split('?')[0]} :: {x}"))
        g.goto(B + url)
        return g

    g = abre("pet3-tv?t=" + tv)
    g.wait_for_selector(".c3 canvas")
    pn = abre("pet3-painel?c=" + conta)
    pn.fill("#sn", SENHA)
    pn.click("#entrar")
    pn.wait_for_selector(".c3 canvas")
    ok(True, "painel abre com a cena 3D")
    pn.reload()
    pn.wait_for_selector(".c3 canvas")
    ok(True, "F5 mantém a sessão no painel")
    pn.wait_for_timeout(4000)
    pn.screenshot(path=str(SAI / "painel.png"))
    pn.close()
    g.bring_to_front()
    # o simulador roda a cada 15 s: espera pets, etapas e interações aparecerem de verdade
    visto, passos, mudou, ini = set(), {}, 0, time.time()
    while time.time() - ini < 75:
        s = api("pub_tela", tv=tv)
        visto |= {v["tipo"] for v in s["eventos"]}
        for q in s["pets"]:
            k = (q["passo"], q["status"], q["logistica"])
            mudou += q["id"] in passos and passos[q["id"]] != k
            passos[q["id"]] = k
        if len(passos) >= 4 and mudou >= 3 and visto & {"carinho", "latido", "brincadeira", "limpeza", "cafe", "reuniao", "estoque"}:
            break
        g.wait_for_timeout(4000)
    ok(len(passos) >= 4 and mudou >= 3, f"simulador no ar: {len(passos)} pets, {mudou} mudanças em {time.time() - ini:.0f} s")
    print("   tipos de evento vistos:", ", ".join(sorted(visto)))
    g.click('[data-c="geral"]')
    g.wait_for_timeout(5000)
    g.screenshot(path=str(SAI / "tv.png"))
    print("   desenho:", g.evaluate("CENA._d ? '3D' : '2D'"))
    c = abre("pet3-tv?a=" + e["codigo"], {"width": 390, "height": 844})
    c.wait_for_selector("#meu")
    c.wait_for_timeout(2500)
    c.screenshot(path=str(SAI / "tutor.png"))
    nav.close()
ok(not erros, "sem erros de JavaScript", erros)
print("\nCONTA", conta, "| TV", B + "pet3-tv?t=" + tv)
print("TUDO OK" if not falhas else f"{len(falhas)} FALHA(S): {falhas}")
