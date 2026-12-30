import json

with open(r"D:\sistema\1-VIDEO\1-producao\anuncios\claude-code-video\trabalhos\globosolarenergiag_20261229_232051\public\briefing.json", "r", encoding="utf-8") as f:
    b = json.load(f)

print(json.dumps(b, indent=2, ensure_ascii=False))
