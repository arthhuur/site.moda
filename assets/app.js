/* =========================================================================
 * app.js — monta a vitrine a partir do objeto de dados
 *
 * Fluxo:
 *  1. Tenta buscar o conteúdo real em api/conteudo.php (sem cache).
 *  2. Se a API falhar (offline, 503, sem JSON, resposta inválida), usa
 *     window.DADOS_LOCAIS (conteúdo de reserva, carregado antes deste arquivo).
 *  3. Se nem o reserva existir, mostra uma mensagem amigável.
 *
 * Todo texto vindo dos dados é inserido com textContent (nunca innerHTML),
 * então nada é interpretado como HTML.
 * ====================================================================== */
(function () {
  'use strict';

  /* ---------------------------------------------------------------------
   * Utilidades
   * ------------------------------------------------------------------ */

  /** Garante string (evita "null"/"undefined" na tela). */
  function texto(valor) {
    return valor === null || valor === undefined ? '' : String(valor);
  }

  /** String sem espaços nas pontas. */
  function limpo(valor) {
    return texto(valor).trim();
  }

  /** Considera vazio quando não sobra nada após limpar. */
  function ehVazio(valor) {
    return limpo(valor) === '';
  }

  /** Escapa texto (usado apenas se algum dia inserirmos via string de HTML). */
  function escapar(valor) {
    return texto(valor)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /** Atalho para elemento com classe e texto seguro. */
  function el(tag, classe, conteudo) {
    var no = document.createElement(tag);
    if (classe) no.className = classe;
    if (conteudo !== undefined && conteudo !== null) no.textContent = texto(conteudo);
    return no;
  }

  /** Remove todos os filhos de um elemento. */
  function limpar(no) {
    while (no && no.firstChild) no.removeChild(no.firstChild);
  }

  /** Busca por id. */
  function porId(id) {
    return document.getElementById(id);
  }

  /** Confere se a cor veio no formato #rgb ou #rrggbb. */
  function ehHex(valor) {
    return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(texto(valor));
  }

  /* ---------------------------------------------------------------------
   * WhatsApp
   * ------------------------------------------------------------------ */

  /** Número válido = somente dígitos, com pelo menos 12 (55 + DDD + número). */
  function numeroValido(numero) {
    return /^[0-9]{12,}$/.test(texto(numero));
  }

  /** Se o número estiver configurado e for válido, o WhatsApp está disponível. */
  function whatsappDisponivel(marca) {
    return marca.tem_whatsapp === true && numeroValido(marca.whatsapp_numero);
  }

  /**
   * Monta a mensagem. Com nome de produto, troca {produto}. Sem produto,
   * remove o marcador e o separador que sobrar (ex.: "... sobre: " -> "...").
   */
  function montarMensagem(template, nomeProduto) {
    var base = texto(template);

    if (nomeProduto) {
      return base.replace(/\{produto\}/g, nomeProduto);
    }

    return base
      .replace(/\s*[:\-–—]?\s*\{produto\}\s*/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /** Link de abertura do WhatsApp. */
  function montarLinkWhatsApp(numero, mensagem) {
    return 'https://wa.me/' + encodeURIComponent(texto(numero)) +
      '?text=' + encodeURIComponent(mensagem);
  }

  /**
   * Cria o bloco do botão de WhatsApp (botão + aviso, quando indisponível).
   * Opções: marca, texto (rótulo), nomeProduto, classe, centro.
   */
  function criarBlocoWhatsApp(opcoes) {
    var marca = opcoes.marca || {};
    var rotulo = limpo(opcoes.texto) || 'Falar no WhatsApp';
    var classe = opcoes.classe || 'botao botao--zap';

    var grupo = el('div', 'grupo-zap' + (opcoes.centro ? ' grupo-zap--centro' : ''));

    if (!whatsappDisponivel(marca)) {
      // Sem número configurado: nada de número falso, botão desabilitado + aviso.
      var desabilitado = el('button', classe + ' botao--desabilitado', rotulo);
      desabilitado.type = 'button';
      desabilitado.disabled = true;
      desabilitado.setAttribute('aria-disabled', 'true');
      grupo.appendChild(desabilitado);
      grupo.appendChild(el('span', 'aviso-whats', 'WhatsApp ainda não configurado.'));
      return grupo;
    }

    var mensagem = montarMensagem(marca.whatsapp_mensagem, opcoes.nomeProduto);
    var link = el('a', classe, rotulo);
    link.href = montarLinkWhatsApp(marca.whatsapp_numero, mensagem);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    grupo.appendChild(link);
    return grupo;
  }

  /* ---------------------------------------------------------------------
   * Textos auxiliares
   * ------------------------------------------------------------------ */

  /** Mapeia o selo para o texto exibido. */
  function textoSelo(selo) {
    switch (selo) {
      case 'novo': return 'Novo';
      case 'ultima_peca': return 'Última peça';
      case 'promocao': return 'Promoção';
      default: return '';
    }
  }

  /** Monta o preço respeitando o tipo. */
  function textoPreco(produto) {
    var tipo = limpo(produto.preco_tipo) || 'fixo';

    if (tipo === 'sob_consulta') {
      return 'Sob consulta';
    }

    if (produto.preco === null || produto.preco === undefined || produto.preco === '') {
      return '[PREÇO]';
    }

    var valor = Number(produto.preco);
    if (!isFinite(valor)) {
      return '[PREÇO]';
    }

    var formatado = 'R$ ' + valor.toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });

    return tipo === 'a_partir' ? 'A partir de ' + formatado : formatado;
  }

  /* ---------------------------------------------------------------------
   * Render de cada parte
   * ------------------------------------------------------------------ */

  function renderTopo(marca) {
    var nome = limpo(marca.nome);
    var logo = limpo(marca.logo);
    var caixaLogo = porId('topo-logo');
    var caixaNome = porId('topo-nome');

    limpar(caixaLogo);
    if (logo !== '') {
      var img = document.createElement('img');
      img.className = 'topo__logo-img';
      img.src = logo;
      img.alt = nome;
      caixaLogo.appendChild(img);
      caixaLogo.hidden = false;
      caixaNome.hidden = true;
    } else {
      caixaLogo.hidden = true;
      caixaNome.hidden = false;
      caixaNome.textContent = nome;
    }

    var areaZap = porId('topo-whats');
    limpar(areaZap);
    areaZap.appendChild(criarBlocoWhatsApp({
      marca: marca,
      texto: 'WhatsApp',
      classe: 'botao botao--zap botao--topo'
    }));
  }

  function renderHero(marca) {
    porId('hero-chamada').textContent = limpo(marca.chamada);
    porId('hero-subtitulo').textContent = limpo(marca.subtitulo);

    var area = porId('hero-botao');
    limpar(area);
    area.appendChild(criarBlocoWhatsApp({
      marca: marca,
      texto: marca.texto_botao_hero,
      classe: 'botao botao--zap botao--grande',
      centro: true
    }));
  }

  function criarCard(marca, produto, mostrarPrecos) {
    var card = el('article', 'card');

    // Área da foto (4:5). Com foto, usa <img loading="lazy">; sem foto, placeholder.
    var areaFoto = el('div', 'card__foto');
    var fotos = Array.isArray(produto.fotos) ? produto.fotos : [];
    var primeira = fotos[0];
    var url = primeira ? (limpo(primeira.url) || limpo(primeira.arquivo)) : '';

    if (url !== '') {
      var img = document.createElement('img');
      img.className = 'card__foto-img';
      img.loading = 'lazy';
      img.src = url;
      img.alt = limpo(primeira.alt) || limpo(produto.nome);
      areaFoto.appendChild(img);
    } else {
      areaFoto.appendChild(el('div', 'card__foto-reserva', '[INSERIR FOTO DO PRODUTO]'));
    }

    var selo = textoSelo(produto.selo);
    if (selo !== '') {
      areaFoto.appendChild(el('span', 'selo selo--' + produto.selo, selo));
    }
    card.appendChild(areaFoto);

    var corpo = el('div', 'card__corpo');
    corpo.appendChild(el('h3', 'card__nome', limpo(produto.nome)));

    if (!ehVazio(produto.colecao)) {
      corpo.appendChild(el('p', 'card__colecao', limpo(produto.colecao)));
    }

    // Tamanhos como chips
    var tamanhos = (Array.isArray(produto.tamanhos) ? produto.tamanhos : [])
      .map(limpo).filter(function (t) { return t !== ''; });
    if (tamanhos.length) {
      var grupoTam = el('div', 'card__tamanhos');
      grupoTam.setAttribute('aria-label', 'Tamanhos disponíveis');
      tamanhos.forEach(function (t) { grupoTam.appendChild(el('span', 'chip', t)); });
      corpo.appendChild(grupoTam);
    }

    // Cores como amostras quadradas
    var cores = (Array.isArray(produto.cores) ? produto.cores : [])
      .filter(function (cor) { return cor && (limpo(cor.nome) !== '' || limpo(cor.hex) !== ''); });
    if (cores.length) {
      var grupoCor = el('div', 'card__cores');
      grupoCor.setAttribute('aria-label', 'Cores disponíveis');
      cores.forEach(function (cor) {
        var nome = limpo(cor.nome);
        var hex = limpo(cor.hex);
        var amostra = el('span', 'cor');
        amostra.setAttribute('role', 'img');
        amostra.setAttribute('aria-label', nome || 'Cor');
        amostra.title = nome;
        if (ehHex(hex)) {
          amostra.style.backgroundColor = hex;
        } else {
          amostra.classList.add('cor--sem-hex');
        }
        grupoCor.appendChild(amostra);
      });
      corpo.appendChild(grupoCor);
    }

    // Preço, respeitando mostrar_precos
    if (mostrarPrecos) {
      corpo.appendChild(el('p', 'card__preco', textoPreco(produto)));
    }

    // Ação: esgotado não mostra botão de WhatsApp
    var acao = el('div', 'card__acao');
    if (produto.esgotado === true) {
      acao.appendChild(el('p', 'card__esgotado', 'Sem estoque no momento'));
    } else {
      acao.appendChild(criarBlocoWhatsApp({
        marca: marca,
        texto: marca.texto_botao_produto,
        nomeProduto: limpo(produto.nome),
        classe: 'botao botao--zap botao--produto'
      }));
    }
    corpo.appendChild(acao);
    card.appendChild(corpo);

    return card;
  }

  function renderProdutos(marca, produtos) {
    var grade = porId('lista-produtos');
    limpar(grade);
    var mostrarPrecos = marca.mostrar_precos !== false;
    produtos.forEach(function (produto) {
      grade.appendChild(criarCard(marca, produto, mostrarPrecos));
    });
  }

  function renderHistoria(marca) {
    // white-space: pre-line no CSS preserva as quebras de linha da história
    porId('texto-historia').textContent = limpo(marca.historia);
  }

  function renderDepoimentos(marca, depoimentos) {
    var secao = porId('depoimentos');
    var itemMenu = porId('menu-depoimentos');
    var deveMostrar = marca.mostrar_depoimentos === true && depoimentos.length > 0;

    // O link do menu acompanha a seção, para não apontar para uma área escondida.
    if (itemMenu) {
      itemMenu.hidden = !deveMostrar;
    }

    if (!deveMostrar) {
      secao.hidden = true;
      return;
    }

    secao.hidden = false;
    var lista = porId('lista-depoimentos');
    limpar(lista);

    depoimentos.forEach(function (dep) {
      var item = el('figure', 'depoimento');
      item.appendChild(el('blockquote', 'depoimento__texto', limpo(dep.texto)));

      var autor = el('figcaption', 'depoimento__autor');
      if (!ehVazio(dep.foto)) {
        var img = document.createElement('img');
        img.className = 'depoimento__foto';
        img.loading = 'lazy';
        img.src = limpo(dep.foto);
        img.alt = '';
        autor.appendChild(img);
      } else {
        autor.appendChild(el('span', 'depoimento__foto depoimento__foto--vazia'));
      }

      var ident = el('span', 'depoimento__ident');
      ident.appendChild(el('span', 'depoimento__nome', limpo(dep.nome)));
      if (!ehVazio(dep.cidade)) {
        ident.appendChild(el('span', 'depoimento__cidade', limpo(dep.cidade)));
      }
      autor.appendChild(ident);
      item.appendChild(autor);
      lista.appendChild(item);
    });
  }

  function renderFaq(faq) {
    var secao = porId('duvidas');
    var lista = porId('lista-duvidas');
    limpar(lista);

    var itens = faq.filter(function (item) {
      return item && (!ehVazio(item.pergunta) || !ehVazio(item.resposta));
    });

    if (!itens.length) {
      secao.hidden = true;
      return;
    }

    secao.hidden = false;
    itens.forEach(function (item) {
      var detalhe = document.createElement('details');
      detalhe.className = 'duvida';

      var resumo = document.createElement('summary');
      resumo.className = 'duvida__pergunta';
      resumo.textContent = limpo(item.pergunta);

      detalhe.appendChild(resumo);
      detalhe.appendChild(el('div', 'duvida__resposta', limpo(item.resposta)));
      lista.appendChild(detalhe);
    });
  }

  /** Mostra um item de contato só se tiver conteúdo. */
  function definirItemContato(id, valor) {
    var item = porId(id);
    if (!item) return;

    if (ehVazio(valor)) {
      item.hidden = true;
      return;
    }

    item.hidden = false;
    var alvo = item.querySelector('[data-valor]');
    if (alvo) alvo.textContent = limpo(valor);
  }

  function renderContato(marca) {
    definirItemContato('contato-instagram', marca.instagram);
    definirItemContato('contato-email', marca.email);
    definirItemContato('contato-horario', marca.horario);
    definirItemContato('contato-entrega', marca.regiao_entrega);
    definirItemContato('contato-pagamento', marca.formas_pagamento);

    var area = porId('contato-whats');
    limpar(area);
    area.appendChild(criarBlocoWhatsApp({
      marca: marca,
      texto: marca.texto_botao_hero,
      classe: 'botao botao--zap botao--grande'
    }));
  }

  /** Preenche uma política; se vazia, mostra "documento pendente". */
  function definirPolitica(id, valor) {
    var alvo = porId(id);
    if (!alvo) return;

    if (ehVazio(valor)) {
      alvo.textContent = 'documento pendente';
      alvo.classList.add('politica__texto--pendente');
    } else {
      alvo.textContent = limpo(valor);
      alvo.classList.remove('politica__texto--pendente');
    }
  }

  function renderRodape(marca, politicas) {
    var nome = limpo(marca.nome);
    porId('rodape-nome').textContent = nome;

    var cnpj = porId('rodape-cnpj');
    if (ehVazio(marca.cnpj)) {
      cnpj.hidden = true;
    } else {
      cnpj.hidden = false;
      cnpj.textContent = 'CNPJ: ' + limpo(marca.cnpj);
    }

    definirPolitica('politica-troca', politicas.troca);
    definirPolitica('politica-privacidade', politicas.privacidade);
    definirPolitica('politica-termos', politicas.termos);

    porId('rodape-ano').textContent = String(new Date().getFullYear());
    porId('rodape-ano-nome').textContent = nome;
  }

  function renderFlutuante(marca) {
    var botao = porId('whats-flutuante');
    if (!botao) return;

    if (!whatsappDisponivel(marca)) {
      botao.hidden = true;
      botao.removeAttribute('href');
      return;
    }

    botao.hidden = false;
    botao.href = montarLinkWhatsApp(
      marca.whatsapp_numero,
      montarMensagem(marca.whatsapp_mensagem, null)
    );
  }

  /** Ponto único de render: recebe o objeto de dados e preenche a página. */
  function render(dados) {
    var marca = (dados && dados.marca) || {};
    var produtos = (dados && Array.isArray(dados.produtos)) ? dados.produtos : [];
    var faq = (dados && Array.isArray(dados.faq)) ? dados.faq : [];
    var depoimentos = (dados && Array.isArray(dados.depoimentos)) ? dados.depoimentos : [];
    var politicas = marca.politicas || {};

    document.title = limpo(marca.nome) || 'Vitrine';

    renderTopo(marca);
    renderHero(marca);
    renderProdutos(marca, produtos);
    renderHistoria(marca);
    renderDepoimentos(marca, depoimentos);
    renderFaq(faq);
    renderContato(marca);
    renderRodape(marca, politicas);
    renderFlutuante(marca);
  }

  /* ---------------------------------------------------------------------
   * Menu de âncoras no celular
   * ------------------------------------------------------------------ */

  function configurarMenu() {
    var botao = porId('menu-botao');
    var menu = porId('menu-principal');
    if (!botao || !menu) return;

    botao.addEventListener('click', function () {
      var aberto = botao.getAttribute('aria-expanded') === 'true';
      botao.setAttribute('aria-expanded', aberto ? 'false' : 'true');
      botao.setAttribute('aria-label', aberto ? 'Abrir menu' : 'Fechar menu');
      menu.classList.toggle('menu--aberto', !aberto);
    });

    // Fecha o menu ao escolher um link
    menu.addEventListener('click', function (evento) {
      var alvo = evento.target;
      if (alvo && alvo.tagName === 'A') {
        botao.setAttribute('aria-expanded', 'false');
        botao.setAttribute('aria-label', 'Abrir menu');
        menu.classList.remove('menu--aberto');
      }
    });
  }

  /* ---------------------------------------------------------------------
   * Estado de carregamento / erro
   * ------------------------------------------------------------------ */

  function mostrarStatus(mensagem, erro) {
    var aviso = porId('aviso-status');
    if (!aviso) return;
    aviso.className = 'aviso-status' + (erro ? ' aviso-status--erro' : '');
    aviso.textContent = mensagem;
    aviso.hidden = false;
  }

  function esconderStatus() {
    var aviso = porId('aviso-status');
    if (aviso) aviso.hidden = true;
  }

  /* ---------------------------------------------------------------------
   * Carregamento dos dados
   * ------------------------------------------------------------------ */

  /** Busca o conteúdo na API; rejeita em qualquer falha para cair no reserva. */
  function carregarDados() {
    return new Promise(function (resolver, rejeitar) {
      if (typeof fetch !== 'function') {
        rejeitar(new Error('fetch indisponível'));
        return;
      }

      fetch('api/conteudo.php', { cache: 'no-store' })
        .then(function (resposta) {
          if (!resposta || !resposta.ok) throw new Error('resposta inválida');
          return resposta.json();
        })
        .then(function (json) {
          if (json && json.ok) {
            resolver(json);
          } else {
            rejeitar(new Error('conteúdo indisponível'));
          }
        })
        .catch(rejeitar);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    configurarMenu();
    mostrarStatus('Carregando conteúdo…', false);

    carregarDados()
      .then(function (dados) {
        render(dados);
        esconderStatus();
      })
      .catch(function () {
        var reserva = window.DADOS_LOCAIS;
        if (reserva && typeof reserva === 'object' && reserva.marca) {
          // Servidor fora do ar ou sem conteúdo: mostra o conteúdo de reserva.
          render(reserva);
          esconderStatus();
        } else {
          mostrarStatus(
            'Não foi possível carregar o conteúdo do site agora. Tente novamente em instantes.',
            true
          );
        }
      });
  });
})();
