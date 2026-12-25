# Aprendizado com os parceiros — PARA IMPLEMENTAR (refeito a cada rodada; não editar à mão)

Atualizado 25/12/2026 06:59. Gerado por D:\video-fila\aprendizado.py.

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

## B. Candidatos (sem resposta em 24 h): 423 grupo(s), os 40 mais fortes

### 1. [efeito] Filtro de dessaturação seletiva (Preto e Branco) para flashbacks ou contexto histórico
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Aplicar filtro P&B em cenas de flashback (como no segundo 182.8 e 2741.7) para criar contraste narrativo.
- por que é novo: Diferencia visualmente o que é narração de fatos passados vs. a cena atual do vídeo sem precisar de avisos em texto.
- exemplos: https://www.youtube.com/watch?v=-QscVCm77-E seg 182.8 (trecho ff2af51f.mp4)
- ids: ff2af51f

### 2. [visual] Legendas em coreano com formatação bold amarela/vermelha integradas à cena
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Adicionar variações de legendas bold em amarelo (#FFD700) e vermelho (#FF0000) para momentos de tensão/drama. Posicionar estrategicamente na tela como elemento de composição, não só na parte inferior
- por que é novo: Vocês têm legendas em português, mas esse estilo de legenda colorida em bold (amarelo e vermelho intenso) com posicionamento integrado à composição visual não está na lista de recursos
- exemplos: https://www.youtube.com/watch?v=A seg 419.5 (trecho f057c2b1.mp4)
- ids: f057c2b1

### 3. [efeito] Filtro de hachura/desenho (sketch) em momentos de tensão
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Aplicar um overlay de textura de hachura (sketch) com opacidade reduzida em cenas de impacto ou revelação dramática.
- por que é novo: O vídeo aplica uma textura de linhas cruzadas sobre a imagem para enfatizar a seriedade ou vilania do personagem, algo que não usamos.
- exemplos: https://www.youtube.com/watch?v=A seg 587.3 (trecho 51ba4f54.mp4)
- ids: 51ba4f54

### 4. [jeito_de_falar] Uso de 'meu amor' como interjeição no meio da narração
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Inserir 'meu amor', 'meu bem', 'meu anjo' em momentos de contraste ou ironia na narração, especialmente quando contando algo surpreendente ou absurdo
- por que é novo: Não temos esse tipo de tratamento carinhoso/irônico inserido naturalmente na narração. É diferente de gírias - é um jeito mais pessoal e próximo de falar
- exemplos: https://www.youtube.com/watch?v=hWvBvihSBBI seg 13.0 (trecho 45ba1f30.mp3)
- ids: 45ba1f30

### 5. [som] Uso de trilha sonora que muda conforme o tom da história
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Sincronizar a trilha sonora com as viradas do roteiro, usando cortes secos na música para enfatizar momentos de impacto.
- por que é novo: A trilha acompanha a mudança de humor (do engraçado ao emocionante), reforçando a mensagem de cada cena.
- exemplos: https://www.youtube.com/watch?v=hWvBvihSBBI seg 1.9 (trecho fb5c7241.mp3)
- ids: fb5c7241

### 6. [som] Inserção de áudios de memes clássicos brasileiros (Poeira, Poeira)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Identificar momentos de clímax ou ironia no roteiro e inserir trechos curtos (1-2 segundos) de músicas ou memes brasileiros icônicos para pontuar a piada.
- por que é novo: O vídeo insere um áudio de música popular brasileira (Ivete Sangalo) como efeito sonoro cômico no meio da narração, algo que não fazemos.
- exemplos: https://www.youtube.com/watch?v=ZPe6hDe seg 37.9 (trecho 175ea6b1.mp3)
- ids: 175ea6b1

### 7. [outro] Narrativa totalmente visual sem narração, construída apenas com cortes rápidos e legendas de palavra única
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar compilações de momentos de anime sem narração, usando legendas de palavra única para pontuar emoções, reações ou comparações. Funciona para formato 'wait for it' ou 'spot the difference'
- por que é novo: Nossos vídeos dependem muito de narração. Este formato conta história inteira (comparação/piada) só com imagens e palavras-chave estratégicas
- exemplos: https://www.youtube.com/watch?v=3RQesG8rf seg 0 (trecho 96b1305f.mp4)
- ids: 96b1305f

### 8. [visual] Cor amarela/verde limão vibrante no texto em tela
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Testar essa cor #DFFF00 ou similar nas palavras-chave das legendas em vídeos outdoor/pesca/aventura pra criar contraste máximo com céu/água
- por que é novo: Usamos legendas mas não essa paleta amarelo-limão neon que contrasta forte com fundo natural/azul. É diferente do nosso padrão de cores elétricas (00d1ff, 22c55e, etc).
- exemplos: https://www.youtube.com/watch?v=5xMXse-MLnQ seg 2.0 (trecho 96e2096c.mp4)
- ids: 96e2096c

### 9. [visual] Filtro preto e branco com destaque em vermelho (color grading seletivo)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Usar em momentos de flashback ou memórias emocionais, aplicando dessaturação total exceto em elementos-chave (sangue, objetos importantes)
- por que é novo: Não temos esse estilo de color grading dramático com cores seletivas na nossa biblioteca de overlays
- exemplos: https://www.youtube.com/watch?v=lm seg 15.6 (trecho e2da3e87.mp4)
- ids: e2da3e87

### 10. [visual] Uso de legendas centralizadas na parte inferior com fonte fina e elegante
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Adotar uma fonte sem serifa mais leve e fina, centralizada na parte inferior, para momentos de narrativa mais séria ou épica.
- por que é novo: Nossas legendas atuais costumam ser mais agressivas ou coloridas; este estilo minimalista traz um ar de 'cinematográfico' e premium para o conteúdo.
- exemplos: https://www.youtube.com/watch?v=lm seg 46.7 (trecho 6c102431.mp4)
- ids: 6c102431

### 11. [visual] Transição de flash branco intenso para introduzir mudança de cena/momento dramático
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Usar flash branco (fade to white rápido + fade out) para marcar reviravoltas ou saltos temporais importantes. Mais dramático que corte seco. Pode combinar com deep_boom do nosso sfx
- por que é novo: Temos fx_blinds e brushstroke mas não um flash branco puro de transição dramática. Nossos transitions são mais mecânicos
- exemplos: https://www.youtube.com/watch?v=UiXzYcOapJw seg 1362.4 (trecho f4a058bc.mp4)
- ids: f4a058bc

### 12. [visual] Transição de cena com efeito de 'filme antigo' (ruído/risco vertical)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Adicionar uma camada (overlay) de 'film grain' ou 'vertical scratch' com opacidade baixa durante as trocas de cena mais importantes.
- por que é novo: Dá uma textura cinematográfica e orgânica, diferenciando-se de transições digitais comuns.
- exemplos: https://www.youtube.com/watch?v=UiXzYcOapJw seg 90.8 (trecho df8c7abb.mp4)
- ids: df8c7abb

### 13. [visual] Balão de fala/pensamento com texto curto saindo do personagem
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar overlays de balões de fala (comic-style) que aparecem próximos aos personagens nos momentos de diálogo ou dúvida, especialmente em narrativas. Posicionar dinamicamente conforme a posição do personagem
- por que é novo: Não temos balões de fala interativos saindo dos personagens. Usamos apenas texto na tela com caixa preta
- exemplos: https://www.youtube.com/watch?v=GNBnDbjRbTc seg 232.0 (trecho b7a21b00.mp4)
- ids: b7a21b00

### 14. [visual] Máscara circular centralizada com fundo escuro/desfocado ao redor (efeito holofote)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Usar em momentos de revelação importante ou foco dramático em um personagem específico. Adicionar como overlay circular com gradiente radial de transparência. Combina bem com zoom lento
- por que é novo: Temos fx_blinds e outros overlays mas não temos máscara circular de foco tipo 'spotlight' que isola personagem central com bordas escurecidas
- exemplos: https://www.youtube.com/watch?v=y-Km5F8MT4I seg 1395.2 (trecho 4b802830.mp4)
- ids: 4b802830

### 15. [outro] Transição de 'cortina' ou 'wipe' suave entre cenas de impacto
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Utilizar transições de 'slide' ou 'wipe' com suavização (ease-in-out) em vez de cortes secos em momentos de transição de narrativa.
- por que é novo: Nossas transições são muito focadas em efeitos de 'glitch' ou 'impact'; esta transição mais limpa ajuda a manter a fluidez em montagens de cenas dramáticas.
- exemplos: https://www.youtube.com/watch?v=y-Km5F8MT4I seg 1023.2 (trecho bfd2783c.mp4)
- ids: bfd2783c

### 16. [visual] Texto de apresentação de personagem no quadro (nome do personagem em legenda estilizada)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar overlay de texto que apresenta o nome do personagem quando ele aparece pela primeira vez ou em momentos-chave. Usar fonte bold com contorno, posicionado na parte inferior do personagem. Aplicar em vídeos com múltiplos personagens para o público acompanhar melhor.
- por que é novo: Não temos legendas que identificam/apresentam personagens específicos do anime durante a narração. Nossos overlays são de contexto geral (fx_anger, fx_comment, etc), não de identificação de personagem.
- exemplos: https://www.youtube.com/watch?v=ksY2B2DuMrM seg 3.5 (trecho eefa94f2.mp4)
- ids: eefa94f2

### 17. [visual] Grading cinematográfico pesado com verde/azul dessaturado
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Para vídeos de anime/manhwa históricos ou dramáticos, aplicar LUT cinematográfica de época. Eleva percepção de qualidade de produção e diferencia do padrão RGB saturado que usamos
- por que é novo: Correção de cor profissional estilo filme histórico/drama coreano (tons frios esverdeados nas cenas externas, âmbar escuro nas internas) - não é simples filtro, é grading técnico
- exemplos: https://www.youtube.com/watch?v=EFKx seg 14.0 (trecho 889537ff.mp4)
- ids: 889537ff

### 18. [visual] Vinheta vertical de equalizer/barras animadas no fundo
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar overlay de barras verticais animadas (estilo equalizer) para momentos climáticos ou finais de vídeo. Adicionar em overlays/ como fx_equalizer_vertical
- por que é novo: Não temos barras de equalizer verticais animadas como overlay de fundo. Temos fx_bokeh, fx_blinds e outros overlays, mas não esse padrão específico de barras verticais iluminadas
- exemplos: https://www.youtube.com/watch?v=bkJ1AkPVDdk seg 136 (trecho db75ed40.mp4)
- ids: db75ed40

### 19. [outro] Uso de cenas cinematográficas de cinebiografias como B-Roll
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Ao contar histórias de personalidades, buscar cenas de filmes biográficos (biopics) para intercalar com fatos reais, melhorando a estética do Short.
- por que é novo: Em vez de usar apenas imagens reais (que podem ter qualidade baixa), o vídeo usa cenas de filmes (Pelé: O Nascimento de uma Lenda) para ilustrar a história com alta qualidade visual.
- exemplos: https://www.youtube.com/watch?v=bkJ1AkPVDdk seg 8.1 (trecho 1d5a8e3e.mp4)
- ids: 1d5a8e3e

### 20. [visual] Tela com fundo de bolinhas coloridas e texto em japonês sobreposto
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar overlay com padrão de bolinhas gradiente (rosa/laranja/azul) para momentos fofos, românticos ou de apresentação de personagem. Combinar com texto na tela
- por que é novo: Não temos overlay de fundo com padrão de bolinhas coloridas (estilo shoujo manga). É diferente dos nossos fundos bokeh ou brushstroke
- exemplos: https://www.youtube.com/watch?v=k9QRw6jL0i8 seg 1941.1 (trecho 59d9e5da.mp4)
- ids: 59d9e5da

### 21. [visual] Círculos vermelhos animados destacando personagens específicos em diagrama
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar overlay animado de círculo vermelho que cresce/pulsa para destacar pontos específicos em diagramas de relacionamento, mapas mentais ou infográficos complexos nos nossos vídeos
- por que é novo: Não temos esse tipo de animação de círculos vermelhos para destacar elementos em diagramas/esquemas complexos. Nossos overlays são mais genéricos (fx_impact, fx_exclaim)
- exemplos: https://www.youtube.com/watch?v=ogvlad5U6Wo seg 907.6 (trecho 4dda6b52.mp4)
- ids: 4dda6b52

### 22. [visual] Sobreposição de imagens (transparência) para comparar cenas ou mostrar evolução
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Usar o efeito de 'blend' ou opacidade em imagens de apoio para mostrar camadas de informação sem trocar o fundo bruscamente.
- por que é novo: O vídeo sobrepõe quadros de mangá com opacidade reduzida, criando uma transição fluida entre o contexto e o detalhe.
- exemplos: https://www.youtube.com/watch?v=ogvlad5U6Wo seg 209.4 (trecho 43ef4666.mp4)
- ids: 43ef4666

### 23. [jeito_de_falar] Apelidos depreciativos recorrentes: 'pequeno gênio', 'lesado', 'amadora', 'novata' aplicados aos personagens
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar apelidos irônicos para personagens baseados em suas ações durante o vídeo (ex: 'nosso estrategista', 'a expert', 'o corajoso')
- por que é novo: Usamos descrições neutras. Esses apelidos irônicos criam voz narrativa mais opinativa e divertida, humanizam a narração
- exemplos: https://www.youtube.com/watch?v=5q5EvV0mQpM seg 15 (trecho 9ad90965.mp3)
- ids: 9ad90965

### 24. [efeito] Emojis de exclamação rastreados na cabeça do personagem
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Usar a ferramenta de rastreamento de movimento (motion tracking) para fixar emojis de reação (exclamação, raiva) diretamente nos personagens.
- por que é novo: Nossos emojis costumam ser estáticos ou overlays simples; aqui eles acompanham o movimento da cabeça (tracking), reforçando a reação.
- exemplos: https://www.youtube.com/watch?v=5q5EvV0mQpM seg 9.0 (trecho 6e80f432.mp4)
- ids: 6e80f432

### 25. [visual] Cristal luminoso com efeito prisma iridescente/arco-íris
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Usar quando aparecer itens raros, artefatos mágicos, momentos de revelação de poder especial. Adicionar como overlay com brilho nas bordas para destacar objetos importantes
- por que é novo: Vocês têm vários efeitos de luz (fx_bokeh, fx_hearts, magic_sparkle) mas não têm esse efeito específico de cristal com refração arco-íris que dá sensação de item raro/místico
- exemplos: https://www.youtube.com/watch?v=zBc3SQBWSdA seg 1686.1 (trecho d4e4944d.mp4)
- ids: d4e4944d

### 26. [visual] Inserção de meme de cultura pop real (Thanos) no meio de conteúdo de anime
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Inserir frames de memes de filmes/séries reais (não só anime/desenho) nos vídeos quando fizer sentido narrativamente. Pode ser chocante e viral.
- por que é novo: Vocês têm memes em png e áudio, mas esse vídeo insere um meme de live-action (rosto do Thanos) no fluxo de anime. É um crossover inesperado que quebra o padrão visual.
- exemplos: https://www.youtube.com/watch?v=GGYTFwvL seg 606.3 (trecho c4ca1aa5.mp4)
- ids: c4ca1aa5

### 27. [visual] Uso de clipes de filme/produção cinematográfica de alta qualidade como base visual
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar biblioteca de clipes de domínio público ou licenciados de filmes/séries para usar como fundo em narrativas dramáticas. Categorizar por mood: suspense, ação, drama, fantasia. Integrar na pasta 'movie_clips'.
- por que é novo: Usamos fillers gerados por IA e alguns memes, mas não clipes reais de produções cinematográficas como recurso visual principal para storytelling.
- exemplos: https://www.youtube.com/watch?v= seg 7.1 (trecho 5616b485.mp4)
- ids: 5616b485

### 28. [visual] Silhueta dramática com explosão dourada de fundo
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar overlays de silhueta + explosão de luz para momentos de revelação ou transformação de personagem. Combina com seus fx_impact mas com estética mais limpa
- por que é novo: Diferente dos seus fundos de anime gerados. É silhueta pura (sem detalhes) com explosão de luz radiante atrás, criando impacto épico
- exemplos: https://www.youtube.com/watch?v=OD0R2q97wRw seg 210.6 (trecho 6183bab3.mp4)
- ids: 6183bab3

### 29. [visual] Moldura de painel de mangá sobreposta a fundo texturizado
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Em vez de preencher a tela toda com o scan do mangá, centralizar o quadro com um stroke branco e usar um overlay de 'paper texture' ou 'noise' no fundo.
- por que é novo: O vídeo isola quadros do mangá em uma 'janela' centralizada com borda branca, usando um fundo de ruído/textura cinza para evitar distrações e dar profundidade.
- exemplos: https://www.youtube.com/watch?v=OD0R2q97wRw seg 1052.8 (trecho c95d5bb4.mp4)
- ids: c95d5bb4

### 30. [visual] Filtro dessaturado/sépia com grão de filme em cenas dramáticas
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar preset de cor dessaturada + overlay de grão de filme para momentos de tensão/drama. Aplicar em cenas de backstory ou momentos sérios do anime/manhwa
- por que é novo: Não temos filtros de cor vintage/cinema aplicados consistentemente. Usamos cores vibrantes e elétricas, mas não esse estilo sépia/dessaturado com textura de grão que dá aspecto cinematográfico
- exemplos: https://www.youtube.com/watch?v=G3lk2LTYNrA seg 342.7 (trecho d1e04e70.mp4)
- ids: d1e04e70

### 31. [outro] Corte seco (hard cut) sincronizado com mudança de cena dramática
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Eliminar transições entre cenas de ação e usar cortes secos puros, garantindo que a mudança de imagem ocorra exatamente no tempo da batida da trilha sonora.
- por que é novo: O vídeo utiliza cortes secos sem transições suaves, o que mantém o ritmo acelerado e o impacto visual, algo que muitas vezes suavizamos demais com efeitos de transição padrão.
- exemplos: https://www.youtube.com/watch?v=G3lk2LTYNrA seg 1028.1 (trecho 22bac0d0.mp4)
- ids: 22bac0d0

### 32. [visual] Ilustração de anime em tela cheia com frame escurecido nas bordas
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Em vez de sempre usar fillers gerados ou boxes de anime, testar colocar cenas de anime em fullscreen com vignette leve nas bordas. Especialmente útil em tops sobre animes específicos (Jujutsu, Naruto, etc).
- por que é novo: O vídeo usa cenas de anime como fundo principal ocupando toda a tela, com bordas levemente escurecidas (vignette sutil). Não é apenas um recorte ou box, é a cena completa como protagonista.
- exemplos: https://www.youtube.com/watch?v=ivqzOetILVg seg 61.7 (trecho db7f9550.mp4)
- ids: db7f9550

### 33. [visual] Cabeçalho superior esquerdo com numeração e nome do personagem
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Criar um box minimalista no canto superior esquerdo com a fonte 'Montserrat-ExtraBold' para o número e nome, mantendo fixo durante cada item.
- por que é novo: Organiza a hierarquia da informação (Top 10) de forma limpa e profissional, mantendo o espectador situado no ranking.
- exemplos: https://www.youtube.com/watch?v=ivqzOetILVg seg 61.7 (trecho 63e2527c.mp4)
- ids: 63e2527c

### 34. [visual] Transição para tela completamente branca antes de revelar informação
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Usar whiteout antes de revelar plot twists ou informações chocantes nos resumos de anime/manhwa. Adicionar som de 'reveal' do sfx_extras junto com o fade.
- por que é novo: Uso de fade completo para branco (whiteout) antes de apresentar texto explicativo, diferente dos seus dividers coloridos elétricos. Cria pausa dramática.
- exemplos: https://www.youtube.com/watch?v=sPwbG9fJ9xE seg 1792.9 (trecho 9f392dd5.mp4)
- ids: 9f392dd5

### 35. [visual] Arte estilo blueprint/esquema técnico em sépia
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Usar para explicar planos complexos de vilões, sistemas de magia, ou estruturas de poder em histórias. Criar template de 'blueprint' com filtro sépia + linhas técnicas para overlay em momentos de explicação estratégica.
- por que é novo: Ilustração técnica estilo diagrama antigo (sépia/marrom) mostrando estruturas e figuras de forma esquemática. Vocês não têm esse estilo visual de 'planta técnica'.
- exemplos: https://www.youtube.com/watch?v=sPwbG9fJ9xE seg 2031.9 (trecho 41cf5992.mp4)
- ids: 41cf5992

### 36. [visual] Corte interno revelando estruturas (líquido, gás, ossos) com cores distintas
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Adicionar overlays de 'corte técnico' ou 'visão interna' para explicar mecanismos. Pode ser preset do After Effects ou biblioteca de transições técnicas
- por que é novo: Não temos efeito de 'corte de raio-X' ou visualização de camadas internas sincronizada com narração
- exemplos: https://www.youtube.com/watch?v=GZgVICTMLms seg 4.6 (trecho cce58cfb.mp4)
- ids: cce58cfb

### 37. [outro] Sobreposição de cenas (dissolve) com opacidade variável
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Em edições de momentos de 'relembrar' ou 'mistério', aplicar um efeito de transição 'cross-dissolve' com duração de 0.5s a 1s entre cenas de personagens ou locais.
- por que é novo: Usamos cortes secos ou transições rápidas; o uso de sobreposição lenta cria uma atmosfera mais onírica e narrativa, ideal para momentos de revelação ou flashback.
- exemplos: https://www.youtube.com/watch?v=XQ8HTbN seg 1206.3 (trecho 09f20788.mp4)
- ids: 09f20788

### 38. [visual] Sobreposição de camada vermelha semi-transparente sobre cenas dramáticas
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Adicionar camadas de cor semi-transparentes (vermelho para tensão, azul para tristeza) em momentos emocionais dos vídeos de anime/manhwa para reforçar o clima da cena narrada.
- por que é novo: Nos segundos 857.4, 1169.1, 1325.0 e 1480.9 há uma camada vermelha translúcida sobre as cenas de anime, intensificando o clima tenso/dramático. Não temos esse tipo de overlay de cor atmosférica nos nossos overlays.
- exemplos: https://www.youtube.com/watch?v=9VsGhnMixDg seg 857.4 (trecho 6d7ec63c.mp4)
- ids: 6d7ec63c

### 39. [visual] Overlay de vinheta vermelha pulsante ou fixa para cenas de perigo/morte.
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Aplicar um sólido vermelho com máscara de gradiente radial invertida em cenas de clímax ou violência.
- por que é novo: Intensifica o clima dramático e 'sangrento' de forma visual constante, além de ajudar a evitar o Content ID por alterar a coloração original.
- exemplos: https://www.youtube.com/watch?v=9VsGhnMixDg seg 1013.2 (trecho 7356e4c2.mp4)
- ids: 7356e4c2

### 40. [visual] Código/debug text sobreposto na parte superior (linhas de script coloridas em magenta/amarelo/azul) enquanto gameplay acontece embaixo
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Adicionar layer de 'código falso' (strings coloridas, sintaxe fake) para conteúdo tech, hacks, Easter eggs, bastidores de game. Criar template com linhas de código animadas scrolling. Usar blur sutil pra não competir com conteúdo principal
- por que é novo: Não usamos overlay de código/terminal como elemento estético. É diferente de legenda - simula tela de desenvolvedor/hacker
- exemplos: https://www.youtube.com/watch?v=ciALpDe5jdg seg 4.5 (trecho 703e9130.mp4)
- ids: 703e9130

(+ 383 grupo(s) mais fracos: vistos em 1 vídeo só; ficam no acervo.jsonl)
