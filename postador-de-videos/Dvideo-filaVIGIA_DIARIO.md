
## 20261223_0110 — Facebook Invento React: corrigido envio de vídeo grande quando encolhimento falha (pelo painel)
- Motivo / O que fiz: Vigilância detectou 3 erros idênticos "FileChooser.set_files: Cannot transfer files larger than 50Mb" no Facebook Invento React. Causa: bin\postar_facebook_paginas.py:215-219 chamava _encolher() mas não verificava se retornava None (falha), continuando a tentar enviar arquivo original > 50 MB pelo Chrome via CDP. Adicionei bloco else na linha 220-222 para garantir que quando _encolher() falha, o arquivo mp4 não é alterado e cai na verificação seguinte (linha 226) que pula vídeos grandes com "grande demais para o Chrome sem API".
- Como conferi: Edit aplicado OK, python -m py_compile sem erro (sintaxe válida), arquivo lido e confirmado nas linhas 215-222.
- Como desfazer: botão "Desfazer" no painel (pedido 20261223_011027_d166)
- Estado: RESOLVIDO
