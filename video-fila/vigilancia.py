"""vigilancia.py — vigilância 24 h em camadas (04/11/2026, dona). Tarefa VigilanciaSistema, de 10 em 10 min, oculta.

Dona 04/11: "ter o máximo de conferência que não dependa de IA (é só código) ... 1 vigia deve usar o Gemini 3.8 Flash,
que temos ilimitado, 24 h junto com o medidor; aí adicionamos IA para o consertador e devemos ter um medidor pra ver qual
modelo se dá melhor ... Sonnet web e Argon renovam de 5 em 5 h ... 1min+Sonnet web ... Kiro Sonnet 4.5 não renova mas tem
grande quantidade no mês e é estável ... o Opus é opcional: se os outros derem conta, blz; se não, o Opus permanece; o
próprio Opus conserta/avalia se precisa dele; em último caso o Opus 5.5. Guardar logs de tudo." Revisor reprovou =
DESFAZ sozinho e avisa (dona 04/11).

CAMADA 0 — medidores (código puro, sem IA, toda volta): ritmo de postagem (TikTok/Instagram/solares x mediana 7 dias),
  mesmo erro repetido nos logs (postagem e produção), reel solar perdido (clipe APROVADO e montagem morreu), desktop
  parado com canal abaixo do alvo, canal com 0 dia de reserva. Cada achado = um ALARME com chave (repetido < 6 h não
  abre caso novo; reaparecido < 24 h depois de consertado = "voltou", conta contra quem consertou).
CAMADA 1 — vigia (antigravity/gemini-3-flash, ilimitado): confirma se o alarme é real e acha a causa (arquivo + linha) —
  painel_ia "pergunta". Falso alarme = caso fechado sem gastar o consertador.
CAMADA 2 — consertador: o melhor do PLACAR entre CONSERTADORES que estiver com token agora (ia_reserva.testar; quem
  voltou a ter token entra na hora, como o sentinela). Começa revezando até cada um ter AMOSTRA casos; depois vai o de
  maior nota (aprovado pelo revisor e não voltou em 24 h). painel_ia "propor" + auto_aplicar (backup + desfazer).
CAMADA 3 — revisor (antigravity/claude-opus-4-6-thinking): lê o diff + o alarme e devolve aprovado/motivo/se o Opus
  ainda é necessário nesta categoria. Reprovado = painel_ia.desfazer + aviso. Categoria com DISPENSA aprovações seguidas
  nas últimas 10 (e nada voltou) = revisão dispensada nela (o Opus sai); voltou = o Opus volta. Opus 4.6 sem token =
  cc/claude-opus-5-5 (último caso).
Logs: estado\\vigilancia_casos.jsonl (cada passo), estado\\vigilancia.json (casos abertos + placar), VIGILANCIA.md.
    python vigilancia.py            # uma volta
    python vigilancia.py --simular  # só os medidores (não abre caso, não chama IA)
    python vigilancia.py placar     # notas de cada modelo por categoria
"""
import json
import re
import statistics
import subprocess
import os
import sys
import time
from collections import Counter, defaultdict
from datetime import datetime, timedelta
from pathlib import Path

BASE = Path(__file__).resolve().parent
EST = BASE / "estado" / "vigilancia.json"
CASOS = BASE / "estado" / "vigilancia_casos.jsonl"
DOC = BASE / "VIGILANCIA.md"
sys.path.insert(0, str(BASE))
sys.path.insert(0, r"D:\postador-de-videos\bin")

VIGIA = "antigravity/gemini-3-flash"
CONSERTADORES = ["cw/claude-sonnet-5-5", "gemini-4-argon", "1minopus-sonnetweb", "kr/claude-sonnet-4.5"]
# 23/11 dona: "o vigia atua de 2 formas: a DETECÇÃO pode ser qualquer modelo; o CONSERTO com o melhor disponível —
# Argon ou Hydrogen, senão o Sonnet web, senão o Kiro". Detecção = Gemini 3.8 Flash (ilimitado; Sonnet web se ele
# estiver fora). Conserto = 1º da lista com token, NESSA ORDEM (sem revezamento por placar). VIGIA_CADEIA_ANTIGA=1 volta.
if os.environ.get("VIGIA_CADEIA_ANTIGA") != "1":
    VIGIA = "antigravity/gemini-3-flash"
    CONSERTADORES = ["gemini-4-argon", "gemini/gemini-4-hydrogen", "cw/claude-sonnet-5-5", "kr/claude-sonnet-4.5"]
    ORDEM_FIXA = True
else:
    ORDEM_FIXA = False
SEM_TESTE = set()
# 04/11: o Argon e o misto 1min+Sonnet só existem na ROTA DO VS CODE (proxy 20133); pelo gateway padrão o 1min dava
# "Unable to determine provider" e o painel caía no Kiro (4 consertos gastaram Kiro sem contar), e o teste do Argon
# estourava 60 s (ele leva ~30 s) — nunca entrava. Esses vão com rota="vscode" e são testados por ela (prazo maior).
ROTA_VSCODE = {"gemini-4-argon", "1minopus-sonnetweb"}
ARQ_ROTA_VSCODE = Path(r"C:\Users\Haylla\Desktop\Claude VS Code - Trocar Modelo\settings_5_OPUS-5.5_NORMAL.json")
TESTE_VALE_S = 1800  # resultado do teste de disponibilidade vale 30 min (o Argon leva ~30 s pra responder)
# 04/11 dona: "o Opus 5.5 não precisa estar nessa conta; o 4.6 já deve servir — o 5.5 vai ser usado NO CHAT pra avaliar
# os outros, inclusive as correções do 4.6". Sem o 4.6 com token = o conserto espera a volta dele.
REVISORES = ["antigravity/claude-opus-4-6-thinking"]
AMOSTRA = 3          # casos por consertador antes de escolher pelo placar
DISPENSA = 9         # aprovações nas últimas 10 da categoria (e nada voltou) = revisão do Opus dispensada nela
CASOS_DIA_MAX = 12   # teto de consertos automáticos por dia (todos os modelos)
KIRO_DIA_MAX = 30    # 04/11 dona: Kiro renova 1x/mês e a quantidade é muito grande (o vigia antigo rodou o mês quase todo)
REPETIDO_H, VOLTOU_H = 6, 24
ETAPAS_ABERTAS = {"vigia", "vigia_rodando", "consertar", "consertando", "revisar", "revisando"}
REGRAS_CONSERTO = (
    "REGRAS QUE NÃO SE QUEBRAM: nunca 2 contas no mesmo IP (nem em teste); nada abre janela na tela (rodar_oculto.vbs, "
    "CREATE_NO_WINDOW); não mexer nos workers do PC2 (hipercool); nunca postar público direto (agendado); 1080p mínimo; "
    "não mexer em video-fila\\vigilancia.py, painel_ia.py, avisos.py, ia_reserva.py. Conserte a CAUSA, com o MENOR "
    "diff possível, e prove com log/teste real que funcionou.")


def _agora():
    return datetime.now().isoformat(timespec="seconds")


def _ler():
    try:
        return json.loads(EST.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {"casos": {}, "placar": {}, "alarmes": {}, "dia": {}}


def _gravar(d):
    EST.parent.mkdir(exist_ok=True)
    tmp = EST.with_suffix(".tmp")
    tmp.write_text(json.dumps(d, ensure_ascii=False, indent=1), encoding="utf-8")
    tmp.replace(EST)


def _registro(caso, passo, **extra):
    CASOS.parent.mkdir(exist_ok=True)
    with open(CASOS, "a", encoding="utf-8") as f:
        f.write(json.dumps({"em": _agora(), "caso": caso.get("id"), "categoria": caso.get("categoria"), "passo": passo,
                            **extra}, ensure_ascii=False) + "\n")


def _avisar(texto, importante=True):
    try:
        import avisos
        avisos.enviar("<b>Vigilância</b>\n" + texto, "vigilancia", importante=importante)
    except Exception:  # noqa: BLE001
        pass


# ───────────────────────── CAMADA 0: medidores (sem IA) ─────────────────────────
def _norm(t):
    return re.sub(r"\d+", "N", t)[:100]


def med_postagem(agora):
    import vigia_postagem as vp
    out = []
    for nome, (hoje, normal) in (("tiktok", vp.ritmo(vp._ledger("tiktok_auto_posted.json"), agora)),
                                 ("instagram", vp.ritmo(vp._ledger("instagram_auto_posted.json"), agora)),
                                 ("solares", vp.solares(agora))):
        if normal >= 5 and hoje < 0.5 * normal:
            out.append({"chave": f"ritmo:{nome}", "categoria": f"postagem-{nome}", "projeto": "msenergy" if nome == "solares"
                        else "postador", "titulo": f"{nome}: {hoje} posts até {agora:%H:%M}, normal ~{normal:.0f}",
                        "evidencia": f"ledger/logs de {nome}: hoje {hoje} x mediana 7 dias {normal}"})
    for plat, motivo, n in vp.erros_repetidos(agora):
        out.append({"chave": f"erro:{plat}:{motivo[:60]}", "categoria": f"postagem-{plat}", "projeto": "postador",
                    "titulo": f"{plat}: mesmo erro {n}x em 6 h", "evidencia": f"logs\\{plat}_{agora:%Y%m%d}.log: {motivo}"})
    return out


def med_solar_perdido(agora):
    """Clipe do Veo APROVADO e a montagem morreu logo depois (03/11: CPU 100% matou ffmpeg/ffprobe)."""
    out = []
    for f in Path(r"D:\ms-energy\logs").glob("reel_*.log"):
        try:
            linhas = f.read_text(encoding="utf-8", errors="ignore").splitlines()[-400:]
        except OSError:
            continue
        for i, l in enumerate(linhas):
            if "[QA] clipe APROVADO" in l:
                h = re.match(r"\[(\d\d):(\d\d):(\d\d)\]", l.strip())
                if not h:
                    continue
                quando = agora.replace(hour=int(h.group(1)), minute=int(h.group(2)), second=int(h.group(3)))
                if quando > agora:
                    quando -= timedelta(days=1)
                if (agora - quando).total_seconds() > 3 * 3600:  # só as últimas 3 h (o log tem só a hora)
                    continue
                prox = linhas[i + 1:i + 15]
                if any("PUBLICADO" in x or "[QA] final APROVADO" in x for x in prox):
                    continue
                erro = next((x for x in prox if "ERRO:" in x), None)
                if erro:
                    out.append({"chave": f"solar_perdido:{f.stem}:{_norm(erro)[:50]}", "categoria": "solar-montagem",
                                "projeto": "msenergy", "titulo": f"{f.stem}: clipe do Veo aprovado e a montagem morreu",
                                "evidencia": f"{f}: {l.strip()[:120]} → {erro.strip()[:200]}"})
    return out[-3:]


def med_desktop_parado(agora):
    f = BASE / "logs" / f"controlador_{agora:%Y%m%d}.log"
    try:
        linhas = f.read_text(encoding="utf-8", errors="ignore").splitlines()[-200:]
    except OSError:
        return []
    estados = [l for l in linhas if "| desktop:" in l][-4:]
    nada = [l for l in linhas if "desktop:" in l and "nada pra disparar" in l][-4:]
    if len(estados) >= 4 and all("desktop: LIVRE" in l for l in estados) and len(nada) >= 3:
        return [{"chave": "<SEGREDO_REMOVIDO>", "categoria": "maquina-ociosa", "projeto": "geral",
                 "titulo": "desktop LIVRE 4 voltas seguidas e nada disparado",
                 "evidencia": f"{f}: " + " || ".join(x.strip()[:110] for x in nada[-2:])}]
    return []


def _travados_youtube():
    """slugs/nomes (minusculo, sem espaco) dos canais em contas_travadas.json - tipo removido/identidade/strike."""
    try:
        d = json.loads(Path(r"D:\postador-de-videos\config\contas_travadas.json").read_text(encoding="utf-8-sig"))
    except (OSError, ValueError):
        return set()
    out = set()
    for k, v in d.items():
        if k.startswith("_") or not isinstance(v, dict):
            continue
        for x in (k, v.get("nome", "")):
            x = re.sub(r"[^a-z0-9]", "", str(x).lower())
            if x:
                out.add(x)
    return out


def med_reserva_zero(agora):
    try:
        r = subprocess.run([r"D:\veo\venv\Scripts\python.exe", str(BASE / "reserva_status.py")],
                           capture_output=True, text=True, timeout=300, encoding="utf-8", errors="replace",
                           creationflags=0x08000000)
    except Exception:  # noqa: BLE001
        return []
    zerados = re.findall(r"^\s*0\.0 dias\s+(\S+).*agendados=\s*0\s+prontos=\s*0", r.stdout, re.M)
    # 26/11 OBRA sistema unico: canal REMOVIDO/TRAVADO pelo YouTube (contas_travadas.json, a mesma lista que o
    # postador e o motivos.py usam) nao pode postar -> nao e alarme. VIGIA_RESERVA_TRAVADOS=1 volta a cobrar.
    if os.environ.get("VIGIA_RESERVA_TRAVADOS", "0") != "1":
        trav = _travados_youtube()
        zerados = [c for c in zerados if re.sub(r"[^a-z0-9]", "", re.sub(r"^novo_", "", c.lower())) not in trav]
    return [{"chave": f"reserva_zero:{c}", "categoria": "reserva-canal", "projeto": "cortes",
             "titulo": f"canal {c} com 0 vídeo agendado e 0 pronto (regra: nenhum canal 1 dia sem postar)",
             "evidencia": "reserva_status.py: " + c} for c in zerados]


def med_erro_producao(agora):
    out = []
    for f, proj in ((Path(r"D:\hipercool-materiais\anime") / f"_parceiro_{agora:%Y%m%d}.log", "cortes"),
                    (Path(r"D:\ms-energy\logs") / "gerar_diario.log", "msenergy")):
        try:
            linhas = f.read_text(encoding="utf-8", errors="ignore").splitlines()[-1500:]
        except OSError:
            continue
        c = Counter(_norm(re.sub(r"^.*?(ERROR|ERRO)\W+", "", l)) for l in linhas if re.search(r"\b(ERROR|ERRO)\b", l))
        for motivo, n in c.most_common(2):
            if n >= 5:
                out.append({"chave": f"erro_prod:{f.stem}:{motivo[:60]}", "categoria": f"producao-{proj}",
                            "projeto": proj, "titulo": f"{f.name}: mesmo erro {n}x", "evidencia": f"{f}: {motivo}"})
    return out


def med_qa_shorts(agora):
    """04/11 (pesquisa da madrugada, item qc-skill — sem instalar nada): cada Short já sai com qa.json (pretos,
    congelados, mudos, volume). Ninguém olhava: qa.json das últimas 2 h com ok=false/problemas = alarme."""
    out = []
    limite = time.time() - 2 * 3600
    for q in Path(r"D:\hipercool-materiais\animes recap\shorts").glob("*/qa.json"):
        try:
            if q.stat().st_mtime < limite:
                continue
            j = json.loads(q.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            continue
        if j.get("ok") is False or j.get("problemas"):
            out.append({"chave": f"qa:{q.parent.name}", "categoria": "qualidade-short", "projeto": "cortes",
                        "titulo": f"Short {q.parent.name} saiu com problema de qualidade",
                        "evidencia": f"{q}: {json.dumps({k: j.get(k) for k in ('problemas', 'pretos', 'congelados', 'mudos', 'loudness_lufs')}, ensure_ascii=False)[:300]}"})
    return out


def med_qa_longos(agora):
    """04/11 (claude-38/claude-49): o QA dos LONGOS roda no Kaggle e o qa.json vem para animes recap\\na_nuvem\\<nome>\\
    (mesmo formato do dos Shorts); o postar_longos só avisa e posta assim mesmo. qa.json das últimas 6 h com problema."""
    out = []
    limite = time.time() - 6 * 3600
    for q in Path(r"D:\hipercool-materiais\animes recap\na_nuvem").glob("*/qa.json"):
        try:
            if q.stat().st_mtime < limite:
                continue
            j = json.loads(q.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            continue
        if j.get("ok") is False or j.get("problemas"):
            out.append({"chave": f"qa_longo:{q.parent.name}", "categoria": "qualidade-longo", "projeto": "cortes",
                        "titulo": f"longo {q.parent.name} saiu com problema de qualidade",
                        "evidencia": f"{q}: {json.dumps({k: j.get(k) for k in ('problemas', 'pretos', 'congelados', 'mudos', 'loudness_lufs')}, ensure_ascii=False)[:300]}"})
    return out


def med_capas_longos(agora):
    """04/11 (dona: "temos problemas de capa que não sai direito"): longo subido nos últimos 3 dias sem as capas B/C do
    teste A/B (thumbs_ab < 2) ou aberto há 24 h+ sem acabamento (extras_ledger: A/B + comentário fixado). Achado na
    madrugada: o extras_ledger ignorava o projeto longo_recap — nenhum longo tinha recebido o teste A/B."""
    out = []
    led = Path(r"D:\postador-de-videos\logs\uploads_ledger.jsonl")
    try:
        est = json.loads(Path(r"D:\postador-de-videos\_analise\extras_ledger.json").read_text(encoding="utf-8"))
        linhas = led.read_text(encoding="utf-8").splitlines()[-400:]
    except (OSError, ValueError):
        return out
    for l in linhas:
        try:
            r = json.loads(l)
        except ValueError:
            continue
        if r.get("projeto") != "longo_recap" or not r.get("video_id"):
            continue
        try:
            ts = datetime.fromisoformat(str(r.get("ts"))[:19])
            pub = datetime.fromisoformat(str(r.get("publish_at") or r.get("ts"))[:19].replace("Z", ""))
        except ValueError:
            continue
        if agora - ts > timedelta(days=3):
            continue
        try:
            ficha = json.loads((Path(r["caminho"]).parent / "postar.json").read_text(encoding="utf-8"))
        except (OSError, ValueError, KeyError):
            ficha = {}
        # 14/11: 25 alarmes "falso" em 13/11 — canal com recursos avançados negados não faz A/B (só a capa A é o
        # certo, critério da dona) e o modo "capa depois" não grava thumbs_ab. Só cobra B/C de canal que pode A/B.
        # VIGIA_AB_TODOS=1 volta a cobrar de todos.
        sem_ab = False
        if os.environ.get("VIGIA_AB_TODOS") != "1":
            try:
                if r"D:\recapd-ambientes\producao\colab" not in sys.path:
                    sys.path.insert(0, r"D:\recapd-ambientes\producao\colab")
                import capas_depois
                sem_ab = capas_depois._sem_ab(r.get("canal")) or bool(ficha.get("capa_depois"))
            except Exception:  # noqa: BLE001
                sem_ab = False
        if not sem_ab and len(ficha.get("thumbs_ab") or []) < 2:
            out.append({"chave": f"capas_ab:{r['video_id']}", "categoria": "capa-longo", "projeto": "cortes",
                        "titulo": f"longo {r['video_id']} ({r.get('canal')}) sem as capas B/C do teste A/B",
                        "evidencia": f"{r.get('caminho')} postar.json thumbs_ab={ficha.get('thumbs_ab')}"})
        if agora - pub > timedelta(hours=27) and r["video_id"] not in est:  # publish_at em UTC: folga de 3 h
            out.append({"chave": f"acabamento:{r['video_id']}", "categoria": "capa-longo", "projeto": "postador",
                        "titulo": f"longo {r['video_id']} aberto há 24 h+ sem acabamento (A/B + comentário fixado)",
                        "evidencia": f"extras_ledger.json sem {r['video_id']} (publish_at {r.get('publish_at')})"})
    return out


def med_facebook(agora):
    """20/11: Páginas do Facebook (postar_facebook_paginas.py). Depois das 22 h: Página ativa sem nenhum Reel no dia;
    a qualquer hora: o mesmo erro 3x em 6 h na mesma Página. A escada (fb_escada.py) já segura bloqueio sozinha."""
    import json as _j
    base = Path(r"D:\postador-de-videos")
    try:
        cfg = _j.loads((base / "config" / "facebook_paginas.json").read_text(encoding="utf-8"))
        reg = _j.loads((base / "logs" / "facebook_paginas.json").read_text(encoding="utf-8"))
    except Exception:
        return []
    out, hoje = [], f"{agora:%Y-%m-%d}"
    corte = (agora - timedelta(hours=6)).isoformat()
    for ch, pag in cfg.get("paginas", {}).items():
        if pag.get("pausada"):
            continue
        posts = [x for x in reg.get("postados", {}).get(ch, []) if x["quando"].startswith(hoje)]
        if agora.hour >= 22 and not posts and (pag.get("_criada", "")[:10] != hoje):
            out.append({"chave": f"facebook:sem_post:{ch}", "categoria": "postagem-facebook", "projeto": "postador",
                        "titulo": f"Facebook {pag['nome']}: 0 Reels hoje",
                        "evidencia": "logs\\facebook_paginas.json sem postagem hoje; ver logs\\facebook_paginas.log"})
        erros = [m for k, m in (reg.get("erros", {}).get(ch) or {}).items() if k >= corte[:19]]
        for m, n in Counter(_norm(x) for x in erros).items():
            if n >= 3:
                out.append({"chave": f"facebook:erro:{ch}:{m[:40]}", "categoria": "postagem-facebook", "projeto": "postador",
                            "titulo": f"Facebook {pag['nome']}: mesmo erro {n}x em 6 h", "evidencia": m})
    return out


def med_sem_sucesso(agora):
    """20/11 dona ("isso já está assim há uma semana, não pode acontecer; tinha que ser consertado automaticamente pelo
    vigia"): os carrosséis da Advance/Globo falharam 8 dias seguidos (390/404 erros) e o vigia não via — ele só olhava o
    TOTAL de posts das solares (os Reels seguiam saindo). Agora cada processo de config_processos_vigiados.json tem o
    seu prazo: sem a palavra de sucesso no log há mais de max_h horas = problema; o mesmo erro >= erro_max (20) vezes
    nas últimas 12 h sem sucesso também. A hora vem do "[dd/mm/aaaa hh:mm" do cabeçalho ou do mtime do arquivo.
    VIGIA_SEM_SUCESSO=0 desliga."""
    import json as _j
    import os as _o
    if _o.environ.get("VIGIA_SEM_SUCESSO", "1") == "0":
        return []
    try:
        cfg = _j.loads((Path(__file__).resolve().parent / "config_processos_vigiados.json").read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return []
    out = []
    for pr in cfg.get("processos", []):
        f = Path(pr["log"].replace("{hoje}", f"{agora:%Y%m%d}"))  # log diário: tiktok_{hoje}.log
        try:
            linhas = f.read_text(encoding="utf-8", errors="ignore").splitlines()[-6000:]
        except OSError:
            continue
        dia = None  # data do último cabeçalho "[20/11/2026 ..." visto (as linhas de dentro só têm a hora)
        ultimo_ok, erros = None, []
        # log sem data nenhuma (só "[hh:mm:ss]"): sucesso nas últimas 300 linhas conta na hora do arquivo (mtime)
        tem_data = any(re.match(r"\[\d\d/\d\d|\d{4}-\d\d-\d\d[ T]\d\d:", l) for l in linhas)
        if not tem_data:
            # log diário ({hoje}) = o arquivo inteiro é de hoje; log corrido = só o fim conta
            if any(re.search(pr["sucesso"], l) for l in (linhas if "{hoje}" in pr["log"] else linhas[-300:])):
                ultimo_ok = datetime.fromtimestamp(f.stat().st_mtime)
            linhas = []
        for l in linhas:
            m = re.match(r"\[(\d\d)/(\d\d)/(\d{4})[ ,]+(\d{1,2}):(\d\d)", l)
            if m:
                dia = datetime(int(m.group(3)), int(m.group(2)), int(m.group(1)), int(m.group(4)), int(m.group(5)))
            m3 = re.match(r"(\d{4})-(\d\d)-(\d\d)[ T](\d\d):(\d\d)", l)  # 20/11: logging do Python (midia.log)
            if m3:
                dia = datetime(int(m3.group(1)), int(m3.group(2)), int(m3.group(3)), int(m3.group(4)), int(m3.group(5)))
            m2 = re.match(r"\[(\d\d)/(\d\d) (\d\d):(\d\d)", l)
            if m2:
                dia = datetime(agora.year, int(m2.group(2)), int(m2.group(1)), int(m2.group(3)), int(m2.group(4)))
                if dia > agora + timedelta(hours=1):  # 01/12: em janeiro, linhas de dezembro nao viram futuro
                    dia = dia.replace(year=agora.year - 1)
            if re.search(pr["sucesso"], l):  # regex (texto simples também funciona)
                ultimo_ok = dia or ultimo_ok
            elif re.search(r"(ERRO|ERROR|erro:|falhou|recusad)", l):
                erros.append((dia, _norm(re.sub(r"^\[[^]]*\]\s*", "", l))[:120]))
        # processo com marca de sucesso nova: "desde" = só cobra depois disso (sem histórico ainda)
        # 08/12: log diario logo depois da meia-noite ainda nao tem sucesso -> dava "9999 h" falso; olha o de ontem
        if ultimo_ok is None and "{hoje}" in pr["log"]:
            ontem = agora - timedelta(days=1)
            try:
                lo = Path(pr["log"].replace("{hoje}", f"{ontem:%Y%m%d}")).read_text(encoding="utf-8", errors="ignore").splitlines()
            except OSError:
                lo = []
            for l in lo:
                if re.search(pr["sucesso"], l):
                    mh = re.search(r"\[(\d{1,2}):(\d\d)", l)
                    ultimo_ok = ontem.replace(hour=int(mh.group(1)), minute=int(mh.group(2)), second=0) if mh else ultimo_ok
        if ultimo_ok is None and pr.get("desde"):
            try:
                ultimo_ok = datetime.fromisoformat(pr["desde"])
            except ValueError:
                pass
        horas = (agora - ultimo_ok).total_seconds() / 3600 if ultimo_ok else 9999
        if horas > float(pr.get("max_h", 30)):
            recentes = [e for d, e in erros if d and (agora - d).total_seconds() < 12 * 3600]
            motivo = Counter(recentes).most_common(1)[0] if recentes else ("sem erro no log", 0)
            out.append({"chave": f"sem_sucesso:{pr['nome']}", "categoria": f"sem-sucesso-{pr.get('projeto', 'geral')}",
                        "projeto": pr.get("projeto", "geral"),
                        "titulo": f"{pr['nome']}: sem sucesso há {horas:.0f} h (limite {pr.get('max_h', 30)} h)",
                        "evidencia": f"{f}: último '{pr['sucesso']}' em "
                                     f"{ultimo_ok:%d/%m %H:%M}" if ultimo_ok else f"{f}: nenhum '{pr['sucesso']}' no log"
                        + f"; erro mais repetido 12 h ({motivo[1]}x): {motivo[0]}", "urgente": True})
    return out


def med_celulares(agora):
    """23/11 dona: vigiar também a postagem pelos celulares (canal_pronto / noite_encher), sem chat aberto.
    Laços parados, nenhum post OK há horas no dia, conferência acumulada, mesmo erro repetido, celular fora do adb."""
    import json as _j
    import subprocess as _sp
    pasta = Path(r"D:\projeto celular sub controle")
    cp = pasta / "canal_pronto"
    out = []

    def caso(chave, titulo, evidencia, urgente=False):
        out.append({"chave": f"celulares:{chave}", "categoria": "postagem-celulares", "projeto": "celulares",
                    "titulo": titulo, "evidencia": evidencia[:600], "urgente": urgente})

    # 1) laços vivos (o garantir_noite religa; aqui só aponta se ficaram mortos)
    try:
        r = _sp.run(["powershell", "-NoProfile", "-Command",
                     "Get-CimInstance Win32_Process -Filter \"Name='python.exe'\" | ForEach-Object { $_.CommandLine }"],
                    capture_output=True, text=True, timeout=90, creationflags=0x08000000)
        linhas = [l.strip().rstrip('"').strip() for l in (r.stdout or "").splitlines() if "noite_encher" in l]
        for modo in ("laco", "laco_postar", "laco_conferir"):
            if r.stdout and not any(l.endswith(" " + modo) or l.endswith('" ' + modo) for l in linhas):
                caso(f"laco_morto:{modo}", f"celulares: laço {modo} do noite_encher não está rodando",
                     f"nenhum processo 'noite_encher.py {modo}'; garantir_noite (tarefa CelularesEncher) deveria religar",
                     urgente=True)
    except Exception:  # noqa: BLE001
        pass
    # 2) posts: nenhum OK há 3 h entre 10h e 23h, com pedido pendente na fila
    try:
        tent = []
        for l in (pasta / "postagens_celular.jsonl").read_text("utf-8", errors="replace").splitlines()[-400:]:
            try:
                tent.append(_j.loads(l))
            except ValueError:
                pass
        hoje = [t for t in tent if str(t.get("quando", "")).startswith(f"{agora:%Y-%m-%d}")]
        oks = [t for t in hoje if t.get("resultado") == "ok"]
        pend = sum(1 for a in (cp / "pedidos").glob("*.json")
                   if '"estado": "pendente"' in a.read_text("utf-8", errors="replace"))
        ult = max((datetime.strptime(t["quando"][:16], "%Y-%m-%d %H:%M") for t in oks), default=None)
        if 10 <= agora.hour < 23 and pend and (ult is None or (agora - ult).total_seconds() > 3 * 3600) and len(hoje) >= 3:
            caso("sem_post_ok", f"celulares: nenhum post OK há 3 h+ ({len(oks)} ok de {len(hoje)} hoje, {pend} na fila)",
                 f"último ok: {ult}; postagens_celular.jsonl; log canal_pronto\\noite_encher.log")
        # 3) mesmo erro 4x+ nas últimas 6 h
        from collections import Counter
        recentes = [t for t in tent if t.get("resultado") != "ok" and t.get("quando")
                    and (agora - datetime.strptime(t["quando"][:16], "%Y-%m-%d %H:%M")).total_seconds() < 6 * 3600]
        for motivo, n in Counter(str(t.get("motivo"))[:80] for t in recentes).most_common(2):
            if n >= 4:
                caso(f"erro:{motivo[:50]}", f"celulares: mesmo erro {n}x em 6 h",
                     f"postagens_celular.jsonl motivo: {motivo}; prints em {pasta}\\prints")
    except Exception:  # noqa: BLE001
        pass
    # 4) conferência acumulada (vídeo pronto esperando olho humano/agente)
    try:
        conf = [a.stem for a in (cp / "pedidos").glob("*.json")
                if '"estado": "conferir"' in a.read_text("utf-8", errors="replace")]
        if len(conf) >= 6:
            caso("conferir_acumulado", f"celulares: {len(conf)} vídeos esperando conferência da troca da @",
                 "pedidos em estado conferir: " + ", ".join(conf[:8]))
    except Exception:  # noqa: BLE001
        pass
    # 5) celular fora do adb (todos os 5 do canal_pronto)
    try:
        r = _sp.run([r"D:\tools\platform-tools\adb.exe", "devices"], capture_output=True, text=True, timeout=30,
                    creationflags=0x08000000)
        ok = {l.split()[0] for l in (r.stdout or "").splitlines() if l.endswith("\tdevice")}
        fora = [s for s in ("192.168.18.50:5555", "100.75.139.24:5555", "100.87.168.9:5555", "100.117.134.73:5555",
                            "100.103.218.7:5555") if s not in ok]
        if len(fora) >= 2:
            caso("adb_fora", f"celulares: {len(fora)} celulares fora do adb",
                 "fora: " + ", ".join(fora) + " — reconectar com `adb connect <ip>:5555` (nunca kill-server)")
    except Exception:  # noqa: BLE001
        pass
    # 6) 02/12: guarda do garantir_noite (ponte de proxy, proxy de cada celular, modo aviao, A2 enxuto, lacos,
    #    cadeado). Ela conserta sozinha; aqui so acusa se a guarda parou ou se algo continua ruim.
    try:
        g = _j.loads((cp / "_guarda_celulares.json").read_text("utf-8"))
        idade = (agora - datetime.fromisoformat(g["quando"])).total_seconds() / 60
        if idade > 75:  # CelularesEncher roda de 30 em 30 min
            caso("guarda_parada", f"celulares: guarda do garantir_noite parada ha {idade:.0f} min",
                 "canal_pronto\\_guarda_celulares.json velho; tarefa CelularesEncher roda garantir_noite.py", urgente=True)
        ruins = [k for k in g.get("ruins", []) if not k.endswith("_adb")]  # adb fora ja tem o medidor 5
        if ruins:
            caso("guarda_ruim", f"celulares: guarda com problema: {', '.join(ruins)[:120]}",
                 "; ".join(f"{k}: {g['itens'][k]['detalhe']}" for k in ruins))
    except FileNotFoundError:
        pass
    except Exception as e:  # noqa: BLE001
        caso("guarda_ilegivel", "celulares: _guarda_celulares.json ilegivel", str(e))
    return out


def med_ronda(agora):
    """26/11 dona ("o vigia já faz muitas correções mas está fora de muita coisa"): a RONDA GERAL da Omarchy
    (claude-central/ronda/ronda.sh, de hora em hora) enxerga o que este vigia não mede (tarefas agendadas com erro,
    tarefas atrasadas, produção parada por tipo de vídeo, laços parados, notebooks com serviço falho/disco/RAM,
    Tracebacks novos, Instagram sem post...). Ela grava estado/ronda_achados.json SÓ com o que dá para consertar sem a
    dona (senha, captcha, celular, conta, VPS de produção ficam de fora, vão só pro Telegram). Aqui eles viram casos
    normais (mesma dedup, mesmo consertador, mesmo revisor). Arquivo com mais de 3 h = ronda parada = ignora (o cão de
    guarda RondaCaoGuarda já avisa). VIGIA_RONDA=0 desliga."""
    if os.environ.get("VIGIA_RONDA", "1") == "0":
        return []
    dados = []
    # 26/11: alem da ronda, os achados do vigia_geral.py (que virou sensor) entram aqui
    for f, idade_max in ((BASE / "estado" / "ronda_achados.json", 3 * 3600),
                         (BASE / "estado" / "vigia_geral_achados.json", 6 * 3600)):
        try:
            if (agora.timestamp() - f.stat().st_mtime) > idade_max:
                continue
            itens = json.loads(f.read_text(encoding="utf-8-sig") or "[]")
        except (OSError, ValueError):
            continue
        for a in itens:
            if isinstance(a, dict) and a.get("em"):
                try:
                    if (agora - datetime.fromisoformat(a["em"])).total_seconds() > idade_max:
                        continue
                except ValueError:
                    pass
            dados.append(a)
    out = []
    for a in dados[:30]:
        if not isinstance(a, dict) or not a.get("chave") or not a.get("titulo"):
            continue
        out.append({"chave": "<SEGREDO_REMOVIDO>" + str(a["chave"])[:120], "categoria": "ronda-" + str(a.get("categoria", "geral")),
                    "projeto": str(a.get("projeto", "geral")), "titulo": str(a["titulo"])[:200],
                    "evidencia": str(a.get("evidencia", a["titulo"]))[:1500]})
    return out



# 02/12 dona: "que o vigia acompanhe tudo pra garantir que tudo que fizemos continue de pé"
SOLAR_LOGINS = {  # perfil do cofre -> (site, cookie que prova o login)
    "ig_msenergycap": ("instagram", "sessionid"), "ig_solar_nova": ("instagram", "sessionid"),
    "ig_globosolarenergiag": ("instagram", "sessionid"), "msenergypara": ("facebook", "c_user"),
}
SOLAR_TAREFAS = ("MSEnergy_PostarInsta", "MSEnergy_Carrossel", "MSEnergy_PostarTikTok", "MSEnergy_PostarFB",
                 "AdvanceSolar_Reel", "AdvanceSolar_Carrossel", "GloboSolar_Reel", "GloboSolar_Carrossel",
                 "ClaudeCodeVideo", "VigilanciaSistema")
SOLAR_MARCAS = [  # correçao feita -> texto que tem que continuar no arquivo
    (r"D:\ms-energy\bin\carrossel_ms.py", "_fechar_limpo", "carrossel MS fecha o Chrome pelo CDP (grava o login)"),
    (r"D:\postador-de-videos\bin\postar_ms_energy.py", "_fechar_limpo", "Reel MS fecha o Chrome pelo CDP"),
    (r"D:\postador-de-videos\bin\postar_ms_energy.py", "DESLOGADO", "Reel MS para a fila quando deslogado"),
    (r"D:\claude-code-video\gerar.py", "psutil.Process(pid)", "trava do gerar.py confere se o PID é mesmo dele"),
    (r"D:\video-fila\avisos.py", "checkpoint", "aviso de checkpoint sai na hora"),
    (r"D:\video-fila\config_processos_vigiados.json", "MS Energy Reels Instagram", "vigia dos posts da MS"),
]


def _cookie_ok(perfil, site, nome):
    """True/False = tem/nao tem o cookie de sessao; None = nao deu pra ler (Chrome aberto segurando o arquivo)."""
    import sqlite3
    import tempfile
    src = Path(rf"D:\logins-google\cofre\perfis\{perfil}\Default\Network\Cookies")
    if not src.exists():
        return None
    tmp = Path(tempfile.gettempdir()) / f"vig_ck_{perfil}.db"
    try:
        shutil_copy = __import__("shutil").copy2
        shutil_copy(src, tmp)
        con = sqlite3.connect(str(tmp))
        try:
            n = con.execute("SELECT count(*) FROM cookies WHERE host_key LIKE ? AND name=?",
                            (f"%{site}%", nome)).fetchone()[0]
        finally:
            con.close()
        return n > 0
    except Exception:  # noqa: BLE001
        return None
    finally:
        tmp.unlink(missing_ok=True)


def _tarefas_estado(nomes):
    lista = ",".join(f"'{n}'" for n in nomes)
    ps = (f"@({lista}) | ForEach-Object {{ $t = Get-ScheduledTask -TaskName $_ -ErrorAction SilentlyContinue; "
          "if ($t) { $i = $t | Get-ScheduledTaskInfo; '{0}|{1}|{2}|{3}' -f $t.TaskName, $t.State, $i.LastTaskResult, "
          "$i.LastRunTime.ToString('s') } else { '{0}|SUMIU||' -f $_ } }")
    try:
        r = subprocess.run(["powershell", "-NoProfile", "-Command", ps], capture_output=True, text=True, timeout=180,
                           encoding="utf-8", errors="replace", creationflags=0x08000000)
        return [l.split("|") for l in (r.stdout or "").splitlines() if l.count("|") == 3]
    except subprocess.TimeoutExpired:
        return []  # PC carregado: retorna vazio, não quebra o medidor


def med_saude_solar(agora):
    out, dona = [], []
    if os.environ.get("VIGIA_SAUDE_SOLAR", "1") == "0":
        return out
    # 1) login das contas (só lê o cookie no disco)
    for perfil, (site, nome) in SOLAR_LOGINS.items():
        if _cookie_ok(perfil, site, nome) is False:
            dona.append(f"conta {perfil} DESLOGADA no {site} (sem o cookie de login no cofre). A postagem dela vai "
                        f"falhar até logar de novo no Chrome do cofre.")
    # 2) pausa de checkpoint e conta deslogada no log da última rodada
    if Path(r"D:\ms-energy\logs\checkpoint_ig.json").exists():
        dona.append("conta @msenergycap: o Instagram pediu verificaçao (checkpoint_ig.json) - carrossel da MS pausado. "
                    "Confirmar a identidade e apagar D:\\ms-energy\\logs\\checkpoint_ig.json.")
    for log_, marca in ((r"D:\ms-energy\videos\cron_postar_insta.log", "DESLOGADO"),
                        (r"D:\ms-energy\logs\carrossel.log", "Logado: False"),
                        (r"D:\ms-energy\videos\cron_postar_fb.log", "deslogada")):
        try:
            cauda = Path(log_).read_text(encoding="utf-8", errors="ignore").splitlines()[-60:]
        except OSError:
            continue
        ini = max((i for i, l in enumerate(cauda) if l.startswith("[") and "===" in l), default=0)
        if any(marca in l for l in cauda[ini:]):
            dona.append(f"conta da MS Energy deslogada na última rodada ({Path(log_).name}: '{marca}'). Logar de novo.")
    # 3) tarefas agendadas
    for nome, estado, res, quando in _tarefas_estado(SOLAR_TAREFAS):
        if estado in ("Disabled", "SUMIU"):
            out.append({"chave": f"saude:tarefa:{nome}", "categoria": "saude-solar", "projeto": "msenergy",
                        "titulo": f"tarefa {nome} {'DESLIGADA' if estado == 'Disabled' else 'SUMIU'}",
                        "evidencia": f"Get-ScheduledTask {nome}: {estado}", "urgente": True})
        elif res not in ("0", "267009", "267011", "") and estado != "Running":
            out.append({"chave": f"saude:tarefa_erro:{nome}", "categoria": "saude-solar", "projeto": "msenergy",
                        "titulo": f"tarefa {nome} terminou com erro {res}",
                        "evidencia": f"última rodada {quando}, LastTaskResult={res}"})
    # 4) trava do gerar.py presa por processo que nao é ele
    trava = Path(r"D:\claude-code-video\estado\gerar.lock")
    if trava.exists() and (agora.timestamp() - trava.stat().st_mtime) > 3 * 3600:
        try:
            import psutil
            pid = int(trava.read_text().strip() or 0)
            vivo = pid and any("gerar.py" in x for x in psutil.Process(pid).cmdline())
        except Exception:  # noqa: BLE001
            vivo = False
        if not vivo:
            out.append({"chave": "<SEGREDO_REMOVIDO>", "categoria": "saude-solar", "projeto": "claude-code-video",
                        "titulo": "gerar.lock preso há mais de 3 h por processo que nao é o gerar.py",
                        "evidencia": f"{trava} = {trava.read_text().strip()}", "urgente": True})
    # 5) as correçoes continuam no código
    for arq, marca, o_que in SOLAR_MARCAS:
        try:
            if marca not in Path(arq).read_text(encoding="utf-8", errors="ignore"):
                out.append({"chave": f"saude:regressao:{Path(arq).name}:{marca}", "categoria": "saude-solar",
                            "projeto": "msenergy", "titulo": f"correçao DESFEITA: {o_que}",
                            "evidencia": f"{arq} nao tem mais '{marca}' (alguém sobrescreveu?)", "urgente": True})
        except OSError:
            pass
    # pendência de conta = só a dona resolve: direto pro Telegram (o portao segura repetido por 12 h), sem caso de IA
    for t in dona:
        _avisar("🔐 PRECISA DE VOCÊ - " + t)
    return out


MEDIDORES = (med_saude_solar, med_postagem, med_facebook, med_sem_sucesso, med_solar_perdido, med_desktop_parado, med_reserva_zero, med_erro_producao, med_qa_shorts,
             med_capas_longos, med_qa_longos, med_celulares, med_ronda)


def medir(agora):
    achados = []
    for m in MEDIDORES:
        try:
            achados += m(agora)
        except Exception as e:  # noqa: BLE001 — um medidor quebrado não derruba os outros
            achados.append({"chave": f"medidor_quebrado:{m.__name__}", "categoria": "vigilancia", "projeto": "geral",
                            "titulo": f"medidor {m.__name__} quebrou", "evidencia": f"{type(e).__name__}: {e}"})
    return achados


# ───────────────────────── placar ─────────────────────────
def _nota(placar, modelo, cat=None):
    p = placar.get(modelo, {})
    linhas = [v for k, v in p.items() if cat is None or k == cat]
    t = sum(x.get("tentativas", 0) for x in linhas)
    bom = sum(x.get("aprovados", 0) - x.get("voltou", 0) for x in linhas)
    return t, (bom / t if t else 0.0)


def _pontuar(d, modelo, cat, campo, n=1):
    d["placar"].setdefault(modelo, {}).setdefault(cat, {"tentativas": 0, "aprovados": 0, "reprovados": 0, "voltou": 0,
                                                         "falhou": 0})[campo] += n


def _testar_vscode(modelo):
    """None = respondeu pela rota do VS Code; senão o erro."""
    import urllib.request
    vs = json.loads(ARQ_ROTA_VSCODE.read_text(encoding="utf-8"))
    ev = {x["name"]: x["value"] for x in vs["claudeCode.environmentVariables"]}
    base, tok = ev["ANTHROPIC_BASE_URL"].rstrip("/"), ev["ANTHROPIC_AUTH_TOKEN"]
    corpo = json.dumps({"model": modelo, "max_tokens": 5, "messages": [{"role": "user", "content": "responda só: ok"}]})
    req = urllib.request.Request(base + "/v1/messages", corpo.encode(), {
        "Content-Type": "application/json", "anthropic-version": "2023-06-01", "x-api-key": tok,
        "Authorization": "Bearer " + tok})
    try:
        urllib.request.urlopen(req, timeout=200).read()
        return None
    except Exception as e:  # noqa: BLE001
        return f"{type(e).__name__}: {str(e)[:120]}"


def _volta_em(modelo):
    """04/11 (dona: "não precisa ficar 5 h fora; fica até o aviso de que o token voltou — os monitores já sabem a hora"):
    timestamp de quando o modelo volta a ter token. Antigravity (Opus 4.6) e Claude (Opus 5.5): a hora REAL de volta
    das contas no OmniRoute (sentinela_credito); com conta com crédito = 10 min. Sonnet web: conta em 429 sai 10 min.
    Argon: cota da conta volta em < 1 h. Kiro (conta-gota) e 1min (visita diária): virada do dia (00:05)."""
    agora = time.time()
    prov = "antigravity" if modelo.startswith("antigravity/") else "claude" if modelo.startswith("cc/") else None
    if prov:
        try:
            sys.path.insert(0, "D:\\")
            import sentinela_credito as sc
            r = sc.consultar(prov)
            if r.get("com_credito", 0) > 0:
                return agora + 600
            vs = [datetime.fromisoformat(v.replace("Z", "+00:00")).timestamp() for v in r.get("voltas") or []]
            futuras = [v for v in vs if v > agora]
            if futuras:
                return min(futuras) + 60
        except Exception:  # noqa: BLE001
            pass
        return agora + 1800
    if modelo.startswith("cw/") or modelo == "1minopus-sonnetweb":
        # 04/11 dona: o 1min é só REFORÇO do Sonnet 5.5 web (planeja); acabou o 1min no dia, o combo segue com o
        # Sonnet web — então o combo volta junto com o Sonnet web (10 min), não na virada do dia
        return agora + 600
    if modelo == "gemini-4-argon":
        return agora + 2700
    if modelo.startswith("kr/"):
        # 04/11 dona: "o Kiro é diferente: vira 1 vez por mês e a quantidade é muito grande" — renova dia 1, 00:00 UTC
        from datetime import timezone as _tz
        u = datetime.now(_tz.utc)
        prox = (u.replace(day=1, hour=0, minute=5, second=0, microsecond=0) + timedelta(days=32)).replace(day=1)
        return prox.timestamp()
    if modelo.startswith("1min"):  # crédito da visita diária
        amanha = datetime.now().replace(hour=0, minute=5, second=0, microsecond=0) + timedelta(days=1)
        return amanha.timestamp()
    return agora + 1800


def _vigia_vivo(d):
    """23/11: detecção = qualquer modelo — VIGIA (Gemini 3.8 Flash); fora dele, o Sonnet web."""
    if not _disponivel(VIGIA, d):
        return "cw/claude-sonnet-5-5" if VIGIA != "cw/claude-sonnet-5-5" else "antigravity/gemini-3-flash"
    return VIGIA


def _disponivel(modelo, d):
    if time.time() < d.get("fora", {}).get(modelo, 0):
        return False
    import ia_reserva
    if ia_reserva.eh_kiro(modelo) and d["dia"].get("kiro", 0) >= KIRO_DIA_MAX:
        return False
    cache = d.setdefault("teste", {}).get(modelo)
    if cache and cache[1] and time.time() - cache[0] < TESTE_VALE_S:
        return True  # só o "tem token" fica guardado; sem token = fora ATÉ A HORA DE VOLTA (abaixo)
    try:
        ok = (_testar_vscode(modelo) if modelo in ROTA_VSCODE else ia_reserva.testar(modelo)) is None
    except Exception:  # noqa: BLE001
        ok = False
    d["teste"][modelo] = [time.time(), ok]
    if not ok:
        d.setdefault("fora", {})[modelo] = _volta_em(modelo)
    return ok


def escolher_consertador(d, cat):
    if ORDEM_FIXA:  # 23/11 dona: o melhor disponível, na ordem
        return next((m for m in CONSERTADORES if _disponivel(m, d)), None)
    vivos = [m for m in CONSERTADORES if _disponivel(m, d)]
    if not vivos:
        return None
    pouca = [m for m in vivos if _nota(d["placar"], m)[0] < AMOSTRA]
    if pouca:  # revezamento até cada um ter a amostra (o Kiro por último: ele acaba no mês)
        return sorted(pouca, key=lambda m: (_nota(d["placar"], m)[0], m.startswith("kr/")))[0]
    return max(vivos, key=lambda m: (_nota(d["placar"], m, cat)[1] if _nota(d["placar"], m, cat)[0] else
                                     _nota(d["placar"], m)[1], not m.startswith("kr/")))


def revisao_dispensada(cat):
    """Últimas 10 revisões da categoria: >= DISPENSA aprovadas e nenhuma que voltou = o Opus sai dela."""
    ult = []
    try:
        for l in CASOS.read_text(encoding="utf-8").splitlines():
            j = json.loads(l)
            if j.get("categoria") == cat and j.get("passo") in ("aprovado", "desfeito", "voltou"):
                ult.append(j["passo"])
    except (OSError, ValueError):
        return False
    ult = ult[-10:]
    return len(ult) >= 10 and ult.count("aprovado") >= DISPENSA and "voltou" not in ult


# ───────────────────────── casos (camadas 1-3) ─────────────────────────
def abrir_casos(d, achados, agora):
    for a in achados:
        ch = a["chave"]
        ult = d["alarmes"].get(ch)
        if ult and (agora - datetime.fromisoformat(ult["em"])).total_seconds() < REPETIDO_H * 3600:
            continue
        # 25/11 (levantamento: 195 casos 'consertar' presos, reserva_zero do mesmo canal reaberto a cada 6 h — 23,5 h de
        # IA gastas): já existe caso ABERTO com essa chave = não abre outro (o aberto segue andando). VIGIA_DEDUP=0 volta.
        if os.environ.get("VIGIA_DEDUP", "1") != "0" and any(
                c.get("chave") == ch and c.get("etapa") in ETAPAS_ABERTAS for c in d["casos"].values()):
            d["alarmes"][ch] = {"em": agora.isoformat(timespec="seconds"), "titulo": a["titulo"]}
            continue
        # reapareceu < 24 h depois de um conserto aprovado = voltou (conta contra quem consertou)
        for c in d["casos"].values():
            if c.get("chave") == ch and c.get("etapa") == "aprovado" and c.get("fim") and \
                    (agora - datetime.fromisoformat(c["fim"])).total_seconds() < VOLTOU_H * 3600:
                _pontuar(d, c["consertador"], c["categoria"], "voltou")
                c["etapa"] = "voltou"
                _registro(c, "voltou")
                _avisar(f"⚠️ voltou em menos de 24 h: {c['titulo']} (consertado por {c['consertador']})")
        d["alarmes"][ch] = {"em": agora.isoformat(timespec="seconds"), "titulo": a["titulo"]}
        cid = f"{agora:%Y%m%d_%H%M%S}_{len(d['casos'])}"
        caso = {**a, "id": cid, "etapa": "vigia", "aberto": agora.isoformat(timespec="seconds")}
        d["casos"][cid] = caso
        _registro(caso, "aberto", titulo=a["titulo"], evidencia=a["evidencia"][:300])
        # 20/11 dona ("se o conserto não funcionar, passar com urgência para o chat"): processo sem sucesso além do
        # prazo avisa JÁ no Telegram (não espera o conserto falhar 3x)
        if a.get("urgente"):
            _avisar(f"🚨 URGENTE: {a['titulo']}\n{a['evidencia'][:300]}\n(o vigia já abriu o conserto)")


def _job(jid):
    import painel_ia
    return painel_ia.ler(jid) or {}


def andar(d, caso):
    """Avança UM passo do caso (os pedidos do painel são assíncronos: cada volta olha o que terminou)."""
    import painel_ia
    et = caso["etapa"]
    if et == "vigia":
        j = painel_ia.pedir("pergunta", (
            f"ALARME DA VIGILÂNCIA (medidor sem IA): {caso['titulo']}\nEVIDÊNCIA: {caso['evidencia']}\n\n"
            "Confirme lendo os logs/arquivos de verdade se o problema é REAL e ainda acontece. Ache a CAUSA (arquivo e "
            "linha). Termine com uma linha 'VEREDITO: REAL' ou 'VEREDITO: FALSO' e, se real, 'CAUSA: <arquivo:linha — "
            "explicação curta>'.\nLIMITE: no máximo 10 leituras de arquivo/log/comando; depois disso PARE e responda com "
            "o que já achou (na dúvida, VEREDITO: REAL com a melhor CAUSA provável). Sem resposta final = trabalho perdido."),
            projeto=caso["projeto"], origem="vigilancia", modelo=_vigia_vivo(d), voltas=45)
        caso.update(etapa="vigia_rodando", job_vigia=j["id"])
        _registro(caso, "vigia", job=j["id"], modelo=VIGIA)
    elif et == "vigia_rodando":
        j = _job(caso["job_vigia"])
        if j.get("status") in ("fila", "rodando"):
            return
        txt = j.get("resposta") or ""
        if j.get("status") != "terminou" or "VEREDITO" not in txt.upper():
            caso["etapa"] = "vigia"  # vigia não concluiu: tenta de novo na próxima volta
            caso["tentativas_vigia"] = caso.get("tentativas_vigia", 0) + 1
            if caso["tentativas_vigia"] >= 3:
                caso["etapa"] = "consertar"  # 3 vezes sem veredito: segue pro consertador com a evidência crua
            return
        if re.search(r"VEREDITO:\W*FALSO", txt, re.I):
            caso.update(etapa="falso", fim=_agora())
            _registro(caso, "falso", resumo=txt[-300:])
            return
        caso["diagnostico"] = (re.findall(r"CAUSA:.*", txt) or [txt[-1500:]])[-1][:1500]
        caso["etapa"] = "consertar"
        _registro(caso, "real", diagnostico=caso["diagnostico"][:300])
    elif et == "consertar":
        if d["dia"].get("consertos", 0) >= CASOS_DIA_MAX:
            return
        m = escolher_consertador(d, caso["categoria"])
        if not m:
            caso["esperando_token"] = _agora()  # nenhum com token: a próxima volta testa de novo (sentinela)
            return
        j = painel_ia.pedir("consertar", (
            f"CONSERTO PEDIDO PELA VIGILÂNCIA.\nPROBLEMA: {caso['titulo']}\nEVIDÊNCIA: {caso['evidencia']}\n"
            f"DIAGNÓSTICO DO VIGIA: {caso.get('diagnostico') or '(sem diagnóstico)'}\n\n{REGRAS_CONSERTO}"),
            projeto=caso["projeto"], origem="vigilancia", auto_aplicar=True, modelo=m,
            rota="vscode" if m in ROTA_VSCODE else None)
        caso.update(etapa="consertando", job_propor=j["id"], consertador=m, tentativa_em=_agora())
        d["dia"]["consertos"] = d["dia"].get("consertos", 0) + 1
        if m.startswith("kr/"):
            d["dia"]["kiro"] = d["dia"].get("kiro", 0) + 1
        _registro(caso, "consertando", modelo=m, job=j["id"])
    elif et == "consertando":
        p = _job(caso["job_propor"])
        if p.get("status") in ("fila", "rodando"):
            return
        usado = p.get("modelo") or caso["consertador"]
        if usado != caso["consertador"]:  # o painel caiu pra reserva: não conta pro candidato, tenta de novo
            # sem token de verdade (o teste passou e o pedido não): fora ATÉ A HORA DE VOLTA (monitor/regra do provedor)
            d.setdefault("fora", {})[caso["consertador"]] = _volta_em(caso["consertador"])
            d.setdefault("teste", {}).pop(caso["consertador"], None)
            caso["etapa"] = "consertar"
            _registro(caso, "sem_token", pedido=caso["consertador"], usado=usado)
            return
        aid = p.get("aplicado_em")
        if not aid:
            if p.get("status_ia") in ("OK",):  # o consertador achou que não há o que mudar
                caso.update(etapa="sem_mudanca", fim=_agora())
                _registro(caso, "sem_mudanca", modelo=usado, resumo=(p.get("resposta") or "")[-300:])
                return
            _pontuar(d, usado, caso["categoria"], "tentativas")
            _pontuar(d, usado, caso["categoria"], "falhou")
            caso.update(etapa="consertar", falhas=caso.get("falhas", 0) + 1)
            _registro(caso, "falhou", modelo=usado, status=p.get("status"), detalhe=str(p.get("detalhe"))[:200])
            if caso["falhas"] >= 3:
                caso.update(etapa="dona", fim=_agora())
                _avisar(f"❌ 3 consertos falharam: {caso['titulo']} — precisa de você/sessão forte")
            return
        a = _job(aid)
        if a.get("status") in ("fila", "rodando"):
            return
        _pontuar(d, usado, caso["categoria"], "tentativas")
        if a.get("status") != "terminou" or not a.get("manifesto"):
            _pontuar(d, usado, caso["categoria"], "falhou")
            caso.update(etapa="consertar", falhas=caso.get("falhas", 0) + 1)
            _registro(caso, "aplicar_falhou", modelo=usado, status=a.get("status"))
            return
        caso.update(job_aplicar=aid, etapa="revisar")
        _registro(caso, "aplicado", modelo=usado, job=aid, arquivos=list((a.get("manifesto") or {}).keys()))
    elif et == "revisar":
        if revisao_dispensada(caso["categoria"]):
            _pontuar(d, caso["consertador"], caso["categoria"], "aprovados")
            caso.update(etapa="aprovado", fim=_agora(), revisor="dispensado")
            _registro(caso, "aprovado", revisor="dispensado (categoria confiável)")
            _avisar(f"✅ consertado por {caso['consertador']} (revisão dispensada nesta categoria): {caso['titulo']}",
                    importante=False)
            return
        rev = next((m for m in REVISORES if _disponivel(m, d)), None)
        if not rev:
            return  # espera o Opus voltar (o conserto fica no ar; a volta seguinte tenta)
        diffs = "\n".join(f"### {x['arquivo']}\n{x['diff'][:6000]}" for x in painel_ia.mudancas(caso["job_aplicar"]))
        j = painel_ia.pedir("pergunta", (
            f"REVISÃO FINAL de um conserto automático.\nPROBLEMA: {caso['titulo']}\nEVIDÊNCIA: {caso['evidencia']}\n"
            f"CONSERTADOR: {caso['consertador']}\nDIFF:\n{diffs[:9000]}\n\n{REGRAS_CONSERTO}\n\nConfira no código e nos "
            "logs se o conserto resolve a CAUSA sem quebrar outra coisa. Responda SÓ estas 3 linhas no fim:\n"
            "APROVADO: sim|não\nMOTIVO: <curto>\nOPUS_NECESSARIO: sim|não (esta categoria ainda precisa de revisão forte?)"),
            projeto=caso["projeto"], origem="vigilancia", modelo=rev, voltas=25)
        caso.update(etapa="revisando", job_revisor=j["id"], revisor=rev)
        _registro(caso, "revisando", revisor=rev, job=j["id"])
    elif et == "revisando":
        j = _job(caso["job_revisor"])
        if j.get("status") in ("fila", "rodando"):
            return
        txt = j.get("resposta") or ""
        ap = re.findall(r"APROVADO:\W*(sim|não|nao)", txt, re.I)
        if j.get("status") != "terminou" or not ap:
            caso["etapa"] = "revisar"
            return
        motivo = (re.findall(r"MOTIVO:\s*(.*)", txt) or [""])[-1][:300]
        caso["opus_necessario"] = (re.findall(r"OPUS_NECESSARIO:\W*(sim|não|nao)", txt, re.I) or ["?"])[-1].lower()
        if ap[-1].lower() == "sim":
            _pontuar(d, caso["consertador"], caso["categoria"], "aprovados")
            caso.update(etapa="aprovado", fim=_agora(), motivo_revisor=motivo)
            _registro(caso, "aprovado", revisor=j.get("modelo"), motivo=motivo, opus_necessario=caso["opus_necessario"])
            _avisar(f"✅ consertado por {caso['consertador']}, aprovado por {j.get('modelo')}: {caso['titulo']}\n{motivo}",
                    importante=False)
        else:
            _pontuar(d, caso["consertador"], caso["categoria"], "reprovados")
            try:
                painel_ia.desfazer(caso["job_aplicar"], forcar=True, quem=f"revisor {j.get('modelo')}")
                desfeito = "desfeito"
            except Exception as e:  # noqa: BLE001
                desfeito = f"NÃO desfez ({e})"
            caso.update(etapa="consertar", motivo_revisor=motivo, falhas=caso.get("falhas", 0) + 1)
            _registro(caso, "desfeito", revisor=j.get("modelo"), motivo=motivo, resultado=desfeito)
            _avisar(f"↩️ conserto de {caso['consertador']} REPROVADO por {j.get('modelo')} e {desfeito}: "
                    f"{caso['titulo']}\nMotivo: {motivo}")


FECHADAS = ("falso", "aprovado", "voltou", "sem_mudanca", "dona")


def placar_txt(d):
    out = []
    for m in CONSERTADORES:
        t, n = _nota(d["placar"], m)
        cats = ", ".join(f"{c}: {v['aprovados']}/{v['tentativas']} (voltou {v['voltou']})"
                         for c, v in (d["placar"].get(m) or {}).items())
        out.append(f"- **{m}**: {t} casos, nota {n:.0%}" + (f" — {cats}" if cats else ""))
    return "\n".join(out)


def escrever_doc(d, achados):
    abertos = [c for c in d["casos"].values() if c["etapa"] not in FECHADAS]
    fechados = sorted((c for c in d["casos"].values() if c["etapa"] in FECHADAS), key=lambda c: c.get("fim", ""))[-15:]
    DOC.write_text(
        f"# Vigilância 24 h — {_agora()}\n\n(gerado por vigilancia.py; detalhe em estado\\vigilancia_casos.jsonl)\n\n"
        f"## Alarmes desta volta ({len(achados)})\n" + "\n".join(f"- {a['titulo']}" for a in achados) +
        f"\n\n## Casos abertos ({len(abertos)})\n" + "\n".join(f"- [{c['etapa']}] {c['titulo']} "
                                                              f"({c.get('consertador') or '-'})" for c in abertos) +
        "\n\n## Últimos fechados\n" + "\n".join(f"- [{c['etapa']}] {c['titulo']} — {c.get('consertador') or '-'}"
                                                 f" / {c.get('revisor') or '-'}" for c in fechados) +
        f"\n\n## Placar dos consertadores\n{placar_txt(d)}\n", encoding="utf-8")


def main(simular=False):
    agora = datetime.now()
    achados = medir(agora)
    if simular:
        for a in achados:
            print(f"[{a['categoria']}] {a['titulo']}\n    {a['evidencia'][:200]}")
        print(f"{len(achados)} alarme(s)")
        return
    d = _ler()
    if d["dia"].get("data") != agora.date().isoformat():
        d["dia"] = {"data": agora.date().isoformat()}
    abrir_casos(d, achados, agora)

    # 02/12: caso "precisa da dona" que continua acontecendo = lembra a cada 24 h (antes avisava 1x e calava)
    vivos = {a["chave"] for a in achados}
    for caso in d["casos"].values():
        if caso.get("etapa") == "dona" and caso.get("chave") in vivos and caso.get("fim") and \
                (agora - datetime.fromisoformat(caso["fim"])).total_seconds() > 24 * 3600:
            _avisar(f"⏰ LEMBRETE (ainda sem solução): {caso['titulo']} - precisa de você")
            caso["fim"] = agora.isoformat(timespec="seconds")
    for caso in sorted(d["casos"].values(), key=lambda c: c["aberto"]):
        if caso["etapa"] in FECHADAS:
            continue
        try:
            andar(d, caso)
        except Exception as e:  # noqa: BLE001
            _registro(caso, "erro_interno", erro=f"{type(e).__name__}: {str(e)[:200]}")
        _gravar(d)
    # guarda só os 300 casos mais novos
    if len(d["casos"]) > 300:
        for k in sorted(d["casos"])[:-300]:
            d["casos"].pop(k)
    _gravar(d)
    escrever_doc(d, achados)


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "placar":
        print(placar_txt(_ler()))
    else:
        main(simular="--simular" in sys.argv)
