# Revenda: comprar na OLX, vender em Paragominas — 22/12/2026
OLX = menor anúncio aproveitável com frete real até Paragominas (CEP 68625016). Paragominas = preço PEDIDO no
Marketplace do Facebook (não é preço vendido). Diferença bruta, sem contar desconto, conserto e garantia.

| Produto | OLX com frete | Paragominas pede | Diferença |
|---|---|---|---|
| Nintendo Switch V1 com dock | 1.034 | 2.000 (só 2 anúncios) | ~965 |
| PS4 Pro, 2 controles + jogos | 1.235 | 2.000 | ~765 |
| iPhone 12 64 GB | 635 | 1.300–1.380 | ~665–745 |
| JBL PartyBox 120 (Santarém) | 1.032 | 1.650–2.150 | ~620–1.120 |
| iPad 9 | 1.135 | 1.750 (1 anúncio) | ~615 |
| PS3 Super Slim | 335 | 900–1.200 | ~565–865 |
| iPhone 13 | 1.035 | 1.580–1.750 | ~545–715 |
| Notebook Dell E5430 8 GB SSD 256 | 426 | 950–1.349 | ~525–920 |
| Switch Lite | 835–850 | 1.300–1.350 | ~450–515 |
| PS4 comum | 835 | 1.300–1.550 | ~465–715 |
| Epson L3250 (Belém) | 480 | 900–989 | ~420–510 |
| Apple Watch Series 7 | 533 | 800–1.550 | ~270–1.020 |
| iPhone 11 | 435 | 680–950 | ~245–515 |
| PS2 | 302 | 500–740 | ~200–440 |

Fraco ou sem comparação: S20 FE (400 x 450–700), Xbox Series S, G29, GoPro, Xbox 360.

## Como refazer
- OLX: apagar `estado\revenda_olx.json` e rodar `python estado\revenda_olx.py` (produtos no topo do script).
- Facebook SEM login: `https://www.facebook.com/marketplace/104134016290790/search/?query=<produto>&exact=false`
  (104134016290790 = Paragominas; `/recife/` e `/belem/` também funcionam). Script: `estado\precos_fb.py`.
- Dados: `estado\revenda_olx.json` (com links) e `estado\fb_paragominas.json`.
- Conta msenergypara (só leitura, 22/12): logada, sem nenhum anúncio de venda no Marketplace.

## Atualização 22/12 à noite: Apple e outros (sem PS4 e sem impressora, a dona descartou)
| Produto | OLX com frete | Paragominas pede | Diferença |
|---|---|---|---|
| iPad 8 | 735 | sem iPad 8 igual; iPad 6 128 GB 1.600, iPad 9 1.750 (1 anúncio cada) | incerta, ~865 |
| iPhone 12 64 GB | 635 | 1.300–1.380 | ~665–745 |
| iPhone 14 256 GB (Recife) | 1.385 | 1.900–2.200 | ~515–815 |
| Xbox One S | 635 | 1.100–1.350 | ~465–715 |
| iPhone 13 Pro Max | 1.535 | 1.990–3.350 | ~455–1.815 |
| Galaxy S22 Ultra | 1.140 | 1.950 (1 anúncio) | ~810 |
| JBL Boombox 3 (Belém) | 900 | 1.150–1.500 | ~250–600 |
| Poco X6 Pro (São Luís) | 750 | 500–1.500 | -250 a 750 |
| iPhone XR 128 GB | 382 | 580–750 | ~200–370 |
| Tab A9+ | 736 | 980 (1 anúncio) | ~245 |
| Quest 2 | 1.235 | 1.500 (1 anúncio) | ~265 |
| Galaxy Watch 6 | 455 | 600 (1 anúncio) | ~145 |

Descartados: Galaxy S23 (só com linhas na tela), guitarra Ibanez, iPad 10, MacBook até 2012.
Mercado Livre: Apple mais caro que a OLX (iPhone 11 900+, 12 1.000, 13 1.700, Watch 7 849).
Dados: `estado\revenda_olx_apple.json`, `estado\revenda_olx_outros.json`, `estado\ml_revenda.json`, `estado\fb_paragominas2.json`.