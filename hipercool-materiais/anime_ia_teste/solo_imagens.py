# -*- coding: utf-8 -*-
"""Teste: cena da estatua (masmorra dupla) recriada na vertical. Fichas a partir de quadros do anime e o 1o quadro de
cada cena a partir das fichas. So imagens (fila do Gemini, sem credito do Flow). Rodar de novo so refaz o que falta."""
import subprocess
import sys
import time
from pathlib import Path

OUT = Path(r"D:\hipercool-materiais\anime_ia_teste\solo")
PY = r"C:\Users\Haylla\AppData\Local\Programs\Python\Python313\python.exe"
GEM = r"D:\gemini-argo\gemini_midia_http.py"

ESTILO = ("Vertical 9:16 frame, modern high-budget 2D anime, cel shading, crisp line art, cold blue cinematic lighting. "
          "No text, no letters, no captions, no watermark, no logos, no blood. ")
ELE = ("the HUNTER: slim adult man in his mid-twenties, messy short black hair, dark blue-gray eyes, small white bandage "
       "on his cheek, blue hoodie with orange lining over an orange shirt, blue jeans, white sneakers")
EST = ("the STATUE: colossal seated stone king on a throne, long stone hair framing the face, long robe, "
       "hands on the knees, as tall as a ten-story building")
SALA = ("the HALL: huge circular ancient stone throne hall, round carved floor, tall columns, a ring of blue-flame "
        "torches high on the wall, deep blue darkness")
FIXO = ("Use the reference images as the absolute truth for faces, hair, clothes, statue design, hall and colors. The "
        "statue is always seated at the back center of the hall; only one hunter unless stated otherwise. ")

ITENS = [
    ("ref_ele", ["a_jinwoo", "a_jinwoo_corpo"],
     f"Character reference: full body front view of {ELE}, same character as in the references, neutral pose, plain light "
     "gray background, only one figure."),
    ("ref_sala", ["a_sala", "a_estatua_seria"],
     f"Wide establishing shot of {SALA}, with {EST} seated at the back center, face serious, mouth closed, eyes dark. "
     "No people."),
    ("ref_sorriso", ["a_estatua_sorriso", "ref_sala"],
     f"Low angle close shot of the face of {EST}, same statue and hall as the references, with a terrifying huge grin "
     "showing all its teeth and glowing eyes."),
    ("quadro_1", ["ref_ele", "ref_sala"],
     f"{FIXO}Low angle shot from behind the hunter, seen from the back at the bottom center, small, looking up at the "
     "colossal serious statue, its eyes dark."),
    ("quadro_2", ["ref_ele", "ref_sala"],
     f"{FIXO}Medium shot of the hunter from the front, waist up, alarmed, looking up past the viewer, mouth closed; "
     "columns and blue torches behind him."),
    ("quadro_3", ["ref_ele", "ref_sala", "a_fogo"],
     f"{FIXO}Wide shot: the statue's eyes glow bright white, a curved wall of orange fire burns across the floor, the "
     "hunter crouches low on the floor at the bottom, shielding his head."),
    ("quadro_4", ["ref_ele", "ref_sala"],
     f"{FIXO}Medium close shot of the hunter kneeling on one knee on the carved floor, front view, sweating, eyes wide, "
     "having just understood something, mouth closed, faint orange fire glow on one side."),
    ("quadro_5", ["ref_sala", "ref_sorriso"],
     f"{FIXO}Close low angle shot of the statue's face, still serious, mouth closed, eyes glowing white. No people."),
    ("quadro_6", ["ref_ele", "ref_sorriso", "ref_sala"],
     f"{FIXO}Low angle: the hunter in the foreground at the bottom, standing up, seen from the front, fists clenched, "
     "determined; far behind and above him the colossal statue grins with glowing eyes."),
]


def log(m):
    print(f"[{time.strftime('%d/%m %H:%M:%S')}] {m}", flush=True)


def existe(p):
    return p.exists() and p.stat().st_size > 50_000


falhas = []
for nome, refs, texto in ITENS:
    alvo = OUT / f"{nome}.png"
    if existe(alvo):
        log(f"{nome}: ja existe")
        continue
    faltam = [r for r in refs if not (OUT / f"{r}.png").exists()]
    if faltam:
        log(f"{nome}: pulado, falta {faltam}")
        falhas.append(nome)
        continue
    cmd = [PY, "-X", "utf8", "-I", GEM, "imagem", ESTILO + texto, str(alvo), "--formato", "9:16",
           "--ref", *[str(OUT / f"{r}.png") for r in refs]]
    for t in range(1, 4):
        try:
            r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=400,
                               creationflags=0x08000000)
            fim = ((r.stdout or "") + (r.stderr or "")).strip()[-250:]
        except subprocess.TimeoutExpired:
            fim = "tempo esgotado"
        if existe(alvo):
            log(f"{nome}: OK (tentativa {t})")
            break
        log(f"{nome}: tentativa {t} falhou: {fim}")
        time.sleep(45)
    else:
        falhas.append(nome)
log(f"FIM_IMAGENS falhas={falhas}")
sys.exit(1 if falhas else 0)
