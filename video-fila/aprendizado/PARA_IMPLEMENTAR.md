# Aprendizado com os parceiros — PARA IMPLEMENTAR (refeito a cada rodada; não editar à mão)

Atualizado 26/12/2026 07:43. Gerado por D:\video-fila\aprendizado.py.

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

## B. Candidatos (sem resposta em 24 h): 402 grupo(s), os 40 mais fortes

### 1. [jeito_de_falar] Uso de 'meu amor' como interjeição no meio da narração
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Inserir 'meu amor', 'meu bem', 'meu anjo' em momentos de contraste ou ironia na narração, especialmente quando contando algo surpreendente ou absurdo
- por que é novo: Não temos esse tipo de tratamento carinhoso/irônico inserido naturalmente na narração. É diferente de gírias - é um jeito mais pessoal e próximo de falar
- exemplos: https://www.youtube.com/watch?v=hWvBvihSBBI seg 13.0 (trecho 45ba1f30.mp3)
- ids: 45ba1f30

### 2. [som] Uso de trilha sonora que muda conforme o tom da história
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Sincronizar a trilha sonora com as viradas do roteiro, usando cortes secos na música para enfatizar momentos de impacto.
- por que é novo: A trilha acompanha a mudança de humor (do engraçado ao emocionante), reforçando a mensagem de cada cena.
- exemplos: https://www.youtube.com/watch?v=hWvBvihSBBI seg 1.9 (trecho fb5c7241.mp3)
- ids: fb5c7241

### 3. [visual] Filtro preto e branco com destaque em vermelho (color grading seletivo)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Usar em momentos de flashback ou memórias emocionais, aplicando dessaturação total exceto em elementos-chave (sangue, objetos importantes)
- por que é novo: Não temos esse estilo de color grading dramático com cores seletivas na nossa biblioteca de overlays
- exemplos: https://www.youtube.com/watch?v=lm seg 15.6 (trecho e2da3e87.mp4)
- ids: e2da3e87

### 4. [visual] Texto de apresentação de personagem no quadro (nome do personagem em legenda estilizada)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar overlay de texto que apresenta o nome do personagem quando ele aparece pela primeira vez ou em momentos-chave. Usar fonte bold com contorno, posicionado na parte inferior do personagem. Aplicar em vídeos com múltiplos personagens para o público acompanhar melhor.
- por que é novo: Não temos legendas que identificam/apresentam personagens específicos do anime durante a narração. Nossos overlays são de contexto geral (fx_anger, fx_comment, etc), não de identificação de personagem.
- exemplos: https://www.youtube.com/watch?v=ksY2B2DuMrM seg 3.5 (trecho eefa94f2.mp4)
- ids: eefa94f2

### 5. [visual] Grading cinematográfico pesado com verde/azul dessaturado
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Para vídeos de anime/manhwa históricos ou dramáticos, aplicar LUT cinematográfica de época. Eleva percepção de qualidade de produção e diferencia do padrão RGB saturado que usamos
- por que é novo: Correção de cor profissional estilo filme histórico/drama coreano (tons frios esverdeados nas cenas externas, âmbar escuro nas internas) - não é simples filtro, é grading técnico
- exemplos: https://www.youtube.com/watch?v=EFKx seg 14.0 (trecho 889537ff.mp4)
- ids: 889537ff

### 6. [outro] Uso de cenas cinematográficas de cinebiografias como B-Roll
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Ao contar histórias de personalidades, buscar cenas de filmes biográficos (biopics) para intercalar com fatos reais, melhorando a estética do Short.
- por que é novo: Em vez de usar apenas imagens reais (que podem ter qualidade baixa), o vídeo usa cenas de filmes (Pelé: O Nascimento de uma Lenda) para ilustrar a história com alta qualidade visual.
- exemplos: https://www.youtube.com/watch?v=bkJ1AkPVDdk seg 8.1 (trecho 1d5a8e3e.mp4)
- ids: 1d5a8e3e

### 7. [jeito_de_falar] Apelidos depreciativos recorrentes: 'pequeno gênio', 'lesado', 'amadora', 'novata' aplicados aos personagens
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar apelidos irônicos para personagens baseados em suas ações durante o vídeo (ex: 'nosso estrategista', 'a expert', 'o corajoso')
- por que é novo: Usamos descrições neutras. Esses apelidos irônicos criam voz narrativa mais opinativa e divertida, humanizam a narração
- exemplos: https://www.youtube.com/watch?v=5q5EvV0mQpM seg 15 (trecho 9ad90965.mp3)
- ids: 9ad90965

### 8. [visual] Cristal luminoso com efeito prisma iridescente/arco-íris
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Usar quando aparecer itens raros, artefatos mágicos, momentos de revelação de poder especial. Adicionar como overlay com brilho nas bordas para destacar objetos importantes
- por que é novo: Vocês têm vários efeitos de luz (fx_bokeh, fx_hearts, magic_sparkle) mas não têm esse efeito específico de cristal com refração arco-íris que dá sensação de item raro/místico
- exemplos: https://www.youtube.com/watch?v=zBc3SQBWSdA seg 1686.1 (trecho d4e4944d.mp4)
- ids: d4e4944d

### 9. [visual] Uso de clipes de filme/produção cinematográfica de alta qualidade como base visual
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar biblioteca de clipes de domínio público ou licenciados de filmes/séries para usar como fundo em narrativas dramáticas. Categorizar por mood: suspense, ação, drama, fantasia. Integrar na pasta 'movie_clips'.
- por que é novo: Usamos fillers gerados por IA e alguns memes, mas não clipes reais de produções cinematográficas como recurso visual principal para storytelling.
- exemplos: https://www.youtube.com/watch?v= seg 7.1 (trecho 5616b485.mp4)
- ids: 5616b485

### 10. [visual] Silhueta dramática com explosão dourada de fundo
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar overlays de silhueta + explosão de luz para momentos de revelação ou transformação de personagem. Combina com seus fx_impact mas com estética mais limpa
- por que é novo: Diferente dos seus fundos de anime gerados. É silhueta pura (sem detalhes) com explosão de luz radiante atrás, criando impacto épico
- exemplos: https://www.youtube.com/watch?v=OD0R2q97wRw seg 210.6 (trecho 6183bab3.mp4)
- ids: 6183bab3

### 11. [visual] Moldura de painel de mangá sobreposta a fundo texturizado
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Em vez de preencher a tela toda com o scan do mangá, centralizar o quadro com um stroke branco e usar um overlay de 'paper texture' ou 'noise' no fundo.
- por que é novo: O vídeo isola quadros do mangá em uma 'janela' centralizada com borda branca, usando um fundo de ruído/textura cinza para evitar distrações e dar profundidade.
- exemplos: https://www.youtube.com/watch?v=OD0R2q97wRw seg 1052.8 (trecho c95d5bb4.mp4)
- ids: c95d5bb4

### 12. [visual] Filtro dessaturado/sépia com grão de filme em cenas dramáticas
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar preset de cor dessaturada + overlay de grão de filme para momentos de tensão/drama. Aplicar em cenas de backstory ou momentos sérios do anime/manhwa
- por que é novo: Não temos filtros de cor vintage/cinema aplicados consistentemente. Usamos cores vibrantes e elétricas, mas não esse estilo sépia/dessaturado com textura de grão que dá aspecto cinematográfico
- exemplos: https://www.youtube.com/watch?v=G3lk2LTYNrA seg 342.7 (trecho d1e04e70.mp4)
- ids: d1e04e70

### 13. [outro] Corte seco (hard cut) sincronizado com mudança de cena dramática
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Eliminar transições entre cenas de ação e usar cortes secos puros, garantindo que a mudança de imagem ocorra exatamente no tempo da batida da trilha sonora.
- por que é novo: O vídeo utiliza cortes secos sem transições suaves, o que mantém o ritmo acelerado e o impacto visual, algo que muitas vezes suavizamos demais com efeitos de transição padrão.
- exemplos: https://www.youtube.com/watch?v=G3lk2LTYNrA seg 1028.1 (trecho 22bac0d0.mp4)
- ids: 22bac0d0

### 14. [visual] Ilustração de anime em tela cheia com frame escurecido nas bordas
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Em vez de sempre usar fillers gerados ou boxes de anime, testar colocar cenas de anime em fullscreen com vignette leve nas bordas. Especialmente útil em tops sobre animes específicos (Jujutsu, Naruto, etc).
- por que é novo: O vídeo usa cenas de anime como fundo principal ocupando toda a tela, com bordas levemente escurecidas (vignette sutil). Não é apenas um recorte ou box, é a cena completa como protagonista.
- exemplos: https://www.youtube.com/watch?v=ivqzOetILVg seg 61.7 (trecho db7f9550.mp4)
- ids: db7f9550

### 15. [visual] Transição para tela completamente branca antes de revelar informação
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Usar whiteout antes de revelar plot twists ou informações chocantes nos resumos de anime/manhwa. Adicionar som de 'reveal' do sfx_extras junto com o fade.
- por que é novo: Uso de fade completo para branco (whiteout) antes de apresentar texto explicativo, diferente dos seus dividers coloridos elétricos. Cria pausa dramática.
- exemplos: https://www.youtube.com/watch?v=sPwbG9fJ9xE seg 1792.9 (trecho 9f392dd5.mp4)
- ids: 9f392dd5

### 16. [visual] Arte estilo blueprint/esquema técnico em sépia
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Usar para explicar planos complexos de vilões, sistemas de magia, ou estruturas de poder em histórias. Criar template de 'blueprint' com filtro sépia + linhas técnicas para overlay em momentos de explicação estratégica.
- por que é novo: Ilustração técnica estilo diagrama antigo (sépia/marrom) mostrando estruturas e figuras de forma esquemática. Vocês não têm esse estilo visual de 'planta técnica'.
- exemplos: https://www.youtube.com/watch?v=sPwbG9fJ9xE seg 2031.9 (trecho 41cf5992.mp4)
- ids: 41cf5992

### 17. [visual] Corte interno revelando estruturas (líquido, gás, ossos) com cores distintas
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Adicionar overlays de 'corte técnico' ou 'visão interna' para explicar mecanismos. Pode ser preset do After Effects ou biblioteca de transições técnicas
- por que é novo: Não temos efeito de 'corte de raio-X' ou visualização de camadas internas sincronizada com narração
- exemplos: https://www.youtube.com/watch?v=GZgVICTMLms seg 4.6 (trecho cce58cfb.mp4)
- ids: cce58cfb

### 18. [outro] Sobreposição de cenas (dissolve) com opacidade variável
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Em edições de momentos de 'relembrar' ou 'mistério', aplicar um efeito de transição 'cross-dissolve' com duração de 0.5s a 1s entre cenas de personagens ou locais.
- por que é novo: Usamos cortes secos ou transições rápidas; o uso de sobreposição lenta cria uma atmosfera mais onírica e narrativa, ideal para momentos de revelação ou flashback.
- exemplos: https://www.youtube.com/watch?v=XQ8HTbN seg 1206.3 (trecho 09f20788.mp4)
- ids: 09f20788

### 19. [visual] Sobreposição de camada vermelha semi-transparente sobre cenas dramáticas
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Adicionar camadas de cor semi-transparentes (vermelho para tensão, azul para tristeza) em momentos emocionais dos vídeos de anime/manhwa para reforçar o clima da cena narrada.
- por que é novo: Nos segundos 857.4, 1169.1, 1325.0 e 1480.9 há uma camada vermelha translúcida sobre as cenas de anime, intensificando o clima tenso/dramático. Não temos esse tipo de overlay de cor atmosférica nos nossos overlays.
- exemplos: https://www.youtube.com/watch?v=9VsGhnMixDg seg 857.4 (trecho 6d7ec63c.mp4)
- ids: 6d7ec63c

### 20. [visual] Overlay de vinheta vermelha pulsante ou fixa para cenas de perigo/morte.
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Aplicar um sólido vermelho com máscara de gradiente radial invertida em cenas de clímax ou violência.
- por que é novo: Intensifica o clima dramático e 'sangrento' de forma visual constante, além de ajudar a evitar o Content ID por alterar a coloração original.
- exemplos: https://www.youtube.com/watch?v=9VsGhnMixDg seg 1013.2 (trecho 7356e4c2.mp4)
- ids: 7356e4c2

### 21. [visual] Gradiente colorido cobrindo metade superior da tela (rosa/azul/roxo) criando separação visual entre narração e imagem real
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Para temas pesados/imagens chocantes, aplicar gradiente translúcido na parte superior (onde fica legenda) para criar buffer psicológico. Cores quentes para conteúdo triste, frias para tenso
- por que é novo: Usa overlay de cor não para destacar elemento específico, mas para criar zona de conforto visual que suaviza conteúdo perturbador. Diferente dos nossos overlays pontuais
- exemplos: https://www.youtube.com/watch?v=NV2yAm9ofwQ seg 0 (trecho 4bdf4ab4.mp4)
- ids: 4bdf4ab4

### 22. [jeito_de_falar] Abertura com 'E aí, meus manos' + 'foco na missão, zero vacilo'
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Testar aberturas com linguagem de quebrada/comunidade seguida de call to action motivacional no início dos vídeos
- por que é novo: Usa saudação jovem urbana ('manos') + expressões de compromisso/determinação ('foco na missão, zero vacilo') que criam conexão imediata
- exemplos: https://www.youtube.com/watch?v=oWVyTj0rq-A seg 0.0 (trecho 7fc6026c.mp3)
- ids: 7fc6026c

### 23. [visual] Legenda com borda amarela/dourada grossa e preenchimento colorido variado
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar variação de legenda com stroke amarelo/dourado (3-4px) e fill com cores variadas (amarelo, verde, azul) conforme emoção da cena. Usar em vídeos de romance/fantasia para dar ar mais 'nobre'.
- por que é novo: Nossas legendas não usam borda dourada grossa com preenchimento colorido. O estilo dá destaque premium e diferencia do padrão branco/amarelo simples que temos.
- exemplos: https://www.youtube.com/watch?v=tAfxqgjorIg seg 4.6 (trecho 17fcb515.mp4)
- ids: 17fcb515

### 24. [jeito_de_falar] Uso de eufemismos modernos para termos pesados ('desviver' em vez de matar).
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Substituir palavras sensíveis por termos da 'cultura TikTok' (ex: 'de base', 'desviver', 'arrasta pra cima' em contextos irônicos).
- por que é novo: Nossa narração é direta; o uso de gírias de internet para suavizar temas pesados ajuda na retenção e evita restrições de plataforma.
- exemplos: https://www.youtube.com/watch?v=tAfxqgjorIg seg 13.9 (trecho 16efcd01.mp3)
- ids: 16efcd01

### 25. [visual] Close extremo em objetos do cotidiano como evidência
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Em histórias de mistério/investigação, usar closes extremos em detalhes (objetos, marcas no corpo, gestos) como 'evidências visuais' que o narrador menciona. Filmar ou buscar stock footage com esse enquadramento fechado e cinematográfico.
- por que é novo: Close cinematográfico na mão mexendo café (segundos 24-31) e no braço mostrando marca de vacina (segundo 38) como 'prova visual' da narrativa. O enquadramento é muito fechado e estético, tratando objetos comuns como pistas de mistério.
- exemplos: https://www.youtube.com/watch?v=53kBEy2GiV4 seg 24 (trecho 0c6ba95e.mp4)
- ids: 0c6ba95e

### 26. [visual] Revelação final com pessoa batendo no vidro por dentro do espelho
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Para finais de histórias de terror com duplicatas/impostores, criar ou buscar footage de pessoa batendo em vidro/espelho de dentro, com efeito de reflexo ou separação. Pode ser overlay ou composição que simule alguém 'preso' em outra dimensão.
- por que é novo: A cena final mostra alguém batendo no vidro pelo lado de dentro (segundos 59-66), criando twist visual onde a 'verdadeira' pessoa está presa. É uma execução física/prática do conceito de doppelganger.
- exemplos: https://www.youtube.com/watch?v=53kBEy2GiV4 seg 59 (trecho 08dd910e.mp4)
- ids: 08dd910e

### 27. [efeito] Objeto (chaves) 'voando' na tela como transição ou elemento de impacto.
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Usar recortes (png) de objetos relevantes à história com animação de movimento rápido cruzando a tela em momentos de virada.
- por que é novo: Usamos transições padrão; esse efeito de 'objeto arremessado' quebra a quarta parede e mantém o espectador atento.
- exemplos: https://www.youtube.com/watch?v=53kBEy2GiV4 seg 38.2 (trecho e2f5b6ec.mp4)
- ids: e2f5b6ec

### 28. [jeito_de_falar] Uso de 'rapaziada' como cumprimento inicial + gírias como 'pira', 'pirralha', 'bicho', 'criançada', 'endiferentão'
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Testar 'Salve rapaziada' ou 'E aí rapaziada' como abertura alternativa. Criar neologismos por fusão de palavras para descrever personagens de forma cômica (ex: 'guerreirofoda', 'magiconcrível').
- por que é novo: 'Rapaziada' é um cumprimento que não usamos. 'Endiferentão' (enviado + diferentão) é neologismo criativo que não temos no repertório.
- exemplos: https://www.youtube.com/watch?v=G1LPGCWrjDY seg 0 (trecho 15e75ea0.mp3)
- ids: 15e75ea0

### 29. [jeito_de_falar] Uso de 'minha gente' + 'babado' no gancho inicial
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Adicionar aos intros_voz como padrão de gancho para vídeos de curiosidades/absurdos: 'Minha gente, olha só que babado...'
- por que é novo: Combinação específica de cumprimento + gíria de fofoca que cria intimidade imediata. Não está nas nossas intros_voz catalogadas
- exemplos: https://www.youtube.com/watch?v=GkTetcMLBZI seg 0
- ids: f7572de8

### 30. [visual] Layout dividido: ranking à esquerda (70%) + bloco de contexto histórico à direita (30%) com datas grandes e texto explicativo
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Usar para vídeos de linha do tempo/história (evolução de animes, cronologia de mangás). O bloco lateral contextualiza cada era enquanto mostra dados.
- por que é novo: Não temos esse split-screen informativo com contexto temporal. Nossos dividers e overlays não fazem essa divisão informativa.
- exemplos: https://www.youtube.com/watch?v=CqoUhwT seg 43.7 (trecho 4a8d20d5.mp4)
- ids: 4a8d20d5

### 31. [jeito_de_falar] Narração em primeira pessoa como testemunha presente
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Em roteiros de ficção científica, mistério ou aventura, posicionar o narrador como observador interno da história. Usar 'eu presenciei', 'eu vi', 'diante dos meus olhos'. Aumenta imersão e urgência, especialmente em hooks iniciais.
- por que é novo: O narrador usa 'eu acompanho', 'eu me viro', 'eu apanho' se colocando fisicamente na cena, como repórter ou testemunha. Diferente da nossa narração típica em terceira pessoa distanciada.
- exemplos: https://www.youtube.com/watch?v=P48kM-qfIJA seg 0 (trecho 1cd4182c.mp3)
- ids: 1cd4182c

### 32. [jeito_de_falar] Uso de interjeições temáticas e vocativos épicos ('Pelos deuses do Olimpo', 'bravos guerreiros').
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Incluir no roteiro expressões que remetam ao universo do vídeo (ex: 'Pelas engrenagens de Marte' para sci-fi) logo na intro.
- por que é novo: Nossa narração é direta. O uso de 'bordões' de nicho cria uma persona mais forte e engaja comunidades de RPG/Fantasia.
- exemplos: https://www.youtube.com/watch?v=P48kM-qfIJA seg 5.2 (trecho ad067640.mp3)
- ids: ad067640

### 33. [jeito_de_falar] Abertura 'Chega mais pra roda, meu chegado' + 'turma do fundão'
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Testar aberturas mais descontraídas tipo 'chega mais', 'meu chegado', 'turma do fundão' em roteiros de histórias brasileiras ou de superação. Deixa menos corporativo
- por que é novo: Não usamos esse nível de informalidade brasileira de rua. É mais próximo da galera jovem que nosso tom atual
- exemplos: https://www.youtube.com/watch?v=uxl5YMke1jo seg 1.2 (trecho a3e6b79d.mp3)
- ids: a3e6b79d

### 34. [jeito_de_falar] Uso de gíria de nicho/comunidade ('A Horda que lute')
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Inserir bordões ou gírias recorrentes do nosso canal no meio da explicação da cena para gerar senso de comunidade.
- por que é novo: Cria conexão direta com a audiência do canal (internismo) em vez de uma narração puramente descritiva.
- exemplos: https://www.youtube.com/watch?v=MdIzBlmIXqA seg 115.4 (trecho 3fc75308.mp3)
- ids: 3fc75308

### 35. [visual] Personagem usando fantasia de PC (computador físico) sobre o corpo no gameplay
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Quando falar de especificações técnicas ou requisitos de sistema, colocar o personagem do jogo usando adereços que representem o conceito (PC velho, console, etc)
- por que é novo: Usam prop/fantasia 3D criativa dentro do próprio jogo para fazer metáfora visual (personagem É um PC), não apenas overlay externo
- exemplos: https://www.youtube.com/watch?v=lgbIkIG4ea0 seg 1.9 (trecho 0d7af541.mp4)
- ids: 0d7af541

### 36. [visual] Filtro de cor cinematográfico variável por cena (verde-azulado para externas, quente para internas)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Aplicar LUTs ou filtros de ajuste de cor em camadas sobre o footage: tons frios (teal/cyan) para cenas de conflito/externas e tons quentes (âmbar/sépia) para momentos íntimos/internos. Usar no DaVinci ou equivalente antes da composição final.
- por que é novo: O vídeo usa grading de cor consistente que muda conforme o ambiente: tons frios (ciano-verde) para cenas externas/montanha e tons quentes (sépia-rosado) para internas. Vocês têm overlays mas não esse approach de color grading narrativo.
- exemplos: https://www.youtube.com/watch?v=StMteOasMNk seg 7.7 (trecho 0f14f728.mp4)
- ids: 0f14f728

### 37. [visual] Enquadramento com foco no contraste visual (pobreza vs. luxo)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Ao editar, selecionar cenas que contrastem visualmente a situação dos personagens para reforçar a mensagem emocional sem precisar de texto.
- por que é novo: O parceiro usa cortes que alternam entre a avó (tons sóbrios) e o neto (tons mais vivos), reforçando a narrativa visualmente.
- exemplos: https://www.youtube.com/watch?v=StMteOasMNk seg 23 (trecho d8b9208d.mp4)
- ids: d8b9208d

### 38. [visual] Texto 'CANCELADO' com carimbo vermelho girado estilo 'rejected'
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar variações de carimbos (CANCELADO, REJEITADO, ENCERRADO) com animação de carimbo (surgir com rotação e som de carimbo). Usar em notícias de cancelamentos, fim de projetos
- por que é novo: Não temos efeito de carimbo de cancelamento em vermelho. Diferente dos nossos overlays de texto padrão
- exemplos: https://www.youtube.com/watch?v=fF5E1jL7skY seg 9.8 (trecho 561022d8.mp4)
- ids: 561022d8

### 39. [jeito_de_falar] Uso de expressões brasileiras irônicas ('culpa no cartório', 'fechar com chave de ouro', 'desviver')
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Incorporar gírias e expressões idiomáticas brasileiras em momentos tensos/dramáticos dos recaps. Criar glossário de eufemismos criativos para ações violentas ('desviver', 'desativar', 'aposentar')
- por que é novo: O termo 'desviver' como eufemismo criativo para matar e expressões idiomáticas em contexto dramático criam contraste cômico
- exemplos: https://www.youtube.com/watch?v=42rmCSvnsvI seg 39 (trecho d8b2caec.mp3)
- ids: d8b2caec

### 40. [visual] Desfoque (blur) em elementos específicos da cena
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Aplicar máscara de desfoque em objetos secundários ou mãos que estão manipulando itens, para criar um ar de mistério ou censura proposital.
- por que é novo: O vídeo usa desfoque para esconder objetos ou ações que não são o foco, mantendo a atenção no personagem principal.
- exemplos: https://www.youtube.com/watch?v=42rmCSvnsvI seg 5.6 (trecho a913a60f.mp4)
- ids: a913a60f

(+ 362 grupo(s) mais fracos: vistos em 1 vídeo só; ficam no acervo.jsonl)
