# D:\video-fila\LOGISTICA_MAQUINAS_28NOV.md — como manter todas as máquinas trabalhando

Feito em 28/11/2026 15h40 pelo chat "Chat de projetos ativos", a pedido da dona ("analise a melhor forma de fazer em
questão de logística pra aproveitar ao máximo e manter todos trabalhando entre os gargalos").

## 1. Como o trabalho flui hoje
```
 PC1 escolhe o vídeo-fonte -> BAIXA (yt-dlp) -> PILHA (estado\pc2_prontos, alvo 10)
                                                    |
        +-------------------------------------------+---------------------------------+
        |                       |                    |                                  |
   PC2 (Windows)          STI (Linux)         PC3/desktop (Windows)           celulares/notebooks
   Short INTEIRO          Short INTEIRO       Short INTEIRO (desligado)       só PEDAÇOS (ffmpeg) que
   alimentar_pc2.py       disparar_sti.py     alimentar_pc3.py                o PC1 manda (celulares.py)
```
Só 3 máquinas montam Short inteiro (voz + legenda + corte). Os celulares, o HP, o itau e o Asus X só recebem PEDAÇOS
(um comando ffmpeg pronto) que o PC1 manda enquanto monta o vídeo dele — se o PC1 não está montando, eles ficam parados.

## 2. Os gargalos (medido 28/11)
| Gargalo | Número | Efeito |
|---|---|---|
| **Baixar o vídeo-fonte** | baixadores de fora MORTOS: Kaggle banido, VPS hermes-staging/bloqueio "IP barrado pelo YouTube" há 20 e 40 tentativas, hermes-prod só manter | só a internet de casa baixa, 1 por vez |
| **Pilha enchia 1 a cada 5 min, teto 3** | pilha 0/10 às 14h | PC2/STI esperavam fonte |
| **yt-dlp quebrado** no Python313 do usuário desde 25/11 | 69 downloads falhos | PC2 0 Shorts por 3 dias (CONSERTADO 28/11 14h14) |
| **Só 3 máquinas montam Short inteiro** | HP, itau, Asus X, celulares sem o pipeline | 4 máquinas fortes ociosas |
| **STI limitado por calor** | 1 núcleo físico, para com navegador aberto | 8 Shorts/dia |

## 3. O que foi feito (28/11 15h)
1. **yt-dlp do Python313 reinstalado** (causa dos 69 downloads falhos). Teste: baixou.
2. **ytdlp_vez:** Webshare grátis volta à frente; GitHub de reserva (`YTDLP_GITHUB_PRIMEIRO=1` volta).
3. **Pilha mais rápida** (`encher_pilha.py`, `.bak_28nov_pilha`): sem baixador de fora, prepara até 6 por rodada
   (`PILHA_CASA_POR_RODADA`), teto 10 (`PREPARO_CASA_ALVO`), em até 4 min. O espaçamento automático por bloqueio do
   YouTube continua. Resultado em 7 min: pilha 0 → 3 (+1 baixando).
4. **disparar_sti.py serve qualquer notebook Linux** (`.bak_28nov_multi`): `NOTEBOOK_SHORT=itau` (ou asusx/hp) usa log,
   trava, estado, vez e liga/desliga próprios. Sem a variável = STI exatamente como antes (testado).
5. **Clonando o pipeline do STI** para itau e Asus X (`D:\sistema\catalogo\clonar_sti.sh`, rodando NO STI, direto
   notebook→notebook): recapd-sti/bin+config+secrets, hipercool-materiais/{models 7,2 GB, assets 6,3 GB, tools, bin},
   e o venv_vozes recriado por `pip freeze`. Chave do STI autorizada no itau, Asus X e HP. Logs: `~/clonar_<host>.log`
   no STI. ~15 GB por máquina a ~0,5 MB/s cada = **termina por volta de 00h–02h de 29/11**.

## 4. Falta ligar (quando a cópia terminar)
- Testar 1 Short em cada: `set NOTEBOOK_SHORT=itau & python disparar_sti.py` (no PC1, D:\video-fila).
- Criar as tarefas `ShortsNoItau` e `ShortsNoAsusX` (iguais à ShortsNoSTI, 10 min, com `NOTEBOOK_SHORT`), pôr no
  catálogo (sistema.json, avulsas ou projeto parceiro) e em `controle.py` (itau/asusx producao).
- Eles NÃO precisam do limite de calor do STI: `STI_CPUS=0-3` neles (4 núcleos, 11 GB).
- HP: 2 núcleos e 7 GB — clonar só depois de ver os dois primeiros funcionando.
- Com 5 montadores (PC2, STI, itau, Asus X, PC3 quando ligar) a pilha precisa de ~5 por hora: subir
  `PILHA_CASA_POR_RODADA` se ela esvaziar.

## 5. Gargalos que ficam (decisão da dona)
- **Baixadores de fora:** as 2 VPS estão com o IP barrado pelo YouTube; o Kaggle está banido. Só a casa baixa.
- **PC3 desligado** (montava Short inteiro e o Kit 3D).
- **Fish em todos os áudios** (pedido da dona): créditos ~3 dias e licença não comercial — espera decisão.
