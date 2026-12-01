import {loadFont} from '@remotion/google-fonts/Montserrat';

const montserrat = loadFont();
export const fontFamily = montserrat.fontFamily;

export const CORES = {
  marca: '#E11D48',
  apoio: '#FACC15',
  fundoEscuro: '#31060F',
  destaque: '#E11D48',
  textoSobreMarca: '#FFFFFF',
  cardBg: 'rgba(26, 3, 8, 0.92)',
  cardBorder: 'rgba(255, 255, 255, 0.14)',
  whatsapp: '#22C55E',
  sucesso: '#10B981',
};

export const BRIEFING = {
  marca: 'Cardápio Digital',
  produto: 'Cardápio Digital',
  publico: 'donos de restaurante, lanchonete, açaiteria, pizzaria e delivery',
  fatos: [
    'Cardapio digital para restaurante e lanchonete com pedido pelo WhatsApp e atendimento com IA',
    'Cardápio digital com pedido no WhatsApp',
    'O cliente vê o cardápio com fotos no celular e faz o pedido direto pelo WhatsApp, com a IA respondendo dúvidas na hora.',
  ],
  arroba: '@futebolcom.ia2',
  convite: 'Chame no direct',
  convite_voz: 'Chame a gente no direct.',
  titulo: 'Cardápio digital para o almoço sem fila',
  gancho_tela: 'Almoço sem fila no WhatsApp',
  duracao_s: 30.3,
  fps: 30,
};
