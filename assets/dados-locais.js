/*
 * Conteúdo de reserva do site.
 *
 * PARA QUE SERVE
 * Enquanto o painel não estiver instalado ou se o servidor falhar, o index.html
 * mostra exatamente este conteúdo, com os campos reservados visíveis.
 *
 * O QUE PODE SER EDITADO AQUI
 * Nada de verdade. Depois da instalação, tudo isso é editado pelo painel
 * (endereço /painel), sem mexer em código.
 *
 * Se você quiser deixar o site publicável antes da instalação do painel, pode
 * preencher os campos abaixo — o formato é o mesmo que a API devolve.
 */
(function () {
  'use strict';

  function produtoReservado(indice) {
    return {
      id: 'reserva-' + indice,
      nome: '[NOME DO PRODUTO ' + indice + ']',
      colecao: '',
      descricao: '[DESCRIÇÃO CURTA DA PEÇA ' + indice + ']',
      preco_tipo: 'fixo',
      preco: null,
      selo: 'nenhum',
      esgotado: false,
      destaque: false,
      tabela_medidas: '',
      tamanhos: ['[TAMANHOS]'],
      cores: [{ nome: '[CORES]', hex: '' }],
      fotos: []
    };
  }

  var produtos = [];
  for (var indice = 1; indice <= 8; indice++) {
    produtos.push(produtoReservado(indice));
  }

  var faq = [];
  for (var numero = 1; numero <= 5; numero++) {
    faq.push({
      id: 'reserva-faq-' + numero,
      pergunta: '[PERGUNTA FREQUENTE ' + numero + ']',
      resposta: '[RESPOSTA A SER FORNECIDA PELA MARCA]'
    });
  }

  window.DADOS_LOCAIS = {
    ok: true,
    reserva: true,
    marca: {
      nome: '[NOME DA MARCA]',
      logo: '',
      chamada: '[FRASE DE CHAMADA CURTA]',
      subtitulo: '[SUBTÍTULO COM UMA LINHA DE APOIO]',
      historia: '[HISTÓRIA DA MARCA]\n\nTexto reservado. A proprietária escreve aqui a história real da marca pelo painel.',
      whatsapp_numero: '',
      whatsapp_mensagem: 'Olá! Vim pelo site e gostaria de falar sobre: {produto}',
      texto_botao_hero: 'Falar no WhatsApp',
      texto_botao_produto: 'Pedir pelo WhatsApp',
      instagram: '[@ DO INSTAGRAM]',
      email: '[E-MAIL DE CONTATO]',
      horario: '[HORÁRIO DE ATENDIMENTO]',
      regiao_entrega: '[REGIÃO DE ENTREGA]',
      formas_pagamento: '[FORMAS DE PAGAMENTO]',
      cnpj: '',
      mostrar_precos: true,
      mostrar_depoimentos: false,
      tem_whatsapp: false,
      politicas: { troca: '', privacidade: '', termos: '' }
    },
    produtos: produtos,
    faq: faq,
    depoimentos: []
  };
})();
