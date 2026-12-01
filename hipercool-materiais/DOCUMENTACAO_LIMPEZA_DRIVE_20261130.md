# DOCUMENTAÇÃO GERAL DE LIMPEZA E MIGRAÇÃO PARA O GOOGLE DRIVE

**Data:** 30/11/2026  
**Autorizado por:** Usuário / Dona em 30/11/2026 ("limpe D:/caches/ms-playwright/ , mode o grupo 2 para o drive", "deix documnetdo oque tinha nas pasta e onedereco odne esto no drive")  
**Ferramentas:** `D:\tools\rclone.exe`, `D:\limpeza_c\noite\C5\r10_r12.py`  

---

## 1. Vídeos Postados de `canal_pronto` (Projeto Celular Sub Controle)

**Origem local:** `D:\projeto celular sub controle\canal_pronto\videos\`  
**Destino no Drive:** `manhwa-drive:videos-backup/canal_pronto_postados/`  
**Total de arquivos:** 23 vídeos `.mp4` comprovadamente postados (788,5 MB)  
**Validação:** Cada arquivo foi enviado com `rclone copyto` e checado com `rclone check` acusando 0 diferenças antes de remover a cópia local.  
**Como trazer de volta:**
```bash
D:\tools\rclone.exe copyto "manhwa-drive:videos-backup/canal_pronto_postados/<arquivo.mp4>" "D:\projeto celular sub controle\canal_pronto\videos\<arquivo.mp4>"
```

### Lista dos 23 vídeos enviados:
1. `20261123_1030_G20_el2056.mp4` (29.0 MB) -> `manhwa-drive:videos-backup/canal_pronto_postados/20261123_1030_G20_el2056.mp4`
2. `20261123_1030_S20_el2043.mp4` (31.1 MB) -> `manhwa-drive:videos-backup/canal_pronto_postados/20261123_1030_S20_el2043.mp4`
3. `20261123_1230_G20_el2056.mp4` (43.2 MB) -> `manhwa-drive:videos-backup/canal_pronto_postados/20261123_1230_G20_el2056.mp4`
4. `20261123_1230_S20_el2043.mp4` (34.1 MB) -> `manhwa-drive:videos-backup/canal_pronto_postados/20261123_1230_S20_el2043.mp4`
5. `20261123_1500_A2_el2042.mp4` (16.2 MB) -> `manhwa-drive:videos-backup/canal_pronto_postados/20261123_1500_A2_el2042.mp4`
6. `20261123_1500_G20_el2056.mp4` (25.2 MB) -> `manhwa-drive:videos-backup/canal_pronto_postados/20261123_1500_G20_el2056.mp4`
7. `20261123_1800_A2_el2042.mp4` (44.5 MB) -> `manhwa-drive:videos-backup/canal_pronto_postados/20261123_1800_A2_el2042.mp4`
8. `20261123_1800_S20U_el2052.mp4` (46.2 MB) -> `manhwa-drive:videos-backup/canal_pronto_postados/20261123_1800_S20U_el2052.mp4`
9. `20261123_2105_S20U_el2052.mp4` (44.7 MB) -> `manhwa-drive:videos-backup/canal_pronto_postados/20261123_2105_S20U_el2052.mp4`
10. `20261124_1030_A2_el2042.mp4` (25.3 MB) -> `manhwa-drive:videos-backup/canal_pronto_postados/20261124_1030_A2_el2042.mp4`
11. `20261124_1030_G20_el2056.mp4` (32.6 MB) -> `manhwa-drive:videos-backup/canal_pronto_postados/20261124_1030_G20_el2056.mp4`
12. `20261124_1030_S20U_el2052.mp4` (26.0 MB) -> `manhwa-drive:videos-backup/canal_pronto_postados/20261124_1030_S20U_el2052.mp4`
13. `20261124_1230_A2_el2042.mp4` (24.7 MB) -> `manhwa-drive:videos-backup/canal_pronto_postados/20261124_1230_A2_el2042.mp4`
14. `20261124_1230_S20U_el2052.mp4` (32.0 MB) -> `manhwa-drive:videos-backup/canal_pronto_postados/20261124_1230_S20U_el2052.mp4`
15. `20261124_1230_S20_el2043.mp4` (26.6 MB) -> `manhwa-drive:videos-backup/canal_pronto_postados/20261124_1230_S20_el2043.mp4`
16. `20261124_1500_A2_el2042.mp4` (26.9 MB) -> `manhwa-drive:videos-backup/canal_pronto_postados/20261124_1500_A2_el2042.mp4`
17. `20261124_1500_G20_el2056.mp4` (29.7 MB) -> `manhwa-drive:videos-backup/canal_pronto_postados/20261124_1500_G20_el2056.mp4`
18. `20261124_1500_S20U_el2052.mp4` (34.8 MB) -> `manhwa-drive:videos-backup/canal_pronto_postados/20261124_1500_S20U_el2052.mp4`
19. `20261124_1800_A2_el2042.mp4` (46.8 MB) -> `manhwa-drive:videos-backup/canal_pronto_postados/20261124_1800_A2_el2042.mp4`
20. `20261124_1800_G20_el2056.mp4` (17.3 MB) -> `manhwa-drive:videos-backup/canal_pronto_postados/20261124_1800_G20_el2056.mp4`
21. `20261124_1800_S20_el2043.mp4` (70.1 MB) -> `manhwa-drive:videos-backup/canal_pronto_postados/20261124_1800_S20_el2043.mp4`
22. `20261124_2105_G20_el2056.mp4` (15.5 MB) -> `manhwa-drive:videos-backup/canal_pronto_postados/20261124_2105_G20_el2056.mp4`
23. `20261124_2105_S20U_el2052.mp4` (60.0 MB) -> `manhwa-drive:videos-backup/canal_pronto_postados/20261124_2105_S20U_el2052.mp4`

*(Registro atualizado no arquivo local `D:\projeto celular sub controle\canal_pronto\videos\_NO_DRIVE.md`).*

---

## 2. Pastas de Testes Antigos de `amostras_voz`

**Origem local:** `D:\sistema\0-BASE-COMPARTILHADA\hipercool-materiais\amostras_voz\`  
**Destino central no Drive:** `manhwa-drive:arquivo_testes_voz/30nov/`  
**Segurança:** A pasta matriz `dataset_narradores/` (4,27 GB) NUNCA foi movida nem alterada, ficando intacta no PC.  
**Como trazer de volta:**
```bash
D:\tools\rclone.exe copy "manhwa-drive:arquivo_testes_voz/30nov/<NOME_DA_PASTA>" "D:\sistema\0-BASE-COMPARTILHADA\hipercool-materiais\amostras_voz\<NOME_DA_PASTA>"
```

### O que tinha em cada pasta e onde está:
1. `REPLICAR_COLETA` (699,7 MB): Amostras brutas de vozes e dados de coleta de narradores para clonagem.  
   -> `manhwa-drive:arquivo_testes_voz/30nov/REPLICAR_COLETA`
2. `REPLICAR_CEGA` (624,0 MB): Testes cegos comparativos de inferência de voz (TTS/RVC).  
   -> `manhwa-drive:arquivo_testes_voz/30nov/REPLICAR_CEGA`
3. `REPLICAR_ITERATIVO` (495,4 MB): Testes iterativos de calibragem de tom, velocidade e pitch.  
   -> `manhwa-drive:arquivo_testes_voz/30nov/REPLICAR_ITERATIVO`
4. `KITTEN_POR_TIPO_DE_VOZ_(para_separar)` (480,2 MB): Amostras do motor antigo Kitten categorizadas por estilo para triagem.  
   -> `manhwa-drive:arquivo_testes_voz/30nov/KITTEN_POR_TIPO_DE_VOZ_(para_separar)`
5. `VIRJAO_PIADAS_MULHER_23NOV` (461,5 MB): Áudios curtos de piadas e falas geradas em 23/11 para o canal Virjão.  
   -> `manhwa-drive:arquivo_testes_voz/30nov/VIRJAO_PIADAS_MULHER_23NOV`
6. `REPLICAR_TRECHOS` (373,1 MB): Cortes de trechos curtos de áudio para calibração de velocidade.  
   -> `manhwa-drive:arquivo_testes_voz/30nov/REPLICAR_TRECHOS`
7. `PREVIAS_TELA_23NOV` (362,7 MB): Prévias de renderização de telas com áudio de 23/11.  
   -> `manhwa-drive:arquivo_testes_voz/30nov/PREVIAS_TELA_23NOV`
8. `REPLICAR_CEGA_v2` (249,6 MB): Segunda bateria de testes cegos comparativos de fidelidade de voz.  
   -> `manhwa-drive:arquivo_testes_voz/30nov/REPLICAR_CEGA_v2`
9. `kaggle_conversor` (231,4 MB): Arquivos de conversão e pedidos compactados (pedidos.zip de 22/10).  
   -> `manhwa-drive:arquivo_testes_voz/30nov/kaggle_conversor`
10. `REPLICAR_CEGA_v3` (227,9 MB): Terceira bateria de testes cegos de áudio e inteligibilidade.  
    -> `manhwa-drive:arquivo_testes_voz/30nov/REPLICAR_CEGA_v3`
11. `APRENDIZADO_NARRADORES` (203,9 MB): Conjuntos de áudio de referência para aprendizado e ajuste de narradores.  
    -> `manhwa-drive:arquivo_testes_voz/30nov/APRENDIZADO_NARRADORES`
12. `dubladores_manhwa_ouvir` (95,5 MB): Banco de áudios para audição e seleção de dubladores de manhwa.  
    -> `manhwa-drive:arquivo_testes_voz/30nov/dubladores_manhwa_ouvir`
13. `banco_falas_previas` (~80 MB): Prévias de falas geradas em testes de renderização.  
    -> `manhwa-drive:arquivo_testes_voz/30nov/banco_falas_previas`
14. `dubladores_manhwa_dataset_separado` (~70 MB): Datasets de voz separados por personagem e dublador.  
    -> `manhwa-drive:arquivo_testes_voz/30nov/dubladores_manhwa_dataset_separado`
15. `referencias_por_clima` (~70 MB): Amostras de voz de referência catalogadas por entonação/clima.  
    -> `manhwa-drive:arquivo_testes_voz/30nov/referencias_por_clima`
16. `originais_1411` (~60 MB): Áudios de voz originais do dia 14/11.  
    -> `manhwa-drive:arquivo_testes_voz/30nov/originais_1411`
17. `amostras_audio` (~60 MB): Amostras variadas de áudio de teste de motores antigos.  
    -> `manhwa-drive:arquivo_testes_voz/30nov/amostras_audio`
18. `CANTO_DEMO_VIRJAO_PT` (~40 MB): Demonstrações de canto em português para o Virjão.  
    -> `manhwa-drive:arquivo_testes_voz/30nov/CANTO_DEMO_VIRJAO_PT`
19. `CANTO_DEMO_VIRJAO` (~40 MB): Gravações de demonstração de canto para o Virjão.  
    -> `manhwa-drive:arquivo_testes_voz/30nov/CANTO_DEMO_VIRJAO`
20. `fish_referencias_1911` (~30 MB): Referências de áudio do Fish Audio de 19/11.  
    -> `manhwa-drive:arquivo_testes_voz/30nov/fish_referencias_1911`
21. `estudo_motores` (~30 MB): Testes e comparações entre motores de síntese vocal.  
    -> `manhwa-drive:arquivo_testes_voz/30nov/estudo_motores`
22. `XTTS_FINETUNE_VIRJAO` (~20 MB): Dados de teste de finetune do XTTS para o Virjão.  
    -> `manhwa-drive:arquivo_testes_voz/30nov/XTTS_FINETUNE_VIRJAO`
23. `CANTO_DEMO_VIRJAO_ES` (~20 MB): Demonstrações de canto em espanhol para o Virjão.  
    -> `manhwa-drive:arquivo_testes_voz/30nov/CANTO_DEMO_VIRJAO_ES`

---

## 3. Limpeza Local em `D:\caches\ms-playwright\`

- **Removidos:**
  - `chromium_headless_shell-1248` (277,4 MB)
  - `chromium_headless_shell-1243` (270,1 MB)
  - `ffmpeg-1011` (3,4 MB)
- **Preservados intactos:**
  - `chromium-1248` (utilizado pelo ambiente `D:\veo\venv\Scripts\python.exe`)
  - `chromium-1243` (utilizado pelo `C:\Users\Haylla\AppData\Local\Programs\Python\Python313\python.exe`)
- **Total liberado:** 550,9 MB.
