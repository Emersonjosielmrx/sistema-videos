# Plano de Edição — inovaresites_20261221_181200
Produto: Landing Page e Comunicação (Inovare Sites)
Duração: 33.01 s (991 frames a 30 fps)
Cores: Marca/Destaque #EC4899 (Pink vibrante), Fundo #18181B, Texto #FFFFFF

## 1. Visão Geral das Cenas e Composições

- **Cena 0 (0.00s – 5.91s | frames 0–177) — Tipo: Pergunta**
  - **Composição**: (a) Texto Cinético Gigante tela cheia com marca-texto neon sobre fundo abstrato escurecido com push-in de câmera.
  - **Gancho Visual (0.0s – 2.0s)**: Punch-in acelerado (scale 1.05 -> 1.18). Aos 0.3s surge badge "PERGUNTA DA FEIRA". Texto principal "VOCÊ CONHECE MUITA GENTE NA FEIRA" com destaque em #EC4899. Aos 2.4s faz transição fluida para "MAS COMO FAZER ESSA CONVERSA CONTINUAR?", com ícone de conexão em rotação e selo fixo "Feira sem retorno de clientes?".
  - **Movimento**: Fundo com push-in contínuo e gradientes flutuantes; palavras entram com mola spring; badge de gancho entra escalonado.
  - **Transição para Cena 1**: Wipe horizontal rápido com brilho magenta.

- **Cena 1 (5.56s – 13.75s | frames 167–412) — Tipo: Dono (O problema)**
  - **Composição**: (h) Vídeo do apresentador (dono_1.mp4) em tela cheia com leve zoom (1.0 -> 1.05) + (e) pilha de cards/notificações no topo (y 160–430) livres do rosto (rosto em y 500–1050).
  - **Elementos Visuais**:
    - 5.56s: Tag superior "ETAPA 01 • O PROBLEMA".
    - 7.98s ("com vários cartões na mão"): Três cards empilhados ("Cartão de Visita", "Contato da Feira", "Networking sem follow-up") entram deslizando com leve rotação (-3°, +3°, 0°).
    - 9.80s ("sem uma forma clara de apresentar meu produto depois"): Badge de dor "Sem apresentação clara ⚠️" com borda de aviso.
  - **Movimento**: Zoom progressivo no vídeo, entrada dos cards com bounce spring aos 8.0s e 9.8s.
  - **Transição para Cena 2**: Crossfade suave com flash de luz.

- **Cena 2 (13.40s – 21.58s | frames 402–647) — Tipo: Dono (Como funciona)**
  - **Composição**: (h) Vídeo do apresentador (dono_2.mp4) em tela cheia + (g) checklist dinâmico de alta agência no topo (y 160–440).
  - **Elementos Visuais**:
    - 13.40s: Tag superior "ETAPA 02 • A SOLUÇÃO".
    - 16.60s ("landing page pronta"): Card 1 surge com check animado "🌐 Landing Page Pronta que Vende".
    - 18.20s ("vídeo demo"): Card 2 surge com ícone de play "▶️ Vídeo Demo Comercial".
    - 19.60s ("reforça minha proposta comercial"): Card 3 surge com "💼 Proposta Comercial Alinhada".
  - **Movimento**: Zoom suave no vídeo, entrada escalonada dos 3 cards exatamente no instante de cada fala correspondente.
  - **Transição para Cena 3**: Slide lateral elegante com blur.

- **Cena 3 (21.23s – 29.41s | frames 637–882) — Tipo: Dono (O resultado)**
  - **Composição**: (h) Vídeo do apresentador (dono_3.mp4) em tela cheia + (c) Painel de transformação / Antes x Depois dinâmico no topo (y 160–440).
  - **Elementos Visuais**:
    - 21.23s: Tag superior "ETAPA 03 • O RESULTADO".
    - 22.80s ("contato entende minha proposta com calma"): Card "Proposta Compreendida com Calma ⏱️".
    - 26.30s ("visita da feira vira cliente de verdade"): Animação de conversão: "VISITA DA FEIRA" ➔ [Seta neon vibrante] ➔ "CLIENTE REAL ✓" com efeito de partículas/pulso verde/magenta.
  - **Movimento**: Push-in contínuo no vídeo, cards acionados aos 22.8s e transformação aos 26.3s.
  - **Transição para Cena 4**: Zoom-through imersivo para o cartão final.

- **Cena 4 (29.06s – 33.01s | frames 872–991) — Tipo: Cartão Final**
  - **Composição**: Cartão final dinâmico de agência com foco total na chamada para ação (CTA) e na marca.
  - **Elementos Visuais**:
    - Topo (y 260): Marca "INOVARE SITES" grande com tipografia pesada e brilho neon.
    - Centro (y 650–820): Fatos oficiais: "Página de vendas pronta e vídeo de demonstração" / "Transforme visita em cliente".
    - Centro-baixo (y 1040–1200): Botão pulsante em #EC4899: "💬 CHAME NO DIRECT" com feixe de luz contínuo (shimmer) e anel de pulso.
    - Abaixo (y 1320): Arroba oficial "@inovaresites" com badge de segurança/contato.
    - Zero karaokê para manter o frame 100% limpo e focado na conversão.
  - **Movimento**: Fundo com push-in contínuo (1.0 -> 1.15), pulso harmônico no botão CTA, varredura de luz contínua a cada 1.5s, flutuação suave do logo.

## 2. Parâmetros Técnicos e Zonas de Segurança
- Resolução: 1080 x 1920 (Vertical 9:16), 30 fps.
- Zona Segura: Todos os elementos mantidos estritamente entre y=150 e y=1580, com margem lateral mínima de 60px.
- Legenda Karaokê: Utiliza `Karaoke` oficial (`src/lib/karaoke.tsx`), posicionado com base=360 (y ~ 1480–1560), fonte Montserrat >= 44px, oculto no cartão final.
- Barra de Progresso: Linha fina com gradiente neon em y=150, animada de 0 a 100% da duração total.
- Áudio: Narração completa de narracao.mp3 + trilha de fundo trilha.mp3 com ducking automático (volume 0.09 durante fala, 0.22 sem fala, fade out final).
