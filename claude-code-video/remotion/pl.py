import json

with open(r'D:\sistema\1-VIDEO\1-producao\anuncios\claude-code-video\trabalhos\msenergycap_20261203_144113\public\briefing.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

print(json.dumps(data, indent=2, ensure_ascii=False))
