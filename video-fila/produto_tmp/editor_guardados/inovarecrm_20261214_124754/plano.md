# Plano de Edição — Inovare CRM (inovarecrm_20261214_124754)

## Visão Geral do Vídeo
- **Duração:** 34.55s (1037 frames a 30 fps)
- **Resolução:** 1080x1920 (Vertical Reels/TikTok)
- **Cores Oficiais:** Marca/Destaque `#0284C7`, Apoio/Fundo `#0F172A`, Texto `#FFFFFF`
- **Áudio:** `narracao.mp3` em trilha principal, `trilha.mp3` de fundo (volume ~0.10 com voz, ~0.22 sem voz).
- **Legenda:** `<Karaoke>` oficial (`src/lib/karaoke.tsx`) posicionado em `base = 360` (base da caixa em `y = 1560`, dentro da zona segura `150–1580`).

---

## Cenas e Composições (Garantindo Variedade e Movimento Contínuo)

### Cena 0: Pergunta (`0.00s – 5.17s`) — Tipo: `pergunta`
- **Composição:** (a) Texto GIGANTE tela cheia sobre foto com zoom contínuo (Ken Burns).
- **Visual:** Foto `img_0.jpg` com efeito de push-in (`scale: 1.0 -> 1.08`). Vinheta escura nas bordas para contraste.
- **Texto Principal (Sincronizado à fala):** *"Pedido de troca e cliente novo se misturam no seu atendimento?"* com destaque em pílula azul `#0284C7` nas palavras-chave ("troca", "cliente novo").
- **Badge Superior:** `gancho_tela` ("Troca e compra no mesmo lugar") fixo no topo (`y = 180`).
- **Transição de Saída:** Wipe suave ou fade dinâmico.

### Cena 1: O Problema (`4.82s – 13.00s`) — Tipo: `dono`
- **Composição:** (h) Vídeo cheio (`dono_1.mp4`) com câmera em leve movimento e rótulo no alto (`y = 180`), sem cobrir o rosto.
- **Rótulo:** "O problema" em pílula de vidro com borda `#0284C7`.
- **Áudio/Vídeo:** `<OffthreadVideo src={staticFile('dono_1.mp4')} muted />` com zoom lento (`1.0 -> 1.05`).
- **Elementos Dinâmicos:** Cards de notificação empilhando lateralmente representando conversas separadas ("Entrega", "Troca", "Nova Compra") entrando escalonadas conforme a fala cita.

### Cena 2: Como Funciona (`12.65s – 23.13s`) — Tipo: `veo`
- **Composição:** (b) Mockup de celular 3D inclinado / painel de atendimento unificado à esquerda + cards de IA à direita sobre o vídeo `video_2.mp4` (mudo com zoom).
- **Rótulo:** "Como funciona" (`y = 180`).
- **Visual:** Interface do CRM Chatwoot IA exibindo tickets unificados (Dúvida de entrega, Trocas, Novo contato) com selo de apoio da inteligência artificial acendendo exatamente na palavra "inteligência artificial" (`20.52s`).
- **Movimento:** Scroll automático suave na lista de conversas unificadas.

### Cena 3: O Resultado (`22.78s – 30.96s`) — Tipo: `dono`
- **Composição:** (h) Vídeo do dono (`dono_3.mp4`) em tela cheia com leve zoom e painel de resumo organizado no alto (`y = 180`).
- **Rótulo:** "O resultado" (`y = 180`).
- **Visual:** Checklist animado com ✓ verde/azul entrando progressivamente ("Troca", "Entrega", "Nova Compra no mesmo lugar").

### Cena 4: Cartão Final (`30.61s – 34.55s`) — Tipo: `cartao`
- **Composição:** Cartão final vivo e pulsante.
- **Visual:** Foto `img_4.jpg` desfocada com véu escuro `#0F172A` (opacidade 90%).
- **Elementos:**
  - Logo/Nome **Inovare CRM** em fonte pesada branca.
  - Frase resumo: "CRM Chatwoot IA: Tudo organizado em um só lugar."
  - Botão CTA pulsante: **CHAME NO DIRECT** na cor `#0284C7` com ícone de chat e brilho passando.
  - Handle inferior: `@inovarecrm`.
- **Nota:** Sem componente `<Karaoke>` nesta cena.
