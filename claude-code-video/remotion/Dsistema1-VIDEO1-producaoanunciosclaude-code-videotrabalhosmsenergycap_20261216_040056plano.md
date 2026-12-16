# Plano de Edição - MS Energy (msenergycap_20261216_040056)

- **Cena 1 (0.4s - 4.78s):**
  - **Composição:** Texto GIGANTE tela cheia sobre foto com push-in agressivo de câmera (`FotoViva` de 1.0 a 1.20) e fundo escurecido.
  - **Elementos:** Texto "CONTA DE LUZ ALTA?" centralizado com fonte pesada (Montserrat 900), palavra "ALTA?" em `#C81E37`, com animação de pop (`<Surgir como="pop">`) no quadro 6. Pílula de reforço embaixo ("No Pará, todo mês pesa no bolso") surgindo no quadro 18.
  - **Zona Segura e Apresentador:** Sem rosto do apresentador nesta cena de gancho (foco 100% na dor e texto gigante).
  - **Transição:** Transição de impacto por Mergulho/zoom para a Cena 2.

- **Cena 2 (4.78s - 10.92s):**
  - **Composição:** Parallax com recorte do apresentador na lateral esquerda (`dono_1_recorte.png`, altura 1200) e card moderno informativo na lateral direita.
  - **Elementos:** Fundo `img_2.jpg` com `FotoViva` e pan. Card à direita com fundo translúcido escuro e borda vermelha da marca, destacando "QUASE 10 ANOS" em letras grandes e texto de apoio.
  - **Zona Segura e Apresentador:** Apresentador ancorado à esquerda (`left: -40`), cards e textos estritamente na lateral direita livre (x >= 480), mantendo margem segura ao redor da cabeça.
  - **Transição:** Transição seca limpa ou corte dinâmico.

- **Cena 3 (10.92s - 16.33s):**
  - **Composição:** Grade/checklist de 3 benefícios (Projeto, Instalação, Manutenção) com ✓ animado, cada um entrando sequencialmente nas palavras faladas, sobre a foto `img_3.jpg` com push-in contínuo (`FotoViva` de 1.0 a 1.16).
  - **Elementos:** Título superior "NOSSA EQUIPE CUIDA DE TUDO" e 3 cards de itens de checklist entrando da direita (`<Surgir como="daDir">`).
  - **Zona Segura e Apresentador:** Centralizado na faixa útil y 300–1200, totalmente livre e legível.
  - **Transição:** Mergulho para a Cena 4.

- **Cena 4 (16.33s - 20.98s):**
  - **Composição:** Foto cheia com câmera em movimento forte (`FotoViva` de 1.0 a 1.16, `img_4.jpg`), título centralizado com palavra-chave em destaque e badge de apoio.
  - **Elementos:** "GERE SUA PRÓPRIA ENERGIA COM O SOL" em destaque com pop e subida.
  - **Zona Segura e Apresentador:** Faixa central, excelente contraste, sem sobreposição de rostos.
  - **Transição:** Mergulho para o Cartão Final.

- **Cena 5 - Cartão Final (20.98s - 25.69s):**
  - **Composição:** Cartão final com desfoque moderado na foto de fundo (`img_1.jpg`, desfoque 6 px), véu escuro translúcido na cor da marca, apresentador recortado à direita (`dono_2_recorte.png`, altura 1050), e blocos de encerramento à esquerda.
  - **Elementos:** Nome da marca "MS Energy", título forte "PEÇA SEU ORÇAMENTO", subtítulo "Atendimento especializado no Pará", botão de CTA ("ORÇAMENTO GRÁTIS") com pulsar contínuo (`<Pulsar>`), e arroba `@msenergycap`.
  - **Zona Segura e Apresentador:** Apresentador à direita, textos e botão à esquerda. Sem colisão facial, 100% dentro da zona segura (y <= 1580).
