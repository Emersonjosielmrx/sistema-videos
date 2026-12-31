# Buscas na OLX com aviso no Telegram (criado 04/11/2026)

## Regras da dona (fixas no código)
1. Só anúncio **com Entrega**, Brasil inteiro. Usa o filtro `opst=2` na URL e confere `olxDelivery` dentro do anúncio.
2. Ordem **do menor preço** (`sp=1`) até o **teto** (`max`) de cada busca. Passou do teto, para de ler.
3. Abre cada anúncio novo e lê a descrição. A IA (`gemini-fila` no OmniRoute 157, chave em recapd secrets\omniroute.json) julga:
   - se é o produto mesmo, e não capa, caixa, cabo, troca ou outro modelo;
   - o estado: funciona, defeito, sucata ou incerto;
   - se atende os requisitos da busca (`precisa`), como carregador ou GB;
   - o que vem junto e as pegadinhas.
   Avisa só se é o produto, funciona e atende os requisitos. "incerto" também avisa, com ⚠️. Defeito só avisa se a busca tiver `defeito`.
4. Anúncio já julgado não passa de novo pela IA. Se um anúncio aprovado baixar de preço, avisa de novo com "BAIXOU de R$ X".

## Peças
- Bot próprio: @olx_agent_emerson_bot (config.json). Só aceita comandos do chat_id da dona. Mensagem de outro chat fica registrada no log.
- Tarefa `BuscasOLX`: roda no logon e a cada 10 min, oculta (rodar_oculto.vbs → iniciar.bat → pythonw). O PID fica em `estado\rodando.pid`, e se já estiver rodando ela sai.
- A OLX bloqueia o curl comum (Cloudflare 403). Tem que usar curl_cffi `impersonate="chrome"`.
  - A **lista** de anúncios vem do stream RSC (`self.__next_f.push`), no bloco `{"ads":[...]}`.
  - O **anúncio** vem de `<script id="initial-data" data-json=...>`, no campo `ad.body`.
- `buscas.json` guarda as buscas. `estado\vistos.json` guarda o veredito por listId. `estado\olx.log` é o log.

## Comandos (Telegram ou `python olx_buscas.py comando "..."`)
- `/add iphone 8 | max 350 | precisa 64GB ou mais | sem plus` (opções: max obrigatório, min, precisa, sem, defeito, nome)
- `/add <link OLX com categoria> | max 150`
- `/lista`, `/del N`, `/pausar N`, `/ligar N`, `/agora`
- Teste sem avisar: `python olx_buscas.py testar "iphone 8" 350 "64GB ou mais"`

## Triagem e velocidade
- Antes de abrir os anúncios, uma chamada à IA julga os títulos da página inteira (`triagem`). Corta jogo, controle avulso, caixa, aluguel etc.
- Depois abre e julga 3 anúncios por vez.
- Medido no PS4 até R$ 450: 187 cortados pelo título, 13 abertos, 11 eram o produto de verdade.

## Assistente no Telegram (Sonnet web, `cw/claude-sonnet-5-5`)
- Texto livre no bot, sem "/", vai para `assistente()`. Ele devolve ações e aplica: regra_add/del, teto, minimo, sem_add, nova_busca, pausar/ligar/apagar, rodar_agora.
- Se a dona **responder um aviso**, a busca é a daquele aviso (`estado\avisos.json` liga message_id → busca/anúncio).
- As regras são uma lista por busca e podem **afrouxar** o padrão. Exemplo: "aceita controle quebrado se o console funcionar".
- "sem" corta pelo título sem ler o anúncio. O prompt proíbe inventar palavras como controle/carregador/tela. Erro visto em 04/11: o Sonnet tinha posto "controle" na busca de PS4.
- O histórico da conversa fica em `estado\conversa.json`.

## Chat com vendedores (`olx_chat.py`). A dona autorizou em 04/11: o robô manda sozinho, sem confirmação.
- Usa o Chrome perfil `D:\hipercool-materiais\perfis_chrome\olx`, porta CDP 9788, com a conta da dona logada.
  - Se o Chrome não está aberto, abre fora da tela e fecha no fim. Fecha com `Browser.close`; o `b.close()` só desconecta.
  - O login sobrevive ao fechar (testado). Os cookies também estão copiados em `estado\cookies_olx.json`.
- Anúncio aprovado entra em `estado\fila_chat.json`. A cada 10 min o `ciclo()` faz duas coisas:
  1. Lê as conversas abertas pelo robô. Se o vendedor respondeu, o Sonnet resume e dá um veredito (comprar/negociando/descartar). Responde ou faz contraproposta e manda tudo para o Telegram.
  2. Manda as 1ªs mensagens da fila, no estilo da dona (ex.: "Ate quanto faz ?").
- Abre a conversa direto por `chat.olx.com.br/?list-id=<id>`. O campo de texto tem placeholder "Responder <nome>".
- Para ler as bolhas: `div[class*='group/bubble']`. Avô com `items-end` = a dona; `items-start` = o vendedor. O DOM vem do mais novo para o mais velho.
- Limites (config.json): `chat_max_dia` 20, `chat_max_por_conversa` 4, `chat_intervalo_s` 180. Conversa sem resposta há 3 dias = "sem resposta".
- **Conversa que a dona já tinha com aquele anúncio NÃO é tocada** (status "da dona").
- Nunca fecha compra. Nunca passa telefone, Pix ou endereço (`_limpa` apaga números). Nunca negocia fora da OLX.
- Desligar o chat: `"chat_ligado": false` em config.json.

## Pesquisa de mercado (pesquisa_notebooks.py) e aprendizados
- `python pesquisa_notebooks.py lista|abrir N|verificar|relatorio`. O resultado sai em `pesquisa\RESULTADO_NOTEBOOKS.md`. Feita em 04/11.
- **Ler `APRENDIZADOS.md`** antes de mexer. Trata do filtro de RAM errado, do preço isca, da leitura de fotos e dos códigos de filtro da OLX (`nme`, `nmo`).
- O alerta normal agora:
  - lê as fotos quando sobra dúvida (`ler_fotos`);
  - extrai o `preco_real` e descarta preço isca;
  - tenta de novo quando a OLX dá 502.

## Pendente
- Anunciar de volta (revenda): a dona pediu, ainda não foi feito.
- Usar o botão oficial "Fazer oferta" do anúncio. Hoje o desconto é pedido por mensagem.


## PS4 até R$ 800 com frete (28/12/2026)
- Busca em buscas.json: CEP próprio 68630720, `bonus` (base 800, +50 por controle além do 1º, +100 com HD de 1 TB ou mais), jogos não contam, `chat`: false (só avisa).
- OLX a cada 5 min (olx_buscas.py); Mercado Livre a cada 60 min (ml_buscas.py, na thread do chat, pelo Chrome da OLX).
- IA: Gemini, depois Kiro, Sonnet web, Haiku e Opus. Modelo que falha descansa 15 min. Sem nenhuma IA, o código avisa com "SEM IA, confira olhando".
- Desligar: /pausar N no Telegram. Voltar atrás: olx_buscas.py.bak_28dez e config.json.bak_28dez.

## Vigias de revenda: notebooks e iPhones (29/12/2026)
- Buscas com "tipo": "revenda" em buscas.json; código em vigia_revenda.py (usa pesquisa_revenda.py). Laço próprio dentro do olx_buscas.py, a cada 10 min.
- Limite = mais barato bom da pesquisa de 29/12 (estado/rev3.json) por categoria/modelo; fica em estado/vigia_revenda.json ("lim"). Só liga quando a pesquisa do perfil termina.
- Voltar atrás: olx_buscas.py.bak_29dez.


## Vigia de revenda desde 30/12/2026 (dona)
- Os limites vêm do campo `lim` das buscas 2 e 3 em `buscas.json`: total com frete dos anúncios em que ela mandou mensagem. Modelo sem limite não avisa.
- Notebook: só i5/i7 (ou Ryzen 5/7) com 4 GB+, e com tela, teclado e touchpad funcionando segundo o vendedor. `confere_note` olha as fotos e barra processador fraco, tecla faltando e tela danificada. O campo "processador" da OLX não é confiável.
- `olx_chat.py`: `COMO_PERGUNTAR` = dúvida real que ajuda a baixar o preço, nunca inventar defeito. Se ela escreveu na conversa, o robô para. Se a OLX recusar envio, pausa 12 h (`estado/chat_pausa.json`).
- Voltar atrás: arquivos `.bak_30dez_d` (vigia_revenda.py, pesquisa_revenda.py, buscas.json).

## PS4: negociação calada (dona, 30/12/2026)
- Busca 1 com `negociar_abaixo: 1000`: PS4 bom acima da meta e com preço abaixo de R$ 1.000 vai para a fila do chat (`olx_chat.negociar`), sem aviso no Telegram.
- O robô pergunta firmware (sempre), se já foi aberto, controles, HD, jogos físicos, e pede desconto. Só avisa quando o vendedor chega na meta com frete (800, +50 por controle extra, +100 com 1 TB).
- Até 4 conversas novas por volta, 20 mensagens por dia com 5 guardadas para respostas. Nunca escreve "fechado"/"combinado" (trava `FECHA`). Conversa em que a dona escreveu não é tocada.
- Voltar atrás: `.bak_30dez_f` (antes de tudo isto) e `.bak_30dez_g` (antes do firmware).

## Ajustes de 30/12/2026, 11h (dona)
- O robô nunca dispensa vendedor: quando não serve, ou acabam as 4 mensagens da conversa, ele não responde e avisa "VOCÊ DECIDE" (status `decidir`; trava `DISPENSA`). Bateria ruim não descarta, é motivo de desconto.
- PS4: meta = 800 + 50 por controle extra + 100 com 1 TB + 10 por jogo em disco (até 10). Anúncio até R$ 1.000 + esses extras entra na negociação calada. Voltar: `.bak_30dez_h`.
- PENDENTE: o vigia de notebook não avisa quando o texto não diz se tela/teclado funcionam, mesmo com foto boa (caso Dell 1539528759). Duas tentativas de 30/12 não passaram no teste e foram desfeitas.

- Áudio do vendedor ou anexo (30/12): `sem_ouvir` faz o robô não responder, não marcar como lido e avisar a dona uma vez. Voltar: `.bak_30dez_j`.

## Oferta na hora (dona, 30/12/2026, 17h)
- Achado novo de PS4, iPhone ou notebook dentro do pedido: `olx_chat.oferta` monta mensagem pronta (sem IA) com R$ 100 a menos; o laço do chat olha a fila a cada 20 s (`tem_novo`) e chama antes das outras conversas. Confere se o anúncio ainda está no ar. Defeito grave (`GRAVE`) só avisa.
- Cota de `chat_max_dia` por prioridade em `_cota`. `resumo_hora.py` = novidades para o chat do Claude (chamado por `E:\claude-central\olx-hora.ps1` no notebook). Voltar: `.bak_30dez_k`.


## Login, pedido de entrega e oferta de 1000 (dona, 30/12/2026, noite)
- Deslogou da OLX: o chat espera (`estado/chat_sem_login.json`), avisa uma vez e volta sozinho. Tarefa `OlxLoginVisivel` abre a tela de login no pc1. Voltar: `.bak_30dez_l`.
- `pedir_entrega.py`: anúncio barato SEM entrega e com o botão "Solicitar" (stickyCTA `optin`): aperta o botão e põe a oferta na fila do chat. Até 20 pedidos por dia, 4 por volta, 45 s entre eles; recusa = pausa 12 h. Confere a cada 25 min, por 5 dias, se ativou; quem ativa volta para a vigia normal com frete real. Estado: `estado/pedidos_entrega.json`.
- O botão pede "pagamento online e Garantia da OLX"; não está provado que ativar isso sempre liga o envio. Anúncio que já tem pagamento online mas não tem envio não mostra o botão.
- PS4 acima de 1000 até 1200 com 1 TB, ou 3+ controles, ou 2+ controles e 2+ jogos: oferta fixa de 1000 (`oferta_fixa` na busca 1, `vale_mil`). Slim e Pro vão na frente.
- Voltar tudo: `.bak_30dez_m` e apagar `pedir_entrega.py`.

## Duas listas no chat do Claude (dona, 30/12/2026, 20h)
- `melhores.py` (só leitura): melhores ATUAIS e NOVOS da rodada, só com entrega ativa, PS4 primeiro. Catálogo em `estado/melhores.json`. `--teste` não grava a hora da rodada.
- PS4: nota = 800 + extras (+50 se Slim/Pro) menos o total. iPhone e notebook: menor preço em Paragominas menos o total. Usa Kiro (Sonnet/Haiku) porque o Gemini da fila trava.
- Chamado junto com `resumo_hora.py` por `E:\claude-central\olx-hora.ps1` (volta: `.bak_30dez_m`).

## PS5 até R$ 2.000 (dona, 30/12/2026, 21h)
- Busca 4: preço até 2000, total com frete até 2100 (`teto_total`). Com entrega: avisa e oferta R$ 100 a menos. Sem entrega: aperta "Solicitar" se houver botão e pergunta "envia pela olx pay ?" no chat; sem botão, só pergunta (status `perguntado`).
- Descarta Portal, PS VR, controle, conta, tampa e PS4 com título de PS5. Entra em `melhores.py`. Voltar: `.bak_30dez_n`.
