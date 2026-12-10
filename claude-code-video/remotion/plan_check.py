import json

with open(r'D:\sistema\1-VIDEO\1-producao\anuncios\claude-code-video\trabalhos\msenergycap_20261210_022106\public\briefing.json', 'r', encoding='utf-8') as f:
    b = json.load(f)

print(f"Duracao: {b['duracao_s']}")
for cena in b['cenas']:
    print(f"Cena {cena.get('n')}: ini={cena.get('ini')}, fim={cena.get('fim')}, fala={cena.get('fala')}, texto_forte={cena.get('texto_forte')}, cartao_final={cena.get('cartao_final', False)}")
