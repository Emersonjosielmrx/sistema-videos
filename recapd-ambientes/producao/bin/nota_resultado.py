"""nota_resultado.py - nota de um Short PRONTO pelo resultado MEDIDO no proprio canal (28/12/2026, dona: "melhore toda a
inteligencia dos canais pra postar mais videos dos que estao dando certo").

Por que existe: a regra "voz nova primeiro" (19/11) escondia todo pronto de voz antiga quando o canal tinha 3 de voz nova;
94 Shorts de pesca do inovare manhwa br (o tipo que mais rende la) ficaram parados e a semana foi agendada so com manhwa.
Como calcula, por canal: views de cada Short (2+ dias no ar) contra os outros do MESMO canal nos dias proximos (tira a
alta/queda do canal); disso sai o efeito do tipo, da fonte e da voz (nova/antiga), puxado para zero com pouca amostra.
So vale no canal em que a conta ACERTA no passado (validacao: preve cada video usando so os anteriores). Nos outros
canais nada muda (fica a regra antiga).
Quem usa: parceiro_diario.postar. Estado: estado\\nota_resultado.json (refeito a cada 12 h). NOTA_RESULTADO=0 desliga.
    python nota_resultado.py            (refaz e mostra)
"""
import json
import math
import os
import random
import statistics as st
import sys
import urllib.request
from collections import Counter, defaultdict
from datetime import datetime, timedelta
from pathlib import Path

BIN = Path(__file__).resolve().parent
ESTADO = BIN.parent / "estado" / "nota_resultado.json"
LEDGER = Path(r"D:\postador-de-videos\logs\uploads_ledger.jsonl")
API = "http://127.0.0.1:8790/api/ranking?dias=45"
VALE_H = 12          # refaz a conta depois disso
ACERTO_MIN = 0.56    # abaixo disso a conta nao ajuda o canal
PARES_MIN = 200
MAX_TIPO_DIA = 0.6   # no maximo 60% do dia com o mesmo tipo (varia o canal)
TESTE = 0.15         # parte das vagas fica para testar o que tem pouca amostra


def _motor_novo(d, pj):
    import parceiro_diario
    return bool(parceiro_diario._motor_novo({"d": d, "pj": pj}))


def _carregar():
    with urllib.request.urlopen(API, timeout=60) as r:
        vids = json.load(r)["videos"]
    led = {}
    for l in LEDGER.read_text(encoding="utf-8").splitlines():
        try:
            x = json.loads(l)
        except ValueError:
            continue
        if x.get("video_id"):
            led[x["video_id"]] = x
    limite = (datetime.now() - timedelta(days=2)).strftime("%Y-%m-%d")
    por = defaultdict(list)
    for v in vids:
        x = led.get(v.get("id")) or {}
        dia = str(v.get("abriu") or v.get("dia") or "")[:10]
        if not x.get("caminho") or not x.get("canal_id") or not dia or dia > limite or v.get("views") is None:
            continue
        pj = Path(x["caminho"]).parent / "postar.json"
        try:
            d = json.loads(pj.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            continue
        if d.get("midia"):
            por[x["canal_id"]].append({"m": d["midia"], "f": d.get("parceiro") or "", "novo": _motor_novo(d, pj),
                                       "l": math.log(v["views"] + 5), "v": v["views"],
                                       "o": datetime.fromisoformat(dia).toordinal(), "canal": v.get("canal")})
    return por


def _efeitos(linhas, k=4.0):
    """{tipo}, {fonte}, {voz}: efeito em log(views) contra os vizinhos de data do canal."""
    res = []
    for r in linhas:
        viz = [t["l"] for t in linhas if abs(t["o"] - r["o"]) <= 5 and t is not r]
        if len(viz) >= 4:
            res.append((r, r["l"] - st.mean(viz)))
    tipo, fonte, voz = {}, {}, {}
    g = defaultdict(list)
    for r, y in res:
        g[r["m"]].append(y)
    tipo = {m: sum(v) / (len(v) + k) for m, v in g.items()}
    g = defaultdict(list)
    for r, y in res:
        g[r["f"]].append(y - tipo[r["m"]])
    fonte = {f: sum(v) / (len(v) + k) for f, v in g.items()}
    g = defaultdict(list)
    for r, y in res:
        g[f"{r['m']}|{int(r['novo'])}"].append(y - tipo[r["m"]] - fonte[r["f"]])
    voz = {n: sum(v) / (len(v) + 2 * k) for n, v in g.items()}
    return {"tipo": tipo, "fonte": fonte, "voz": voz, "n_tipo": dict(Counter(r["m"] for r, _ in res)),
            "n_fonte": dict(Counter(r["f"] for r, _ in res))}


def _soma(ef, m, f, novo):
    return ef["tipo"].get(m, 0.0) + ef["fonte"].get(f, 0.0) + ef["voz"].get(f"{m}|{int(bool(novo))}", 0.0)


def _validar(linhas):
    """(acerto, pares): de 2 videos do canal com ate 4 dias de distancia, quantas vezes o de nota maior teve mais views."""
    prev, cache = [], {}
    for r in linhas:
        if r["o"] not in cache:
            tr = [t for t in linhas if t["o"] <= r["o"] - 3]
            cache[r["o"]] = _efeitos(tr) if len(tr) >= 15 else None
        if cache[r["o"]]:
            prev.append((_soma(cache[r["o"]], r["m"], r["f"], r["novo"]), r["v"], r["o"]))
    ok = n = 0
    for i in range(len(prev)):
        for j in range(i):
            a, b = prev[i], prev[j]
            if abs(a[2] - b[2]) <= 4 and abs(a[0] - b[0]) > 0.1 and a[1] != b[1]:
                n += 1
                ok += (a[0] > b[0]) == (a[1] > b[1])
    return (ok / n if n else 0.0), n


def refazer():
    out = {}
    for cid, linhas in _carregar().items():
        if len(linhas) < 30:
            continue
        acerto, n = _validar(linhas)
        rec = [r["v"] for r in linhas if r["o"] >= datetime.now().toordinal() - 16]
        ef = _efeitos(linhas)
        ef.update(canal=linhas[-1]["canal"], videos=len(linhas), acerto=round(acerto, 3), pares=n,
                  mediana_16d=st.median(rec) if rec else 0, vale=acerto >= ACERTO_MIN and n >= PARES_MIN)
        out[cid] = ef
    if out:
        tmp = ESTADO.with_name(f"{ESTADO.name}.{os.getpid()}.tmp")
        tmp.write_text(json.dumps({"_quando": datetime.now().isoformat(timespec="minutes"), "canais": out},
                                  ensure_ascii=False, indent=1), encoding="utf-8")
        os.replace(tmp, ESTADO)
    return out


_MEM = {}


def do_canal(cid):
    """Efeitos do canal, ou None (canal sem conta confiavel, desligado, ou sem dados)."""
    if os.environ.get("NOTA_RESULTADO", "1") == "0":
        return None
    if "c" not in _MEM:
        dados, idade = {}, 1e9
        try:
            dados = json.loads(ESTADO.read_text(encoding="utf-8"))
            idade = (datetime.now() - datetime.fromisoformat(dados["_quando"])).total_seconds() / 3600
        except (OSError, ValueError, KeyError):
            pass
        canais = dados.get("canais") or {}
        if idade > VALE_H:
            try:
                canais = refazer() or canais
            except Exception:  # noqa: BLE001 - API fora: usa a conta antiga por ate 7 dias
                canais = canais if idade < 168 else {}
        _MEM["c"] = canais
    ef = _MEM["c"].get(cid)
    return ef if ef and ef.get("vale") else None


def nota(x, ef):
    d = x.get("d") or {}
    return round(_soma(ef, d.get("midia"), d.get("parceiro") or "", _motor_novo(d, x["pj"])), 3)


def escolher(livres, ef, no_dia=(), por_dia=1, rnd=random):
    """(x, motivo). no_dia = [(tipo, fonte)] ja agendados nesse dia. Pega o de maior nota, sem encher o dia com 1 tipo ou
    1 fonte; TESTE das vagas vai para tipo/fonte com menos de 4 videos medidos que nao tenha nota ruim."""
    if not livres:
        return None, ""
    lim_tipo = max(1, math.ceil(MAX_TIPO_DIA * por_dia))
    lim_fonte = max(1, math.ceil(por_dia / 3))
    ct, cf = Counter(t for t, _ in no_dia), Counter(f for _, f in no_dia)
    tipo = lambda x: x["d"].get("midia")
    fonte = lambda x: x["d"].get("parceiro") or ""
    pontos = {id(x): nota(x, ef) for x in livres}
    # so entra no rodizio do dia o tipo que o canal ja publica de verdade (15+ medidos): canal de anime nunca recebe
    # pesca so para variar. Um unico tipo provado = sem limite de tipo.
    provados = [x for x in livres if ef["n_tipo"].get(tipo(x), 0) >= 15] or livres
    cand = [x for x in provados if ct[tipo(x)] < lim_tipo] or provados
    # dentro do tipo de maior nota, varia a fonte - sem descer para fonte que rende claramente menos
    topo = max(pontos[id(x)] for x in cand)
    cand = [x for x in cand if cf[fonte(x)] < lim_fonte and pontos[id(x)] >= topo - 0.6] or cand
    if rnd.random() < TESTE:
        novos = [x for x in cand if ef["n_fonte"].get(fonte(x), 0) < 4
                 and pontos[id(x)] >= topo - 0.6]
        if novos:
            x = rnd.choice(novos)
            return x, f"teste de fonte nova ({tipo(x)}/{fonte(x)}, nota {pontos[id(x)]:+.2f})"
    x = max(cand, key=lambda y: pontos[id(y)])
    return x, f"{tipo(x)}/{fonte(x)}, nota {pontos[id(x)]:+.2f}"


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    for cid, e in sorted(refazer().items(), key=lambda t: -t[1]["mediana_16d"]):
        print(f"{e['canal']} [{cid}] n={e['videos']} acerto={e['acerto']:.0%} pares={e['pares']} "
              f"med16d={e['mediana_16d']:.0f} {'VALE' if e['vale'] else 'fica a regra antiga'}")
        if e["vale"]:
            o = lambda d, n: ", ".join(f"{k} {v:+.2f}({n.get(k, '')})" for k, v in sorted(d.items(), key=lambda t: -t[1]))
            print("   tipo:", o(e["tipo"], e["n_tipo"]))
            fs = {k: v for k, v in e["fonte"].items() if e["n_fonte"][k] >= 3}
            print("   fonte:", o(fs, e["n_fonte"]))
            print("   voz:", o(e["voz"], {}))

