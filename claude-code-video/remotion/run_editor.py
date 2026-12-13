import json
import os
import sys

# Script para ajudar o agente a ler o briefing, criar o plano.md e o Video.tsx
print("Iniciando preparação do editor...")
pub_dir = r"D:\sistema\1-VIDEO\1-producao\anuncios\claude-code-video\trabalhos\globosolarenergiag_20261213_050046\public"
briefing_path = os.path.join(pub_dir, "briefing.json")

if os.path.exists(briefing_path):
    with open(briefing_path, "r", encoding="utf-8") as f:
        data = json.load(f)
    print("Briefing carregado com sucesso!")
    print(f"Marca: {data.get('marca')}")
    print(f"Produto: {data.get('produto')}")
    print(f"Duração: {data.get('duracao_s')}s")
    print(f"Cenas: {len(data.get('cenas', []))}")
else:
    print(f"Aviso: briefing.json não encontrado em {briefing_path}")

