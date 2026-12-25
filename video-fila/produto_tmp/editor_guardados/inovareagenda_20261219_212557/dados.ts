import {PalavraK} from '../../lib/karaoke';

export const PALAVRAS_KARAOKE: PalavraK[] = [
  // Cena 0: SEM LEGENDA KARAOKÊ (eliminada duplicação conforme feedback do diretor/legibilidade)

  // Cena 1: Dono (3.52s a 11.63s / transição 11.28s)
  // Bloco 1: "DOIS CLIENTES QUERIAM O MESMO HORÁRIO" (completo, sem omitir horário)
  {p: 'Dois', ini: 4.704, fim: 5.064, quebraAntes: true},
  {p: 'clientes', ini: 5.064, fim: 5.584},
  {p: 'queriam', ini: 5.584, fim: 5.944},
  {p: 'o', ini: 5.944, fim: 6.244},
  {p: 'mesmo', ini: 6.244, fim: 6.464},
  {p: 'horário', ini: 6.464, fim: 6.964, quebraApos: true, fimBloco: 6.96},

  // Bloco 2: "e a confusão gerava atrasos"
  {p: 'e', ini: 6.964, fim: 7.324, quebraAntes: true},
  {p: 'a', ini: 7.324, fim: 7.604},
  {p: 'confusão', ini: 7.604, fim: 8.384},
  {p: 'gerava', ini: 8.384, fim: 9.044},
  {p: 'atrasos', ini: 9.044, fim: 9.884, quebraApos: true, fimBloco: 9.88},

  // Bloco 3: "no meu atendimento."
  {p: 'no', ini: 9.884, fim: 10.064, quebraAntes: true},
  {p: 'meu', ini: 10.064, fim: 10.264},
  {p: 'atendimento.', ini: 10.264, fim: 10.904, quebraApos: true, fimBloco: 11.28},

  // Cena 2: Conversa (11.28s a 19.29s / transição 18.94s)
  // Bloco 1: "A IA agenda,"
  {p: 'A', ini: 11.778, fim: 11.862, quebraAntes: true},
  {p: 'IA', ini: 11.874, fim: 13.16},
  {p: 'agenda,', ini: 13.172, fim: 13.653, quebraApos: true, fimBloco: 13.67},

  // Bloco 2: "confirma e reagenda" (incluindo reagenda explicitamente)
  {p: 'confirma', ini: 13.689, fim: 14.29, quebraAntes: true},
  {p: 'e', ini: 14.302, fim: 14.362},
  {p: 'reagenda', ini: 14.374, fim: 14.879, quebraApos: true, fimBloco: 14.885},

  // Bloco 3: "sozinha no WhatsApp,"
  {p: 'sozinha', ini: 14.891, fim: 15.372, quebraAntes: true},
  {p: 'no', ini: 15.384, fim: 15.48},
  {p: 'WhatsApp,', ini: 15.492, fim: 16.117, quebraApos: true, fimBloco: 16.20},

  // Bloco 4: "bloqueando horários sem conflito." (completo, sem isolar só 'conflito')
  {p: 'bloqueando', ini: 16.273, fim: 16.802, quebraAntes: true},
  {p: 'horários', ini: 16.814, fim: 17.199},
  {p: 'sem', ini: 17.211, fim: 17.379},
  {p: 'conflito.', ini: 17.391, fim: 18.004, quebraApos: true, fimBloco: 18.94},

  // Cena 3: Resultado (18.94s a 25.59s / transição 25.24s)
  // Bloco 1: "Minha rotina agora tem"
  {p: 'Minha', ini: 19.43, fim: 19.646, quebraAntes: true},
  {p: 'rotina', ini: 19.658, fim: 20.079},
  {p: 'agora', ini: 20.091, fim: 20.44},
  {p: 'tem', ini: 20.452, fim: 20.596, quebraApos: true, fimBloco: 20.605},

  // Bloco 2: "agendamentos automáticos" (corrigido: nunca omitido)
  {p: 'agendamentos', ini: 20.608, fim: 21.233, quebraAntes: true},
  {p: 'automáticos', ini: 21.245, fim: 22.098, quebraApos: true, fimBloco: 22.105},

  // Bloco 3: "vinte e quatro horas"
  {p: 'vinte', ini: 22.11, fim: 22.375, quebraAntes: true},
  {p: 'e', ini: 22.387, fim: 22.411},
  {p: 'quatro', ini: 22.423, fim: 22.783},
  {p: 'horas', ini: 22.795, fim: 23.084, quebraApos: true, fimBloco: 23.092},

  // Bloco 4: "sem duplo agendamento."
  {p: 'sem', ini: 23.096, fim: 23.276, quebraAntes: true},
  {p: 'duplo', ini: 23.288, fim: 23.577},
  {p: 'agendamento.', ini: 23.589, fim: 24.31, quebraApos: true, fimBloco: 25.24},

  // Cena 4: Cartão Final & CTA (25.24s a 29.19s)
  // Bloco 1: "Chame a gente no direct." (adicionado conforme feedback roteiro_marca)
  {p: 'Chame', ini: 25.738, fim: 26.087, quebraAntes: true},
  {p: 'a', ini: 26.099, fim: 26.159},
  {p: 'gente', ini: 26.171, fim: 26.495},
  {p: 'no', ini: 26.507, fim: 26.603},
  {p: 'direct.', ini: 26.616, fim: 27.229, quebraApos: true, fimBloco: 28.50},
];
