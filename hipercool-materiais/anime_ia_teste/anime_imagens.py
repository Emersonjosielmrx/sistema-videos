# -*- coding: utf-8 -*-
"""v2: fichas fixas (Yuna, Kael, cenario, plano mestre) e o 1o quadro de cada cena, sempre a partir das fichas.
So imagens, pela fila do Gemini (sem credito do Flow). Rodar de novo so refaz o que falta (apague o png p/ refazer)."""
import subprocess
import sys
import time
from pathlib import Path

OUT = Path(r"D:\hipercool-materiais\anime_ia_teste\v2")
OUT.mkdir(parents=True, exist_ok=True)
PY = r"C:\Users\Haylla\AppData\Local\Programs\Python\Python313\python.exe"
GEM = r"D:\gemini-argo\gemini_midia_http.py"

ESTILO = ("Vertical 9:16 frame from a high-budget 2D Japanese anime film, cel shading, crisp clean line art, consistent "
          "character design, cinematic lighting. Absolutely no text, no letters, no captions, no speech bubbles, no "
          "watermark, no logos; any signs are plain blurred color shapes without letters. ")
YUNA = ("the WOMAN: adult, chin-length silver-gray hair with bangs, bright blue eyes, long flowing red scarf, dark navy "
        "military jacket with two chest pockets, brown leather belt, long dark navy trousers, black boots, one katana")
KAEL = ("the MAN: tall adult, long straight loose black hair, no helmet, white cracked mask covering ONLY the upper half "
        "of his face with his mouth and jaw visible, black samurai armor with thin red trim, one katana with a red-hot blade")
LUGAR = ("the ROOFTOP: wide flat wet concrete rooftop at night in heavy rain, low concrete parapet at the back, blue and "
         "magenta neon skyline behind it, one round water tower at the far right, puddles reflecting neon")
FIXO = ("Use the reference images as the absolute truth: identical faces, hair, clothes, weapons, colors, art style and "
        "rooftop. Exactly one woman and exactly one man exist. The woman is always on the LEFT side and the man always on "
        "the RIGHT side. ")

ITENS = [
    ("ref_yuna", [], f"Character reference: full body front view of {YUNA}. She stands neutral, katana in her right hand, "
                     "plain light gray background, only one figure."),
    ("ref_kael", [], f"Character reference: full body front view of {KAEL}. He stands neutral, katana in his right hand, "
                     "plain light gray background, only one figure."),
    ("ref_cenario", [], f"Empty background plate, nobody present: {LUGAR}."),
    ("ref_mestre", ["ref_yuna", "ref_kael", "ref_cenario"],
     f"{FIXO}Wide side view of the rooftop: the woman on the left facing right, the man on the right facing left, about "
     "six meters apart, swords lowered, both full body, standing in the rain."),
    ("quadro_1", ["ref_yuna", "ref_cenario", "ref_mestre"],
     f"{FIXO}Medium shot of the woman alone on the left third of the frame, seen from the front at a slight angle, looking "
     "toward the right, furious and determined, mouth closed, katana lowered in her right hand, scarf blowing."),
    ("quadro_2", ["ref_kael", "ref_yuna", "ref_mestre"],
     f"{FIXO}Over-the-shoulder shot from behind the woman: her silver hair, red scarf and navy jacket out of focus at the "
     "left edge; the man in focus on the right, medium shot, facing her, calm, mouth closed, glowing red blade lowered."),
    ("quadro_3", ["ref_yuna", "ref_kael", "ref_mestre"],
     f"{FIXO}Side view, both from the knees up, blades locked in the center: the woman on the left pushing with a blue "
     "glowing katana, the man on the right with his red-hot katana, blue and red sparks where the blades meet."),
    ("quadro_4", ["ref_yuna", "ref_kael", "ref_mestre"],
     f"{FIXO}Side view: the woman on the left down on one knee, exhausted, leaning on her katana whose light is off; the "
     "man on the right standing upright two meters away, looking down at her, red-hot blade pointing to the ground."),
    ("quadro_5", ["ref_yuna", "ref_cenario", "ref_mestre"],
     f"{FIXO}Close medium shot of the woman alone on the left, down on one knee in the same spot, head lowered, wet hair "
     "over her eyes, both hands on the katana planted in the floor, a faint blue glow starting on the blade."),
    ("quadro_6", ["ref_kael", "ref_yuna", "ref_mestre"],
     f"{FIXO}Medium two-shot: the woman on the left with her back partly to the viewer, the man on the right facing her "
     "from the chest up, a glowing blue crack running down his half mask, his mouth closed, swords lowered."),
]


def log(m):
    print(f"[{time.strftime('%d/%m %H:%M:%S')}] {m}", flush=True)


falhas = []
for nome, refs, texto in ITENS:
    alvo = OUT / f"{nome}.png"
    if alvo.exists() and alvo.stat().st_size > 50_000:
        log(f"{nome}: ja existe")
        continue
    faltam = [r for r in refs if not (OUT / f"{r}.png").exists()]
    if faltam:
        log(f"{nome}: pulado, falta {faltam}")
        falhas.append(nome)
        continue
    for t in range(1, 4):
        cmd = [PY, "-X", "utf8", "-I", GEM, "imagem", ESTILO + texto, str(alvo), "--formato", "9:16"]
        if refs:
            cmd += ["--ref", *[str(OUT / f"{r}.png") for r in refs]]
        try:
            r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=400,
                               creationflags=0x08000000)
            fim = ((r.stdout or "") + (r.stderr or "")).strip()[-200:]
        except subprocess.TimeoutExpired:
            fim = "tempo esgotado"
        if alvo.exists() and alvo.stat().st_size > 50_000:
            log(f"{nome}: OK (tentativa {t})")
            break
        log(f"{nome}: tentativa {t} falhou: {fim}")
        time.sleep(60)
    else:
        falhas.append(nome)
        if nome.startswith("ref_"):
            log("PAROU: sem ficha nao ha como manter o visual")
            break
log(f"FIM_IMAGENS falhas={falhas}")
sys.exit(1 if falhas else 0)
