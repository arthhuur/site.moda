/*
 * PRÉVIA ILUSTRATIVA — NÃO É O SITE REAL.
 *
 * Este arquivo é só para APRESENTAÇÃO à cliente: mostra como a vitrine fica com
 * conteúdo preenchido (nomes, preços, cores, imagens).
 *
 * O QUE É REAL AQUI
 * - O bloco "marca" (nome, história, WhatsApp, Instagram e e-mail) usa os dados
 *   reais enviados pela cliente.
 *
 * O QUE É EXEMPLO
 * - Os produtos, preços, tamanhos, cores, dúvidas e depoimentos continuam sendo
 *   EXEMPLO. As fotos em assets/img foram geradas por IA e saem marcadas como
 *   "sample/placeholder" — não são fotos da marca.
 * - Horário, região de entrega, formas de pagamento e políticas ainda são
 *   exemplos: a cliente precisa confirmar.
 *
 * O site real (pasta ../public_html) continua com os campos reservados
 * ([NOME DA MARCA], [INSERIR FOTO DO PRODUTO], etc.) até a cliente enviar
 * as fotos dos produtos.
 *
 * O formato é idêntico ao que a API (api/conteudo.php) devolve.
 */
(function () {
  'use strict';

  // Caminho de uma imagem ilustrativa local (assets/img/produto-N.jpg).
  function foto(numero) {
    return 'assets/img/produto-' + numero + '.jpg';
  }

  // Caminho de uma imagem ilustrativa de cliente (assets/img/cliente-N.jpg).
  function retratoCliente(numero) {
    return 'assets/img/cliente-' + numero + '.jpg';
  }

  var PRODUTOS = [
    {
      id: 'demo-1',
      nome: 'Vestido Midi Floral',
      colecao: 'Coleção Verão',
      descricao: 'Vestido midi com estampa floral e tecido leve.',
      preco_tipo: 'fixo',
      preco: 189.9,
      selo: 'novo',
      esgotado: false,
      destaque: true,
      tabela_medidas: '',
      tamanhos: ['P', 'M', 'G', 'GG'],
      cores: [{ nome: 'Rosa', hex: '#C2185B' }, { nome: 'Off-white', hex: '#EFE3D3' }],
      fotos: [{
        id: 'demo-1-f1',
        arquivo: '',
        url: foto(1),
        alt: 'Vestido midi floral (imagem de exemplo)'
      }]
    },
    {
      id: 'demo-2',
      nome: 'Blusa de Tricô Canelada',
      colecao: 'Coleção Inverno',
      descricao: 'Tricô macio com gola redonda, caimento confortável.',
      preco_tipo: 'fixo',
      preco: 129.9,
      selo: 'nenhum',
      esgotado: false,
      destaque: false,
      tabela_medidas: '',
      tamanhos: ['P', 'M', 'G'],
      cores: [{ nome: 'Creme', hex: '#EFE3D3' }, { nome: 'Preto', hex: '#2B2B2B' }],
      fotos: [{
        id: 'demo-2-f1',
        arquivo: '',
        url: foto(2),
        alt: 'Blusa de tricô canelada (imagem de exemplo)'
      }]
    },
    {
      id: 'demo-3',
      nome: 'Calça Wide Leg Alfaiataria',
      colecao: 'Essenciais',
      descricao: 'Cintura alta e pernas amplas, com caimento de alfaiataria.',
      preco_tipo: 'fixo',
      preco: 219.9,
      selo: 'ultima_peca',
      esgotado: false,
      destaque: false,
      tabela_medidas: '',
      tamanhos: ['36', '38', '40', '42'],
      cores: [{ nome: 'Bege', hex: '#D8C3A5' }, { nome: 'Preto', hex: '#2B2B2B' }],
      fotos: [{
        id: 'demo-3-f1',
        arquivo: '',
        url: foto(3),
        alt: 'Calça wide leg de alfaiataria (imagem de exemplo)'
      }]
    },
    {
      id: 'demo-4',
      nome: 'Saia Plissada Midi',
      colecao: 'Coleção Verão',
      descricao: 'Saia plissada com movimento e brilho suave.',
      preco_tipo: 'fixo',
      preco: 149.9,
      selo: 'nenhum',
      esgotado: false,
      destaque: false,
      tabela_medidas: '',
      tamanhos: ['P', 'M', 'G'],
      cores: [{ nome: 'Vinho', hex: '#7B1E3A' }, { nome: 'Rosa', hex: '#C2185B' }],
      fotos: [{
        id: 'demo-4-f1',
        arquivo: '',
        url: foto(4),
        alt: 'Saia plissada midi (imagem de exemplo)'
      }]
    },
    {
      id: 'demo-5',
      nome: 'Conjunto Alfaiataria',
      colecao: 'Essenciais',
      descricao: 'Blazer e calça combinando, para um look elegante.',
      preco_tipo: 'a_partir',
      preco: 349.9,
      selo: 'promocao',
      esgotado: false,
      destaque: true,
      tabela_medidas: '',
      tamanhos: ['P', 'M', 'G', 'GG'],
      cores: [{ nome: 'Off-white', hex: '#EFE3D3' }, { nome: 'Azul-marinho', hex: '#1F2A44' }],
      fotos: [{
        id: 'demo-5-f1',
        arquivo: '',
        url: foto(5),
        alt: 'Conjunto de alfaiataria (imagem de exemplo)'
      }]
    },
    {
      id: 'demo-6',
      nome: 'Top Cropped Jeans',
      colecao: 'Denim',
      descricao: 'Top em jeans com lavagem clara e fechamento frontal.',
      preco_tipo: 'fixo',
      preco: 139.9,
      selo: 'nenhum',
      esgotado: false,
      destaque: false,
      tabela_medidas: '',
      tamanhos: ['36', '38', '40', '42'],
      cores: [{ nome: 'Azul claro', hex: '#A8C0D8' }],
      fotos: [{
        id: 'demo-6-f1',
        arquivo: '',
        url: foto(6),
        alt: 'Top cropped de jeans (imagem de exemplo)'
      }]
    },
    {
      id: 'demo-7',
      nome: 'Macacão Pantalona',
      colecao: 'Coleção Verão',
      descricao: 'Macacão com pernas amplas e amarração na cintura.',
      preco_tipo: 'fixo',
      preco: 259.9,
      selo: 'novo',
      esgotado: false,
      destaque: false,
      tabela_medidas: '',
      tamanhos: ['P', 'M', 'G'],
      cores: [{ nome: 'Verde-musgo', hex: '#6B7A4F' }, { nome: 'Preto', hex: '#2B2B2B' }],
      fotos: [{
        id: 'demo-7-f1',
        arquivo: '',
        url: foto(7),
        alt: 'Macacão pantalona (imagem de exemplo)'
      }]
    },
    {
      id: 'demo-8',
      nome: 'Bolsa Tote de Couro',
      colecao: 'Acessórios',
      descricao: 'Bolsa tote espaçosa, alças de mão e alça transversal.',
      preco_tipo: 'fixo',
      preco: 279.9,
      selo: 'nenhum',
      esgotado: true,
      destaque: false,
      tabela_medidas: '',
      tamanhos: [],
      cores: [{ nome: 'Caramelo', hex: '#A9744F' }],
      fotos: [{
        id: 'demo-8-f1',
        arquivo: '',
        url: foto(8),
        alt: 'Bolsa tote de couro (imagem de exemplo)'
      }]
    }
  ];

  var FAQ = [
    { id: 'demo-faq-1', pergunta: 'Como faço um pedido?', resposta: 'Exemplo: escolha a peça na vitrine e clique em “Pedir pelo WhatsApp”. A conversa já começa com o nome do item.' },
    { id: 'demo-faq-2', pergunta: 'Quais são as formas de pagamento?', resposta: 'Exemplo: Pix, cartão de crédito e boleto.' },
    { id: 'demo-faq-3', pergunta: 'Vocês entregam para todo o Brasil?', resposta: 'Exemplo: sim, o envio é feito pelos Correios.' },
    { id: 'demo-faq-4', pergunta: 'Qual o prazo de entrega?', resposta: 'Exemplo: de 3 a 7 dias úteis, conforme a região.' },
    { id: 'demo-faq-5', pergunta: 'Como funciona a troca?', resposta: 'Exemplo: a troca pode ser solicitada em até 7 dias após o recebimento.' }
  ];

  var DEPOIMENTOS = [
    {
      id: 'demo-dep-1',
      nome: 'Cliente exemplo',
      cidade: 'São Paulo - SP',
      texto: 'Depoimento de exemplo. O relato real será escrito pela cliente, com autorização de quem escreveu.',
      foto: retratoCliente(1)
    },
    {
      id: 'demo-dep-2',
      nome: 'Cliente exemplo',
      cidade: 'Belo Horizonte - MG',
      texto: 'Depoimento de exemplo. Este espaço é reservado para avaliações verdadeiras.',
      foto: retratoCliente(2)
    },
    {
      id: 'demo-dep-3',
      nome: 'Cliente exemplo',
      cidade: 'Curitiba - PR',
      texto: 'Depoimento de exemplo. Não crie relatos fictícios no site final.',
      foto: retratoCliente(3)
    }
  ];

  window.DADOS_LOCAIS = {
    ok: true,
    reserva: true,
    marca: {
      // --- Dados reais da marca (enviados pelo responsável) ---
      nome: 'Valente',
      logo: 'assets/img/logo.png',
      chamada: 'Moda feminina que combina com você',
      subtitulo: 'Peças selecionadas com carinho. Escolha e finalize o pedido pelo WhatsApp.',
      historia: 'Um sonho que nasceu aos 15 anos, cresceu com coragem e hoje floresce neste mundo rosa e com muitos looks!\n\nBem-vinda à Valente! 💗',
      whatsapp_numero: '5511983123267',
      whatsapp_mensagem: 'Olá! Vim pelo site e gostaria de saber mais sobre: {produto}',
      texto_botao_hero: 'Falar no WhatsApp',
      texto_botao_produto: 'Pedir pelo WhatsApp',
      instagram: '@valente__modafeminina',
      email: 'valentemodafem@gmail.com',
      horario: 'Seg. a sex., das 9h às 18h',
      regiao_entrega: 'Todo o Brasil (envio pelos Correios)',
      formas_pagamento: 'Pix, cartão de crédito e boleto',
      cnpj: '',
      mostrar_precos: true,
      mostrar_depoimentos: true,
      tem_whatsapp: true,
      politicas: {
        troca: '[EXEMPLO] Texto de exemplo de política de trocas. O texto oficial será definido pela marca.',
        privacidade: '[EXEMPLO] Texto de exemplo de política de privacidade. O texto oficial será definido pela marca.',
        termos: '[EXEMPLO] Texto de exemplo de termos de uso. O texto oficial será definido pela marca.'
      }
    },
    produtos: PRODUTOS,
    faq: FAQ,
    depoimentos: DEPOIMENTOS
  };
})();
