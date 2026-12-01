# Plano de Edição — futebolcom_ia2_20261129_134219 (Cardápio Digital)

- **Produto:** Cardápio Digital (restaurante, lanchonete, açaiteria, pizzaria e delivery)
- **Duração:** 28.69 s (861 frames a 30 fps, 1080x1920)
- **Paleta oficial:** Marca `#E11D48`, Apoio `#FACC15`, Fundo escuro `#31060F`, Destaque `#E11D48`, Texto sobre marca `#FFFFFF`
- **Legenda:** `Karaoke` pronta (`src/lib/karaoke.tsx`), em todas as cenas com fala (cenas 0 a 3), sustentando a última palavra até as transições, `base={410}` (y <= 1510, garantindo >70px de margem acima de y=1580), destaque `#FACC15` com texto `#1A040A`. Segmentação sintática coesa na Cena 3 agrupando "e o pedido fechado" e "cai direto no meu WhatsApp".
- **Áudio:** `narracao.mp3` volume 1.0 desde o frame 0; `trilha.mp3` volume 0.10 durante falas, fade in/out suave.

## Cenas e Composições

### Cena 0 — Pergunta (0.00s a 4.47s | frames 0–134)
- **Composição:** (a) Mockup dinâmico de smartphone exibindo a dor no WhatsApp + cartão superior cinético sobre `img_0.jpg` escurecida com véu `#31060F`.
- **Câmera:** Zoom in contínuo `1.03 -> 1.25` + panX `-35px -> +35px` + panY `15px -> -15px` desde o frame 0.
- **Elementos e sincronia:**
  - 0.0s: Selo superior fixo "CARDÁPIO DIGITAL COM IA" com slide-down suave (0..8 frames).
  - 0.0s: Mockup de celular com WhatsApp já entra imediatamente nos frames 0..6 com o balão do cliente preenchido ("Pode mandar o cardápio e os sabores?"), eliminando qualquer intervalo de caixa preta vazia.
  - 0.60s (frame 18): Balão de fotos caóticas entra com opacidade total (100% sólida).
  - 0.80s a 1.20s (frames 24, 30, 36): Entrada escalonada (stagger) das 3 tags de erro com 6 frames de intervalo ("⚠️ Não abriu", "⏳ Carregando", "✕ Cortada") em alto contraste e opacidade instantânea.
  - Frustração com leve tremor a partir do frame 36.

### Cena 1 — Dono / O problema (4.12s a 12.14s | frames 124–364)
- **Composição:** (h) Vídeo cheio (`dono_1.mp4`, mudo) com enquadramento descido verticalmente (`scale(1.22) translateY(280px)`) para garantir cabeça, óculos e testa 100% livres de qualquer elemento gráfico superior (>70px de respiro).
- **Elementos e sincronia:**
  - 4.12s: Pílula "1 • O problema" em `#E11D48` no topo em y=168.
  - 5.03s ("Antes"): Banner superior escuro compacto com "Várias fotos soltas no WhatsApp".
  - 9.80s ("sempre"): Banner alterna para "Sempre que perguntavam os sabores".

### Cena 2 — Dono / Como funciona (11.79s a 19.15s | frames 354–575)
- **Composição:** (h) Punch-in dinâmico em close-up com enquadramento deslocado para a esquerda (regra dos terços, `scale(1.28) translate(-220px, 90px)`), diferenciando da cena 1 e mantendo dólmã, colar de ferradura dourada e gestos 100% livres.
- **Elementos e sincronia:**
  - 11.79s: Pílula "2 • Como funciona" no topo à esquerda.
  - 12.6s: Janela flutuante da simulação do WhatsApp na lateral DIREITA (y=430, x=500..1030), com "Pizza Calabresa" e texto secundário "Link com fotos e ingredientes" em tamanho 32px bold e cor branca `#FFFFFF` de alta legibilidade.
  - 14.8s: Pergunta do cliente entra ao lado sem cobrir o chef.
  - 16.5s: Balão verde da IA respondendo dúvida com destaque.

### Cena 3 — Imagem / O resultado (18.80s a 25.20s | frames 564–756)
- **Composição:** (b) Mockup realista de smartphone mobile (com Dynamic Island/notch, status bar 19:42, Pizzaria do Chef, Aberto) exibindo cardápio gastronômico temático e coerente com a pizzaria do chef:
  - Pizza Calabresa Especial (foto e molho artesanal)
  - Pizza Quatro Queijos (mussarela, provolone e parmesão)
  - Borda Recheada & Bebida (Catupiry original e refrigerante)
- **Câmera:** Ken Burns contínuo no fundo de forno de pizza (`fundo_cena3.jpg`, zoom `1.02 -> 1.15`, drift horizontal/vertical) e perspectiva 3D suave no aparelho.
- **Elementos e sincronia:**
  - 21.96s ("fechado"): Botão verde "✓ Pedido fechado no WhatsApp" entra animado com spring pop elástico, pulso contínuo e reflexo luminoso (shimmer sweep).
  - Legenda karaokê estruturada em sintagmas coesos, agrupando "e o pedido fechado" e "cai direto no meu WhatsApp" sem palavras órfãs.

### Cena 4 — Cartão Final (24.85s a 28.69s | frames 746–861)
- **Composição:** Distribuição equilibrada de todos os elementos pela área segura do Reels (entre y=250 e y=1480):
  - Topo (y ~ 240-460): Ícone IA + marca "Cardápio Digital" + divisor dourado.
  - Centro (y ~ 540-820): Card dos benefícios com fatos permitidos + 3 pílulas temáticas ("📸 Com fotos", "⚡ No WhatsApp", "🤖 Atendimento IA").
  - Ação (y ~ 940-1080): Botão "CHAME NO DIRECT" com pulso contínuo (escala 1.0 -> 1.045 -> 1.0) e efeito shimmer sweep correndo no botão a cada 1.2 segundos (36 frames).
  - Base (y ~ 1140-1240): Arroba `@futebolcom.ia2` em moldura destacada.
- **Câmera e dinamismo:** Slow push-in contínuo na cena final (`1.0 -> 1.06`), zoom de fundo `1.04 -> 1.25`, anéis concêntricos pulsando e girando.