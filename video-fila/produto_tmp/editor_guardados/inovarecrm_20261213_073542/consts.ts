import {PalavraK} from '../../lib/karaoke';

export const FPS = 30;
export const DURACAO_S = 34.46;
export const DURACAO_FRAMES = Math.ceil(DURACAO_S * FPS);

export const COR = {
  marca: '#0284C7',
  marcaClaro: '#38BDF8',
  marcaEscuro: '#0369A1',
  apoio: '#0F172A',
  fundoEscuro: '#0F172A',
  branco: '#FFFFFF',
  textoSec: '#E2E8F0',
  textoMut: '#94A3B8',
  cardBg: 'rgba(15, 23, 42, 0.94)',
  cardBorda: 'rgba(56, 189, 248, 0.35)',
  alerta: '#F59E0B',
  sucesso: '#10B981',
};

export const PALAVRAS: PalavraK[] = [
  // Cena 0 (palavras mantidas no array para referência, mas Karaoke fica oculto na cena 0)
  {p: 'O', ini: 0.318, fim: 0.402, quebraAntes: true},
  {p: 'Chatwoot', ini: 0.414, fim: 0.943},
  {p: 'não', ini: 0.955, fim: 1.087},
  {p: 'serve', ini: 1.099, fim: 1.472},
  {p: 'só', ini: 1.484, fim: 1.688},
  {p: 'para', ini: 1.7, fim: 1.881},
  {p: 'responder', ini: 1.893, fim: 2.397},
  {p: 'mensagens', ini: 2.409, fim: 2.962},
  {p: 'soltas?', ini: 2.974, fim: 3.515, quebraApos: true, fimBloco: 4.55},

  // Cena 1 (4.63s - 12.81s) - Dono
  {p: 'Eu', ini: 4.838, fim: 5.358, quebraAntes: true},
  {p: 'também', ini: 5.358, fim: 5.638},
  {p: 'achava', ini: 5.638, fim: 6.118},
  {p: 'que', ini: 6.118, fim: 6.378},
  {p: 'chat', ini: 6.378, fim: 6.598},
  {p: 'comum', ini: 6.598, fim: 6.938},
  {p: 'bastava,', ini: 6.938, fim: 7.818, quebraApos: true},
  {p: 'mas', ini: 8.178, fim: 8.458, quebraAntes: true},
  {p: 'as', ini: 8.458, fim: 8.678},
  {p: 'solicitações', ini: 8.678, fim: 9.338},
  {p: 'se', ini: 9.338, fim: 9.618},
  {p: 'misturavam', ini: 9.618, fim: 10.318, quebraApos: true},
  {p: 'e', ini: 10.318, fim: 10.838, quebraAntes: true},
  {p: 'eu', ini: 10.838, fim: 11.018},
  {p: 'perdia', ini: 11.018, fim: 11.258},
  {p: 'o', ini: 11.258, fim: 11.558},
  {p: 'controle.', ini: 11.558, fim: 11.778, quebraApos: true, fimBloco: 12.4},

  // Cena 2 (12.46s - 23.03s) - Veo / Como funciona
  // Rebalanceamento: 'O CRM CHATWOOT' na primeira linha e 'IA TRANSFORMA' na segunda
  {p: 'O', ini: 12.954, fim: 13.05, quebraAntes: true},
  {p: 'CRM', ini: 13.062, fim: 13.687},
  {p: 'Chatwoot', ini: 13.699, fim: 14.252},
  {p: 'IA', ini: 14.264, fim: 15.526, quebraLinha: true},
  {p: 'transforma', ini: 15.538, fim: 16.151},
  {p: 'esse', ini: 16.163, fim: 16.355},
  {p: 'chat', ini: 16.368, fim: 16.824, quebraApos: true},

  {p: 'em', ini: 16.836, fim: 16.896, quebraAntes: true},
  {p: 'um', ini: 16.908, fim: 16.968},
  {p: 'sistema', ini: 16.981, fim: 17.413},
  {p: 'personalizado', ini: 17.425, fim: 18.207, quebraApos: true},

  {p: 'com', ini: 18.218, fim: 18.375, quebraAntes: true},
  {p: 'tickets,', ini: 18.387, fim: 18.928},
  {p: 'inteligência', ini: 19.084, fim: 19.709, quebraLinha: true},
  {p: 'artificial', ini: 19.721, fim: 20.406, quebraApos: true},

  {p: 'e', ini: 20.454, fim: 20.514, quebraAntes: true},
  {p: 'histórico', ini: 20.526, fim: 21.067},
  {p: 'integrado.', ini: 21.079, fim: 21.728, quebraApos: true, fimBloco: 22.6},

  // Cena 3 (22.68s - 30.86s) - Dono
  // Bloco 1: 'Hoje atendo os clientes'
  {p: 'Hoje', ini: 23.301, fim: 23.981, quebraAntes: true},
  {p: 'atendo', ini: 23.981, fim: 24.301},
  {p: 'os', ini: 24.301, fim: 24.561},
  {p: 'clientes', ini: 24.561, fim: 25.001, quebraApos: true},

  // Bloco 2: 'e gerencio cada ticket'
  {p: 'e', ini: 25.001, fim: 25.181, quebraAntes: true},
  {p: 'gerencio', ini: 25.181, fim: 25.681},
  {p: 'cada', ini: 25.681, fim: 26.041},
  {p: 'ticket', ini: 26.041, fim: 26.481, quebraApos: true},

  // Bloco 3: 'no mesmo lugar,' (agrupado por inteiro sem quebra incompleta)
  {p: 'no', ini: 26.481, fim: 26.741, quebraAntes: true},
  {p: 'mesmo', ini: 26.741, fim: 27.021},
  {p: 'lugar,', ini: 27.021, fim: 27.401, quebraApos: true},

  // Bloco 4: 'com uma operação / muito mais organizada.'
  {p: 'com', ini: 27.941, fim: 28.081, quebraAntes: true},
  {p: 'uma', ini: 28.081, fim: 28.221},
  {p: 'operação', ini: 28.221, fim: 28.741, quebraLinha: true},
  {p: 'muito', ini: 28.741, fim: 29.081},
  {p: 'mais', ini: 29.081, fim: 29.361},
  {p: 'organizada.', ini: 29.361, fim: 29.961, quebraApos: true, fimBloco: 30.45},
];
