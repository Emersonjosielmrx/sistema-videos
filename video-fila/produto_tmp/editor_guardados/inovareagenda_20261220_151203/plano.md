# Plano de Edição - inovareagenda_20261220_151203
Produto: Agenda IA (Inovare Agenda) | Duração: 29.90s (897 frames @ 30fps)

## Paleta de Cores e Identidade
- Primária (Marca / Destaque): #F59E0B (Âmbar vibrante)
- Fundo Escuro / Apoio: #1F2937 (Slate escuro sofisticado) / #0F172A (Navy black)
- Superfícies de Cards: rgba(31, 41, 55, 0.88) com borda rgba(245, 158, 11, 0.25)
- Texto Principal: #FFFFFF / Texto Destaque: #F59E0B / Texto sobre Marca: #121216
- Zona Segura Vertical: y = 150 a y = 1580 (Margem lateral: 60px)
- Tipografia: Montserrat (mínimo 32px para badges/apoio, 36-40px para cards, 54-80px para títulos)

---

## Cena 0: Pergunta do Cliente (0.0s a 4.14s | Frames 0 a 124)
- **Tipo:** pergunta | **Foto:** `img_0.jpg` (Bancada de barbearia com espelho e ferramentas)
- **Fala:** "Perdendo cliente que pede para trocar o dia?"
- **Composição:** a) Texto GIGANTE tela cheia sobre foto com Ken Burns e véu gradiente escuro.
- **Movimento de Câmera:** Ken Burns contínuo na foto de fundo (escala de 1.05 a 1.20, drift diagonal suave).
- **Elementos Visuais:**
  - y = 160: Badge pill "ATENÇÃO BARBEARIAS E SALÕES" com ícone de alerta piscante aos 0.2s.
  - y = 300 a 750: Tipografia cinética gigante dividida em blocos:
    - "PERDENDO CLIENTE?" entra aos 0.31s (palavra "Perdendo") com escala 1.3 -> 1.0 e marca-texto #F59E0B.
    - "QUE PEDE PRA TROCAR O DIA?" entra aos 1.29s (palavra "pede") com slide-up e destaque em "TROCAR O DIA".
  - y = 840 a 1180: Card flutuante simulando alerta de remarcação no WhatsApp: "📅 Remarcação pendente: João quer mudar para sexta" com carimbo de "Horário em risco" pulsando aos 1.8s.
- **Transição de Saída:** Fade rápido / wipe diagonal com a entrada da fala do dono.

---

## Cena 1: O Dono Relata o Problema (3.79s a 11.51s | Frames 114 a 345)
- **Tipo:** dono | **Vídeo:** `dono_1.mp4` (Apresentador na barbearia falando à câmera)
- **Fala:** "Eu esquecia pedidos de remarcação no WhatsApp e acabava perdendo clientes fiéis na barbearia."
- **Composição:** h) Vídeo cheio com câmera em movimento push-in suave (1.00 -> 1.06) e texto exclusivamente na faixa superior (y = 150 a 420), mantendo a área do rosto (y = 450 a 1200) 100% desimpedida.
- **Movimento de Câmera:** Push-in contínuo no vídeo (scale 1.00 a 1.06).
- **Elementos Visuais:**
  - y = 160: Badge estilizado "O PROBLEMA" com fundo escuro e borda âmbar (#F59E0B).
  - y = 230 a 380: Card superior translúcido com motion de texto:
    - Aos 5.1s (palavra "esquecia"): entra o alerta "❌ Pedidos esquecidos no WhatsApp".
    - Aos 8.7s (palavra "perdendo"): acende o destaque "Perda de clientes fiéis na barbearia" com ícone de cliente saindo.
  - y = 1420: Legenda Karaokê padrão nos blocos de fala, sem invadir o peito do apresentador.
- **Transição de Saída:** Corte dinâmico para a demonstração da solução.

---

## Cena 2: Como Funciona na Prática (11.16s a 18.56s | Frames 335 a 557)
- **Tipo:** veo | **Vídeo:** `video_2.mp4` (Barbeiro atendendo cliente com tesoura e toalha)
- **Fala:** "O sistema atualiza o calendário direto na conversa, liberando o horário antigo sem duplo agendamento."
- **Composição:** b) Celular moderno em perspectiva 3D elegante com conversa de WhatsApp e atualização de calendário ao vivo de um lado + card de etapas/benefícios com check animado do outro, sobre o b-roll de barbearia (`video_2.mp4`) com desfoque e máscara elegante no fundo.
- **Movimento de Câmera:** Pan suave do fundo + levitação 3D do mockup do celular (rotateY de 18deg para 8deg, float contínuo).
- **Elementos Visuais:**
  - y = 160: Badge "COMO FUNCIONA" + selo "Simulação" (32px obrigatório).
  - y = 260 a 980: Mockup de celular exibindo a automação em tempo real:
    - Balão 1 (Cliente): "Quero mudar meu corte das 14h para as 16h" (entra aos 11.7s).
    - Balão 2 (Agenda IA): "Horário das 16h confirmado! Horário antigo das 14h liberado no calendário ✅" (entra aos 13.8s com pop).
  - y = 1040 a 1280: Card lateral de verificação:
    - Check animado 1: "Sincronização instantânea na conversa" (12.7s).
    - Check animado 2: "Zero duplo agendamento / Sem conflitos" (16.2s).
- **Transição de Saída:** Zoom suave direcionando para o apresentador.

---

## Cena 3: O Dono Apresenta o Resultado (18.21s a 26.31s | Frames 546 a 789)
- **Tipo:** dono | **Vídeo:** `dono_3.mp4` (Apresentador na barbearia falando do sucesso)
- **Fala:** "Hoje não perco mais horários remarcados e mantenho minha recepção ativa vinte e quatro horas."
- **Composição:** h) Vídeo cheio com câmera em movimento push-in contínuo (scale 1.00 -> 1.06) e texto estritamente na faixa superior (y = 150 a 420), rosto 100% livre.
- **Movimento de Câmera:** Push-in contínuo no vídeo (scale 1.00 a 1.06).
- **Elementos Visuais:**
  - y = 160: Badge "O RESULTADO" em verde/âmbar (#10B981 / #F59E0B) com ícone de verificação.
  - y = 230 a 380: Grid superior de indicadores autorizados pelo briefing:
    - Card esquerdo (entra aos 19.2s): "Agenda Organizada: 0 Horários Perdidos".
    - Card direito (entra aos 23.2s): "Recepção Ativa 24h" com pulso de luz verde vivo.
  - y = 1420: Legenda Karaokê da fala da cena.
- **Transição de Saída:** Crossfade / escala para o Cartão Final.

---

## Cena 4: Cartão Final de Ação (25.96s a 29.90s | Frames 779 a 897)
- **Tipo:** cartao | **Foto:** `img_4.jpg` (Barbearia moderna com desfoque e véu #1F2937/0F172A)
- **Fala:** "Chame a gente no direct."
- **Composição:** e) + f) Motion branding de alta conversão: logotipo e nome da marca com glow + frase institucional dos fatos + Botão CTA pulsante com varredura de luz + arroba oficial.
- **Movimento de Câmera:** Zoom lento no fundo (1.00 -> 1.12) + pulso contínuo no botão de CTA (scale 1.00 a 1.06) + partículas luminosas flutuando.
- **Elementos Visuais:**
  - Sem Karaokê (regra do manual: no cartão final não mostra karaoke).
  - y = 300: Logo badge "INOVARE AGENDA" com ícone de calendário e IA em gradiente âmbar.
  - y = 480: Título principal "AGENDA IA" (64px, bold 900).
  - y = 580: Frase dos fatos: "Agendamentos automáticos 24h direto no WhatsApp" (36px, cor branca/âmbar).
  - y = 820 a 980: Botão de CTA gigante (largura 760px, altura 110px) com a exata ação solicitada:
    - "CHAME NO DIRECT" com ícone do direct/WhatsApp e feixe de brilho contínuo.
  - y = 1040: Badge da conta: "@inovareagenda" (38px, com ícone).
  - y = 1200: Benefício complementar dos fatos: "Sem conflito • Sem duplo agendamento • 24 Horas".
