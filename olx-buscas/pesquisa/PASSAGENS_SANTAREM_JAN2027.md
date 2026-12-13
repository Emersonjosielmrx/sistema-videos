# Passagens Belém ↔ Santarém, 2 adultos — consulta de 12/12/2026
Pedido: 2 pessoas, ida de 01 a 07/01/2027 (chegando em Santarém até a madrugada do dia 07), volta de 07 a 20/01/2027,
o mais barato possível. Valores para AS 2 PESSOAS, com taxas, só bagagem de mão. **Refazer antes de comprar.**
(Correção: na 1ª tabela, os "R$ 560 da Decolar" eram só a ida, não ida e volta.)

## Avião — melhores, total para 2 pessoas
| Total 2 pessoas | Site | Ida | Volta | Link |
|---|---|---|---|---|
| **R$ 1.706** | MaxMilhas (Pix) | 07/01 Azul 02:00→03:25 | 17/01 Azul 04:05→05:30 | https://www.maxmilhas.com.br/busca-passagens-aereas/RT/BEL/STM/2027-01-07/2027-01-17/2/0/0/EC |
| R$ 1.716 | MaxMilhas, trechos separados | 07/01 Azul 02:00 (R$ 872) | 13/01 Azul 04:05 (R$ 844) | ida: https://www.maxmilhas.com.br/busca-passagens-aereas/OW/BEL/STM/2027-01-07/2/0/0/EC · volta: https://www.maxmilhas.com.br/busca-passagens-aereas/OW/STM/BEL/2027-01-13/2/0/0/EC |
| R$ 1.728 | 123milhas (Pix) | 07/01 Azul 02:00 | 13/01 ou 17/01 Azul 04:05 | https://123milhas.com/v2/busca?de=BEL&para=STM&adultos=2&criancas=0&bebes=0&ida=07-01-2027&volta=13-01-2027&classe=3&is_matrix_view=false |
| R$ 1.790 | 123milhas (Pix) | 07/01 Azul 02:00 | 13/01 Gol 15:10 | (mesmo link) |
| ~R$ 1.706 | Kayak (R$ 853/pessoa) | 07/01 Azul 02:00 | 13/01 Azul 04:05 | https://www.kayak.com.br/flights/BEL-STM/2027-01-07/2027-01-13/2adults?sort=price_a |
| R$ 2.045 | MaxMilhas | 07/01 | 11/01 Azul 04:05 | https://www.maxmilhas.com.br/busca-passagens-aereas/RT/BEL/STM/2027-01-07/2027-01-11/2/0/0/EC |
| R$ 2.049 | MaxMilhas | 07/01 | 08/01 Azul 23:35 | https://www.maxmilhas.com.br/busca-passagens-aereas/RT/BEL/STM/2027-01-07/2027-01-08/2/0/0/EC |
| R$ 2.227 | MaxMilhas | 06/01 Azul 02:00 | 13/01 | — |
| R$ 2.239 | 123milhas | 05/01 Azul 02:00 | 13/01 | — |
Decolar: só a ida para 2 = R$ 1.118. Gol e LATAM direto saem bem mais caros. Quem faz o direto barato é a Azul (02:00).
Regra: ida no dia 07 (voo das 02:00) e volta de 13/01 em diante = mais barato. Volta no 08 ou 11 = +R$ 340.

## Barco (sem preço oficial de 2026; fontes antigas)
- AR Transportes / Macazon, Terminal Hidroviário de Belém, ~1 vez por semana, ~2,5–3 dias, sem refeição.
- Rede R$ 200–300 por pessoa; camarote ~R$ 790–1.000 (para o camarote). Ida e volta de rede para 2 ≈ R$ 800–1.200.
- Fontes: https://www.rome2rio.com/pt/s/Bel%C3%A9m/Santar%C3%A9m-Par%C3%A1-Brasil ·
  https://www.oliberal.com/para/como-ir-de-belem-para-e-alter-do-chao-em-santarem-veja-as-opcoes-de-transporte-1.834800 ·
  https://belturismo.com.br/passagens/compra-venda-de-passagem-de-navio-de-santarem-para-belem-5/
- Não existe lancha rápida Belém–Santarém. Ônibus + balsa (Ouro e Prata) ~R$ 440–590 por pessoa:
  https://www.buscaonibus.com.br/en/timetable/belem/santarem

Dados de 1 adulto por dia (Google): `passagens_santarem.json`. Telas de 2 adultos: `D:\olx-buscas\estado\stm2\`.
Para refazer: `python D:\olx-buscas\estado\stm2_sites.py` (apagar a pasta stm2 antes) e `estado\varrer_stm.py`.
