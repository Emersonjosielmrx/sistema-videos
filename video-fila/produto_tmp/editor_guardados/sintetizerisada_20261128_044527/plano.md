# Plano de Edição — Agenda IA (`sintetizerisada_20261128_044527`)

## Informações Gerais
- **Produto**: Agenda IA
- **Duração Total**: 32.51 segundos (976 frames a 30 fps)
- **Paleta Oficial**:
  - Destaque/Marca: `#FFA94D` (laranja suave)
  - Apoio/Fundo escuro: `#1F2937` (cinza azulado escuro)
  - Superfície dos cards: `rgba(15, 23, 42, 0.92)`
  - Texto principal: `#FFFFFF` / Texto destaque: `#FFA94D` / Texto sobre pílula: `#111827`
- **Safe Zone**: Margens laterais x = 60 a 1020, vertical y = 150 a 1580.
- **Piso tipográfico**: Mínimo 32 px em absolutamente todo texto, títulos >= 48 px, cards >= 34 px.
- **Áudio**: `narracao.mp3` contínua; `trilha.mp3` (volume 0.09 com fala, 0.20 sem fala).

---

## Cena 0 (0.00s – 4.95s / Frames 0 – 148)
- **Tipo**: `pergunta`
- **Fala**: "Dois clientes querem o mesmo horário e você perde a vez?"
- **Composição**: **a) Texto cinético tela cheia sobre foto escurecida + simulação de choque de horários**
- **Fundo**: `img_0.jpg` com push-in cinematográfico Ken Burns contínuo (zoom 1.00 → 1.07), overlay protetor de alto contraste.
- **Elementos e Sincronia**:
  - *0.00s*: Barra de progresso no topo (y=150) + Badge de gancho no topo (y=175) + Título COMPLETO já visível: "DOIS CLIENTES QUEREM" / "O MESMO HORÁRIO?" sem atraso ou corte.
  - *0.20s* (frame 6): Balão Cliente 1 entra com elastic pop: "Tem vaga hoje às 14h?".
  - *0.60s* (frame 18): Balão Cliente 2 entra com elastic pop: "Quero agendar às 14h também!".
  - *1.00s* (frame 30): Tag central de alerta: "⚠️ CONFLITO DE HORÁRIO DETECTADO".
  - *1.83s* (frame 55): Badge de dor B2B: "🚨 E VOCÊ PERDE O CLIENTE?" com mola e tremor sutil.
- **Legenda Karaokê**: Base em y=1560, ativa e visível continuamente até 4.58s (corte exato para Cena 1).
- **Transição**: Wipe dinâmico aos 4.60s para Cena 1.

---

## Cena 1 (4.60s – 12.79s / Frames 138 – 383)
- **Tipo**: `dono`
- **Fala**: "Quando dois clientes pedem a mesma vaga, eu preciso escolher um deles e explicar a troca ao outro."
- **Rótulo**: "O problema"
- **Composição**: **h) Vídeo do apresentador em tela cheia com câmera em movimento e jump cut punch zoom aos 8.6s**
- **Vídeo**: `dono_1.mp4` (`OffthreadVideo muted`, cover, zoom 1.00 → 1.04 até frame 119; jump cut punch zoom de 14% para 1.14 → 1.18 a partir do frame 120 ao falar "preciso escolher um deles").
- **Zonas de Respiro**: Rosto do apresentador 100% desobstruído.
- **Elementos e Sincronia**:
  - *4.8s*: Badge fixo opaco: "⚠️ O PROBLEMA".
  - *5.5s – 8.5s*: Card de topo: "DOIS CLIENTES NA MESMA VAGA" / "Conflito direto na agenda".
  - *8.6s – 12.2s*: Transição do card de topo para: "ESCOLHER UM & EXPLICAR A TROCA" + pill de alto contraste: "Risco de perder cliente" (branco sobre vermelho).
- **Legenda Karaokê**: Font-size 38px, blocos em linha única ("eu preciso escolher um deles").
- **Transição**: Crossfade rápido (0.35s) aos 12.44s.

---

## Cena 2 (12.44s – 21.04s / Frames 373 – 631)
- **Tipo**: `veo` (barbearia comercial)
- **Fala**: "A IA mostra só os horários livres no WhatsApp, e a vaga ocupada some para os outros clientes."
- **Rótulo**: "Como funciona"
- **Composição**: **b) Celular 3D com WhatsApp interativo demonstrando a vaga das 14:00 sumindo em tempo real + b-roll dinâmico de atendimento ao fundo**
- **Fundo**: `video_2.mp4` (`OffthreadVideo muted`, cover, zoom 1.05 → 1.15) com overlay translúcido suave permitindo visualizar a movimentação real do barbeiro.
- **Elementos e Sincronia**:
  - *12.5s*: Badge de topo: "⚡ COMO FUNCIONA" + Título: "HORÁRIOS LIVRES NO WHATSAPP".
  - *13.0s*: Smartphone 3D moderno surge centralizado com simulação do WhatsApp.
  - *15.0s* (frame 78): Título transiciona para "A VAGA OCUPADA SOME PARA OS OUTROS" (sem prazo inventado).
  - *15.0s – 16.0s* (frame 85 a 108): A vaga em conflito (**14:00**) é destacada como "Reservado agora!" e colapsa/some suavemente da grade, comprovando a resolução da dor. Vagas 15:00 e 16:00 permanecem disponíveis.
  - *15.6s*: Badge: "⚡ VAGA RESERVADA SUMIU PARA OS OUTROS".
- **Legenda Karaokê**: Agrupamento em bloco com contexto: "para os outros clientes".
- **Transição**: Zoom-through aos 20.69s.

---

## Cena 3 (20.69s – 28.87s / Frames 620 – 866)
- **Tipo**: `dono`
- **Fala**: "Hoje a agenda trabalha vinte e quatro horas, sem duplo agendamento, e eu atendo com tranquilidade."
- **Rótulo**: "O resultado"
- **Composição**: **h) Vídeo do apresentador com punch-in digital de 1.15x (diferenciado da cena 1) e margem superior ajustada**
- **Vídeo**: `dono_3.mp4` (`OffthreadVideo muted`, cover, punch-in digital 1.15 → 1.20, translateY para respiro acima da cabeça).
- **Elementos e Sincronia**:
  - *20.9s*: Badge superior: "✨ O RESULTADO".
  - *21.5s – 24.5s*: Card de topo: "AGENDA ATIVA 24 HORAS" + "🕒 24h no WhatsApp" + "⚡ Agendamento automático" (sem porcentagem inventada).
  - *24.6s – 28.5s*: Transição para "ZERO DUPLO AGENDAMENTO" + pill pulsante com glow verde "Atendimento com tranquilidade ✓".
- **Legenda Karaokê**: Base em y=1560.
- **Transição**: Fade aos 28.52s para o Cartão Final.

---

## Cena 4 (28.52s – 32.51s / Frames 855 – 975)
- **Tipo**: `cartao`
- **Fala**: "Chame a gente no direct."
- **Composição**: **Cartão final equilibrado cobrindo y=220 a y=1440 sem vazio inferior, CTA pulsante (1.0 a 1.03) com shimmer ativo horizontal**
- **Fundo**: `img_4.jpg` desfocado com zoom suave contínuo.
- **Elementos e Sincronia**:
  - *220px*: Badge "Automação de Horários com IA".
  - *325px*: Marca "Agenda IA" destacada em laranja.
  - *460px*: Card de benefícios com quebra balanceada em duas linhas ("Direto no WhatsApp / sem conflito e sem duplo agendamento", sem viúva).
  - *745px*: Preço factual autorizado: "Trabalha 24 horas a partir de R$ 199".
  - *945px*: Botão CTA "CHAME NO DIRECT →" com pulso suave contínuo (scale 1.00 a 1.03) e faixa de brilho shimmer varrendo toda a largura (-200px a 850px).
  - *1220px*: Handle oficial "@sintetizerisada".
  - *1360px*: Texto de apoio "Envie uma mensagem e teste na prática" com fonte 34px em alto contraste `#E6EDF3`.
- **Movimento**: 100% vivo e dinâmico até o último frame.
