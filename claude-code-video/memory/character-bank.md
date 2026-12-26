---
name: character-bank
description: Banco de personagens para consistência facial no modo entretenimento.
metadata:
  type: project
---

Implementar um banco de personagens (simples via dicionário no `gerar.py` neste primeiro momento, conforme `CHARACTER_BANK` introduzido) para garantir o uso consistente do mesmo rosto do protagonista em todas as cenas dos vídeos no modo entretenimento.

**Por:** Garantir que o mesmo rosto seja utilizado em todas as cenas para aumentar a imersão e qualidade do conteúdo.
**Como aplicar:**
1. A estrutura `CHARACTER_BANK` já foi definida em `gerar.py`.
2. A função `escolher_personagem()` seleciona aleatoriamente um personagem.
3. No `etapa_roteiro_entretenimento`, o personagem selecionado é armazenado em `t.e["character"]` e passado para o `prompt_roteiro_entretenimento`.
4. O prompt agora instrui o Claude a usar esse personagem como protagonista em todas as cenas.
5. [[video-pipeline]]
