# Aprendizado com os parceiros — PARA IMPLEMENTAR (refeito a cada rodada; não editar à mão)

Atualizado 23/12/2026 07:36. Gerado por D:\video-fila\aprendizado.py.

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

## A. Aprovados (pela dona ou sozinho: os melhores de cada dia, nota >= 7) (4)

### 1. [visual] Tela de UI de jogo/smartphone detalhada com lista de itens colecionáveis e pontuações
- visto em 1 vídeo(s) · nota máx. 9 · modelos: claude-sonnet
- como aplicar: Criar templates de cards de inventário ou loja com preços em pontos (pt) para listas de comparação em vídeos de ranking.
- por que é novo: Mostra interface limpa estilo menu de RPG com ícones de gemas e pontuação em caixas organizadas.
- exemplos: https://www.youtube.com/watch?v=BLTigDzj4Ds seg 490.9 (trecho d5e4b1ab.mp4)
- ids: d5e4b1ab

### 2. [visual] Planta baixa arquitetônica 2D com marcações de posicionamento e avatares flutuantes
- visto em 1 vídeo(s) · nota máx. 9 · modelos: claude-sonnet
- como aplicar: Usar mapas estilizados de plantas baixas com avatares circulares e setas para explicar estratégias, rotas ou locais em histórias.
- por que é novo: Usa mapa de planta de edifício (layout de hotel/quarto) com setas indicando posições estratégicas de personagens.
- exemplos: https://www.youtube.com/watch?v=BLTigDzj4Ds seg 631.2 (trecho 505afffa.mp4)
- ids: 505afffa

### 3. [visual] Inclusão de interface de rede social fictícia detalhada no celular (Instagram/Aniplogaram) com contagem de curtidas e hashtags
- visto em 1 vídeo(s) · nota máx. 8 · modelos: claude-sonnet
- como aplicar: Criar overlays em formato de tela de smartphone com interface simulada de redes sociais para destacar itens ou momentos cômicos da história.
- por que é novo: Não utilizamos telas detalhadas de aplicativos com posts simulados de comida/cenas do anime na nossa pipeline atual.
- exemplos: https://www.youtube.com/watch?v=Fk96OWT0 seg 655.0 (trecho 066a2eb3.mp4)
- ids: 066a2eb3

### 4. [visual] Uso de avental temático personalizado com personagem (Shibainu) em cena cotidiana
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Adicionar stickers ou textos humorísticos em acessórios de personagens (aventais, bonés) quando a cena exigir contraste cômico.
- por que é novo: Foca em elementos de humor visual sutis nos figurinos dos personagens em cenas caseiras.
- exemplos: https://www.youtube.com/watch?v=Fk96OWT0 seg 1528.0 (trecho 1cf04b42.mp4)
- ids: 1cf04b42

## B. Candidatos (sem resposta em 24 h): 432 grupo(s), os 40 mais fortes

### 1. [visual] Paleta de cores dessaturada e sombria para atmosfera de terror
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar preset de correção de cor com dessaturação e tons frios/escuros para aplicar em cenas de suspense e terror, especialmente em narrativas mais sérias.
- por que é novo: Uso consistente de tons escuros, azulados e cinzentos para criar mood de terror psicológico. Nossos overlays têm cores vibrantes (electric, fire), não tons sombrios narrativos.
- exemplos: https://www.youtube.com/watch?v=PxPZcsHTgAE seg 1532.7 (trecho 5e73a180.mp4)
- ids: 5e73a180

### 2. [visual] Personagem creepy com design perturbador como antagonista visual
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar versão 'horror' do mascote ou personagens antagonistas assustadores para usar em narrativas de terror, como reveal final ou jump scare visual.
- por que é novo: Design de personagem assustador (rosto pálido, sorriso perturbador, olhos grandes) como payoff visual. Nosso mascote tem poses emocionais mas não tem versão genuinamente assustadora/perturbadora.
- exemplos: https://www.youtube.com/watch?v=PxPZcsHTgAE seg 9707.4 (trecho ae7a7955.mp4)
- ids: ae7a7955

### 3. [visual] Uso de elementos gráficos de ambiente (ex: chuva) integrados à animação.
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Usar overlays de partículas (chuva, neve, poeira) em cenas de transição ou ambientação.
- por que é novo: Nossas animações são estáticas; adicionar efeitos climáticos dinâmicos aumenta a imersão.
- exemplos: https://www.youtube.com/watch?v=PxPZcsHTgAE seg 7663.7 (trecho 71f82141.mp4)
- ids: 71f82141

### 4. [efeito] Objeto 3D com energia/fogo roxo envolvendo (377s)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Para momentos de poder mágico, itens importantes sendo revelados, ou objetos místicos. Combinar partículas de fogo roxo com glow intenso
- por que é novo: Temos fx_fire genérico, mas não temos efeito de energia/chamas coloridas (roxo/magenta) envolvendo objeto específico como um selo ou item místico
- exemplos: https://www.youtube.com/watch?v=5uemizbPJtM seg 377 (trecho a86e030f.mp4)
- ids: a86e030f

### 5. [efeito] Aura dourada/amarela envolvendo personagens (494s)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Para power-ups, transformações, momentos épicos. Overlay de partículas douradas + glow amarelo intenso ao redor do sujeito
- por que é novo: Temos fx_anger, fx_blush, mas não temos aura de poder/energia dourada envolvendo personagem inteiro com partículas
- exemplos: https://www.youtube.com/watch?v=5uemizbPJtM seg 494 (trecho 26af6c71.mp4)
- ids: 26af6c71

### 6. [visual] Bordas desfocadas (vinheta escura) em cenas dramáticas
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Adicionar overlay de vinheta escura (bordas desfocadas) em momentos de tensão, revelação ou cenas emocionais pesadas. Pode ser um preset 'anime_drama' que aplica automaticamente em histórias de suspense/drama
- por que é novo: Vocês têm overlays diversos mas não vi vinheta/borda escurecida sendo usada sistematicamente para criar tensão visual. Aqui está presente em praticamente todos os quadros, criando um efeito cinematográfico de 'anime dramático'
- exemplos: https://www.youtube.com/watch?v=PsNqKB seg 115.3 (trecho 40a28bc2.mp4)
- ids: 40a28bc2

### 7. [visual] Padrões gráficos repetidos como papel de parede (hexágonos vermelhos com texto)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar backgrounds com padrões temáticos repetidos para dar identidade visual forte em segmentos específicos. Útil para enfatizar marca/canal ou criar atmosfera específica.
- por que é novo: Background preenchido com pattern repetitivo estilizado (hexágonos com texto japonês). Nossos fundos são mais sólidos ou com overlays pontuais.
- exemplos: https://www.youtube.com/watch?v=n29SjmSm8k4 seg 413.5 (trecho 20f3e515.mp4)
- ids: 20f3e515

### 8. [visual] Uso de elementos gráficos de sinalização (placas de aviso)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Criar overlays de placas de aviso ou sinalização industrial para destacar pontos importantes ou avisos no vídeo.
- por que é novo: Cria um ambiente visualmente rico e temático, funcionando como um 'cenário' para o texto.
- exemplos: https://www.youtube.com/watch?v=n29SjmSm8k4 seg 413.5 (trecho 166c3038.mp4)
- ids: 166c3038

### 9. [visual] Blur desfocado nas bordas simulando folhagem em primeiro plano
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Adicionar overlay de blur verde/orgânico nas bordas em cenas de exploração ou revelação para criar profundidade cinematográfica
- por que é novo: Não temos esse efeito de profundidade de campo com blur orgânico nas bordas para simular perspectiva através de vegetação/objetos
- exemplos: https://www.youtube.com/watch?v=Tp2S7yqX9uU seg 188.4 (trecho c8de7901.mp4)
- ids: c8de7901

### 10. [visual] Efeito de glitch/aberração cromática em transições
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Aplicar o efeito de glitch em momentos de 'perigo' ou 'falha' na narrativa do vídeo, focando em objetos específicos da cena.
- por que é novo: Embora tenhamos 'glitch', o uso aqui é aplicado de forma sutil em elementos específicos da cena para simular falha de sinal, não apenas como transição de corte.
- exemplos: https://www.youtube.com/watch?v=FvSo6xIUrW8 seg 6020.7 (trecho 5869b455.mp4)
- ids: 5869b455

### 11. [visual] Mistura de cenas de anime clássico (Inuyasha) com filtros/tratamento nostálgico
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Incorporar clipes de animes clássicos/nostálgicos dos anos 90-2000 para narrativas que explorem temas retrô ou comparações. Manter estética original para efeito nostálgico
- por que é novo: Usam footage de anime antigo com aparência preservada (grão, cores vintage). Não é AI-generated nem editado pesadamente
- exemplos: https://www.youtube.com/watch?v=-QscVCm77-E seg 182.8 (trecho 2b3dac4d.mp4)
- ids: 2b3dac4d

### 12. [efeito] Filtro de dessaturação seletiva (Preto e Branco) para flashbacks ou contexto histórico
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Aplicar filtro P&B em cenas de flashback (como no segundo 182.8 e 2741.7) para criar contraste narrativo.
- por que é novo: Diferencia visualmente o que é narração de fatos passados vs. a cena atual do vídeo sem precisar de avisos em texto.
- exemplos: https://www.youtube.com/watch?v=-QscVCm77-E seg 182.8 (trecho ff2af51f.mp4)
- ids: ff2af51f

### 13. [visual] Legendas em coreano com formatação bold amarela/vermelha integradas à cena
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Adicionar variações de legendas bold em amarelo (#FFD700) e vermelho (#FF0000) para momentos de tensão/drama. Posicionar estrategicamente na tela como elemento de composição, não só na parte inferior
- por que é novo: Vocês têm legendas em português, mas esse estilo de legenda colorida em bold (amarelo e vermelho intenso) com posicionamento integrado à composição visual não está na lista de recursos
- exemplos: https://www.youtube.com/watch?v=A seg 419.5 (trecho f057c2b1.mp4)
- ids: f057c2b1

### 14. [efeito] Filtro de hachura/desenho (sketch) em momentos de tensão
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Aplicar um overlay de textura de hachura (sketch) com opacidade reduzida em cenas de impacto ou revelação dramática.
- por que é novo: O vídeo aplica uma textura de linhas cruzadas sobre a imagem para enfatizar a seriedade ou vilania do personagem, algo que não usamos.
- exemplos: https://www.youtube.com/watch?v=A seg 587.3 (trecho 51ba4f54.mp4)
- ids: 51ba4f54

### 15. [jeito_de_falar] Uso de 'meu amor' como interjeição no meio da narração
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Inserir 'meu amor', 'meu bem', 'meu anjo' em momentos de contraste ou ironia na narração, especialmente quando contando algo surpreendente ou absurdo
- por que é novo: Não temos esse tipo de tratamento carinhoso/irônico inserido naturalmente na narração. É diferente de gírias - é um jeito mais pessoal e próximo de falar
- exemplos: https://www.youtube.com/watch?v=hWvBvihSBBI seg 13.0 (trecho 45ba1f30.mp3)
- ids: 45ba1f30

### 16. [som] Uso de trilha sonora que muda conforme o tom da história
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Sincronizar a trilha sonora com as viradas do roteiro, usando cortes secos na música para enfatizar momentos de impacto.
- por que é novo: A trilha acompanha a mudança de humor (do engraçado ao emocionante), reforçando a mensagem de cada cena.
- exemplos: https://www.youtube.com/watch?v=hWvBvihSBBI seg 1.9 (trecho fb5c7241.mp3)
- ids: fb5c7241

### 17. [som] Inserção de áudios de memes clássicos brasileiros (Poeira, Poeira)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Identificar momentos de clímax ou ironia no roteiro e inserir trechos curtos (1-2 segundos) de músicas ou memes brasileiros icônicos para pontuar a piada.
- por que é novo: O vídeo insere um áudio de música popular brasileira (Ivete Sangalo) como efeito sonoro cômico no meio da narração, algo que não fazemos.
- exemplos: https://www.youtube.com/watch?v=ZPe6hDe seg 37.9 (trecho 175ea6b1.mp3)
- ids: 175ea6b1

### 18. [outro] Narrativa totalmente visual sem narração, construída apenas com cortes rápidos e legendas de palavra única
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar compilações de momentos de anime sem narração, usando legendas de palavra única para pontuar emoções, reações ou comparações. Funciona para formato 'wait for it' ou 'spot the difference'
- por que é novo: Nossos vídeos dependem muito de narração. Este formato conta história inteira (comparação/piada) só com imagens e palavras-chave estratégicas
- exemplos: https://www.youtube.com/watch?v=3RQesG8rf seg 0 (trecho 96b1305f.mp4)
- ids: 96b1305f

### 19. [visual] Cor amarela/verde limão vibrante no texto em tela
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Testar essa cor #DFFF00 ou similar nas palavras-chave das legendas em vídeos outdoor/pesca/aventura pra criar contraste máximo com céu/água
- por que é novo: Usamos legendas mas não essa paleta amarelo-limão neon que contrasta forte com fundo natural/azul. É diferente do nosso padrão de cores elétricas (00d1ff, 22c55e, etc).
- exemplos: https://www.youtube.com/watch?v=5xMXse-MLnQ seg 2.0 (trecho 96e2096c.mp4)
- ids: 96e2096c

### 20. [visual] Filtro preto e branco com destaque em vermelho (color grading seletivo)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Usar em momentos de flashback ou memórias emocionais, aplicando dessaturação total exceto em elementos-chave (sangue, objetos importantes)
- por que é novo: Não temos esse estilo de color grading dramático com cores seletivas na nossa biblioteca de overlays
- exemplos: https://www.youtube.com/watch?v=lm seg 15.6 (trecho e2da3e87.mp4)
- ids: e2da3e87

### 21. [visual] Uso de legendas centralizadas na parte inferior com fonte fina e elegante
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Adotar uma fonte sem serifa mais leve e fina, centralizada na parte inferior, para momentos de narrativa mais séria ou épica.
- por que é novo: Nossas legendas atuais costumam ser mais agressivas ou coloridas; este estilo minimalista traz um ar de 'cinematográfico' e premium para o conteúdo.
- exemplos: https://www.youtube.com/watch?v=lm seg 46.7 (trecho 6c102431.mp4)
- ids: 6c102431

### 22. [visual] Transição de flash branco intenso para introduzir mudança de cena/momento dramático
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Usar flash branco (fade to white rápido + fade out) para marcar reviravoltas ou saltos temporais importantes. Mais dramático que corte seco. Pode combinar com deep_boom do nosso sfx
- por que é novo: Temos fx_blinds e brushstroke mas não um flash branco puro de transição dramática. Nossos transitions são mais mecânicos
- exemplos: https://www.youtube.com/watch?v=UiXzYcOapJw seg 1362.4 (trecho f4a058bc.mp4)
- ids: f4a058bc

### 23. [visual] Transição de cena com efeito de 'filme antigo' (ruído/risco vertical)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Adicionar uma camada (overlay) de 'film grain' ou 'vertical scratch' com opacidade baixa durante as trocas de cena mais importantes.
- por que é novo: Dá uma textura cinematográfica e orgânica, diferenciando-se de transições digitais comuns.
- exemplos: https://www.youtube.com/watch?v=UiXzYcOapJw seg 90.8 (trecho df8c7abb.mp4)
- ids: df8c7abb

### 24. [visual] Balão de fala/pensamento com texto curto saindo do personagem
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar overlays de balões de fala (comic-style) que aparecem próximos aos personagens nos momentos de diálogo ou dúvida, especialmente em narrativas. Posicionar dinamicamente conforme a posição do personagem
- por que é novo: Não temos balões de fala interativos saindo dos personagens. Usamos apenas texto na tela com caixa preta
- exemplos: https://www.youtube.com/watch?v=GNBnDbjRbTc seg 232.0 (trecho b7a21b00.mp4)
- ids: b7a21b00

### 25. [visual] Máscara circular centralizada com fundo escuro/desfocado ao redor (efeito holofote)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Usar em momentos de revelação importante ou foco dramático em um personagem específico. Adicionar como overlay circular com gradiente radial de transparência. Combina bem com zoom lento
- por que é novo: Temos fx_blinds e outros overlays mas não temos máscara circular de foco tipo 'spotlight' que isola personagem central com bordas escurecidas
- exemplos: https://www.youtube.com/watch?v=y-Km5F8MT4I seg 1395.2 (trecho 4b802830.mp4)
- ids: 4b802830

### 26. [outro] Transição de 'cortina' ou 'wipe' suave entre cenas de impacto
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Utilizar transições de 'slide' ou 'wipe' com suavização (ease-in-out) em vez de cortes secos em momentos de transição de narrativa.
- por que é novo: Nossas transições são muito focadas em efeitos de 'glitch' ou 'impact'; esta transição mais limpa ajuda a manter a fluidez em montagens de cenas dramáticas.
- exemplos: https://www.youtube.com/watch?v=y-Km5F8MT4I seg 1023.2 (trecho bfd2783c.mp4)
- ids: bfd2783c

### 27. [visual] Texto de apresentação de personagem no quadro (nome do personagem em legenda estilizada)
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar overlay de texto que apresenta o nome do personagem quando ele aparece pela primeira vez ou em momentos-chave. Usar fonte bold com contorno, posicionado na parte inferior do personagem. Aplicar em vídeos com múltiplos personagens para o público acompanhar melhor.
- por que é novo: Não temos legendas que identificam/apresentam personagens específicos do anime durante a narração. Nossos overlays são de contexto geral (fx_anger, fx_comment, etc), não de identificação de personagem.
- exemplos: https://www.youtube.com/watch?v=ksY2B2DuMrM seg 3.5 (trecho eefa94f2.mp4)
- ids: eefa94f2

### 28. [visual] Grading cinematográfico pesado com verde/azul dessaturado
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Para vídeos de anime/manhwa históricos ou dramáticos, aplicar LUT cinematográfica de época. Eleva percepção de qualidade de produção e diferencia do padrão RGB saturado que usamos
- por que é novo: Correção de cor profissional estilo filme histórico/drama coreano (tons frios esverdeados nas cenas externas, âmbar escuro nas internas) - não é simples filtro, é grading técnico
- exemplos: https://www.youtube.com/watch?v=EFKx seg 14.0 (trecho 889537ff.mp4)
- ids: 889537ff

### 29. [visual] Vinheta vertical de equalizer/barras animadas no fundo
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar overlay de barras verticais animadas (estilo equalizer) para momentos climáticos ou finais de vídeo. Adicionar em overlays/ como fx_equalizer_vertical
- por que é novo: Não temos barras de equalizer verticais animadas como overlay de fundo. Temos fx_bokeh, fx_blinds e outros overlays, mas não esse padrão específico de barras verticais iluminadas
- exemplos: https://www.youtube.com/watch?v=bkJ1AkPVDdk seg 136 (trecho db75ed40.mp4)
- ids: db75ed40

### 30. [outro] Uso de cenas cinematográficas de cinebiografias como B-Roll
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Ao contar histórias de personalidades, buscar cenas de filmes biográficos (biopics) para intercalar com fatos reais, melhorando a estética do Short.
- por que é novo: Em vez de usar apenas imagens reais (que podem ter qualidade baixa), o vídeo usa cenas de filmes (Pelé: O Nascimento de uma Lenda) para ilustrar a história com alta qualidade visual.
- exemplos: https://www.youtube.com/watch?v=bkJ1AkPVDdk seg 8.1 (trecho 1d5a8e3e.mp4)
- ids: 1d5a8e3e

### 31. [visual] Tela com fundo de bolinhas coloridas e texto em japonês sobreposto
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar overlay com padrão de bolinhas gradiente (rosa/laranja/azul) para momentos fofos, românticos ou de apresentação de personagem. Combinar com texto na tela
- por que é novo: Não temos overlay de fundo com padrão de bolinhas coloridas (estilo shoujo manga). É diferente dos nossos fundos bokeh ou brushstroke
- exemplos: https://www.youtube.com/watch?v=k9QRw6jL0i8 seg 1941.1 (trecho 59d9e5da.mp4)
- ids: 59d9e5da

### 32. [visual] Círculos vermelhos animados destacando personagens específicos em diagrama
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar overlay animado de círculo vermelho que cresce/pulsa para destacar pontos específicos em diagramas de relacionamento, mapas mentais ou infográficos complexos nos nossos vídeos
- por que é novo: Não temos esse tipo de animação de círculos vermelhos para destacar elementos em diagramas/esquemas complexos. Nossos overlays são mais genéricos (fx_impact, fx_exclaim)
- exemplos: https://www.youtube.com/watch?v=ogvlad5U6Wo seg 907.6 (trecho 4dda6b52.mp4)
- ids: 4dda6b52

### 33. [visual] Sobreposição de imagens (transparência) para comparar cenas ou mostrar evolução
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Usar o efeito de 'blend' ou opacidade em imagens de apoio para mostrar camadas de informação sem trocar o fundo bruscamente.
- por que é novo: O vídeo sobrepõe quadros de mangá com opacidade reduzida, criando uma transição fluida entre o contexto e o detalhe.
- exemplos: https://www.youtube.com/watch?v=ogvlad5U6Wo seg 209.4 (trecho 43ef4666.mp4)
- ids: 43ef4666

### 34. [jeito_de_falar] Apelidos depreciativos recorrentes: 'pequeno gênio', 'lesado', 'amadora', 'novata' aplicados aos personagens
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar apelidos irônicos para personagens baseados em suas ações durante o vídeo (ex: 'nosso estrategista', 'a expert', 'o corajoso')
- por que é novo: Usamos descrições neutras. Esses apelidos irônicos criam voz narrativa mais opinativa e divertida, humanizam a narração
- exemplos: https://www.youtube.com/watch?v=5q5EvV0mQpM seg 15 (trecho 9ad90965.mp3)
- ids: 9ad90965

### 35. [efeito] Emojis de exclamação rastreados na cabeça do personagem
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Usar a ferramenta de rastreamento de movimento (motion tracking) para fixar emojis de reação (exclamação, raiva) diretamente nos personagens.
- por que é novo: Nossos emojis costumam ser estáticos ou overlays simples; aqui eles acompanham o movimento da cabeça (tracking), reforçando a reação.
- exemplos: https://www.youtube.com/watch?v=5q5EvV0mQpM seg 9.0 (trecho 6e80f432.mp4)
- ids: 6e80f432

### 36. [visual] Cristal luminoso com efeito prisma iridescente/arco-íris
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Usar quando aparecer itens raros, artefatos mágicos, momentos de revelação de poder especial. Adicionar como overlay com brilho nas bordas para destacar objetos importantes
- por que é novo: Vocês têm vários efeitos de luz (fx_bokeh, fx_hearts, magic_sparkle) mas não têm esse efeito específico de cristal com refração arco-íris que dá sensação de item raro/místico
- exemplos: https://www.youtube.com/watch?v=zBc3SQBWSdA seg 1686.1 (trecho d4e4944d.mp4)
- ids: d4e4944d

### 37. [visual] Inserção de meme de cultura pop real (Thanos) no meio de conteúdo de anime
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Inserir frames de memes de filmes/séries reais (não só anime/desenho) nos vídeos quando fizer sentido narrativamente. Pode ser chocante e viral.
- por que é novo: Vocês têm memes em png e áudio, mas esse vídeo insere um meme de live-action (rosto do Thanos) no fluxo de anime. É um crossover inesperado que quebra o padrão visual.
- exemplos: https://www.youtube.com/watch?v=GGYTFwvL seg 606.3 (trecho c4ca1aa5.mp4)
- ids: c4ca1aa5

### 38. [visual] Uso de clipes de filme/produção cinematográfica de alta qualidade como base visual
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar biblioteca de clipes de domínio público ou licenciados de filmes/séries para usar como fundo em narrativas dramáticas. Categorizar por mood: suspense, ação, drama, fantasia. Integrar na pasta 'movie_clips'.
- por que é novo: Usamos fillers gerados por IA e alguns memes, mas não clipes reais de produções cinematográficas como recurso visual principal para storytelling.
- exemplos: https://www.youtube.com/watch?v= seg 7.1 (trecho 5616b485.mp4)
- ids: 5616b485

### 39. [visual] Silhueta dramática com explosão dourada de fundo
- visto em 1 vídeo(s) · nota máx. 7 · modelos: claude-sonnet
- como aplicar: Criar overlays de silhueta + explosão de luz para momentos de revelação ou transformação de personagem. Combina com seus fx_impact mas com estética mais limpa
- por que é novo: Diferente dos seus fundos de anime gerados. É silhueta pura (sem detalhes) com explosão de luz radiante atrás, criando impacto épico
- exemplos: https://www.youtube.com/watch?v=OD0R2q97wRw seg 210.6 (trecho 6183bab3.mp4)
- ids: 6183bab3

### 40. [visual] Moldura de painel de mangá sobreposta a fundo texturizado
- visto em 1 vídeo(s) · nota máx. 7 · modelos: gemini
- como aplicar: Em vez de preencher a tela toda com o scan do mangá, centralizar o quadro com um stroke branco e usar um overlay de 'paper texture' ou 'noise' no fundo.
- por que é novo: O vídeo isola quadros do mangá em uma 'janela' centralizada com borda branca, usando um fundo de ruído/textura cinza para evitar distrações e dar profundidade.
- exemplos: https://www.youtube.com/watch?v=OD0R2q97wRw seg 1052.8 (trecho c95d5bb4.mp4)
- ids: c95d5bb4

(+ 392 grupo(s) mais fracos: vistos em 1 vídeo só; ficam no acervo.jsonl)
