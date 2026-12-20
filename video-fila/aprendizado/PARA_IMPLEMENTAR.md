# Aprendizado com os parceiros — PARA IMPLEMENTAR (refeito a cada rodada; não editar à mão)

Atualizado 20/12/2026 19:37. Gerado por D:\video-fila\aprendizado.py.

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

## A. Aprovados (pela dona ou sozinho: os melhores de cada dia, nota >= 7) (5)

### 1. [visual] Legenda de nome de personagem com tarja preta e borda amarela
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar template de introdução de personagem com caixa de texto inferior esquerda com fundo preto semi-transparente e texto amarelo em fonte grossa.
- por que é novo: Uso de estilo de identificação de personagem com fundo escuro e tipografia destacada em amarelo que ainda não utilizamos dessa forma.
- exemplos: https://www.youtube.com/watch?v=pc7w9kJEczw seg 153.0 (trecho 2bd8e058.mp4)
- ids: 2bd8e058

### 2. [efeito] Efeito de impacto em velocidade com riscos brancos dinâmicos (speed lines)
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Adicionar overlay de speed lines brancas em momentos de virada de cena ou ação rápida para aumentar o dinamismo.
- por que é novo: Linhas de velocidade agressivas em estilo mangá cobrindo o primeiro plano durante uma ação brusca.
- exemplos: https://www.youtube.com/watch?v=pc7w9kJEczw seg 765.0 (trecho a6bebedf.mp4)
- ids: a6bebedf

### 3. [piada] Inserção de mascote/animal inusitado (gato da sorte) mexendo no celular em meio a escombros
- visto em 1 vídeo(s) · nota máx. 9 · modelos: claude-sonnet
- como aplicar: Usar nosso mascote em situações non-sequitur e cômicas contrastando com a seriedade da cena principal.
- por que é novo: Contraste cômico de um Maneki-neko (gato da sorte) relaxado com smartphone no meio de um cenário destruído.
- exemplos: https://www.youtube.com/watch?v=pc7w9kJEczw seg 1376.9 (trecho eb2213b2.mp3)
- ids: eb2213b2

### 4. [visual] Corte dinâmico de close-ups de reações faciais extremas e exageradas de anime (choro, tédio, choque, vergonha)
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Utilizar sequências de cortes rápidos entre diferentes reações faciais extremas do nosso banco de imagens/mascote para enfatizar momentos de comédia ou drama sem precisar de fala.
- por que é novo: Foca em transições rápidas de micro-expressões dramáticas sem narração verbal, usando apenas a linguagem corporal e facial do anime.
- exemplos: https://www.youtube.com/watch?v=EvaDGJrjKkY seg 9.7 (trecho 2c267450.mp4)
- ids: 2c267450

### 5. [efeito] Transição de conflito mental (fundo cósmico/estelar com dois personagens de costas)
- visto em 1 vídeo(s) · nota máx. 9 · modelos: gemini
- como aplicar: Criar um template de fundo cósmico animado para transições onde há mal-entendido ou distanciamento entre os personagens nas histórias.
- por que é novo: Representação visual clássica de distanciamento psicológico ou DR (discussão de relacionamento) com fundo de galáxia estilizada.
- exemplos: https://www.youtube.com/watch?v=EvaDGJrjKkY seg 68.1 (trecho 4087dfbc.mp4)
- ids: 4087dfbc

## B. Candidatos (sem resposta em 24 h): 483 grupo(s), os 40 mais fortes

### 1. [visual] Split-screen triplo vertical no gancho inicial com podcast e reação do apresentador
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Em vídeos de react ou desmistificação de declarações em podcasts, posicionar dois cortes lado a lado na metade superior (540x960 cada) e o apresentador na metade inferior (1080x960).
- por que é novo: Usamos split-screen duplo ou tela cheia com overlay/PIp, mas não a composição de duas câmeras no topo divididas lado a lado e o apresentador ocupando a metade inferior completa no gancho.
- exemplos: https://www.youtube.com/watch?v=dtlUNhLB1AU seg 0.0 (trecho 6ca3b15f.mp4)
- ids: 6ca3b15f

### 2. [visual] Split-screen com corte rápido inicial de podcast para gancho de curiosidade
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Usar trechos curtos de podcast em tela dividida nos primeiros segundos de vídeos de desmistificação.
- por que é novo: Mostra fontes externas de entrevistas gerando autoridade e debate antes de entrar no assunto.
- exemplos: https://www.youtube.com/watch?v=dtlUNhLB1AU seg 3.8 (trecho e78beb7b.mp4)
- ids: e78beb7b

### 3. [visual] Exibição de artigos de notícias reais (Reuters, Quartz) com recorte em papel/fundo simulando leitura de matéria impressa ou digital na íntegra.
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Inserir recortes reais de jornais ou sites de notícias internacionais com efeito de zoom suave e destaque em texto azul para reforçar autoridade em vídeos informativos.
- por que é novo: Apresenta capturas de tela estilizadas de manchetes e parágrafos de grandes portais de notícias de forma limpa e centralizada.
- exemplos: https://www.youtube.com/watch?v=tm seg 8.9 (trecho 6b6c313d.mp4)
- ids: 6b6c313d

### 4. [visual] Uso de tags coloridas (verde com joinha e vermelha com dedão para baixo) para contrastar Fatos e Boatos sobre a Reforma Tributária.
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Inserir selos dinâmicos de 'Fato' ou 'Boato' com emojis flutuantes de aprovação/desaprovação ao lado de afirmações polêmicas.
- por que é novo: Diferencia claramente a categoria da desinformação versus verdade com ícones interativos flutuantes.
- exemplos: https://www.youtube.com/watch?v=jGVnIJxkcSo seg 10.6 (trecho 1871cdb6.mp4)
- ids: 1871cdb6

### 5. [visual] Corte transversal do solo 3D revelando sistema radicular e camadas de terra
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Usar animações/renderizações em corte transversal 3D quando explicarmos curiosidades de engenharia, natureza, construção ou biologia para prender retenção.
- por que é novo: Mostra a dinâmica subterrânea (raízes absorvendo e retendo erosão) através de uma fatia geológica 3D em perspectiva isométrica/oblíqua, recurso visual técnico e hipnótico que não temos em nossos assets.
- exemplos: https://www.youtube.com/watch?v=e2H-sIWaqbU seg 35.6 (trecho 877c0be9.mp4)
- ids: 877c0be9

### 6. [visual] Uso de moldura/card centralizado em miniatura sobre fundo desfocado desfocado do próprio anime
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Aplicar em clipes de destaque para focar a atenção do espectador em falas importantes.
- por que é novo: Cria um efeito de enquadramento estilo picture-in-picture dinâmico flutuando no meio de planos de fundo em zoom/blur vertical.
- exemplos: https://www.youtube.com/watch?v=6CfVaYeVu1E seg 26.8 (trecho 534c3d45.mp4)
- ids: 534c3d45

### 7. [visual] Transição de cena mostrando a preparação gastronômica do peixe fisgado (filé e frigideira)
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Inserir b-roll rápido de culinária/preparo ao falar sobre o consumo ou sabor do peixe no final dos roteiros de pesca.
- por que é novo: Fecha o ciclo da narrativa de pesca mostrando o aproveitamento culinário da espécie.
- exemplos: https://www.youtube.com/watch?v=F1ih-UH87TQ seg 32.2 (trecho 8f966a0e.mp4)
- ids: 8f966a0e

### 8. [efeito] Lente de aumento circular destacando detalhe no chão/cenário
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Criar um template/efeito de lupa/zoom circular no centro da tela para evidenciar 'easter eggs', pistas ou criaturas camufladas em cortes de curiosidades/mistério.
- por que é novo: Apresenta uma lupa esférica com bordas esfumaçadas que foca e amplia um ponto de interesse sem cortar o contexto periférico do vídeo.
- exemplos: https://www.youtube.com/watch?v=Hf6LYV-wIEU seg 26.4 (trecho 1a974096.mp4)
- ids: 1a974096

### 9. [visual] Efeito de zoom circular estilo luneta/binóculo destacando o objeto de interesse na cena
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Usar uma máscara de corte circular com borda esfumaçada e leve efeito de lente sobre os clipes principais para destacar o assunto central.
- por que é novo: Foca a atenção do espectador em detalhes específicos no cenário com um design de máscara circular clássico que não temos mapeado exatamente nesse formato.
- exemplos: https://www.youtube.com/watch?v=Hf6LYV-wIEU seg 8.8 (trecho 8674d06d.mp4)
- ids: 8674d06d

### 10. [outro] Estrutura de gancho 'Por que [sujeito] fez [ação inusitada]?' com payoff gastronômico imediato no segundo 1
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Iniciar vídeos no formato 'gancho invertido': abrir com o prato/resultado pronto nos primeiros 2s com a pergunta retórica e em seguida cortar pro início da ação
- por que é novo: Mostra o resultado final pronto e apetitoso no primeiro frame antes de rebobinar para a jornada de pesca/cozinha
- exemplos: https://www.youtube.com/watch?v=TltsQH256W4 seg 0.0 (trecho 97eeb6da.mp4)
- ids: 97eeb6da

### 11. [visual] Uso de aula técnica complexa de exatas como plano de fundo para narrativa humorística.
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Utilizar vídeos de palestras ou aulas avançadas reais como fundo visual para prender a atenção com contraste cômico.
- por que é novo: Contraste forte entre o visual hiper-técnico (lousa cheia de cálculos de geometria/engenharia) e uma história/piada informal do cotidiano.
- exemplos: https://www.youtube.com/watch?v=PuPjI seg 2.5 (trecho 9b9eb4f1.mp4)
- ids: 9b9eb4f1

### 12. [efeito] Lente de aumento/zoom esférico tipo raio-X mostrando anatomia interna
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Criar uma máscara circular animada com borda difusa e leve refração que revela a camada interna/órgãos de um personagem ou objeto quando o roteiro explicar funcionamento interno
- por que é novo: Não temos efeito de lupa esférica semitransparente com recorte de camada interna (anatomia/órgãos/mecanismo interno) aplicada sobre o modelo 3D em movimento
- exemplos: https://www.youtube.com/watch?v=wyR18FmRm84 seg 7.6 (trecho cee8138a.mp4)
- ids: cee8138a

### 13. [jeito_de_falar] Hook em fofoca íntima e direta ('Amiga, você não sabe da maior!')
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Adicionar variações de hooks no roteiro com 'Amiga, você não sabe...' ou 'Gente, cês não tão entendendo...' para shorts de resumo cómico
- por que é novo: Nossas intros costumam ser narrativas ou ganchos impessoais; abrir simulando confidência/fofoca direta entre amigas prende retenção imediata em vídeos de anime/comédia
- exemplos: https://www.youtube.com/watch?v=fyQTRywBafk seg 0.0 (trecho 5ea9d470.mp3)
- ids: 5ea9d470

### 14. [visual] Texto fixo de reflexao/motivacional na parte superior e inferior com fonte amarela estilo serifada sobre barras pretas
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Criar um template de layout com faixas pretas em cima e embaixo contendo frases de impacto em fonte amarela com serifas para videos de reflexao
- por que é novo: Usa moldura preta minimalista superior e inferior estilo Reels motivacional classico que nao temos padronizado em nossa biblioteca de legendas
- exemplos: https://www.youtube.com/watch?v=lctBH15WuGY seg 0.0 (trecho 2c732518.mp4)
- ids: 2c732518

### 15. [outro] Revelação reversa: plano fechado em detalhe misterioso seguido de zoom out/afastamento para revelar o contexto gigante
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Em roteiros de mistério/curiosidades, abrir os primeiros 15s gravando em macro o objeto estranho e só no meio/fim abrir a câmera revelando que está dentro de uma árvore enorme.
- por que é novo: Nossos cortes costumam começar pelo plano aberto ou contexto geral e depois dar zoom; aqui a ordem é invertida, gerando curiosidade sobre onde o objeto misterioso está cravado.
- exemplos: https://www.youtube.com/watch?v=S1B9qKMdNy0 seg 1.6 (trecho 58194f88.mp4)
- ids: 58194f88

### 16. [visual] Texto fixo centralizado e em caixa alta na tela 'what the heck is this???' durante todo o início do vídeo para reter atenção.
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Usar texto centralizado em fonte Impact/Montserrat-Black com fundo semitransparente no topo/meio da tela no início de vídeos misteriosos.
- por que é novo: Mantém uma pergunta instigante na tela fixada em caixa alta estilo legenda viral de TikTok para curiosidade instantânea.
- exemplos: https://www.youtube.com/watch?v=S1B9qKMdNy0 seg 0.0 (trecho ec275e51.mp4)
- ids: ec275e51

### 17. [visual] Cena de encerramento em lineup cinematográfico reunindo todos os itens/personagens citados em pose de encarada
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Em vídeos de lista/top 5 (personagens, criaturas, itens), gerar uma imagem final gerada por IA agrupando os 5 elementos juntos encarando a tela para fixar a retenção e abrir a pergunta nos comentários.
- por que é novo: Em vez de apenas colocar um texto de CTA final ou mascote, o vídeo compõe um quadro cinematográfico com os 5 peixes citados olhando para a câmera no fundo do rio com o texto 'AGORA ME CONTA'.
- exemplos: https://www.youtube.com/watch?v=SDvVwZbXoPU seg 59.0 (trecho 2fa472e4.mp4)
- ids: 2fa472e4

### 18. [jeito_de_falar] Abertura conversacional e direta chamando audiência ('Saca só, meu povo:') em tom de fofoca/relato em primeira pessoa
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Adicionar nos prompts de roteiro da IA a opção de roteiro POV/personagem ('Eu fiz isso...', 'Meu pai...'), gerando maior engajamento e retenção imediata em clipes de séries de drama/resgate.
- por que é novo: Nossas intros em intros_voz são hooks padronizados de suspense/pergunta. Esse formato finge que o narrador é a própria personagem do clipe contando o drama familiar ('meu pai corre pra tentar me salvar').
- exemplos: https://www.youtube.com/watch?v= seg 0.0 (trecho 1593ef6c.mp3)
- ids: 1593ef6c

### 19. [jeito_de_falar] Gancho reflexivo de abertura em formato de enigma ('Por que uma garota cortaria o próprio cabelo...')
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Em roteiros dramáticos, iniciar narrando a ação mais chocante do clímax em forma de pergunta 'Por que fulano faria X?' antes de contextualizar a história.
- por que é novo: Foca a atenção imediatamente em uma ação bizarra/extrema que acontece no clímax do vídeo, gerando alta retenção inicial.
- exemplos: https://www.youtube.com/watch?v=Th2v0WC6KD4 seg 0.0 (trecho 3a4c9173.mp3)
- ids: 3a4c9173

### 20. [visual] Cartas com ícones de raio-X de mãos (pedra, papel, tesoura) flutuando no espaço com fundo cósmico estrelado
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Criar overlays PNG com cartas pretas e mãos estilizadas em neon azul/rosa para vídeos de apostas ou jogos mentais.
- por que é novo: Uso de gráficos customizados em formato de cartas de baralho com overlay de esqueleto/mão estilo anime de apostas (Kaiji)
- exemplos: https://www.youtube.com/watch?v=NUK4YwordO8 seg 537.9 (trecho 3299f1c9.mp4)
- ids: 3299f1c9

### 21. [visual] Efeito de desfoque/borrão de velocidade horizontal (motion blur/speed lines estilo anime) aplicado em tomada de corrida (imagem 6)
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Aplicar filtro de motion blur direcional horizontal com aumento de contraste em cenas de fuga ou correria rápida nos shorts.
- por que é novo: Dá uma sensação extrema de velocidade e desespero que não temos nas nossas cenas de transição padrão.
- exemplos: https://www.youtube.com/watch?v=uktkv16b4CI seg 1106.7 (trecho d1531af0.mp4)
- ids: d1531af0

### 22. [visual] Screenshot de post de rede social (Twitter/X) com avatar, nome de usuário, verificado e texto formatado ocupando o frame central
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Importar tweets ou posts de figuras públicas/especialistas relevantes como imagem estática de fundo ou elemento central com zoom sutil para introduzir o tema.
- por que é novo: Apresenta um post real impresso na tela como gancho visual principal para prender a atenção com autoridade e credibilidade.
- exemplos: https://www.youtube.com/watch?v=mi8WVMnQTqc seg 0.3 (trecho cc06835a.mp4)
- ids: cc06835a

### 23. [visual] Uso de bonecos silhueta personalizados com ícones internos dinâmicos (ampulheta, balança, símbolos de poder) representando o estado interno dos personagens
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Criar templates de silhuetas em vetor SVG com slots centrais para ícones/emojis temáticos para explicar conceitos abstratos
- por que é novo: Mostra visualmente o 'status' ou poder atual do personagem de forma esquemática e limpa sem poluir a cena
- exemplos: https://www.youtube.com/watch?v=OddvFXKD seg 355.3 (trecho a2a060a4.mp4)
- ids: a2a060a4

### 24. [visual] Representação de memórias ou futuros alternativos como um rolo de filme/tiras de película fotográfica flutuando
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Usar molduras de tira de filme horizontal com miniaturas de cenas ao abordar viagens no tempo ou flashbacks em massa.
- por que é novo: Usa a metáfora visual clássica de rolo de filme para mostrar visão de múltiplos momentos futuros ou memórias acessadas simultaneamente.
- exemplos: https://www.youtube.com/watch?v=OddvFXKD seg 592.1 (trecho c52ff6cb.mp4)
- ids: c52ff6cb

### 25. [visual] Janela circular ornamentada com moldura clássica/antiga no canto superior exibindo a figura da 'Entidade/Criadora' (Ancestral Ymir) observando os eventos
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Colocar um avatar/mascote em um medalhão circular ornamentado no canto da tela comentando os acontecimentos como se assistisse de camarote.
- por que é novo: Isola um observador onisciente em um selo circular estilizado no canto da tela, simulando uma 'câmera de segurança divina' ou espectadora da história.
- exemplos: https://www.youtube.com/watch?v=OddvFXKD seg 1539.6 (trecho efdd18d4.mp4)
- ids: efdd18d4

### 26. [visual] Partículas brilhantes flutuantes (fireflies/embers) sobrepostas por todo o vídeo
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Sobrepor um efeito de partículas brilhantes translúcidas em looping em toda a track de vídeo principal.
- por que é novo: Adiciona uma camada visual atmosférica contínua de partículas luminosas subindo, aumentando o valor de produção e dinamismo visual de cenas estáticas ou geradas por IA.
- exemplos: https://www.youtube.com/watch?v=-gUtUW2woXo seg 87.2 (trecho fa80ab88.mp4)
- ids: fa80ab88

### 27. [visual] Texto acadêmico em inglês com trechos destacados em marca-texto rosa vivo
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Inserir prints de páginas de teses ou artigos com sobreposição de efeito de marca-texto rosa transparente nas frases-chave.
- por que é novo: Não utilizamos captura de artigo/ensaio real com marcações em destaque fluorescente para dar tom analítico.
- exemplos: https://www.youtube.com/watch?v=ct6Yu61rlJw seg 430.2 (trecho dabcda7e.mp4)
- ids: dabcda7e

### 28. [visual] Estilo estético de anime cyberpunk high-end (Cyberpunk: Edgerunners) para transições ou cenas de fundo de alta qualidade visual.
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Incorporar clipes de referência estética similar nos lotes de fillers e clipes conceituais para introduções de vídeos sobre tecnologia e futurismo.
- por que é novo: Utiliza cenas completas em estilo de animação profissional de alta fluidez com paleta neon estilizada que não possuímos no acervo atual.
- exemplos: https://www.youtube.com/watch?v=5SBWbgbGlFI seg 105.6 (trecho 60c22074.mp4)
- ids: 60c22074

### 29. [efeito] Ícone gráfico de raiva/fogo colado na cabeça do personagem (anime style)
- visto em 1 vídeo(s) · nota máx. 7.5 · modelos: claude-sonnet
- como aplicar: Criar overlays gráficos estilo mangá/anime (veia saltada, fogo de raiva, gota de suor na cabeça) e aplicar em reações dos personagens em momentos de choque ou tensão.
- por que é novo: Usa um sticker 2D animado de fogo e veia de raiva rastreado sutilmente no cabelo da personagem para pontuar irritação cômica/dramática, recurso comum em doramas/animes que não temos catalogado.
- exemplos: https://www.youtube.com/watch?v=d2apjZs70bA seg 115.0 (trecho d3eb4fbd.mp4)
- ids: d3eb4fbd

### 30. [visual] Círculo vermelho de destaque pontual para direcionar o foco visual a um detalhe sutil
- visto em 1 vídeo(s) · nota máx. 7.5 · modelos: claude-sonnet
- como aplicar: Criar preset gráfico de círculo vermelho traçado (com leve pulso ou animação de desenho) no ffmpeg/editor para apontar detalhes cruciais ou reações sutis nos vídeos.
- por que é novo: Temos setas e bordões gráficos, mas não um overlay simples de círculo de destaque vermelho ('red circle hook/focus') para marcar um detalhe específico da cena em movimento.
- exemplos: https://www.youtube.com/watch?v=DfN8yuMyCCY seg 12.0 (trecho 6cab14d5.mp4)
- ids: 6cab14d5

### 31. [visual] Rótulo de personagem com seta apontando para a cabeça em neon brilhante ('YAMAL', 'NICKI', 'GIRLFRIEND')
- visto em 1 vídeo(s) · nota máx. 7.5 · modelos: claude-sonnet
- como aplicar: Criar templates de callout overlay com setas neon e rótulos de nomes para situar instantaneamente os personagens em vídeos com várias pessoas em cena.
- por que é novo: Identifica visualmente e rastreia quem é quem no vídeo de fofoca/notícia rápida com texto estilizado + seta triangular integrada apontando diretamente para o topo da cabeça.
- exemplos: https://www.youtube.com/watch?v=8SG4jy58RyA seg 1.1 (trecho 0aa6e060.mp4)
- ids: 0aa6e060

### 32. [efeito] Zoom rápido (punch-in) acompanhado de efeito de brilho (glitter/sparkle) no canto superior
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Adicionar o overlay 'magic_sparkle' exatamente no frame onde ocorre o zoom de impacto em momentos de descoberta ou truques.
- por que é novo: Usamos zooms, mas não combinamos com o elemento visual de 'brilho' para enfatizar momentos de revelação ou 'sacadas' inteligentes.
- exemplos: https://www.youtube.com/watch?v=MfAQkNeypDQ seg 3.7 (trecho ef9b9ddc.mp4)
- ids: ef9b9ddc

### 33. [visual] Palavras-chave isoladas em cards (IMPROVISARAM 9.9s, JANGADA 9.9s, ÁGUA 23s, PRÉDIO 36.2s)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Em momentos-chave da narrativa, pausar a legenda corrida e mostrar um card com a palavra central (substantivo ou verbo importante) em destaque, como flash card. Reforça conceitos e adiciona ritmo visual
- por que é novo: Vocês destacam palavras na legenda corrida, mas não vejo cards isolados com uma palavra-chave sozinha ocupando destaque
- exemplos: https://www.youtube.com/watch?v=l9EneN3osGs seg 9.9 (trecho 9299b2bd.mp4)
- ids: 9299b2bd

### 34. [visual] Zoom dramático em personagem chibi isolada em fundo escuro/vazio aos 20.7s
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Quando narrar momento de reflexão/pensamento do personagem, fazer cut para fundo preto ou escuro com apenas o personagem em destaque. Usar mascote_mov em fundo escuro quando adequado ao contexto emocional
- por que é novo: Não temos transição para fundo completamente escuro com personagem isolada. Nossos fundos são sempre cenários de anime ou fillers gerados
- exemplos: https://www.youtube.com/watch?v=njMk9HkANtA seg 20.7 (trecho a7534b68.mp4)
- ids: a7534b68

### 35. [visual] Gradiente de cor cinematográfico aplicado sobre toda a imagem (amarelo-esverdeado para prisão, azul para advogado)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Adicionar layer de ajuste de cor com overlay de gradiente sutil ou LUT cinematográfico. Para tensão: tons quentes dessaturados. Para alívio/esperança: tons frios. Para suspense: verde-azulado. Aplicar em 20-40% de opacidade.
- por que é novo: Vocês têm overlays e efeitos, mas não aplicam correção de cor/grading consistente para criar mood. Este vídeo usa tons quentes/sufocantes (amarelo-verde) na prisão e azul frio para cenas externas/autoridade.
- exemplos: https://www.youtube.com/watch?v=3m51S-mqsvI seg 0 (trecho b4b3f17c.mp4)
- ids: b4b3f17c

### 36. [visual] Texto em chinês com estilo neon/holográfico em tela de tablet
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar overlay de tablet/celular holográfico com texto que brilha em ciano/azul neon para momentos de revelação ou informação importante
- por que é novo: Usamos texto na tela mas não com efeito holográfico/neon em dispositivos dentro da cena anime
- exemplos: https://www.youtube.com/watch?v=A72DXdSi0cY seg 1576.1 (trecho 1a1977ac.mp4)
- ids: 1a1977ac

### 37. [visual] Efeito de 'câmera de segurança' (scanlines e leve distorção)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Aplicar um filtro de 'CCTV' ou 'Security Camera' sobre cenas de ação ou momentos de revelação para dar um tom de mistério.
- por que é novo: Adiciona uma camada de realismo e tensão à narrativa, simulando um ponto de vista externo, o que ajuda a variar a estética visual do vídeo.
- exemplos: https://www.youtube.com/watch?v=A72DXdSi0cY seg 1333.6 (trecho bf4ec878.mp4)
- ids: bf4ec878

### 38. [visual] Close-up macro detalhado em elemento de arma com raios/energia elétrica sobreposta
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Usar clipes B-roll macro de armas ou itens mágicos com efeitos de raio elétrico customizados nas cenas de ação intensa.
- por que é novo: Foca em detalhes técnicos/armamento com efeito visual de energia que não temos integrado nos clipes padrão.
- exemplos: https://www.youtube.com/watch?v=fjYFUZwwYiE seg 353.6 (trecho f943ba00.mp4)
- ids: f943ba00

### 39. [visual] Bordas desfocadas laterais (vignette escurecido) mantidas durante todo o vídeo
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Adicionar como overlay fixo em todos os vídeos, escurecendo/desfocando as laterais em 20-30% para dar profundidade ao conteúdo central do manhwa/webtoon.
- por que é novo: Vocês têm vários overlays e efeitos, mas não vi um vignette lateral permanente na lista de overlays. Isso cria profundidade e foco no centro mantendo o formato vertical.
- exemplos: https://www.youtube.com/watch?v=97bBeHddKJI seg 0 (trecho f6ab53e1.mp4)
- ids: f6ab53e1

### 40. [visual] Símbolos de onomatopeia flutuantes grandes (ドォ no frame 8458.4)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar pack de onomatopeias em estilo asiático (ドォ, バン, etc) para usar em momentos de impacto, surpresa ou ação em vídeos de manhwa/webtoon.
- por que é novo: Vocês têm texto na tela e emojis, mas não vi onomatopeias estilizadas orientais (katakana/kanji) como elemento visual. É característico de manhwa/manga.
- exemplos: https://www.youtube.com/watch?v=97bBeHddKJI seg 8458.4 (trecho e1260b68.mp4)
- ids: e1260b68

(+ 443 grupo(s) mais fracos: vistos em 1 vídeo só; ficam no acervo.jsonl)
