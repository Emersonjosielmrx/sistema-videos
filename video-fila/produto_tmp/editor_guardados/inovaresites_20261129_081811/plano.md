# Plano de Edição — inovaresites_20261129_081811
Produto: Landing Page e Comunicação (Inovare Sites)
Duração: 31.65 s (950 frames @ 30 fps)
Cores: Marca/Destaque `#EC4899`, Fundo Escuro `#18181B`, Texto `#FFFFFF`
Paleta de Apoio: `#0F0F14`, `#10B981` (ganho), `#EF4444` (dor)

## Visão Geral de Câmera e Linguagem Visual
- Trabalho com padrão de agência: motion design com ritmo, molas dinâmicas (springs), tipografia cinética balanceada, backgrounds dinâmicos com zoom contínuo e microinterações a cada segundo.
- Zero sobreposição no rosto do apresentador: todos os grafismos nas cenas de dono ficam estritamente em y=154 a y=405 (topo seguro) e karaokê na base (y=1560), garantindo amplo headroom (> 60px livre acima da cabeça).
- Legenda Karaokê pronta (`src/lib/karaoke.tsx`) ativa durante as falas das cenas 1 a 3, desligada no cartão final e na cena 0 (onde o card dinâmico já faz o papel de karaokê).
- Tipografia inegociável: mínimo de 32px para qualquer texto, 40px a 56px para títulos.

---

## Cena 0 (0.00s – 4.88s | frames 0 a 146)
- **Tipo:** `pergunta`
- **Fala:** "Ter um site realmente ajuda a vender ou é só despesa?"
- **Composição:** (a) Texto cinético balanceado em card unificado (y=230 a 415) com destaque dinâmico sincronizado com a locução ("AJUDA A VENDER" aos 1.48s e "OU É SÓ DESPESA?" aos 2.32s) + Janela comparativa completa ("Site Comum" vs "Página Pronta") visível antes de 1.2s (y=505 a 785) + Mockup realista de smartphone da Landing Page na metade inferior (y=920 a 1480), eliminando todo espaço morto.
- **Câmera:** Push-in contínuo na foto de fundo (scale 1.04 -> 1.22) com rotação sutil (-0.5° -> +0.5°) e grid geométrico animado.
- **Transição:** Flash de corte com expansão de luz e push dinâmico para a cena do dono.

---

## Cena 1 (4.53s – 12.39s | frames 136 a 372)
- **Tipo:** `dono` (vídeo `dono_1.mp4`)
- **Fala:** "Eu mantinha um site comum parado que só dava despesa e não trazia clientes para a empresa."
- **Composição:** (h) Vídeo do apresentador com câmera em zoom lento contínuo (scale 1.00 -> 1.05) e HUD de alerta/dor no topo (y=165 a 440). Rosto 100% desobstruído.
- **Transição:** Deslize lateral de painel com blur direcional para a cena 2.

---

## Cena 2 (12.04s – 20.23s | frames 361 a 607)
- **Tipo:** `dono` (vídeo `dono_2.mp4`)
- **Fala:** "Troquei por uma página estruturada, com comunicação direta e vídeo demo apresentando meu produto."
- **Composição:** (g) Vídeo do apresentador com punch-in de escala (1.16 -> 1.23) e reenquadramento para baixo (+155px) garantindo respiro total de headroom (> 60px) acima da cabeça. Mockup compacto de navegador (y=194 a 405) demonstrando visualmente a Landing Page, Comunicação Direta e Vídeo Demo com scrubber bar em ação, acompanhado de pílulas compactas em linha única.
- **Transição:** Snap zoom e corte dinâmico para cena 3.

---

## Cena 3 (19.88s – 28.06s | frames 596 a 841)
- **Tipo:** `dono` (vídeo `dono_3.mp4`)
- **Fala:** "Hoje o site deixou de ser custo e funciona como página de vendas, transformando visitas em clientes."
- **Composição:** (c) Vídeo do apresentador reenquadrado para baixo (+120px) com transição snap zoom / whip pan na entrada. Card fixo centralizado com estilo visual uniforme (y=206 a 335) alternando os 3 estágios do resultado (1/3, 2/3, 3/3: "DEIXOU DE SER CUSTO", "PÁGINA DE VENDAS", "VISITAS ➔ CLIENTES") com > 80px de headroom livre acima da cabeça.
- **Transição:** Zoom-in com transição dimensional para o Cartão Final.

---

## Cena 4 (27.71s – 31.65s | frames 831 a 950)
- **Tipo:** `cartao`
- **Fala:** "Chame a gente no direct."
- **Composição:** Cartão final de alta conversão. Fundo com blur e slow zoom contínuo no card central (0.94 -> 1.04). Entrada dos 3 benefícios em efeito stagger escalonado (~0.4s entre cada item). Botão CTA "CHAME NO DIRECT" compacto (largura 780px, mantendo 150px de margem lateral segura) com pulso contínuo e faixa de brilho luminoso (shimmer sweep) em looping constante. Selo `@inovaresites` no rodapé.
