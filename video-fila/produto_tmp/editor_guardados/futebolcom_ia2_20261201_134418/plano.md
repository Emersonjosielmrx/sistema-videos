# Plano de Edição — Cardápio Digital (futebolcom_ia2_20261201_134418)

## Dados Gerais
- **Duração Total:** 29.13s (874 frames @ 30 fps)
- **Paleta de Cores Oficial:**
  - Marca / Destaque: `#E11D48` (Rose Vibrante)
  - Apoio: `#FACC15` (Amarelo Ouro)
  - Fundo Escuro: `#31060F` (Vinho Profundo)
  - Texto sobre marca: `#FFFFFF`
- **Safe Zone:** y = 150 a y = 1580, margens laterais x = 60 a 1020.
- **Tipografia:** Montserrat. Mínimo inegociável ≥ 32px para absolutamente todo texto.
- **Áudio:** narracao.mp3 completa + trilha.mp3 (volume 0.10 com voz, 0.22 no cartão final).
- **Regra de Rostos Livres:** Respiro mínimo ≥ 40px de qualquer rosto/cabeça/tronco humano. Visibilidade 100% desobstruída.

---

## 4 Composições Diferentes (Zero repetição entre cenas seguidas)

### Cena 0 (0.00s a 4.38s | frames 0 a 131) — Pergunta & Gancho
- **Tipo:** `pergunta`
- **Fala:** "Ajuda a diminuir erro na hora de anotar o pedido?"
- **Composição:** (a)/(b) Apresentador/Garçom sorridente visível na lateral direita (x > 620, livre 100%) + Card Flutuante de Pergunta na Lateral Esquerda (x: 70..590, y: 320..800).
- **Elementos Visuais:**
  - Background: `img_0.jpg` com push-in contínuo (1.04 -> 1.15) e vinheta protetora à esquerda. Garçom com visão facial 100% limpa.
  - Badge Topo (y=175): "❓ DÚVIDA DO CLIENTE" (34px, dourado `#FACC15`).
  - Card de Pergunta:
    - Linha de contexto: "💬 Pergunta frequente:" (34px, `#FACC15`).
    - Texto cinético: "Ajuda a diminuir" (44px) + badge "ERRO" com pop limpo e pulso (52px, `#E11D48`) + "ao anotar o pedido?" (42px).
    - Gancho aos 2.0s: Pill de alerta "⚠️ PEDIDOS ANOTADOS COM ERRO?" (34px).
  - Karaokê na base (y=1560).

---

### Cena 1 (4.03s a 10.35s | frames 121 a 310) — O Problema (Bloco Manual de Papel Centralizado)
- **Tipo:** `imagem` | Rótulo: "O problema"
- **Fala:** "Eu anotava pedidos no papel às pressas e qualquer distração gerava prato errado na mesa."
- **Composição:** (c) Foco dramático na comanda manual de papel centralizada sobre a mesa/balcão, sem repetir o garçom de Cena 0!
- **Elementos Visuais:**
  - Background: `img_1.jpg` com macro crop no balcão de madeira/xícaras (canto inferior esquerdo com pan lento), sem mostrar o rosto do garçom, eliminando repetição e desconexão semântica (o garçom sorridente não deve aparecer ao falar de prejuízo/dor).
  - Badge Topo (y=175): "⚠️ O PROBLEMA REAL" (34px).
  - Prancheta / Bloco Manual de Pedidos (x: 140..940, largura 800px, y: 300..880):
    - Cabeçalho: "📝 BLOCO MANUAL • MESA 04" (34px) + Data/Hora.
    - Itens rabiscados:
      - "1x Burger Artesanal" (34px)
      - Rasura vermelha: "~~(Sem cebola? Rasurado)~~" (32px, text-decoration line-through)
      - "1x Batata Rústica" (34px)
    - Tag escalonada 1 (frame 50, ~6.1s em "às pressas"): "⏱️ ANOTAÇÃO ÀS PRESSAS" (34px, vermelho).
    - Tag escalonada 2 (frame 90, ~7.0s em "qualquer distração"): "⚡ QUALQUER DISTRAÇÃO" (34px, laranja).
  - Alerta de Consequência (frame 120, ~8.0s em "gerava prato errado na mesa", y: 920..1120):
    - Placa vermelha com shake: "❌ PRATO ERRADO NA MESA!" (40px, peso 900) + "Prejuízo e cliente insatisfeito" (32px).

---

### Cena 2 (10.00s a 18.67s | frames 300 a 560) — Como Funciona (Smartphone 9:16 com WhatsApp & IA)
- **Tipo:** `conversa` | Rótulo: "Como funciona"
- **Fala:** "Pelo celular, o cliente visualiza as fotos, seleciona as opções e manda pelo WhatsApp com apoio da IA."
- **Composição:** (b) Mockup de Smartphone 9:16 nativo (largura 720px, altura 980px, y: 230..1210) em perspectiva 3D suave, com simulação realista de WhatsApp e cardápio interativo.
- **Elementos Visuais:**
  - Background: `img_2.jpg` com blur suave (8px) e zoom dinâmico na cafeteria.
  - Badge Topo (y=175): "📱 COMO FUNCIONA • PEDIDO INTELIGENTE" (34px).
  - Smartphone 9:16:
    - Dynamic Island, barra de status oficial (20:14, 5G, bateria).
    - Header WhatsApp: Avatar CD, "Cardápio Digital", "● Online • Atendimento IA", badge "Simulação".
    - Mensagem 1 (Cliente, frame 15): "Boa noite! Esse lanche acompanha molho especial?" (34px).
    - Digitando IA (frames 45..75): "🤖 IA digitando...".
    - Mensagem 2 (Empresa com IA, frame 75):
      - "Olá! Sim, acompanha o molho da casa. Você pode ver as fotos e montar o pedido no cardápio!" (34px).
      - Card do Cardápio: "🍔 Burger Artesanal • Ver fotos e opções" (32px).
    - Mensagem 3 (Cliente, frame 150): "Perfeito! Acabei de enviar o pedido selecionado pelo cardápio. ✅" (34px).
  - Badge Flutuante IA (frame 183, ~16.1s em "com apoio da IA", y: 1220..1320):
    - "⚡ APOIO DA IA: Responde dúvidas na hora" (34px, dourado `#FACC15`).

---

### Cena 3 (18.32s a 25.63s | frames 550 a 769) — O Resultado (Comanda na Cozinha)
- **Tipo:** `imagem` | Rótulo: "O resultado"
- **Fala:** "A comanda chega detalhada no WhatsApp exatamente como o cliente escolheu, facilitando a rotina da cozinha."
- **Composição:** (e)/(h) Cozinha real com chef trabalhando à direita (`img_3.jpg`, visibilidade 100% desobstruída) e Comanda Digital WhatsApp na lateral esquerda (x: 70..590).
- **Elementos Visuais:**
  - Background: `img_3.jpg` com slow push-in, chef enquadrado à direita.
  - Badge Topo (y=175): "✨ O RESULTADO NA COZINHA" (34px).
  - Comanda Digital WhatsApp (x: 70..590, y: 280..850):
    - Cabeçalho: "🧾 COMANDA DIGITAL #1042" (34px, sem palavra órfã!) + "Via WhatsApp • Confirmado" (32px).
    - Itens selecionados com checklist:
      - "1x Burger Artesanal" (34px)
      - "✔ Molho especial à parte" (32px)
      - "✔ Observação: Sem cebola" (32px, amarelo)
      - "1x Batata Rústica" (34px)
      - "✔ Porção individual" (32px)
    - Carimbo de Confirmação (frame 75, ~20.8s):
      - "✓ 100% CORRETO" (32px, selo verde rotacionado sem cobrir texto).
  - Card Benefício Cozinha (frame 120, ~22.6s, y: 880..1060):
    - "👨‍🍳 FACILITA A COZINHA" (34px) + "Zero confusão e produção ágil" (32px).

---

### Cena 4 (25.28s a 29.13s | frames 758 a 874) — Cartão Final de Agência & CTA
- **Tipo:** `cartao`
- **Fala:** "Chame a gente no direct."
- **Composição:** Cartão final profissional preenchendo equilibradamente a Safe Zone (y: 200 a 1540):
- **Elementos Visuais:**
  - Background: `img_4.jpg` com blur de 20px e degradê elegante `#31060F` a `#150206`.
  - Topo (y=240..430): Logo em degradê `#E11D48` a `#FACC15` + "CARDÁPIO DIGITAL" (60px, peso 900).
  - Proposta de Valor em Box Protetor Opaco (y=470..640):
    "Cardápio com fotos no celular e pedidos direto no WhatsApp com atendimento inteligente da IA." (36px, peso 700).
  - Botão CTA Principal (y=710..860):
    - "CHAME NO DIRECT ➔" (48px, peso 900, `#FFFFFF` sobre degradê `#E11D48` a `#BE123C`).
    - Pulso contínuo (scale 1.02 a 1.08) e feixe de brilho passando a cada 1.5s.
  - Perfil Oficial em Box Protetor (y=920..1050):
    - "📸 @futebolcom.ia2" (40px, peso 900, `#FACC15`).
  - Pílulas de Benefício (y=1100..1220):
    - "✔ Fotos no celular • Pedido no WhatsApp • IA" (34px, peso 700, `#34D399`).
  - Chamada Auxiliar (y=1270):
    - "Envie uma mensagem e conheça a ferramenta" (32px, `#CBD5E1`).
