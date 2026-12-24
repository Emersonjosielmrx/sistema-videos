# -*- coding: utf-8 -*-
"""v2: cada cena Veo comeca no quadro_N.png (feito a partir das fichas). So gera, NAO posta.
Rodar de novo so refaz as cenas que faltam (apague v2\\cena_N.mp4 para refazer uma)."""
import os
import subprocess
import sys
import time
from pathlib import Path

sys.path.insert(0, r"D:\veo\beta")
os.chdir(r"D:\veo\beta")
OUT = Path(r"D:\hipercool-materiais\anime_ia_teste\v2")
FF = r"D:\hipercool-materiais\bin\ffmpeg.exe"
FP = r"D:\hipercool-materiais\bin\ffprobe.exe"
SEM = 0x08000000
TENTATIVAS = 2      # videos gerados por cena (gastam credito)
SEM_GASTO_MAX = 8   # falhas antes do pedido (maquina ocupada, foto nao anexou): nao gastam credito
LIMITE = time.time() + 3.5 * 3600
os.environ["CELULAR_VIDEO"] = "0"    # o celular nao aceita foto inicial
os.environ["VEO_EXIGIR_FOTO"] = "1"  # sem o quadro inicial nao gera

# sem aspas nem nomes proprios no pedido: na v1 o Veo escreveu os nomes como legenda
REGRA = (" Keep exactly the character design, clothes, weapons, rooftop, water tower, rain and colors of the starting "
         "image for the whole clip. One continuous shot, no cuts, no new characters; the woman stays on the left and the "
         "man on the right. 2D anime cel shading. The line is spoken once, in Brazilian Portuguese, with accurate lip "
         "sync, then silence. Clean picture: no subtitles, no captions, no written words anywhere on screen.")
VOZ_M = "in a firm emotional young adult female voice"
VOZ_H = "in a deep cold male voice"

CENAS = [
    (f"Slow push-in on the silver-haired woman in the rain, red scarf blowing. She glares to the right and says {VOZ_M}: "
     "{fala} Then her katana lights up with blue energy. Audio: rain, thunder, low tense strings.",
     "Você destruiu a minha vila. Hoje, essa história termina!"),
    (f"Slow push-in over the woman's shoulder toward the masked man. She stays still and silent. He takes one slow step "
     f"and says {VOZ_H}: {{fala}} Audio: rain, heavy footstep, crackling embers.",
     "Sua vila era fraca. E você é igual a ela."),
    (f"They push against each other in the blade lock, blue and red sparks flying, then trade three fast sword strikes, "
     f"returning to the blade lock. The woman shouts {VOZ_M}: {{fala}} The man stays silent. "
     "Audio: metal clashes, impacts, epic drums.",
     "Eu treinei dez anos pra esse momento!"),
    (f"The kneeling woman breathes heavily, silent. The masked man slowly raises his red blade and says {VOZ_H}: {{fala}} "
     "Slow push-in. Audio: rain, heartbeat, near silence.",
     "Acabou. Ninguém vai lembrar do seu nome."),
    (f"The kneeling woman lifts her head, her eyes glow bright blue, blue lightning wraps her katana and she slowly "
     f"stands up while saying {VOZ_M}: {{fala}} Audio: rising electric hum, choir swelling.",
     "Eu não luto pra ser lembrada. Eu luto por eles!"),
    (f"The man's white half mask cracks and falls off, revealing glowing blue eyes just like the woman's. She freezes in "
     f"shock and stays silent. He says {VOZ_H}: {{fala}} Slow push-in on his face. "
     "Audio: mask shattering, rain, one dramatic final hit.",
     "Você ainda não entendeu, minha irmã."),
]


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
    etapas = [(n, [m for m in ms if m != "pc1"]) for n, ms in etapas]
    for etapa in [(n, ms) for n, ms in etapas if ms]:
        s = cron.escolher_sessao(etapa)
        if s:
            cron._aplicar_etapa(etapa)
            os.environ["FLOW_SESSION"] = s["session"]
            os.environ["VEO_SO_NOTEBOOK"] = "1"
            return f"{s['session']} em {','.join(etapa[1])}"
    return None


def fala_ok(arq, fala):
    from conferir_fala import conferir
    try:
        r = conferir(str(arq), fala)
        log(f"  fala ok={r.get('ok')} ouvido={r.get('texto_ouvido')!r}")
        return r.get("ok") is not False
    except Exception as e:  # noqa: BLE001
        log(f"  fala nao conferida: {str(e)[:200]}")
        return True


def gerar_cena(n):
    import gera_auto
    final = OUT / f"cena_{n}.mp4"
    if valido(final):
        log(f"cena {n}: ja existe")
        return final
    molde, fala = CENAS[n - 1]
    prompt = molde.replace("{fala}", fala) + REGRA
    reserva, t, sem_gasto = None, 1, 0
    while t <= TENTATIVAS and sem_gasto < SEM_GASTO_MAX and time.time() < LIMITE:
        onde = preparar_maquina()
        if not onde:
            sem_gasto += 1
            log(f"cena {n}: nenhuma maquina/conta livre, espera 3 min")
            time.sleep(180)
            continue
        bruto = OUT / f"cena_{n}_t{t}.mp4"
        bruto.unlink(missing_ok=True)
        log(f"cena {n} tentativa {t} via {onde}")
        erro = ""
        try:
            gera_auto.gerar(prompt, str(bruto), image=str(OUT / f"quadro_{n}.png"), aspect="9:16", log=log)
        except Exception as e:  # noqa: BLE001
            erro = str(e)
            log(f"  falhou: {erro[:300]}")
        if valido(bruto):
            reserva = bruto
            if fala_ok(bruto, fala):
                break
        elif "SO_NOTEBOOK" in erro or "nao anexou" in erro or "não anexou" in erro:
            sem_gasto += 1
            time.sleep(120)
            continue
        t += 1
    if not reserva:
        return None
    reserva.replace(final)
    log(f"cena {n}: OK {dur(final):.2f}s")
    return final


def main():
    cenas = []
    for n in range(1, len(CENAS) + 1):
        c = gerar_cena(n)
        if not c:
            log(f"PAROU na cena {n}")
            sys.exit(1)
        cenas.append(c)
    ent, fil = [], ""
    for n, c in enumerate(cenas):
        ent += ["-i", c]
        fil += (f"[{n}:v]scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,fps=24,"
                f"setsar=1,format=yuv420p,setpts=PTS-STARTPTS[v{n}];"
                f"[{n}:a]asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,afade=t=in:d=0.04[a{n}];")
    fil += "".join(f"[v{n}][a{n}]" for n in range(len(cenas)))
    fil += f"concat=n={len(cenas)}:v=1:a=1[v][ax];[ax]loudnorm=I=-14:TP=-1.5:LRA=11[a]"
    saida = OUT / "anime_short_v2.mp4"
    r = run(FF, "-y", "-v", "error", *ent, "-filter_complex", fil, "-map", "[v]", "-map", "[a]", "-c:v", "libx264",
            "-preset", "veryfast", "-crf", "18", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
            "-movflags", "+faststart", saida)
    if r.returncode or not valido(saida):
        log("ERRO na montagem: " + r.stderr[-600:])
        sys.exit(1)
    log(f"PRONTO_V2 {saida} {dur(saida):.1f}s")


main()
