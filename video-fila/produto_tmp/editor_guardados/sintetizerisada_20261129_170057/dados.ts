export interface BriefingPalavra {
  p: string;
  ini: number;
  fim: number;
  cena: number;
  quebraAntes?: boolean;
  quebraApos?: boolean;
  quebraLinha?: boolean;
}

export const briefingData = {
  marca: 'Agenda IA',
  produto: 'Agenda IA',
  publico:
    'clínicas, consultórios, salões, barbearias, estúdios e prestadores de serviço que vivem de horário marcado',
  fatos: [
    'Agendamentos automaticos com IA',
    'Agendamentos automáticos 24h',
    'IA agenda, confirma e reagenda sozinha, direto no WhatsApp, sem conflito e sem duplo agendamento. Recepção humana custa 2500 por mês; a Agenda IA trabalha 24 horas a partir de 199.',
  ],
  cliente_real: false,
  cores: {
    marca: '#FFA94D',
    apoio: '#1F2937',
    fundo_escuro: '#1F2937',
    destaque: '#FFA94D',
    texto_sobre_marca: '#1F2937',
  },
  arroba: '@sintetizerisada',
  convite: 'Chame no direct',
  convite_voz: 'Chame a gente no direct.',
  titulo: 'Chega de digitar horários vagos no WhatsApp',
  gancho_tela: 'Cansado de digitar horários?',
  duracao_s: 31.73,
  cenas: [
    {
      n: 0,
      ini: 0.0,
      fim: 4.86,
      tipo: 'pergunta',
      fala: 'Passa o dia inteiro digitando horário vago no WhatsApp?',
      foto: 'img_0.jpg',
    },
    {
      n: 1,
      ini: 4.51,
      fim: 11.98,
      tipo: 'dono',
      fala: 'Antes eu passava horas digitando os mesmos horários vagos no WhatsApp para cada cliente.',
      rotulo: 'O problema',
      video: 'dono_1.mp4',
    },
    {
      n: 2,
      ini: 11.63,
      fim: 20.25,
      tipo: 'conversa',
      fala: 'A Agenda IA responde cada mensagem no WhatsApp, mostra a grade livre e confirma tudo sozinha.',
      rotulo: 'Como funciona',
      conversa: [
        {de: 'cliente', texto: 'Oi! Tem horário livre amanhã à tarde?'},
        {
          de: 'empresa',
          texto: 'Olá! Amanhã tenho vagas às 14h, 15h30 e 17h. Qual prefere?',
        },
        {de: 'cliente', texto: 'Pode marcar às 15h30, por favor.'},
        {
          de: 'empresa',
          texto: 'Combinado! Seu horário está confirmado para amanhã às 15h30.',
        },
      ],
      foto: 'img_2.jpg',
    },
    {
      n: 3,
      ini: 19.9,
      fim: 28.09,
      tipo: 'dono',
      fala: 'Hoje eu não perco mais tempo digitando. Os agendamentos acontecem sozinhos e eu foco no meu trabalho.',
      rotulo: 'O resultado',
      video: 'dono_3.mp4',
    },
    {
      n: 4,
      ini: 27.74,
      fim: 31.73,
      tipo: 'cartao',
      fala: 'Chame a gente no direct.',
      foto: 'img_4.jpg',
    },
  ],
  palavras: [
    {p: 'Passa', ini: 0.319, fim: 0.65, cena: 0, quebraAntes: true},
    {p: 'o', ini: 0.662, fim: 0.711, cena: 0},
    {p: 'dia', ini: 0.723, fim: 0.919, cena: 0},
    {p: 'inteiro', ini: 0.932, fim: 1.336, cena: 0},
    {p: 'digitando', ini: 1.348, fim: 1.863, cena: 0, quebraAntes: true},
    {p: 'horário', ini: 1.875, fim: 2.206, cena: 0},
    {p: 'vago', ini: 2.219, fim: 2.562, cena: 0},
    {p: 'no', ini: 2.574, fim: 2.66, cena: 0, quebraAntes: true},
    {p: 'WhatsApp?', ini: 2.672, fim: 4.3, cena: 0},
    {p: 'Antes', ini: 5.418, fim: 6.098, cena: 1, quebraAntes: true},
    {p: 'eu', ini: 6.098, fim: 6.318, cena: 1},
    {p: 'passava', ini: 6.318, fim: 6.718, cena: 1},
    {p: 'horas', ini: 6.718, fim: 7.078, cena: 1},
    {p: 'digitando', ini: 7.078, fim: 7.698, cena: 1, quebraAntes: true},
    {p: 'os', ini: 7.698, fim: 7.898, cena: 1},
    {p: 'mesmos', ini: 7.898, fim: 8.258, cena: 1},
    {p: 'horários', ini: 8.258, fim: 8.638, cena: 1, quebraLinha: true},
    {p: 'vagos', ini: 8.638, fim: 9.038, cena: 1},
    {p: 'no', ini: 9.038, fim: 9.138, cena: 1},
    {p: 'WhatsApp', ini: 9.138, fim: 9.678, cena: 1},
    {p: 'para', ini: 9.678, fim: 10.218, cena: 1, quebraAntes: true},
    {p: 'cada', ini: 10.218, fim: 10.498, cena: 1},
    {p: 'cliente.', ini: 10.498, fim: 11.4, cena: 1},
    {p: 'A', ini: 12.122, fim: 12.22, cena: 2, quebraAntes: true},
    {p: 'Agenda', ini: 12.232, fim: 12.6, cena: 2},
    {p: 'IA', ini: 12.612, fim: 13.862, cena: 2},
    {p: 'responde', ini: 13.874, fim: 14.401, cena: 2},
    {p: 'cada', ini: 14.414, fim: 14.696, cena: 2, quebraAntes: true},
    {p: 'mensagem', ini: 14.708, fim: 15.259, cena: 2},
    {p: 'no', ini: 15.272, fim: 15.357, cena: 2},
    {p: 'WhatsApp,', ini: 15.37, fim: 16.031, cena: 2},
    {p: 'mostra', ini: 16.289, fim: 16.632, cena: 2, quebraAntes: true},
    {p: 'a', ini: 16.644, fim: 16.681, cena: 2},
    {p: 'grade', ini: 16.693, fim: 16.999, cena: 2},
    {p: 'livre', ini: 17.012, fim: 17.416, cena: 2, quebraLinha: true},
    {p: 'e', ini: 17.453, fim: 17.514, cena: 2},
    {p: 'confirma', ini: 17.526, fim: 18.078, cena: 2},
    {p: 'tudo', ini: 18.102, fim: 18.347, cena: 2},
    {p: 'sozinha.', ini: 18.36, fim: 19.6, cena: 2},
    {p: 'Hoje', ini: 20.654, fim: 21.254, cena: 3, quebraAntes: true},
    {p: 'eu', ini: 21.254, fim: 21.374, cena: 3},
    {p: 'não', ini: 21.374, fim: 21.514, cena: 3},
    {p: 'perco', ini: 21.514, fim: 21.814, cena: 3},
    {p: 'mais', ini: 21.814, fim: 22.074, cena: 3, quebraLinha: true},
    {p: 'tempo', ini: 22.074, fim: 22.274, cena: 3},
    {p: 'digitando.', ini: 22.274, fim: 23.074, cena: 3},
    {p: 'Os', ini: 23.534, fim: 23.714, cena: 3, quebraAntes: true},
    {p: 'agendamentos', ini: 23.714, fim: 24.354, cena: 3},
    {p: 'acontecem', ini: 24.354, fim: 25.174, cena: 3},
    {p: 'sozinhos', ini: 25.174, fim: 25.874, cena: 3, quebraAntes: true},
    {p: 'e', ini: 25.874, fim: 26.274, cena: 3},
    {p: 'eu', ini: 26.274, fim: 26.534, cena: 3},
    {p: 'foco', ini: 26.534, fim: 27.194, cena: 3},
    {p: 'no', ini: 27.194, fim: 27.394, cena: 3, quebraLinha: true},
    {p: 'meu', ini: 27.394, fim: 27.554, cena: 3},
    {p: 'trabalho.', ini: 27.554, fim: 27.95, cena: 3},
    {p: 'Chame', ini: 28.231, fim: 28.586, cena: 4},
    {p: 'a', ini: 28.599, fim: 28.66, cena: 4},
    {p: 'gente', ini: 28.672, fim: 29.003, cena: 4},
    {p: 'no', ini: 29.015, fim: 29.113, cena: 4},
    {p: 'direct', ini: 29.126, fim: 29.751, cena: 4},
  ] as BriefingPalavra[],
};

// Formatação do karaokê: sem legenda na cena 0 (pergunta já fixa na tela) nem no cartão final (cena 4)
export const karaokePalavras: BriefingPalavra[] = briefingData.palavras
  .filter((p) => p.cena >= 1 && p.cena < 4)
  .map((p, idx, arr) => {
    const isLastOfCena = idx === arr.length - 1 || p.cena !== arr[idx + 1].cena;
    const isFirstOfCena = idx === 0 || p.cena !== arr[idx - 1].cena;
    return {
      ...p,
      quebraApos: p.quebraApos || isLastOfCena,
      quebraAntes: p.quebraAntes || isFirstOfCena,
    };
  });
