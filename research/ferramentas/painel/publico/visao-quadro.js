// research-meta
// id: research.ferramentas.painel.publico.visao-quadro
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-26
// atualizado_em: 2026-08-26
//
// A HOME. O painel abre aqui, mostrando o processo em colunas de estado com as coisas dentro.
//
// A primeira entrega do painel abria num leitor de markdown, e a leitura do dono foi a
// medicao: "nao consigo ver nada com isso, onde estao as OPs, onde estao as tarefas, cade as
// colunas com o status de processamento". Um leitor de documento responde "o que diz este
// arquivo"; a pergunta de operacao e "onde as coisas estao paradas", e ela so tem resposta em
// coluna de estado com contagem. A visao Documento continua inteira, uma rota adiante.
//
// TRES trilhos e nao um, porque a cadeia de `tarefas.js` tem tres naturezas e misturar as tres
// numa fileira so faz 91 cartoes terminais enterrarem os 5 que ainda esperam alguem:
//   fila viva  — os 9 estados de `STATES`, na ordem canonica; e onde ha trabalho;
//   laterais   — `bloqueada` e `devolvida`, que SAEM da fila e viram decisao de outra pessoa;
//   saida      — os 3 terminais, que sao registro e nao fila.
// Os tres nomes e a ordem vem do servidor (`quadro.tarefas.ordem`), que os deriva de
// `tarefas.js`. Nada aqui sabe de cor o nome de um estado.
//
// IIFE: dois `<script>` classicos compartilham o escopo global lexical, e `const` repetido
// entre dois arquivos e `SyntaxError` de PARSE — a pagina morre inteira e sem console. A
// superficie publica deste arquivo e uma so: `window.PainelQuadro`.
(function () {
  "use strict";

  var F = window.PainelFormato;

  // Rotulo humano do estado sem esconder o valor do dado. O `_` vira espaco e mais nada: a
  // string exibida continua sendo a que filtra, e quem le a tela pode digitar o mesmo valor
  // na URL. Traducao livre aqui viraria um segundo vocabulario para o mesmo estado.
  function rotulo(estado) {
    return String(estado).replace(/_/g, " ");
  }

  function cartaoTarefa(t) {
    var meta = [];
    if (t.papel) meta.push('<span class="cartao-marca">' + F.escapar(t.papel) + "</span>");
    if (t.lab) meta.push('<span class="cartao-marca cartao-marca--lab">' + F.escapar(t.lab) + "</span>");
    if (t.prioridade !== null && t.prioridade !== undefined) {
      meta.push('<span class="cartao-marca cartao-marca--p">P' + F.escapar(t.prioridade) + "</span>");
    }
    if (t.classe) meta.push('<span class="cartao-marca">' + F.escapar(t.classe) + "</span>");
    if (t.lease) meta.push('<span class="cartao-marca cartao-marca--lease">lease ' + F.escapar(t.lease.owner || "?") + "</span>");

    // Tarefa cuja projecao `tarefa.md` diverge dos eventos entra MARCADA, e nao escondida.
    // `listTasks` devolve `{id, status:null, erro}` nesse caso; um painel que filtrasse esses
    // itens mentiria sobre o tamanho da propria fila.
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
      '<div class="cartao-meta">' + meta.join("") +
        '<span class="cartao-marca cartao-marca--ev">' + F.escapar(F.numero(t.eventos)) + " ev</span>" +
      "</div>" +
    "</li>";
  }

  function colunaTarefa(coluna) {
    var cartoes = coluna.itens.map(cartaoTarefa).join("");
    var vazia = coluna.total === 0
      ? '<p class="coluna-vazia">vazia</p>'
      : "";
    return '<section class="coluna coluna--' + F.escapar(F.faixaDe(coluna.estado)) + '" data-estado="' +
        F.escapar(coluna.estado) + '" data-total="' + F.escapar(coluna.total) + '">' +
      '<header class="coluna-cabeca">' +
        '<a class="coluna-contagem" href="' + F.consulta("tarefas", { status: coluna.estado }) + '">' +
          F.escapar(F.numero(coluna.total)) + "</a>" +
        '<h3 class="coluna-nome">' + F.escapar(rotulo(coluna.estado)) + "</h3>" +
      "</header>" +
      vazia +
      '<ul class="coluna-itens">' + cartoes + "</ul>" +
    "</section>";
  }

  function trilho(titulo, nota, colunas) {
    return '<section class="trilho" data-trilho="' + F.escapar(titulo) + '">' +
      '<h2 class="trilho-nome">' + F.escapar(titulo) +
        '<span class="trilho-nota">' + F.escapar(nota) + "</span>" +
      "</h2>" +
      '<div class="trilho-pista">' + colunas.map(colunaTarefa).join("") + "</div>" +
    "</section>";
  }

  // Ladrilho de contagem das OUTRAS filas. Nao leva cartao: a contagem E o dado, e 481
  // oportunidades em cartao na home seriam rolagem que ninguem le. O numero e o link.
  function ladrilho(rota, campo, coluna) {
    var alvo = {};
    alvo[campo] = coluna.estado;
    return '<a class="ladrilho ladrilho--' + F.escapar(F.faixaDe(coluna.estado)) + '" href="' +
        F.consulta(rota, alvo) + '" data-estado="' + F.escapar(coluna.estado) + '">' +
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
    var conhecidos = t.ordem.vivos.concat(t.ordem.laterais, t.ordem.terminais);
    var sobra = t.colunas.filter(function (c) { return conhecidos.indexOf(c.estado) === -1; });

    var vivas = t.ordem.vivos.reduce(function (soma, nome) {
      return soma + (porEstado[nome] ? porEstado[nome].total : 0);
    }, 0);
    var lateraisTotal = t.ordem.laterais.reduce(function (soma, nome) {
      return soma + (porEstado[nome] ? porEstado[nome].total : 0);
    }, 0);

    var filas =
      '<div class="filas">' +
        fila("Oportunidades", dados.oportunidades.total, "oportunidades", "estado", dados.oportunidades.colunas, "") +
        fila("Labs", dados.labs.total, "labs", "estado_lab", dados.labs.colunas,
          dados.labs.sem_tarefa_viva + " sem tarefa viva") +
        fila("Revisoes criticas", dados.revisoes.total, "revisoes", "severidade", dados.revisoes.colunas, "por severidade") +
        fila("Zeladoria", dados.zeladoria.total, "zeladoria", "estado", dados.zeladoria.colunas, "") +
      "</div>";

    var quadro =
      '<div class="quadro" id="quadro-tarefas">' +
        '<h2 class="quadro-nome">Tarefas' +
          '<span class="quadro-total">' + F.escapar(F.numero(t.total)) + "</span>" +
          '<span class="quadro-nota">' + F.escapar(vivas + " na fila viva · " + lateraisTotal + " laterais") +
            (t.degradadas ? F.escapar(" · " + t.degradadas + " com projecao divergente") : "") + "</span>" +
        "</h2>" +
        trilho("fila viva", "ordem canonica de `tarefas.js`", pegar(t.ordem.vivos)) +
        trilho("laterais", "saem da fila e viram decisao de outra pessoa", pegar(t.ordem.laterais)) +
        trilho("saida", "registro, nao fila", pegar(t.ordem.terminais)) +
        (sobra.length ? trilho("fora da maquina", "estado que `tarefas.js` nao declara", sobra) : "") +
      "</div>";

    return filas + quadro;
  }

  function mostrar(alvo) {
    alvo.innerHTML = '<p class="vazio">montando o quadro…</p>';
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
