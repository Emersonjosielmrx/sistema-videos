# CLAUDE.md — MS Energy

Shorts de propaganda da **MS Energy**, empresa REAL de energia solar no Pará (Paragominas e região; Instagram
**@msenergycap**, link da bio = WhatsApp). Objetivo: pedidos de orçamento. Antes de mexer, ler
`docs\ANALISE_CAMPANHA.md` (análise de 22/10/2026, o que foi feito, testes e armadilhas).

## Ambiente
- Python da geração/trava/montagem: `D:\veo\venv\Scripts\python.exe`; do postador do Instagram:
  `D:\hipercool-videos\venv\Scripts\python.exe`. ffmpeg/ffprobe: `D:\hipercool-materiais\bin`. Sempre `PYTHONUTF8=1`.

## Fluxo (pipeline `ms_v2`, desde 22/10/2026)
1. **Geração** — `bin\gerar_short_veo.py` (via `bin\cron_gerar_ms_energy.bat 2`, disparado ~00:01 pelo controlador
   central `D:\video-fila\controlador.py`; ele tenta de novo até 3x/dia se não sair vídeo aprovado):
   - `bin\roteiro_ms.py` — pautas reais (dúvidas de quem quer instalar), regras de propaganda, revisor, histórico
     anti-repetição (`cache\historico_roteiros.json`), legendas prontas do Instagram/TikTok;
   - Veo 3.1 Fast pelo Flow (`D:\veo\beta\gera_auto.py`, contas em `D:\veo\beta\contas.py`): consultor(a) gerado(a)
     pelo Veo ou foto real de instalação como 1º quadro (`assets\fotos_instagram`, via `bin\baixar_fotos_insta.py`; + `google_fotos\` do Google Fotos
     das contas do dono via `bin\fotos_google_ms.py`, vídeos reais em `google_fotos\videos`);
   - `bin\qa_ms.py` — trava: começou/ficou na foto, faixa preta, juiz por visão (2 votos), Whisper confere a fala;
     reprovado: prova em `cache\veo_clips\reprovados`, no máx. 2 clipes por short;
   - `bin\montagem_ms.py` — 1080x1920, pergunta no topo, legenda sincronizada, cartão com logo/WhatsApp;
   - aprovado → `videos\shorts_veo` (+ `.json` com legendas); reprovado na trava final → `videos\_revisar`.
   **Formato `video_real`** (22/10, `bin\video_real_ms.py`, sem Veo): 2 trechos de vídeo REAL da empresa
   (`assets\videos_reais\clipes.json`, aprovados a olho) + narradora Thalita + trilha livre + a mesma montagem/trava.
   No `--tipo misto` é o 1º short dos dias pares; também cobre o dia quando o Veo fica sem conta.
2. **Postagem** — `D:\postador-de-videos\bin\postar_ms_energy.py`: Instagram Reel+Stories 10:17 e 19:37
   (`MSEnergy_PostarInsta` → `bin\cron_postar_insta.bat`, que renova o token antes), TikTok @energia.solar.da 12:10 e
   19:10 (`MSEnergy_PostarTikTok`). Vídeo novo (ms_v2) primeiro; antigo só de reserva e se a fala passar nas regras.
3. **Medição** — `bin\metricas_insta.py` toda segunda 09:07 (`MSEnergy_Metricas`) → `docs\METRICAS_INSTAGRAM.md`
   (Instagram pela API + TikTok Studio pelo navegador do cofre `msenergypara`; resumo no Telegram). Views de todas as
   contas do TikTok: `postador\bin\medir_tiktok.py` todo dia 07:23 (`TikTok_MedirViews`). As duas aparecem no painel
   :8790 → **Medições TikTok / Insta**, com botão "medir agora" que adianta a medição do dia.
4. **Cliente interessado** — `bin\vigia_clientes_insta.py` a cada 15 min (`MSEnergy_VigiaClientes`): Direct novo →
   resposta automática com o WhatsApp da bio (1x/pessoa/24 h; não responde se a empresa já respondeu); comentário novo
   → chamado no Direct + "Te mandamos uma mensagem no Direct 😉". Sempre avisa no Telegram na hora (com o resultado).
5. **Carrossel** — `bin\carrossel_ms.py` ter/qui/sáb 12:37 (`MSEnergy_Carrossel`): 6 imagens 1080x1350 (capa com foto
   real, 4 slides com ilustração Nano Banana 2.1 pelo Google Flow — `D:\flow-imagens` — com reserva Cloudflare, tudo
   conferido por visão, CTA), publicado pela API. Carrossel produzido antes com `--so-gerar` é o que a tarefa posta. Saída em
   `videos\carrosseis\<data>` (+ `meta.json`). Imagem de IA só ILUSTRA; nunca como "instalação da empresa".

## Regras
- Nunca prometer "zerar"/R$ 0, números/porcentagens/prazos, "garantir" resultado, nem citar concessionária
  (`roteiro_ms._PROIBIDO`). Texto sempre com acentuação correta.
- Nada dos efeitos de meme do Veo (`montar_final.py`, `agents.py`): o MS Energy tem módulos próprios.
- O dono do projeto não aparece (nem foto nem voz): a voz é a do próprio Veo.
- Foto com rosto de cliente não vira 1º quadro (não fazer cliente real "falar").
- Não religar o loop antigo `bin\run_loop_ms_energy.bat` (gastava crédito sem parar).
- Vídeo só vai pra fila aprovado pela trava; conferir quadros reais antes de dizer que está bom.


## Horarios (02/12/2026, dona: maximo de posts)
Instagram MS: Reel 08:40, 11:40, 14:40, 17:40, 20:40 (`MSEnergy_PostarInsta`) e carrossel 10:10, 13:10, 16:10, 19:10, 22:10 (`MSEnergy_Carrossel`) = 10 posts/dia, 1 a cada ~90 min. Sem token da API (OAuthException 190): Reel e carrossel saem pelo Chrome do cofre `ig_msenergycap`; Stories nao saem ate renovar o token. XML antigos: `D:\tmp\bak_tarefas_ms_20261202`.
## Voz real no clone (03/12/2026 23h, dona: "vÃ¡ usando na MS a melhor versÃ£o; o da Globo pode usar quando sair")
- `bin\voz_rvc_clone.py` troca a voz do clipe do CLONE Veo pela voz real (RVC): MS Energy = `emerson_ms` (dona,
  vÃ­deos 11-14 do Drive), Globo Solar = `dono_globo` (dono, trechos 07 e 17). Advance = sem troca.
- Ligado em `gerar_short_veo.py` antes da FASE 3 (sÃ³ quando `roteiro["clone_bases"]`); a montagem usa o clipe
  convertido, o clipe original fica (marca/reaproveito). Bak: `gerar_short_veo.py.bak-20261203-vozrvc`.
- A conversÃ£o roda na **asusx** (`~/noite_rvc/converter_clipe.py`: separa a voz -> RVC -> vÃ­deo sÃ³ com a voz nova,
  sem o fundo do Veo, que a dona achou pior). ~3-4 min por clipe. Modelos: asusx `~/noite_rvc/modelos/<voz>/`,
  cÃ³pia em `D:\hipercool-materiais\models\rvc\vozes\<voz>\`.
- Falhou (asusx desligada, erro) = log `[VOZ RVC] ... fica a voz do Veo` e o Reel sai normal. Desligar: `MS_VOZ_RVC=0`.
- Qualidade: modelo de rascunho (2,2 min de fala, 20 Ã©pocas em CPU). A dona achou "aceitÃ¡vel, nÃ£o natural".
  Melhorar = ela escolher a melhor fonte em `E:\claude-central\noite-20261202\amostras\fontes_ms\` (a/b/c) e/ou
  mandar ~10 min de Ã¡udio limpo; retreinar com mais Ã©pocas.

- 06/12: o ssh do pc1 entrega a resposta mas nao fecha a conexao (por isso falhava 5 de 7). voz_rvc_clone.py agora
  usa _ssh(): le a saida ate a marca "__FIM__" e encerra o ssh. Teste real 13:22: voz aplicada em 193 s.
  Bak: voz_rvc_clone.py.bak-20261206-marca. As 2 tentativas de 05/12 (retry, -n) foram desfeitas.

- 09/12 (aba melhorias views): cache de cookies da MS renovado pelo Chrome do cofre (estava sem sessionid ->
  placar_estilos da MS falhava com missing_required_variable_value desde nov e a MS nunca entrou no placar).
  Bak: nsn\projeto-navegador-sem-navegador\cookies\cofre_ig_msenergycap.json.bak-20261209. Prova: linha
  "[placar] msenergycap: mediana" em logs\vigia_pastas.log.- 09/12: gerar_short_veo.py grava "voz" no json do Reel ("emerson_ms"/"dono_globo" = voz real; "veo" = clone sem
  conversao) para o placar/relatorio compararem voz real x Veo. Bak: gerar_short_veo.py.bak-20261209-vozjson.
- 09/12: voz_rvc_clone.py - mkdir e rm (arrumacao na asusx) em try/except: se o ssh nao responder, registra e segue
  (antes, um rm sem resposta jogava fora a conversao pronta, como em 07/12 02:48). Teste real: aplicada em 183 s.
  Bak: voz_rvc_clone.py.bak-20261209-tolerante.

- 10/12/2026: dona ouviu o Reel MS com voz real emerson_ms (09/12 06:36) e aprovou para producao. Ja ligado em voz_rvc_clone.py (VOZES). Precisa da asusx online.

- 10/12 (aba melhorias views): funil_insta.escolher tem PRIOR_REEL (so Reel): calor_ar +3, clientes +2, quantas_placas/empresa_local +1, valorizacao -1, monitoramento -2, tirado das views de 174 Reels Globo+Advance (placar insta_pautas parado desde 20/11). Bak: funil_insta.py.bak-20261210-prior.

- 11/12 (aba melhorias views): placar da MS preso em 2 Reels com 48 h porque InstagramWeb.reels() traz so 1 pagina (12) e a MS posta 5 Reels/dia. Tentei data pelo codigo no placar_estilos -> sem efeito, desfeito (.desfeito-20261211). Conserto certo: paginar reels() no web.py.

- 14/12 (aba maximo de videos): Flow quebrado desde 10/12 11:59 (painel de ajustes nao abre; nada comeca a gerar). Producao so pelo Gemini (cota diaria). D:\veo\beta\gera_auto.py agora salva print+botoes em logs\painel_falhou\ quando o painel falha, para achar os seletores novos. Bak: gera_auto.py.bak-20261214-printpainel.

- 14/12 16:15 (aba maximo): gera_auto.py _BTN_AJUSTES agora acha 'Configuracoes do agente' (o Flow ganhou outro 'Configuracoes' no topo e o robo abria o menu errado desde 10/12). Bak: gera_auto.py.bak-20261214-ajustesagente.

- 14/12 17:08 (aba maximo): gera_auto.py trata o painel novo do Flow (Padroes de video: Modelo Omni 1.2 Flash|Veo 3.1 - Lite, Proporcao, Numero de respostas) - escolhe Veo (Fast se houver, senao Lite), 9:16, x1. Sem isso ficava Omni e saia IMAGEM gastando credito. Bak: gera_auto.py.bak-20261214-painelnovo.

- 14/12 20:30 gera_auto.py mudanca 4 (bak .bak-20261214-fecharpainel): _modo_veo_painel_novo fecha o painel (arrow_back + reclicar botao do agente) ate a caixa do pedido aparecer.

- 14/12 21:40 mudanca 4 DESFEITA pelo .bak (6 workers: caixa AINDA ESCONDIDA). 2 tentativas sem efeito no 'texto nao entrou' -> parado, precisa olhar a tela do Flow ao vivo.

- 15/12 08:50 gera_auto.py mudanca 5 (bak .bak-20261215-diagtexto): SO diagnostico - ao dar 'o texto nao entrou na caixa' grava print + foco/caixas em D:\veo\beta\logs\texto_falhou\ (ultimos 6). Nao muda o fluxo.

- 15/12 09:45 gera_auto.py mudanca 6 (bak .bak-20261215-voltarseta): causa vista no print texto_falhou - painel 'Configuracoes do agente' ficava aberto e o pedido ia pro campo do nome do projeto. Agora sai do painel so pela seta arrow_back ate a caixa aparecer; log 'painel novo: caixa do pedido visivel/AINDA ESCONDIDA'.

- 15/12 12:20 mudanca 6 TEVE EFEITO (fica): desde 10:54 nenhum 'texto nao entrou'; o pedido agora e enviado (botao Iniciar geracao). Novo bloqueio: o Flow responde 'Algo deu errado' 3x -> 'nada comecou a gerar em 8 min' (4 workers inovaremanhwaverseesp no hp). O log 'AINDA ESCONDIDA' e falso alarme (checagem de visibilidade imprecisa). Foto ainda nao anexa (gera por texto).

- 15/12 13:10 gera_auto.py mudanca 7 (bak .bak-20261215-diagnada): SO diagnostico - no 'nada comecou a gerar em 8 min' grava print + fim do texto da pagina em D:\veo\beta\logs\nada_comecou\ (ultimos 6). Mudanca 6 fica (pedido ja e enviado).

- 15/12 17:45 flow_bot.py mudanca 8 (bak .bak-20261215-modelolite): causa vista no print nada_comecou 17:12 - o texto do pedido mandava 'use Veo 3.1 - Fast model', o Flow responde 'not available on your current plan' e o agente para perguntando. _enrich_prompt troca Fast por Lite. Mudanca 7 (diag) fica.

- 15/12 18:50 FLOW VOLTOU: mudanca 8 (flow_bot pede Veo 3.1 - Lite) + 6 (seta do painel) -> 3 videos salvos 18:07, 18:34, 18:39 (inovaremanhwaverse/esp, hp). Primeiro clipe do Flow desde 10/12.

- 16/12 09:15 gera_auto.py mudanca 9 (bak .bak-20261216-diagurl): SO diagnostico - a linha 'bloco novo -> baixando' agora grava tag e URL do download. Motivo: 2 de 25 videos do Flow (15/12 18:39 e 16/12 04:14) sairam 360x640 (621/854 KB); nao e foto nem tentativa (ambos com e sem). Proximo: comparar URL dos 360 x 720 e so entao corrigir.

- 16/12 11:20 MELHORIAS item 2 (maquinas): causa achada, sem mudanca. desktop (100.73.7.19 desktop-su00b7v) OFFLINE no Tailscale ha 19 dias (ssh porta 2223 timeout) - precisa ligar/religar o Tailscale nele; pc2 com C: 2,6 GB livres (controlador nao manda trabalho <5 GB) - avisar, nao apagar. Mud 9 (diag URL): 7 videos novos todos 720p, sem 360p ainda - segue ligada.

- 16/12 13:05 web.py mudanca 10 (bak services\instagram\web.py.bak-20261216-paginar): reels(quantos>12) agora pagina pela consulta capturada PolarisProfileReelsTabContentQuery_connection (after=end_cursor, ate 5 paginas). PROVA: 1 leitura msenergycap reels(30) devolveu 30 (antes 12). Obs: reels() nao traz taken_at (data vazia desde antes) - placar casa datas pelo posts().

- 16/12 17:20 DONA pediu liberar espaco do pc1 mandando pro Drive. Usado o sistema unico arquivar_drive.py (copia -> rclone check -> remove, registro arquivados.json, volta com --voltar). Adicionados 6 alvos em D:\sistema\mapa\arquivar_alvos.json (bak .bak-20261216): Acai videos+fotos (05/11), assets\advance (30/10), brutos do Luiz + finais (ja no Drive), backup pendrive PS2 (08/12) = 7,4 GB. --aplicar rodando (pid 13856, log D:\tmp\arq_aplicar.txt). Mapeado: maior uso e models (rvc 13 GB, hf 5 GB) e producao viva - NAO mexer.

- 16/12 19:10 ARQUIVAR: 3,0 GB liberados no pc1 (Acai videos+fotos, assets\advance) - copiados p/ conta32:arquivo-pc1/obra-26nov, rclone check ok, removidos (D: 10,2 -> 12,6 GB). Os outros 3 alvos (brutos do Luiz 1,1 GB, finais 0,6 GB, backup PS2 2,6 GB) ficaram 'MEXIDA ha <3 dias' e saem sozinhos na proxima ArquivarDrive; brutos e finais conferidos iguais no Drive do dono (rclone check 11/11 + 11/11). Juncoes quebradas: 5 (ja eram, nao mexi).

- 16/12 20:50 gera_auto.py mudanca 9 DESFEITA pelo .bak-20261216-diagurl (versao com diag guardada em .mud9-desfeita): o 360p de 18:34 (recenas_ia, 767 KB) veio do mesmo tipo de URL (IMG /asb/, mesmo formato) que os 720p - URL nao explica. 360p = 3 de ~60 videos (5%), sem padrao (foto, tentativa, conta, URL). Item encerrado: nao vale mais mudanca.

- 16/12 23:15 MELHORIAS item 4 (medir pauta e voz): 1 leitura msenergycap (reels 30 + posts 30, gravada em views_hist.jsonl). Sem mudanca. Resultado: NAO DA PARA MEDIR - so 5 dos 30 Reels casam com o video (postagem_log por hora +-20 min), 3 com 48 h, e nenhum traz pauta (sidecar nao casa). CAUSA: 118 de 119 sidecars de shorts_veo nao gravam o link/codigo do post, e o placar_estilos casa pelo codigo -> placar da MS nao pontua nada. Proximo ciclo: gravar o codigo do Reel no sidecar na hora de postar (1 mudanca).

- 17/12 09:20 mudanca 11 (bak .bak-20261217-sidecars em arquivar_drive_ms.py e placar_estilos.py): CAUSA do placar da MS sem dado = arquivar_drive_ms move o video postado E o .json (pauta/voz/estilo) pro Drive; o placar so procura no PC. Agora: (1) arquivar copia o .json p/ cache\sidecars_postados antes de mover; (2) placar_estilos da MS tambem le essa pasta; (3) baixados 101 .json ja arquivados (so json). PROVA (sem nova leitura): Reels com pauta casada 6 -> 15 de 15. Primeiro dado (n pequeno, 48h): voz Veo mediana 5 x voz real 3 (n=3 x 2) - nao conclusivo. Obs: casamento do placar_estilos e pelo CODIGO no json (nao existe) - falta casar por hora (proxima mudanca).

- 17/12 15:00 placar_estilos.py mudanca 12 (bak .bak-20261217-hora): quando o codigo do Reel nao esta em nenhum sidecar (post pelo navegador), casa pela HORA de postagem (postagem_log.json, +-10 min) e le o sidecar (inclusive cache\sidecars_postados da mud 11). PROVA offline com a leitura das 09:10: placar acha 0 -> 15 de 15 Reels. Efeito real: no proximo placar diario (vigia_pasta_empresas, 1x/dia) o 'N Reel(s) novos no placar' da MS tem que sair > 0 - conferir.

- 17/12 17:00 MELHORIAS ciclo (sem mudanca): mud 12 (placar pela hora) ainda sem efeito para conferir - placar roda 1x/dia apos 00:00 (ultimo 00:21); conferir 18/12 em vigia_pastas.log '[placar] msenergycap ... N Reel(s) novos' N>0 (nao rodei --agora: leria 3 contas). Item 3: MS NAO tem gargalo de volume (Insta 5/dia, TikTok 3, FB 2 fixos desde 11/12; estoque shorts_veo estavel 13-15; mediana 3-5 views/Reel). TikTok (arquivo 17/12 x 14/12): 4 contas somam +6.283 views (aulasrevolution, filmenoturno, fabricadeautomacoes0/i); ~35 contas com 24-48 videos e 0 views -> problema e conta/conteudo, nao volume (aba TikTok decide). Relatorio E:\claude-central\relatorios\maximo_20261217_1700.md.

- 18/12 08:20 MELHORIAS ciclo (sem mudança): mudança 12 (placar pela hora) PROVADA - placar de 18/12 'msenergycap: mediana 3 views | 5 Reel(s) novos no placar' (antes 0); fica. Globo/Advance: placar falha em missing_required_variable_value na consulta paginada (mud 10) - Globo sem login e Advance pausada, não mexi.

- 19/12 10:40 (MELHORIAS item 2): placar_estilos 19/12 por tipo — Novo Estrela apresentador n53 med 19, foto_real n21 med 18, obra_real n8 med 19, animacao n13 med 17; Globo apresentador n65 med 21, foto_real n24 med 15,5, animacao n9 med 18; msenergycap n10 med 2-3 (conta nova). Sem vencedor claro pela mediana; o Thompson do roteiro_ms ja escolhe por conta. SEM MUDANCA. Medir de novo 21/12 (foto_real do Globo abaixo; se seguir, Thompson ja reduz sozinho).

- 19/12 18:40 MELHORIAS item 4 (qualidade): shorts_veo 8/8 em 1080x1920, nenhum 360p nos ultimos 40 clipes (veo_clips crus 720x1280, montagem sobe). SEM MUDANCA.
- 21/12 18:45 MELHORIAS (mudança 13, volume MS): CAUSA de 'IG Feed: 0 postados' na rodada das 17:40 (8 vídeos, 'nao encontrou botao de criar'): print do cofre ig_msenergycap (D:\tmp\ig_ms_21dez.png) mostra a barra lateral com aria-label 'Postar' (antes 'Nova publicação'/'Criar'). instagram_cdp_poster.py: acrescentei 'Postar' e 'Post' na lista de rótulos. Bak .bak_21dez_postar (+D:\tmp). PROVA: rodada MSEnergy_PostarInsta das 20:40 tem que dar 'POSTADO com sucesso'; se não der, voltar pelo .bak.
- 21/12 22:58 MELHORIAS item 2 (MS, sem mudança, sem abrir conta): na leitura de 21/12 10:46, só 5 de 15 Reels tinham 48 h+ (views 4, 7, 14, 14, 3; mediana 7) = amostra pequena para escolher vencedor. Repetir em 22/12, quando os Reels de 19-20/12 tiverem 48 h.

- 22/12/2026 08:50 (MELHORIAS) gera_auto.py mudanca 17 (bak .bak-20261222-aprovar): CAUSA do Flow sem video = o cartao 'Gerar 1 video, que custa 10 creditos?' pede 'Aprovar' e o robo procurava pelo aria-label antigo; sem clique o Flow cancela ('confirmation timed out') e o robo ficava baixando a FOTO (404). Agora acha pelo texto e aprova so aquele pedido. APLICADO, FALTA PROVAR: proximo worker com '[aprovacao] cliquei' + 'OK video salvo'.

- 22/12 09:55 (vigilância) gera_auto.py mudanças 14 + 17 PROVADAS: worker emerson2030 09:27 com '[aprovacao] cliquei Aprovar (cartao novo, pelo texto)' + 'OK video salvo' (segredos_do_oce_20261222_092724.mp4, 720x1280, 8 s, com áudio), 1º vídeo dessa conta pelo Flow depois de mais de 60 pedidos sem nenhum desde 19/12. Desde 08:45: 4 pedidos, 4 vídeos (3 da emersonjosiel649), 2 a 3 min cada no Flow (antes 33 min até o timeout). Mudança 16 (foco): nenhum 'texto nao entrou' desde então; fica. Mudança 15 (print de diagnóstico) fica ligada.

- 22/12/2026 10:52 (MELHORIAS) mudanca 18 (TESTE, so 1 conta): tirei a mundosolar de D:\veo\beta\logs\flow_projetos.json (bak .bak-20261222-mundosolar + D:\tmp) para o gera_auto criar um projeto novo no Flow. MOTIVO: 0 videos pelo Flow nos 19 logs da conta (21 e 22/12); o pedido entra no chat e o agente nao responde nada (prints nada_comecou 21/12 14:32, 17:41 e 22/12 10:43), com 1050 creditos; o projeto tem dezenas de colecoes vazias. HIPOTESE: projeto travado (nao provada). FALTA PROVAR: proximo worker da mundosolar com 'novo projeto click' + 'OK video salvo'. Se continuar 'nada comecou', o problema e da conta: voltar o .bak e propor tira-la do rodizio. OBS: 'caixa do pedido AINDA ESCONDIDA' e 'botao de nova sessao nao apareceu' saem tambem nos workers que deram video (83 de 83): nao sao a causa.

- 22/12/2026 12:44 (MELHORIAS) mudanca 19: cron_gerar_video_llm.py liga VEO_EXIGIR_FOTO=1 (chave que ja existia no gera_auto.py). CAUSA: quando a foto nao anexa o robo gerava so por texto e saia outra pessoa: de 16 a 22/12, 23 de 23 videos sem foto foram REPROVADOS no rosto (com foto: 27 de 78). Agora recarrega a pagina e tenta anexar de novo (ate 3x) e desiste sem gastar credito. So vale para os canais do Veo; a MS chama o gera_auto direto e nao muda. Bak .bak-20261222-foto (+D:\tmp). FALTA PROVAR: worker com 'foto nao anexou (VEO_EXIGIR_FOTO=1)' seguido de 'imagem anexada' + 'OK video salvo'. Se as contas passarem a falhar 3x seguidas so por isso, voltar o .bak.

- 22/12/2026 14:50 (MELHORIAS) Mudança 20 (Veo): quando a foto nova falha, o cron usa a foto APROVADA do mesmo tema (estoque) em vez da foto antiga. Arquivos: foto_na_hora.py do_estoque(minimo=) e cron_gerar_video_llm.py (baks .bak-20261222-estoque, cópia em D:\tmp; VEO_ESTOQUE_TEMA=0 desliga). MOTIVO, de 01 a 22/12, só vídeos com foto anexada: foto antiga = 33 reprovados no rosto em 69 (48%); foto nova aprovada = 29 em 226 (13%); estoque = 0 em 5 (amostra pequena). O estoque já existia, mas exigia cenário 50% parecido e quase nunca servia; cada foto segue saindo no máximo 2 vezes. Ensaio em 8 temas: antes nenhuma foto, agora as 8 passam no revisor. RISCO: a foto pode ter cenário diferente do roteiro. FALTA PROVAR: log com 'foto do ESTOQUE do tema' + '[rosto] mesmo rosto'. A MS chama o gera_auto direto e não muda. Mudança 19 SEM PROVA ainda (desde 12:44 a foto anexou de primeira em todos). Mudança 18: a mundosolar foi tentada para FOTO (perto das 13h) e deu 'conta sem projeto e o Novo projeto nao abriu' = sinal contra; decidir no próximo worker de vídeo dela. Roteiro 'Beat 1/2/3' (agents.py) segue como próxima mudança, depois de provar a 20.

- 22/12/2026 15:58 (vigilância) Veo SEM vídeo aprovado desde 13:57 (rodada AlucinaAI das 14:43 ainda em curso às 15:57). (1) mundosolar: 8 falhas seguidas 15:08-15:43, ~32 min perdidos. CAUSA = minha mudança 18: sem o projeto salvo, o robô não acha 'Novo projeto' e fica na página inicial do Flow (print painel_falhou 15:41), onde não consegue anexar a foto. MUDANÇA 18 DESFEITA às 15:57 (flow_projetos.json igual ao .bak, 63 contas). O problema antigo dela (o agente não responde) deve voltar: PROPOSTA = tirar a mundosolar do rodízio do Veo. Criar projeto pela página inicial também está quebrado no gera_auto.py e vale para qualquer conta sem projeto salvo. (2) A mudança 19 evitou gerar sem foto nessas 8, mas ainda não provou a recuperação (foto anexada depois de falhar). (3) emersonjosiel649 15:43: foto anexou e pedido entrou, mas o agente ficou 8 min em '...' sem responder (print nada_comecou 15:53); 1 caso, sem causa, nova tentativa em curso desde 15:53. (4) inovaremanhwaverseesp: sessão do Flow EXPIRADA 15:22, precisa de login da dona. (5) O reprovado das 15:08 (AlucinaAI, rosto em 1 de 5 quadros) era roteiro 'Beat' que começa num olho em close + foto antiga. (6) Mudança 20 ainda sem prova: essa rodada começou 14:43, antes dela. MS postou 14:42.

- 22/12/2026 16:46 (MELHORIAS) Mudança 20 (foto do estoque) PROVADA em 1 caso: 16:35 'foto do ESTOQUE do tema' + vídeo 16:36 + '[rosto] mesmo rosto' 0,65 a 0,69 (AlucinaAI, emersonjosiel649), 1º aprovado desde 13:57; fica, medir a taxa com mais vídeos. MUDANÇA 21: agents.py, roteiro de 3 cenas ('Beat 1/2/3') agora exige a pessoa da foto com o rosto visível e falando nas 3 cenas (bak .bak-20261222-pessoa, cópia em D:\tmp). MOTIVO: de 16 a 22/12, com foto anexada, esse roteiro teve 17 reprovados em 24, contra 10 em 54 dos que começam com a pessoa em cena. Ensaio com 3 temas: os 3 textos trazem 'the person in the frame' nas 3 cenas. FALTA PROVAR: vídeo com prompt 'Beat 1: The person in the frame' + '[rosto] mesmo rosto'; se seguir reprovando, voltar o .bak. Só cerca de 30% dos pedidos usam esse roteiro. MS não muda. Mudança 18 já desfeita às 15:57. MS views 16:43: 6 Reels com 48 h+, mediana 11 (60 manutenção, 44 valorização), 1 por pauta. SINAL sobre voz, 44 h+: Veo mediana 22 (n=6), voz real 3,5 (n=2); esperar pelo menos 5 de voz real com 48 h antes de mudar a produção.

- 22/12/2026 18:53 (MELHORIAS) Mudança 21 (pessoa nas 3 cenas) PROVADA em 1 caso: 18:02 prompt 'Beat 1: The person in the frame', 18:07 aprovado, rosto 0,59 a 0,72 (fatos_bizarros_20261222_180230, Flow, foto do estoque). OBSERVAR: nesse vídeo só 60% da fala pedida foi dita (3 falas podem não caber em 8 s). Mudança 20: 3 usos, 3 aprovados. 4 aprovados seguidos de 16:36 a 18:07. MUDANÇA 22: cron_gerar_video_llm.py, escolher_sessao: a mundosolar vai para o FIM da fila de contas (bak .bak-20261222-ultimo, cópia em D:\tmp; VEO_CONTAS_POR_ULTIMO vazio desliga). CAUSA: com o projeto devolvido ela falhou de novo às 18:50 ('nada comecou em 8 min'); desde 16/12 = 0 vídeos do Flow, 1 do Gemini e 27 pedidos sem vídeo; por ter o maior saldo (1050) era a 1ª escolhida no pc1. Não saiu do rodízio. FALTA PROVAR: próxima rodada na etapa pc1 usar outra conta. A rodada das 18:35 ainda roda com o código antigo e repete a mundosolar. MS: última leitura 16:43 (menos de 3 h), não li de novo.

- 22/12/2026 20:00 (vigilância) MUDANÇA 23: cron_gerar_video_llm.py tira o PC1 da cadeia do Flow (bak .bak-20261222-pc1fora, cópia em D:/tmp; VEO_FLOW_PC1=1 volta). Só o PC1 livre = o ciclo tenta só o Gemini e guarda o prompt na fila. CAUSA: Flow pelo Chrome do PC1 = 0 vídeos em 65 tentativas de 19 a 22/12 (~18 h perdidas); hoje hp 11 OK em 13 e x200ma 8 OK em 8. A mesma emersonjosiel649 deu OK no hp (17:19) e no x200ma (18:02) e falhou 6 vezes no PC1. Motivo de o Flow não responder no PC1: não achado. CORREÇÃO da linha das 18:53: a mundosolar foi culpada cedo demais, porque só rodou no PC1; não dá para dizer que a conta é ruim. Mudança 22 fica, mas perde quase todo o efeito. FALTA PROVAR: ciclo novo sem 'etapa pc1' e com vídeo. A rodada das 18:14 ainda usa o código antigo. A MS chama o gera_auto direto e não muda.

- 22/12/2026 20:45 (MELHORIAS) Mudança 23 (PC1 fora do Flow): 1º ciclo com o código novo (20:25) usou hp e deu vídeo aprovado às 20:29 (dicas_financeir_20261222_202610, rosto 0,65), o mesmo pedido que tinha falhado no PC1. PROVA PARCIAL: os notebooks já vinham antes do PC1 na ordem; falta um ciclo em que os notebooks falhem ou estejam ocupados e o PC1 não seja usado. A linha '[cadeia] ... -> pc1(pc1)' continua saindo no log porque é impressa antes do corte: é normal. A rodada antiga terminou 20:15 com 12 tentativas e 0 vídeo (1 h 40). Nenhuma mudança nova neste ciclo: a 23 ainda está em prova. MS views 20:43: 7 Reels com 48 h+, mediana 15 (60 manutenção, 44 valorização, 29 comércio). VOZ com 48 h+: Veo mediana 29 (n=5: 60, 44, 29, 15, 5), voz real 3 e 4 (n=2). Os 3 outros com voz real e 12 h ou mais têm 1, 3 e 6. PROPOSTA à dona: priorizar a voz do Veo na MS se o padrão seguir com 5 vídeos de voz real com 48 h (deve dar em 24/12).
