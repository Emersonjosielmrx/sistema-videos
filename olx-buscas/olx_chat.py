# -*- coding: utf-8 -*-
"""Chat com vendedores da OLX pelo Chrome logado da dona (perfil D:\\hipercool-materiais\\perfis_chrome\\olx).

A dona autorizou (04/11/2026) o robô a mandar mensagens sozinho, sem confirmação. Cuidados:
  - só conversa que o ROBÔ começou (anúncio aprovado pela busca); conversa que a dona já tinha = não toca;
  - teto de mensagens por dia (config chat_max_dia) e intervalo mínimo entre envios;
  - nunca fecha compra, nunca passa telefone/Pix/dados, nunca negocia fora da OLX; no máximo N mensagens por conversa;
  - toda resposta do vendedor vai pro Telegram com resumo e o link.
"""
import json, random, re, socket, subprocess, time, html, urllib.parse, ctypes
from contextlib import contextmanager
from datetime import datetime, date
from pathlib import Path

import olx_buscas as o

CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
PERFIL = r"D:\hipercool-materiais\perfis_chrome\olx"
PORTA = 9788
CONVERSAS = o.BASE / "estado" / "conversas.json"
FILA = o.BASE / "estado" / "fila_chat.json"
PAUSA = o.BASE / "estado" / "chat_pausa.json"  # OLX recusou envio: não abre conversa nova até {"ate": hora}

JS_BOLHAS = r"""() => Array.from(document.querySelectorAll("div[class*='group/bubble']")).map(e => {
  let a = e; for (let i = 0; i < 3 && a; i++) a = a.parentElement;
  const cl = (a && a.className || '').toString();
  return [cl.includes('items-end') ? 'eu' : 'vendedor', ((e.querySelector('#wrapper') || e).textContent || '').trim()];
})"""


def ram_livre_mb():
    class M(ctypes.Structure):
        _fields_ = [("l", ctypes.c_ulong), ("p", ctypes.c_ulong), ("t", ctypes.c_ulonglong),
                    ("a", ctypes.c_ulonglong)] + [(f"x{i}", ctypes.c_ulonglong) for i in range(5)]
    m = M(); m.l = ctypes.sizeof(M)
    ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(m))
    return m.a // (1024 * 1024)


def _porta_aberta():
    s = socket.socket(); s.settimeout(1)
    try:
        return s.connect_ex(("127.0.0.1", PORTA)) == 0
    finally:
        s.close()


@contextmanager
def navegador():
    """Usa o Chrome da OLX se já estiver aberto; senão abre fora da tela e fecha no fim."""
    from playwright.sync_api import sync_playwright
    abri = None
    if not _porta_aberta():
        if ram_livre_mb() < 1200:
            raise RuntimeError(f"RAM baixa ({ram_livre_mb()} MB), chat fica pra depois")
        abri = subprocess.Popen([CHROME, f"--user-data-dir={PERFIL}", f"--remote-debugging-port={PORTA}",
                                 "--no-first-run", "--no-default-browser-check", "--window-position=-32000,-32000",
                                 # janela fora da tela não pode "dormir" (screenshot/render travavam)
                                 "--disable-backgrounding-occluded-windows", "--disable-renderer-backgrounding",
                                 "--disable-background-timer-throttling",
                                 "--window-size=1280,900", "about:blank"], creationflags=0x08000000)
        for _ in range(30):
            if _porta_aberta():
                break
            time.sleep(1)
        else:
            abri.terminate()
            raise RuntimeError("Chrome da OLX não abriu (perfil ainda fechando?), tento no próximo ciclo")
    with sync_playwright() as p:
        b = p.chromium.connect_over_cdp(f"http://127.0.0.1:{PORTA}")
        ctx = b.contexts[0]
        pg = ctx.new_page()
        try:
            yield pg
        finally:
            try:
                pg.close()
            except Exception:
                pass
            if abri:
                try:
                    b.new_browser_cdp_session().send("Browser.close")  # fecha de verdade o Chrome que eu abri
                except Exception:
                    pass
    if abri:
        try:
            abri.wait(15)  # fechar leva alguns segundos; sem esperar, o ML pegava a porta morrendo (30/12)
        except Exception:
            abri.terminate()
        for _ in range(15):
            if not _porta_aberta():
                break
            time.sleep(1)


def _abrir_conversa(pg, list_id):
    pg.goto(f"https://chat.olx.com.br/?list-id={list_id}", wait_until="domcontentloaded")
    pg.wait_for_timeout(6000)
    for _ in range(3):  # fecha o pop-up de novidades
        pg.keyboard.press("Escape")
        pg.wait_for_timeout(300)
    if "conta.olx.com.br" in pg.url or "acesso" in pg.url:
        raise RuntimeError("deslogado da OLX")
    campo = pg.locator("textarea[placeholder^='Responder'], input[placeholder^='Responder']").first
    campo.wait_for(timeout=15000)
    return campo


def ler_bolhas(pg):
    b = list(reversed(pg.evaluate(JS_BOLHAS)))  # DOM vem do mais novo pro mais velho
    return [[l, "[ÁUDIO]" if AUDIO.match(x) else x or "[ANEXO]"] for l, x in b]


AUDIO = re.compile(r"^\d{1,2}:\d{2}\s*(\d([.,]\d+)?\s*x)?$")  # o player mostra só "00:54 1x"


def sem_ouvir(bolhas):
    """True se o vendedor mandou áudio ou anexo depois da nossa última mensagem."""
    ult = max([i for i, (l, _) in enumerate(bolhas) if l == "eu"], default=-1)
    return any(l == "vendedor" and x in ("[ÁUDIO]", "[ANEXO]") for l, x in bolhas[ult + 1:])


def ela_escreveu(bolhas, minhas):
    """True se há mensagem nossa que o robô não mandou: a dona assumiu a conversa."""
    n = lambda x: re.sub(r"\s+", " ", x or "").strip().lower()
    robo = {n(m.get("txt")) for m in minhas}
    return any(l == "eu" and n(x) and n(x) not in robo for l, x in bolhas)


def enviar(pg, list_id, texto, so_se_vazia=False):
    campo = _abrir_conversa(pg, list_id)
    antes = ler_bolhas(pg)
    if so_se_vazia and antes:
        return None, antes  # já existe conversa (a dona falou com ele) -> não mexe
    if sem_ouvir(antes):
        raise RuntimeError("chegou áudio ou anexo do vendedor")
    campo.click()
    campo.fill(texto)
    pg.wait_for_timeout(500)
    pg.keyboard.press("Enter")
    pg.wait_for_timeout(4000)
    depois = ler_bolhas(pg)
    ok = any(l == "eu" and texto[:30] in t for l, t in depois[-3:])
    if not ok:
        aviso = re.search(r"[^\n]*(limite|muitas mensagens|muitas conversas|tente novamente|bloquead)[^\n]*", pg.inner_text("body"), re.I)
        raise RuntimeError("envio recusado: " + (aviso.group(0)[:150] if aviso else "mensagem não apareceu na conversa"))
    m = re.search(r"chat-id=([^&]+)", pg.url)
    return (urllib.parse.unquote(m.group(1)) if m else str(list_id)), depois  # None = só quando a conversa já existia


# ---------------- texto das mensagens (Sonnet) ----------------
COMO_PERGUNTAR = """Como ela negocia: cada pergunta é uma dúvida REAL deste anúncio que também dá motivo para baixar o preço.
 iPhone: já foi aberto? tela e bateria são originais ou trocadas? saúde da bateria? Face ID e câmeras ok? está sem conta Apple?
 PS4: SEMPRE pergunte a versão do firmware (Configurações > Sistema > Informações do sistema) se ainda não foi dita, e não explique o motivo. Se ele disser a versão, peça para não atualizar. Pergunte também até o que está na cara, principalmente o que falta: já foi aberto? só tem 1 controle, não tem outro? o HD é de 1 TB? vem jogo físico? esquenta ou faz barulho? lê disco? Depois use a falta como motivo ("só com 1 controle e hd de 500 faz por quanto ?").
 Notebook: qual processador aparece no sistema? todas as teclas funcionam? é HD ou SSD e de quanto (confirmar quando o tamanho parece estranho)? vai com carregador? a bateria segura?
 Escolha só o que o anúncio e a conversa ainda NÃO responderam. Se algo pesa contra (já foi aberto, peça trocada, bateria fraca, falta carregador, marca na foto), cite isso ao pedir desconto.
 Só use argumento verdadeiro, tirado do anúncio ou da resposta do vendedor. Nunca invente defeito nem outra oferta."""

PRIMEIRA = """Escreva a PRIMEIRA mensagem da compradora para o vendedor de um usado na OLX.
Estilo dela (copie o jeito): curto, informal, direto, sem emoji, sem se apresentar. Exemplos reais dela:
 "Confirma pra mim a ram dele processador, se as teclas e bateria funciona"
 "Ate quanto faz ? Quanto a bateria dura ? Todas as teclas funcionam ?"
 "Qual o processador ? Tem quanto de ram ? Quanto de hd ?"
 "ja foi aberto ?"
 "ate quanto consegue fazer ? tudo funcionando perfeito ? ja foi aberto ?"
{como}
Anúncio: {titulo} — {preco}
O que já se sabe: {resumo} | {itens}
O que as fotos mostram: {fotos}
Dúvidas que as regras dela pedem e o anúncio não responde: {duvidas}
Regras da busca: {regras}
Pergunte SÓ o que falta (no máximo 3 coisas) e termine pedindo desconto ("Ate quanto faz ?" ou parecido).
Nunca peça telefone/WhatsApp, nunca ofereça pagar fora da OLX. Responda só o texto da mensagem."""

SEGUINTE = """Você negocia na OLX em nome da compradora (ela quer o mais barato que FUNCIONE; compra pelo envio da OLX).
Anúncio: {titulo} — {preco} | teto dela para esse produto: R$ {teto}
Regras da busca: {regras}
Conversa até agora (mais antiga primeiro):
{conversa}
{como}
Responda SÓ um JSON:
{{"resumo": "1-2 frases pra compradora: o que o vendedor respondeu e o que importa",
  "veredito": "comprar" | "negociando" | "descartar" | "aguardar",
  "motivo": "por quê (defeito revelado, preço, falta info...)",
  "preco_final": número ou null (menor preço que o vendedor aceitou),
  "firmware": "versão do sistema do PS4 dita pelo vendedor" ou null,
  "jogos_fisicos": número de jogos em disco que vão junto ou null,
  "controles": número de controles que vão junto e funcionam, ou null, "hd_gb": armazenamento em GB (1 TB = 1000) ou null,
  "responder": "próxima mensagem curta no estilo dela (informal, sem emoji) ou vazio se não precisa responder"}}
Regras: pode fazer contraproposta razoável (uns 10-20% abaixo, nunca acima do teto). Se o vendedor revelar defeito que as
regras não aceitam, veredito "descartar" e responder vazio: a compradora decide. NUNCA dispense o vendedor nem diga que não quer.
Bateria ruim, viciada ou inchada NÃO é motivo para descartar (troca é barata): use para pedir desconto. Se já está tudo claro e o
preço é bom, veredito "comprar" e responder vazio (a compradora fecha). preco_final é só o valor do item, sem frete, dito pelo vendedor; null se ele não falou valor.
NUNCA diga que vai comprar/fechar (nem "fechado", "fechamos", "combinado"), nunca passe
telefone, Pix, endereço, nem aceite negociar fora da OLX."""


def _txt_ia(prompt):
    j = o.ler(o.OMNI, {})
    # 18/11: Argon pelo AI Studio falhava sempre (sem cota grátis) -> fim; o Gemini assume direto
    for modelo in dict.fromkeys([o.cfg().get("modelo_assistente", "sonnet-fila"), *o.cfg().get("modelos_texto", [])]):
        try:
            r = o.cr.post(j["base_url"].rstrip("/") + "/v1/chat/completions", timeout=120,
                          headers={"Authorization": "Bearer " + j["api_key"]},
                          json={"model": modelo, "temperature": 0.4, "max_tokens": 800,
                                "messages": [{"role": "user", "content": prompt}]})
            return r.json()["choices"][0]["message"]["content"].strip()
        except Exception as e:
            o.log(f"chat IA {modelo} falhou: {e}")
    return None


def _limpa(t):
    t = (t or "").strip().strip('"').strip()
    t = re.sub(r"\(?\d{2}\)?\s?9?\d{4}-?\d{4}", "", t)  # nunca número de telefone
    return t[:400]


# ---------------- fila e ciclo ----------------
DISPENSA = re.compile(r"procurar outro|n[aã]o (vou querer|quero mais|tenho (mais )?interesse|vai dar)|prefiro n[aã]o|deixa (pra|para) l[aá]|(pra|para) (uma )?pr[oó]xima|desist|^\W*(blz|beleza|ok|entendi)?\W*(muito )?(obrigad[oa]|valeu)\W*$", re.I)
FECHA = re.compile(r"\b(fechad[oa]|fechamos|fecho|combinado|vou (comprar|levar|ficar com)|pode (enviar|postar))\b", re.I)


ABRE = {4: ["Faz por {p} ? Vc envia pela olx pay ? Ta tudo funcionando ? Ja foi aberto ?", "Consegue fazer por {p} ? Envia pela olx pay ? Funciona tudo certinho ? Ja foi aberto ?"],
        1: ["Faz por {p} ? Tudo funcionando ? Qual a versao do firmware ? Ja foi aberto ?", "Consegue fazer por {p} ? Qual a versao do firmware dele ? Ja foi aberto ? Ta tudo funcionando ?"],
        2: ["Faz por {p} ? Teclado, touchpad e tela funcionam ? Qual o processador ?", "Consegue fazer por {p} ? Qual o processador ? Todas as teclas e o pad funcionam ?"],
        3: ["Faz por {p} ? Ta sem conta apple ? Face id e tela funcionam ? Ja foi aberto ?", "Consegue fazer por {p} ? Ja foi aberto ? Ta livre de conta apple e o face id funciona ?"]}


def oferta(b, a):
    """Dona 30/12: chamar na hora com oferta de R$ 100 a menos. Texto pronto, não depende de IA."""
    p = o.preco(a)
    if not p or p < 200 or b["id"] not in ABRE:
        return {}
    return {"novo": True, "oferta": p - 100, "teto": p, "texto": random.choice(ABRE[b["id"]]).format(p=p - 100)}


def _novo(i):
    return bool(i.get("novo")) and time.time() - i["quando"] < 7200


def _cota(i, limite):
    """Mensagens do dia: tudo para achado novo já na meta; PS4 novo acima da meta deixa 5; anúncio antigo deixa 10."""
    return limite - 10 if not _novo(i) else limite if i.get("falta", 0) <= 0 else limite - 5


def tem_novo():
    c = o.cfg()
    if not c.get("chat_ligado", True) or time.time() < o.ler(PAUSA, {}).get("ate", 0):
        return False
    if o.ler(SEM_LOGIN, {}).get("desde") and sem_login():
        return False
    n, lim = _enviadas_hoje(o.ler(CONVERSAS, {})), int(c.get("chat_max_dia", 20))
    return any(_novo(i) and n < _cota(i, lim) for i in o.ler(FILA, []))


SLIM = re.compile(r"\bsl[ia][mn]\b|\bpro\b", re.I)  # ela prefere Slim ou Pro


def oferta_fixa(b, a, v):
    s = {"slim": bool(SLIM.search(f"{a.get('subject')} {v.get('itens')} {v.get('resumo')}"))}
    if not o.vale_mil(b, v, o.preco(a)):
        return s
    p = b["oferta_fixa"]["valor"]
    return {**s, "mil": True, "novo": True, "oferta": p, "teto": p, "texto": random.choice(ABRE[b["id"]]).format(p=p)}


def negociar(b, a, v):
    """Anúncio bom mas acima da meta (dona 30/12): pergunta e pede desconto calado; só avisa se chegar na meta."""
    f = v["frete"] if isinstance(v.get("frete"), (int, float)) else o.cfg().get("frete_estimado", 50)
    meta = o.teto(b, v)
    enfileirar(b, a, v, {"quieto": True, "frete": f, "meta": meta, "teto": int(meta - f), "falta": round(v["total"] - meta),
                         "controles": v.get("controles"), "hd_gb": v.get("hd_gb"), "jogos_fisicos": v.get("jogos_fisicos"), **oferta_fixa(b, a, v)})


def _salva_fila(fila, lidos):
    """Guarda a fila sem perder o que a busca pôs nela durante o ciclo."""
    with o.trava_arq:
        o.gravar(FILA, fila + [i for i in o.ler(FILA, []) if i["listId"] not in lidos])


def enfileirar(b, a, v, extra=None):
    """Chamado quando um anúncio é aprovado: agenda a 1ª mensagem."""
    if not o.cfg().get("chat_ligado", True):
        return
    with o.trava_arq:
        conv = o.ler(CONVERSAS, {})
        fila = o.ler(FILA, [])
        lid = str(a["listId"])
        if lid in conv or any(x["listId"] == lid for x in fila):
            return
        fila.append({"listId": lid, "busca": b["id"], "titulo": a.get("subject"), "preco": a.get("priceValue"),
                     "url": a.get("url"), "resumo": v.get("resumo"), "itens": v.get("itens"),
                     "duvidas": v.get("duvidas"), "fotos": v.get("fotos_info"), "quando": time.time(), **oferta(b, a), **(extra or {})})
        o.gravar(FILA, fila)


def _enviadas_hoje(conv):
    hoje = date.today().isoformat()
    return sum(1 for c in conv.values() for m in c.get("minhas", []) if m.get("dia") == hoje)


SEM_LOGIN = o.BASE / "estado" / "chat_sem_login.json"


def _abas():
    try:
        return [x.get("url", "") for x in o.cr.get(f"http://127.0.0.1:{PORTA}/json", timeout=5).json() if x.get("type") == "page"]
    except Exception:
        return []


def sem_login():
    """True enquanto a OLX está deslogada. Não abre aba enquanto a tela de login está na frente da dona; testa de novo a cada 30 min."""
    x = o.ler(SEM_LOGIN, {})
    if not x.get("desde"):
        return False
    abas = _abas()
    if any("conta.olx.com.br" in u for u in abas):
        return True
    if not any("olx.com.br" in u for u in abas) and time.time() - x.get("teste", 0) < 1800:
        return True
    try:
        with navegador() as pg:
            pg.goto("https://chat.olx.com.br/", wait_until="domcontentloaded")
            pg.wait_for_timeout(8000)
            fora = "chat.olx.com.br" not in pg.url
    except Exception as e:
        o.log(f"teste de login: {str(e)[:80]}")
        fora = True
    if fora:
        o.gravar(SEM_LOGIN, {**x, "teste": time.time()})
        return True
    o.gravar(SEM_LOGIN, {})
    with o.trava_arq:  # os achados que esperavam o login voltam para a frente
        o.gravar(FILA, [{**i, "quando": time.time()} if i.get("novo") else i for i in o.ler(FILA, [])])
    o.log("chat: login da OLX voltou")
    return False


def _deslogou():
    if not o.ler(SEM_LOGIN, {}).get("desde"):
        o.gravar(SEM_LOGIN, {"desde": time.time(), "teste": time.time()})
        o.mandar("⚠️ A OLX deslogou o Chrome do robô no pc1. Entre de novo na conta; os avisos continuam, só as mensagens param.")


def ciclo(urgente=False):
    c = o.cfg()
    if not c.get("chat_ligado", True):
        return
    conv = o.ler(CONVERSAS, {})
    fila = o.ler(FILA, [])
    ativas = [k for k, x in conv.items() if x.get("status") in ("aguardando", "negociando", "decidir")]
    if urgente:  # achado novo: chama o vendedor antes de ler as outras conversas
        ativas = []
    if not fila and not ativas:
        return
    if sem_login():
        return
    limite = int(c.get("chat_max_dia", 20))
    intervalo = int(c.get("chat_intervalo_s", 180))
    buscas = {b["id"]: b for b in o.ler(o.BUSCAS, [])}
    ultimo_envio = max([m.get("t", 0) for x in conv.values() for m in x.get("minhas", [])] + [0])
    with navegador() as pg:
        # 1) respostas dos vendedores nas conversas abertas pelo robô
        for lid in ativas:
            x = conv[lid]
            try:
                _abrir_conversa(pg, lid)
                bolhas = ler_bolhas(pg)
            except Exception as e:
                o.log(f"chat ler {lid}: {e}")
                if "deslogado" in str(e):
                    _deslogou()
                    o.gravar(CONVERSAS, conv)
                    return
                continue
            if ela_escreveu(bolhas, x.get("minhas", [])):
                x["status"] = "da dona"  # ela assumiu: o robô não escreve mais aqui
                continue
            n_vend = sum(1 for l, _ in bolhas if l == "vendedor")
            if n_vend > x.get("lidas_vendedor", 0) and sem_ouvir(bolhas):
                # dona 30/12: não ouve = não responde e não dá como respondido; ela escuta e continua
                if x.get("audio_avisado") != n_vend and o.mandar(
                        f"🎤 <b>{html.escape(x['titulo'] or '')}</b> — {html.escape(x['preco'] or '')}\nO vendedor mandou áudio ou anexo e eu não "
                        "consigo ouvir ou ver. Não respondi nada; escute e continue por lá.\n" + html.escape("\n".join(m for l, m in bolhas[-4:] if l == "vendedor")[:400])
                        + f'\n<a href="https://chat.olx.com.br/?list-id={lid}">Abrir conversa</a> · <a href="{x["url"]}">anúncio</a>'):
                    x["audio_avisado"] = n_vend
                    o.log(f"chat {lid}: áudio ou anexo do vendedor, avisei e não respondi")
                    o.gravar(CONVERSAS, conv)
                continue
            if n_vend <= x.get("lidas_vendedor", 0):
                if time.time() - x.get("inicio", time.time()) > 3 * 86400:
                    x["status"] = "sem resposta"
                continue
            lidas_antes = x.get("lidas_vendedor", 0)
            x["lidas_vendedor"] = n_vend
            b = buscas.get(x["busca"], {"max": "?", "regras": []})
            b = {**b, "max": x.get("teto", b.get("max")), "regras": x.get("regras") or o.regras(b)}  # teto/regras do próprio anúncio
            conversa = "\n".join(f"{'COMPRADORA' if l == 'eu' else 'VENDEDOR'}: {t}" for l, t in bolhas[-20:])
            r = _txt_ia(SEGUINTE.format(como=COMO_PERGUNTAR, titulo=x["titulo"], preco=x["preco"], teto=b.get("max"),
                                        regras="; ".join(o.regras(b)) or "(padrão)", conversa=conversa))
            try:
                d = json.loads(re.search(r"\{.*\}", r or "", re.S).group(0))
            except Exception:
                o.log(f"chat {lid}: IA não devolveu JSON")
                x["lidas_vendedor"] = lidas_antes  # lê de novo na próxima volta
                continue
            ult_vend = next((t for l, t in reversed(bolhas) if l == "vendedor"), "")
            icone = {"comprar": "🟢 VALE COMPRAR", "negociando": "💬", "descartar": "🤔 VOCÊ DECIDE",
                     "aguardar": "⏳"}.get(d.get("veredito"), "💬")
            msg = (f"{icone} <b>{html.escape(x['titulo'] or '')}</b> — {html.escape(x['preco'] or '')}\n"
                   f"Vendedor: <i>“{html.escape(ult_vend[:300])}”</i>\n{html.escape(d.get('resumo') or '')}")
            if d.get("preco_final"):
                msg += f"\n💰 aceitou R$ {d['preco_final']}"
            resp = _limpa(d.get("responder"))
            if FECHA.search(resp):  # 30/12: escreveu "Fechado então, 180"; quem fecha é a dona
                resp = _limpa(_txt_ia("Reescreva esta mensagem para um vendedor da OLX, curta e informal, só com as perguntas e o pedido de preço, "
                                      "sem dizer nem insinuar que a compra está fechada. Responda só o texto: " + resp))
                resp = "" if FECHA.search(resp) else resp
            st_antes = x.get("status")
            decidir = d.get("veredito") == "descartar" or st_antes == "decidir" or bool(DISPENSA.search(resp))
            if decidir:
                resp = ""  # dona 30/12: nunca dispensar vendedor; ela vê e decide
            quieto, chegou = x.get("quieto"), False
            if quieto:
                num = lambda k: isinstance(d.get(k), (int, float)) and not isinstance(d.get(k), bool)
                x["firmware"] = d.get("firmware") or x.get("firmware")
                for k in ("controles", "hd_gb", "jogos_fisicos"):
                    if num(k):
                        x[k] = d[k]
                x["meta"] = o.teto(buscas.get(x["busca"], {"max": x["meta"]}), x)
                x["teto"] = max(int(x["meta"] - x["frete"]), x.get("oferta") or 0)  # aceitou a nossa oferta = avisa
                chegou = num("preco_final") and 0 < d["preco_final"] <= x["teto"] and d.get("veredito") != "descartar"
                if chegou:
                    resp, d["veredito"] = "", "comprar"
                    msg = (f"🎯 <b>CHEGOU NA META</b>: R$ {d['preco_final']:.0f} + frete {x['frete']:.0f} = "
                           f"<b>R$ {d['preco_final'] + x['frete']:.0f}</b> (meta R$ {x['meta']})\n"
                           f"Firmware: {html.escape(str(x['firmware'] or 'ele ainda não disse, perguntar'))}\n" + msg)
                elif d.get("veredito") == "comprar":
                    d["veredito"] = "negociando"
            pode = (len(x.get("minhas", [])) < int(c.get("chat_max_por_conversa", 4)) and _enviadas_hoje(conv) < limite)
            if resp and not pode and quieto:
                decidir = True  # acabou a cota de mensagens desta conversa: ela decide se continua
            if decidir and not chegou:
                msg += f"\n{html.escape(d.get('motivo') or '')}\n✋ Não respondi nada. Se quiser continuar, escreva para ele na conversa."
            if resp and pode:
                espera = intervalo - (time.time() - ultimo_envio)
                if espera > 0:
                    time.sleep(min(espera, intervalo))
                try:
                    enviar(pg, lid, resp)
                    x.setdefault("minhas", []).append({"t": time.time(), "dia": date.today().isoformat(), "txt": resp})
                    ultimo_envio = time.time()
                    msg += f"\n↪️ respondi: <i>{html.escape(resp)}</i>"
                except Exception as e:
                    msg += f"\n⚠️ não consegui responder: {html.escape(str(e))}"
            msg += f'\n<a href="https://chat.olx.com.br/?list-id={lid}">Abrir conversa</a> · <a href="{x["url"]}">anúncio</a>'
            x["status"] = {"comprar": "pronto", "descartar": "descartado"}.get(d.get("veredito"), "negociando")
            if quieto:
                o.log(f"chat {lid}: {d.get('veredito')} preco {d.get('preco_final')} meta {x['teto']} | {d.get('resumo')} | resp {resp!r}")
            if decidir and not chegou:
                x["status"] = "decidir"
            if (chegou or decidir or not quieto) and not o.mandar(msg) and (chegou or decidir):
                x["status"], x["lidas_vendedor"] = st_antes, lidas_antes  # Telegram falhou: tenta de novo
            o.gravar(CONVERSAS, conv)
        # 2) primeiras mensagens da fila
        lidos, novas = {i["listId"] for i in fila}, 0
        fila = sorted((i for i in fila if time.time() - i["quando"] < 3 * 86400), key=lambda i: (not _novo(i), i.get("falta", 0) > 0, not i.get("slim"), not i.get("mil"), i.get("falta", 0)))
        # até 4 conversas novas por volta e 5 mensagens do dia guardadas para responder vendedor
        while fila and novas < 4 and _enviadas_hoje(conv) < _cota(fila[0], limite) and time.time() > o.ler(PAUSA, {}).get("ate", 0):
            item = fila.pop(0)
            lid = item["listId"]
            b = buscas.get(item["busca"])
            if not b or lid in conv:
                continue
            try:
                o.detalhe(item["url"])
            except Exception as e:
                if re.search("410|404", str(e)):
                    o.log(f"chat: {lid} saiu do ar, não chamei")
                    continue
            texto = _limpa(item.get("texto") or _txt_ia(PRIMEIRA.format(como=COMO_PERGUNTAR, titulo=item["titulo"], preco=item["preco"], resumo=item["resumo"],
                                                   itens=item["itens"], duvidas=item["duvidas"] or "nenhuma",
                                                   fotos=item.get("fotos") or "não analisadas",
                                                   regras="; ".join(o.regras(b)) or "(padrão)")))
            if not texto:
                fila.insert(0, item)
                break
            espera = intervalo - (time.time() - ultimo_envio)
            if espera > 0:
                time.sleep(espera)
            try:
                chat_id, bolhas = enviar(pg, lid, texto, so_se_vazia=True)
            except Exception as e:
                o.log(f"chat enviar {lid}: {e}")
                if "deslogado" in str(e):
                    _deslogou()
                    fila.insert(0, item)
                    break
                if "envio recusado" in str(e):
                    fila.insert(0, item)
                    o.gravar(PAUSA, {"ate": time.time() + 12 * 3600, "motivo": str(e)})
                    o.mandar("⏸ A OLX recusou uma mensagem (pode ser o limite). Parei de abrir conversas por 12 horas.\n" + html.escape(str(e)))
                    break
                continue
            if chat_id is None:
                conv[lid] = {**item, "status": "da dona", "inicio": time.time()}  # ela já conversava: não mexe
            else:
                conv[lid] = {**item, "status": "aguardando", "inicio": time.time(), "chat_id": chat_id,
                             "lidas_vendedor": sum(1 for l, _ in bolhas if l == "vendedor"),
                             "minhas": [{"t": time.time(), "dia": date.today().isoformat(), "txt": texto}]}
                ultimo_envio = time.time()
                novas += 1
                o.log(f"chat: 1ª msg em {lid}: {texto!r}")
                if not item.get("quieto"):
                    o.mandar(f"✉️ Perguntei ao vendedor de <b>{html.escape(item['titulo'] or '')}</b> "
                         f"({html.escape(item['preco'] or '')}):\n<i>{html.escape(texto)}</i>")
            o.gravar(CONVERSAS, conv)
            _salva_fila(fila, lidos)
    o.gravar(CONVERSAS, conv)
    _salva_fila(fila, lidos)
