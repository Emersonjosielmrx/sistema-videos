# -*- coding: utf-8 -*-
"""Chama o fluxo de teste do roteador de imagem e salva as imagens que voltarem."""
import base64
import json
import sys
import time
import urllib.request

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
B = "https://webhookn8n6.inovareinteligenciaartificial.com/webhook/teste-img-rot"


def chama(nome, **d):
    t0 = time.time()
    try:
        r = json.load(urllib.request.urlopen(urllib.request.Request(B, data=json.dumps(d).encode(), headers={"Content-Type": "application/json"}, method="POST"), timeout=200))
    except Exception as e:
        print(nome, "FALHOU", e); return None
    img = r.pop("img", "")
    print("==", nome, f"{time.time() - t0:.0f}s", json.dumps(r, ensure_ascii=False)[:500])
    if img:
        open(nome + ".png", "wb").write(base64.b64decode(img)); print("   salvou", nome + ".png", len(img))
    return img


P = ("Cute 3D cartoon sticker of a friendly baker mascot (a smiling chubby bread loaf with chef hat), waving hello, full body, centered, "
     "thick white outline around the character, on a solid flat pure green #00FF00 background, no text, no shadow on the background")
ref = None
for m in sys.argv[1:] or ["gemini/gemini-3.1-flash-image", "gemini/gemini-2.5-flash-image", "antigravity/gemini-3.1-flash-image"]:
    ref = chama("gen_" + m.split("/")[-1], modo="gen", modelo=m, prompt=P)
    if ref:
        chama("chatref_" + m.split("/")[-1], modo="chat", modelo=m, ref_b64=ref,
              prompt="Same exact character as in the image, now giving a thumbs up and celebrating. Keep the same style and colors. Solid flat pure green #00FF00 background, no text.")
        chama("genref_" + m.split("/")[-1], modo="gen", modelo=m, ref_b64=ref,
              prompt="Same exact character as the reference image, now sleeping on a pillow. Solid flat pure green #00FF00 background, no text.")
        break
