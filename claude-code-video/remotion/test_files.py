import os
import json

pub = r"D:\sistema\1-VIDEO\1-producao\anuncios\claude-code-video\trabalhos\msenergycap_20261209_152126\public"
print("Files in public:", os.listdir(pub))

vid = r"D:\sistema\1-VIDEO\1-producao\anuncios\claude-code-video\src\videos\msenergycap_20261209_152126"
print("Files in video src:", os.listdir(vid) if os.path.exists(vid) else "Dir not exists")
if os.path.exists(vid):
    with open(os.path.join(vid, "Video.tsx"), "r", encoding="utf-8") as f:
        print("Video.tsx snippet:\n", f.read()[:1000])
