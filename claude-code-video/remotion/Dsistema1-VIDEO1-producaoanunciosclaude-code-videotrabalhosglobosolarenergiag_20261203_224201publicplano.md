# Plano de Edição - Globo Solar (globosolarenergiag_20261203_224201)

Referência levada: Ritmo dinâmico de cortes rápidos (a cada 4-5s), texto em destaque com fundo transparente e contraste forte, transições fluidas e uso de elemento de ancoragem visual (apresentador e fotos vivas).

- **Cena 1 (0.4s - 4.25s): Dor / Gancho Inicial**
  - **Composição**: (a) Texto GIGANTE tela cheia ("CONTA DE LUZ") com palavra-chave em marca-texto `#EA3A21` sobre foto escurecida (`img_1.jpg`) com `FotoViva` (zoom contínuo scale 1.0 -> 1.18).
  - **Elementos**: Apresentador em primeiro plano (`dono_1_recorte.png`) à esquerda com efeito `RecorteVivo` (aproximar), texto principal à direita em y=400, legenda karaokê embaixo.
  - **Movimento**: Push-in contínuo na foto, apresentador com drift suave, texto surge em 0.2s com pop.
  - **Área do Apresentador**: x <= 450 (esquerda). Zona livre para textos e cards: x >= 500 (direita).

- **Cena 2 (4.25s - 8.16s): Solução / Apresentação do Sol**
  - **Composição**: (f) Foto recortada em arco/máscara sobre fundo da marca com grafismos solares e o texto "ENERGIA SOLAR".
  - **Elementos**: `img_2.jpg` com `FotoViva` (pan para cima), card central flutuante com sombra, ícone de sol brilhando.
  - **Movimento**: Pan contínuo vertical + `Flutuar` no card de destaque.

- **Cena 3 (8.16s - 13.57s): Serviços (Casa, Comércio, Campo)**
  - **Composição**: (g) Grade/checklist de 3 benefícios ("Projeto", "Instalação", "Casa, Comércio e Campo") com ✓ animado aparecendo na palavra falada.
  - **Elementos**: `img_3.jpg` de fundo com desfoque leve e zoom, cards modernos translúcidos entrando na lateral um a um.
  - **Movimento**: Cada card surge com `Surgir como="subir"` na palavra exata da narração.

- **Cena 4 (13.57s - 19.22s): Financiamento e WhatsApp**
  - **Composição**: (b) Celular inclinado em 3D simulando o WhatsApp ("Orçamento via WhatsApp") de um lado + texto forte "PARCELAMENTO FÁCIL" do outro.
  - **Elementos**: `img_4.jpg` ao fundo, mockup de celular customizado em React exibindo balão de orçamento.
  - **Movimento**: Celular com rotação suave e pulsação no botão de WhatsApp.

- **Cena 5 (19.22s - 22.48s): Cartão Final**
  - **Composição**: Cartão final com desfoque de fundo (`img_4.jpg`), véu escuro (`#1A222D` a 50%), marca gigante "Globo Solar", apresentador (`dono_2_recorte.png`) à esquerda, botão de CTA pulsante "ORÇAMENTO PELO WHATSAPP" à direita, e `@globosolarenergiag`.
  - **Movimento**: Push-in contínuo (scale 1.0 -> 1.15), botão pulsando continuamente, apresentador com drift.
