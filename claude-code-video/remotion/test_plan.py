import json

briefing_path = r'D:\sistema\1-VIDEO\1-producao\anuncios\claude-code-video\trabalhos\advance_novoestrela_20261208_174217\public\briefing.json'
with open(briefing_path, 'r', encoding='utf-8') as f:
    data = json.load(f)

print(json.dumps(data, indent=2, ensure_ascii=False))
