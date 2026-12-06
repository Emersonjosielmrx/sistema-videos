# Plano de Edição — inovarecrm_20261204_050304

## Informações Gerais
- **Produto**: CRM Chatwoot IA (Inovare CRM)
- **Marca**: Inovare CRM
- **Cores**: Marca/Destaque: `#0284C7` (Sky Blue), Fundo: `#0F172A` (Slate Dark), Texto: `#FFFFFF`
- **Duração**: 30.31s (910 frames a 30fps)
- **CTA**: "Chame a gente no direct." -> Botão: "CHAME NO DIRECT"
- **@Conta**: `@inovarecrm`

---

## Cenas e Composições

### Cena 0 (0.00s – 5.63s | Frames 0 – 169): A Pergunta
- **Tipo**: `pergunta`
- **Composição**: (a) Texto Kinetic GIGANTE + Card de Pergunta WhatsApp animado
- **Fundo**: `img_0.jpg` com efeito Ken Burns (Zoom 1.05x -> 1.18x) + sobreposição escurecida Slate/Cyan.
- **Top Banner**: Badge fixo "HISTÓRICO DO CLIENTE ORGANIZADO" (gancho_tela) com efeito shimmer.
- **Elementos na Tela**:
  - Título cinético grande "GUARDA O HISTÓRICO COMPLETO?" no topo/centro.
  - Card de conversa simulada WhatsApp com avatar e mensagem da cliente entrando com mola (spring) aos 0.3s (frame 10): *"O sistema guarda o histórico completo de cada contato que fala conosco?"*
  - Badge de destaque "💬 PERGUNTA FREQUENTE" com brilho.
- **Transição**: Zoom-through escuro para a cena do dono.

### Cena 1 (5.28s – 11.84s | Frames 158 – 355): O Problema
- **Tipo**: `dono`
- **Composição**: (h) Vídeo do dono (`dono_1.mp4`) + Cards flutuantes de dor nas laterais superiores
- **Fundo/Vídeo**: `dono_1.mp4` em tela cheia (`OffthreadVideo` muted, zoom 1.0 -> 1.05).
- **Top UI (Faixa segura y 150-420, sem cobrir o rosto)**:
  - Badge vermelho/alerta "⚠️ O PROBLEMA" no topo central.
  - Cards de dor que entram nas palavras exatas:
    - Card "Conversas soltas no chat" (entra aos 7.996s - palavra "conversas").
    - Card "Sem dados organizados" (entra aos 9.996s - palavra "dados").
  - Ícone de desconexão/alerta com animação de pulso.
- **Transição**: Crossfade com wipe lateral suave.

### Cena 2 (11.49s – 19.67s | Frames 345 – 590): Como Funciona
- **Tipo**: `dono`
- **Composição**: (b/g) Vídeo do Dono (`dono_2.mp4`) + Pilares de Funcionalidade acendendo 1 por 1
- **Fundo/Vídeo**: `dono_2.mp4` em tela cheia (`OffthreadVideo` muted, zoom 1.0 -> 1.04).
- **Top UI (Faixa segura y 150-450)**:
  - Badge de destaque "⚡ COMO FUNCIONA" + "Chatwoot IA".
  - Grid com 3 cards de pilares acendendo um a um nas palavras faladas:
    1. 💬 **ATENDIMENTO** (entra em 16.066s - "atendimento")
    2. 🎟️ **TICKETS** (entra em 17.026s - "tickets")
    3. 📜 **HISTÓRICO CENTRALIZADO** (entra em 17.606s - "histórico")
  - Cada card possui um selo ✓ animado com spring.
- **Transição**: Smooth Scale Transition.

### Cena 3 (19.32s – 26.72s | Frames 580 – 801): O Resultado
- **Tipo**: `dono`
- **Composição**: (g/f) Vídeo do Dono (`dono_3.mp4`) + Painel de Negociação Segura
- **Fundo/Vídeo**: `dono_3.mp4` em tela cheia (`OffthreadVideo` muted, zoom 1.0 -> 1.05).
- **Top UI (Faixa segura y 150-450)**:
  - Badge verde/azul "✅ O RESULTADO".
  - Card Glassmorphism "NEGOCIAÇÃO COM SEGURANÇA":
    - Item 1: "Atendimento & Tickets Integrados" (entra em 20.219s)
    - Item 2: "Tudo o que preciso em 1 só lugar" (entra em 23.299s)
    - Item 3: "Negociação Segura & Rápida" (entra em 24.519s)
  - Escudo de segurança animado pulsando com brilho verde/ciano.
- **Transição**: Zoom Blur para o Cartão Final.

### Cena 4 (26.37s – 30.31s | Frames 791 – 910): Cartão Final CTA
- **Tipo**: `cartao`
- **Composição**: (a) Cartão Final Premium Animado com CTA e Marca
- **Fundo**: `img_4.jpg` com blur de 12px + véu escuro Slate (`#0F172A` com 88% opacidade).
- **Elementos**:
  - Logo/Header "Inovare CRM" com brilho neon e sub-linha "Chatwoot com Inteligência Artificial".
  - Resumo de valor: *"Um CRM feito para o seu negócio a partir do Chatwoot."* (Fato oficial)
  - Botão CTA Gigante Pulsando: **CHAME NO DIRECT** com seta piscando e reflexo de luz (shimmer).
  - Conta: `@inovarecrm` em pílula destacada.
  - Sem legenda de karaoke nesta cena.

---

## Áudio
- `narracao.mp3`: Áudio principal da narração.
- `trilha.mp3`: Trilha sonora de fundo (volume 0.10 nas falas, 0.22 no encerramento, fade in/out).

---

## Garantias de Qualidade
1. Legenda Karaokê com `import {Karaoke} from '../../lib/karaoke'`.
2. Zonas seguras (y 150px a 1580px, x 60px a 1020px).
3. Textos com no mínimo 32px.
4. Movimento contínuo em todas as cenas (verificação de frame 20% vs 80%).
5. Fatos fiéis ao briefing.json (sem dados inventados).
