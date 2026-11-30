# Plano de Edição — Cardápio Digital (futebolcom_ia2_20261128_134246) — Revisão 2

- **Produto:** Cardápio Digital
- **Duração:** 30.30s (910 frames a 30 fps)
- **Marca:** Cardápio Digital
- **Cores:**
  - Marca / Destaque: `#E11D48` (vermelho vivo)
  - Apoio: `#FACC15` (amarelo ouro)
  - Fundo escuro: `#31060F` (burgundy profundo)
  - Sucesso: `#10B981` (verde esmeralda)
  - WhatsApp: `#22C55E`
  - Texto sobre marca: `#FFFFFF`
- **Safe Zone:** y: 150 a 1580, x: 60 a 1020.
- **Tipografia:** Montserrat (via `@remotion/google-fonts/Montserrat`), tamanho mínimo 32px em qualquer texto.
- **Áudio:**
  - `narracao.mp3` toca contínua desde o frame 0 (volume 1.0)
  - `trilha.mp3` toca contínua (volume 0.10 com fala, 0.22 no cartão final, fade-in e fade-out)

---

## Cenas e Composições

### Cena 0 (0.00s a 4.86s | frames 0 a 145) — `pergunta`
- **Fala:** "Cansado de fila e de pedido bagunçado na hora do almoço?"
- **Composição:** 
  - 0 a 1.25s (frames 0 a 37): Corte dinâmico de abertura com B-roll da operação real do buffet (`broll_comida.jpg`) com Ken Burns push-in, badge "⚡ ALMOÇO SEM FILA" e chamada "CANSADO DE FILA?".
  - 1.26s a 4.86s (frames 38 a 145): Corte direto para o apresentador (`bg_cena0.png`) com enquadramento ampliado e rebaixado (cabeça livre a partir de y=490+), unificando as perguntas no topo seguro em uma única posição (y=210 a 310) onde uma pergunta substitui a anterior sem empilhamento sobre a cabeça do apresentador.
  - 38 a 74: "E DE PEDIDO BAGUNÇADO?" com badge amarelo `#FACC15`.
  - 75 a 145: "⏰ NA HORA DO ALMOÇO?" com alerta dinâmico.
- **Karaoke:** Ativo em y=1500 (base 420).

---

### Cena 1 (4.51s a 12.69s | frames 135 a 380) — `dono`
- **Fala:** "No horário do almoço, eu anotava pedido de prato feito um por um e a fila crescia."
- **Composição:** Vídeo real do Dono (`dono_1.mp4`) com punch zoom (1.24x) na virada exata aos 221 frames ("e a fila crescia").
- **Painel no Topo:** `1. O PROBLEMA`
  - 0 a 84: "HORÁRIO DE PICO NO RESTAURANTE"
  - 85 a 220: "ANOTANDO PEDIDO UM POR UM" (sub: Atendimento manual demorado)
  - 221 a 245: "E A FILA SÓ CRESCIA!" (sincronizado na virada da locução)
- **Motion Graphics Lateral:** Comandas de pedidos surgindo sequencialmente (frames 90, 130, 170) com slide, bounce e rotação física simulando empilhamento de comandas de papel.
- **Alerta Fila:** Card compacto "FILA CRESCENDO! No Balcão" com relógio acelerado aos 221 frames posicionado na lateral direita com folga total em relação à cabeça do apresentador.

---

### Cena 2 (12.34s a 19.35s | frames 370 a 580) — `dono`
- **Fala:** "Agora o trabalhador abre o cardápio com fotos no celular e pede direto pelo WhatsApp."
- **Composição:** 
  - Apresentador enquadrado à esquerda (`scale(1.38)` com `transformOrigin: '88% 42%'`), preenchendo 100% da largura sem faixa escura na borda direita.
  - Mockup 3D do Smartphone posicionado à direita (`right: 35px`, `width: 450px`, `height: 820px`), mantendo >180px de distância da cabeça/orelha e >400px acima da legenda karaokê.
  - **Fase A (frames 38 a 114):** Cardápio digital com rolagem vertical contínua exibindo fotografia gastronômica real e profissional de prato feito (`prato_executivo.jpg`) com arroz, bife à parmegiana e fritas, sem ilustrações de clipart.
  - **Fase B (frames 115 a 210):** Transição fluida da tela para a simulação do WhatsApp com selo "SIMULAÇÃO", pedido direto do prato e confirmação instantânea da IA com tipografia grande (>= 32px).

---

### Cena 3 (19.00s a 26.80s | frames 570 a 804) — `dono`
- **Fala:** "O pedido chega pronto no meu WhatsApp, sem fila, e a cozinha trabalha com mais calma."
- **Composição:**
  - **Fase 1 (frames 20 a 113):** Prova visual concreta com mockup de notificação do WhatsApp recebendo o pedido pronto e organizado para a cozinha com borda verde brilhante.
  - **Fase 2 (frames 114 a 234):** Dual Chips com alto contraste:
    - 114 a 139: "SEM FILA NO BALCÃO" aceso em destaque amarelo; "COZINHA COM CALMA" com alto contraste legível (borda branca e texto claro).
    - 140 ao fim: Troca de destaque animada no segundo exato em que a palavra "cozinha" é dita: "SEM FILA" atenua e "COZINHA COM CALMA" acende em verde esmeralda com pulso de escala.
- **Karaoke:** Exibe a frase completa "COZINHA TRABALHA COM MAIS CALMA." sem cortar a palavra final.

---

### Cena 4 (26.45s a 30.30s | frames 794 a 910) — `cartao`
- **Fala:** "Chame a gente no direct."
- **Composição:** Cartão final profissional com animação escalonada (stagger):
  - Frame 0: Logo e emblema com radar pulse.
  - Frame 8: Texto descritivo ("Cardápio com fotos no celular e pedido direto pelo WhatsApp com atendimento por IA.").
  - Frames 15, 20, 25: Tags de recursos em cascata.
  - Frame 30: Botão de CTA ("👉 CHAME NO DIRECT") com pulso contínuo e reflexo metálico (shimmer).
  - Frame 38: Handle oficial `@futebolcom.ia2`.
