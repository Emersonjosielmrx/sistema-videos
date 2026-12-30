# -*- coding: utf-8 -*-
"""Quais .glb têm textura de fora (precisa embutir) e quanto pesam os escolhidos."""
import json
import struct
from pathlib import Path

M = Path(__file__).parent / "kit" / "assets" / "modelos"
for pac in sorted(p for p in M.iterdir() if p.is_dir()):
    fora, n, ext = {}, 0, set()
    for g in pac.glob("*.glb"):
        b = g.read_bytes()
        t = struct.unpack("<I", b[12:16])[0]
        j = json.loads(b[20:20 + t])
        n += 1
        ext |= set(j.get("extensionsRequired", []))
        for i in j.get("images", []):
            u = i.get("uri", "(dentro)")
            fora[u if len(u) < 60 else "data:"] = fora.get(u if len(u) < 60 else "data:", 0) + 1
    print(pac.name, n, "modelos | imagens:", fora, "| exige:", ext, "| pastas:", [(x.name, [(y.name, y.stat().st_size) for y in x.iterdir()]) for x in pac.iterdir() if x.is_dir()])
print("carros:", [(g.stem, g.stat().st_size) for g in (M / "car").glob("*.glb")][:60])
c = json.loads((M / "catalogo.json").read_text(encoding="utf-8"))
print({k: c.get(k) for k in ("furniture/loungeSofa", "food/pizza", "furniture/toilet")})
