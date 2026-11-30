# Plano de Edição — Agenda IA (`sintetizerisada_20261127_134511`) — Versão Corrigida Final

Produto: Agenda IA
Duração: 31.86s (956 frames a 30 fps)
Cores: Marca `#FFA94D` (Laranja/Âmbar), Apoio `#1F2937` (Grafite escuro), Destaque `#FFA94D`, Texto `#1F2937` / `#FFFFFF`.
Safe Zone: y entre 150 e 1580; x entre 60 e 900 (lateral Reels e margem de segurança).
Tipografia: Montserrat (`@remotion/google-fonts/Montserrat`), piso mínimo >= 32px em todo o vídeo.
Legenda: Karaokê oficial (`src/lib/karaoke.tsx`) posicionado com `base={440}` (y=1480, 100px acima de y=1580 da safe zone), incluindo a fala de convite na cena final.

---

## Cena 0 (0.00s a 5.99s — frames 0 a 180)
- **Tipo:** `pergunta` (Gancho dinâmico com tensão imediata)
- **Composição:** Fundo fotográfico dinâmico com push-in contínuo + Entrada sequencial (stagger) dos balões de WhatsApp sincronizados ao áudio:
  - 0.0s a 0.5s (frames 0 a 14): Mockup surge com status vivo "Mariana digitando...".
  - 0.5s (frame 15): 1ª Mensagem entra: "Mariana Costa: Tem vaga hoje às 14:00?".
  - 1.8s (frame 54): 2ª Mensagem entra: "Lucas Silva: Quero marcar hoje às 14:00!".
  - 3.2s (frame 96): Locução crava a pergunta -> Badge `⚠️ CONFLITO DETECTADO` surge com pulso de escala e glow.
  - Título cinético sincronizado: "DOIS CLIENTES PEDEM O MESMO HORÁRIO" (0-3.2s) -> "QUEM FICA COM A VAGA?" (3.2-5.99s).
  - Sem checkmarks azuis de envio (mensagens recebidas autênticas).

---

## Cena 1 (5.64s a 13.36s — frames 169 a 401)
- **Tipo:** `dono` (O problema)
- **Composição:** Vídeo tela cheia do dono (`dono_1.mp4`) com `startFrom={8}` (inicia com olhar firme e olhos abertos para a câmera, eliminando corte de olhos fechados).
- **Corte de Escala (Punch-in seco):** Aos 9.5s (frame 116 da Cena 1), corte seco de 1.04x para 1.16x focado no rosto na transição para "desfazendo a confusão", quebrando a monotonia visual.
- **Zona Superior (y=154 a y=320):**
  - y=154: Badge de Categoria: `O PROBLEMA`.
  - Card compacto e legível:
    - Fase 1: "DOIS CLIENTES AO MESMO TEMPO" + `⚠️ Conflito diário de agenda`.
    - Fase 2 (aos 9.5s): "PERDENDO TEMPO NA CONFUSÃO" + `⏱️ Remarcações manuais estressantes`.

---

## Cena 2 (13.01s a 20.39s — frames 390 a 612)
- **Tipo:** `dono` (Como funciona)
- **Composição:** Enquadramento close-up (scale 1.16 a 1.22) diferenciado da Cena 1.
- **Zona Superior (y=154 a y=320):**
  - Limpeza visual: removida a redundância de tags "IA Ativa" e eliminadas pílulas flutuantes que colidiam com a cabeça.
  - y=154: Badge de Categoria: `COMO FUNCIONA`.
  - Card com 100% de contraste luminoso constante e crossfade suave sem interpolação escura:
    - Fase 1 (0 a 105): `WhatsApp IA • AGENDA DIRETO NO WHATSAPP` + `✓ Agendamento automático com IA`.
    - Fase 2 (108 a 221): `SEM CONFLITO DE HORÁRIO` (laranja luminoso `#FFA94D`) + `✓ Sem duplo agendamento no WhatsApp` (azul `#38BDF8`).

---

## Cena 3 (20.04s a 28.22s — frames 601 a 847)
- **Tipo:** `dono` (O resultado)
- **Composição:** Enquadramento médio aproximado (scale 1.18 a 1.24, transformOrigin 'center 32%') focado na expressão do rosto, conferindo continuidade visual com a Cena 2.
- **Zona Superior (y=154 a y=320):**
  - Card centralizado com `fit-content` (sem caixas pretas vazias ou desbalanceamento lateral).
  - Título concreto visível desde frame 0: `AGENDA ORGANIZADA • ZERO CONFLITOS`.
  - Tags centralizadas com entrada sequencial:
    - `✓ Organizada`: 100% visível desde o frame 0 (verde esmeralda `#166534` com borda `#22C55E`).
    - `✓ Sem Duplo`: entra com scale spring aos 2.5s (frame 75).
    - `⚡ 24 Horas`: entra com pop aos 5.2s (frame 150) e pulso contínuo.

---

## Cena 4 (27.87s a 31.86s — frames 836 a 956)
- **Tipo:** `cartao` (Cartão final)
- **Composição:** Fundo escurecido e desfocado com vinheta profunda.
- **Elementos Visuais:**
  - Tag superior `⚡ AUTOMAÇÃO DE AGENDAMENTOS` + Logo + `AGENDA IA` (76px).
  - Frase de valor: `Agendamentos automáticos direto no WhatsApp`.
  - Card de fatos com **entrada escalonada (stagger fade + slide-up de 6 frames entre linhas)** guiando o olhar:
    - Linha 1: `✓ Sem duplo agendamento no WhatsApp`
    - Linha 2: `⚡ A partir de R$ 199/mês (recepção humana R$ 2.500)`
    - Linha 3: `✓ Atendimento automático 24 horas`
  - Botão de CTA: pop com scale aos 0.7s (frame 20) e pulso contínuo: `CHAME NO DIRECT ➔`.
  - Handle oficial `@sintetizerisada`: 100% visível e nítido desde o primeiro frame.
  - Legenda Karaokê ativa na base: destaque sincronizado da fala "Chame a gente no direct.".
