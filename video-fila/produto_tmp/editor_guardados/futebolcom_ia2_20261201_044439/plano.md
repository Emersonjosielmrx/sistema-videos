# Plano de Edição — futebolcom_ia2_20261201_044439
Produto: Cardápio Digital | Duração: 29.27 s (879 frames a 30 fps)

## Identidade Visual e Safe Zone
- Cores: Marca #E11D48, Apoio #FACC15, Fundo Escuro #31060F, Destaque #E11D48, Texto #FFFFFF.
- Safe zone vertical: y=150 a y=1580; margem lateral: x=60 a x=1020 (padding 60px).
- Piso tipográfico: todo texto >= 32px (títulos >= 48px, cards >= 34px, karaoke 46px).
- Barra de progresso contínua no topo em y=150 (altura 5px, cor #E11D48 com brilho #FACC15).
- Legenda Karaokê oficial (`Karaoke` de `src/lib/karaoke.tsx`) na base y=1560 (base 360px), desativada no cartão final.

---

## Cena 0 (0.00s a 4.67s | frames 0 a 140) — tipo: pergunta
- **Composição**: a) Texto GIGANTE cinético tela cheia sobre foto escurecida com zoom contínuo.
- **Fundo**: `img_0.jpg` com push-in de escala 1.05 -> 1.18 e pan suave, sobreposto por gradiente escuro de proteção (#31060F a 75%).
- **Movimento de Câmera**: Push-in contínuo (zoom in 12%).
- **Elementos e Sincronia**:
  - 0.0s a 0.3s: Surge badge superior "PERGUNTA FREQUENTE" em y=200 com mola suave.
  - 0.3s a 1.6s (palavras "Cliente desiste da compra"): Entra bloco de texto 1 em y=480: "CLIENTE DESISTE DA COMPRA" (62px, 900) com marca-texto animado em #E11D48 na palavra "DESISTE".
  - 1.8s a 3.2s (palavras "por dúvida nos ingredientes"): Entra bloco de texto 2 em y=720: "POR DÚVIDA NOS INGREDIENTES?" (56px) com "DÚVIDA" destacado em #FACC15.
  - 2.4s a 4.4s: Balões visuais de dúvida dos clientes entram com bounce nas laterais ("Vem com cebola?", "Tem maionese?").
- **Transição**: Wipe direcional com máscara suave aos 4.32s.

---

## Cena 1 (4.32s a 11.78s | frames 130 a 353) — tipo: dono
- **Composição**: h) Vídeo real em tela cheia com movimento suave de câmera e texto exclusivamente na faixa superior.
- **Vídeo**: `dono_1.mp4` em tela cheia (`OffthreadVideo` muted), escala 1.00 -> 1.06 contínua.
- **Proteção do Rosto**: Rosto do apresentador visível e 100% desobstruído entre y=600 e y=1250.
- **Elementos e Sincronia na faixa superior (y=160 a y=420)**:
  - 4.32s a 5.0s: Badge "O PROBLEMA" com ícone de alerta (#E11D48 e amarelo #FACC15) em y=180.
  - 5.2s a 7.7s (palavras "Eu parava tudo na chapa para explicar"): Título dinâmico 1 em y=260: "PARAVA TUDO NA CHAPA" (52px, peso 900) com box protetor escuro opaco.
  - 7.8s a 9.2s (palavras "pelo WhatsApp"): Título dinâmico 2 em y=260: "RESPONDENDO NO WHATSAPP" com badge verde característico.
  - 9.3s a 11.5s (palavras "se o lanche vinha com maionese ou cebola"): Título dinâmico 3 em y=260: "DÚVIDA: MAIONESE OU CEBOLA?" com ícones de ingredientes.
- **Legenda**: Karaokê na base (y=1560) com palavras sincronizadas da cena 1.
- **Transição**: Push lateral suave aos 11.43s.

---

## Cena 2 (11.43s a 18.73s | frames 343 a 562) — tipo: veo
- **Composição**: b) Mockup interativo em 3D (perspective 1200px, rotação suave) com chat de IA sobre b-roll dinâmico de alta apetite appeal.
- **Fundo**: `video_2.mp4` (OffthreadVideo do hambúrguer suculento) com escala 1.03 -> 1.14 e véu escuro sutil para realçar o mockup.
- **Elementos e Sincronia**:
  - 11.43s a 12.0s: Badge de cabeçalho "COMO FUNCIONA" + "CARDÁPIO COM IA" em y=180.
  - 12.0s a 14.5s (palavras "No cardápio digital, o cliente confere os pratos"): Surge celular/card do Cardápio Digital (y=260 a y=1180) mostrando foto de hambúrguer, nome "Hambúrguer Especial", detalhes e botão "Tirar Dúvidas com IA".
  - 14.8s a 17.5s (palavras "e tira essas dúvidas direto com a inteligência artificial"):
    - Card de chat com IA se expande no mockup:
      - Pergunta do cliente: "Vem com maionese ou cebola?" (y=780)
      - Resposta instantânea da IA: "Sem cebola e sem maionese! Acompanha cheddar cremoso e molho da casa." (y=920)
    - Selo "Simulação com Atendimento por IA" em destaque.
- **Legenda**: Karaokê na base (y=1560) com palavras sincronizadas da cena 2.
- **Transição**: Zoom-through acelerado aos 18.38s.

---

## Cena 3 (18.38s a 25.77s | frames 551 a 773) — tipo: dono
- **Composição**: h) Vídeo do apresentador com texto superior e notificação WhatsApp de pedido confirmado.
- **Vídeo**: `dono_3.mp4` em tela cheia (`OffthreadVideo` muted), escala 1.00 -> 1.06 contínua.
- **Proteção do Rosto**: Rosto do apresentador totalmente livre entre y=600 e y=1250.
- **Elementos e Sincronia na faixa superior (y=160 a y=440)**:
  - 18.38s a 19.2s: Badge "O RESULTADO" com ícone de sucesso em y=180.
  - 19.2s a 22.0s (palavras "A pessoa fecha a compra com segurança"): Título superior 1 em y=260: "COMPRA COM SEGURANÇA" (50px, peso 900) com fundo opaco protetor.
  - 22.7s a 25.5s (palavras "e o pedido entra pronto no meu WhatsApp"): Título superior 2 em y=260: "PEDIDO PRONTO NO WHATSAPP".
  - 23.2s a 25.5s: Notificação interativa de pedido recebido surge em y=330 deslizando do topo com selo WhatsApp: "✓ NOVO PEDIDO PRONTO RECEBIDO!".
- **Legenda**: Karaokê na base (y=1560) com palavras sincronizadas da cena 3.
- **Transição**: Fade out para cartão final aos 25.42s.

---

## Cena 4 (25.42s a 29.27s | frames 763 a 879) — tipo: cartao
- **Composição**: f) Cartão final dinâmico de conversão com fundo desfocado, marca em destaque e CTA pulsante.
- **Fundo**: `img_4.jpg` com desfoque profundo (`blur(25px)`), escala contínua 1.05 -> 1.15 e véu escuro da marca (#31060F a 90%).
- **Elementos e Sincronia (entradas escalonadas)**:
  - 25.5s (frame 765): Ícone da marca e badge oficial em y=360.
  - 25.7s (frame 771): Título imponente "CARDÁPIO DIGITAL" em y=480 (70px, peso 900, branco com detalhe em #E11D48 e #FACC15).
  - 25.9s (frame 777): Card descritivo com fato oficial autorizado em y=660: "Cardápio com fotos no celular e pedidos direto no WhatsApp com atendimento por IA." (34px, alto contraste).
  - 26.2s a 29.27s (palavras "Chame a gente no direct"):
    - Botão de CTA interativo pulsando (scale 1.00 a 1.07 com spring contínuo) em y=980:
      - "CHAME NO DIRECT" (52px, peso 900, fundo #E11D48 com borda #FACC15 e efeito de brilho passando).
  - 26.5s (frame 795): Perfil oficial em y=1220: "@futebolcom.ia2" com badge escuro e ícone (36px).
- **Legenda**: Desativada no cartão final (conforme especificação estrita).
