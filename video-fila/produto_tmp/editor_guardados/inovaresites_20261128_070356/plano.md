# Plano de Edição — inovaresites_20261128_070356

- **Produto:** Landing Page e Comunicação (Inovare Sites)
- **Duração:** 29.93 s (898 quadros a 30 fps)
- **Cores Oficiais:** Marca/Destaque: `#EC4899`, Apoio/Fundo: `#18181B`, Texto: `#FFFFFF`
- **Piso Tipográfico:** Títulos ≥ 48 px, Cards/Mockup ≥ 34 px, Auxiliares ≥ 32 px.
- **Safe Zone:** y = 150 a y = 1580, x = 60 a x = 1020 (área livre para botões laterais x > 900).

---

## Cena 0 — 0.00s a 5.10s (Frames 0 a 153)
- **Tipo:** Pergunta
- **Fala:** "Visitante chega cheio de dúvida e sai da página sem comprar?"
- **Composição:** **(a) Texto Cinético GIGANTE em Tela Cheia**
- **Elementos Visuais:**
  - Fundo fotográfico `img_0.jpg` com push-in de câmera contínuo (zoom 1.05 → 1.16) e vinheta protetora escura (opacidade 88%).
  - Topo (y = 170): Badge pulsante "DÚVIDA FREQUENTE" com ícone de interrogação.
  - Centro (y = 420 a 1080):
    - 0.3s (na palavra "Visitante"): Bloco 1 entra com spring explosivo: "VISITANTE CHEGA CHEIO DE DÚVIDA?" com "CHEIO DE DÚVIDA" em marca-texto `#EC4899`.
    - 2.1s (na palavra "sai"): Bloco 2 entra com slide rápido: "E SAI DA PÁGINA SEM COMPRAR!" com tag de alerta em vermelho/rosa vibrante.
  - Base: Legenda Karaokê (`Karaoke` de `src/lib/karaoke.tsx`) ancorada em y = 1560.
- **Movimento:** Push-in contínuo da foto de fundo, pulso suave do badge e das caixas de texto.
- **Transição:** Flash wipe / slide para Cena 1 aos 4.75s.

---

## Cena 1 — 4.75s a 12.33s (Frames 142 a 370)
- **Tipo:** Dono
- **Fala:** "Eu via gente interessada entrar na página, ficar com dúvida sobre o produto e ir embora sem decidir nada."
- **Rótulo:** "O problema"
- **Composição:** **(h) Vídeo Real em Tela Cheia com Header Superior Exclusivo**
- **Elementos Visuais:**
  - `<OffthreadVideo src={staticFile('dono_1.mp4')} muted />` em tela cheia com zoom lento contínuo (1.00 → 1.06).
  - **Rosto 100% Desobstruído:** A cabeça do apresentador fica entre y = 380 e y = 1100. Todo o conteúdo textual fica estritamente na faixa superior (y = 160 a 330), com mais de 50 px de respiro do topo da cabeça.
  - Topo (y = 165 a 330):
    - Badge: "O PROBLEMA" com fundo escuro e acento `#EC4899`.
    - Card compacto com contraste ≥ 4.5:1: "GENTE INTERESSADA ENTRA NA PÁGINA..." e na palavra "dúvida" (7.9s) acende "...E SAI SEM DECIDIR".
  - Base: Legenda Karaokê oficial na safe zone inferior (y = 1560).
- **Movimento:** Movimento de vídeo orgânico do apresentador + zoom lento de câmera + transição de texto.
- **Transição:** Wipe angular aos 11.98s.

---

## Cena 2 — 11.98s a 19.60s (Frames 359 a 588)
- **Tipo:** Conversa
- **Fala:** "A página de vendas já vem pronta, com um vídeo de demonstração que mostra o produto em uso, do começo ao fim."
- **Rótulo:** "Como funciona"
- **Composição:** **(b) Celular 3D Inclinado (rotateY -15°, rotateX 6°) com Chat Realista de WhatsApp**
- **Elementos Visuais:**
  - Fundo `img_2.jpg` com blur de 8px e véu escuro (#18181B a 85%), em pan contínuo.
  - Topo (y = 165 a 290):
    - Badge "COMO FUNCIONA" + Card "VÍDEO DE DEMONSTRAÇÃO NA PÁGINA".
  - Celular 3D (y = 330 a 1300):
    - Mockup mobile realista (largura ~860 px) com ilha dinâmica, cabeçalho de atendimento "Inovare Sites" e selo "Simulação".
    - Mensagens escalonadas (todas com letra ≥ 34 px):
      - 12.1s (Cliente): "Será que esse produto serve para o meu caso?"
      - 13.5s: Indicador "Digitando..." animado com 3 pontos pulsantes.
      - 14.4s (Empresa): "Assista ao vídeo de demonstração na página. Ele mostra o produto funcionando."
      - 16.8s (Cliente): "Agora ficou claro. Vou levar."
      - 18.0s (Empresa): "Que bom! Qualquer dúvida, é só chamar por aqui."
  - Base: Legenda Karaokê oficial em y = 1560.
- **Movimento:** Celular flutuando suavemente em 3D (gyro/levitação), balões entrando com bounce individual na fala exata.
- **Transição:** Push-through zoom aos 19.25s.

---

## Cena 3 — 19.25s a 26.34s (Frames 577 a 790)
- **Tipo:** Imagem
- **Fala:** "Hoje o cliente assiste à demonstração, tira as dúvidas sozinho e decide a compra com mais segurança."
- **Rótulo:** "O resultado"
- **Composição:** **(g) Grade / Checklist de 3 Etapas ("O RESULTADO") com Ativação Sincronizada**
- **Elementos Visuais:**
  - Fundo `img_3.jpg` com zoom contínuo e pan diagonal + gradiente escuro protetor.
  - Topo (y = 165 a 290):
    - Badge "O RESULTADO" + Título "MAIS SEGURANÇA PARA COMPRAR".
  - Três Cards de Etapa (y = 340 a 1250, tipografia ≥ 36 px):
    - Card 1 (entra aos 19.7s na fala "Hoje o cliente assiste à demonstração"):
      Ícone de Vídeo/Play + "1. ASSISTE À DEMONSTRAÇÃO COMPLETA".
    - Card 2 (entra aos 21.8s na fala "tira as dúvidas sozinho"):
      Ícone de Check/Lâmpada + "2. TIRA AS DÚVIDAS SOZINHO".
    - Card 3 (entra aos 23.2s na fala "decide a compra com mais segurança"):
      Ícone de Escudo/Segurança + "3. DECIDE A COMPRA COM MAIS SEGURANÇA".
    - Cada card acende a borda e o fundo para `#EC4899` no momento exato em que o verbo é pronunciado.
  - Base: Legenda Karaokê oficial em y = 1560.
- **Movimento:** Cards deslizam e expandem sequencialmente, brilho correndo pelos cards, fundo em pan contínuo.
- **Transição:** Scale iris para Cena 4 aos 25.99s.

---

## Cena 4 — 25.99s a 29.93s (Frames 779 a 898)
- **Tipo:** Cartão Final
- **Fala:** "Chame a gente no direct."
- **Composição:** **Cartão Final de Alta Conversão de Agência**
- **Elementos Visuais:**
  - Fundo `img_4.jpg` desfocado com zoom suave contínuo + véu escuro (#18181B a 92%) e brilho radial sutil na cor da marca `#EC4899`.
  - **SEM LEGENDA KARAOKÊ** (regra inegociável).
  - y = 280 a 380: Wordmark "INOVARE SITES" (fontSize 64 px, peso 900, alto contraste).
  - y = 420 a 580: Proposta de valor verbatim: "Página de vendas pronta e vídeo de demonstração para transformar visita em cliente." (fontSize 36 px, balance).
  - y = 620 a 980: Três pilares visuais com checkmarks estilizados:
    - "✓ Landing page pronta que vende"
    - "✓ Vídeo de demonstração em uso"
    - "✓ Comunicação clara e direta"
  - y = 1060 a 1220: Botão CTA pulsante:
    - Texto: "CHAME NO DIRECT" (fontSize 46 px, peso 900, caixa alta, branco sobre gradiente `#EC4899` → `#BE185D`).
    - Pulso rítmico contínuo (scale 1.00 a 1.07) + brilho luminoso refletido a cada 1.2s.
  - y = 1300 a 1380: Pill oficial: "@inovaresites" (fontSize 36 px, contraste impecável).
- **Movimento:** Botão pulsando, brilho passando no botão, logo flutuando levemente, fundo em zoom lento contínuo.
