r"""relatorio_ronda.py — monta SOZINHO o relatório completo da ronda de hora em hora (12/11, dona: "não está pondo no
relatório tudo que eu pedi; falta o status do vigia e do melhorador; pode criar scripts que já peguem isso automático
toda vez pra não gastar tantos tokens").

Lê só arquivos locais (nada de laço sobre contas, nenhum IP tocado): logs dos longos/capas, status.json da central do
Kaggle, progresso no Drive (1 cat por arquivo, só os 3 da série), uso_maquinas, celulares, Flow, vigia, melhoradores,
pesquisador, Instagram. Cada número sai com "desde a última ronda" e "hoje"; o horário da ronda fica em
estado\relatorio_ronda.json (a próxima compara com ele). Seções na ordem da memória feedback_formato_ronda.md.

    python relatorio_ronda.py            # imprime o relatório (markdown) SEM gravar a hora da ronda
    python relatorio_ronda.py --gravar   # imprime e grava a hora da ronda (usar só na ronda oficial)
"""
import json
import os
import re
import subprocess
import sys
import time

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
if hasattr(sys.stderr, "reconfigure"):
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")
import urllib.request
from collections import Counter
from datetime import datetime, timedelta
from pathlib import Path

BASE = Path(__file__).resolve().parent
EST = BASE / "estado" / "relatorio_ronda.json"
_GRAVAR = "--gravar" in sys.argv and "--nao-gravar" not in sys.argv
_SO_DONA = []
COLAB = Path(r"D:\recapd-ambientes\producao\colab")
CFG = Path(r"D:\recapd-ambientes\producao\config")
PESQ = Path(r"D:\hipercool-materiais\pesquisador_melhorias")
FLOW = Path(r"D:\flow-imagens\logs\geracoes.jsonl")
RCLONE = r"D:\tools\rclone.exe"
STATUS = "https://produtos.opus-sem-limites.com.br/recap-5a857ed863/status.json"
SERIE = [("13", "20261027_000000_PReloN5HWSI", "PReloN5HWSI"), ("14", "20261027_000001_pnX8RlSn7Yk", "pnX8RlSn7Yk"),
         ("15", "20261027_000002_oLBasz5H1-4", "oLBasz5H1-4")]
_SEM = 0x08000000

agora = datetime.now()
hoje = agora.strftime("%d/%m")
try:
    ultima = datetime.fromisoformat(json.loads(EST.read_text(encoding="utf-8"))["em"])
except (OSError, ValueError, KeyError):
    ultima = agora - timedelta(hours=1)


def _t_log(linha):
    """'[12/11 19:32] ...' -> datetime (ano atual) ou None."""
    m = re.match(r"\[(\d\d)/(\d\d) (\d\d):(\d\d)", linha)
    return datetime(agora.year, int(m.group(2)), int(m.group(1)), int(m.group(3)), int(m.group(4))) if m else None


def _linhas(arq, rx):
    """[(datetime, linha)] do log que casam com rx, só de hoje."""
    out = []
    try:
        for l in Path(arq).read_text(encoding="utf-8", errors="ignore").splitlines():
            if l.startswith(f"[{hoje}") and re.search(rx, l):
                t = _t_log(l)
                if t:
                    out.append((t, l))
    except OSError:
        pass
    return out


def _conta(itens):
    return sum(1 for t, _ in itens if t >= ultima), len(itens)


def _json(p, padrao=None):
    try:
        return json.loads(Path(p).read_text(encoding="utf-8-sig"))
    except (OSError, ValueError):
        return padrao


def _rc_cat(caminho):
    try:
        r = subprocess.run([RCLONE, "cat", caminho], capture_output=True, text=True, timeout=60, creationflags=_SEM,
                           encoding="utf-8", errors="replace")
        return json.loads(r.stdout) if r.returncode == 0 and r.stdout.strip() else None
    except Exception:  # noqa: BLE001
        return None


def _rc_lsf(caminho):
    try:
        r = subprocess.run([RCLONE, "lsf", caminho], capture_output=True, text=True, timeout=60, creationflags=_SEM,
                           encoding="utf-8", errors="replace")
        return r.stdout.split() if r.returncode == 0 else None
    except Exception:  # noqa: BLE001
        return None


def _shorts_gerados():
    """13/11 dona ("você não colocou os Shorts gerados"): pasta de Short com video.mp4 feito hoje (Cortes/parceiro) +
    Veo limpos. [(datetime, {canal, idioma, origem})]."""
    out = []
    raiz = Path(r"D:\hipercool-materiais\animes recap\shorts")
    ini = datetime(agora.year, agora.month, agora.day).timestamp()
    try:
        for d in raiz.iterdir():
            v = d / "video.mp4"
            try:
                # 14/11: o estoque do mês vai pro Drive (só fica _NO_DRIVE.txt) — o contador caiu de 144 pra 25.
                # Sem o vídeo, vale a data de criação do qa.json/postar.json (feitos junto com o Short).
                if v.exists():
                    mt = v.stat().st_mtime
                else:  # data do nome da pasta (<obra>_cap1_AAAAMMDD) + hora do qa.json (feito junto com o vídeo)
                    m = re.search(r"_(\d{8})(?:_|$)", d.name)
                    if not m or m.group(1) != agora.strftime("%Y%m%d"):
                        continue
                    mt = (d / "qa.json").stat().st_mtime
            except (OSError, ValueError):
                continue
            if mt < ini:
                continue
            pj = _json(d / "postar.json", {}) or {}
            out.append((datetime.fromtimestamp(mt), {"canal": pj.get("canal") or "?",
                                                     "idioma": pj.get("idioma") or pj.get("lingua") or "pt",
                                                     "origem": "Cortes/parceiro"}))
    except OSError:
        pass
    try:
        for v in Path(r"D:\hipercool-materiais\veo\limpos").rglob("*.mp4"):
            mt = v.stat().st_mtime
            if mt >= ini:
                out.append((datetime.fromtimestamp(mt), {"canal": "?", "idioma": "pt", "origem": "Veo"}))
    except OSError:
        pass
    return out


def _nome_canal(cid):
    try:
        for k, c in (_json(Path(r"D:\postador-de-videos\config\canais.json"), {}).get("canais") or {}).items():
            if cid == k or cid in (c.get("creds") or []):
                return c.get("nome") or cid
    except (AttributeError, TypeError):
        pass
    return cid


def sec_numeros():
    # 13/11 dona ("relatório cada vez com menos coisas; tudo em tabela, sempre no mesmo padrão"): longos e cortes
    # SEPARADOS (antes "\s+ok:" pegava os dois), Shorts gerados x postados, TikTok/Instagram, numa tabela só.
    post = _linhas(COLAB / "postar_longos.log", r"^\[\d\d/\d\d \d\d:\d\d\]\s+ok: https://")
    cortes = _linhas(COLAB / "postar_longos.log", r"cortes: .* — ok: https://")
    capas = _linhas(COLAB / "capas_depois.log", r"aplicada no Studio: RESULTADO: \{\"(capa|teste_ab)\": \"(enviada|ok)")
    cel = []
    for l in (BASE / "logs" / "celulares.log").read_text(encoding="utf-8", errors="ignore").splitlines() \
            if (BASE / "logs" / "celulares.log").exists() else []:
        t = _t_log(l)
        if t and l.startswith(f"[{hoje}") and ": ok em" in l and "[teste" not in l:
            cel.append((t, l))
    flow = []
    for l in _flow_hoje():
        flow.append((datetime.fromisoformat(l["quando"][:19]), l))
    links = [re.search(r"https://\S+", l).group(0) for t, l in post if t >= ultima]
    p1, p2 = _conta(post)
    k1, k2 = _conta(cortes)
    c1, c2 = _conta(capas)
    e1, e2 = _conta(cel)
    f1, f2 = _conta(flow)
    ger = _shorts_gerados()
    g1, g2 = _conta(ger)
    r = _redes()
    livre = _disco()
    itens = [("🎬 Longos postados", p1, p2), ("✂️ Cortes do longo (Shorts) postados", k1, k2),
             ("🏭 Shorts GERADOS (prontos)", g1, g2), ("📺 Shorts subidos no YouTube", *r["sh"]),
             ("🎵 TikTok postados", *r["tk"]), ("📸 Instagram postados", *r["ig"]), ("🖼️ Capas aplicadas", c1, c2),
             ("📱 Renders nos celulares/notebooks", e1, e2), ("🎨 Imagens do Flow", f1, f2)]
    # 14/11 00h (virada do dia zerou a coluna "Hoje"): guarda os totais do dia a cada execução; a coluna "Ontem" usa o
    # último total gravado no dia anterior (a ronda das 23h+ — perto do total real). RELATORIO_ONTEM=0 tira a coluna.
    tot_arq = BASE / "estado" / "relatorio_totais.json"
    tot = _json(tot_arq, {}) or {}
    tot[agora.strftime("%Y-%m-%d")] = {n: h for n, _, h in itens}
    ontem_d = tot.get((agora - timedelta(days=1)).strftime("%Y-%m-%d"), {})
    if _GRAVAR:
        try:
            tot_arq.write_text(json.dumps(dict(sorted(tot.items())[-10:]), ensure_ascii=False, indent=1), encoding="utf-8")
        except OSError:
            pass
    com_ontem = __import__("os").environ.get("RELATORIO_ONTEM", "1") != "0"
    if com_ontem:
        out = ["## 📊 Números", "| Item | Desde a última ronda | Hoje | Ontem |", "|---|---:|---:|---:|"]
        out += [f"| {n} | {d} | {h} | {ontem_d.get(n, '—')} |" for n, d, h in itens]
        out.append(f"| 💾 Disco D livre | {livre} | — | — |")
    else:
        out = ["## 📊 Números", "| Item | Desde a última ronda | Hoje |", "|---|---:|---:|"]
        out += [f"| {n} | {d} | {h} |" for n, d, h in itens]
        out.append(f"| 💾 Disco D livre | {livre} | — |")
    if links:
        out += ["", "**Longos no ar desde a última:** " + " · ".join(links)]
    if ger:
        por_id = Counter(g["idioma"] for _, g in ger)
        por_canal = Counter(_nome_canal(g["canal"]) for _, g in ger if g["canal"] != "?")
        out += ["", "**Shorts gerados hoje** — por idioma: " + ", ".join(f"{k} {n}" for k, n in por_id.most_common())
                + " | por canal: " + ", ".join(f"{k} {n}" for k, n in por_canal.most_common(8))]
    return out


def _titulo_do_ledger(vid):
    """14/11: título de verdade do vídeo pelo postar.json que o ledger de uploads aponta (registro com nota no lugar)."""
    try:
        for ln in Path(r"D:\postador-de-videos\logs\uploads_ledger.jsonl").read_text("utf-8", "replace").splitlines():
            if vid in ln:
                d = json.loads(ln)
                pj = Path(d.get("caminho", "")).parent / "postar.json"
                return json.loads(pj.read_text("utf-8")).get("titulo") or ""
    except (OSError, ValueError):
        pass
    return ""


def sec_mais_vistos():
    """13/11 dona ("vamos focar nos mais vistos do YouTube"): top 10 longos por views e views/dia, em tabela."""
    out = ["## 📈 Longos que mais rendem (nossos)"]
    v = _json(COLAB / "views_longos.json", {}) or {}
    titulos = {}
    try:
        for x in _json(COLAB / "longos_postados.json", {}).get("postados", []):
            u = (x.get("url") or "").rsplit("/", 1)[-1]
            t = x.get("titulo") or ""
            # 14/11: registro reposto à mão tinha uma NOTA no lugar do título (o jardineiro aparecia como
            # "(reposto 03/11 ...)") — nota entre parênteses vira o nome da fonte
            titulos[u] = t if not t.startswith("(") else _titulo_do_ledger(u) or f"[sem título] {x.get('nome', '')[12:]}"
    except AttributeError:
        pass
    linhas = []
    for k, x in v.items():
        try:
            dias = max((agora - datetime.fromisoformat(x.get("postado", "")[:16])).total_seconds() / 86400, 0.5)
        except ValueError:
            dias = None
        vd = (x.get("views") or 0) / dias if dias else 0
        linhas.append((x.get("views") or 0, vd, k, x))
    if not linhas:
        return out + ["- sem leitura de views"]
    # 14/11 dona ("os longos que rendem mais não está por hora assistida, só de visualizações"): horas assistidas =
    # views x duração média assistida (dur_media do painel :8790, /api/ranking). Ordena por HORAS; sem dur_media = 0.
    dur = {}
    try:
        import urllib.request as _u
        rk = json.loads(_u.urlopen("http://127.0.0.1:8790/api/ranking?dias=60", timeout=150).read())
        dur = {r["id"]: float(r.get("dur_media") or 0) for r in rk.get("videos", []) if r.get("tipo") != "short"}
    except Exception:  # noqa: BLE001
        pass
    # 16/11 dona ("horas assistidas erradas, o jardineiro com mais de 100 h"): o painel guardava a dur_media da 1ª
    # leitura (jardineiro: 70:09 com 4 views em 05/11). A leitura mais nova do Studio (ret_lista, 16/11: 3:03 com 102
    # views) fica em metricas_studio.json — vale a mais nova. HORAS_LEITURA_NOVA=0 desliga.
    if os.environ.get("HORAS_LEITURA_NOVA", "1") != "0":
        ms = _json(Path(r"D:\postador-de-videos\_analise\metricas_studio.json"), {}) or {}
        for k in list(v):
            rl = (ms.get(k) or {}).get("ret_lista") or {}
            if rl.get("dur_media") and (rl.get("em") or "") > ((ms.get(k) or {}).get("lido_em") or ""):
                dur[k] = float(rl["dur_media"])
    out += ["| # | Canal | ⏱️ Horas assistidas | Views | Views/dia | Duração média | Título | Link |",
            "|---:|---|---:|---:|---:|---:|---|---|"]
    hrs = {k: vw * dur.get(k, 0) / 3600 for vw, _, k, _ in linhas}
    for i, (vw, vd, k, x) in enumerate(sorted(linhas, key=lambda t: (-hrs[t[2]], -t[0]))[:10], 1):
        dm = dur.get(k, 0)
        out.append(f"| {i} | {x.get('canal', '?')} | {hrs[k]:.1f} h | {vw} | {vd:.0f} | "
                   f"{int(dm // 60)}:{int(dm % 60):02d} | {titulos.get(k, '')[:50]} | https://youtu.be/{k} |")
    lido = max((x.get("lido") or "" for _, _, _, x in linhas), default="")
    out.append(f"\n_views lidas até {lido[11:16]} de {lido[8:10]}/{lido[5:7]}_")
    return out


def _disco():
    try:
        r = subprocess.run(["powershell", "-NoProfile", "-c", "[math]::Round((Get-PSDrive D).Free/1GB,1)"],
                           capture_output=True, text=True, timeout=30, creationflags=_SEM)
        return f"{r.stdout.strip()} GB"
    except Exception:  # noqa: BLE001
        return "?"


def _flow_hoje():
    out = []
    dia = agora.strftime("%Y-%m-%d")
    try:
        with open(FLOW, "rb") as f:
            f.seek(0, 2)
            f.seek(max(0, f.tell() - 3_000_000))
            for l in f.read().decode("utf-8", "ignore").splitlines()[1:]:
                try:
                    d = json.loads(l)
                except ValueError:
                    continue
                if str(d.get("quando", "")).startswith(dia):
                    out.append(d)
    except OSError:
        pass
    return out


def sec_serie():
    # 19/11 dona: "medieval age não precisa mais estar no relatório, só quando tiver uma obra que eu quero assistir".
    # Desligado por padrão; RONDA_SERIE=1 volta (série nova da dona = religar e trocar SERIE).
    if os.environ.get("RONDA_SERIE", "0") != "1":
        return []
    out = ["## 🔥 Medieval Age (série da dona)"]
    st = _status()
    pedidos = {p["titulo"][:4]: p for p in (st or {}).get("pedidos", [])}
    postados = {x.get("nome", "")[:11] for x in (_json(COLAB / "longos_postados.json", {}) or {}).get("postados", [])}
    for parte, pid, vid in SERIE:
        if vid in postados:
            url = next((x.get("url") for x in _json(COLAB / "longos_postados.json", {})["postados"]
                        if x.get("nome", "").startswith(vid)), "")
            out.append(f"- Parte {parte}: ✅ POSTADA {url}")
            continue
        try:  # 12/11: ficha já baixada = pronta e esperando a postagem (a pasta saiu da fila do Kaggle)
            if any(d.name.startswith(vid) for d in Path(r"D:\hipercool-materiais\animes recap\na_nuvem").iterdir()):
                out.append(f"- Parte {parte}: ✅ PRONTA, esperando postar (ficha no PC)")
                continue
        except OSError:
            pass
        arqs = _rc_lsf(f"manhwa-drive:colab_recap/fila/{pid}") or []
        quem = next((a[13:-5] for a in arqs if a.startswith("em_andamento_")), None)
        prog = _rc_cat(f"manhwa-drive:colab_recap/progresso_{quem}.json") if quem else None
        if prog and prog.get("pid") == pid:
            out.append(f"- Parte {parte}: {prog.get('pct')}% — {prog.get('fase')} ({quem}, progresso no Drive "
                       f"{prog.get('em', '')[11:16]} UTC)")
        elif "pronto.json" in arqs:
            out.append(f"- Parte {parte}: pronta no Kaggle, descendo pro Drive/postagem")
        else:
            p = pedidos.get(f"({parte})")
            out.append(f"- Parte {parte}: {p['pct']}% {p['situacao']}" if p else f"- Parte {parte}: na fila")
    tarefas = []
    for parte, _, _ in SERIE:
        r = subprocess.run(["schtasks", "/query", "/tn", f"PostarMedieval{parte}", "/fo", "csv", "/nh"],
                           capture_output=True, text=True, timeout=20, creationflags=_SEM)
        if r.returncode == 0 and r.stdout.strip():
            c = r.stdout.strip().split('","')
            tarefas.append(f"{parte}: próxima {c[1] if len(c) > 1 else '?'}")
    if tarefas:
        out.append("- Postagem automática (pública + aviso): " + " | ".join(tarefas))
    # 13/11: a série tem 16 partes, não só 13-15 — mostra todas as fichas em na_nuvem (postada / esperando / reprovada)
    # numa linha só, pra buraco (4 e 6 reprovadas por palavrão, 16 sem render.json) aparecer. RELATORIO_SERIE_TODA=0 tira.
    import os as _os
    if _os.environ.get("RELATORIO_SERIE_TODA", "1") != "0":
        try:
            est = _json(COLAB / "longos_postados.json", {}) or {}
            urls = {x.get("nome", ""): x.get("url", "") for x in est.get("postados", [])}
            repr_ = set(est.get("reprovados", []))
            fichas = Path(r"D:\hipercool-materiais\animes recap\na_nuvem")
            todas = []
            for d in fichas.iterdir():
                if "Medieval_Age" not in d.name:
                    continue
                m = re.match(r"^[\w-]{11}_(\d{1,2})_", d.name)
                n = int(m.group(1)) if m else 1
                if d.name in urls:
                    s = "✅"
                elif d.name in repr_:
                    s = "❌ reprovada (bipe pendente)" if not (d / "SEM_PALAVRAO.txt").exists() else "🔁 bipada"
                else:
                    s = "⏳ esperando"
                todas.append((n, s))
            todas.sort()
            out.append("- Série toda: " + " · ".join(f"{n} {s}" for n, s in todas))
            falta = [str(n) for n, s in todas if s != "✅"]
            out.append(f"- Faltam no ar: {', '.join(falta) or 'nenhuma'}")
        except OSError:
            pass
    return out


_ST = None


def _status():
    global _ST
    if _ST is None:
        try:
            with urllib.request.urlopen(STATUS, timeout=20) as r:
                _ST = json.loads(r.read().decode("utf-8"))
        except Exception:  # noqa: BLE001
            _ST = {}
    return _ST


def sec_kaggle():
    st = _status()
    out = ["## 🎮 Kaggle"]
    if not st:
        return out + ["- central sem resposta"]
    rod = [g["conta"] for g in st.get("gpus", []) if g.get("conta")]
    out.append(f"**{len(rod)} contas rodando** ({', '.join(rod) or 'nenhuma'}) · {st.get('verificadas', '?')} "
               f"verificadas · atualizado {st.get('atualizado', '?')}")
    peds = st.get("pedidos", [])[:10]
    if peds:  # 13/11 dona: tabela
        out += ["", "| % | Situação | Vídeo |", "|---:|---|---|"]
        out += [f"| {p['pct']}% | {p['situacao'][:45]} | {p['titulo'][:70]} |" for p in peds]
        # 18/11: 9 longos "na fila 0%" por horas pareciam travados — é a regra da dona de 16/11 (conta de curto não
        # pega longo: KAGGLE_CURTO_EMPRESTA_LONGO na central). RONDA_NOTA_LONGO=0 tira a nota.
        if os.environ.get("RONDA_NOTA_LONGO", "1") != "0" and all(p.get("pct", 0) == 0 for p in peds):
            out.append(f"- ℹ️ Longos na fila esperando de propósito: regra de 16/11 \"só Shorts até ter mais contas\" "
                       f"(hoje {st.get('verificadas', '?')} verificadas; liberar = KAGGLE_CURTO_EMPRESTA_LONGO=1 na central, "
                       f"decisão da dona)")
        out.append("")
    try:
        r = subprocess.run(["ssh", "-o", "ConnectTimeout=15", "-o", "BatchMode=yes", "hermes-prod",
                            "grep -v kernelworkerstatus.running /opt/recap_central/central.log | tail -40 | "
                            "grep -i 'proxy\\|descansa\\|banid\\|401\\|erro' | tail -4"],
                           capture_output=True, text=True, timeout=40, creationflags=_SEM, encoding="utf-8",
                           errors="replace")
        al = [l.strip()[:160] for l in r.stdout.splitlines() if l.strip()]
        # 14/11 (3º banimento): "proxy webshare sem resposta" escondia o motivo real (token recusado pelo Kaggle =
        # possível banimento). Busca a última tentativa de cada conta no log e mostra o motivo de verdade.
        mot = {}
        if any("proxy webshare sem resposta" in a for a in al):
            r2 = subprocess.run(["ssh", "-o", "ConnectTimeout=15", "-o", "BatchMode=yes", "hermes-prod",
                                 "grep -a '3 tentativas falharam' /opt/recap_central/central.log | tail -40"],
                                capture_output=True, text=True, timeout=40, creationflags=_SEM, encoding="utf-8",
                                errors="replace")
            for l in r2.stdout.splitlines():
                m = re.search(r"\[saída ([^\]]+)\].*?última: (.*)", l)
                if m:
                    mot[m.group(1)] = ("🚨 TOKEN RECUSADO pelo Kaggle (possível banimento)" if "KAGGLE_API_TOKEN" in m.group(2)
                                       else "proxy/rede fora" if re.search(r"Max retries|timeout|ProxyError|407", m.group(2))
                                       else m.group(2)[:60])
        al = [re.sub(r"status (\S+) (\(lançada [^)]*\)): proxy webshare sem resposta",
                     lambda m: f"{m.group(1)} {m.group(2)}: {mot.get(m.group(1), 'sem resposta')}", a) for a in al]
        if al:
            al = list(dict.fromkeys(al))
            out.append("- Alertas da central: " + " / ".join(al))
            for a in al:
                if "TOKEN RECUSADO" in a:
                    conta_al = a.split()[0]
                    if conta_al in rod:
                        out.append(f"- ⚠️ `{conta_al}` ainda aparece como rodando no status.json, mas o central.log registrou token recusado — conferir pela saída da conta")
                    _SO_DONA.append(f"Kaggle: conferir conta `{conta_al}` (token recusado) pela saída da própria conta")
    except Exception:  # noqa: BLE001
        pass
    return out


def sec_frentes():
    out = ["## 🌍 Outras línguas e 📈 mais vistos"]
    for pid, lg in (("20261027_000010_PDPOK7xOyas", "vietnamita"), ("20261027_000011_dLd0uCJVaEc", "inglês")):
        arqs = _rc_lsf(f"manhwa-drive:colab_recap/fila/{pid}")
        est = ("pronto" if arqs and "pronto.json" in arqs else "renderizando" if arqs and any(
            a.startswith("em_andamento") for a in arqs) else "na fila" if arqs else "saiu da fila (pronto/postado)")
        out.append(f"- Longo em {lg}: {est}")
    fp = _json(CFG / "fontes_prioridade.json", {}) or {}
    vs = fp.get("videos", [])
    out.append(f"- Lista de prioridade: {len(vs)} vídeos ({sum(1 for v in vs if v.get('parecido'))} parecidos com "
               f"campeões, {sum(1 for v in vs if v.get('canal_destino') == 'novo_ia_agora_h3n')} pro InventoReact)")
    return out


def sec_maquinas():
    # 13/11 dona: tabela (antes era texto cortado em 9 linhas — com o HP o PC1 sumia). Uma linha por máquina com uso
    # na hora/dia, renders e imagens do Flow de hoje e o que faz agora.
    out = ["## 📱 Máquinas", "| Máquina | Hora | Dia | Renders hoje | Flow hoje | Agora |", "|---|---:|---:|---|---:|---|"]
    try:
        sys.path.insert(0, str(BASE))
        import uso_maquinas
        res = uso_maquinas.resumo()
    except Exception as e:  # noqa: BLE001
        return out + [f"| — | | | | | uso_maquinas falhou ({type(e).__name__}) |"]
    st = (_json(BASE / "estado" / "celulares_stats.json", {}) or {}).get(agora.strftime("%Y-%m-%d"), {})
    por = Counter((d.get("onde") or str(d.get("via") or "").split(":")[-1]).lower() for d in _flow_hoje())
    pct = lambda x: f"{x}%" if x is not None else "—"  # noqa: E731
    for m, r in res.items():
        rd = st.get(m)
        rtxt = f"{rd['ok']} ok / {rd['falhas']} falha" if rd else "—"
        out.append(f"| {m} | {pct(r['hora'])} | {pct(r['dia'])} | {rtxt} | {por.get(m, 0)} | "
                   f"{str(r['agora'])[:70].replace('|', '/')} |")
    return out


def sec_capas():
    out = ["## 🖼️ Capas"]
    fila = _json(COLAB / "capas_depois.json", []) or []
    c = Counter(x.get("estado") for x in fila)
    out.append(f"- Fila: {c.get('pendente', 0)} pendentes, {c.get('feito', 0)} feitas, {c.get('sem_capa', 0)} sem capa"
               f", {c.get('bloqueado', 0)} bloqueadas (canal com recursos avançados negados não troca capa)")
    blq = [x for x in fila if x.get("estado") == "bloqueado"]
    if blq:  # 14/11: capa pronta que o Studio não deixa trocar — a dona precisa saber quais
        out.append("  - bloqueadas: " + ", ".join(f"{x['vid']} ({x.get('canal', '?')})" for x in blq[:10]))
    tempos = [int(m.group(1)) for _, l in _linhas(COLAB / "capas_depois.log", r"capa\(s\) em (\d+) min")
              for m in [re.search(r"capa\(s\) em (\d+) min", l)] if m]
    if tempos:
        out.append(f"- Tempo por capa hoje: {min(tempos)}–{max(tempos)} min (média {sum(tempos) // len(tempos)})")
    falhas = _linhas(COLAB / "capas_depois.log", r"NÃO confirmou|erro|falharam")
    f1, f2 = _conta(falhas)
    out.append(f"- Falhas do Studio/geração: {f1} desde a última, {f2} hoje")
    return out


def sec_vigia_melhorador():
    out = ["## 🛡️ Vigia e 🧠 Melhoradores"]
    vg = _json(BASE / "estado" / "vigilancia.json", {}) or {}
    dia = vg.get("dia") or {}
    casos = []
    try:
        for l in (BASE / "estado" / "vigilancia_casos.jsonl").read_text(encoding="utf-8").splitlines()[-400:]:
            d = json.loads(l)
            if datetime.fromisoformat(d["em"]) >= agora.replace(hour=0, minute=0):
                casos.append(d)
    except (OSError, ValueError, KeyError):
        pass
    passos = Counter(d.get("passo") for d in casos)
    novos = [d for d in casos if datetime.fromisoformat(d["em"]) >= ultima]
    out.append(f"- Vigilância (VigilanciaSistema): {dia.get('consertos', 0)} consertos hoje | passos hoje: "
               + (", ".join(f"{k} {n}" for k, n in passos.most_common()) or "nenhum")
               + f" | {len(novos)} eventos desde a última")
    ult = [d for d in casos if d.get("passo") in ("consertou", "conserto", "falso", "dona", "falhou")][-3:]
    for d in ult:
        # 18/11: resumo do modelo vinha com quebras de linha/markdown e "vazava" no relatório. Agora numa linha só.
        # RONDA_RESUMO_1LINHA=0 volta ao antigo.
        res = str(d.get("resumo", ""))
        if os.environ.get("RONDA_RESUMO_1LINHA", "1") != "0":
            res = re.sub(r"\s+", " ", res.replace("**", "").replace("`", "")).strip()
        out.append(f"  - {d['em'][11:16]} {d.get('categoria')}: {d.get('passo')} — {res[:110]}")
    va = sorted((BASE / "logs").glob("vigia_agente_*.log"))
    if va:
        txt = va[-1].read_text(encoding="utf-8", errors="ignore")
        m = re.findall(r"STATUS:\s*(\S+)", txt)
        out.append(f"- Vigia agente: última rodada {va[-1].stem[-13:]} — STATUS {m[-1] if m else '?'}")
    for nome, arq in (("Melhorador central", BASE / "logs" / "melhorador_central.log"),
                      ("Melhorador dos longos", COLAB / "melhorador_longo.log")):
        try:
            ls = arq.read_text(encoding="utf-8", errors="ignore").splitlines()
            hj = [l for l in ls if l.startswith(f"[{hoje}")]
            mud = [l for l in hj if re.search(r"aplic|mudou|implant|conserto|vencedor|promov", l, re.I)]
            if hj:
                out.append(f"- {nome}: última {hj[-1][1:12]} | {len(mud)} mudanças hoje | {hj[-1][14:][:120]}")
            else:
                ult_ts = next((l[1:12] for l in reversed(ls) if re.match(r"\[\d\d/\d\d \d\d:\d\d", l)), "—")
                out.append(f"- {nome}: sem rodadas hoje (última em {ult_ts}) | 0 mudanças hoje")
        except OSError:
            out.append(f"- {nome}: sem log")
    # 14/11 dona ("considerar uma fila: estamos em atraso de X vídeos que saíram e ainda não foram analisados — assim
    # sabemos se precisamos injetar mais crédito ou se está acompanhando em dia")
    try:
        fa = _json(COLAB.parent / "melhorador_estado.json", {}).get("fila_analise") or {}
        if not fa:
            fa = _json(Path(r"D:\video-fila\linhas\LONGOS\melhorador_estado.json"), {}).get("fila_analise") or {}
        if fa:
            n = fa.get("atrasados", 0)
            sit = "✅ em dia" if n <= 2 else ("⚠️ atrasando" if n <= 8 else "🔴 precisa de mais crédito/IA")
            out.append(f"- **Fila do melhorador dos longos: {n} vídeo(s) esperando análise** — {sit}"
                       + (f" (mais antigo de {fa['mais_antigo'][8:10]}/{fa['mais_antigo'][5:7]} "
                          f"{fa['mais_antigo'][11:16]}; próximo: {fa.get('proximo', '')[:40]})" if n else ""))
    except Exception:  # noqa: BLE001
        pass
    # 14/11 dona ("quero saber se a IA está dando conta ou faltando tokens, e o que cada uma está acertando e errando,
    # em tabela"): placar do dia por agente. RELATORIO_PLACAR_IA=0 tira.
    if __import__("os").environ.get("RELATORIO_PLACAR_IA", "1") != "0":
        out += ["", "| Agente | Rodadas/casos | ✅ Acertou | ❌ Errou | Falta de IA/token | Obs. |",
                "|---|---:|---:|---:|---:|---|"]
        ok_v = passos.get("consertando", 0) + passos.get("consertou", 0)
        falso = passos.get("falso", 0)
        out.append(f"| Vigilância | {len(casos)} | {ok_v + falso + passos.get('real', 0)} | {passos.get('falhou', 0)} | — | "
                   f"{passos.get('real', 0)} problema(s) reais, {falso} alarme(s) falso(s) descartado(s), "
                   f"{passos.get('sem_mudanca', 0)} sem mudança |")
        if va:
            sts = re.findall(r"STATUS:\s*(\S+)", "\n".join(f.read_text(encoding="utf-8", errors="ignore")
                                                          for f in va if f.stem[-13:-5] == agora.strftime("%Y%m%d")))
            c = Counter(sts)
            out.append(f"| Vigia agente | {len(sts)} | {c.get('OK', 0) + c.get('NADA', 0)} | {c.get('REVISAR', 0)} | — | "
                       f"REVISAR = achou algo pra olhar |")
        for nome, arq in (("Melhorador central", BASE / "logs" / "melhorador_central.log"),
                          ("Melhorador dos longos", COLAB / "melhorador_longo.log")):
            try:
                hj = [l for l in arq.read_text(encoding="utf-8", errors="ignore").splitlines()
                      if l.startswith(f"[{hoje}")]
            except OSError:
                continue
            txt = "\n".join(hj)
            aplic = len(re.findall(r"APLICAR|aplicou|vence [AB]", txt))
            rc_ok, rc_err = len(re.findall(r"rc=0", txt)), len(re.findall(r"rc=[1-9]", txt))
            sem_efeito = len(re.findall(r"modelo não mudou nada", txt))
            falta = len(re.findall(r"\b429\b|cota|não respondeu|sem resposta", txt, re.I))
            # 14/11: os "consertos sem efeito" eram cota (503/429) nas caixas do melhorador — conta as caixas de hoje
            if "longos" in nome:
                try:
                    for cx in Path(r"D:\hipercool-materiais\_melhorador_caixa").glob(f"{agora:%Y%m%d}_*melhorador*"):
                        if re.search(r"API Error|\b503\b|\b429\b|exhausted", (cx / "resumo_gemini.txt").read_text(
                                encoding="utf-8", errors="ignore")):
                            falta += 1
                except OSError:
                    pass
            tmo = len(re.findall(r"[Tt]imeout", txt))
            out.append(f"| {nome} | {aplic + rc_ok} | {aplic} | {rc_err + sem_efeito} | {falta} | "
                       f"{tmo} timeout(s); {sem_efeito} conserto(s) sem efeito (modelo não mudou nada) |")
    return out


def sec_pesquisador():
    out = ["## 🔎 Pesquisador"]
    painel = (PESQ / "PAINEL_PESQUISADOR.md")
    try:
        t = painel.read_text(encoding="utf-8")
        m = re.search(r"Motor: \*\*(\w+)\*\*.*?teto hoje: \*\*(\d+)\*\*", t)
        lin = re.search(rf"\| {agora:%Y-%m-%d} \| (\d+) \| (\d+) \|", t)
        if lin:
            out.append(f"- Motor {m.group(1) if m else '?'} | hoje {lin.group(1)} pesquisas, {lin.group(2)} ok")
        else:
            dias_p = re.findall(r"\| (\d{4}-\d{2}-\d{2}) \| (\d+) \| (\d+) \|", t)
            ult_p = f" (último registro em {dias_p[-1][0][8:10]}/{dias_p[-1][0][5:7]}: {dias_p[-1][1]} pesquisas, {dias_p[-1][2]} ok)" if dias_p else ""
            out.append(f"- Motor {m.group(1) if m else '?'} | hoje 0 pesquisas{ult_p}")
    except OSError:
        pass
    for linha in ("LONGOS", "CAPAS"):
        try:
            t = (PESQ / "ENTREGAS" / f"{linha}.md").read_text(encoding="utf-8")
            out.append(f"- Caixa {linha}: {t.count('## [ ] PENDENTE')} pendente(s)")  # 13/11: só os blocos, não as instruções
        except OSError:
            pass
    try:
        reg = [json.loads(l) for l in (PESQ / "motor_registro.jsonl").read_text(encoding="utf-8").splitlines()[-300:]]
        desc = sum(len(r.get("repos", [])) for r in reg if r.get("evento") == "descarte_auto"
                   and str(r.get("em", r.get("quando", ""))) >= agora.strftime("%Y-%m-%d"))
        out.append(f"- Descartes automáticos (lixo filtrado) hoje: {desc}")
    except (OSError, ValueError):
        pass
    return out


_REDES = None


def _redes():
    """Coleta uma vez (sec_numeros e sec_redes usam): {'sh': (desde, hoje), 'tk': ..., 'ig': ..., 'linhas': [...]}."""
    global _REDES
    if _REDES is None:
        _REDES = {"sh": (0, 0), "tk": (0, 0), "ig": (0, 0)}
        _REDES["linhas"] = _sec_redes_coleta(_REDES)
    return _REDES


def sec_redes():
    return _redes()["linhas"]


def _sec_redes_coleta(res):
    """12/11 dona: "vamos adicionar os dados dos Shorts, Instagram e TikTok; quero eliminar o outro chat e ficar só com
    esse". Shorts = uploads_ledger.jsonl (tipo short); TikTok/Instagram = logs do dia do postador.
    13/11: em TABELA por canal (dona: "manter sempre os dados em tabelas")."""
    out = ["## 📲 Shorts, TikTok e Instagram"]
    led = Path(r"D:\postador-de-videos\logs\uploads_ledger.jsonl")
    sh, por_canal = [], Counter()
    try:
        with open(led, "rb") as f:
            f.seek(0, 2)
            f.seek(max(0, f.tell() - 2_000_000))
            for l in f.read().decode("utf-8", "ignore").splitlines()[1:]:
                try:
                    d = json.loads(l)
                except ValueError:
                    continue
                ts = str(d.get("ts", ""))[:19]
                if ts.startswith(agora.strftime("%Y-%m-%d")) and d.get("tipo") != "completo":
                    t = datetime.fromisoformat(ts)
                    sh.append((t, d))
                    por_canal[d.get("canal", "?")] += 1
    except OSError:
        pass
    s1, s2 = _conta(sh)
    res["sh"] = (s1, s2)
    desde_canal = Counter(d.get("canal", "?") for t, d in sh if t >= ultima)
    out.append(f"**YouTube Shorts:** {s1} desde a última · {s2} hoje em {len(por_canal)} canais")
    if por_canal:
        out += ["", "| Canal | Desde a última | Hoje |", "|---|---:|---:|"]
        out += [f"| {c} | {desde_canal.get(c, 0)} | {n} |" for c, n in por_canal.most_common()]
        out.append("")
    logs = Path(r"D:\postador-de-videos\logs")
    tk = logs / f"tiktok_{agora:%Y%m%d}.log"
    ok_tk, err_tk = [], []
    try:
        for l in tk.read_text(encoding="utf-8", errors="ignore").splitlines():
            m = re.match(r"\[(\d\d):(\d\d):\d\d\]\s+(OK #\d+ \(([^)]+)\)|.*(FALHOU|ERRO|falhou))", l)
            if m:
                t = agora.replace(hour=int(m.group(1)), minute=int(m.group(2)), second=0, microsecond=0)
                (ok_tk if "OK #" in l else err_tk).append((t, m.group(4) or l[11:90]))
    except OSError:
        pass
    k1, k2 = _conta(ok_tk)
    e1, e2 = _conta(err_tk)
    res["tk"] = (k1, k2)
    out.append(f"**TikTok:** {k1} postados desde a última · {k2} hoje ({len({c for _, c in ok_tk})} contas) · "
               f"falhas {e1} desde a última / {e2} hoje")
    try:
        resumo = [l for l in (logs / "tiktok_auto.log").read_text(encoding="utf-8", errors="ignore")
                  .splitlines()[-40:] if "deslogados" in l or "sem postar hoje" in l]
        if resumo:
            out.append("  - " + " | ".join(r[11:].strip() for r in resumo[-2:]))
    except OSError:
        pass
    ig_ok, ig_err = [], []
    try:
        # o log do Instagram não tem data na linha: lê de trás pra frente e para quando a hora "volta" (virou o dia)
        ls = (logs / "instagram_auto.log").read_text(encoding="utf-8", errors="ignore").splitlines()
        anterior = 24 * 60
        for l in reversed(ls):
            m = re.match(r"\[(\d\d):(\d\d):\d\d\]", l)
            if not m:
                continue
            minuto = int(m.group(1)) * 60 + int(m.group(2))
            if minuto > anterior + 5:  # hora maior que a da linha seguinte = linha de ontem
                break
            anterior = minuto
            r = re.search(r"=== RESUMO Instagram: postados (\d+) \| erros (\d+)", l)
            if r:
                t = agora.replace(hour=int(m.group(1)), minute=int(m.group(2)), second=0, microsecond=0)
                ig_ok += [t] * int(r.group(1))
                ig_err += [t] * int(r.group(2))
    except OSError:
        pass
    i1 = sum(1 for t in ig_ok if t >= ultima)
    res["ig"] = (i1, len(ig_ok))
    out.append(f"**Instagram:** {i1} postados desde a última · {len(ig_ok)} hoje · erros "
               f"{sum(1 for t in ig_err if t >= ultima)} desde a última / {len(ig_err)} hoje")
    try:
        trav = [l for l in (logs / "instagram_auto.log").read_text(encoding="utf-8", errors="ignore")
                .splitlines()[-300:] if re.search(r"verifica|challenge|bloquead|checkpoint|suspens", l, re.I)]
        if trav:
            out.append(f"  - ⚠️ Instagram pedindo verificação/travado: {trav[-1][11:160]}")
    except OSError:
        pass
    return out


def sec_trio_midia():
    """14/11 dona ("temos novos geradores de vídeo e imagem, coloque no relatório porque está em avaliação e precisaremos
    corrigir quando for rotacionando entre contas e começar a dar erro" — D:\\gemini-argo\\TRIO_MIDIA.md): Gemini sem
    navegador (1º) x Flow (2º/3º). midia.log = Gemini; geracoes.jsonl = Flow."""
    out = ["## 🎞️ Geradores de imagem e vídeo (em avaliação — TRIO_MIDIA.md)"]
    ger = {("imagem", "ok"): [], ("imagem", "falha"): [], ("video", "ok"): [], ("video", "falha"): []}
    motivos, contas_ok, contas_err = Counter(), Counter(), Counter()
    ini_dia = agora.strftime("%Y-%m-%d")
    try:
        for l in Path(r"D:\gemini-argo\midia.log").read_text(encoding="utf-8", errors="ignore").splitlines()[-3000:]:
            if not l.startswith(ini_dia):
                continue
            m = re.match(r"(\S+ \S+) \w+ (imagem|video) (OK|falhou) (\S+?):? (\d+)?s?", l)
            if not m:
                continue
            t = datetime.fromisoformat(m.group(1))
            tipo, res, conta = m.group(2), ("ok" if m.group(3) == "OK" else "falha"), m.group(4).rstrip(":")
            seg = int(m.group(5)) if res == "ok" and m.group(5) else None
            ger[(tipo, res)].append((t, seg))
            (contas_ok if res == "ok" else contas_err)[conta] += 1
            if res == "falha":
                txt = l.split(":", 3)[-1].lower()
                motivos["cota esgotada" if "limit" in txt or "cota" in txt else "não ficou pronto (timeout)"
                        if "não ficou pronto" in txt else "cookie/login" if "cookie" in txt or "401" in txt
                        else "outro"] += 1
    except OSError:
        out.append("- midia.log sem leitura")
    flow = _flow_hoje()
    flow_t = [(datetime.fromisoformat(d["quando"][:19]), d) for d in flow]
    med = lambda xs: f"{sorted(xs)[len(xs) // 2]} s" if xs else "—"  # noqa: E731
    out += ["| Gerador | Tipo | OK desde a última | OK hoje | Falhas hoje | Tempo (mediana) |",
            "|---|---|---:|---:|---:|---:|"]
    for tipo in ("imagem", "video"):
        oks, fs = ger[(tipo, "ok")], ger[(tipo, "falha")]
        out.append(f"| Gemini (sem navegador) | {tipo} | {sum(1 for t, _ in oks if t >= ultima)} | {len(oks)} | "
                   f"{len(fs)} | {med([s for _, s in oks if s])} |")
    out.append(f"| Flow | imagem | {sum(1 for t, _ in flow_t if t >= ultima)} | {len(flow_t)} | — | — |")
    tot_g = len(ger[("imagem", "ok")]) + len(ger[("imagem", "falha")])
    if tot_g:
        out.append(f"\nGemini imagem: {100 * len(ger[('imagem', 'ok')]) // tot_g}% de acerto hoje")
    if motivos:
        out.append("**Erros do Gemini hoje:** " + ", ".join(f"{k} {n}" for k, n in motivos.most_common()))
    if contas_err:
        out.append("**Contas com erro:** " + ", ".join(f"{c} {n}" for c, n in contas_err.most_common(8))
                   + f" · contas que geraram: {len(contas_ok)}")
    return out


def sec_insta_http():
    out = ["## 📸 Instagram e 🌐 navegador sem navegador"]
    try:
        ls = [json.loads(l) for l in (BASE / "estado" / "instagram_publico.jsonl").read_text(encoding="utf-8")
              .splitlines()[-200:] if l.strip() and l.strip() != "null"]
        hj = [d for d in ls if str(d.get("em", "")).startswith(agora.strftime("%Y-%m-%d"))]
        out.append(f"- Instagram (contas de IA): {len(hj)} leituras hoje"
                   + (f"; última {hj[-1].get('conta')}: {hj[-1].get('seguidores')} seguidores" if hj else ""))
    except OSError:
        out.append("- Instagram: sem leitura")
    vias = Counter(str(d.get("via") or "chrome").split(":")[0] for d in _flow_hoje())
    if vias:
        out.append("- Flow por via hoje: " + ", ".join(f"{k} {n}" for k, n in vias.most_common()))
    # 12/11 (chat CURTOS): estado da troca automática de rota do Flow (veo\beta\vigia_flow.py, tarefa VigiaFlow)
    try:
        vf = json.loads(Path(r"D:\veo\beta\logs\vigia_flow.json").read_text(encoding="utf-8"))
        ri = (vf.get("rotas") or {}).get("imagem") or {}
        ja, u2 = ri.get("janela") or {}, vf.get("ultimas_2h") or {}
        nome = {"ligado": "SEM NAVEGADOR", "teste": "TESTANDO a volta", "desligado": "PELA TELA (sem navegador quebrou)"}
        out.append(f"- Rota do Flow (imagem): {nome.get(ri.get('estado'), ri.get('estado', '?'))} — 30 min: "
                   f"{ja.get('ok', '?')}/{ja.get('pedidos', '?')} ok; 2 h: {u2.get('http_ok', 0)} sem navegador + "
                   f"{u2.get('tela_ok', 0)} tela" + (
                       # 17/11: 0 pedidos na janela = ninguém pediu imagem ao Flow (não é rota quebrada)
                       "  (sem pedido ao Flow agora — não é falha)" if u2 and not ja.get("pedidos")
                       and not u2.get('http_ok') and not u2.get('tela_ok') else
                       "  ⚠️ AS DUAS ROTAS PARADAS" if u2 and not u2.get('http_ok') and not u2.get('tela_ok') else ""))
    except (OSError, ValueError):
        out.append("- Rota do Flow: vigia sem leitura")
    return out


def sec_celulares_adb():
    """16/11 dona ("estamos adicionando os celulares não só pra render, mas pra upar vídeos e gerar imagens e vídeos
    pela depuração USB; já quero o uso deles no relatório"): D:\\projeto celular sub controle\\vigilancia.jsonl — uma
    linha por tentativa (serial, conta, tipo imagem/video/upload, resultado ok/sem_cota/bloqueio/captcha/erro/offline,
    segundos). Desde a última ronda + hoje, por celular e tipo."""
    import collections
    out = ["## 📲 Celulares via depuração (ADB): imagem, vídeo e upload"]
    pasta = Path(r"D:\projeto celular sub controle")
    nomes = {"100.117.134.73": "S20", "100.103.218.7": "S20 Ultra", "100.75.139.24": "G20", "100.87.168.9": "A3"}
    linhas = []
    try:
        for l in (pasta / "vigilancia.jsonl").read_text(encoding="utf-8", errors="ignore").splitlines():
            try:
                linhas.append(json.loads(l))
            except ValueError:
                pass
    except OSError:
        return out + ["- sem registro ainda (vigilancia.jsonl)"]
    def _t(r):
        try:
            return datetime.fromisoformat(str(r.get("quando", ""))[:19])
        except ValueError:
            return None
    hj = [r for r in linhas if _t(r) and _t(r).date() == agora.date()]
    desde = [r for r in hj if _t(r) >= ultima.replace(tzinfo=None) if _t(r)] if hj else []
    if not hj:
        return out + ["- nenhuma tentativa hoje"]
    ok_h = sum(1 for r in hj if r.get("resultado") == "ok")
    out.append(f"- Hoje: {len(hj)} tentativas, {ok_h} ok ({100 * ok_h // max(1, len(hj))}%) | desde a última: "
               f"{len(desde)} ({sum(1 for r in desde if r.get('resultado') == 'ok')} ok)")
    por = collections.defaultdict(lambda: collections.Counter())
    tempo = collections.defaultdict(list)
    for r in hj:
        cel = nomes.get(str(r.get("serial", "")).split(":")[0], str(r.get("serial", "?"))[:15])
        chave = (cel, r.get("tipo", "?"))
        por[chave][r.get("resultado", "?")] += 1
        if r.get("resultado") == "ok" and r.get("segundos"):
            tempo[chave].append(r["segundos"])
    out += ["", "| Celular | Tipo | ✅ ok | Sem cota | Bloqueio/captcha | Erro/offline | Tempo médio |",
            "|---|---|---:|---:|---:|---:|---:|"]
    for (cel, tipo), c in sorted(por.items()):
        t = tempo[(cel, tipo)]
        out.append(f"| {cel} | {tipo} | {c['ok']} | {c['sem_cota']} | {c['bloqueio'] + c['captcha']} | "
                   f"{c['erro'] + c['offline']} | {(str(round(sum(t) / len(t))) + ' s') if t else '—'} |")
    pausados = [p.name for p in pasta.glob("pausado_*.txt")]
    if pausados:
        out.append(f"- ⏸️ pausados por bloqueio: {', '.join(pausados)}")
    erros = collections.Counter(r.get("detalhe", "")[:60] for r in hj if r.get("resultado") in ("erro", "offline"))
    if erros:
        out.append("- Erros mais comuns: " + "; ".join(f"{k} ({v})" for k, v in erros.most_common(2) if k))
    return out


def sec_urgente():
    """20/11 dona ("isso não pode acontecer; se o conserto não funcionar, passar com urgência para o chat e analisar
    quantos processos têm esse tipo de erro"): processos sem sucesso além do prazo (vigilancia.med_sem_sucesso,
    lista em config_processos_vigiados.json) vão no TOPO do relatório. O chat da ronda conserta na mesma hora."""
    try:
        sys.path.insert(0, str(BASE))
        import vigilancia
        achados = vigilancia.med_sem_sucesso(agora)
    except Exception as e:  # noqa: BLE001
        return ["## 🚨 Processos parados", f"- não consegui conferir ({type(e).__name__}: {e})"]
    if not achados:
        return ["## 🚨 Processos parados", "- nenhum: todos os processos vigiados tiveram sucesso dentro do prazo"]
    cp_ms = Path(r"D:\ms-energy\logs\checkpoint_ig.json").exists()
    agora_fix, so_dona = [], []
    for a in achados:
        tit, ev = a.get("titulo", ""), a.get("evidencia", "")
        if "Carrossel MS Energy" in tit and (cp_ms or "checkpoint" in ev.lower()):
            msg = "Carrossel MS Energy: Instagram @msenergycap em checkpoint (entrar em instagram.com e confirmar identidade)"
            so_dona.append(msg)
            _SO_DONA.append(msg)
        else:
            agora_fix.append(a)
    out = []
    if agora_fix:
        out += ["## 🚨 PROCESSOS PARADOS — consertar AGORA"] + [f"- **{a['titulo']}** — {a['evidencia'][:220]}" for a in agora_fix]
    else:
        out += ["## 🚨 Processos parados", "- nenhum processo consertável parado"]
    if so_dona:
        out += ["", "### 🙋 Aguardando a dona (não é bug de código)"] + [f"- {m}" for m in so_dona]
    return out


def sec_facebook():
    """20/11 dona ("adicionamos agora Facebook, adicione também no relatório"): Reels nas Páginas (postar_facebook_paginas,
    tarefa FacebookPaginas) + views medidas (fb_medir -> logs\\fb_views.jsonl). Só lê arquivos locais.
    RONDA_FACEBOOK=0 tira a seção."""
    if os.environ.get("RONDA_FACEBOOK", "1") == "0":
        return []
    out = ["## 📘 Facebook (Reels nas Páginas)"]
    fb = Path(r"D:\postador-de-videos")
    cfg = _json(fb / "config" / "facebook_paginas.json", {}) or {}
    nomes = {k: v.get("nome", k) for k, v in (cfg.get("paginas") or {}).items()}
    post = (_json(fb / "logs" / "facebook_paginas.json", {}) or {}).get("postados") or {}
    views = {}
    try:
        for l in (fb / "logs" / "fb_views.jsonl").read_text(encoding="utf-8", errors="ignore").splitlines():
            try:
                d = json.loads(l)
            except ValueError:
                continue
            views[d.get("pagina")] = d  # fica a leitura mais nova de cada Página
    except OSError:
        pass
    linhas, tot_d, tot_h = [], 0, 0
    for k in sorted(set(nomes) | set(post) | set(views)):
        itens = post.get(k) or []
        hj = [x for x in itens if str(x.get("quando", "")).startswith(f"{agora:%Y-%m-%d}")]
        dd = [x for x in hj if _dt(x.get("quando")) and _dt(x.get("quando")) >= ultima]
        tot_d += len(dd)
        tot_h += len(hj)
        v = views.get(k) or {}
        reels = v.get("reels") or []
        soma = sum(int(r.get("views") or 0) for r in reels)
        linhas.append(f"| {nomes.get(k, k)} | {len(dd)} | {len(hj)} | {len(itens)} | "
                      f"{soma if reels else '—'} | {v.get('seguidores', '—')} |")
    out.append(f"- Reels postados: **{tot_d} desde a última · {tot_h} hoje** em {len(linhas)} Páginas "
               "(MS Energy posta pelo postar_ms_energy, fora desta tabela)")
    if linhas:
        out += ["", "| Página | Desde a última | Hoje | Total | Views (reels medidos) | Seguidores |",
                "|---|---:|---:|---:|---:|---:|", *linhas]
    # erros da rodada mais recente
    try:
        # 07/12: a rodada de hora em hora escreve em facebook_paginas.log (os fb_rodada_*.log pararam em 20/11)
        rod = max([*(fb / "logs").glob("fb_rodada_*.log"), fb / "logs" / "facebook_paginas.log"],
                  key=lambda p: p.stat().st_mtime if p.exists() else 0)
        linhas_rod = rod.read_text(encoding="utf-8", errors="ignore").splitlines()
        ini = max([i for i, l in enumerate(linhas_rod) if "rodada da hora" in l] or [0])
        erros = [l.strip() for l in linhas_rod[ini:] if l.strip().startswith("ERRO")]
        if erros:
            out.append(f"- ⚠️ {len(erros)} erro(s) na última rodada ({rod.name}): {erros[-1][:140]}")
    except (OSError, ValueError):
        pass
    return out


def _dt(s):
    try:
        return datetime.fromisoformat(str(s)[:19])
    except ValueError:
        return None


def sec_3d():
    """16/11 dona ("adicione no relatório os Shorts 3D, vamos ver como se saem em visualizações"): kit3d-producao.
    Feitos/falhos hoje (logs\\diario.log), postados (posted_url nos postar.json 3d-*) e views (painel :8790/api/ranking)."""
    out = ["## 🧊 Shorts 3D (kit3d — teste de formato)"]
    base = Path(r"D:\kit3d-producao")
    if (base / "PARADO.json").exists():
        out.append("- ⏸️ PARADO (D:\\kit3d-producao\\PARADO.json)")
    feitos = falhas = 0
    try:
        for l in (base / "logs" / "diario.log").read_text(encoding="utf-8", errors="ignore").splitlines():
            if hoje in l or f"{agora:%Y-%m-%d}" in l:
                feitos += "PRONTO" in l
                falhas += "FALHOU" in l
    except OSError:
        pass
    vids = []
    for pj in Path(r"D:\hipercool-materiais\historias-em-frames").glob("3d-*/postar.json"):
        d = _json(pj, {}) or {}
        url = d.get("posted_url") or ""
        canal = d.get("canal_postado") or ""
        vid = ""
        if url.startswith("http"):
            vid = url.rsplit("/", 1)[-1]
            link = f"https://youtu.be/{vid}"
        elif url.startswith("celular:"):
            partes = url.split(":", 2)
            if not canal and len(partes) > 1:
                canal = partes[1]
            quando = partes[2][:16] if len(partes) > 2 and partes[2] != "None" else "sem data"
            link = f"celular ({quando})"
        elif url:
            link = url
        else:
            link = "não postado"
        vids.append((pj.parent.name, vid, canal, link))
    views = {}
    if any(v for _, v, _, _ in vids):
        try:
            import urllib.request as _u
            rk = json.loads(_u.urlopen("http://127.0.0.1:8790/api/ranking?dias=30", timeout=150).read())
            views = {r["id"]: r.get("views") for r in rk.get("videos", [])}
        except Exception:  # noqa: BLE001
            pass
    out.append(f"- Hoje: {feitos} prontos, {falhas} falharam | total: {len(vids)} Shorts 3D, "
               f"{sum(1 for _, _, _, lk in vids if lk != 'não postado')} postados")
    # 18/11: "0 postados" escondia que a rede já tinha reservado os 3D (12:07/19:04/21:41) — mostra a agenda da rede.
    # RONDA_3D_AGENDA=0 tira.
    if os.environ.get("RONDA_3D_AGENDA", "1") != "0":
        try:
            lr = Path(rf"D:\manhwa-react\logs\rede_{agora:%Y%m%d}.log").read_text(encoding="utf-8", errors="ignore")
            m = re.findall(r"reservados sobem mais perto do horario: (.*)", lr)
            if m:
                ag = sorted(re.findall(r"Dentro das Coisas 3D (\d\d/\d\d \d\d:\d\d)", m[-1]))
                if ag:
                    out.append(f"- 📅 Agendados pela rede (sobem perto do horário): {', '.join(ag)}")
            # 18/11: "agendado 21:41" escondia 12 tentativas de upload falhas no dia (modal "verificação única")
            falhas_up = re.findall(r"Dentro das Coisas 3D: hist:(\S+) nao subiu \(erro: ([^)]{0,60})", lr)
            if falhas_up:
                out.append(f"- ❌ Upload falhou hoje {len(falhas_up)}x (última: {falhas_up[-1][0]} — {falhas_up[-1][1]})")
        except OSError:
            pass
    if vids:
        out += ["", "| Short | Canal | Link | Views |", "|---|---|---|---:|"]
        for nome, vid, canal, link in sorted(vids, key=lambda t: (t[3] == "não postado", t[0])):
            out.append(f"| {nome} | {canal or '—'} | {link} | {views.get(vid, '—') if vid else '—'} |")
    return out


def sec_hydrogen():
    """18/11 dona ("como o Hydrogen está indo — modelo novo, acompanhar se é inferior ou superior ao Gemini 3.8"):
    (1) placar das caixas de código (entregou = mudança útil sem quebrar arquivo) e (2) chamadas no OmniRoute (todo
    lugar que usa o Hydrogen passa por lá). RONDA_HYDROGEN=0 tira a seção."""
    if os.environ.get("RONDA_HYDROGEN", "1") == "0":
        return []
    out = ["## 🧪 Hydrogen x Gemini 3.8 (consertos de código)"]
    try:
        if r"D:\hipercool-materiais\comum" not in sys.path:
            sys.path.append(r"D:\hipercool-materiais\comum")
        import placar_modelos
        r = placar_modelos.resumo()
    except Exception:  # noqa: BLE001
        r = {}
    if r:
        out += ["", "| Modelo | Tentativas | ✅ Entregou | % | Tempo (mediana) | Onde |", "|---|---:|---:|---:|---:|---|"]
        for fam in ("Hydrogen", "Gemini 3.8"):
            x = r.get(fam)
            if not x:
                out.append(f"| {fam} | 0 | 0 | — | — | — |")
                continue
            onde = ", ".join(f"{k} {v[1]}/{v[0]}" for k, v in x["lugares"].items())
            out.append(f"| {fam} | {x['tentativas']} | {x['entregou']} | {x['pct']}% | "
                       f"{x['mediana_s'] or '—'} s | {onde} |")
    else:
        out.append("- Caixas de código: nenhuma tentativa registrada ainda (placar começou 18/11 ~11h).")
    try:
        p = subprocess.run(["ssh", "-o", "ConnectTimeout=15", "-o", "BatchMode=yes", "hermes-bloqueio",
                            "python3 /opt/omniroute/placar_modelos.py 2>/dev/null"],
                           capture_output=True, text=True, timeout=120, creationflags=0x08000000)
        d = json.loads(p.stdout.strip().splitlines()[-1])["modelos"]
        partes = []
        for m, x in sorted(d.items(), key=lambda t: -t[1]["total"]):
            nome = "Hydrogen (sonar)" if "hydrogen-sonar" in m else m.split("/")[-1]
            partes.append(f"{nome}: {x['ok']}/{x['total']} ok, {x['mediana_s'] or '—'} s")
        out.append("- Chamadas no OmniRoute hoje (todos os lugares): " + " · ".join(partes))
    except Exception:  # noqa: BLE001
        out.append("- Chamadas no OmniRoute: sem leitura agora")
    return out


def sec_videos_disco():
    """23/11 dona ("os vídeos acumulados ninguém via; eu mesma tive que investigar — isso não pode acontecer"): resumo
    do INVENTARIO_VIDEOS.md (gerente_videos.py, tarefa GerenteVideos 2/2 h) — o que ocupa o disco e por quê, e aviso
    quando a pasta SEM regra automática passa de 5 GB. RONDA_VIDEOS=0 tira a seção."""
    if os.environ.get("RONDA_VIDEOS", "1") == "0":
        return []
    try:
        d = json.loads((BASE / "estado" / "inventario_videos.json").read_text("utf-8"))
    except (OSError, ValueError):
        return ["## 📦 Vídeos no disco", "- inventário ainda não rodou (gerente_videos.py)"]
    fila = sum(x["bytes"] for x in d["itens"] if "FILA" in x["regra"])
    sobra = sum(x["bytes"] for x in d["itens"] if x["regra"].startswith("R"))
    out = ["## 📦 Vídeos no disco (gerente_videos)",
           f"- Disco D livre: **{d.get('livre_gb')} GB** (lido {d.get('em', '')[11:16]}). Fila (não postados): "
           f"{fila / 1e9:.1f} GB · sobras que a próxima limpeza tira: {sobra / 1e9:.1f} GB. Detalhe: INVENTARIO_VIDEOS.md"]
    # 23/11: assets = banco de clipes/músicas da produção (material, não sobra) — só aparece se crescer muito
    material = {r"D:\hipercool-materiais\assets": 15e9}
    grandes = [(o, n, b) for o, (n, b) in (d.get("outras") or {}).items() if b > material.get(o, 5e9)]
    for o, n, b in grandes:
        tipo = "material da produção cresceu" if o in material else "SEM regra automática"
        out.append(f"- ⚠️ `{o}`: {n} vídeos, {b / 1e9:.1f} GB {tipo} — conferir o que é")
    return out


def sec_fish_celular():
    """23/11 dona ("fish tem que entrar os créditos no relatório"; "posts dos celulares não estão sendo contados"):
    créditos do Fish (comum/fish_audio/creditos.json: 1 crédito por caractere, 8.000/conta/MÊS, renova dia 18) com
    gasto real dos últimos 3 dias (cache/*.mp3 x ~110 caracteres) e dias até acabar; e postagens pelos celulares
    (projeto celular/postagens_celular.jsonl: ok/erro/motivo hoje). RONDA_FISH_CEL=0 tira a seção."""
    if os.environ.get("RONDA_FISH_CEL", "1") == "0":
        return []
    out = ["## 🐟 Fish (créditos) e 📱 postagens pelos celulares"]
    try:
        c = json.loads(Path(r"D:\hipercool-materiais\comum\fish_audio\creditos.json").read_text("utf-8"))
        vivas = {e: x for e, x in c.items() if isinstance(x, dict) and x.get("logado")}
        resto = sum(int(x.get("restantes") or 0) for x in vivas.values())
        cache = Path(r"D:\hipercool-materiais\comum\fish_audio\cache")
        lim = time.time() - 3 * 86400
        n3 = sum(1 for f in cache.glob("*.mp3") if f.stat().st_mtime > lim) if cache.exists() else 0
        por_dia = n3 * 110 / 3
        dias = f"{resto / por_dia:.0f} dias no ritmo dos últimos 3 dias" if por_dia else "sem uso nos últimos 3 dias"
        out.append(f"- Fish: **{len(vivas)} contas logadas** de {len(c)}, **{resto:_} créditos** (= ~{resto / 1000:.0f} "
                   f"min de fala; 1 crédito por caractere, 8.000/conta/mês, renova dia 18) · {n3} áudios em 3 dias "
                   f"(~{por_dia:_.0f} créditos/dia) → {dias}. Produzir TODOS os Shorts com Fish (~100/dia, ~60 s cada)"
                   f" gastaria ~{100 * 60 * 15:_} créditos/dia = ~{resto / (100 * 60 * 15):.1f} dias.".replace("_", "."))
    except Exception as e:  # noqa: BLE001
        out.append(f"- Fish: não li os créditos ({type(e).__name__})")
    try:
        hoje = agora.strftime("%Y-%m-%d")
        ok = err = inc = 0
        mot = {}
        for ln in Path(r"D:\projeto celular sub controle\postagens_celular.jsonl").read_text(
                "utf-8", errors="ignore").splitlines()[-3000:]:
            try:
                r = json.loads(ln)
            except ValueError:
                continue
            if not str(r.get("quando", "")).startswith(hoje):
                continue
            res = r.get("resultado")
            ok += res == "ok"
            inc += res == "incerto"
            if res == "erro":
                err += 1
                m = str(r.get("motivo") or "?")[:60]
                mot[m] = mot.get(m, 0) + 1
        top = "; ".join(f"{m} ({n})" for m, n in sorted(mot.items(), key=lambda kv: -kv[1])[:3])
        out.append(f"- Celulares hoje: **{ok} postados**, {err} erros, {inc} incertos" + (f" — erros: {top}" if top else "")
                   + ". Views desses posts ainda não são medidas (o app não devolve o ID do vídeo).")
    except Exception as e:  # noqa: BLE001
        out.append(f"- Celulares: não li postagens_celular.jsonl ({type(e).__name__})")
    return out


def sec_medico():
    """23/11 dona ("scripts pra ficar analisando e tomando decisões de melhorias"): resumo do medico_recuperacao.py
    (MEDICO.md) — decisões do dia e placar das alavancas. RONDA_MEDICO=0 tira a seção."""
    if os.environ.get("RONDA_MEDICO", "1") == "0":
        return []
    p = BASE / "MEDICO.md"
    if not p.exists():
        return ["## 🩺 Médico da recuperação", "- ainda não rodou (tarefa MedicoRecuperacao 07:10)"]
    t = p.read_text(encoding="utf-8", errors="ignore").split("## Decisões desta rodada", 1)
    titulo = t[0].splitlines()[0].replace("# ", "## ")
    return [titulo, "## Decisões desta rodada" + t[1]] if len(t) > 1 else [titulo]


def sec_recuperacao():
    """19/11 dona ("temos que acompanhar se esses canais vão se recuperar ou vão continuar restringidos"): depois dos 13
    canais removidos em 17-18/11, os VIVOS caíram de alcance. Views ganhas por dia de cada canal vivo (diferença do
    total público em estado\\canais_views_hist.jsonl, 1ª leitura de cada dia) x a média ANTES (12-16/11).
    Recuperado = >= 70% da média de antes; restrito = < 30%. RONDA_RECUPERACAO=0 tira a seção."""
    if os.environ.get("RONDA_RECUPERACAO", "1") == "0":
        return []
    arq = BASE / "estado" / "canais_views_hist.jsonl"
    prim = {}  # (slug, dia) -> (ts, views, nome)
    ult = {}   # slug -> (ts, views)
    try:
        for ln in arq.read_text(encoding="utf-8", errors="ignore").splitlines()[-60000:]:
            try:
                r = json.loads(ln)
            except ValueError:
                continue
            s, ts, v = r.get("slug"), r.get("ts", ""), r.get("views")
            if not s or v is None or ts < "2026-11-11":
                continue
            # 19/11 (dona viu no painel 6.363 "hoje" contra os 39 mil que eu dei): o YouTube só atualiza o total de
            # views de MADRUGADA, fechando o dia ANTERIOR — mesma regra do painel (painel_controlador, 11/11): leitura
            # antes das 06h conta no dia anterior. RONDA_VIEWS_MADRUGADA=0 volta ao dia do relógio.
            _corte = 6 if os.environ.get("RONDA_VIEWS_MADRUGADA", "1") != "0" else 0
            _d = (datetime.fromisoformat(ts[:16]) - timedelta(hours=_corte)).date().isoformat()
            k = (s, _d)
            if k not in prim or ts < prim[k][0]:
                prim[k] = (ts, v, r.get("nome") or s)
            if s not in ult or ts > ult[s][0]:
                ult[s] = (ts, v)
    except OSError:
        return ["## 🩺 Recuperação dos canais", "- sem canais_views_hist.jsonl"]
    try:
        trav = set(json.loads(Path(r"D:\postador-de-videos\config\contas_travadas.json")
                              .read_text(encoding="utf-8")).keys())
    except (OSError, ValueError, AttributeError):
        trav = set()
    antes = [f"2026-11-{d}" for d in range(12, 17)]
    hoje_iso = agora.strftime("%Y-%m-%d")
    linhas = []
    for s in sorted({k[0] for k in prim}):
        if s in trav:
            continue
        dias = sorted(d for (ss, d) in prim if ss == s)
        ganho = {}
        for a, b in zip(dias, dias[1:]):
            ganho[a] = prim[(s, b)][1] - prim[(s, a)][1]
        base = [ganho[d] for d in antes if d in ganho]
        if not base:
            continue
        media = sum(base) / len(base)
        ontem = (agora - timedelta(days=1)).strftime("%Y-%m-%d")
        g_ontem = ganho.get(ontem)
        g_hoje, real_hoje = None, None  # 19/11: o dia de hoje só fecha amanhã de madrugada
        # hoje até agora, projetado pro dia inteiro
        g_hoje = None
        real_hoje = None  # 19/11 dona: "além da projeção de hoje, o real atual também"
        if False and (s, hoje_iso) in prim and s in ult and ult[s][0][:10] == hoje_iso:
            real_hoje = ult[s][1] - prim[(s, hoje_iso)][1]
            h = max(1.0, (datetime.fromisoformat(ult[s][0]) - datetime.fromisoformat(prim[(s, hoje_iso)][0]))
                    .total_seconds() / 3600)
            # o total público pula em degraus: projeção só com 6 h+ de leitura (de manhã exagerava 2x)
            g_hoje = (ult[s][1] - prim[(s, hoje_iso)][1]) * 24 / h if h >= 6 else None
        ref = g_hoje if g_hoje is not None else g_ontem
        if ref is None or media <= 0:
            est = "—"
        else:
            p = ref / media
            est = "✅ recuperado" if p >= 0.7 else ("🟡 parcial" if p >= 0.3 else "🔴 restrito")
        nome = prim[(s, dias[-1])][2]
        # 25/11 dona: "comparar sempre com o dia anterior" — ontem x anteontem é a leitura principal
        g_ante = ganho.get((agora - timedelta(days=2)).strftime("%Y-%m-%d"))
        if g_ontem is not None and g_ante:
            dp = g_ontem / g_ante - 1
            dia = f"{dp:+.0%} {'🟢' if dp >= 0.10 else ('🔴' if dp <= -0.10 else '⚪')}"
        else:
            dp, dia = None, "—"
        linhas.append((dp if dp is not None else -9,
                       f"| {nome[:24]} | {'—' if g_ante is None else f'{g_ante:,.0f}'} | "
                       f"{'—' if g_ontem is None else f'{g_ontem:,.0f}'} | {dia} | {media:,.0f} | {est} |"
                       .replace(",", ".")))
    linhas.sort(key=lambda x: -x[0])
    out = ["## 🩺 Recuperação dos canais vivos — ontem x anteontem (dona 25/11)",
           f"- {sum(1 for x, _ in linhas if x >= 0.10)} subiram, {sum(1 for x, _ in linhas if -9 < x <= -0.10)} caíram, "
           f"{sum(1 for x, _ in linhas if -0.10 < x < 0.10)} iguais, {sum(1 for x, _ in linhas if x == -9)} sem dado (🟢 +10% ou mais, 🔴 -10% ou mais)",
           "| Canal | Anteontem | Ontem | Ontem x anteontem | Média pré-ban | Situação |", "|---|---:|---:|---:|---:|---|"]
    out += [l for _, l in linhas]
    n = Counter(l.rsplit("|", 2)[-2].strip() for _, l in linhas)
    out.append("- Hoje só fecha amanhã de madrugada (o YouTube atualiza o total de views 1x por dia, entre 00h e 06h).")
    out.append(f"- Resumo: {n.get('✅ recuperado', 0)} recuperados, {n.get('🟡 parcial', 0)} parciais, "
               f"{n.get('🔴 restrito', 0)} restritos (recuperado = ≥ 70% da média de antes; restrito = < 30%)")
    return out


def main(gravar):
    partes = [f"# Relatório completo — {agora:%d/%m, %H:%M}",
              f"_(desde a última ronda = desde {ultima:%d/%m %H:%M})_"]
    # 13/11 dona ("pode parar de focar no Medieval; foco nos mais vistos"): mais vistos logo depois dos números,
    # a série vai pro fim
    for f in (sec_urgente, sec_numeros, sec_recuperacao, sec_medico, sec_fish_celular, sec_videos_disco, sec_mais_vistos, sec_kaggle, sec_frentes, sec_maquinas, sec_capas, sec_vigia_melhorador,
              sec_pesquisador, sec_hydrogen, sec_redes, sec_facebook, sec_3d, sec_celulares_adb, sec_trio_midia, sec_insta_http, sec_serie):
        try:
            partes += [""] + f()
        except Exception as e:  # noqa: BLE001 — uma seção quebrada não derruba o relatório
            partes += ["", f"## {f.__name__}: falhou ({type(e).__name__}: {str(e)[:120]})"]
    if _SO_DONA:
        partes += ["", "## 🙋 Só você (detectado automático)"] + [f"- {x}" for x in dict.fromkeys(_SO_DONA)]
    partes += ["", "## 🛠️ O que consertei / 🙋 Só você / 🔜 Em seguida",
               "_(o chat preenche: consertos desta hora, pendências da dona e próximos passos)_"]
    print("\n".join(partes))
    if gravar:
        tmp_est = EST.with_suffix(".tmp")
        tmp_est.write_text(json.dumps({"em": agora.isoformat(timespec="seconds")}), encoding="utf-8")
        tmp_est.replace(EST)


if __name__ == "__main__":
    main(_GRAVAR)
