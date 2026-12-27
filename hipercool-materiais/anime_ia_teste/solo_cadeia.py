# -*- coding: utf-8 -*-
"""Cena da estatua em CADEIA: cada cena comeca no ultimo quadro da anterior, como um plano-sequencia.
Gera pela mesma funcao da producao (cron.gerar_video = processo novo por video): o gera_auto calcula o projeto do Flow
(PROJ) ao ser importado; importado uma vez so, ficava sem o projeto da conta e a foto nao anexava.
So gera, NAO posta. Para refazer da cena N em diante: apagar solo\\cadeia\\cena_N.mp4 e as seguintes."""
import os
import shutil
import subprocess
import sys
import time
from pathlib import Path

sys.path.insert(0, r"D:\veo\beta")
os.chdir(r"D:\veo\beta")
BASE = Path(r"D:\hipercool-materiais\anime_ia_teste\solo")
OUT = BASE / "cadeia2"
ATE = int(sys.argv[1]) if len(sys.argv) > 1 else 7  # para depois desta cena, para revisar antes de gastar mais
OUT.mkdir(exist_ok=True)
LOGS = Path(r"D:\veo\beta\logs")
FF = r"D:\hipercool-materiais\bin\ffmpeg.exe"
FP = r"D:\hipercool-materiais\bin\ffprobe.exe"
SEM = 0x08000000
TENTATIVAS = 2       # videos prontos por cena (podem gastar credito)
FALHAS_MAX = 12      # tentativas sem video por cena
RECUSAS_MAX = 2      # contas com login/recaptcha recusado: para tudo
LIMITE = time.time() + 4 * 3600
os.environ["CELULAR_VIDEO"] = "0"
os.environ["VEO_EXIGIR_FOTO"] = "1"
os.environ["MAQUINA_VEZ_DE"] = "veo"  # 24/12: sem isto o worker era barrado pela reserva feita pelo proprio gerar_video
sys.path.append(r"D:\postador-de-videos\bin")

ELE = ("the young man already visible in the starting image (slim adult, short messy black hair, plain dark navy-blue hoodie "
       "whose hood is the same dark navy blue, dark jeans)")
REGRA = (" One single continuous take that continues directly from the starting image: same hall, same statue, same blue "
         "torches, same lighting and same 2D anime cel-shaded style, no cuts. He is alone in the hall and his eyes stay "
         "fixed on the statue the whole time; he is filmed only from behind or in side profile. The statue stays seated "
         "on its throne. The line is spoken once in Brazilian Portuguese by a tense young adult male voice. "
         "(no subtitles!) (no captions!) The picture has no written words.")

# (movimento, fala) - cada cena termina num enquadramento de onde a seguinte pode partir
CENAS = {
    2: (f"Static camera. {ELE} stays at the bottom center, seen strictly from behind, never leaving the frame and never "
        "turning around; his face is not visible. He keeps the same realistic proportions, muted dark colors and dim blue "
        "lighting as in the starting image. The statue's dark eyes slowly light up white and stone dust falls. He flinches "
        "and takes half a step back. He whispers: {fala} Audio: stone grinding, low drone, heartbeat.",
        "Os olhos dela... se mexeram!"),
    3: (f"Static camera. The statue's white eyes flare and orange fire sweeps across the floor on both sides of {ELE}. Seen "
        "strictly from behind, never turning around, he drops into a low crouch, unharmed, head raised toward the statue. "
        "Same realistic proportions and muted dark colors. He shouts: {fala} "
        "Audio: energy blast, roaring fire, rumbling stone.",
        "Não! Ela vai atacar!"),
    4: (f"Static camera. {ELE} stays at the bottom center, always in frame, seen from behind, never turning toward the "
        "viewer. Same realistic proportions, muted dark colors and dim blue lighting as in the starting image. The last "
        "embers fade. He breathes heavily, then slowly straightens his shoulders as he understands something, still looking "
        "up at the statue. He says: {fala} Audio: crackling embers, heartbeat, deep echo.",
        "Eu entendi. São regras. Eu tenho que obedecer."),
    5: (f"Static camera. {ELE} stays at the bottom center, always in frame, seen strictly from behind, never turning toward "
        "the viewer. Same realistic proportions, muted dark colors and dim blue lighting as in the starting image. He slowly "
        "goes down on one knee before the statue and bows his head in respect, and stays kneeling until the end. The white "
        "glow of the statue's eyes dims. He says: {fala} Audio: cloth rustling, slow heartbeat, deep echo.",
        "Primeira regra: adorar o deus. Abaixe a cabeça."),
    6: (f"Static camera. {ELE} stays at the bottom center, always in frame, standing still, seen strictly from behind, never "
        "turning toward the viewer. Same realistic proportions and muted dark colors. He never leaves the frame. He looks up at the statue "
        "and freezes. The statue's stone face cracks and its closed mouth slowly stretches into a terrifying huge grin full "
        "of teeth, eyes glowing white again. The statue is silent. He whispers: {fala} "
        "Audio: stone cracking, rising horror strings.",
        "Ela está... sorrindo."),
    7: (f"Static camera. {ELE} stays at the bottom center, always in frame, seen strictly from behind, never turning toward "
        "the viewer. Same realistic proportions and muted dark colors. He never leaves the frame. He plants his feet, clenches both "
        "fists and raises his head to face the grinning statue, whose eyes glow brighter. He says: {fala} "
        "Audio: deep rumble, epic drums, one dramatic final hit.",
        "Eu não vou morrer aqui. Eu vou ficar mais forte!"),
}


def log(m):
    print(f"[{time.strftime('%d/%m %H:%M:%S')}] {m}", flush=True)


def run(*a):
    return subprocess.run([str(x) for x in a], capture_output=True, text=True, encoding="utf-8", errors="replace",
                          creationflags=SEM)


def dur(arq):
    try:
        return float(run(FP, "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", arq).stdout.strip())
    except ValueError:
        return 0.0


def valido(arq):
    return arq.exists() and arq.stat().st_size > 200_000 and dur(arq) > 3


def preparar_maquina():
    """Mesma escolha do cron do Veo: maquinas (sem o pc1) e conta pelo pool, que ja tira conta do Kaggle."""
    import cadeia_veo
    import cron_gerar_video_llm as cron
    etapas, _fora = cadeia_veo.cadeia(pausa_carga=True, pc1_tem_ram=False)
    import maquina_remota
    for nome, maqs in etapas:
        # maquina reservada por qualquer um (inclusive o Veo da producao) fica de fora: a producao passa na frente
        etapa = (nome, [m for m in maqs if m == "x200ma" and not maquina_remota.reservado(m)][:1])  # 24/12: no hp a foto nao anexa
        s = cron.escolher_sessao(etapa) if etapa[1] else None
        if s:
            cron._aplicar_etapa(etapa)
            os.environ["FLOW_SESSION"] = s["session"]
            os.environ["VEO_SO_NOTEBOOK"] = "1"
            return s["session"], ",".join(etapa[1])
    return None, None


def saida_worker(sessao, desde):
    arqs = [a for a in LOGS.glob(f"worker_{sessao}_*.log") if a.stat().st_mtime >= desde]
    return max(arqs, key=lambda a: a.stat().st_mtime).read_text("utf-8", "replace") if arqs else ""


def fala_ok(arq, fala):
    from conferir_fala import conferir
    try:
        r = conferir(str(arq), fala)
        log(f"  fala ok={r.get('ok')} ouvido={r.get('texto_ouvido')!r}")
        return r.get("ok") is not False
    except Exception as e:  # noqa: BLE001
        log(f"  fala nao conferida: {str(e)[:200]}")
        return True


recusas = set()


def gerar_cena(n, quadro):
    import cron_gerar_video_llm as cron
    final = OUT / f"cena_{n}.mp4"
    if valido(final):
        log(f"cena {n}: ja existe")
        return final
    molde, fala = CENAS[n]
    prompt = molde.replace("{fala}", fala) + REGRA
    reserva, prontos, falhas, ocupadas, sem_foto = None, 0, 0, 0, 0
    while prontos < TENTATIVAS and falhas < FALHAS_MAX and time.time() < LIMITE:
        sessao, maqs = preparar_maquina()
        if not sessao:
            log(f"cena {n}: nenhuma maquina/conta livre, espera 3 min")
            time.sleep(180)
            continue
        bruto = OUT / f"cena_{n}_t{prontos + 1}.mp4"
        bruto.unlink(missing_ok=True)
        log(f"cena {n} via {sessao} em {maqs}")
        t0 = time.time()
        r = cron.gerar_video(prompt, str(quadro), str(bruto))
        txt = saida_worker(sessao, t0 - 5)
        for ln in txt.splitlines():
            if any(k in ln for k in ("[img]", "[gemini] video", "gerando pelo Chrome", "nao achei botao", "RuntimeError")):
                log("  | " + ln.strip()[:200])
        if valido(bruto):
            prontos += 1
            reserva = bruto
            if fala_ok(bruto, fala):
                break
            continue
        falhas += 1
        log(f"  sem video (retorno {r!r})")
        sem_foto += "VEO_EXIGIR_FOTO=1" in txt
        if sem_foto >= 2:
            log("PAROU: a foto nao anexou em 2 rodadas")
            return None
        ocupadas = ocupadas + 1 if r == "MAQUINA_OCUPADA" else 0
        if ocupadas >= 3:  # cada recusa tira a conta do rodizio da producao por 15 min: nao insistir
            log("PAROU: 3 recusas seguidas de maquina ocupada")
            return None
        if r == "RECAPTCHA" or "SESSAO_EXPIRADA" in txt or "RECAPTCHA_BLOQUEIO" in txt:
            recusas.add(sessao)
            if len(recusas) >= RECUSAS_MAX:
                log(f"PAROU: contas recusadas {sorted(recusas)}")
                return None
        time.sleep(120)
    if not reserva:
        return None
    reserva.replace(final)
    log(f"cena {n}: OK {dur(final):.2f}s")
    return final


def ultimo_quadro(arq, n):
    destino = OUT / f"ultimo_{n}.png"
    destino.unlink(missing_ok=True)
    run(FF, "-y", "-v", "error", "-sseof", "-0.2", "-i", arq, "-update", "1", destino)
    if not destino.exists():
        raise RuntimeError(f"nao extraiu o ultimo quadro de {arq}")
    return destino


def main():
    c1 = OUT / "cena_1.mp4"
    if not c1.exists():
        # corta aos 3,6 s: depois disso o rapaz sai do quadro e o Veo inventa outro
        run(FF, "-y", "-v", "error", "-i", BASE / "cena_1.mp4", "-t", "3.6", "-c:v", "libx264", "-crf", "14",
            "-c:a", "aac", "-b:a", "192k", c1)
    cenas = [c1]
    for n in [x for x in sorted(CENAS) if x <= ATE]:
        c = gerar_cena(n, ultimo_quadro(cenas[-1], n - 1))
        if not c:
            log(f"PAROU na cena {n}")
            sys.exit(1)
        cenas.append(c)
    if ATE < max(CENAS):
        log(f"PAUSA_REVISAO depois da cena {ATE}")
        return
    ent, fil = [], ""
    for n, c in enumerate(cenas):
        ent += ["-i", c]
        ini = 0.042 if n else 0  # o 1o quadro repete o ultimo da cena anterior
        fil += (f"[{n}:v]trim=start={ini},setpts=PTS-STARTPTS,scale=1080:1920:force_original_aspect_ratio=increase:"
                f"flags=lanczos,crop=1080:1920,fps=24,setsar=1,format=yuv420p[v{n}];"
                f"[{n}:a]atrim=start={ini},asetpts=PTS-STARTPTS,aresample=48000,"
                f"aformat=channel_layouts=stereo,afade=t=in:d=0.04[a{n}];")
    fil += "".join(f"[v{n}][a{n}]" for n in range(len(cenas)))
    fil += f"concat=n={len(cenas)}:v=1:a=1[v][ax];[ax]loudnorm=I=-14:TP=-1.5:LRA=11[a]"
    saida = OUT / "solo_cadeia.mp4"
    r = run(FF, "-y", "-v", "error", *ent, "-filter_complex", fil, "-map", "[v]", "-map", "[a]", "-c:v", "libx264",
            "-preset", "veryfast", "-crf", "18", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
            "-movflags", "+faststart", saida)
    if r.returncode or not valido(saida):
        log("ERRO na montagem: " + r.stderr[-600:])
        sys.exit(1)
    log(f"PRONTO_CADEIA {saida} {dur(saida):.1f}s")


main()
