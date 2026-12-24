# Plano de Edição - inovarecom_ia_20261224_162056

Referência usada: ESTRUTURA.json (Gancho forte focado na dor nos primeiros 2s, ritmo dinâmico de cortes com transições sincronizadas, texto cinético em destaque, sem slides estáticos).

- **Cena 1 (0.4s - 7.84s | 223 frames):** 
  - Composição: (a) Texto GIGANTE tela cheia ("WhatsApp sem parar?") sobre fundo com push-in robusto (`FotoViva` + `RecorteVivo` do dono/Galvão na lateral direita livre, x >= 600).
  - Movimento: Push-in contínuo de 1.0 -> 1.18 nos primeiros 2s, drift contínuo de escala no texto e no recorte do apresentador.
  - Palavras / Efeitos: Áudio de narração e bordão do Chaves ("Ninguém tem paciência comigo.") com texto gigante correspondente. `<Impacto>` na palavra-chave.
  - Transição: `<TransitionSeries.Transition>` com Rasgo/Mergulho.

- **Cena 2 (7.84s - 18.78s | 328 frames):**
  - Composição: (b) Celular inclinado em 3D (mostrando interface WhatsApp/Hermes Call) de um lado (x <= 480) + texto forte do outro ("Ligações automáticas com IA").
  - Movimento: Pan contínuo e rotação suave 3D, push-in de 1.0 -> 1.15.
  - Palavras / Efeitos: Narração e bordão do Seu Madruga ("Não tem trabalho ruim..."). Fundo `<FotoViva>` com push-in.
  - Transição: Flash / Corte sincronizado.

- **Cena 3 (18.78s - 26.66s | 236 frames):**
  - Composição: (c) Tela dividida / Comparativo antes x depois (Concorrência sofrendo vs Atendimento IA 24h).
  - Movimento: Zoom-in em 1.14, elementos com drift de 25px.
  - Palavras / Efeitos: "Atendimento 24h real". Karaokê ativo na base.

- **Cena 4 (26.66s - 32.61s | 179 frames):**
  - Composição: (g) Grade / Checklist de benefícios com ícones e texto forte ("Escale suas vendas").
  - Movimento: Push-in contínuo de 1.0 -> 1.16, elementos subindo com mola.
  - Palavras / Efeitos: "Escale quantas ligações precisar...".

- **Cena 5 (32.61s - 35.33s | 82 frames) - Cartão Final:**
  - Composição: (f) Cartão final com desfoque e véu escuro na cor da marca (`#25D366`), marca "Hermes Call", frase de chamada, apresentador recortado (`dono_1_recorte.png`) animado, e botão de CTA ("CHAME NO DIRECT") pulsando continuamente a cada 1.0s (`<Pulsar>`), @inovarecom.ia.
  - Movimento: Push-in de 1.0 -> 1.15, botão pulsando, drift residual no recorte.
