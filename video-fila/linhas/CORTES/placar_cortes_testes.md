# Placar dos testes dos Shorts (Cortes) — 2026-11-30 15:29

Gerado por `D:\recapd-ambientes\producao\bin\placar_variantes.py` (só lê; não muda nada). Régua do FABLE_DECISOES.md: D1 só **elegíveis** (views >= 20), D3 >= 6 elegíveis por braço no mesmo canal, D16 >= 12 por braço e P >= 0,95; nunca pela nota do júri (D6). Decidir = mudar a chave em `bin\cortes_ajustes.json` para o braço vencedor (com linha no histórico).

Shorts de parceiro no ledger: 2819 | medidos (>= 48 h): 2412 | elegíveis: 1282

## legenda_impacto — sem teste agora (valor fixo 'lateral')
Valor em cortes_ajustes: `lateral` | braços: centro, lateral | referência: centro
> fechado em 'lateral' pelo melhorador em 30/10 04:44 (sem views); só vídeos de antes têm braço.

| braço | vídeos | medidos | elegíveis | % eleg. | ≥500 | ≥1.500 | pct_media | pct≥65 | log(v/med) | à noite | acima do grupo | log(rz) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| centro | 106 | 104 | 46 | 44% | 37% | 11% | 54.4 | 33% | 0.801 | 33/104 | 38% | -0.435 |
| lateral | 88 | 86 | 34 | 40% | 65% | 21% | 52.1 | 18% | 1.331 | 19/86 | 28% | -0.477 |

P(melhor que centro) AJUSTADO pelo horário (acima da mediana do mesmo canal e período): {'lateral': 0.085} — decide por: ajustado+pct65

P(melhor que centro): ≥500 {'lateral': 0.992} | pct≥65 {'lateral': 0.073}

Canais com ≥ 6 elegíveis em cada braço: AssistIA Investimentos, Bicho Noturno, Dorama Noturno, Esporte Noturno, Filme Noturno, Game Noturno | ≥ 12 por braço no total: sim

## gancho_meio — sem teste agora (valor fixo 'A')
Valor em cortes_ajustes: `A` | braços: A, B | referência: A

| braço | vídeos | medidos | elegíveis | % eleg. | ≥500 | ≥1.500 | pct_media | pct≥65 | log(v/med) | à noite | acima do grupo | log(rz) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A | 1084 | 904 | 529 | 58% | 63% | 20% | 60.8 | 32% | 1.369 | 219/904 | 51% | 0.041 |
| B | 1008 | 835 | 471 | 56% | 62% | 22% | 59.6 | 32% | 1.459 | 202/835 | 52% | 0.037 |

P(melhor que A) AJUSTADO pelo horário (acima da mediana do mesmo canal e período): {'B': 0.589} — decide por: ajustado+pct65

P(melhor que A): ≥500 {'B': 0.354} | pct≥65 {'B': 0.462}

Canais com ≥ 6 elegíveis em cada braço: @CodigoInteligente-n7j, Anime Noturno, Animescomia, AssistIA Investimentos, Bicho Noturno, Bilionário Noturno, CartuchoReact, CenaReact, Clínica Lucrativa IA, Curiosidades Noturnas, DicasFinanceirasDaIA, Dorama Noturno, Empresário Inteligente IA, Esporte Noturno, Filme Noturno, ForjaReact, Game Noturno, HistoriasEmFrames, Imóvel em Foco, Inovare, InventoReact, Lei e Lucro, Manhwa Noturno, ManhwaReact-ia, Vendas que Escalam, YouTube inovaremanhwaverseind, inovaremanhwabr | ≥ 12 por braço no total: sim

## gancho_remotion — sem teste agora (valor fixo 'B')
Valor em cortes_ajustes: `B` | braços: A, A_falhou, B, fora | referência: A
> braço 'A_falhou' = sorteado B mas o render caiu no ASS (falha de RAM/PC2): não é sorteio, compare só os braços sorteados.

| braço | vídeos | medidos | elegíveis | % eleg. | ≥500 | ≥1.500 | pct_media | pct≥65 | log(v/med) | à noite | acima do grupo | log(rz) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A | 1024 | 845 | 465 | 55% | 62% | 24% | 60.2 | 34% | 1.435 | 201/845 | 49% | -0.024 |
| A_falhou | 23 | 23 | 10 | 44% | 60% | 10% | 51.9 | 30% | 0.559 | 8/23 | 22% | -0.773 |
| B | 1022 | 848 | 516 | 61% | 63% | 18% | 60.5 | 30% | 1.402 | 208/848 | 55% | 0.122 |
| fora | 21 | 21 | 8 | 38% | 75% | 12% | 55.6 | 25% | 1.815 | 3/21 | 48% | 0.117 |

P(melhor que A) AJUSTADO pelo horário (acima da mediana do mesmo canal e período): {'A_falhou': 0.004, 'B': 0.987, 'fora': 0.441} — decide por: ajustado+pct65

P(melhor que A): ≥500 {'A_falhou': 0.411, 'B': 0.581, 'fora': 0.722} | pct≥65 {'A_falhou': 0.459, 'B': 0.119, 'fora': 0.363}

Canais com ≥ 6 elegíveis em cada braço: nenhum | ≥ 12 por braço no total: sim

**Sugestão (a dona decide):** ['B'] melhor que A; ['A_falhou'] pior que A

## fx_choque — sem teste agora (valor fixo 'B')
Valor em cortes_ajustes: `B` | braços: A, B | referência: A

| braço | vídeos | medidos | elegíveis | % eleg. | ≥500 | ≥1.500 | pct_media | pct≥65 | log(v/med) | à noite | acima do grupo | log(rz) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A | 979 | 844 | 471 | 56% | 62% | 22% | 59.6 | 33% | 1.405 | 198/844 | 50% | 0.004 |
| B | 914 | 785 | 456 | 58% | 65% | 22% | 61.9 | 32% | 1.466 | 195/785 | 52% | 0.057 |

P(melhor que A) AJUSTADO pelo horário (acima da mediana do mesmo canal e período): {'B': 0.821} — decide por: ajustado+pct65

P(melhor que A): ≥500 {'B': 0.864} | pct≥65 {'B': 0.39}

Canais com ≥ 6 elegíveis em cada braço: @CodigoInteligente-n7j, Anime Noturno, Animescomia, AssistIA Investimentos, Bicho Noturno, Bilionário Noturno, CartuchoReact, CenaReact, Clínica Lucrativa IA, Curiosidades Noturnas, DicasFinanceirasDaIA, Dorama Noturno, Empresário Inteligente IA, Esporte Noturno, Filme Noturno, ForjaReact, Game Noturno, HistoriasEmFrames, Imóvel em Foco, Inovare, InventoReact, Lei e Lucro, ManhwaReact-ia, Vendas que Escalam, YouTube inovaremanhwaverseind, inovaremanhwabr | ≥ 12 por braço no total: sim

## mascote — sem teste agora (valor fixo 'A')
Valor em cortes_ajustes: `A` | braços: A, A_falhou, B | referência: A
> braço 'A_falhou' = sorteado B mas falhou: não é sorteio, compare só os braços sorteados.

| braço | vídeos | medidos | elegíveis | % eleg. | ≥500 | ≥1.500 | pct_media | pct≥65 | log(v/med) | à noite | acima do grupo | log(rz) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A | 1026 | 854 | 495 | 58% | 64% | 21% | 59.2 | 31% | 1.454 | 198/854 | 52% | 0.089 |
| A_falhou | 30 | 30 | 8 | 27% | 50% | 0% | 56.1 | 38% | 1.213 | 9/30 | 23% | -0.929 |
| B | 1028 | 847 | 496 | 59% | 62% | 22% | 61.3 | 33% | 1.373 | 213/847 | 52% | 0.023 |

P(melhor que A) AJUSTADO pelo horário (acima da mediana do mesmo canal e período): {'A_falhou': 0.001, 'B': 0.435} — decide por: ajustado+pct65

P(melhor que A): ≥500 {'A_falhou': 0.197, 'B': 0.224} | pct≥65 {'A_falhou': 0.706, 'B': 0.722}

Canais com ≥ 6 elegíveis em cada braço: Inovare | ≥ 12 por braço no total: sim

**Sugestão (a dona decide):** ; ['A_falhou'] pior que A

## curto — sem teste agora (valor fixo 'B')
Valor em cortes_ajustes: `B` | braços: A, B | referência: A

| braço | vídeos | medidos | elegíveis | % eleg. | ≥500 | ≥1.500 | pct_media | pct≥65 | log(v/med) | à noite | acima do grupo | log(rz) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A | 956 | 821 | 461 | 56% | 62% | 21% | 58.0 | 30% | 1.387 | 201/821 | 53% | 0.029 |
| B | 902 | 773 | 454 | 59% | 65% | 23% | 63.7 | 36% | 1.463 | 185/773 | 50% | 0.054 |

P(melhor que A) AJUSTADO pelo horário (acima da mediana do mesmo canal e período): {'B': 0.133} — decide por: ajustado+pct65

P(melhor que A): ≥500 {'B': 0.852} | pct≥65 {'B': 0.952}

Canais com ≥ 6 elegíveis em cada braço: @CodigoInteligente-n7j, Anime Noturno, Animescomia, AssistIA Investimentos, Bicho Noturno, Bilionário Noturno, CartuchoReact, CenaReact, Clínica Lucrativa IA, Curiosidades Noturnas, DicasFinanceirasDaIA, Dorama Noturno, Empresário Inteligente IA, Esporte Noturno, Filme Noturno, ForjaReact, Game Noturno, HistoriasEmFrames, Imóvel em Foco, Inovare, InventoReact, Lei e Lucro, Manhwa Noturno, ManhwaReact-ia, Vendas que Escalam, YouTube inovaremanhwaverseind, inovaremanhwabr | ≥ 12 por braço no total: sim

**Sugestão (a dona decide):** ['B'] melhor que A

## fala_rapida — sem teste agora (valor fixo 'A')
Valor em cortes_ajustes: `A` | braços: A, B | referência: A

| braço | vídeos | medidos | elegíveis | % eleg. | ≥500 | ≥1.500 | pct_media | pct≥65 | log(v/med) | à noite | acima do grupo | log(rz) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A | 1004 | 834 | 488 | 58% | 62% | 22% | 59.4 | 32% | 1.379 | 196/834 | 52% | 0.056 |
| B | 1034 | 851 | 494 | 58% | 63% | 20% | 61.1 | 31% | 1.437 | 212/851 | 52% | 0.061 |

P(melhor que A) AJUSTADO pelo horário (acima da mediana do mesmo canal e período): {'B': 0.338} — decide por: ajustado+pct65

P(melhor que A): ≥500 {'B': 0.579} | pct≥65 {'B': 0.404}

Canais com ≥ 6 elegíveis em cada braço: @CodigoInteligente-n7j, Anime Noturno, Animescomia, AssistIA Investimentos, Bicho Noturno, Bilionário Noturno, CartuchoReact, CenaReact, Clínica Lucrativa IA, Curiosidades Noturnas, DicasFinanceirasDaIA, Dorama Noturno, Empresário Inteligente IA, Esporte Noturno, Filme Noturno, ForjaReact, Game Noturno, HistoriasEmFrames, Imóvel em Foco, Inovare, InventoReact, Lei e Lucro, Manhwa Noturno, ManhwaReact-ia, Vendas que Escalam, YouTube inovaremanhwaverseind, inovaremanhwabr | ≥ 12 por braço no total: sim

## saudacao — sem teste agora (valor fixo 'A')
Valor em cortes_ajustes: `A` | braços: A, B | referência: A

| braço | vídeos | medidos | elegíveis | % eleg. | ≥500 | ≥1.500 | pct_media | pct≥65 | log(v/med) | à noite | acima do grupo | log(rz) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A | 973 | 793 | 474 | 60% | 63% | 21% | 61.4 | 35% | 1.457 | 185/793 | 54% | 0.131 |
| B | 980 | 807 | 472 | 58% | 62% | 21% | 59.4 | 29% | 1.411 | 203/807 | 52% | 0.025 |

P(melhor que A) AJUSTADO pelo horário (acima da mediana do mesmo canal e período): {'B': 0.182} — decide por: ajustado+pct65

P(melhor que A): ≥500 {'B': 0.458} | pct≥65 {'B': 0.022}

Canais com ≥ 6 elegíveis em cada braço: @CodigoInteligente-n7j, Anime Noturno, Animescomia, AssistIA Investimentos, Bicho Noturno, Bilionário Noturno, CartuchoReact, CenaReact, Clínica Lucrativa IA, Curiosidades Noturnas, DicasFinanceirasDaIA, Dorama Noturno, Empresário Inteligente IA, Esporte Noturno, Filme Noturno, ForjaReact, Game Noturno, HistoriasEmFrames, Imóvel em Foco, Inovare, InventoReact, Lei e Lucro, Manhwa Noturno, ManhwaReact-ia, Vendas que Escalam, inovaremanhwabr | ≥ 12 por braço no total: sim

**Sugestão (a dona decide):** ; ['B'] pior que A

## ninguem_esperava — sem teste agora (valor fixo 'A')
Valor em cortes_ajustes: `A` | braços: A, B | referência: A

| braço | vídeos | medidos | elegíveis | % eleg. | ≥500 | ≥1.500 | pct_media | pct≥65 | log(v/med) | à noite | acima do grupo | log(rz) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A | 881 | 744 | 437 | 59% | 65% | 25% | 62.9 | 36% | 1.581 | 185/744 | 53% | 0.089 |
| B | 878 | 751 | 437 | 58% | 62% | 20% | 59.0 | 29% | 1.34 | 176/751 | 53% | 0.054 |

P(melhor que A) AJUSTADO pelo horário (acima da mediana do mesmo canal e período): {'B': 0.532} — decide por: ajustado+pct65

P(melhor que A): ≥500 {'B': 0.117} | pct≥65 {'B': 0.016}

Canais com ≥ 6 elegíveis em cada braço: @CodigoInteligente-n7j, Anime Noturno, Animescomia, AssistIA Investimentos, Bicho Noturno, Bilionário Noturno, CartuchoReact, CenaReact, Clínica Lucrativa IA, Curiosidades Noturnas, DicasFinanceirasDaIA, Dorama Noturno, Empresário Inteligente IA, Esporte Noturno, Filme Noturno, ForjaReact, Game Noturno, HistoriasEmFrames, Imóvel em Foco, Inovare, InventoReact, Lei e Lucro, ManhwaReact-ia, Vendas que Escalam, inovaremanhwabr | ≥ 12 por braço no total: sim

**Sugestão (a dona decide):** ; ['B'] pior que A

## abertura — dados suficientes, sem diferença clara ainda
Valor em cortes_ajustes: `abcd` | braços: fato, pergunta, contraste, custo | referência: fato

| braço | vídeos | medidos | elegíveis | % eleg. | ≥500 | ≥1.500 | pct_media | pct≥65 | log(v/med) | à noite | acima do grupo | log(rz) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| contraste | 96 | 49 | 29 | 59% | 38% | 7% | 49.8 | 21% | 0.854 | 16/49 | 39% | -0.314 |
| custo | 91 | 59 | 29 | 49% | 52% | 10% | 73.4 | 28% | 1.396 | 22/59 | 37% | -0.58 |
| fato | 102 | 63 | 34 | 54% | 32% | 3% | 55.8 | 21% | 1.409 | 18/63 | 43% | -0.137 |
| pergunta | 91 | 53 | 29 | 55% | 48% | 7% | 52.1 | 24% | 1.069 | 21/53 | 42% | -0.303 |

P(melhor que fato) AJUSTADO pelo horário (acima da mediana do mesmo canal e período): {'contraste': 0.332, 'custo': 0.265, 'pergunta': 0.446} — decide por: ajustado+pct65

P(melhor que fato): ≥500 {'contraste': 0.679, 'custo': 0.938, 'pergunta': 0.9} | pct≥65 {'contraste': 0.519, 'custo': 0.742, 'pergunta': 0.632}

Canais com ≥ 6 elegíveis em cada braço: Inovare | ≥ 12 por braço no total: sim

## horario_fraco — dá pra olhar (só indício: braço por canal)
Valor em cortes_ajustes: `ab` | braços: A, B | referência: A
> sorteio por CANAL (cada canal fica num braço só): não dá pra estratificar por canal; a comparação é entre canais diferentes e vale só como indício.

| braço | vídeos | medidos | elegíveis | % eleg. | ≥500 | ≥1.500 | pct_media | pct≥65 | log(v/med) | à noite | acima do grupo | log(rz) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A | 1241 | 1030 | 634 | 62% | 61% | 18% | 60.0 | 30% | 1.091 | 267/1030 | 52% | 0.088 |
| B | 948 | 766 | 442 | 58% | 63% | 21% | 63.6 | 31% | 1.696 | 155/766 | 52% | 0.005 |

P(melhor que A) AJUSTADO pelo horário (acima da mediana do mesmo canal e período): {'B': 0.622} — decide por: ajustado+pct65

P(melhor que A): ≥500 {'B': 0.764} | pct≥65 {'B': 0.657}

Canais com ≥ 6 elegíveis em cada braço: nenhum | ≥ 12 por braço no total: sim

## rvc_hibrido — esperando dados
Valor em cortes_ajustes: `ab` | braços: A, B | referência: A

| braço | vídeos | medidos | elegíveis | % eleg. | ≥500 | ≥1.500 | pct_media | pct≥65 | log(v/med) | à noite | acima do grupo | log(rz) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|

Canais com ≥ 6 elegíveis em cada braço: nenhum | ≥ 12 por braço no total: não
