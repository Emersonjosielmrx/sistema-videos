# Plano de Edição — inovareagenda_20261219_212557
**Produto:** Agenda IA (Inovare Agenda)  
**Duração:** 29.19 s (876 frames a 30 fps)  
**Cores Oficiais:** Marca/Destaque: `#F59E0B` (Âmbar Inovare), Fundo escuro/Apoio: `#1F2937`, Texto sobre marca: `#121216`.

---

## 1. Composição de Cenas (Nenhuma Composição Repetida em Sequência)

### Cena 0: Pergunta & Gancho Visual (0.0s – 3.87s / frames 0 – 116)
- **Tipo:** `pergunta`
- **Composição:** **(a)** Texto GIGANTE cinético tela cheia com palavras-chave destacadas + Card de Conflito de Horário animado.
- **Áudio:** Fala: "Dois clientes marcaram no mesmo horário?"
- **Fundo:** `img_0.jpg` com push-in dinâmico (scale 1.05 -> 1.20) e overlay gradiente escuro profissional (opacity 0.75).
- **Elementos Visuais:**
  - y=160: Badge superior sutil "INOVARE AGENDA • IA".
  - y=420–780: Card de Alerta "CONFLITO DE HORÁRIO ⚠️" com simulação de 2 agendamentos simultâneos às 14:00 (sobrepostos em vermelho/âmbar) entrando com punch-in aos 0.3s (frame 9) e tremendo sutilmente (shake).
  - y=900–1200: Texto cinético de alto impacto:
    - 0.0s – 1.0s: "DOIS CLIENTES..."
    - 1.1s – 2.4s: "...NO MESMO HORÁRIO?" com destaque em badge âmbar `#F59E0B`.
  - y=1560: Legenda Karaokê (`base=360`).
- **Movimento:** Push-in contínuo na foto, oscilação sutil nos cards, entrada com spring rápido.
- **Transição para Cena 1:** Fade cruzado suave aos 3.52s (frame 106).

---

### Cena 1: O Dono / Apresentador Oficial (3.52s – 11.63s / frames 106 – 349)
- **Tipo:** `dono`
- **Composição:** **(h)** Vídeo cheio com câmera em movimento sutil (zoom 1.0 -> 1.06) e elementos gráficos RESTRITOS ao topo (y 160 – 380) para manter o ROSTO 100% LIVRE.
- **Áudio:** Fala do dono: "Dois clientes queriam o mesmo horário e a confusão gerava atrasos no meu atendimento."
- **Vídeo:** `dono_1.mp4` em tela cheia (`objectFit: 'cover'`), som original mudo (voz já inclusa na `narracao.mp3`).
- **Elementos Visuais:**
  - y=160: Badge de contexto "O PROBLEMA" com tag escura translúcida e ícone de alerta.
  - y=240–340: Cartão de contexto superior com texto dinâmico:
    - 4.7s – 7.2s: "Dois clientes queriam o mesmo horário"
    - 7.6s – 11.0s: Transição para "Confusão e atrasos no atendimento" com highlight em vermelho/âmbar.
  - Rosto livre entre y=400 e y=1100.
  - y=1560: Karaokê oficial na faixa inferior.
- **Movimento:** Push-in contínuo no vídeo, cards do topo com transição deslizante suave.
- **Transição para Cena 2:** Wipe / slide dinâmico aos 11.28s (frame 338).

---

### Cena 2: Simulação de Conversa no WhatsApp (11.28s – 19.29s / frames 338 – 579)
- **Tipo:** `conversa`
- **Composição:** **(b)** Celular em perspectiva 3D (rotateY -8° a -4°, scale 1.0 -> 1.05) com interface real de WhatsApp, balões entrando progressivamente com indicador de digitação.
- **Áudio:** Fala: "A IA agenda, confirma e reagenda sozinha no WhatsApp, bloqueando horários sem conflito."
- **Fundo:** `img_2.jpg` desfocada (blur 14px) com vinheta escura profunda.
- **Elementos Visuais:**
  - y=160: Badge superior "COMO FUNCIONA • IA NO WHATSAPP".
  - y=260–1280: Mockup de Celular moderno (largura 840px, borda arredondada, sombra suave 3D):
    - Top bar: Inovare Agenda IA • Online • Selo de IA.
    - Selo discreto: "Simulação".
    - 11.8s (frame 354): Mensagem Cliente: "Tem horário disponível amanhã às 14h?"
    - 13.0s (frame 390): Indicador "Digitando..." da IA.
    - 13.6s (frame 408): Resposta IA: "Esse horário já foi preenchido. Tenho livre às 15h ou 16h." (palavra "agenda/confirma").
    - 14.8s (frame 444): Mensagem Cliente: "Pode ser às 15h, por favor." (palavra "reagenda").
    - 16.2s (frame 486): Resposta IA com check duplo: "Perfeito! Horário confirmado para amanhã às 15h." (palavra "bloqueando horários sem conflito").
  - y=1560: Legenda Karaokê.
- **Movimento:** Rotação 3D suave, scroll natural das mensagens para cima mantendo visibilidade total, balões com pop spring.
- **Transição para Cena 3:** Zoom-through suave aos 18.94s (frame 568).

---

### Cena 3: O Resultado / Benefícios (18.94s – 25.59s / frames 568 – 768)
- **Tipo:** `imagem`
- **Composição:** **(e/g)** Foto de recepção moderna em b-roll vivo + Pilha de 3 Cards de Benefícios com checks animados escalonados com a narração.
- **Áudio:** Fala: "Minha rotina agora tem agendamentos automáticos vinte e quatro horas sem duplo agendamento."
- **Fundo:** `img_3.jpg` com pan e zoom suave (1.0 -> 1.12).
- **Elementos Visuais:**
  - y=160: Badge superior "O RESULTADO • TRANQUILIDADE".
  - y=460–1180: Três cards estilizados em glassmorphism escuro:
    - Card 1 (entra aos 19.5s, frame 585): "Agendamentos Automáticos" com ícone de calendário e check verde animado.
    - Card 2 (entra aos 22.1s, frame 663): "Atendimento 24 Horas" com badge de disponibilidade total e relógio.
    - Card 3 (entra aos 23.2s, frame 696): "Zero Conflito de Horário" com escudo de segurança e confirmação.
  - y=1560: Legenda Karaokê.
- **Movimento:** Câmera lenta na foto b-roll, entrada com mola e stagger nos 3 cards, brilho de luz correndo sobre os cards.
- **Transição para Cena 4:** Slide lateral com blur aos 25.24s (frame 757).

---

### Cena 4: Cartão Final / Chamada para Ação (25.24s – 29.19s / frames 757 – 876)
- **Tipo:** `cartao`
- **Composição:** Cartão final profissional de agência, ultra vivo e pulsante.
- **Áudio:** Fala: "Chame a gente no direct."
- **Fundo:** `img_4.jpg` com desfoque fotográfico (blur 18px), véu da marca `#1F2937` e partículas/luz ambiente âmbar `#F59E0B`.
- **Elementos Visuais:**
  - y=260–420: Marca "INOVARE AGENDA" em destaque com ícone estilizado de agenda inteligente e badge "AGENDA IA".
  - y=540–740: Promessa oficial do briefing: "Agendamentos automáticos 24h direto no WhatsApp sem duplo agendamento."
  - y=880–1080: Botão de Ação CTA de alto impacto (cor de destaque `#F59E0B`, texto `#121216`, fonte 52px peso 900):
    - Texto exato da fala/briefing: "CHAME NO DIRECT"
    - Animação: Pulso contínuo (scale 1.0 a 1.05 com seno suave) + brilho luminoso que percorre o botão.
  - y=1200–1320: Handle oficial: "@inovareagenda" com ícone oficial.
  - y=1400–1480: Badge de confiança com público-alvo: "Ideal para clínicas, consultórios, salões e estúdios".
  - **SEM Karaokê nesta cena** (conforme regra do manual).
- **Movimento:** Botão pulsando, glow pulsante no fundo, texto com leve flutuação.

---

## 2. Elementos Globais
- **Barra de Progresso:** No topo em y=152, espessura 6px, cor `#F59E0B`, preenchendo de 0% a 100% de frame 0 a 876.
- **Trilha Sonora:** `trilha.mp3` com volume 0.10 durante narração e fade out suave no final.
- **Voz Completa:** `narracao.mp3` tocando sem cortes do frame 0 ao fim.
- **Segurança:** Zona Segura estritamente respeitada (y 150 a 1580, laterais >= 60px).
