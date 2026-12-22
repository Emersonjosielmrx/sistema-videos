# -*- coding: utf-8 -*-
"""cortes_juri.py â€” sistema Claude Code Video (jÃºri Gemini + movimento medido + aprendiz) na linha CORTES.
# veio de claude-code-video v1.1 (gerar.py: quadros_e_movimento, VERIFICADORES_ENTRETENIMENTO, verificar_generico,
# _aprender; motor.py: executar, chamar, chamar_json) â€” adaptado: Shorts prontos de parceiro, sem camada editÃ¡vel.

Linha de muito volume (ATUALIZACAO_PARA_LINHAS "CORTES"): movimento medido em TODO Short (sem IA, barato); jÃºri de
entretenimento (4 focos em paralelo, antigravity/gemini-3-flash, reserva automÃ¡tica) em 1 a cada JURI_CADA; o
APRENDIZ reescreve linhas\\CORTES\\APRENDIDO.md com o lote (+ opiniÃ£o do dono, que vale mais) â€” quem transforma as
regras em mudanÃ§a do pipeline Ã© a sessÃ£o da linha (nÃ£o se corrige Short por Short).
SaÃ­da: linhas\\CORTES\\juri\\<pasta do Short>\\ (q01.jpg..., folha.jpg, juri.json) e linhas\\CORTES\\evolucao.jsonl.

    python cortes_juri.py rodar        # tarefa Cortes_Juri (a cada 30 min, prioridade baixa)
    python cortes_juri.py um <pasta>   # forÃ§a jÃºri num Short
"""
import json
import os
import re
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime
from pathlib import Path

SHORTS = Path(r"D:\hipercool-materiais\animes recap\shorts")
LINHA = Path(r"D:\video-fila\linhas\CORTES")
JURI = LINHA / "juri"
EVOL = LINHA / "evolucao.jsonl"
APRENDIDO = LINHA / "APRENDIDO.md"
OPINIOES = Path(r"D:\hipercool-materiais\CORTES_ULTIMO_VIDEO\OPINIOES.txt")  # 27/10: pasta mudou (dono nÃ£o achava)
OPINIOES_USADAS = Path(r"D:\hipercool-materiais\CORTES_ULTIMO_VIDEO\.opinioes_usadas.txt")
LOG = LINHA / "juri.log"
TRAVA = LINHA / ".juri.lock"
CFG_CCV = Path(r"D:\claude-code-video\config.json")  # sÃ³ leitura: gateway e chave (nÃ£o entra no sys.path)
MODELO = "antigravity/gemini-3-flash"
MODELO_RESERVA = "antigravity/gemini-3-flash"  # 05/12: antigravity/gemini-3-flash descontinuado no gateway, padronizado para antigravity/gemini-3-flash
# se repetia (23 vezes 21-23/11); o 3.8 Ã© o do texto/vigia (98,6% ok em modelo_texto.jsonl)
MOV_MIN = 4          # % de mudanÃ§a entre 20% e 80% da cena: abaixo = cena PARADA (calibrado no claude-code-video)
N_CENAS = 6          # o Short nÃ£o guarda o roteiro com tempo: 6 pedaÃ§os iguais
JURI_CADA = 4        # jÃºri em 1 a cada 4 Shorts (muito volume)
DESDE = datetime(2026, 10, 26, 19, 0).timestamp()  # Shorts anteriores Ã  implantaÃ§Ã£o nÃ£o entram
FFMPEG = "ffmpeg"
# 28/10: o jÃºri tirava ponto (e o aprendiz virou regra 19) do que a DONA decidiu: "narrar em 3Âª pessoa" contra a 1Âª
# pessoa de dorama/filme; o fim "..." do loop lido como corte; frase "truncada" que era o jÃºri juntando pedaÃ§os de
# legenda de quadros diferentes. DecisÃµes fixas do dono entram no jÃºri e no aprendiz; o roteiro real vai junto.
DECISOES_DONO = """DECISÃ•ES FIXAS DO DONO (nÃ£o sÃ£o defeito; nunca peÃ§a o contrÃ¡rio):
- Dorama, filme e histÃ³rias: narraÃ§Ã£o em 1Âª PESSOA do protagonista ('eu', 'meu') Ã© de propÃ³sito. NarraÃ§Ã£o com jeito
  de narrador brasileiro (gÃ­ria, 'francamente', bordÃ£o) Ã© de propÃ³sito.
- O fim termina com frase aberta ('provando pra essa...') que EMENDA na 1Âª frase do vÃ­deo: Ã© o LOOP, nÃ£o corte.
- Cada quadro mostra sÃ³ um PEDAÃ‡O da legenda (palavra-a-palavra): NÃƒO junte pedaÃ§os de quadros diferentes e chame de
  frase quebrada. Para julgar o texto, use o ROTEIRO abaixo (Ã© o que a voz fala).
- Tarja branca sÃ³ quando a fonte tem legenda queimada; zona segura y 150â€“1580; letra mÃ­nima 32 px."""


def log(m):
    linha = f"[{datetime.now():%d/%m %H:%M:%S}] {m}"
    print(linha, flush=True)
    with LOG.open("a", encoding="utf-8") as f:
        f.write(linha + "\n")


# â”€â”€â”€ motor (veio de claude-code-video/motor.py v1.1) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
class MotorErro(Exception):
    pass


def executar(cmd, cwd, timeout, env=None, entrada=None):
    """subprocess com saÃ­da em ARQUIVO e morte da Ã¡rvore inteira no tempo limite (26/10: um travamento segurou o
    pipe 2h20). Devolve (cÃ³digo, saÃ­da) ou levanta subprocess.TimeoutExpired."""
    import psutil
    with tempfile.TemporaryFile() as out:
        p = subprocess.Popen(cmd, cwd=str(cwd), env=env, stdin=subprocess.PIPE if entrada is not None else None,
                             stdout=out, stderr=subprocess.STDOUT,
                             creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0))  # 27/10: pythonw abria 1 janela cmd por jurado
        try:
            if entrada is not None:
                p.stdin.write(entrada)
                p.stdin.close()
            p.wait(timeout=timeout)
        except subprocess.TimeoutExpired:
            try:
                for x in psutil.Process(p.pid).children(recursive=True) + [psutil.Process(p.pid)]:
                    x.kill()
            except psutil.Error:
                pass
            raise
        out.seek(0)
        return p.returncode, out.read().decode("utf-8", "replace")


def _exe():
    achados = sorted((Path.home() / ".vscode" / "extensions").glob(
        "anthropic.claude-code-*/resources/native-binary/claude.exe"), key=lambda p: p.stat().st_mtime, reverse=True)
    if not achados:
        raise MotorErro("claude.exe nÃ£o encontrado nas extensÃµes do VS Code")
    return str(achados[0])


def chamar_json(prompt, pasta, modelo, timeout=900, max_turnos=30):
    """Gemini pelo claude.exe -p (sÃ³ Read: ele OLHA os quadros da pasta). Devolve o 1Âº objeto JSON da resposta."""
    cfg = json.loads(CFG_CCV.read_text("utf-8"))
    env = dict(os.environ, ANTHROPIC_BASE_URL=cfg["gateway"], ANTHROPIC_AUTH_TOKEN=cfg["chave"],
               ANTHROPIC_MODEL=modelo, ANTHROPIC_DEFAULT_OPUS_MODEL=modelo, ANTHROPIC_DEFAULT_SONNET_MODEL=modelo,
               ANTHROPIC_DEFAULT_HAIKU_MODEL=modelo, ANTHROPIC_SMALL_FAST_MODEL=modelo,
               CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC="1")
    env.pop("ANTHROPIC_API_KEY", None)
    cmd = [_exe(), "-p", "--output-format", "json", "--max-turns", str(max_turnos), "--setting-sources", "project",
           "--allowedTools", "Read", "--disallowedTools", "Bash,Edit,Write,WebFetch,WebSearch,Agent"]
    for tentativa in range(2):
        p = prompt if not tentativa else prompt + "\n\nIMPORTANTE: responda SÃ“ o JSON vÃ¡lido, nada mais."
        try:
            _, saida = executar(cmd, pasta, timeout, env=env, entrada=p.encode("utf-8"))
        except subprocess.TimeoutExpired:
            raise MotorErro(f"timeout {timeout}s")
        res = None
        for linha in reversed(saida.strip().splitlines()):
            if linha.startswith("{"):
                try:
                    res = json.loads(linha)
                    break
                except ValueError:
                    pass
        if not res or res.get("is_error") or res.get("subtype") != "success":
            raise MotorErro(f"{(res or {}).get('subtype')} {str((res or {}).get('result') or saida[-300:])[:300]}")
        m = re.search(r"\{.*\}", res.get("result") or "", re.S)
        if m:
            try:
                return json.loads(m.group(0))
            except ValueError:
                pass
    raise MotorErro("JSON invÃ¡lido")


# â”€â”€â”€ quadros + movimento (veio de claude-code-video/gerar.py v1.1) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
def _dur(mp4):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(mp4)],
                       capture_output=True, text=True, creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0))
    return float((r.stdout or "0").strip() or 0)


def quadros_e_movimento(mp4, pasta, cenas):
    """3 quadros por cena (20/50/80%) + folha.jpg; devolve (itens para o jÃºri, [% de movimento por cena])."""
    from PIL import Image, ImageChops, ImageStat
    pasta.mkdir(parents=True, exist_ok=True)
    itens, ims, mov, pcts = [], [], [], []
    # 12/11: as cenas do roteiro passavam do fim do vÃ­deo (sem-obra-afc76d: vÃ­deo 17,0 s, Ãºltimo quadro em ~17,x s) â€” o
    # ffmpeg nÃ£o gera o quadro, o Image.open dava FileNotFoundError e o jÃºri morria SEMPRE no mesmo Short (tarefa
    # Cortes_Juri "cÃ³digo 1" desde 11/11 21:23, nenhum Short julgado). Agora o tempo fica dentro do vÃ­deo e quadro que
    # nÃ£o sai Ã© pulado.
    dur = _dur(mp4)
    for c in cenas:
        da_cena = []
        for frac in (0.2, 0.5, 0.8):
            seg = round(c["ini"] + (c["fim"] - c["ini"]) * frac, 2)
            if dur > 0.5:
                seg = round(min(seg, dur - 0.25), 2)
            nome = f"q{len(itens) + 1:02d}.jpg"
            subprocess.run([FFMPEG, "-hide_banner", "-loglevel", "error", "-y", "-ss", f"{seg}", "-i", str(mp4),
                            "-frames:v", "1", "-vf", "scale='min(960,iw)':-2", "-q:v", "3", str(pasta / nome)],
                           capture_output=True, creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0))
            if not (pasta / nome).exists():
                continue
            itens.append(f"{nome}: cena {c['n']}, {seg}s, fala da cena: \"{c.get('fala', '')}\"")
            im = Image.open(pasta / nome).convert("RGB")
            larg = 270 if im.height > im.width else 480
            ims.append(im.resize((larg, round(larg * im.height / im.width))))
            da_cena.append(ims[-1])
        if len(da_cena) < 2:
            continue  # cena sem 2 quadros (fora do vÃ­deo): nÃ£o dÃ¡ pra medir movimento
        dif = sum(ImageStat.Stat(ImageChops.difference(da_cena[0].convert("L"), da_cena[-1].convert("L"))).mean) / 2.55
        pcts.append(round(dif, 1))
        mov.append(f"cena {c['n']}: mudanÃ§a de imagem entre 20% e 80% da cena = {dif:.1f}%"
                   + (" -> PARADA (medido)" if dif < MOV_MIN else ""))
    itens.append(f"MOVIMENTO MEDIDO POR CENA (abaixo de {MOV_MIN}% = cena parada):\n" + "\n".join(mov))
    if not ims:
        raise RuntimeError(f"nenhum quadro saiu de {Path(mp4).name} (vÃ­deo de {dur:.1f} s)")
    w, h = ims[0].size
    folha = Image.new("RGB", (w * 3, h * ((len(ims) + 2) // 3)))
    for i, im in enumerate(ims):
        folha.paste(im.resize((w, h)), ((i % 3) * w, (i // 3) * h))
    folha.save(pasta / "folha.jpg", quality=88)
    return itens, pcts


# â”€â”€â”€ jÃºri de entretenimento (veio de claude-code-video/gerar.py v1.1) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
VERIFICADORES = {
    "legibilidade": """LEGIBILIDADE E ENQUADRAMENTO. Procure: texto cortado ou saindo da tela; texto/elemento importante
acima de y=150 ou abaixo de y=1580 (de 1920 â€” lÃ¡ ficam os botÃµes do Reels) ou a menos de 60 px da lateral; letra
pequena demais para ler no celular (corpo < ~34 px no vÃ­deo 1080x1920); pouco contraste; elemento cobrindo rosto ou
outro texto; legenda/karaokÃª quebrando palavra; tarja branca cobrindo imagem sem legenda da fonte embaixo.""",
    "movimento": """RITMO E MOVIMENTO. Procure: imagem/painel parado com a narraÃ§Ã£o andando (veja o MOVIMENTO MEDIDO);
cena que dura demais para o que conta; corte seco sem intenÃ§Ã£o; zoom/pan que nÃ£o segue o foco da aÃ§Ã£o; troca de
cena que nÃ£o bate com a mudanÃ§a da narraÃ§Ã£o; trecho escuro/quase preto; final parado ou cortado no meio da frase.""",
    "historia": """HISTÃ“RIA E SINCRONIA. Procure: imagem que nÃ£o mostra o que a narraÃ§Ã£o diz NAQUELE momento
(personagem errado, cena de outro momento); legenda diferente da fala; nome/gÃªnero de personagem trocado (ex.: "ELE"
numa protagonista mulher); erro de portuguÃªs; gancho que sÃ³ entende quem jÃ¡ conhece a obra; spoiler do final logo
no comeÃ§o (inclusive no tÃ­tulo da tarja); marca d'Ã¡gua ou legenda queimada da fonte visÃ­vel.""",
    "retencao": """DIRETOR DE RETENÃ‡ÃƒO (YouTube Shorts/TikTok). O gancho dos 2 primeiros segundos faz a pessoa ficar?
HÃ¡ um motivo para continuar assistindo a cada ~5 s (pergunta aberta, virada, revelaÃ§Ã£o)? O tÃ­tulo/tarja/CTA no
meio ajuda ou atrapalha? Diga as 3 mudanÃ§as de MAIOR impacto na retenÃ§Ã£o (concretas: o quÃª, em qual cena, como).""",
}


def _roteiro(pj_meta_dir):
    """Texto que a voz fala (roteiro.txt da pasta de trabalho apontada no metadata.json), ou ""."""
    try:
        meta = json.loads((pj_meta_dir / "metadata.json").read_text("utf-8"))
        return (Path(meta["video"]["path"]).parent / "roteiro.txt").read_text("utf-8").strip()[:3000]
    except (OSError, ValueError, KeyError, TypeError):
        return ""


def verificar(pasta, itens, foco, descricao, roteiro=""):
    prompt = f"""VocÃª Ã© um VERIFICADOR exigente de {descricao}. Seu foco Ãºnico: {VERIFICADORES[foco]}

{DECISOES_DONO}

ROTEIRO (o que a voz fala, na ordem):
{roteiro or "(nÃ£o achado â€” julgue o texto sÃ³ pelo que der pra ver com certeza)"}

Use Read para OLHAR folha.jpg (visÃ£o geral, cada linha = uma cena) e depois abra os quadros que precisar em tamanho
maior. Quadros:
{chr(10).join(itens)}

Ã‰ um Short de RECAP narrado por cima de um vÃ­deo de canal parceiro: a tarja branca com tÃ­tulo cobre a legenda queimada
da fonte (sÃ³ deve existir se a fonte tiver legenda); a legenda amarela/branca palavra-a-palavra Ã© a NOSSA narraÃ§Ã£o; o
@ Ã© a marca do nosso canal.
Pense com calma e a fundo antes de responder. Seja duro: nota 10 = nÃ­vel profissional top, sem nenhum defeito do
seu foco. Aponte sÃ³ problemas reais que vocÃª VIU, com o quadro.
Responda SÃ“ JSON: {{"nota": 0-10, "problemas": [{{"quadro": "q03.jpg", "cena": 1, "gravidade": "grave|media|leve",
"problema": "...", "como_corrigir": "instruÃ§Ã£o concreta"}}], "elogios": ["o que estÃ¡ bom e deve ficar"]}}"""
    for m, turnos in ((MODELO, 30), (MODELO_RESERVA, 40)):
        try:
            r = chamar_json(prompt, pasta, m, max_turnos=turnos)
            return {"foco": foco, "nota": float(r.get("nota") or 0), "problemas": r.get("problemas") or [],
                    "elogios": r.get("elogios") or [], "modelo": m}
        except MotorErro as e:
            log(f"  [verificador {foco}] {m} falhou: {str(e)[:150]}")
    return None


def _opiniao_nova():
    try:
        txt = OPINIOES.read_text("utf-8")
        usado = OPINIOES_USADAS.read_text("utf-8") if OPINIOES_USADAS.exists() else ""
    except OSError:
        return ""
    linhas = [l for l in txt.splitlines()[2:] if l.strip() and l.strip() not in usado]
    return "\n".join(linhas)


def aprender(juris):
    """Os defeitos do lote viram REGRAS do pipeline dos Cortes (APRENDIDO.md; a sessÃ£o da linha aplica)."""
    atuais = APRENDIDO.read_text("utf-8") if APRENDIDO.exists() else "(vazio)"
    probs = "\n".join(f"- [{p.get('gravidade')}] ({v['foco']}) {j['pasta']}: {p.get('problema')} -> {p.get('como_corrigir')}"
                      for j in juris for v in j["verificadores"] for p in v["problemas"])
    dono = _opiniao_nova()
    if dono:
        probs = f"OPINIÃƒO DO DONO (vale MAIS que os verificadores; vire regra com prioridade mÃ¡xima):\n{dono}\n\n" + probs
    prompt = f"""VocÃª mantÃ©m o caderno de regras do PIPELINE AUTOMÃTICO de Shorts de recap (cortes de canais
parceiros narrados com voz clonada, tarja branca com tÃ­tulo sobre a legenda da fonte, legenda palavra-a-palavra).
Verificadores apontaram defeitos nos Ãºltimos Shorts. Transforme em REGRAS GERAIS curtas e acionÃ¡veis para o pipeline
(o que o cÃ³digo deve passar a fazer), para nÃ£o repetir.

REGRAS ATUAIS:
{atuais}

DEFEITOS DO LOTE:
{probs}

Mantenha as que continuam valendo, junte as repetidas, acrescente as novas, prioridade primeiro ao que mais derruba
nota; no mÃ¡ximo 25 regras, 1â€“2 linhas cada, imperativas e concretas (nÃºmeros quando houver). Nada especÃ­fico de um
vÃ­deo. Regra atual que contrarie as decisÃµes abaixo SAI do caderno.
{DECISOES_DONO}
Responda SÃ“ JSON: {{"regras": ["...", "..."]}}"""
    try:
        r = chamar_json(prompt, LINHA, MODELO, max_turnos=6)
    except MotorErro as e:
        log(f"  [aprender] nÃ£o atualizou: {str(e)[:150]}")
        return
    regras = [x for x in r.get("regras") or [] if isinstance(x, str) and x.strip()]
    if regras:
        APRENDIDO.write_text(f"# Regras aprendidas â€” CORTES (atualizado {datetime.now():%d/%m %H:%M}; a sessÃ£o da linha "
                             "aplica no pipeline)\n" + "".join(f"{i}. {x.strip()}\n" for i, x in enumerate(regras, 1)),
                             "utf-8")
        log(f"  [aprender] {len(regras)} regras em APRENDIDO.md")
        if dono:
            with OPINIOES_USADAS.open("a", encoding="utf-8") as f:
                f.write(dono + "\n")


def _feitos():
    out = {}
    if EVOL.exists():
        for l in EVOL.read_text("utf-8").splitlines():
            try:
                d = json.loads(l)
                out[d["id"]] = d
            except (ValueError, KeyError):
                pass
    return out


# 28/10: o jÃºri viu "[EMPTY RESPONSE]" queimado no topo 9 vezes (desde 27/10 20:42) e o Short foi pra fila assim
# mesmo. Texto de erro de IA/sistema na TELA Ã© certeza (nÃ£o gosto): o jÃºri segura o Short que ainda nÃ£o foi agendado.
_TEXTO_ERRO = re.compile(r"\[?EMPTY RESPONSE\]?|\bundefined\b|\bNaN\b|texto de erro|erro de (sistema|api)|"
                         r"string de erro|placeholder", re.IGNORECASE)


def _trava_texto_erro(pasta_short, pj, vs, lin):
    achou = [p.get("problema", "") for v in vs for p in v["problemas"]
             if p.get("gravidade") == "grave" and _TEXTO_ERRO.search(p.get("problema", ""))]
    if not achou or not pj or pj.get("publish_at") or not pj.get("pronto"):
        return
    pj.update(pronto=False, revisao=f"reprovado (segurado): jÃºri viu texto de erro na tela â€” {achou[0][:200]}")
    (pasta_short / "postar.json").write_text(json.dumps(pj, ensure_ascii=False, indent=2), encoding="utf-8")
    lin["segurado"] = "texto de erro"
    log(f"  [TRAVA] {pasta_short.name} segurado: texto de erro na tela ({achou[0][:80]})")


def avaliar(pasta_short, com_juri):
    mp4 = pasta_short / "video.mp4"
    dur = _dur(mp4)
    if dur <= 3:
        return None
    cenas = [{"n": i + 1, "ini": dur * i / N_CENAS, "fim": dur * (i + 1) / N_CENAS, "fala": ""} for i in range(N_CENAS)]
    pasta = JURI / pasta_short.name
    itens, pcts = quadros_e_movimento(mp4, pasta, cenas)
    try:
        pj = json.loads((pasta_short / "postar.json").read_text("utf-8"))
    except (OSError, ValueError):
        pj = {}
    lin = {"id": pasta_short.name, "data": datetime.now().isoformat(timespec="seconds"), "canal": pj.get("canal"),
           "nicho": pj.get("midia"), "dur": round(dur, 1), "mov": pcts, "paradas": sum(p < MOV_MIN for p in pcts)}
    juri = None
    if com_juri:
        desc = (f"um Short vertical de recap ({pj.get('midia', '?')}) do canal {pj.get('canal', '?')}, tÃ­tulo "
                f"\"{pj.get('titulo', '')}\"")
        rot = _roteiro(pasta_short)
        with ThreadPoolExecutor(max_workers=4) as ex:
            vs = [v for v in ex.map(lambda f: verificar(pasta, itens, f, desc, rot), VERIFICADORES) if v]
        if vs:
            nota = round(sum(v["nota"] for v in vs) / len(vs), 2)
            juri = {"pasta": pasta_short.name, "nota": nota, "verificadores": vs}
            (pasta / "juri.json").write_text(json.dumps(juri, ensure_ascii=False, indent=1), "utf-8")
            # 21/11 dona (video-fila com 41 mil .jpg do jÃºri = 5,2 GB): depois da nota os quadros q*.jpg nÃ£o sÃ£o lidos
            # de novo (o juri.json sÃ³ cita o nome); fica a folha.jpg (o resumo visual). JURI_GUARDA_QUADROS=1 mantÃ©m.
            if os.environ.get("JURI_GUARDA_QUADROS") != "1":
                for q in pasta.glob("q*.jpg"):
                    q.unlink(missing_ok=True)
            lin.update(nota=nota, notas={v["foco"]: v["nota"] for v in vs},
                       graves=sum(p.get("gravidade") == "grave" for v in vs for p in v["problemas"]))
            _trava_texto_erro(pasta_short, pj, vs, lin)
    with EVOL.open("a", encoding="utf-8") as f:
        f.write(json.dumps(lin, ensure_ascii=False) + "\n")
    log(f"{pasta_short.name}: movimento {pcts} ({lin['paradas']} parada(s))"
        + (f" | jÃºri {lin.get('nota')} {lin.get('notas')}" if juri else ""))
    return juri


def rodar(max_videos=6):
    try:
        import psutil
        psutil.Process().nice(psutil.BELOW_NORMAL_PRIORITY_CLASS)
    except Exception:  # noqa: BLE001
        pass
    feitos = _feitos()
    novos = sorted((p.parent for p in SHORTS.glob("*/video.mp4")
                    if p.stat().st_mtime >= DESDE and p.parent.name not in feitos and not p.parent.name.startswith("_")),
                   key=lambda p: (p / "video.mp4").stat().st_mtime)[:max_videos]
    n_total = len(feitos)
    juris = []
    for p in novos:
        lingua = bool(re.search(r"_[a-z]{2}$", p.name))  # versÃ£o em outra lÃ­ngua (_vi, _th): jÃºri lÃª em pt, sÃ³ movimento
        if not lingua:
            n_total += 1
        try:  # 27/10: Short com texto do Argon = jÃºri sempre (medir Argon x Gemini rÃ¡pido)
            argon = bool(json.loads((p / "postar.json").read_text(encoding="utf-8")).get("texto_modelo"))
        except (OSError, ValueError):
            argon = False
        # 12/11: um Short com erro derrubava a rodada inteira e voltava em 1Âº na prÃ³xima (preso pra sempre). Agora o
        # erro fica nele: registra no evolucao.jsonl com "erro" (nÃ£o Ã© tentado de novo) e segue pros outros.
        try:
            # 25/11 (levantamento modelos-ia): 'Argon = jÃºri sempre' valia quando Argon era minoria; hoje 88% dos Shorts
            # sÃ£o Argon, entÃ£o o JURI_CADA=4 estava anulado (768 de 774 Shorts com 4 sessÃµes de IA cada). Agora o
            # jÃºri roda em 1 a cada JURI_CADA tambÃ©m nos do Argon. CORTES_JURI_TODO_ARGON=1 volta ao jeito antigo.
            todo_argon = os.environ.get('CORTES_JURI_TODO_ARGON') == '1'
            j = avaliar(p, com_juri=(not lingua and ((argon and todo_argon) or n_total % JURI_CADA == 1)))
        except Exception as e:  # noqa: BLE001
            log(f"{p.name}: jÃºri falhou ({type(e).__name__}: {str(e)[:150]}) â€” marcado e segue pro prÃ³ximo")
            with EVOL.open("a", encoding="utf-8") as f:
                f.write(json.dumps({"id": p.name, "em": datetime.now().isoformat(timespec="seconds"),
                                    "erro": f"{type(e).__name__}: {str(e)[:200]}"}, ensure_ascii=False) + "\n")
            continue
        if j:
            juris.append(j)
    if juris:
        aprender(juris)


def main():
    LINHA.mkdir(parents=True, exist_ok=True)
    if TRAVA.exists() and datetime.now().timestamp() - TRAVA.stat().st_mtime < 3 * 3600:
        return  # outra rodada em andamento
    TRAVA.write_text(str(os.getpid()))
    try:
        if len(sys.argv) > 2 and sys.argv[1] == "um":
            j = avaliar(SHORTS / sys.argv[2], com_juri=True)
            if j:
                aprender([j])
        else:
            rodar()
    finally:
        TRAVA.unlink(missing_ok=True)


if __name__ == "__main__":
    main()

