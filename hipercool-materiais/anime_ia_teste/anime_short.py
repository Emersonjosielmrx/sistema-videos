# -*- coding: utf-8 -*-
"""Short de anime ORIGINAL (~47 s): 6 cenas Veo de 8 s encadeadas pelo ultimo quadro. So gera, NAO posta.
Rodar de novo so refaz as cenas que faltam."""
import os
import subprocess
import sys
import time
from pathlib import Path

sys.path.insert(0, r"D:\veo\beta")
os.chdir(r"D:\veo\beta")
OUT = Path(r"D:\hipercool-materiais\anime_ia_teste")
OUT.mkdir(parents=True, exist_ok=True)
FF = r"D:\hipercool-materiais\bin\ffmpeg.exe"
FP = r"D:\hipercool-materiais\bin\ffprobe.exe"
SEM = 0x08000000
TENTATIVAS = 2  # por cena: cada uma pode gastar credito
LIMITE = time.time() + 3.5 * 3600  # maquina ocupada nao conta como tentativa: espera a vez ate este prazo
os.environ["CELULAR_VIDEO"] = "0"  # so neste processo: o app do S20 nao abre (23/12) e perde ~3 min por cena

ESTILO = ("Vertical 9:16. High-budget 2D Japanese shonen anime, hand-drawn cel shading, crisp line art, dramatic "
          "cinematic lighting, fluid sakuga animation, night, heavy rain, neon city rooftop. ")
YUNA = ("Yuna (adult woman, chin-length silver-gray hair with bangs, bright blue eyes, long flowing red scarf, dark navy "
        "military jacket with chest pockets, brown leather belt, katana glowing with blue lightning)")
KAEL = ("Kael (tall adult man, long straight black hair, cracked white mask covering the upper half of his face, black "
        "samurai armor, katana burning with crimson fire)")
REGRA = (" Keep the same characters, clothes and art style. Dialogue is spoken in Brazilian Portuguese with a natural "
         "Brazilian accent and accurate lip sync. No subtitles, no captions, no on-screen text, no logos.")
VOZ_Y = "in a firm, emotional young adult female voice"
VOZ_K = "in a deep, cold male voice"

CENAS = [
    (f"{YUNA} stands facing the viewer in the rain, scarf whipping in the wind. The camera pushes in on her face. "
     f"She says {VOZ_Y}: \"{{fala}}\" Then she draws her katana and it ignites with blue light. "
     "Audio: rain, thunder, low tense strings.",
     "Você destruiu a minha vila. Hoje, essa história termina!"),
    (f"The camera whips around to reveal {KAEL}, walking slowly through the rain toward Yuna, red sparks falling from "
     f"his sword. Close-up on his masked face as he says {VOZ_K}: \"{{fala}}\" "
     "Audio: heavy footsteps, rain, crackling fire.",
     "Sua vila era fraca. E você é igual a ela."),
    (f"Explosive fight: {YUNA} dashes at {KAEL}. Blue and red blades clash again and again, shockwaves blast the rain "
     f"away, speed lines, dynamic camera. During the blade lock Yuna shouts {VOZ_Y}: \"{{fala}}\" "
     "Audio: metal clashes, impacts, epic drums.",
     "Eu treinei dez anos pra esse momento!"),
    (f"{KAEL} releases a huge crimson wave that throws {YUNA} across the rooftop. She lands on one knee, exhausted, her "
     f"blade's light flickering out. Kael stands over her and says {VOZ_K}: \"{{fala}}\" "
     "Audio: explosion, then near silence, rain, heartbeat.",
     "Acabou. Ninguém vai lembrar do seu nome."),
    (f"Close-up: {YUNA} lifts her head, her eyes begin to glow bright blue, raindrops freeze in mid-air around her. "
     f"She slowly stands as blue lightning surrounds her and says {VOZ_Y}: \"{{fala}}\" "
     "Audio: rising electric hum, choir swelling.",
     "Eu não luto pra ser lembrada. Eu luto por eles!"),
    (f"{YUNA} flashes past {KAEL} in one lightning-fast blue slash. A beat of silence, his white mask splits in two and "
     f"falls, revealing glowing blue eyes just like hers. Yuna turns, shocked. He says {VOZ_K}: \"{{fala}}\" "
     "Hold on her stunned face. Audio: single sword ring, silence, dramatic final hit.",
     "Você ainda não entendeu... minha irmã."),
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
    etapas, fora = cadeia_veo.cadeia(pausa_carga=True, pc1_tem_ram=False)
    etapas = [(n, [m for m in ms if m != "pc1"]) for n, ms in etapas]
    for etapa in [(n, ms) for n, ms in etapas if ms]:
        s = cron.escolher_sessao(etapa)
        if s:
            cron._aplicar_etapa(etapa)
            os.environ["FLOW_SESSION"] = s["session"]
            os.environ["VEO_SO_NOTEBOOK"] = "1"
            return f"{s['session']} em {','.join(etapa[1])}"
    log("nenhuma maquina/conta livre: " + "; ".join(f"{n}: {m}" for n, m in fora))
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


def gerar_cena(i, imagem):
    import gera_auto
    final = OUT / f"cena_{i + 1}.mp4"
    if valido(final):
        log(f"cena {i + 1}: ja existe")
        return final
    molde, fala = CENAS[i]
    prompt = ESTILO + molde.replace("{fala}", fala) + REGRA
    reserva = None
    t = 1
    while t <= TENTATIVAS and time.time() < LIMITE:
        onde = None
        onde = preparar_maquina()
        if not onde:
            time.sleep(180)
            continue
        bruto = OUT / f"cena_{i + 1}_t{t}.mp4"
        log(f"cena {i + 1} tentativa {t} via {onde}")
        try:
            gera_auto.gerar(prompt, str(bruto), image=str(imagem) if imagem else None, aspect="9:16", log=log)
        except Exception as e:  # noqa: BLE001
            log(f"  falhou: {str(e)[:400]}")
            if "SO_NOTEBOOK" in str(e) and not valido(bruto):
                log("  maquinas ocupadas: espera 3 min (nao conta como tentativa)")
                time.sleep(180)
                continue
        if valido(bruto):
            reserva = bruto
            if fala_ok(bruto, fala):
                break
        t += 1
    if not reserva:
        return None
    reserva.replace(final)
    log(f"cena {i + 1}: OK {dur(final):.2f}s")
    return final


def ultimo_quadro(arq, destino):
    run(FF, "-y", "-v", "error", "-sseof", "-0.15", "-i", arq, "-update", "1", "-q:v", "1", destino)
    return destino if destino.exists() else None


def main():
    cenas, imagem = [], None
    for i in range(len(CENAS)):
        c = gerar_cena(i, imagem)
        if not c:
            log(f"PAROU na cena {i + 1}: nao saiu depois de {TENTATIVAS} tentativas")
            sys.exit(1)
        cenas.append(c)
        imagem = None  # 23/12: o Flow mudou a tela e a foto nao anexa; cenas so por texto, com corte seco
    ent, fil = [], ""
    for n, c in enumerate(cenas):
        ent += ["-i", c]
        ini = 0
        fil += (f"[{n}:v]trim=start={ini},setpts=PTS-STARTPTS,scale=1080:1920:force_original_aspect_ratio=increase:"
                f"flags=lanczos,crop=1080:1920,fps=24,setsar=1,format=yuv420p[v{n}];"
                f"[{n}:a]atrim=start={ini},asetpts=PTS-STARTPTS,aresample=48000,"
                f"aformat=channel_layouts=stereo,afade=t=in:d=0.04[a{n}];")
    fil += "".join(f"[v{n}][a{n}]" for n in range(len(cenas)))
    fil += f"concat=n={len(cenas)}:v=1:a=1[v][ax];[ax]loudnorm=I=-14:TP=-1.5:LRA=11[a]"
    saida = OUT / "anime_short.mp4"
    r = run(FF, "-y", "-v", "error", *ent, "-filter_complex", fil, "-map", "[v]", "-map", "[a]", "-c:v", "libx264",
            "-preset", "veryfast", "-crf", "18", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
            "-movflags", "+faststart", saida)
    if r.returncode or not valido(saida):
        log("ERRO na montagem: " + r.stderr[-600:])
        sys.exit(1)
    log(f"PRONTO {saida} {dur(saida):.1f}s")


main()
