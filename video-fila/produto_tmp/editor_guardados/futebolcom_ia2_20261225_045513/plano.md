# Plano de Edição — Cardápio Digital (futebolcom_ia2_20261225_045513)

- **Produto**: Cardápio Digital
- **Duração**: 29.35s (881 frames @ 30fps)
- **Paleta de Cores**: Marca `#E11D48`, Apoio `#FACC15`, Fundo Escuro `#31060F`, Destaque `#E11D48`, Texto `#FFFFFF`
- **Tipografia**: Montserrat (pesos 700, 800, 900), piso tipográfico >= 34px (títulos >= 48px)
- **Zona Segura**: y = 150 a y = 1580, margem lateral mínima 60px (x = 60 a 1020)

---

## Cena 0 (0.00s – 4.93s, frames 0 – 148)
- **Tipo**: pergunta
- **Fala**: "Demora para responder sobre pagamento e o cliente desiste?"
- **Composição**: a) Texto GIGANTE tela cheia cinético sobre fundo escurecido + mockup animado de simulação de dúvida e perda de cliente.
- **Movimento de câmera**: Push-in contínuo no fundo (scale 1.00 -> 1.10) com partículas flutuantes e vinheta dinâmica.
- **Elementos e Sincronia**:
  - `y=165`: Badge fixo superior `ATENDIMENTO & DELIVERY` entra aos 0.20s com pop suave.
  - `y=240 a 520`: Tipografia cinética em 3 blocos:
    - 0.31s (palavra "Demora"): surge em scale-in "DEMORA PARA RESPONDER" (60px, branco).
    - 1.44s (palavra "sobre"): surge "SOBRE FORMAS DE PAGAMENTO?" com tag de destaque em "PAGAMENTO" (54px, `#E11D48`).
    - 2.88s (palavra "desiste"): surge o alerta pulsante "E O CLIENTE DESISTE!" (62px, vermelho `#E11D48` e amarelo `#FACC15`).
  - `y=640 a 1280`: Simulação dinâmica de perda no WhatsApp:
    - 0.80s: Balão do cliente desliza: "Boa noite! Vocês aceitam cartão?"
    - 2.00s: Timer de espera animado: "Aguardando resposta do restaurante... (15 min)" com ícone de relógio girando.
    - 3.20s: Card de desistência entra com shake: "❌ Cliente desistiu antes de pedir".
  - `y=1380`: Gancho fixo aparece aos 3.60s: "Cliente desistindo antes de pedir?" em card de alerta com borda pulsante.
- **Transição**: Wipe suave direcional com fade cruzado de 0.35s para a Cena 1.

---

## Cena 1 (4.58s – 12.68s, frames 137 – 380)
- **Tipo**: dono
- **Fala**: "Eu perdia vendas quando demorava para responder formas de pagamento no WhatsApp."
- **Composição**: h) Vídeo cheio do dono com câmera em push-in sutil (1.00 -> 1.06) e texto informativo estritamente na faixa superior.
- **Respeito ao Apresentador**: Rosto do dono 100% livre e desobstruído na área central (y=440 a y=1340).
- **Elementos e Sincronia**:
  - `y=165`: Badge superior `GARGALO DE ATENDIMENTO • CASO REAL` (bg: rgba(0,0,0,0.75), border: `#E11D48`, 34px).
  - `y=250 a 410`: Card dinâmico superior:
    - 4.58s ("Eu"): surge rótulo "A DÚVIDA DO CLIENTE".
    - 5.48s ("perdia vendas"): surge destaque marcante "PERDIA VENDAS NO WHATSAPP" (52px, bold, sublinhado animado).
    - 8.32s ("demorava para responder"): adiciona chip com relógio "Demora nas respostas manuais" (34px).
    - 10.70s ("formas de pagamento"): badge acende "Formas de Pagamento".
  - `y=1400 a 1560`: Legenda Karaokê oficial (`Karaoke` base=360) acendendo palavra por palavra em `#E11D48`.
- **Transição**: Zoom-through fluido conectando com a cena de solução.

---

## Cena 2 (12.33s – 19.68s, frames 370 – 590)
- **Tipo**: veo
- **Fala**: "A IA esclarece se aceitamos cartão na hora e apresenta o cardápio digital com fotos."
- **Composição**: b) Celular em perspectiva 3D (rotateY: -10°) com interface dinâmica de WhatsApp e abertura de cardápio digital com fotos, integrado com b-roll de cliente no restaurante.
- **Movimento de câmera**: Drift contínuo no vídeo de fundo + leve flutuação do smartphone 3D.
- **Elementos e Sincronia**:
  - Fundo: `video_2.mp4` (cliente no restaurante com prato e suco) em movimento vivo com vinheta translúcida.
  - `y=165`: Badge superior `ATENDIMENTO RÁPIDO COM IA` (bg: rgba(225,29,72,0.3), text: `#FACC15`, 34px).
  - `y=230 a 300`: Título superior "RESPOSTA IMEDIATA COM IA" (48px, branco).
  - `y=320 a 1340`: Mockup de smartphone (largura 820px) em 3D sutil:
    - Barra de topo com avatar + "Cardápio Digital • Online" + selo "Simulação".
    - 13.00s: Mensagem do cliente: "Aceita cartão de crédito?"
    - 14.10s ("A IA esclarece se aceitamos cartão na hora"): Balão IA respondendo instantaneamente com tag IA: "Sim! Aceitamos cartão na hora e todas as formas de pagamento! 💳"
    - 16.22s ("e apresenta o cardápio digital com fotos"): Balão da IA envia o link do cardápio.
    - 16.80s a 18.42s: Abre o catálogo do Cardápio Digital em tela com fotos de pratos deliciosos e botão de pedido.
  - `y=1400 a 1560`: Legenda Karaokê oficial sincronizada em tempo real com a narração da cena.
- **Transição**: Slide lateral com wipe dinâmico para a cena do dono.

---

## Cena 3 (19.33s – 25.85s, frames 580 – 775)
- **Tipo**: dono
- **Fala**: "Hoje o cliente vê tudo no celular e envia o pedido direto pelo WhatsApp."
- **Composição**: h) Vídeo cheio do dono com câmera em push-in vivo (1.00 -> 1.07) e elementos de resultado no alto.
- **Respeito ao Apresentador**: Rosto do dono totalmente preservado sem sobreposição.
- **Elementos e Sincronia**:
  - `y=165`: Badge superior `O RESULTADO • OPERAÇÃO OTIMIZADA` (bg: rgba(16,185,129,0.2), border: `#10B981`, text: `#10B981`, 34px).
  - `y=250 a 410`: Card de resultado:
    - 19.33s ("Hoje o cliente vê tudo no celular"): "CARDÁPIO NO CELULAR" (46px, branco).
    - 22.89s ("e envia o pedido direto pelo WhatsApp"): "PEDIDO DIRETO NO WHATSAPP" (52px, 900 peso, dourado `#FACC15`).
    - 23.69s ("pedido direto"): Notificação flutuante com check verde: "✓ Pedido recebido na cozinha!".
  - `y=1400 a 1560`: Legenda Karaokê oficial sincronizada até a última palavra ("WhatsApp.").
- **Transição**: Flash suave e zoom expansivo para o cartão final.

---

## Cena 4 (25.50s – 29.35s, frames 765 – 881)
- **Tipo**: cartao
- **Fala**: "Chame a gente no direct."
- **Composição**: Cartão final cinematográfico de alta energia (> 5% de movimento contínuo) sem legenda karaokê.
- **Movimento de câmera**: Zoom suave contínuo no fundo com véu escuro da marca (`#31060F`), brilho volumétrico passando e elementos flutuando.
- **Elementos e Sincronia**:
  - `y=280`: Logotipo / Nome da marca grande: "Cardápio Digital" (68px, 900 peso, branco com glow `#E11D48`).
  - `y=390`: Selo explicativo oficial do briefing: "Cardápio com pedido no WhatsApp e atendimento com IA" (38px, centralizado, texto balanceado).
  - `y=540 a 980`: Visual central de destaque: ícones dinâmicos de Cardápio no Celular + Atendimento com IA com pulso sincronizado e ondas de energia.
  - `y=1080 a 1240`: Botão de CTA de ALTA CONVERSÃO:
    - Texto idêntico à voz: "CHAME A GENTE NO DIRECT" (50px, peso 900, texto branco).
    - Animação de pulso contínuo (scale 1.0 -> 1.06 -> 1.0) + barra de brilho (shimmer) varrendo continuamente a cada 1.5s.
  - `y=1340 a 1440`: @ da conta oficial em destaque: `@futebolcom.ia2` (44px, cor dourada `#FACC15`).
- **Transição final**: Fade out sutil da trilha sonora.
