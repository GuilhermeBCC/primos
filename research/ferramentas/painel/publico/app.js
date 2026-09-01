// research-meta
// id: research.ferramentas.painel.publico.app
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-26
// atualizado_em: 2026-08-26
//
// Casca do painel: cabecalho, navegacao e roteador. Cada tela mora no proprio arquivo
// (`visao-quadro.js`, `visao-listas.js`, `visao-documento.js`); aqui so se decide O QUE mostrar.
//
// A PORTA DE ENTRADA E O QUADRO. A primeira entrega abria na visao Documento, e a leitura do
// dono foi a medicao que derrubou aquela escolha: "nao consigo ver nada com isso, onde estao as
// OPs, onde estao as tarefas, cade as colunas com o status de processamento". Um leitor de
// markdown responde "o que diz este arquivo"; a home de um painel de operacao tem de responder
// "onde as coisas estao paradas". A visao Documento nao foi removida — desceu para camada de
// fundo, alcancavel por qualquer id de qualquer lista.
//
// Roteador por `location.hash` e nao por `history.pushState` de propriedade: `#/documento/...`
// e `#/tarefas?status=bloqueada` sobrevivem a F5 sem que o servidor precise conhecer a rota, e
// o servidor deste painel serve estatico por caminho de arquivo. Rota de SPA no servidor seria
// uma rota a mais para a guarda de caminho cobrir, e a guarda e a peca que nao pode ganhar caso
// especial.
//
// O IIFE veio de defeito medido em 2026-08-26, na primeira abertura da pagina no navegador:
// dois `<script>` classicos compartilham o escopo global lexical, e `const escapar` daqui
// colidiu com `function escapar` de `visao-documento.js`. O erro e de PARSE
// (`SyntaxError: Identifier 'escapar' has already been declared`), entao ele acontece ANTES de
// qualquer linha rodar: o arquivo inteiro nao foi avaliado, a pagina ficou parada em
// "carregando indice…" e nenhum `try/catch` teria como ver. Cada arquivo de `publico/` fecha o
// proprio escopo, e as unicas pontes entre eles sao os objetos `window.Painel*`.
(function () {
  "use strict";

  var F = window.PainelFormato;

  var el = {
    stats: document.getElementById("stats"),
    avisoProjecao: document.getElementById("aviso-projecao"),
    avisoParcial: document.getElementById("aviso-parcial"),
    nav: document.getElementById("nav"),
    tela: document.getElementById("tela"),
  };

  var indice = { porTipo: {} };

  function carregarIndice() {
    return fetch("/api/indice")
      .then(function (r) { return r.json(); })
      .then(function (idx) {
        indice = idx;
        // O aviso de projecao vem do SERVIDOR e sobrescreve o texto do HTML. Duas copias da
        // mesma frase divergem — e a frase e a que `projetar.js:327` estampa em toda projecao
        // do projeto. Uma fonte, um texto.
        if (idx.aviso) el.avisoProjecao.textContent = idx.aviso;

        el.stats.textContent = idx.total + " documentos · " + idx.ms + " ms · " +
          (idx.heapBytes / 1048576).toFixed(1) + " MB · geracao " + idx.geracao +
          (idx.degradados ? " · " + idx.degradados + " degradado(s)" : "");

        // `completo:false` vira frase legivel, sempre — nao so quando algo quebra. A licao
        // medida em `brain.js:20-40`: lista parcial servida como 200 e pior que lista vazia,
        // porque quem consome nao tem como saber que falta algo.
        if (idx.completo === false) {
          el.avisoParcial.textContent = "LISTA PARCIAL por construcao. Fora do indice: " +
            (idx.excluidos || []).join("   ");
        }
      })
      .catch(function (erro) {
        el.stats.textContent = "indice indisponivel: " + erro.message;
      });
  }

  var ABAS = [
    { rota: "", rotulo: "Quadro" },
    { rota: "atividade", rotulo: "Atividade" },
    { rota: "tarefas", rotulo: "Tarefas" },
    { rota: "oportunidades", rotulo: "Oportunidades" },
    { rota: "labs", rotulo: "Labs" },
    { rota: "evidencias", rotulo: "Evidencias" },
    { rota: "revisoes", rotulo: "Revisoes" },
    { rota: "zeladoria", rotulo: "Zeladoria" },
    { rota: "documentos", rotulo: "Documentos" },
  ];

  /* O BALAO de cada aba conta o que ESPERA ALGUEM, e nao o tamanho da fila. Um balao com o
     total seria decoracao: `Oportunidades 481` nao diz nada, `Oportunidades 255 abertas` diz
     onde ha trabalho parado.

     Cada aba define "aberta" pelo vocabulario DELA, e o `title` do balao carrega a definicao
     por escrito — numero sem definicao na tela e o comeco de um numero que ninguem confere.
     Atividade e Documentos nao tem essa nocao: ledger nao tem item aberto, e documento
     tampouco. Elas ficam SEM balao em vez de ganhar um zero que mentiria por omissao. */
  var abertas = null;

  function somar(colunas, estados) {
    if (!colunas) return 0;
    return colunas.reduce(function (n, c) {
      return n + (estados.indexOf(c.estado) === -1 ? 0 : c.total);
    }, 0);
  }

  function contarAbertas(q) {
    if (!q || !q.tarefas) return null;
    var naoTerminais = q.tarefas.ordem.vivos.concat(q.tarefas.ordem.laterais);
    var tarefas = somar(q.tarefas.colunas, naoTerminais);
    return {
      "": { n: tarefas, oque: "tarefas fora dos estados terminais" },
      tarefas: { n: tarefas, oque: "tarefas fora dos estados terminais" },
      oportunidades: { n: somar(q.oportunidades.colunas, ["aberta"]), oque: "oportunidades com estado `aberta`" },
      labs: { n: somar(q.labs.colunas, ["aberta", "em_curso"]), oque: "labs `aberta` ou `em_curso`" },
      // O cracha de evidencia conta `retratado`, e nao os dossies sem classificacao: os sem
      // classificacao sao copia verbatim do legado e `validar.js:76-84` os isenta de propositio
      // — badge sobre isento seria acusar o que a norma manda ser assim. Retratada e o proprio
      // acervo dizendo que a evidencia caiu, e ainda assim ela sustenta uma afirmacao.
      evidencias: { n: somar(q.evidencias.colunas, ["retratado"]), oque: "dossies com estado `retratado`" },
      revisoes: { n: somar(q.revisoes.porEstado, ["aberta"]), oque: "pareceres com estado `aberta`" },
      zeladoria: { n: somar(q.zeladoria.colunas, ["aberta"]), oque: "itens de zeladoria `aberta`" },
    };
  }

  function pintarNav(rotaAtual) {
    el.nav.innerHTML = ABAS.map(function (aba) {
      var ativa = aba.rota === rotaAtual ? ' aria-current="page"' : "";
      var c = abertas ? abertas[aba.rota] : null;
      var balao = c
        ? '<span class="balao' + (c.n === 0 ? " balao--zero" : "") + '" title="' +
          F.escapar(c.n + " " + c.oque) + '">' + F.escapar(F.numero(c.n)) + "</span>"
        : "";
      return '<a href="#/' + F.escapar(aba.rota) + '"' + ativa + ">" +
        F.escapar(aba.rotulo) + balao + "</a>";
    }).join("");
  }

  /* O balao vem do MESMO `/api/quadro` que a home ja pede, memoizado por geracao no servidor:
     um segundo endpoint so para contar seria uma segunda contagem para divergir da primeira. */
  function carregarAbertas() {
    return fetch("/api/quadro")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (q) { abertas = contarAbertas(q); })
      .catch(function () { abertas = null; });
  }

  // `#/documento/<caminho>` e a UNICA rota cujo resto nao e consulta: o caminho tem barras e
  // pode carregar uma ancora depois de um segundo `#`. Ler essa rota com o parser das outras
  // partiria o caminho no primeiro `?` que aparecesse num nome de arquivo.
  function caminhoDeDocumento(hash) {
    if (String(hash || "").indexOf("#/documento/") !== 0) return null;
    var resto = hash.slice("#/documento/".length);
    var corte = resto.indexOf("#");
    return {
      caminho: corte === -1 ? resto : resto.slice(0, corte),
      ancora: corte === -1 ? null : resto.slice(corte + 1),
    };
  }

  function rotear() {
    var hash = window.location.hash || "";
    var doc = caminhoDeDocumento(hash);
    if (doc) {
      pintarNav("documentos");
      document.title = doc.caminho + " — painel";
      el.tela.className = "tela tela--documento";
      window.PainelDocumento.mostrar(el.tela, doc.caminho).then(function (lido) {
        if (!lido || !doc.ancora) return;
        var destino = document.getElementById(doc.ancora);
        if (destino) destino.scrollIntoView();
      });
      return;
    }

    var lido = F.lerHash(hash);
    var rota = lido.rota;
    pintarNav(rota);

    if (!rota) {
      document.title = "Quadro — painel do processo";
      el.tela.className = "tela tela--quadro";
      window.PainelQuadro.mostrar(el.tela);
      return;
    }
    if (rota === "atividade") {
      document.title = "Atividade — painel";
      el.tela.className = "tela tela--lista";
      window.PainelAtividade.mostrar(el.tela, lido.params);
      return;
    }
    if (rota === "documentos") {
      document.title = "Documentos — painel";
      el.tela.className = "tela tela--lista";
      window.PainelListas.documentos(el.tela, lido.params);
      return;
    }
    if (window.PainelListas.ROTAS[rota]) {
      document.title = window.PainelListas.ROTAS[rota].titulo + " — painel";
      el.tela.className = "tela tela--lista";
      window.PainelListas.mostrar(el.tela, rota, lido.params);
      return;
    }
    // Rota desconhecida NAO cai em silencio na home: hash colada errada tem de dizer que errou,
    // senao quem colou acha que o painel perdeu o filtro.
    el.tela.className = "tela tela--lista";
    el.tela.innerHTML = '<p class="erro">rota desconhecida: ' + F.escapar(hash) +
      ' — <a href="#/">voltar ao quadro</a></p>';
  }

  window.PainelApp = {
    tipos: function () { return indice.porTipo || {}; },
    rotear: rotear,
  };

  window.addEventListener("hashchange", rotear);

  // O indice carrega ANTES da primeira rota porque o cabecalho (geracao, parcialidade, aviso de
  // projecao) e exigencia de conformidade e nao enfeite: a tela nao aparece sem ele.
  //
  // Ja os baloes NAO bloqueiam: `/api/quadro` custa centenas de ms e a nav tem de aparecer
  // antes disso. Eles chegam depois e a nav e repintada — nav sem balao por um instante e
  // honesto, nav que demora e nao.
  carregarIndice().then(rotear);
  carregarAbertas().then(function () { pintarNav(F.lerHash(location.hash).rota); });
})();
