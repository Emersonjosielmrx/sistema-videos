# -*- coding: utf-8 -*-
import base64, json, sys, time, urllib.request
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
B = "https://webhookn8n6.inovareinteligenciaartificial.com/webhook/teste-img-rot"
P = ("Generate an image: cute 3D cartoon sticker of a friendly baker mascot (a smiling chubby bread loaf with chef hat), waving hello, full body, centered, "
     "thick white outline, solid flat pure green #00FF00 background, no text.")


def chama(nome, **d):
    t0 = time.time()
    try:
        r = json.load(urllib.request.urlopen(urllib.request.Request(B, data=json.dumps(d).encode(), headers={"Content-Type": "application/json"}, method="POST"), timeout=200))
    except Exception as e:
        print(nome, "FALHOU", e); return None
    img = r.pop("img", "")
    print("==", nome, f"{time.time() - t0:.0f}s", json.dumps(r, ensure_ascii=False)[:600])
    if img:
        open(nome + ".png", "wb").write(base64.b64decode(img)); print("   salvou", nome + ".png", len(img))
    return img


for m in sys.argv[1:]:
    ref = chama("chat_" + m.split("/")[-1], modo="chat", modelo=m, prompt=P)
    if ref:
        chama("chatref_" + m.split("/")[-1], modo="chat", modelo=m, ref_b64=ref,
              prompt="Generate an image: the same exact character as in this image, now giving a thumbs up and celebrating. Same style and colors. Solid flat pure green #00FF00 background, no text.")
        break
