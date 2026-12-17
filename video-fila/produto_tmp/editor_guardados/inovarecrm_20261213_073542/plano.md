# Plano de Edição — inovarecrm_20261213_073542 (Inovare CRM — CRM Chatwoot IA) — V3 Corrigido

- **Duração total:** 34,46 s (1034 frames a 30 fps)
- **Paleta:** Marca `#0284C7`, Marca Claro `#38BDF8`, Apoio/Fundo `#0F172A`, Texto sobre marca `#FFFFFF`, Texto Secundário `#E2E8F0`
- **Tipografia:** Montserrat (pesos 600, 700, 800, 900). Piso mínimo ≥ 32 px em tudo.
- **Zona segura:** y = 150 a 1580, margens laterais ≥ 60 px. Barra de progresso no topo (y = 152).
- **Legenda:** `<Karaoke>` oficial em `base={400}` (base da caixa cravada em y = 1520, mantendo toda a caixa e texto acima da cota de segurança de y = 1540), `destaque="#0284C7"`, `textoDestaque="#FFFFFF"`. Oculto na Cena 0 (evitando duplicação de texto com o título cinético) e no Cartão Final (Cena 4).
- **Quebras de Legenda ajustadas:**
  - Cena 2: Bloco balanceado com quebra limpa.
  - Cena 3: Expressão `'NO MESMO LUGAR,'` mantida 100% agrupada em bloco único (sem quebra em 'NO MESMO').

## Cenas

### Cena 0 — Pergunta (0,00 s – 4,98 s | frames 0–150)
- **Composição:** Gancho dinâmico com pergunta cinética + cascata veloz de balões de WhatsApp simulando sobrecarga logo no 1º segundo (0.0s a 1.2s).
- **Elementos:**
  - Fundo `img_0.jpg` com push-in acentuado (scale 1.08 → 1.28, pan contínuo) garantindo mudança visual > 15% entre 20% e 80% da cena.
  - Grade tecnológica sutil em movimento contínuo no fundo.
  - Topo (`y=200`): Badge `? DÚVIDA COMUM` + Título cinético (`58 px`, Montserrat 900, `textWrap: 'balance'`): `"O Chatwoot não serve só para responder mensagens soltas?"` com marca-texto `#0284C7` acendendo nas palavras-chave.
  - Selo discreto obrigatório de simulação (`y=715`): `"Simulação de mensagens soltas"` + alerta dinâmico de fila desordenada aos 1.83s.
  - 4 balões de clientes reais com badges dinâmicos (`⚠️ Aguardando`, `🔴 Sem resposta`, `⏱️ Fila de espera`, `🚨 Mensagem perdida`) entrando em cascata ágil aos 0.13s, 0.47s, 0.83s e 1.20s, preenchendo a tela e evidenciando o caos do atendimento sem controle.
- **Transição de saída:** Fade e escala suaves (0,30 s) para a Cena 1.

### Cena 1 — Dono / O problema (4,63 s – 12,81 s | frames 139–385)
- **Composição:** Vídeo cheio `dono_1.mp4` (mudo) com enquadramento seguro deslocado 70px a 115px para baixo, mantendo respiro superior e rosto 100% desimpedido.
- **Elementos:**
  - Card superior compacto na paleta azul da marca (`y=168`): `"01 · O PROBLEMA"` + `"Chat comum perde o controle"` + barra de progresso azul.
  - Pílula de alerta no corte (`y=326`): `"⚠️ Solicitações se misturavam sem controle"` com fundo sólido escuro `#0B0D13` (100% opaco desde o frame 0), borda âmbar e pop rápido com spring, mantendo margem limpa de 70-85px até o cabelo do apresentador.
  - Punch zoom aos 8.68s pontuando a mudança de tom com movimento fluido.
- **Transição de saída:** Crossfade suave (0,30 s) para a Cena 2.

### Cena 2 — Veo / Como funciona (12,46 s – 23,03 s | frames 374–691)
- **Composição:** Mockup de Interface SaaS Real do CRM Chatwoot IA sobre `video_2.mp4` com rotação 3D suave e transições ativas durante toda a locução.
- **Elementos:**
  - Cabeçalho superior (`y=170`): `"02 · COMO FUNCIONA"` + `"CRM Chatwoot IA"`.
  - Mockup de janela CRM SaaS (`y=325–1280`):
    - Topo de janela com controles Mac + status `"Ativo"`.
    - Barra de navegação com abas `[ 🎫 Tickets ]`, `[ 🤖 IA ]`, `[ 📁 Histórico ]` que acompanham a fala.
    - Fase 1 (12.46s – 15.53s): Visual de plataforma com status `"Conectado"` e central de atendimento.
    - Fase 2 (15.53s – 18.20s): Transformação ativa imediata `"⚡ SISTEMA PERSONALIZADO"` com chat virando CRM em tempo real (sem tela parada).
    - Fase 3 (18.20s em diante): Stagger rigorosamente sincronizado com a locução:
      - 18.20s (ao falar "tickets"): Módulo 1 entra com spring: `🎫 Tickets organizados` (36 px) + `Atendimento e tickets no mesmo lugar` (32 px) + selo `Organizado ✓`.
      - 19.08s (ao falar "inteligência artificial"): Módulo 2 entra com spring: `🤖 Inteligência artificial` (36 px) + `CRM personalizado com IA` (32 px) + selo `IA Ativa ✓`.
      - 20.52s (ao falar "histórico integrado"): Módulo 3 entra com spring: `📁 Histórico integrado` (36 px) + `Histórico de cada cliente em um só lugar` (32 px) + selo `Integrado ✓`.
- **Transição de saída:** Crossfade suave (0,30 s) para a Cena 3.

### Cena 3 — Dono / O resultado (22,68 s – 30,86 s | frames 680–926)
- **Composição:** Enquadramento diferenciado em plano mais fechado (scale 1.18x → 1.24x) deslocado 110px para baixo (`translateY: 110px`), quebrando totalmente o molde rígido da cena 1.
- **Elementos:**
  - Cabeçalho moderno aberto no topo (`y=168`): Badge verde fluorescente `[ ✓ 03 · O RESULTADO ]` + Título de autoridade `"Clientes e tickets no mesmo lugar"` (48 px, Montserrat 900).
  - Card dinâmico de resolução de ticket (`y=318`): `🎫 Ticket gerenciado · Atendimento centralizado` com fundo escuro sólido `#0B0D13` e borda verde, mantendo mais de 100px de distância segura do topo da cabeça do apresentador.
  - Legenda karaokê com quebra limpa e completa em `"NO MESMO LUGAR,"`, ancorada com base em y = 1520.
- **Transição de saída:** Crossfade suave (0,30 s) para a Cena 4.

### Cena 4 — Cartão Final (30,51 s – 34,46 s | frames 915–1034)
- **Composição:** Cartão de CTA de conversão vibrante com atmosfera exclusiva de encerramento da marca (sem repetir a foto pura de escritório da abertura).
- **Elementos:**
  - Fundo com desfoque profundo (20px), vinheta radial escura, aura luminosa rotativa contínua e push-in (scale 1.10x → 1.30x).
  - Entrada imediata: Botão de CTA `"CHAME NO DIRECT"` e `@inovarecrm` surgem logo no início da cena (frame 4-5 de cena 4 / 30.8s), sincronizados perfeitamente com a primeira sílaba de `"Chame a gente no direct"`.
  - Shimmer sweep contínuo: brilho metálico passando pelo botão a cada 1.0s (30 frames) sem jamais congelar até o último frame do vídeo.
  - Pulso contínuo e sombra luminosa no botão reforçando a chamada para ação.
