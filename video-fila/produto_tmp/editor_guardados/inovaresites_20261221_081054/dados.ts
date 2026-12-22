import type {PalavraK} from '../../lib/karaoke';

export const CORES = {
  marca: '#EC4899',
  apoio: '#18181B',
  fundoEscuro: '#18181B',
  destaque: '#EC4899',
  textoSobreMarca: '#FFFFFF',
};

export const DURACAO_S = 32.03;
export const FPS = 30;
export const DURACAO_FRAMES = Math.ceil(DURACAO_S * FPS); // 961

export const CENAS = [
  {n: 0, ini: 0.0, fim: 5.89, tipo: 'pergunta', foto: 'img_0.jpg'},
  {n: 1, ini: 5.54, fim: 13.65, tipo: 'dono', video: 'dono_1.mp4'},
  {n: 2, ini: 13.3, fim: 20.68, tipo: 'imagem', foto: 'img_2.jpg'},
  {n: 3, ini: 20.33, fim: 28.44, tipo: 'dono', video: 'dono_3.mp4'},
  {n: 4, ini: 28.09, fim: 32.03, tipo: 'cartao', foto: 'img_4.jpg'},
] as const;

// Palavras apenas das cenas 0..3 (sem legenda no cartao final)
export const PALAVRAS_KARAOKE: PalavraK[] = [
  // Cena 0
  {p: 'Como', ini: 0.318, fim: 0.558, quebraAntes: true},
  {p: 'posso', ini: 0.57, fim: 0.859},
  {p: 'explicar', ini: 0.871, fim: 1.34},
  {p: 'meu', ini: 1.352, fim: 1.508},
  {p: 'produto', ini: 1.52, fim: 1.977},
  {p: 'de', ini: 1.989, fim: 2.073},
  {p: 'um', ini: 2.085, fim: 2.157},
  {p: 'jeito', ini: 2.169, fim: 2.518},
  {p: 'simples', ini: 2.53, fim: 2.986},
  {p: 'para', ini: 2.998, fim: 3.179},
  {p: 'qualquer', ini: 3.191, fim: 3.563},
  {p: 'pessoa', ini: 3.575, fim: 3.924},
  {p: 'entender?', ini: 3.936, fim: 4.429, quebraApos: true, fimBloco: 5.45},

  // Cena 1
  {p: 'Eu', ini: 5.54, fim: 5.82, quebraAntes: true},
  {p: 'gastava', ini: 5.82, fim: 6.34},
  {p: 'tempo', ini: 6.34, fim: 6.82},
  {p: 'tentando', ini: 6.82, fim: 7.38},
  {p: 'descrever', ini: 7.38, fim: 8.1},
  {p: 'os', ini: 8.1, fim: 8.36},
  {p: 'benefícios,', ini: 8.36, fim: 9.14},
  {p: 'mas', ini: 9.4, fim: 9.6},
  {p: 'o', ini: 9.6, fim: 9.84},
  {p: 'visitante', ini: 9.84, fim: 10.4},
  {p: 'saía', ini: 10.4, fim: 10.84},
  {p: 'da', ini: 10.84, fim: 11.04},
  {p: 'página', ini: 11.04, fim: 11.5},
  {p: 'sem', ini: 11.5, fim: 12.04},
  {p: 'ver', ini: 12.04, fim: 12.28},
  {p: 'o', ini: 12.28, fim: 12.46},
  {p: 'valor.', ini: 12.46, fim: 12.68, quebraApos: true, fimBloco: 13.25},

  // Cena 2
  {p: 'A', ini: 13.794, fim: 13.878, quebraAntes: true},
  {p: 'landing', ini: 13.89, fim: 14.263},
  {p: 'page', ini: 14.275, fim: 14.599},
  {p: 'pronta', ini: 14.611, fim: 14.984},
  {p: 'que', ini: 14.996, fim: 15.116},
  {p: 'vende', ini: 15.128, fim: 15.417},
  {p: 'apresenta', ini: 15.429, fim: 15.933},
  {p: 'a', ini: 15.945, fim: 15.982},
  {p: 'solução', ini: 15.994, fim: 16.534},
  {p: 'de', ini: 16.546, fim: 16.655},
  {p: 'forma', ini: 16.667, fim: 17.051},
  {p: 'visual', ini: 17.063, fim: 17.544},
  {p: 'com', ini: 17.556, fim: 17.712},
  {p: 'um', ini: 17.724, fim: 17.845},
  {p: 'vídeo', ini: 17.857, fim: 18.181},
  {p: 'de', ini: 18.193, fim: 18.289},
  {p: 'demonstração', ini: 18.301, fim: 18.998},
  {p: 'claro.', ini: 19.01, fim: 19.383, quebraApos: true, fimBloco: 20.28},

  // Cena 3
  {p: 'Agora', ini: 20.329, fim: 20.889, quebraAntes: true},
  {p: 'o', ini: 21.049, fim: 21.289},
  {p: 'visitante', ini: 21.289, fim: 21.829},
  {p: 'compreende', ini: 21.829, fim: 22.589},
  {p: 'a', ini: 22.589, fim: 22.889},
  {p: 'proposta', ini: 22.889, fim: 23.269},
  {p: 'de', ini: 23.269, fim: 23.469},
  {p: 'valor', ini: 23.469, fim: 23.869},
  {p: 'na', ini: 23.869, fim: 24.389},
  {p: 'hora', ini: 24.389, fim: 24.709},
  {p: 'e', ini: 24.709, fim: 25.229},
  {p: 'a', ini: 25.229, fim: 25.489},
  {p: 'visita', ini: 25.489, fim: 25.909},
  {p: 'se', ini: 25.909, fim: 26.229},
  {p: 'transforma', ini: 26.229, fim: 26.929},
  {p: 'em', ini: 26.929, fim: 27.209},
  {p: 'cliente.', ini: 27.209, fim: 27.689, quebraApos: true, fimBloco: 28.05},
];
