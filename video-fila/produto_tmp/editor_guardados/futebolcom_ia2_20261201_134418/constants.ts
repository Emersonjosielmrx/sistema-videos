import {loadFont} from '@remotion/google-fonts/Montserrat';
import {PalavraK} from '../../lib/karaoke';

const {fontFamily} = loadFont();
export const FONT = `${fontFamily}, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`;

export const BRIEFING = {
  marca: 'Cardápio Digital',
  produto: 'Cardápio Digital',
  duracao_s: 29.13,
  arroba: '@futebolcom.ia2',
  convite: 'Chame no direct',
  convite_voz: 'Chame a gente no direct.',
  cores: {
    marca: '#E11D48',
    apoio: '#FACC15',
    fundo_escuro: '#31060F',
    destaque: '#E11D48',
    texto_sobre_marca: '#FFFFFF',
  },
  palavras: [
    // Cena 0: Pergunta & Gancho (0.00s a 4.38s)
    {p: 'Ajuda', ini: 0.316, fim: 0.721, cena: 0},
    {p: 'a', ini: 0.733, fim: 0.779, cena: 0},
    {p: 'diminuir', ini: 0.791, fim: 1.265, cena: 0},
    {p: 'erro', ini: 1.277, fim: 1.508, cena: 0, quebraApos: true},
    {p: 'na', ini: 1.52, fim: 1.659, cena: 0},
    {p: 'hora', ini: 1.67, fim: 1.913, cena: 0},
    {p: 'de', ini: 1.925, fim: 1.995, cena: 0},
    {p: 'anotar', ini: 2.006, fim: 2.365, cena: 0},
    {p: 'o', ini: 2.376, fim: 2.411, cena: 0},
    // Estende a legenda até 4.2s para não sumir antes do corte de cena!
    {p: 'pedido', ini: 2.423, fim: 2.932, cena: 0, fimBloco: 4.2, quebraApos: true},

    // Cena 1: O problema (4.03s a 10.35s)
    {p: 'Eu', ini: 4.519, fim: 4.635, cena: 1, quebraAntes: true},
    {p: 'anotava', ini: 4.647, fim: 5.075, cena: 1},
    {p: 'pedidos', ini: 5.086, fim: 5.549, cena: 1},
    {p: 'no', ini: 5.561, fim: 5.654, cena: 1},
    {p: 'papel', ini: 5.665, fim: 5.954, cena: 1, quebraApos: true},
    {p: 'às', ini: 5.966, fim: 6.093, cena: 1},
    {p: 'pressas', ini: 6.105, fim: 6.487, cena: 1, quebraApos: true},
    {p: 'e', ini: 6.498, fim: 6.614, cena: 1},
    {p: 'qualquer', ini: 6.637, fim: 6.996, cena: 1},
    {p: 'distração', ini: 7.008, fim: 7.529, cena: 1, quebraApos: true},
    {p: 'gerava', ini: 7.54, fim: 7.911, cena: 1},
    {p: 'prato', ini: 7.922, fim: 8.211, cena: 1},
    {p: 'errado', ini: 8.223, fim: 8.547, cena: 1},
    {p: 'na', ini: 8.559, fim: 8.663, cena: 1},
    {p: 'mesa', ini: 8.674, fim: 9.091, cena: 1, fimBloco: 10.0, quebraApos: true},

    // Cena 2: Como funciona (10.00s a 18.67s)
    {p: 'Pelo', ini: 10.491, fim: 10.688, cena: 2, quebraAntes: true},
    {p: 'celular', ini: 10.7, fim: 11.209, cena: 2, quebraApos: true},
    {p: 'o', ini: 11.348, fim: 11.406, cena: 2},
    {p: 'cliente', ini: 11.417, fim: 11.799, cena: 2},
    {p: 'visualiza', ini: 11.811, fim: 12.343, cena: 2},
    {p: 'as', ini: 12.355, fim: 12.447, cena: 2},
    {p: 'fotos', ini: 12.459, fim: 12.899, cena: 2, quebraApos: true},
    {p: 'seleciona', ini: 13.095, fim: 13.605, cena: 2},
    {p: 'as', ini: 13.616, fim: 13.639, cena: 2},
    {p: 'opções', ini: 13.651, fim: 14.137, cena: 2, quebraApos: true},
    {p: 'e', ini: 14.149, fim: 14.264, cena: 2},
    {p: 'manda', ini: 14.288, fim: 14.588, cena: 2},
    {p: 'pelo', ini: 14.6, fim: 14.797, cena: 2},
    {p: 'WhatsApp', ini: 14.808, fim: 15.445, cena: 2, quebraApos: true},
    {p: 'com', ini: 15.457, fim: 15.63, cena: 2},
    {p: 'apoio', ini: 15.642, fim: 16.001, cena: 2},
    {p: 'da', ini: 16.012, fim: 16.093, cena: 2},
    {p: 'IA', ini: 16.105, fim: 17.401, cena: 2, fimBloco: 18.3, quebraApos: true},

    // Cena 3: O resultado (18.32s a 25.63s)
    // Agrupamento harmônico e natural de leitura:
    // Bloco 1: A comanda chega detalhada no WhatsApp
    {p: 'A', ini: 18.815, fim: 18.896, cena: 3, quebraAntes: true},
    {p: 'comanda', ini: 18.908, fim: 19.313, cena: 3},
    {p: 'chega', ini: 19.325, fim: 19.602, cena: 3},
    {p: 'detalhada', ini: 19.614, fim: 20.158, cena: 3},
    {p: 'no', ini: 20.169, fim: 20.25, cena: 3},
    {p: 'WhatsApp', ini: 20.262, fim: 20.818, cena: 3, quebraApos: true},
    // Bloco 2: exatamente como o cliente escolheu (sem isolar "escolheu"!)
    {p: 'exatamente', ini: 20.841, fim: 21.466, cena: 3},
    {p: 'como', ini: 21.477, fim: 21.697, cena: 3},
    {p: 'o', ini: 21.709, fim: 21.732, cena: 3},
    {p: 'cliente', ini: 21.744, fim: 22.079, cena: 3},
    {p: 'escolheu', ini: 22.091, fim: 22.542, cena: 3, quebraApos: true},
    // Bloco 3: facilitando a rotina da cozinha (encerra em 25.1s antes da Cena 4!)
    {p: 'facilitando', ini: 22.681, fim: 23.283, cena: 3},
    {p: 'a', ini: 23.294, fim: 23.329, cena: 3},
    {p: 'rotina', ini: 23.341, fim: 23.723, cena: 3},
    {p: 'da', ini: 23.734, fim: 23.827, cena: 3},
    {p: 'cozinha', ini: 23.838, fim: 24.359, cena: 3, fimBloco: 25.1, quebraApos: true},

    // Cena 4: Cartão final e CTA (25.28s a 29.13s)
    // Legenda sincronizada para a fala "Chame a gente no direct."
    {p: 'Chame', ini: 25.771, fim: 26.107, cena: 4, quebraAntes: true},
    {p: 'a', ini: 26.119, fim: 26.176, cena: 4},
    {p: 'gente', ini: 26.188, fim: 26.5, cena: 4},
    {p: 'no', ini: 26.512, fim: 26.605, cena: 4},
    {p: 'direct', ini: 26.616, fim: 27.206, cena: 4, fimBloco: 29.13},
  ] as PalavraK[],
};
