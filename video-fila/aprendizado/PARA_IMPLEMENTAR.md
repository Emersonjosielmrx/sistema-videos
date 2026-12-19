# Aprendizado com os parceiros — PARA IMPLEMENTAR (refeito a cada rodada; não editar à mão)

Atualizado 19/12/2026 17:59. Gerado por D:\video-fila\aprendizado.py.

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

## B. Candidatos (sem resposta em 24 h): 496 grupo(s), os 40 mais fortes

### 1. [visual] Gráfico de linha de crescimento financeiro com avatar da pessoa como marcador móvel
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Aplicar em quadros de evolução histórica/fortuna, vinculando o marcador de posição do path animado ao recorte da cabeça do protagonista.
- por que é novo: Nossos gráficos e hyperframes mostram números estáticos ou textos grandes, mas não linha temporal com cabeça recortada (avatar) acompanhando a ponta do gráfico.
- exemplos: https://www.youtube.com/watch?v=MKTdnCetDRo seg 7.0 (trecho 8b2bcda3.mp4)
- ids: 8b2bcda3

### 2. [visual] Gráfico de linha histórico de ações com cabeça do personagem miniaturizada no topo da curva atual
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Colocar o rosto do personagem ou mascote no ápice de gráficos de linha ou barras para dar dinamismo e humor.
- por que é novo: Uso de foto de rosto recortada (avatar circular) no ponto final de um gráfico de crescimento para personificar o marco.
- exemplos: https://www.youtube.com/watch?v=MKTdnCetDRo seg 8.8 (trecho efcd6870.mp4)
- ids: efcd6870

### 3. [visual] Quadro estilo mangá/comic book em P&B com retícula (halftone dots) e borda dupla em destaque sobre a cena
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Criar um preset no Remotion/FFmpeg aplicando textura halftone pontilhada, filtro preto e branco de alto contraste e borda estilizada para momentos em que um personagem lembra do passado ou fala algo impactante.
- por que é novo: Não temos efeito de vinheta/corte no estilo quadrinho clássico com padrão pontilhado de retícula (halftone) e moldura dupla para flashbacks ou destaques dramáticos.
- exemplos: https://www.youtube.com/watch?v=mS092 seg 13.4 (trecho 57e99cde.mp4)
- ids: 57e99cde

### 4. [visual] Uso de moldura/quadro interno estilo quadrinho com textura pontilhada (halftone) nos recortes de cena dramática
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Criar um template de overlay com borda preta grossa, cantos levemente arredondados e fundo/textura halftone pontilhada para recortar cenas de mangá ou momentos cruciais.
- por que é novo: Apesar de termos molduras e hyperframes, não utilizamos essa estética específica de painel de mangá/quadrinhos com fundo pontilhado em halftone cinza/preto para dar destaque a cenas duplas ou flashbacks.
- exemplos: https://www.youtube.com/watch?v=mS092 seg 13.4 (trecho c6063fa2.mp4)
- ids: c6063fa2

### 5. [visual] Paleta de tons de maquiagem organizada em cima de um filme plástico transparente segurado por outra pessoa atrás da câmera
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Criar um elemento gráfico ou overlay em vídeo mostrando uma paleta flutuante ou espelho com amostras de cor sobrepostas para testes de tom/produto antes de aplicar na cena.
- por que é novo: Mostra os tons de teste diretamente aplicados sobre um plástico transparente mantido próximo ou na frente do rosto da pessoa, facilitando a comparação visual direta de cor sem sujar o rosto todo de vez.
- exemplos: https://www.youtube.com/watch?v=qmJI1-ASpss seg 0.0
- ids: 8a559ba7

### 6. [visual] Overlay de notificação bancária translúcida no topo da tela estilo push de app
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Criar preset gráfico/motion de push notification translúcido no topo com texto customizável de saldo recebido (estilo 'Pix recebido de R$ X') para momentos de enriquecimento ou recompensas de sistema.
- por que é novo: Não temos templates de cards de notificação/SMS de banco/sistema integrados dinamicamente no topo da tela para cenas de ganho de dinheiro.
- exemplos: https://www.youtube.com/watch?v=cdBMCwsz-Wo seg 270.0 (trecho 4b2749ba.mp4)
- ids: 4b2749ba

### 7. [outro] Estrutura narrativa 'teste de produto/isca -> ação/tensão em POV -> resultado/troféu'
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Nos roteiros de desafios ou tutoriais, abrir mostrando o objeto/ferramenta na mão em close (0-5s), cortar direto pro teste em POV e fechar com o resultado
- por que é novo: Nossos roteiros focam em curiosidades ou memes puros; essa estrutura 'mostrar a ferramenta no início e o resultado no fim' gera retenção por expectativa direta
- exemplos: https://www.youtube.com/watch?v=gFztA2XkdVg seg 1.8 (trecho 864e8b8e.mp4)
- ids: 864e8b8e

### 8. [visual] Close-up direto no produto em embalagem (blister) no início do vídeo
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Inserir quick-shot do produto na embalagem original logo na introdução de vídeos de review ou unboxing.
- por que é novo: Mostra a embalagem comercial da isca antes de usá-la, agregando autoridade e curiosidade tangível.
- exemplos: https://www.youtube.com/watch?v=gFztA2XkdVg seg 1.8 (trecho 73543cf7.mp4)
- ids: 73543cf7

### 9. [visual] Uso de painéis estilo mangá divididos em split-screen com contraste dramático preto e branco (estilo webtoon/mangá seinen)
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Importar recortes de mangá em layout de múltiplos painéis cortados lado a lado usando máscaras de enquadramento dinâmico.
- por que é novo: Apresenta painéis múltiplos de mangá simultaneamente com estética limpa de hachuras que não utilizamos nas nossas edições atuais.
- exemplos: https://www.youtube.com/watch?v=RkLkEUk5AJw seg 217.1 (trecho b5461173.mp4)
- ids: b5461173

### 10. [visual] Split-screen triplo vertical no gancho inicial com podcast e reação do apresentador
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Em vídeos de react ou desmistificação de declarações em podcasts, posicionar dois cortes lado a lado na metade superior (540x960 cada) e o apresentador na metade inferior (1080x960).
- por que é novo: Usamos split-screen duplo ou tela cheia com overlay/PIp, mas não a composição de duas câmeras no topo divididas lado a lado e o apresentador ocupando a metade inferior completa no gancho.
- exemplos: https://www.youtube.com/watch?v=dtlUNhLB1AU seg 0.0 (trecho 6ca3b15f.mp4)
- ids: 6ca3b15f

### 11. [visual] Split-screen com corte rápido inicial de podcast para gancho de curiosidade
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Usar trechos curtos de podcast em tela dividida nos primeiros segundos de vídeos de desmistificação.
- por que é novo: Mostra fontes externas de entrevistas gerando autoridade e debate antes de entrar no assunto.
- exemplos: https://www.youtube.com/watch?v=dtlUNhLB1AU seg 3.8 (trecho e78beb7b.mp4)
- ids: e78beb7b

### 12. [visual] Exibição de artigos de notícias reais (Reuters, Quartz) com recorte em papel/fundo simulando leitura de matéria impressa ou digital na íntegra.
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Inserir recortes reais de jornais ou sites de notícias internacionais com efeito de zoom suave e destaque em texto azul para reforçar autoridade em vídeos informativos.
- por que é novo: Apresenta capturas de tela estilizadas de manchetes e parágrafos de grandes portais de notícias de forma limpa e centralizada.
- exemplos: https://www.youtube.com/watch?v=tm seg 8.9 (trecho 6b6c313d.mp4)
- ids: 6b6c313d

### 13. [visual] Card mockup de caixa de pergunta do Instagram com bordas arredondadas e branding no terço inferior
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Criar um template gráfico reutilizável simulando caixa de pergunta de redes sociais para destacar o gancho e tema da dúvida nos primeiros segundos.
- por que é novo: Nosso acervo possui hyperframes e banners simples, mas não temos o formato nativo de card de caixinha de pergunta/Dúvida de seguidor para abrir vídeos de resposta/Q&A.
- exemplos: https://www.youtube.com/watch?v=8fHmCH50wPI seg 0.0 (trecho 3f487df7.mp4)
- ids: 3f487df7

### 14. [visual] Balão de diálogo estilo citação/boato com tag vermelha 'BOATO' e ícone de descurtida
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Usar balões de fala temáticos onde colocamos mitos/dúvidas comuns dos comentários e carimbamos com selo de 'BOATO' ou 'MITO' para responder de forma dinâmica.
- por que é novo: Aparece primeiro como uma dúvida entre aspas em balão branco e em seguida recebe carimbo vermelho de 'BOATO' com animação e ícone negativo.
- exemplos: https://www.youtube.com/watch?v=jGVnIJxkcSo seg 16.7 (trecho 2d63cf71.mp4)
- ids: 2d63cf71

### 15. [visual] Balão de confirmação com tag azul/verde 'FATO' e ícone de polegar para cima
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Inserir esse card de 'FATO' com texto resumido e ícone de like logo após refutar um boato ou ao dar uma dica certeira no vídeo.
- por que é novo: Complementa a dinâmica do boato com a resolução direta em balão verde/azul trazendo a resposta conclusiva acompanhada da badge 'FATO'.
- exemplos: https://www.youtube.com/watch?v=jGVnIJxkcSo seg 22.8 (trecho 91ac1552.mp4)
- ids: 91ac1552

### 16. [visual] Uso de tags coloridas (verde com joinha e vermelha com dedão para baixo) para contrastar Fatos e Boatos sobre a Reforma Tributária.
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Inserir selos dinâmicos de 'Fato' ou 'Boato' com emojis flutuantes de aprovação/desaprovação ao lado de afirmações polêmicas.
- por que é novo: Diferencia claramente a categoria da desinformação versus verdade com ícones interativos flutuantes.
- exemplos: https://www.youtube.com/watch?v=jGVnIJxkcSo seg 10.6 (trecho 1871cdb6.mp4)
- ids: 1871cdb6

### 17. [visual] Corte transversal do solo 3D revelando sistema radicular e camadas de terra
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Usar animações/renderizações em corte transversal 3D quando explicarmos curiosidades de engenharia, natureza, construção ou biologia para prender retenção.
- por que é novo: Mostra a dinâmica subterrânea (raízes absorvendo e retendo erosão) através de uma fatia geológica 3D em perspectiva isométrica/oblíqua, recurso visual técnico e hipnótico que não temos em nossos assets.
- exemplos: https://www.youtube.com/watch?v=e2H-sIWaqbU seg 35.6 (trecho 877c0be9.mp4)
- ids: 877c0be9

### 18. [visual] Uso de moldura/card centralizado em miniatura sobre fundo desfocado desfocado do próprio anime
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Aplicar em clipes de destaque para focar a atenção do espectador em falas importantes.
- por que é novo: Cria um efeito de enquadramento estilo picture-in-picture dinâmico flutuando no meio de planos de fundo em zoom/blur vertical.
- exemplos: https://www.youtube.com/watch?v=6CfVaYeVu1E seg 26.8 (trecho 534c3d45.mp4)
- ids: 534c3d45

### 19. [jeito_de_falar] Final em loop infinito conectando a última frase com a pergunta de abertura ('e tudo começa com a pergunta de por que...')
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Encerrar o roteiro dos Shorts emendando com a palavra inicial da abertura ('... e tudo começa com: [início]'), aumentando drasticamente a taxa de repetição (loop) e retenção.
- por que é novo: Não temos esse padrão de roteirização para loop perfeito onde o gancho final encaixa sintaticamente na pergunta inicial ('Por que tem pescador...').
- exemplos: https://www.youtube.com/watch?v=F1ih-UH87TQ seg 42.0 (trecho 1d169590.mp3)
- ids: 1d169590

### 20. [visual] Transição de cena mostrando a preparação gastronômica do peixe fisgado (filé e frigideira)
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Inserir b-roll rápido de culinária/preparo ao falar sobre o consumo ou sabor do peixe no final dos roteiros de pesca.
- por que é novo: Fecha o ciclo da narrativa de pesca mostrando o aproveitamento culinário da espécie.
- exemplos: https://www.youtube.com/watch?v=F1ih-UH87TQ seg 32.2 (trecho 8f966a0e.mp4)
- ids: 8f966a0e

### 21. [efeito] Lente de aumento circular destacando detalhe no chão/cenário
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Criar um template/efeito de lupa/zoom circular no centro da tela para evidenciar 'easter eggs', pistas ou criaturas camufladas em cortes de curiosidades/mistério.
- por que é novo: Apresenta uma lupa esférica com bordas esfumaçadas que foca e amplia um ponto de interesse sem cortar o contexto periférico do vídeo.
- exemplos: https://www.youtube.com/watch?v=Hf6LYV-wIEU seg 26.4 (trecho 1a974096.mp4)
- ids: 1a974096

### 22. [visual] Efeito de zoom circular estilo luneta/binóculo destacando o objeto de interesse na cena
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Usar uma máscara de corte circular com borda esfumaçada e leve efeito de lente sobre os clipes principais para destacar o assunto central.
- por que é novo: Foca a atenção do espectador em detalhes específicos no cenário com um design de máscara circular clássico que não temos mapeado exatamente nesse formato.
- exemplos: https://www.youtube.com/watch?v=Hf6LYV-wIEU seg 8.8 (trecho 8674d06d.mp4)
- ids: 8674d06d

### 23. [outro] Estrutura de gancho 'Por que [sujeito] fez [ação inusitada]?' com payoff gastronômico imediato no segundo 1
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Iniciar vídeos no formato 'gancho invertido': abrir com o prato/resultado pronto nos primeiros 2s com a pergunta retórica e em seguida cortar pro início da ação
- por que é novo: Mostra o resultado final pronto e apetitoso no primeiro frame antes de rebobinar para a jornada de pesca/cozinha
- exemplos: https://www.youtube.com/watch?v=TltsQH256W4 seg 0.0 (trecho 97eeb6da.mp4)
- ids: 97eeb6da

### 24. [visual] Uso de aula técnica complexa de exatas como plano de fundo para narrativa humorística.
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Utilizar vídeos de palestras ou aulas avançadas reais como fundo visual para prender a atenção com contraste cômico.
- por que é novo: Contraste forte entre o visual hiper-técnico (lousa cheia de cálculos de geometria/engenharia) e uma história/piada informal do cotidiano.
- exemplos: https://www.youtube.com/watch?v=PuPjI seg 2.5 (trecho 9b9eb4f1.mp4)
- ids: 9b9eb4f1

### 25. [efeito] Lente de aumento/zoom esférico tipo raio-X mostrando anatomia interna
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Criar uma máscara circular animada com borda difusa e leve refração que revela a camada interna/órgãos de um personagem ou objeto quando o roteiro explicar funcionamento interno
- por que é novo: Não temos efeito de lupa esférica semitransparente com recorte de camada interna (anatomia/órgãos/mecanismo interno) aplicada sobre o modelo 3D em movimento
- exemplos: https://www.youtube.com/watch?v=wyR18FmRm84 seg 7.6 (trecho cee8138a.mp4)
- ids: cee8138a

### 26. [jeito_de_falar] Hook em fofoca íntima e direta ('Amiga, você não sabe da maior!')
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Adicionar variações de hooks no roteiro com 'Amiga, você não sabe...' ou 'Gente, cês não tão entendendo...' para shorts de resumo cómico
- por que é novo: Nossas intros costumam ser narrativas ou ganchos impessoais; abrir simulando confidência/fofoca direta entre amigas prende retenção imediata em vídeos de anime/comédia
- exemplos: https://www.youtube.com/watch?v=fyQTRywBafk seg 0.0 (trecho 5ea9d470.mp3)
- ids: 5ea9d470

### 27. [visual] Texto fixo de reflexao/motivacional na parte superior e inferior com fonte amarela estilo serifada sobre barras pretas
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Criar um template de layout com faixas pretas em cima e embaixo contendo frases de impacto em fonte amarela com serifas para videos de reflexao
- por que é novo: Usa moldura preta minimalista superior e inferior estilo Reels motivacional classico que nao temos padronizado em nossa biblioteca de legendas
- exemplos: https://www.youtube.com/watch?v=lctBH15WuGY seg 0.0 (trecho 2c732518.mp4)
- ids: 2c732518

### 28. [outro] Revelação reversa: plano fechado em detalhe misterioso seguido de zoom out/afastamento para revelar o contexto gigante
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Em roteiros de mistério/curiosidades, abrir os primeiros 15s gravando em macro o objeto estranho e só no meio/fim abrir a câmera revelando que está dentro de uma árvore enorme.
- por que é novo: Nossos cortes costumam começar pelo plano aberto ou contexto geral e depois dar zoom; aqui a ordem é invertida, gerando curiosidade sobre onde o objeto misterioso está cravado.
- exemplos: https://www.youtube.com/watch?v=S1B9qKMdNy0 seg 1.6 (trecho 58194f88.mp4)
- ids: 58194f88

### 29. [visual] Texto fixo centralizado e em caixa alta na tela 'what the heck is this???' durante todo o início do vídeo para reter atenção.
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Usar texto centralizado em fonte Impact/Montserrat-Black com fundo semitransparente no topo/meio da tela no início de vídeos misteriosos.
- por que é novo: Mantém uma pergunta instigante na tela fixada em caixa alta estilo legenda viral de TikTok para curiosidade instantânea.
- exemplos: https://www.youtube.com/watch?v=S1B9qKMdNy0 seg 0.0 (trecho ec275e51.mp4)
- ids: ec275e51

### 30. [visual] Cena de encerramento em lineup cinematográfico reunindo todos os itens/personagens citados em pose de encarada
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Em vídeos de lista/top 5 (personagens, criaturas, itens), gerar uma imagem final gerada por IA agrupando os 5 elementos juntos encarando a tela para fixar a retenção e abrir a pergunta nos comentários.
- por que é novo: Em vez de apenas colocar um texto de CTA final ou mascote, o vídeo compõe um quadro cinematográfico com os 5 peixes citados olhando para a câmera no fundo do rio com o texto 'AGORA ME CONTA'.
- exemplos: https://www.youtube.com/watch?v=SDvVwZbXoPU seg 59.0 (trecho 2fa472e4.mp4)
- ids: 2fa472e4

### 31. [jeito_de_falar] Abertura conversacional e direta chamando audiência ('Saca só, meu povo:') em tom de fofoca/relato em primeira pessoa
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Adicionar nos prompts de roteiro da IA a opção de roteiro POV/personagem ('Eu fiz isso...', 'Meu pai...'), gerando maior engajamento e retenção imediata em clipes de séries de drama/resgate.
- por que é novo: Nossas intros em intros_voz são hooks padronizados de suspense/pergunta. Esse formato finge que o narrador é a própria personagem do clipe contando o drama familiar ('meu pai corre pra tentar me salvar').
- exemplos: https://www.youtube.com/watch?v= seg 0.0 (trecho 1593ef6c.mp3)
- ids: 1593ef6c

### 32. [jeito_de_falar] Gancho reflexivo de abertura em formato de enigma ('Por que uma garota cortaria o próprio cabelo...')
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Em roteiros dramáticos, iniciar narrando a ação mais chocante do clímax em forma de pergunta 'Por que fulano faria X?' antes de contextualizar a história.
- por que é novo: Foca a atenção imediatamente em uma ação bizarra/extrema que acontece no clímax do vídeo, gerando alta retenção inicial.
- exemplos: https://www.youtube.com/watch?v=Th2v0WC6KD4 seg 0.0 (trecho 3a4c9173.mp3)
- ids: 3a4c9173

### 33. [visual] Cartas com ícones de raio-X de mãos (pedra, papel, tesoura) flutuando no espaço com fundo cósmico estrelado
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Criar overlays PNG com cartas pretas e mãos estilizadas em neon azul/rosa para vídeos de apostas ou jogos mentais.
- por que é novo: Uso de gráficos customizados em formato de cartas de baralho com overlay de esqueleto/mão estilo anime de apostas (Kaiji)
- exemplos: https://www.youtube.com/watch?v=NUK4YwordO8 seg 537.9 (trecho 3299f1c9.mp4)
- ids: 3299f1c9

### 34. [visual] Efeito de desfoque/borrão de velocidade horizontal (motion blur/speed lines estilo anime) aplicado em tomada de corrida (imagem 6)
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Aplicar filtro de motion blur direcional horizontal com aumento de contraste em cenas de fuga ou correria rápida nos shorts.
- por que é novo: Dá uma sensação extrema de velocidade e desespero que não temos nas nossas cenas de transição padrão.
- exemplos: https://www.youtube.com/watch?v=uktkv16b4CI seg 1106.7 (trecho d1531af0.mp4)
- ids: d1531af0

### 35. [visual] Screenshot de post de rede social (Twitter/X) com avatar, nome de usuário, verificado e texto formatado ocupando o frame central
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Importar tweets ou posts de figuras públicas/especialistas relevantes como imagem estática de fundo ou elemento central com zoom sutil para introduzir o tema.
- por que é novo: Apresenta um post real impresso na tela como gancho visual principal para prender a atenção com autoridade e credibilidade.
- exemplos: https://www.youtube.com/watch?v=mi8WVMnQTqc seg 0.3 (trecho cc06835a.mp4)
- ids: cc06835a

### 36. [visual] Uso de bonecos silhueta personalizados com ícones internos dinâmicos (ampulheta, balança, símbolos de poder) representando o estado interno dos personagens
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Criar templates de silhuetas em vetor SVG com slots centrais para ícones/emojis temáticos para explicar conceitos abstratos
- por que é novo: Mostra visualmente o 'status' ou poder atual do personagem de forma esquemática e limpa sem poluir a cena
- exemplos: https://www.youtube.com/watch?v=OddvFXKD seg 355.3 (trecho a2a060a4.mp4)
- ids: a2a060a4

### 37. [visual] Representação de memórias ou futuros alternativos como um rolo de filme/tiras de película fotográfica flutuando
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Usar molduras de tira de filme horizontal com miniaturas de cenas ao abordar viagens no tempo ou flashbacks em massa.
- por que é novo: Usa a metáfora visual clássica de rolo de filme para mostrar visão de múltiplos momentos futuros ou memórias acessadas simultaneamente.
- exemplos: https://www.youtube.com/watch?v=OddvFXKD seg 592.1 (trecho c52ff6cb.mp4)
- ids: c52ff6cb

### 38. [visual] Janela circular ornamentada com moldura clássica/antiga no canto superior exibindo a figura da 'Entidade/Criadora' (Ancestral Ymir) observando os eventos
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Colocar um avatar/mascote em um medalhão circular ornamentado no canto da tela comentando os acontecimentos como se assistisse de camarote.
- por que é novo: Isola um observador onisciente em um selo circular estilizado no canto da tela, simulando uma 'câmera de segurança divina' ou espectadora da história.
- exemplos: https://www.youtube.com/watch?v=OddvFXKD seg 1539.6 (trecho efdd18d4.mp4)
- ids: efdd18d4

### 39. [visual] Partículas brilhantes flutuantes (fireflies/embers) sobrepostas por todo o vídeo
- visto em 1 vídeo(s) · nota máx. 8 · modelos: gemini
- como aplicar: Sobrepor um efeito de partículas brilhantes translúcidas em looping em toda a track de vídeo principal.
- por que é novo: Adiciona uma camada visual atmosférica contínua de partículas luminosas subindo, aumentando o valor de produção e dinamismo visual de cenas estáticas ou geradas por IA.
- exemplos: https://www.youtube.com/watch?v=-gUtUW2woXo seg 87.2 (trecho fa80ab88.mp4)
- ids: fa80ab88

### 40. [visual] Texto acadêmico em inglês com trechos destacados em marca-texto rosa vivo
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Inserir prints de páginas de teses ou artigos com sobreposição de efeito de marca-texto rosa transparente nas frases-chave.
- por que é novo: Não utilizamos captura de artigo/ensaio real com marcações em destaque fluorescente para dar tom analítico.
- exemplos: https://www.youtube.com/watch?v=ct6Yu61rlJw seg 430.2 (trecho dabcda7e.mp4)
- ids: dabcda7e

(+ 456 grupo(s) mais fracos: vistos em 1 vídeo só; ficam no acervo.jsonl)
