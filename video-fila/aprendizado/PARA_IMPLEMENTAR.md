# Aprendizado com os parceiros — PARA IMPLEMENTAR (refeito a cada rodada; não editar à mão)

Atualizado 18/12/2026 15:17. Gerado por D:\video-fila\aprendizado.py.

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

## A. Aprovados (pela dona ou sozinho: os melhores de cada dia, nota >= 7) (1)

### 1. [visual] Uso de textos gigantes com fonte grossa estilizada (ex: 'MAGIC', 'SAINT MARCO', 'Eastern Empire') cobrindo parte central da tela para destacar títulos de tópicos/capítulos em vídeos de anime/mangá.
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Gerar títulos em caixa alta com fontes grossas (ex: Bangers ou LuckiestGuy) com borda forte e cor contrastante (verde neon ou vermelho) centralizados ou sobrepostos em momentos de transição de tópico no meio do vídeo.
- por que é novo: Embora tenhamos fontes como Impact e Montserrat, o estilo de título em letras maiúsculas grossas com contorno preto/borda grossa colorida (verde/vermelho) sobreposto dinamicamente a cenas de anime/mapas não é utilizado de forma tão destacada nas nossas edições atuais.
- exemplos: https://www.youtube.com/watch?v=kisPmnVIbTA seg 825.4 (trecho 17bd1430.mp4)
- ids: 17bd1430

## B. Candidatos (sem resposta em 24 h): 518 grupo(s), os 40 mais fortes

### 1. [visual] Corte dinâmico combinando filmagem real subaquática com animação em 3D dos peixes no mesmo habitat
- visto em 1 vídeo(s) · nota máx. 9 · modelos: gemini
- como aplicar: Utilizar cenas de stock subaquáticas intercaladas com closes de iscas e peixes para ilustrar comportamentos de pesca.
- por que é novo: Mistura imagens reais de pescaria com renders subaquáticos detalhados dos personagens apresentados.
- exemplos: https://www.youtube.com/watch?v=SDvVwZbXoPU seg 3.1 (trecho e1be19b4.mp4)
- ids: e1be19b4

### 2. [visual] Efeito visual de transformação de personagem em estátua de vidro/areia após raio
- visto em 1 vídeo(s) · nota máx. 9 · modelos: gemini
- como aplicar: Usar ferramentas de image-to-video combinadas com inpainting/controlnet para gerar a transição do ator preso na areia/vidro.
- por que é novo: Criação de cenas dramáticas/chocantes com IA integrando personagens soterrados ou transformados em material incomum.
- exemplos: https://www.youtube.com/watch?v= seg 8.9 (trecho ab5b2229.mp4)
- ids: ab5b2229

### 3. [visual] Número grande em contagem regressiva/sequencial (ex: 3, 2, 1) com fundo de tarja vermelha chanfrada combinando texto branco e verde/ciano com fonte grossa estilo Impact/Bold
- visto em 1 vídeo(s) · nota máx. 9 · modelos: gemini
- como aplicar: Criar templates de numeração dinâmica com contorno preto grosso, fonte estendida e tarja cortada em ângulo nas transições de tópicos enumerados.
- por que é novo: Usa numeração progressiva destacada com tipografia grossa block style e faixa vermelha cortada chanfrada para listar tópicos (ex: setores/itens), o que dá forte dinamismo visual ao início de cada ponto listado.
- exemplos: https://www.youtube.com/watch?v=6T6d4akfTUE seg 2.9 (trecho bd0fb5af.mp4)
- ids: bd0fb5af

### 4. [jeito_de_falar] Narração esportiva empolgada estilo Galvão Bueno aplicada a tema financeiro sério
- visto em 1 vídeo(s) · nota máx. 8.5 · modelos: claude-sonnet
- como aplicar: Roteirizar tópicos densos de finanças/negócios com locução e vocabulário de narração esportiva de clássico de futebol nos primeiros 30-40 segundos.
- por que é novo: Usa metáforas de futebol ('Haja coração', 'avançando no campo', 'tabela rápida', 'pressão total na área', 'golaço tá armando') para explicar uma operação técnica de M&A entre FIIs, criando contraste cômico e retenção alta sem parecer aula chata.
- exemplos: https://www.youtube.com/watch?v=GKjI-xCZJx8 seg 2.6 (trecho dbc46ca0.mp3)
- ids: dbc46ca0

### 5. [piada] Dica final anti-clímax que quebra a lógica do filme com conselho prático da vida real ('Arrume um emprego')
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Em vídeos de 'como sobreviver / como derrotar vilão de filme', fechar com dica realista/moral cômica acompanhada de meme ou homem de terno para gerar humor por quebra de expectativa.
- por que é novo: Estrutura de roteiro humorístico onde a última dica de sobrevivência em filme de assalto/invasão ignora o perigo imediato e ataca a causa raiz dos personagens serem ladrões.
- exemplos: https://www.youtube.com/watch?v=uEibbO00qvg seg 28.0 (trecho 19f17dea.mp3)
- ids: 19f17dea

### 6. [visual] Uso de imagens de arquivo reais de eventos e palestras reais (como a Nasdaq/SpaceX) como b-roll de fundo
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Integrar trechos curtos de vídeos públicos reais de anúncios ou eventos corporativos ao ilustrar notícias de grandes empresas.
- por que é novo: Dá autoridade e aspecto jornalístico/documental ao vídeo em vez de usar apenas memes ou imagens genéricas de banco.
- exemplos: https://www.youtube.com/watch?v=JGGdTT7rxdE seg 9.0 (trecho fa72b2fd.mp4)
- ids: fa72b2fd

### 7. [visual] Texto com contorno amarelo e fonte arredondada conversacional ('Jennie's skirt blew up...')
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Aplicar legenda central com fonte grossa (ex: LuckiestGuy ou Montserrat Black), contorno preto forte e cor amarela.
- por que é novo: Legenda centralizada chamativa típica de edits virais do TikTok com destaque em cor contrastante.
- exemplos: https://www.youtube.com/watch?v=kpOcL4dgh80 seg 2.6 (trecho e8cd84ff.mp4)
- ids: e8cd84ff

### 8. [visual] Texto cursor/destaque humorístico com asteriscos ('*Her shy smile*', '*notice* 👀')
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Inserir caixas de texto curtas no topo central com asteriscos para narrar o pensamento do editor ou o foco da cena.
- por que é novo: Adiciona comentário irônico em formato de pensamento/narração interna no topo da tela.
- exemplos: https://www.youtube.com/watch?v=kpOcL4dgh80 seg 7.7 (trecho 541173a5.mp4)
- ids: 541173a5

### 9. [visual] Uso de setas coloridas dinâmicas apontando para a boca/comida e círculos vermelhos enfatizando os exageros
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Inserir setas e círculos vermelhos/verdes pontuais para guiar o olhar do espectador para detalhes cômicos em vídeos de reação.
- por que é novo: Destaca com setas e círculos minimalistas de edição rápida a forma engraçada como os ídolos comem.
- exemplos: https://www.youtube.com/watch?v=kHe8oWuoU8o seg 1.6 (trecho 0c6db3cc.mp4)
- ids: 0c6db3cc

### 10. [visual] Infográfico minimalista estilo 2D vetorizado com escala de pH colorida (1 a 14) e ponteiro indicador ao lado do objeto
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Criar templates de infográficos dinâmicos (ex: termômetro, escala de nível, régua comparativa) em fundo com textura sutil e ponteiro animado para momentos explicativos/didáticos dos shorts.
- por que é novo: Temos recortes de memes e hyperframes com números grandes ou badges, mas não temos overlays infográficos verticais didáticos em estética vetor limpo/sketch para explicar métricas ou comparações técnicas de forma direta.
- exemplos: https://www.youtube.com/watch?v=MaL4mZoNZ5A seg 27.0 (trecho c10fb495.mp4)
- ids: c10fb495

### 11. [piada] Conselhos absurdos/literais de sobrevivência contra clichês de terror ('dormir na rua porque não tem porta pra bater', 'tacar fogo na casa')
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Roteirizar shorts com guias de sobrevivência zombando de clichês de animes ou filmes famosos que cobrimos
- por que é novo: Formato de lista satírica de 'como derrotar [filme/monstro] em 30 segundos' desconstruindo clichês clássicos do gênero com soluções burras/extremas
- exemplos: https://www.youtube.com/watch?v=p4F3hWc-VUQ seg 4.9 (trecho 25b636e0.mp3)
- ids: 25b636e0

### 12. [visual] HUD/Tela diegética militar sci-fi com tipografia pixelada, radar e log de sistema simulando visor quebrado
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Criar templates de overlay no Remotion/FFmpeg com máscara de CRT/scanlines, radar circular verde e texto em fonte monospace vermelha/verde para cortes de contexto tecnológico, IA ou batalha futurista.
- por que é novo: Nossos assets têm apenas dividers elétricos/fogo e hyperframes comuns; não temos overlays diegéticos de HUD sci-fi militar com texto de telemetria/radar dinâmico integrado ao storytelling.
- exemplos: https://www.youtube.com/watch?v=BcOEA3k2C-E seg 14.0 (trecho 07d6b4df.mp4)
- ids: 07d6b4df

### 13. [jeito_de_falar] Gancho trágico-narrativo com paradoxo humano/máquina ('Este homem está morto há centenas de anos, mas este bombardeiro continua voando')
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Adotar no primeiro segundo do roteiro frases de antítese radical ('[Sujeito] já morreu há séculos, mas [máquina/entidade] ainda executa a mesma ordem') para retenção imediata em resumos de filmes/jogos.
- por que é novo: Nossas intros em intros_voz focam em bordões e reações; falta essa fórmula de gancho com quebra conceitual dramática em histórias de ficção/resumos de animação.
- exemplos: https://www.youtube.com/watch?v=BcOEA3k2C-E seg 0.0 (trecho b9dbc82f.mp3)
- ids: b9dbc82f

### 14. [jeito_de_falar] Fechamento com síntese expressa antecedida de 'Resumo simples.' antes do CTA
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Adicionar nos templates de roteiro a fórmula de conclusão 'Resumo simples: [ponto 1, 2 e 3]' para recapitular vídeos informativos e aumentar o valor percebido antes da pergunta final
- por que é novo: Não temos nos roteiros o padrão de 'Resumo simples: [3 adjetivos/características chaves]', que ancora o aprendizado do espectador nos últimos 10 segundos
- exemplos: https://www.youtube.com/watch?v=8xu43xaiGX8 seg 50.0 (trecho b4252c14.mp3)
- ids: b4252c14

### 15. [visual] Uso de imagens B-roll em grande quantidade mostrando densidade extrema de peixes (tanques lotados de bagres em alta escala)
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Incluir clipes de arquivo de piscicultura em massa e tanques lotados ao falar sobre superpopulação ou crescimento rápido em vídeos sobre animais/pragas.
- por que é novo: Foca em imagens de escala massiva real (criação intensiva / tanques lotados) que ilustram superlotação de forma visualmente impactante, algo que não usamos com essa frequência.
- exemplos: https://www.youtube.com/watch?v=8xu43xaiGX8 seg 21.3 (trecho e731049b.mp4)
- ids: e731049b

### 16. [visual] Legendas centralizadas de uma palavra ou frase curta por vez com fundo contrastante (estilo Reels dinâmico)
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Aplicar o estilo de legendas centralizadas rápidas destacando palavras dinamicamente no meio da tela para aumentar o engajamento visual.
- por que é novo: Ritmo ultrarrápido de legendas centralizadas focando em verbos e substantivos principais (ex: 'DENTRO', 'CORRENTES', 'OBSERVAVAM')
- exemplos: https://www.youtube.com/watch?v=aWvfFbZOtgg seg 3.5 (trecho 6bd65996.mp4)
- ids: 6bd65996

### 17. [jeito_de_falar] Estrutura de desafio eliminatório como gancho inicial: 'Se você não consegue passar nesse teste, nunca pode...'
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Adaptar a primeira linha do roteiro nos vídeos de teste/capacidade humana usando a condicional 'Se você não consegue [ação], você nunca [consequência desafiadora]'.
- por que é novo: Nossos intros de voz focam em curiosidades ou reações de choque genéricas; falta essa fórmula de desafio direto que testa a autoimagem do espectador ('se você não passar, não é X').
- exemplos: https://www.youtube.com/watch?v=DfN8yuMyCCY seg 0.0 (trecho 4def4858.mp3)
- ids: 4def4858

### 18. [visual] Círculo vermelho grande e chamativo destacando o ponto central de interesse na cena inicial.
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Adicionar um círculo vermelho estático ou com leve pulso na abertura de vídeos de experimentos ou desafios para reter a atenção nos primeiros segundos.
- por que é novo: Destaca instantaneamente o objeto da pegadinha/experimento logo no primeiro segundo sem precisar de zoom excessivo.
- exemplos: https://www.youtube.com/watch?v=3Z4MIMtfymc seg 0.8 (trecho f27f4d0f.mp4)
- ids: f27f4d0f

### 19. [efeito] Lágrimas em cascata em estilo cartoon coladas direto no rosto da pessoa
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Aplicar o efeito de cachoeira de choro cômico cartoon nos olhos do mascote ou personagens de cortes em momentos de decepção exagerada ou birra.
- por que é novo: Temos emojis de choro estáticos, mas não o efeito visual de cachoeira de lágrimas estilo anime aplicado e rastreado sob os olhos.
- exemplos: https://www.youtube.com/watch?v=p9EE3Sam-Vo seg 10.3 (trecho 9b3d4845.mp4)
- ids: 9b3d4845

### 20. [outro] Narrativa visual de escalada extrema (de vara rústica de bambu pescando lambari para briga com peixe gigante na corredeira)
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Em roteiros sobre desafios ou ferramentas simples, abrir mostrando o uso mais básico/frágil possível e cortar direto para um resultado surpreendente/extremo usando o mesmo recurso
- por que é novo: Estrutura de contraste 'começa bobo/humilde e escala para proporções épicas' sem necessidade de meme inserido, prendendo a atenção por pura progressão de escala
- exemplos: https://www.youtube.com/watch?v=RjwS1Qbkx7I seg 3.1 (trecho 2f9d4b30.mp4)
- ids: 2f9d4b30

### 21. [visual] Efeito de raio/eletricidade animado sobreposto em cena da natureza (enguia elétrica)
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Aplicar overlays de raios (ex: pacotes tipo electric_00d1ff) com blend mode screen/add em cenas de alta tensão ou curiosidades científicas.
- por que é novo: Uso de raios estilizados dinâmicos para ilustrar descarga elétrica animal de forma dramática.
- exemplos: https://www.youtube.com/watch?v=jX1AyRy4U4E seg 16.4 (trecho 7cdae444.mp4)
- ids: 7cdae444

### 22. [visual] Transição de cena mostrando primeiro o produto em detalhes na mão e imediatamente após a tomada do produto sendo usado no cenário real (pescaria/água).
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Alternar cortes curtos entre o close do produto em estúdio/mesa e o uso prático no cenário real nos vídeos explicativos.
- por que é novo: Cria conexão direta entre a promessa/detalhe de bancada e a prova real de funcionamento.
- exemplos: https://www.youtube.com/watch?v=N8JyUT seg 6.7 (trecho c9432f7a.mp4)
- ids: c9432f7a

### 23. [visual] Perspectiva em primeira pessoa misturando visão aérea/subaquática de pesca com dicas estratégicas rápidas
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Usar takes em primeira pessoa e visão subaquática em vídeos de tutoriais ou curiosidades práticas de forma imersiva.
- por que é novo: Foca em tomadas de drone e underwater POV combinadas com narração de dica de pesca prática e direta ao ponto.
- exemplos: https://www.youtube.com/watch?v=ON seg 2.8 (trecho ae42b95e.mp4)
- ids: ae42b95e

### 24. [visual] Balança de pratos comparativa animada com logos e maços de dinheiro pesando
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Criar template de balança inclinável no After Effects/Motion para comparar valores, patrimônio ou poder de dois personagens/marcas em vídeos de curiosidades.
- por que é novo: Não temos composição visual de balança de justiça física com pilhas de notas/ativos para ilustrar disparidade financeira ou comparações 'X vs Y'.
- exemplos: https://www.youtube.com/watch?v=MKTdnCetDRo seg 2.0 (trecho ae648a3b.mp4)
- ids: ae648a3b

### 25. [visual] Gráfico de linha de crescimento financeiro com avatar da pessoa como marcador móvel
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Aplicar em quadros de evolução histórica/fortuna, vinculando o marcador de posição do path animado ao recorte da cabeça do protagonista.
- por que é novo: Nossos gráficos e hyperframes mostram números estáticos ou textos grandes, mas não linha temporal com cabeça recortada (avatar) acompanhando a ponta do gráfico.
- exemplos: https://www.youtube.com/watch?v=MKTdnCetDRo seg 7.0 (trecho 8b2bcda3.mp4)
- ids: 8b2bcda3

### 26. [visual] Gráfico de linha histórico de ações com cabeça do personagem miniaturizada no topo da curva atual
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Colocar o rosto do personagem ou mascote no ápice de gráficos de linha ou barras para dar dinamismo e humor.
- por que é novo: Uso de foto de rosto recortada (avatar circular) no ponto final de um gráfico de crescimento para personificar o marco.
- exemplos: https://www.youtube.com/watch?v=MKTdnCetDRo seg 8.8 (trecho efcd6870.mp4)
- ids: efcd6870

### 27. [visual] Quadro estilo mangá/comic book em P&B com retícula (halftone dots) e borda dupla em destaque sobre a cena
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Criar um preset no Remotion/FFmpeg aplicando textura halftone pontilhada, filtro preto e branco de alto contraste e borda estilizada para momentos em que um personagem lembra do passado ou fala algo impactante.
- por que é novo: Não temos efeito de vinheta/corte no estilo quadrinho clássico com padrão pontilhado de retícula (halftone) e moldura dupla para flashbacks ou destaques dramáticos.
- exemplos: https://www.youtube.com/watch?v=mS092 seg 13.4 (trecho 57e99cde.mp4)
- ids: 57e99cde

### 28. [visual] Uso de moldura/quadro interno estilo quadrinho com textura pontilhada (halftone) nos recortes de cena dramática
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Criar um template de overlay com borda preta grossa, cantos levemente arredondados e fundo/textura halftone pontilhada para recortar cenas de mangá ou momentos cruciais.
- por que é novo: Apesar de termos molduras e hyperframes, não utilizamos essa estética específica de painel de mangá/quadrinhos com fundo pontilhado em halftone cinza/preto para dar destaque a cenas duplas ou flashbacks.
- exemplos: https://www.youtube.com/watch?v=mS092 seg 13.4 (trecho c6063fa2.mp4)
- ids: c6063fa2

### 29. [visual] Paleta de tons de maquiagem organizada em cima de um filme plástico transparente segurado por outra pessoa atrás da câmera
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Criar um elemento gráfico ou overlay em vídeo mostrando uma paleta flutuante ou espelho com amostras de cor sobrepostas para testes de tom/produto antes de aplicar na cena.
- por que é novo: Mostra os tons de teste diretamente aplicados sobre um plástico transparente mantido próximo ou na frente do rosto da pessoa, facilitando a comparação visual direta de cor sem sujar o rosto todo de vez.
- exemplos: https://www.youtube.com/watch?v=qmJI1-ASpss seg 0.0
- ids: 8a559ba7

### 30. [visual] Overlay de notificação bancária translúcida no topo da tela estilo push de app
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Criar preset gráfico/motion de push notification translúcido no topo com texto customizável de saldo recebido (estilo 'Pix recebido de R$ X') para momentos de enriquecimento ou recompensas de sistema.
- por que é novo: Não temos templates de cards de notificação/SMS de banco/sistema integrados dinamicamente no topo da tela para cenas de ganho de dinheiro.
- exemplos: https://www.youtube.com/watch?v=cdBMCwsz-Wo seg 270.0 (trecho 4b2749ba.mp4)
- ids: 4b2749ba

### 31. [outro] Estrutura narrativa 'teste de produto/isca -> ação/tensão em POV -> resultado/troféu'
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Nos roteiros de desafios ou tutoriais, abrir mostrando o objeto/ferramenta na mão em close (0-5s), cortar direto pro teste em POV e fechar com o resultado
- por que é novo: Nossos roteiros focam em curiosidades ou memes puros; essa estrutura 'mostrar a ferramenta no início e o resultado no fim' gera retenção por expectativa direta
- exemplos: https://www.youtube.com/watch?v=gFztA2XkdVg seg 1.8 (trecho 864e8b8e.mp4)
- ids: 864e8b8e

### 32. [visual] Close-up direto no produto em embalagem (blister) no início do vídeo
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Inserir quick-shot do produto na embalagem original logo na introdução de vídeos de review ou unboxing.
- por que é novo: Mostra a embalagem comercial da isca antes de usá-la, agregando autoridade e curiosidade tangível.
- exemplos: https://www.youtube.com/watch?v=gFztA2XkdVg seg 1.8 (trecho 73543cf7.mp4)
- ids: 73543cf7

### 33. [visual] Uso de painéis estilo mangá divididos em split-screen com contraste dramático preto e branco (estilo webtoon/mangá seinen)
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Importar recortes de mangá em layout de múltiplos painéis cortados lado a lado usando máscaras de enquadramento dinâmico.
- por que é novo: Apresenta painéis múltiplos de mangá simultaneamente com estética limpa de hachuras que não utilizamos nas nossas edições atuais.
- exemplos: https://www.youtube.com/watch?v=RkLkEUk5AJw seg 217.1 (trecho b5461173.mp4)
- ids: b5461173

### 34. [visual] Split-screen triplo vertical no gancho inicial com podcast e reação do apresentador
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Em vídeos de react ou desmistificação de declarações em podcasts, posicionar dois cortes lado a lado na metade superior (540x960 cada) e o apresentador na metade inferior (1080x960).
- por que é novo: Usamos split-screen duplo ou tela cheia com overlay/PIp, mas não a composição de duas câmeras no topo divididas lado a lado e o apresentador ocupando a metade inferior completa no gancho.
- exemplos: https://www.youtube.com/watch?v=dtlUNhLB1AU seg 0.0 (trecho 6ca3b15f.mp4)
- ids: 6ca3b15f

### 35. [visual] Split-screen com corte rápido inicial de podcast para gancho de curiosidade
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Usar trechos curtos de podcast em tela dividida nos primeiros segundos de vídeos de desmistificação.
- por que é novo: Mostra fontes externas de entrevistas gerando autoridade e debate antes de entrar no assunto.
- exemplos: https://www.youtube.com/watch?v=dtlUNhLB1AU seg 3.8 (trecho e78beb7b.mp4)
- ids: e78beb7b

### 36. [visual] Exibição de artigos de notícias reais (Reuters, Quartz) com recorte em papel/fundo simulando leitura de matéria impressa ou digital na íntegra.
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Inserir recortes reais de jornais ou sites de notícias internacionais com efeito de zoom suave e destaque em texto azul para reforçar autoridade em vídeos informativos.
- por que é novo: Apresenta capturas de tela estilizadas de manchetes e parágrafos de grandes portais de notícias de forma limpa e centralizada.
- exemplos: https://www.youtube.com/watch?v=tm seg 8.9 (trecho 6b6c313d.mp4)
- ids: 6b6c313d

### 37. [visual] Card mockup de caixa de pergunta do Instagram com bordas arredondadas e branding no terço inferior
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Criar um template gráfico reutilizável simulando caixa de pergunta de redes sociais para destacar o gancho e tema da dúvida nos primeiros segundos.
- por que é novo: Nosso acervo possui hyperframes e banners simples, mas não temos o formato nativo de card de caixinha de pergunta/Dúvida de seguidor para abrir vídeos de resposta/Q&A.
- exemplos: https://www.youtube.com/watch?v=8fHmCH50wPI seg 0.0 (trecho 3f487df7.mp4)
- ids: 3f487df7

### 38. [visual] Balão de diálogo estilo citação/boato com tag vermelha 'BOATO' e ícone de descurtida
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Usar balões de fala temáticos onde colocamos mitos/dúvidas comuns dos comentários e carimbamos com selo de 'BOATO' ou 'MITO' para responder de forma dinâmica.
- por que é novo: Aparece primeiro como uma dúvida entre aspas em balão branco e em seguida recebe carimbo vermelho de 'BOATO' com animação e ícone negativo.
- exemplos: https://www.youtube.com/watch?v=jGVnIJxkcSo seg 16.7 (trecho 2d63cf71.mp4)
- ids: 2d63cf71

### 39. [visual] Balão de confirmação com tag azul/verde 'FATO' e ícone de polegar para cima
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Inserir esse card de 'FATO' com texto resumido e ícone de like logo após refutar um boato ou ao dar uma dica certeira no vídeo.
- por que é novo: Complementa a dinâmica do boato com a resolução direta em balão verde/azul trazendo a resposta conclusiva acompanhada da badge 'FATO'.
- exemplos: https://www.youtube.com/watch?v=jGVnIJxkcSo seg 22.8 (trecho 91ac1552.mp4)
- ids: 91ac1552

### 40. [visual] Uso de tags coloridas (verde com joinha e vermelha com dedão para baixo) para contrastar Fatos e Boatos sobre a Reforma Tributária.
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Inserir selos dinâmicos de 'Fato' ou 'Boato' com emojis flutuantes de aprovação/desaprovação ao lado de afirmações polêmicas.
- por que é novo: Diferencia claramente a categoria da desinformação versus verdade com ícones interativos flutuantes.
- exemplos: https://www.youtube.com/watch?v=jGVnIJxkcSo seg 10.6 (trecho 1871cdb6.mp4)
- ids: 1871cdb6

(+ 478 grupo(s) mais fracos: vistos em 1 vídeo só; ficam no acervo.jsonl)
