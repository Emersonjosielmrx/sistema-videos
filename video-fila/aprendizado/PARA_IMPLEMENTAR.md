# Aprendizado com os parceiros — PARA IMPLEMENTAR (refeito a cada rodada; não editar à mão)

Atualizado 01/01/2027 10:29. Gerado por D:\video-fila\aprendizado.py.

OBRIGATÓRIO (dona 01/11): ninguém implanta isto sozinho — o chat que for melhorar vídeo analisa estes itens
ANTES de editar e marca cada um. Passo a passo: D:\video-fila\aprendizado\LEIA_ANTES_DE_MELHORAR.md

REGRA (dono 22/10): toda sessão que for mexer na produção dos vídeos LÊ isto antes, avalia e decide. Quem avalia
é a sessão (modelo forte), nunca o vigia nem a IA do painel. Para cada grupo: aplicar (testando num vídeo real,
com backup) ou descartar com motivo. Depois:
    python D:\video-fila\aprendizado.py marcar <ids do grupo> aplicado --motivo "onde/como"
    python D:\video-fila\aprendizado.py marcar <ids do grupo> reprovado --motivo "por que não serve"
(aplicado/reprovado entram no ja_temos.json: o estudo não sugere parecido de novo).
Candidato = o dono não respondeu em 24 h e a nota era >= 7: é sugestão, não ordem. Cuidado com o que já existe
na produção, com humor/visual que derruba monetização e com marca do parceiro (não copiar marca).

## A. Aprovados (pela dona ou sozinho: os melhores de cada dia, nota >= 7) (0)

(nenhum)

## B. Candidatos (sem resposta em 24 h): 289 grupo(s), os 40 mais fortes

### 1. [efeito] Efeito carimbo inclinado vermelho translúcido ('NÃO COMPENSA') que 'bate' na tela em cima do elemento central
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Gerar um template de carimbo animado (com som de impacto seco) para usar em conclusões definitivas como 'FALSO', 'NÃO VALE', 'REPROVADO' ou 'MITO'
- por que é novo: Não temos efeito visual de selo/carimbo estilo 'aprovado/reprovado' com moldura dupla angular simulando tinta de carimbo desgastada
- exemplos: https://www.youtube.com/watch?v=F1Vr2Uq7oeA seg 22.5 (trecho c903b740.mp4)
- ids: c903b740

### 2. [visual] Tratamento de vídeo estilo 'comic book' / 'HDR cartoon' hiper-saturado e com contorno de nitidez extremo
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar um preset de grading FFmpeg/Premiere com unsharp mask agressivo + aumento de vibratilidade/contraste local para transformar clipes de séries em estética de HQ
- por que é novo: Nosso acervo de filtros/overlays tem ruído, bokeh e glitch, mas não esse efeito que transforma live-action em visual quase desenhado/quadrinhos (alta clareza, realce de bordas pretas e sombras profundas)
- exemplos: https://www.youtube.com/watch?v=qzI seg 0.0 (trecho 11eac14f.mp4)
- ids: 11eac14f

### 3. [jeito_de_falar] Uso de vocabulário rebuscado e irônico ('petulância', 'meliante', 'dentadura majestosa').
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Incorporar adjetivos pomposos e termos arcaicos nos roteiros de personagens que interpretam papéis de 'autoridade' ou 'idosos', criando um contraste cômico.
- por que é novo: Diferencia o conteúdo de narrativas genéricas, criando um personagem mais marcante e memorável através do contraste entre a situação caótica e a fala culta.
- exemplos: https://www.youtube.com/watch?v=qzI seg 17.1 (trecho 88ab4d30.mp3)
- ids: 88ab4d30

### 4. [visual] Header fixo no topo com premissa em duas linhas (branco + amarelo contrastante) em fundo preto
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Adicionar template de barra de título fixa no topo (TopBanner) com a premissa/conflito inicial em fonte sem serifa condensada, usando branco para o status e amarelo forte para o plot twist.
- por que é novo: Nossos overlays e hyperframes não possuem um banner estático de contexto narrativo fixado no topo durante todo o vídeo para reter quem entra pelo feed.
- exemplos: https://www.youtube.com/watch?v=zmN5gHkCaG8 seg 8.6 (trecho b5e166b2.mp4)
- ids: b5e166b2

### 5. [visual] Efeito de 'sujeira' ou textura no rosto (lama/cinzas)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Usar overlays de textura (sujeira, sangue, brilho) aplicados diretamente no rosto do personagem para marcar passagens de tempo ou eventos traumáticos da trama.
- por que é novo: Cria uma imersÃ£o narrativa muito maior do que apenas usar filtros de cor. Ã‰ um recurso de 'maquiagem digital' que conta a histÃ³ria visualmente.
- exemplos: https://www.youtube.com/watch?v=zmN5gHkCaG8 seg 77.0 (trecho 93b0a5a9.mp4)
- ids: 93b0a5a9

### 6. [outro] Corte seco sincronizado com batida de áudio (Match Cut)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Sincronizar cortes de transição entre cenas de 'reação' e 'ação' exatamente no tempo de um efeito sonoro de impacto ou batida de música.
- por que é novo: O vídeo alterna entre o jogador soprando velas e o lance do jogo com cortes precisos que acompanham o ritmo, criando uma narrativa visual fluida.
- exemplos: https://www.youtube.com/watch?v=UYwA-hJjMnw seg 4.1 (trecho cd3ccaae.mp4)
- ids: cd3ccaae

### 7. [jeito_de_falar] Voz e persona temática/mística ('Dispersem-se almas perdidas', 'mortal', 'Vede') mesclada com gírias de RP ('tá ligado', 'cê')
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Adicionar prompts de roteiro com arquétipos cômicos (ex: um ser místico/demônio ou medieval explicando mecânicas modernas de jogos/animes).
- por que é novo: Nossos scripts de voz usam tom dinâmico ou casual padrão, sem essa persona teatral/fantasiosa contrastando com gírias urbanas do jogo.
- exemplos: https://www.youtube.com/watch?v=fQsSb-qUZHU seg 0.0 (trecho ee81177a.mp3)
- ids: ee81177a

### 8. [jeito_de_falar] Hook com quebra de quarta parede zombeteira ('Olha só quem resolveu aparecer por aqui, parceiro')
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Usar em roteiros de curiosidades bizarras nos primeiros 2 segundos para prender a atenção com tom sarcástico e direto.
- por que é novo: Nossos hooks de abertura costumam ser diretos sobre o fato ou pergunta de curiosidade; não usamos saudação provocativa/irônica que simula intimidade com o espectador scrollando.
- exemplos: https://www.youtube.com/watch?v=8xen2zLqKBE seg 0.0 (trecho 4cbbcc42.mp3)
- ids: 4cbbcc42

### 9. [jeito_de_falar] Locução com persona caipira/mineira em tema de ciência/curiosidades ('minha gente', 'Poucas Trancas', 'dureza danada', 'uai', 'cês pensam')
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Testar roteirização de curiosidades usando gírias e expressões regionais ('uai', 'treco esquisito', comparações folclóricas populares) para aumentar retenção e gerar identificação descontraída.
- por que é novo: Nossas intros_voz e roteiros utilizam tom documental neutro, cômico padrão ou dramático, sem regionalismo interiorano/caipira marcado contrastando com curiosidades científicas.
- exemplos: https://www.youtube.com/watch?v=C5hzxEfLlf4 seg 0.0 (trecho 3df15b02.mp3)
- ids: 3df15b02

### 10. [visual] Legendas centralizadas com foco em poucas palavras por vez
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Configurar a edição para quebrar frases curtas e centralizar o texto na parte inferior, destacando palavras-chave.
- por que é novo: Nossas legendas costumam ser mais longas; o estilo de uma ou duas palavras centralizadas força o foco do espectador.
- exemplos: https://www.youtube.com/watch?v=C5hzxEfLlf4 seg 2.2 (trecho a26ab170.mp4)
- ids: a26ab170

### 11. [jeito_de_falar] Metáfora cômica e visual exagerada ('aproxima o rosto dele que nem um aspirador de pó')
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Nos roteiros de manhwa/webtoon com poderes bizarros, substituir descrições literais por analogias cômicas hiperbólicas ('parecendo um aspirador de pó', 'igual um carrapato').
- por que é novo: Uso de analogias cotidianas cômicas/grotescas para descrever ações sobrenaturais (sugar energia/sorte), gerando humor imediato sem precisar de gíria forçada.
- exemplos: https://www.youtube.com/watch?v=WAv-3WVeAu0 seg 33.5
- ids: e8640a55

### 12. [visual] Uso de balões de fala (speech bubbles)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Inserir balões de fala minimalistas quando houver diálogos rápidos entre dois personagens, facilitando a leitura e o entendimento da cena.
- por que é novo: Ajuda a identificar quem está falando em cenas com múltiplos personagens, mantendo a estética de 'webtoon' ou quadrinho.
- exemplos: https://www.youtube.com/watch?v=WAv-3WVeAu0 seg 70.6
- ids: 8079bb39

### 13. [visual] Uso de 'cabeçalho' fixo com avatar e título
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Criar um template de topo fixo para nossos vídeos de cortes, mantendo o branding do canal sempre visível e o título do vídeo (com emoji) logo abaixo, facilitando a retenção.
- por que é novo: O vídeo mantém um cabeçalho constante no topo (avatar + nome + título com emoji) que dá identidade imediata e contexto sem ocupar espaço na área de segurança inferior.
- exemplos: https://www.youtube.com/watch?v=ofpQVfTcKaI seg 3.0 (trecho ebb2d613.mp4)
- ids: ebb2d613

### 14. [efeito] Uso de molduras/caixas vermelhas com bordas grossas estilo 'alerta de vazamento' (ex: 'VÍDEO VAZADO') em destaque sobre a imagem de arquivo.
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Adicionar um overlay de caixa vermelha chanfrada com texto em destaque branco/preto para marcar momentos de revelação ou fofoca técnica.
- por que é novo: Diferente de retângulos comuns, a borda vermelha vibrante levemente inclinada cria forte sensação de urgência e conteúdo exclusivo.
- exemplos: https://www.youtube.com/watch?v=qJM7FPbFmgc seg 13.2 (trecho 3108c7e0.mp4)
- ids: 3108c7e0

### 15. [visual] Overlay de mira telescópica (retículo de sniper com aberração cromática)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar um overlay PNG/MP4 transparente com retículo fino preto e vermelho com leve vinheta e distorção óptica para usar em momentos de foco em um personagem ou ameaça.
- por que é novo: Embora tenhamos overlays genéricos de impacto/glitch, não temos um overlay de retículo/mira de precisão (sniper crosshair) com efeito de lente/chromatic aberration para cenas de suspense/alvo.
- exemplos: https://www.youtube.com/watch?v=fAwvE-zZD0A seg 91.0 (trecho 86bb56b3.mp4)
- ids: 86bb56b3

### 16. [visual] Texto de fala/ênfase entre aspas ("FPS ON") com destaque amarelo brilhante
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Quando o roteiro instruir o espectador a digitar um comando, código ou cupom, formatar a palavra-chave com aspas duplas e glow amarelo para destacar a ação exata.
- por que é novo: Uso de aspas explícitas na legenda para denotar comandos/inputs textuais ou termos literais a serem digitados pelo usuário, diferente das legendas comuns de fala direta.
- exemplos: https://www.youtube.com/watch?v=llD7f8LOp-M seg 34.6 (trecho 3d86c41c.mp4)
- ids: 3d86c41c

### 17. [visual] Uso de elementos de interface do jogo (HUD) como parte da narrativa
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Incluir frames reais de menus, barras de carregamento e comandos de console do jogo na edição.
- por que é novo: Integra o espectador ao ambiente do jogo, tornando o vídeo mais imersivo e menos 'editado'.
- exemplos: https://www.youtube.com/watch?v=llD7f8LOp-M seg 34.6 (trecho ae08b740.mp4)
- ids: ae08b740

### 18. [jeito_de_falar] Abertura acolhedora estilo conto medieval ('Senta aqui perto do fogo, meu amigo...')
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Adicionar variações no gerador de roteiro abrindo com metáforas de contação de histórias ('Puxa a cadeira...', 'Senta perto do fogo...') antes de revelar o conflito da cena.
- por que é novo: Nossas intros em intros_voz usam ganchos diretos de choque/pergunta, sem esse convite imersivo e acolhedor de fogueira/história oral.
- exemplos: https://www.youtube.com/watch?v=2Lq7KkHt-6Q seg 0.0 (trecho 5bf979a7.mp3)
- ids: 5bf979a7

### 19. [jeito_de_falar] Bordão de abertura informal provocador: 'E aí seus humanos'
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Usar essa abertura em roteiros onde o protagonista é vilão, demônio, monstro ou entidade sobrenatural ('E aí seus humanos, hoje vamos ver...').
- por que é novo: Nossas intros salvas usam ganchos genéricos ou diretos sobre o prota; essa saudação personificada cria uma persona superior/cômica para o narrador logo no primeiro segundo.
- exemplos: https://www.youtube.com/watch?v=DXqqnQP3omE seg 0.0 (trecho 4eb998f6.mp3)
- ids: 4eb998f6

### 20. [transição] Flash/burn out branco extremo com desfoque de movimento vertical
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Adicionar como preset de transição rápida (3-5 frames) para momentos de quebra dramática de expectativa ou virada de cena cômica/tensa via FFmpeg/blend.
- por que é novo: Quadro 21.7 mostra uma transição de estourar a exposição (whiteout/overexposure wash) acompanhada de motion blur vertical para mudar de cena de forma enérgica, diferente dos nossos cortes ou glitchs convencionais.
- exemplos: https://www.youtube.com/watch?v=DXqqnQP3omE seg 21.0 (trecho 86a8f683.mp4)
- ids: 86a8f683

### 21. [visual] Print de post em rede social comparando anatomia médica real com ferimento de mangá (prova científica/copium)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Em roteiros sobre teorias, ferimentos e sobrevivência de personagens de anime/mangá, montar tela dividida com print de post do X/Reddit com diagrama anatômico/técnico real provando o ponto do fã de forma cômica ou analítica.
- por que é novo: Nosso banco usa memes soltos e overlays visuais genéricos, mas não esse formato de 'comentário/tweet de fã dissecando anatomia real lado a lado com painel do mangá' para ilustrar teorias e copium da comunidade.
- exemplos: https://www.youtube.com/watch?v=noB3lsR seg 16.5 (trecho c254945e.mp4)
- ids: c254945e

### 22. [visual] Medalha dourada estilizada 3D flutuando com fita vermelha sobre recompensa/carro VIP
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar um overlay animado de medalha 3D flutuando e girando suavemente para destacar bônus, drops, conquistas ou benefícios VIP em tutoriais e gameplays.
- por que é novo: Temos emojis de troféu e badges 2D comuns, mas não um asset/overlay 3D renderizado de medalha dourada suspensa para destacar itens premium/recompensas.
- exemplos: https://www.youtube.com/watch?v=FEDwX3uT1U4 seg 33.1
- ids: fcafaf0d

### 23. [visual] Filtro preto e branco para enfatizar momentos dramáticos
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Aplicar efeito de dessaturação total (preto e branco) nos momentos em que a locução fala sobre problemas, prejuízos ou situações negativas.
- por que é novo: Usamos cortes rápidos, mas não alteramos a coloração para mudar o 'mood' do vídeo. O P&B comunica instantaneamente o 'prejuízo' ou 'desespero'.
- exemplos: https://www.youtube.com/watch?v=FEDwX3uT1U4 seg 19.8
- ids: 9b25826c

### 24. [visual] Uso de infográfico simples (pirâmide de hierarquia) integrado à cena
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Criar elementos gráficos simples (como pirâmides, barras de status ou medidores) que aparecem no canto da tela para explicar conceitos complexos sem precisar de narração longa.
- por que é novo: Usamos muito texto, mas não elementos visuais explicativos que ajudam a situar o espectador sobre o sistema de poder do universo do vídeo.
- exemplos: https://www.youtube.com/watch?v=kvSnJnfZIkU seg 29.2 (trecho 8ba90480.mp4)
- ids: 8ba90480

### 25. [jeito_de_falar] Locução em formato de comunicação militar de rádio ('Comando central, atenção...') que depois vira paródia ('força galáctica', 'barbas do Imperador Zurg')
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Usar em roteiros de vídeos que mostram bastidores ou gravações de teatro/cinema, iniciando com jargão militar ficcional ('Atenção base operacional...') e quebrando a expectativa com termos de ficção científica/humor
- por que é novo: Nosso catálogo tem intros de voz e narrações dramáticas ou neutras, mas não temos esse recurso de RPG/teatro cômico onde o narrador finge ser operador de rádio militar espacial reagindo a vídeos curiosos de estúdio/bastidores
- exemplos: https://www.youtube.com/watch?v=cTXGKNfMO6A seg 0.0
- ids: 9eeb6095

### 26. [efeito] Efeito de olhos dourados/brilhantes de raio-X na personagem
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar preset de tracking facial/máscara ocular com brilho dourado (glow/radial shine) para momentos de leitura mental, vidência ou visão sobrenatural.
- por que é novo: Embora tenhamos overlays genéricos de poder/glitch, não temos animação focal de eye-glow/lentes místicas para personagens usando superpoder visual.
- exemplos: https://www.youtube.com/watch?v=OAoFU2VUrMY seg 117.0 (trecho 77542e5a.mp4)
- ids: 77542e5a

### 27. [visual] Mosaico/grid de 6 telas (2x3) com cenas simultâneas de recordação/flashback
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar preset/hyperframe de colagem (6 mini-quadros distribuídos em 2 colunas e 3 linhas) para momentos em que o roteiro fala de saudades, retrospectivas ou múltiplos eventos simultâneos.
- por que é novo: Nossos overlays e hyperframes atuais usam telas únicas com overlays simples ou split screens básicas; não temos layout em grade 2x3 para criar clímax emocional de memórias/saudade.
- exemplos: https://www.youtube.com/watch?v=FizBCtWohHQ seg 48.0 (trecho fbabebf6.mp4)
- ids: fbabebf6

### 28. [visual] Filtro de nitidez/HDR exagerado (estilo 'oil paint')
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Aplicar filtro de 'Unsharp Mask' ou 'Sharpen' elevado combinado com um leve ajuste de 'Vibrance' na exportação final.
- por que é novo: O vídeo usa um pós-processamento que destaca bordas e saturação, dando um aspecto de 'anime realista' que mascara baixa resolução de vídeos baixados.
- exemplos: https://www.youtube.com/watch?v=N1NxrwHlfCM seg 3.8 (trecho 688a41da.mp4)
- ids: 688a41da

### 29. [jeito_de_falar] Ofensas cômicas/ácidas no início e ao longo do roteiro ('jumento', 'incompetente', 'anta', 'Baka')
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Adicionar essa persona ácida e debochada nos roteiros de recap/resumo cômico para criar ganchos mais provocativos logo na primeira frase.
- por que é novo: Embora tenhamos bordões de humor, o texto usa xingamentos cômicos diretos direcionados tanto ao espectador ('Escuta aqui, jumento') quanto aos personagens ('a anta', 'o incompetente', 'Baka'), criando um tom de comédia estilo tsundere/deboche que aumenta a retenção.
- exemplos: https://www.youtube.com/watch?v=DCAAna2CkV0 seg 0.0 (trecho bac1fe9d.mp3)
- ids: bac1fe9d

### 30. [jeito_de_falar] Uso de termos de nicho (Baka, jumento) para criar personalidade
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Incorporar gírias ou termos específicos de animes/cultura geek no roteiro para dar mais 'tempero' e personalidade à narração.
- por que é novo: O narrador usa um vocabulário que mistura agressividade cômica com termos de cultura pop, criando uma voz única que engaja o público jovem.
- exemplos: https://www.youtube.com/watch?v=DCAAna2CkV0 seg 3.8 (trecho a58e2af4.mp3)
- ids: a58e2af4

### 31. [visual] Uso de cenário temático (parede de colagem de revistas)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Usar a ferramenta de IA para gerar um 'background' de colagem de revistas ou pôsteres específicos do nicho do vídeo para os momentos de fala direta.
- por que é novo: Nossos fundos são geralmente gerados por IA ou neutros; o uso de um fundo físico 'poluído' com referências visuais (revistas) aumenta o tempo de retenção (eye candy).
- exemplos: https://www.youtube.com/watch?v=FLwt7xPmfmY seg 29.5 (trecho cc3389f8.mp4)
- ids: cc3389f8

### 32. [visual] Seta indicativa vermelha sólida 2D apontando diretamente para o ponto focal do mistério no início
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar um asset PNG/overlay vetorial de seta vermelha clássica ('red arrow clickbait') com leve pulso/animação para usar nos primeiros 2 segundos de vídeos de curiosidades/mistérios.
- por que é novo: Não temos nos assets/overlays uma seta gráfica minimalista e chamativa ('callout arrow') para reter atenção imediata no primeiro segundo apontando para anomalias ou detalhes curiosos.
- exemplos: https://www.youtube.com/watch?v=CW5kpgHTXlw seg 0.5 (trecho af5eedd4.mp4)
- ids: af5eedd4

### 33. [visual] CTA inferior com gatilho de algoritmo: 'FINALMENTE O ALGORITMO TE TROUXE PRO CANAL CERTO! 🚀 SE INSCREVE'
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar um banner inferior fixo ou animado no terço inferior com texto de validação do algoritmo ('O algoritmo te escolheu / te trouxe pro canal certo') em vídeos de nicho de anime.
- por que é novo: Nossos CTAs atuais (hyperframes/intros) focam em perguntas ou retenção simples; essa chamada usa a validação do algoritmo como gancho de exclusividade e comunidade fixado na barra inferior.
- exemplos: https://www.youtube.com/watch?v=l6IqakMpVaQ seg 2.5 (trecho bb63ed56.mp4)
- ids: bb63ed56

### 34. [visual] Corte transversal em perspectiva (diagrama 3D) revelando camada oculta/subterrânea com partículas caindo
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar um template/motion de 'fatia de terreno/cross-section' para shorts de curiosidades geológicas/científicas para mostrar o que acontece abaixo da superfície.
- por que é novo: Não temos templates ou overlays de corte geológico/fatiamento transversal para visualização explicativa didática (estilo 'cross-section' 3D com partículas decantando).
- exemplos: https://www.youtube.com/watch?v=0Lz9IAGGPfc seg 11.8 (trecho 4b991b04.mp4)
- ids: 4b991b04

### 35. [visual] Legenda centralizada no topo da tela
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Mover o safe area da legenda para o topo quando o vídeo tiver elementos visuais importantes na parte inferior (como o fundo do mar ou pés de personagens).
- por que é novo: Nossas produções focam no terço inferior ou centro. O parceiro coloca no topo para não obstruir a ação principal que acontece no centro/fundo da imagem.
- exemplos: https://www.youtube.com/watch?v=0Lz9IAGGPfc seg 1.3 (trecho f9e5e696.mp4)
- ids: f9e5e696

### 36. [visual] Enquadramento triplo em formato 'pillar/letterbox' dinâmico com faixas superior e inferior borradas/repetidas do vídeo central para adaptar vídeo horizontal de obra ao 9:16
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Adicionar no FFmpeg filtro split/scale+boxblur no fundo para clips horizontais (16:9) que precisem ser adaptados para o feed Shorts sem cortar laterais essenciais.
- por que é novo: Nosso pipeline foca em vídeos verticais nativos ou hiperframes com fundo sólido/gerado; esse efeito de desfoque/espelhamento triplo vertical permite reaproveitar clips horizontais de acervo/curiosidade sem cortes pretos.
- exemplos: https://www.youtube.com/watch?v=WSKFUoKUNlM seg 0.0 (trecho 69a7d6df.mp4)
- ids: 69a7d6df

### 37. [outro] Uso de 'Minha tropa' e 'Sacada de mestre'
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Substituir saudações genéricas por 'Fala minha tropa' no início e usar 'sacada de mestre' antes de explicar o ponto principal do vídeo.
- por que é novo: Cria uma conexão imediata com o público jovem/comunidade (tropa) e autoridade técnica simplificada (sacada de mestre).
- exemplos: https://www.youtube.com/watch?v=WSKFUoKUNlM seg 2.0 (trecho 5f135492.mp4)
- ids: 5f135492

### 38. [visual] Split screen vertical para mostrar reação e ação simultaneamente
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Em momentos de revelação ou confronto, usar um divisor (divider) central e colocar dois vídeos verticais lado a lado.
- por que é novo: Nós usamos cortes FX, mas raramente dividimos a tela para mostrar o culpado e a vítima no mesmo frame, o que aumenta a tensão do clímax.
- exemplos: https://www.youtube.com/watch?v=VnqoVFEnRxc seg 128.3 (trecho 41872821.mp4)
- ids: 41872821

### 39. [outro] Vocabulário de estratificação social específico (almofadinha, herdeiro, clã, patrimônio)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Adotar termos que remetam a status social em vídeos de 'justiça' para reforçar o contraste entre os personagens.
- por que é novo: Cria um arquétipo de vilão mais odiável e específico do que apenas 'cara malvado', gerando mais engajamento nos comentários.
- exemplos: https://www.youtube.com/watch?v=VnqoVFEnRxc seg 22.6 (trecho ae36b207.mp4)
- ids: ae36b207

### 40. [visual] Corte de animação 3D esquemática em fundo verde demonstrando o detalhe mecânico/físico da ação (mão deslizando no cano)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Em vídeos explicativos ou de curiosidades ('o truque por trás de...'), intercalar um clipe curto de render 3D/técnico ilustrando o ponto exato da explicação física ou anatômica.
- por que é novo: Nosso pipeline usa overlays 2D, memes e recortes de anime/filme, mas não insere micro-explicações técnicas com animação 3D/CGI close-up sobre fundo plano limpo para explicar mecânicas ou truques.
- exemplos: https://www.youtube.com/watch?v=RDNZWXQbfL0 seg 27.0 (trecho e5b163cc.mp4)
- ids: e5b163cc

(+ 249 grupo(s) mais fracos: vistos em 1 vídeo só; ficam no acervo.jsonl)
