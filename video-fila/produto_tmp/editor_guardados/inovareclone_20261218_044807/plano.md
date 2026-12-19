# Plano de Correção — Inovare Clone (inovareclone_20261218_044807)

## Diagnóstico dos Problemas Identificados
1. **Cena 0 (Pergunta, 0.00s - 3.71s)**:
   - *Problema*: Cena parada (1.5% - 2.74% de mudança entre 20% e 80%).
   - *Correção*: Aumentar significativamente o zoom de fundo (1.0 → 1.4) com pan dinâmico e introduzir elementos gráficos (badge e cards) flutuando e escalando ao longo de toda a cena.
2. **Cena 2 (Imagem / Como funciona, 10.69s - 18.16s)**:
   - *Problema*: Fundo genérico estático, pouca variação, cena parada (2.2% - 3.46% de mudança).
   - *Correção*: Aplicar efeito Ken Burns (zoom de 1.0 → 1.35 com pan contínuo), introduzir cards com animações escalonadas e elementos gráficos dinâmicos entrando progressivamente.
3. **Cena 3 (Imagem / O resultado, 17.81s - 26.12s)**:
   - *Problema*: Blocos estáticos, banana na mesa (tirava o foco), cena parada (2.65% - 3.49% de mudança).
   - *Correção*: Substituir banco de imagens ou aplicar zoom agressivo com pan, além de animar os 3 cards de tópicos numerados com entrada fluida baseada no tempo real (`frame`) e ícones dinâmicos.
4. **Imagens de Fundo / Diretor (`q01.jpg`, `q04.jpg`, `q10.jpg`)**:
   - Garantir enquadramento limpo, filtros de alto contraste e efeitos de desfoque/vidro fosco (glassmorphism) de alto padrão para elevar a percepção de agência de ponta.

## Estratégia de Implementação
- Editar `src/videos/inovareclone_20261218_044807/Video.tsx` com animações contínuas (`interpolate` acoplado ao `frame` em todas as cenas).
- Testar e gerar stills via `npx remotion still` para confirmar o resultado visual.
