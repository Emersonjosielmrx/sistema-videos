const fs = require('fs');
eval(fs.readFileSync(__dirname + '/pdf.js', 'utf8'));
const P = { codigo: 'ab12cd34ef', titulo: '', status: 'pronta', criado_em: '2026-12-07T12:00:00Z', validade: '2026-12-22', prazo_dias: 12,
  desconto_pct: 10, desconto_valor: 0, total_implantacao: 2790, total_mensal: 741, dor: 'Perde pedidos no WhatsApp',
  itens: [
   { servico_id: 1, nome: 'Atendente de IA no WhatsApp', icone: '💬', categoria: 'Atendimento', resumo: 'Responde 24 h.', entregaveis: ['Treinamento com as informações da empresa','Entende áudio, foto e PDF','Passa para o humano na hora certa','Relatório semanal das conversas'], implantacao: 1500, mensal: 397, prazo_dias: 10, qtd: 1 },
   { servico_id: 2, nome: 'Agenda online com lembretes', icone: '📅', categoria: 'Atendimento', resumo: 'Cliente marca sozinho.', entregaveis: ['Página de agendamento com a marca','Lembrete no celular na véspera','Lista de espera','Painel do dono'], implantacao: 900, mensal: 147, prazo_dias: 5, qtd: 1 },
   { servico_id: 4, nome: '30 dias de posts prontos', icone: '📸', categoria: 'Instagram', resumo: 'Calendário do mês.', entregaveis: ['Calendário de 30 dias','Artes com a identidade da marca','Legendas e hashtags','Publicação automática'], implantacao: 700, mensal: 197, prazo_dias: 5, qtd: 1 }],
  texto: { titulo: 'Mais clientes atendidos e *nenhum pedido* perdido', subtitulo: 'Atendimento 24 h no WhatsApp, agenda que se organiza sozinha e um Instagram ativo todos os dias, sem aumentar a equipe.',
    objetivo_titulo: 'Atender rápido, vender mais', objetivo_texto: 'A Padaria Sol já tem clientes fiéis. O que falta é **responder na hora e não deixar pedido escapar**, mesmo fora do horário.',
    hoje: ['Mensagens respondidas só quando sobra tempo','Encomendas anotadas no papel','Instagram parado em semanas corridas','Clientes esquecem o horário marcado'],
    depois: ['Resposta em segundos, 24 h por dia','Encomendas organizadas no painel','Post todo dia, sem esforço','Lembrete automático na véspera'],
    compromisso: 'Não prometemos números de vendas, porque dependem de muitos fatores. Nosso foco é o que está nas nossas mãos: **atendimento rápido, organização e constância**.',
    metricas: [{icone:'⏱️',nome:'Tempo de resposta',detalhe:'em segundos'},{icone:'💬',nome:'Conversas',detalhe:'por semana'},{icone:'📅',nome:'Agendamentos',detalhe:'feitos sozinhos'},{icone:'📈',nome:'Alcance',detalhe:'no Instagram'}],
    itens: [{servico_id:1,como:'Uma atendente com o jeito da padaria responde preço, horário e encomendas, e chama você quando o assunto pede um humano.',beneficio:'Nenhuma mensagem fica sem resposta, nem às 23 h.'},
            {servico_id:2,como:'O cliente escolhe dia e horário da encomenda pelo link e recebe lembrete.',beneficio:'Menos faltas e menos telefonemas.'},
            {servico_id:4,como:'Um mês de posts com as fotos dos produtos, legenda pronta e publicação automática.',beneficio:'Perfil vivo todos os dias.'}],
    etapas: [{titulo:'Conversa inicial',texto:'Entendemos como a padaria funciona',dias:'1 dia'},{titulo:'Configuração',texto:'Treinamos a IA e montamos a agenda',dias:'5 dias'},{titulo:'Testes',texto:'Você testa e pede ajustes',dias:'3 dias'},{titulo:'No ar',texto:'Tudo funcionando com acompanhamento',dias:'3 dias'}],
    precisamos: ['Cardápio com preços atualizados','Acesso ao WhatsApp da empresa','10 a 20 fotos dos produtos','30 minutos para a conversa inicial'],
    resumo: 'Vamos colocar o atendimento da Padaria Sol no piloto automático: **resposta na hora, encomendas organizadas e Instagram ativo**, para você focar no forno e no balcão.',
    fechamento: 'Vamos começar?' },
  cliente: { nome: 'Joana Lima', empresa: 'Padaria Sol', segmento: 'padaria' },
  agencia: { nome: 'Inovare Automação', responsavel: 'Emerson', whatsapp: '91988887777', email: 'contato@inovare.com', instagram: 'inovare.ia', cidade: 'Belém - PA', documento: 'CNPJ 00.000.000/0001-00',
    cor1: '#14324A', cor2: '#C9A227', cor3: '#1F6F78', garantia: 'Ajustes sem custo nos primeiros 30 dias depois da entrega.', condicoes: 'Hospedagem inclusa na mensalidade\nSuporte em horário comercial', sinal_pct: 50, parcelas_max: 3, desconto_avista: 5 } };
const html = propostaHtml(P, 'https://webhookn8n6.inovareinteligenciaartificial.com');
fs.writeFileSync(__dirname + '/amostra.html', html);
fs.writeFileSync(__dirname + '/amostra.json', JSON.stringify({ area: 'decks', deck: 'prp-amostra-0712', nome: 'proposta', html }));
console.log('ok', html.length);