// research-meta
// id: research.ferramentas.painel.publico.visao-quadro
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-26
// atualizado_em: 2026-08-26
//
// A HOME. O painel abre aqui, mostrando o processo com as coisas dentro.
//
// A primeira entrega abria num leitor de markdown, e a leitura do dono foi a medicao: "nao
// consigo ver nada com isso, onde estao as OPs, onde estao as tarefas, cade as colunas com o
// status de processamento". A visao Documento continua inteira, uma rota adiante.
//
// SEGUNDA MEDICAO, sobre a primeira versao deste quadro, com a tela aberta na frente:
//   1. o trilho de 9 colunas SAIA DA TELA — a nona etapa ficava cortada, e o dono nao via o
//      processo inteiro de uma vez, que e a unica coisa que a home tem para fazer;
//   2. das 14 etapas, 9 estavam VAZIAS, e cada uma gastava a largura de uma coluna cheia:
//      2+1+2+16 = 21 cartoes de sinal afogados em nove retangulos escritos "vazia";
//   3. a hierarquia estava invertida — OPORTUNIDADES 481 ocupava o topo, e as tarefas, que
//      SAO o processo, comecavam abaixo da dobra.
//
// A resposta e separar as duas perguntas que estavam brigando pela mesma caixa:
//   "quais sao as etapas?"   -> FAIXA: as 14 numa linha que quebra, contagem em tudo, vazia
//                               em cinza fino. Cabe na tela inteira, sempre.
//   "onde as coisas estao?"  -> COLUNAS, e SO para etapa com item. Grid que quebra linha,
//                               nunca rolagem lateral.
// Etapa vazia nao some do painel: ela esta na faixa, contada e clicavel. O que ela perde e a
// largura de coluna, que era o que enterrava o sinal.
//
// IIFE: dois `<script>` classicos compartilham o escopo global lexical, e `const` repetido
// entre dois arquivos e `SyntaxError` de PARSE — a pagina morre inteira e sem console.
(function () {
  "use strict";

  var F = window.PainelFormato;

  // Rotulo humano sem esconder o valor do dado. O `_` vira espaco e mais nada: a string
  // exibida continua sendo a que filtra, e quem le a tela pode digitar o mesmo na URL.
  function rotulo(estado) {
    return String(estado).replace(/_/g, " ");
  }

  function cartaoTarefa(t) {
    var meta = [];
    if (t.papel) meta.push('<span class="cartao-marca">' + F.escapar(t.papel) + "</span>");
    if (t.prioridade !== null && t.prioridade !== undefined) {
      meta.push('<span class="cartao-marca cartao-marca--p">P' + F.escapar(t.prioridade) + "</span>");
    }
    if (t.classe) meta.push('<span class="cartao-marca">' + F.escapar(t.classe) + "</span>");
    if (t.lab) meta.push('<span class="cartao-marca cartao-marca--lab">' + F.escapar(t.lab) + "</span>");
    if (t.lease) meta.push('<span class="cartao-marca cartao-marca--lease">lease ' + F.escapar(t.lease.owner || "?") + "</span>");
    meta.push('<span class="cartao-marca cartao-marca--ev">' + F.escapar(F.numero(t.eventos)) + " ev</span>");

    // Tarefa cuja projecao `tarefa.md` diverge dos eventos entra MARCADA, e nao escondida.
    // Um painel que filtrasse esses itens mentiria sobre o tamanho da propria fila.
    var alerta = t.erro
      ? '<p class="cartao-erro" title="' + F.escapar(t.erro) + '">projecao divergente</p>'
      : "";

    return '<li class="cartao' + F.idade(t.atualizado_em) + '">' +
      '<div class="cartao-topo">' +
        F.linkDocumento(t.caminho, t.id, "cartao-id") +
        '<span class="cartao-idade" title="' + F.escapar(t.atualizado_em || "sem data") + '">' +
          F.escapar(F.desde(t.atualizado_em)) + "</span>" +
      "</div>" +
      '<p class="cartao-titulo">' + F.escapar(t.titulo) + "</p>" +
      alerta +
      '<div class="cartao-meta">' + meta.join("") + "</div>" +
    "</li>";
  }

  // Um degrau da faixa. Vazio continua clicavel: a lista filtrada de uma etapa vazia e uma
  // resposta legitima, e some-la seria esconder que a etapa existe.
  function degrau(coluna) {
    var vazio = coluna.total === 0 ? " degrau--vazio" : "";
    return '<a class="degrau degrau--' + F.escapar(F.faixaDe(coluna.estado)) + vazio +
        '" href="' + F.consulta("tarefas", { status: coluna.estado }) +
        '" title="' + F.escapar(coluna.total + " em " + rotulo(coluna.estado)) + '">' +
      '<b class="degrau-n">' + F.escapar(F.numero(coluna.total)) + "</b>" +
      '<span class="degrau-nome">' + F.escapar(rotulo(coluna.estado)) + "</span>" +
    "</a>";
  }

  function grupoDaFaixa(nome, colunas) {
    if (!colunas.length) return "";
    return '<div class="faixa-grupo" data-grupo="' + F.escapar(nome) + '">' +
      '<span class="faixa-rotulo">' + F.escapar(nome) + "</span>" +
      '<div class="faixa-degraus">' + colunas.map(degrau).join("") + "</div>" +
    "</div>";
  }

  function colunaTarefa(coluna) {
    return '<section class="coluna coluna--' + F.escapar(F.faixaDe(coluna.estado)) + '" data-estado="' +
        F.escapar(coluna.estado) + '" data-total="' + F.escapar(coluna.total) + '">' +
      '<header class="coluna-cabeca">' +
        '<a class="coluna-contagem" href="' + F.consulta("tarefas", { status: coluna.estado }) + '">' +
          F.escapar(F.numero(coluna.total)) + "</a>" +
        // `title` porque a coluna estreita corta o nome com reticencias: o rotulo inteiro
        // continua alcancavel sem precisar alargar a coluna.
        '<h3 class="coluna-nome" title="' + F.escapar(rotulo(coluna.estado)) + '">' +
          F.escapar(rotulo(coluna.estado)) + "</h3>" +
        (coluna.truncado
          ? '<span class="coluna-mais">mostrando ' + F.escapar(coluna.itens.length) + "</span>"
          : "") +
      "</header>" +
      '<ul class="coluna-itens">' + coluna.itens.map(cartaoTarefa).join("") + "</ul>" +
    "</section>";
  }

  // Ladrilho das OUTRAS filas. Nao leva cartao: a contagem E o dado, e 481 oportunidades em
  // cartao na home seriam rolagem que ninguem le. O numero e o link.
  function ladrilho(rota, campo, coluna) {
    var alvo = {};
    alvo[campo] = coluna.estado;
    var vazio = coluna.total === 0 ? " ladrilho--vazio" : "";
    return '<a class="ladrilho ladrilho--' + F.escapar(F.faixaDe(coluna.estado)) + vazio +
        '" href="' + F.consulta(rota, alvo) + '" data-estado="' + F.escapar(coluna.estado) + '">' +
      '<span class="ladrilho-numero">' + F.escapar(F.numero(coluna.total)) + "</span>" +
      '<span class="ladrilho-nome">' + F.escapar(rotulo(coluna.estado)) + "</span>" +
    "</a>";
  }

  function fila(titulo, total, rota, campo, colunas, extra) {
    return '<section class="fila" data-fila="' + F.escapar(titulo) + '">' +
      '<h2 class="fila-nome">' +
        '<a href="#/' + F.escapar(rota) + '">' + F.escapar(titulo) + "</a>" +
        '<span class="fila-total">' + F.escapar(F.numero(total)) + "</span>" +
        (extra ? '<span class="fila-extra">' + F.escapar(extra) + "</span>" : "") +
      "</h2>" +
      '<div class="fila-ladrilhos">' + colunas.map(function (c) { return ladrilho(rota, campo, c); }).join("") + "</div>" +
    "</section>";
  }

  function montar(dados) {
    var t = dados.tarefas;
    var porEstado = {};
    for (var i = 0; i < t.colunas.length; i += 1) porEstado[t.colunas[i].estado] = t.colunas[i];

    // A ordem e a do SERVIDOR, que a deriva de `tarefas.js`. Se um estado lateral novo nascer
    // na maquina de transicao, ele aparece aqui sozinho — e nao no dia em que alguem lembrar.
    function pegar(nomes) {
      var saida = [];
      for (var j = 0; j < nomes.length; j += 1) {
        if (porEstado[nomes[j]]) saida.push(porEstado[nomes[j]]);
      }
      return saida;
    }
    function soma(nomes) {
      return nomes.reduce(function (n, nome) {
        return n + (porEstado[nome] ? porEstado[nome].total : 0);
      }, 0);
    }

    var conhecidos = t.ordem.vivos.concat(t.ordem.laterais, t.ordem.terminais);
    var sobra = t.colunas.filter(function (c) { return conhecidos.indexOf(c.estado) === -1; });
    var vivas = soma(t.ordem.vivos);
    var lateraisTotal = soma(t.ordem.laterais);
    var saidaTotal = soma(t.ordem.terminais);

    var faixa =
      '<div class="faixa" aria-label="as etapas do processo, em ordem">' +
        grupoDaFaixa("fila viva", pegar(t.ordem.vivos)) +
        grupoDaFaixa("laterais", pegar(t.ordem.laterais)) +
        grupoDaFaixa("saida", pegar(t.ordem.terminais)) +
        (sobra.length ? grupoDaFaixa("fora da maquina", sobra) : "") +
      "</div>";

    // SO as etapas com item viram coluna. As vazias ja estao na faixa, contadas e clicaveis.
    var comItem = pegar(conhecidos).concat(sobra).filter(function (c) { return c.total > 0; });
    var colunas = comItem.length
      ? '<div class="colunas">' + comItem.map(colunaTarefa).join("") + "</div>"
      : '<p class="vazio">nenhuma tarefa em estado nenhum — o acervo esta vazio ou a rota quebrou.</p>';

    var quadro =
      '<section class="quadro" id="quadro-tarefas">' +
        '<h2 class="quadro-nome">Tarefas' +
          '<span class="quadro-total">' + F.escapar(F.numero(t.total)) + "</span>" +
          '<span class="quadro-nota">' +
            F.escapar(vivas + " na fila viva · " + lateraisTotal + " laterais · " + saidaTotal + " encerradas") +
            (t.degradadas ? F.escapar(" · " + t.degradadas + " com projecao divergente") : "") +
          "</span>" +
        "</h2>" +
        faixa +
        colunas +
      "</section>";

    var filas =
      '<section class="filas">' +
        fila("Oportunidades", dados.oportunidades.total, "oportunidades", "estado", dados.oportunidades.colunas, "") +
        fila("Labs", dados.labs.total, "labs", "estado_lab", dados.labs.colunas,
          dados.labs.sem_tarefa_viva + " sem tarefa viva") +
        fila("Revisoes criticas", dados.revisoes.total, "revisoes", "severidade", dados.revisoes.colunas, "por severidade") +
        fila("Zeladoria", dados.zeladoria.total, "zeladoria", "estado", dados.zeladoria.colunas, "") +
      "</section>";

    // Tarefas PRIMEIRO: elas sao o processo. As outras filas sao contexto, e contexto no topo
    // foi o que empurrou o processo para baixo da dobra na primeira versao.
    return quadro + filas;
  }

  function mostrar(alvo) {
    // Esqueleto e nao "montando o quadro…": a home passa de uma linha de texto a mais de mil
    // pixels de altura no instante da resposta, e o salto tira do olhar exatamente a faixa que
    // quem abriu o painel ja estava mirando. A forma vai primeiro; ver `formato.js`.
    alvo.innerHTML = F.esqueleto("quadro", "montando o quadro");
    return fetch("/api/quadro")
      .then(function (r) {
        return r.json().then(function (corpo) { return { status: r.status, corpo: corpo }; });
      })
      .then(function (resposta) {
        if (resposta.status !== 200) {
          // O motivo do servidor sai INTEIRO na tela. Home vazia sem motivo obriga quem le a
          // adivinhar se o acervo esta vazio ou se a rota quebrou.
          alvo.innerHTML = '<p class="erro">' + F.escapar(String(resposta.status)) + " " +
            F.escapar(resposta.corpo && resposta.corpo.erro ? resposta.corpo.erro : "falha ao montar o quadro") + "</p>";
          return null;
        }
        alvo.innerHTML = montar(resposta.corpo);
        return resposta.corpo;
      })
      .catch(function (erro) {
        alvo.innerHTML = '<p class="erro">falha de rede ao montar o quadro: ' + F.escapar(erro.message) + "</p>";
        return null;
      });
  }

  window.PainelQuadro = { montar: montar, mostrar: mostrar };
})();
