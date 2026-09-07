// research-meta
// id: research.ferramentas.painel.publico.visao-listas
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-26
// atualizado_em: 2026-09-07
//
// As listas do painel: tarefas, oportunidades, labs, revisoes, zeladoria e a navegacao crua do
// acervo. Todas sao a MESMA tabela — colunas de verdade, cabecalho que ordena, filtros no topo
// — porque cinco tabelas escritas cinco vezes divergem em cinco velocidades, e a primeira coisa
// a divergir e sempre a ordenacao.
//
// A ordenacao e do CLIENTE e a filtragem e do SERVIDOR, e a divisao nao e arbitraria. Filtrar
// no cliente exigiria baixar as 481 oportunidades para mostrar 18; ordenar no servidor exigiria
// um round-trip por clique de cabecalho sobre dados que ja estao na memoria da aba. O corte fica
// onde esta o custo.
//
// Toda linha comeca por um id que e LINK para o documento — a visao Documento continua sendo a
// camada de fundo do painel, e nenhuma lista e um beco sem saida.
//
// IIFE: dois `<script>` classicos compartilham o escopo global lexical, e identificador
// repetido entre arquivos e `SyntaxError` de PARSE — a pagina morre sem uma linha de console.
// A superficie publica deste arquivo e uma so: `window.PainelListas`.
(function () {
  "use strict";

  var F = window.PainelFormato;
  var LIMITE = 500;

  // A ordenacao vive FORA do render porque o render roda de novo a cada clique de cabecalho.
  // Chaveada por rota: voltar para `#/tarefas` depois de passar por `#/labs` tem de reencontrar
  // a coluna que estava ordenada, senao cada navegacao apaga a leitura em curso.
  var ordenacao = {};

  function valorDe(item, coluna) {
    return coluna.valor ? coluna.valor(item) : item[coluna.chave];
  }

  // Comparador unico para os tres tipos que aparecem: numero, data e texto. `null` vai SEMPRE
  // para o fim, nos dois sentidos: prioridade ausente nao e prioridade 0, e ordenar ausencia
  // junto com zero e a forma mais silenciosa de inventar dado.
  function comparar(a, b, coluna) {
    var x = valorDe(a, coluna);
    var y = valorDe(b, coluna);
    var vazioX = x === null || x === undefined || x === "";
    var vazioY = y === null || y === undefined || y === "";
    if (vazioX && vazioY) return 0;
    if (vazioX) return 1;
    if (vazioY) return -1;
    if (coluna.tipo === "num") return Number(x) - Number(y);
    if (coluna.tipo === "data") return (Date.parse(x) || 0) - (Date.parse(y) || 0);
    return String(x).localeCompare(String(y));
  }

  function ordenar(itens, colunas, estado) {
    if (!estado || !estado.chave) return itens;
    var coluna = null;
    for (var i = 0; i < colunas.length; i += 1) {
      if (colunas[i].chave === estado.chave) coluna = colunas[i];
    }
    if (!coluna) return itens;
    var copia = itens.slice();
    copia.sort(function (a, b) {
      var r = comparar(a, b, coluna);
      return estado.desc ? -r : r;
    });
    return copia;
  }

  function celula(item, coluna) {
    if (coluna.html) return "<td class=\"" + F.escapar(coluna.classe || "") + "\">" + coluna.html(item) + "</td>";
    var bruto = valorDe(item, coluna);
    var texto = bruto === null || bruto === undefined || bruto === "" ? "—" : String(bruto);
    var titulo = coluna.tipo === "data" && bruto ? ' title="' + F.escapar(bruto) + '"' : "";
    if (coluna.tipo === "data" && bruto) texto = F.desde(bruto);
    return '<td class="' + F.escapar(coluna.classe || "") + '"' + titulo + ">" + F.escapar(texto) + "</td>";
  }

  function cabecalho(colunas, estado) {
    return colunas.map(function (c) {
      var marca = estado && estado.chave === c.chave ? (estado.desc ? " ▼" : " ▲") : "";
      var aria = estado && estado.chave === c.chave ? (estado.desc ? "descending" : "ascending") : "none";
      return '<th class="' + F.escapar(c.classe || "") + '" aria-sort="' + aria + '">' +
        '<button type="button" data-ordenar="' + F.escapar(c.chave) + '">' +
          F.escapar(c.rotulo) + F.escapar(marca) + "</button></th>";
    }).join("");
  }

  // Os `<select>` do topo saem das FACETAS que o servidor devolveu, e as facetas saem do
  // universo e nao da pagina ja filtrada. Um filtro montado sobre o resultado filtrado perde
  // toda opcao que zeraria a lista, e quem filtrou fica sem como voltar.
  function barraFiltros(cfg, dados) {
    var facetas = dados.facetas || {};
    var campos = (cfg.filtros || []).map(function (f) {
      var valores = facetas[f.campo] || [];
      var atual = dados.filtros ? dados.filtros[f.campo] : "";
      var opcoes = ['<option value="">(todos)</option>'];
      for (var i = 0; i < valores.length; i += 1) {
        var v = valores[i];
        opcoes.push('<option value="' + F.escapar(v.valor) + '"' +
          (String(atual) === String(v.valor) ? " selected" : "") + ">" +
          F.escapar(v.valor) + " (" + F.escapar(v.total) + ")</option>");
      }
      return '<label class="campo"><span>' + F.escapar(f.rotulo) + "</span>" +
        '<select data-filtro="' + F.escapar(f.campo) + '">' + opcoes.join("") + "</select></label>";
    });
    if (!campos.length) return "";
    var limpar = '<button type="button" class="limpar" data-limpar="1">limpar filtros</button>';
    return '<form class="filtros filtros--linha" data-rota="' + F.escapar(cfg.rota) + '">' +
      campos.join("") + limpar + "</form>";
  }

  function render(alvo, cfg, dados) {
    var estado = ordenacao[cfg.rota] || cfg.ordemPadrao || { chave: null, desc: false };
    // O SERVIDOR ja entregou ordenado. Ordenar aqui de novo ordenaria so a pagina recebida —
    // e foi exatamente o defeito: com 512 oportunidades e teto de 500, clicar em `prio`
    // ordenava 500 de 512 em silencio, e as 12 de fora nunca subiam ao topo.
    var itens = dados.itens || [];
    var corpo = itens.map(function (item) {
      return '<tr' + (item.erro ? ' class="linha-degradada" title="' + F.escapar(item.erro) + '"' : "") + ">" +
        cfg.colunas.map(function (c) { return celula(item, c); }).join("") + "</tr>";
    }).join("");

    var parcial = dados.total > itens.length
      ? " · mostrando " + itens.length + " (limite " + dados.limite + ")"
      : "";
    alvo.innerHTML =
      '<div class="lista-cabeca">' +
        "<h2>" + F.escapar(cfg.titulo) + '<span class="lista-total">' + F.escapar(F.numero(dados.total)) + "</span></h2>" +
        '<p class="lista-resumo">' + F.escapar(dados.total + " item(ns)" + parcial) +
          (dados.degradadas ? F.escapar(" · " + dados.degradadas + " com projecao divergente") : "") +
          // `cfg.nota` e generico de propositio: a alternativa era um `if (cfg.rota === ...)`
          // aqui dentro, e o render passaria a conhecer uma lista pelo nome. A nota LE do
          // envelope, entao a contagem nao pode se descolar do que o servidor mediu — contagem
          // escrita a mao se falsifica sozinha num acervo que cresce ~490 .md/dia.
          (cfg.nota ? F.escapar(cfg.nota(dados) || "") : "") + "</p>" +
      "</div>" +
      barraFiltros(cfg, dados) +
      (itens.length
        ? '<div class="tabela-rolagem"><table class="tabela-dados"><thead><tr>' +
            cabecalho(cfg.colunas, estado) + "</tr></thead><tbody>" + corpo + "</tbody></table></div>"
        : '<p class="vazio">nenhum item neste filtro.</p>');

    var botoes = alvo.querySelectorAll("[data-ordenar]");
    for (var i = 0; i < botoes.length; i += 1) {
      botoes[i].addEventListener("click", function (evento) {
        var chave = evento.currentTarget.getAttribute("data-ordenar");
        var atual = ordenacao[cfg.rota] || cfg.ordemPadrao || {};
        ordenacao[cfg.rota] = { chave: chave, desc: atual.chave === chave ? !atual.desc : false };
        carregar(alvo, cfg);
      });
    }

    var selects = alvo.querySelectorAll("[data-filtro]");
    for (var j = 0; j < selects.length; j += 1) {
      // Filtro muda a HASH, e nao o DOM. A URL e o estado: com ela, `#/tarefas?status=bloqueada`
      // sobrevive a F5 e pode ser colado para outra pessoa; sem ela, o filtro morre na aba.
      selects[j].addEventListener("change", function () {
        var campos = {};
        var todos = alvo.querySelectorAll("[data-filtro]");
        for (var k = 0; k < todos.length; k += 1) {
          campos[todos[k].getAttribute("data-filtro")] = todos[k].value;
        }
        window.location.hash = F.consulta(cfg.rota, campos);
      });
    }

    var limpar = alvo.querySelector("[data-limpar]");
    if (limpar) {
      limpar.addEventListener("click", function () { window.location.hash = "#/" + cfg.rota; });
    }

    var form = alvo.querySelector("form.filtros");
    if (form) form.addEventListener("submit", function (e) { e.preventDefault(); });
  }

  function carregar(alvo, cfg) {
    alvo.innerHTML = F.esqueleto("tabela", "carregando " + cfg.titulo);
    var busca = cfg.params ? cfg.params.toString() : "";
    var ord = ordenacao[cfg.rota] || cfg.ordemPadrao || {};
    var porOrdem = ord.chave ? "&ordenar=" + encodeURIComponent(ord.chave) + (ord.desc ? "&desc=1" : "") : "";
    return fetch(cfg.endpoint + (busca ? "?" + busca + "&" : "?") + "limite=" + LIMITE + porOrdem)
      .then(function (r) {
        return r.json().then(function (corpo) { return { status: r.status, corpo: corpo }; });
      })
      .then(function (resposta) {
        if (resposta.status !== 200) {
          alvo.innerHTML = '<p class="erro">' + F.escapar(String(resposta.status)) + " " +
            F.escapar(resposta.corpo && resposta.corpo.erro ? resposta.corpo.erro : "falha") + "</p>";
          return null;
        }
        render(alvo, cfg, resposta.corpo);
        return resposta.corpo;
      })
      .catch(function (erro) {
        alvo.innerHTML = '<p class="erro">falha de rede: ' + F.escapar(erro.message) + "</p>";
        return null;
      });
  }

  function pastilha(valor) {
    if (!valor) return "—";
    return '<span class="pastilha pastilha--' + F.escapar(F.faixaDe(valor)) + '">' +
      F.escapar(String(valor).replace(/_/g, " ")) + "</span>";
  }

  function colunaId(item) {
    return F.linkDocumento(item.caminho, item.id, "id-link");
  }

  var COLUNAS_TAREFA = [
    { chave: "id", rotulo: "id", classe: "c-id", html: colunaId },
    { chave: "titulo", rotulo: "titulo", classe: "c-titulo" },
    { chave: "status", rotulo: "estado", classe: "c-estado", html: function (t) { return pastilha(t.status); } },
    { chave: "papel", rotulo: "papel", classe: "c-papel" },
    { chave: "lab", rotulo: "lab", classe: "c-lab" },
    { chave: "classe", rotulo: "classe", classe: "c-classe" },
    { chave: "prioridade", rotulo: "prio", classe: "c-num", tipo: "num" },
    { chave: "eventos", rotulo: "ev", classe: "c-num", tipo: "num" },
    { chave: "atualizado_em", rotulo: "atualizado", classe: "c-data", tipo: "data" },
  ];

  var COLUNAS_OP = [
    { chave: "id", rotulo: "id", classe: "c-id", html: colunaId },
    { chave: "titulo", rotulo: "titulo", classe: "c-titulo" },
    { chave: "tipo", rotulo: "tipo", classe: "c-classe" },
    { chave: "estado", rotulo: "estado", classe: "c-estado", html: function (o) { return pastilha(o.estado); } },
    { chave: "classe_defeito", rotulo: "classe do defeito", classe: "c-classe" },
    { chave: "papel_alvo", rotulo: "papel alvo", classe: "c-papel" },
    { chave: "atualizado_em", rotulo: "atualizado", classe: "c-data", tipo: "data" },
  ];

  var COLUNAS_LAB = [
    { chave: "id", rotulo: "id", classe: "c-id", html: colunaId },
    { chave: "titulo", rotulo: "titulo", classe: "c-titulo" },
    { chave: "estado_lab", rotulo: "estado", classe: "c-estado", html: function (l) { return pastilha(l.estado_lab); } },
    { chave: "desfecho", rotulo: "desfecho", classe: "c-classe" },
    { chave: "tarefas_vivas", rotulo: "vivas", classe: "c-num", tipo: "num" },
    { chave: "tarefas_total", rotulo: "tarefas", classe: "c-num", tipo: "num" },
    { chave: "origem_legada", rotulo: "origem legada", classe: "c-papel" },
  ];

  // `alvo` chega como wikilink do Obsidian — `[[caminho#^bloco]]` — porque o dossie e copia
  // fiel do legado. Medido 2026-09-01, duas vezes, e as duas medicoes mudaram o desenho:
  //
  // 1. Nos 70 que declaram `alvo`, o caminho e o do PROPRIO dossie, 70/70. A afirmacao nao mora
  //    em documento separado: mora num bloco dentro do dossie.
  // 2. E o `id` do dossie e a afirmacao com prefixo — `EVD-A-BRAIN-C-001` para `A-BRAIN-C-001`.
  //
  // Entao coluna `id` mais coluna `afirmacao` eram duas colunas para um fato so, e juntas
  // pesavam 513 dos 1.398 px da tabela: as outras abas cabiam em 1280 e esta estourava em 182.
  // Fundidas: uma coluna, e o link vai a ANCORA — `#/documento/<caminho>#<bloco>`, que
  // `app.js:150-166` le e rola ate o `id` que `markdown.js:124` emite do `^ID`.
  //
  // Quem for "consertar" isto para apontar a outro documento: nao ha outro documento.
  function colunaIdAncorada(e) {
    if (!e.alvo) return F.linkDocumento(e.caminho, e.id, "id-link");
    var cru = String(e.alvo).replace(/^\[\[/, "").replace(/\]\]$/, "");
    var corte = cru.indexOf("#");
    var caminho = corte === -1 ? cru : cru.slice(0, corte);
    var bloco = corte === -1 ? "" : cru.slice(corte + 1).replace(/^\^/, "");
    if (!bloco) return F.linkDocumento(caminho, e.id, "id-link");
    return '<a class="id-link" href="#/documento/' + F.escapar(caminho) + "#" +
      F.escapar(bloco) + '" title="vai ao bloco ' + F.escapar(bloco) + ' dentro do dossie">' +
      F.escapar(e.id) + "</a>";
  }

  // Rigor NAO usa `pastilha`: aquela paleta e de bom/ruim/lateral, e R0..R4 e escala de forca,
  // nao de saude. Pintar R0 de vermelho afirmaria que evidencia fraca e defeito — nao e, so e
  // fraca. Texto tabular deixa a escala legivel sem inventar juizo.
  function colunaRigor(e) {
    return '<span class="c-rigor">' + F.escapar(e.rigor || "—") + "</span>";
  }

  var COLUNAS_EVIDENCIA = [
    { chave: "id", rotulo: "id (vai ao bloco)", classe: "c-id", html: colunaIdAncorada },
    { chave: "titulo", rotulo: "titulo", classe: "c-titulo" },
    { chave: "estado_epistemico", rotulo: "estado", classe: "c-estado",
      html: function (e) { return pastilha(e.estado_epistemico); } },
    { chave: "rigor", rotulo: "rigor", classe: "c-classe", html: colunaRigor },
    { chave: "tipo_enunciado", rotulo: "tipo do enunciado", classe: "c-classe" },
    { chave: "modo_sustentacao", rotulo: "modo de sustentacao", classe: "c-classe" },
    { chave: "atualizado_em", rotulo: "atualizado", classe: "c-data", tipo: "data" },
  ];

  var COLUNAS_REVISAO = [
    { chave: "id", rotulo: "id", classe: "c-id", html: colunaId },
    { chave: "titulo", rotulo: "titulo", classe: "c-titulo" },
    { chave: "severidade", rotulo: "severidade", classe: "c-estado", html: function (r) { return pastilha(r.severidade); } },
    { chave: "estado", rotulo: "estado", classe: "c-estado", html: function (r) { return pastilha(r.estado); } },
    { chave: "alvo_entidade", rotulo: "alvo", classe: "c-papel" },
    { chave: "atualizado_em", rotulo: "atualizado", classe: "c-data", tipo: "data" },
  ];

  var COLUNAS_ZELADORIA = [
    { chave: "id", rotulo: "id", classe: "c-id", html: colunaId },
    { chave: "titulo", rotulo: "titulo", classe: "c-titulo" },
    { chave: "estado", rotulo: "estado", classe: "c-estado", html: function (z) { return pastilha(z.estado); } },
    { chave: "alvo", rotulo: "alvo", classe: "c-papel" },
    { chave: "op", rotulo: "op", classe: "c-classe" },
  ];

  var ROTAS = {
    tarefas: {
      rota: "tarefas", titulo: "Tarefas", endpoint: "/api/tarefas", colunas: COLUNAS_TAREFA,
      ordemPadrao: { chave: "atualizado_em", desc: true },
      filtros: [
        { campo: "status", rotulo: "estado" }, { campo: "papel", rotulo: "papel" },
        { campo: "lab", rotulo: "lab" }, { campo: "classe", rotulo: "classe" },
      ],
    },
    oportunidades: {
      rota: "oportunidades", titulo: "Oportunidades", endpoint: "/api/oportunidades", colunas: COLUNAS_OP,
      ordemPadrao: { chave: "id", desc: true },
      filtros: [
        { campo: "estado", rotulo: "estado" }, { campo: "tipo", rotulo: "tipo" },
        { campo: "classe_defeito", rotulo: "classe do defeito" }, { campo: "papel_alvo", rotulo: "papel alvo" },
      ],
    },
    labs: {
      rota: "labs", titulo: "Labs", endpoint: "/api/labs", colunas: COLUNAS_LAB,
      ordemPadrao: { chave: "id", desc: false }, filtros: [],
    },
    evidencias: {
      rota: "evidencias", titulo: "Evidencias", endpoint: "/api/evidencias", colunas: COLUNAS_EVIDENCIA,
      ordemPadrao: { chave: "id", desc: false },
      // Diz o numero E diz por que ele nao e defeito. Sem a segunda metade, "9 sem
      // classificacao" le como falha; `validar.js:76-84` isenta esses arquivos de propositio,
      // porque exigir rigor de copia verbatim obrigaria o migrador a inventar classificacao.
      nota: function (d) {
        if (!d.semClassificacao) return "";
        return " · " + d.semClassificacao + " sem classificacao epistemica: copia verbatim do" +
          " legado, isenta enquanto a migracao esta em preparada/validada";
      },
      filtros: [
        { campo: "rigor", rotulo: "rigor" }, { campo: "estado_epistemico", rotulo: "estado" },
        { campo: "tipo_enunciado", rotulo: "tipo do enunciado" },
        { campo: "originalidade", rotulo: "originalidade" },
      ],
    },
    revisoes: {
      rota: "revisoes", titulo: "Revisoes criticas", endpoint: "/api/revisoes", colunas: COLUNAS_REVISAO,
      ordemPadrao: { chave: "id", desc: true },
      filtros: [{ campo: "severidade", rotulo: "severidade" }, { campo: "estado", rotulo: "estado" }],
    },
    zeladoria: {
      rota: "zeladoria", titulo: "Zeladoria", endpoint: "/api/zeladoria", colunas: COLUNAS_ZELADORIA,
      ordemPadrao: { chave: "id", desc: false }, filtros: [],
    },
  };

  function mostrar(alvo, rota, params) {
    var base = ROTAS[rota];
    if (!base) {
      alvo.innerHTML = '<p class="erro">rota desconhecida: ' + F.escapar(rota) + "</p>";
      return Promise.resolve(null);
    }
    var cfg = {};
    var chaves = Object.keys(base);
    for (var i = 0; i < chaves.length; i += 1) cfg[chaves[i]] = base[chaves[i]];
    cfg.params = params;
    return carregar(alvo, cfg);
  }

  // A BUSCA NO CORPO, servida por `/api/busca` sobre `busca-literal.js`.
  //
  // Vem DEPOIS da lista por nome e num pedido separado, de propositio. A varredura custa ~600 ms
  // no acervo de hoje e a busca por nome custa 2 ms: junta-las faria o leitor esperar meio
  // segundo para ver o que ja estava pronto. Aqui a lista por nome pinta na hora e o corpo
  // preenche embaixo.
  //
  // `tokenCorpo` existe porque digitar produz uma navegacao a cada 250 ms e cada uma dispara uma
  // varredura de 600 ms: sem ele, a resposta de um prefixo ANTIGO chegaria depois e pintaria a
  // tela com o resultado de um termo que ja nao esta na caixa. So a ultima pintada vale.
  var tokenCorpo = 0;

  function trechoComTermo(trecho, termo) {
    var i = String(trecho).toLowerCase().indexOf(String(termo).toLowerCase());
    if (i === -1) return F.escapar(trecho);
    // Escapa CADA pedaco antes de juntar. Escapar o todo depois de inserir a tag comeria a
    // propria marcacao; inserir a tag sem escapar deixaria o conteudo do acervo virar HTML.
    return F.escapar(trecho.slice(0, i)) + "<mark>" + F.escapar(trecho.slice(i, i + termo.length)) +
      "</mark>" + F.escapar(trecho.slice(i + termo.length));
  }

  function linhaDoCorpo(doc, termo) {
    var linhas = doc.linhas.map(function (l) {
      return '<li class="corpo-linha"><span class="corpo-num">' + F.escapar(l.linha) + "</span>" +
        '<code class="corpo-trecho">' + trechoComTermo(l.trecho, termo) + "</code></li>";
    }).join("");
    var sobra = doc.total_linhas - doc.linhas.length;
    return "<li>" +
      F.linkDocumento(doc.caminho, doc.titulo || doc.id || doc.caminho, "item-titulo") +
      '<span class="item-meta">' + F.escapar([doc.tipo, doc.total_linhas + " linha(s)"].filter(Boolean).join(" · ")) + "</span>" +
      '<ul class="corpo-linhas">' + linhas +
        (sobra > 0 ? '<li class="corpo-mais">e mais ' + F.escapar(sobra) + " linha(s) neste documento</li>" : "") +
      "</ul></li>";
  }

  function buscarNoCorpo(alvo, termo) {
    if (!alvo) return null;
    tokenCorpo += 1;
    var meu = tokenCorpo;
    if (!termo || termo.length < 3) {
      // Nao e erro, e a regra do servidor dita na tela antes de o leitor bater nela.
      alvo.innerHTML = termo
        ? '<p class="corpo-nota">digite ao menos 3 caracteres para procurar dentro dos documentos</p>'
        : "";
      return null;
    }
    alvo.innerHTML = '<p class="corpo-nota">procurando dentro dos documentos…</p>';
    return fetch("/api/busca?q=" + encodeURIComponent(termo) + "&limite=50")
      .then(function (r) { return r.json().then(function (c) { return { status: r.status, corpo: c }; }); })
      .then(function (resp) {
        if (meu !== tokenCorpo) return null;   // chegou tarde: outro termo ja esta na caixa
        var d = resp.corpo;
        if (resp.status !== 200) {
          alvo.innerHTML = '<h3 class="corpo-titulo">No conteudo</h3><p class="erro">' +
            F.escapar(d && d.erro ? d.erro : "falha ao buscar no corpo") + "</p>";
          return null;
        }
        if (!d.total) {
          // O ZERO COM ATESTADO. E a unica razao de esta busca existir: antes o painel dizia
          // "nenhum documento no filtro" sobre um acervo onde o termo estava, e quem lia nao
          // tinha como saber que o corpo nunca fora varrido. Agora o zero diz com que controle
          // positivo o instrumento foi conferido, e sobre quantos arquivos.
          var c = d.controle_positivo;
          alvo.innerHTML = '<h3 class="corpo-titulo">No conteudo<span class="lista-total">0</span></h3>' +
            '<p class="corpo-atestado">nenhuma ocorrencia em ' + F.escapar(F.numero(d.arquivos_varridos)) +
              " arquivos" +
              (c ? ", e o instrumento estava lendo: o controle positivo <code>" + F.escapar(c.termo) +
                   "</code> foi reencontrado em " + F.linkDocumento(c.arquivo, c.arquivo, "") +
                   " pelo motor <code>" + F.escapar(d.motor) + "</code>" : "") +
              ". Ausencia para ESTE termo e ESTE corpus — nao cobre outra grafia.</p>";
          return d;
        }
        alvo.innerHTML = '<h3 class="corpo-titulo">No conteudo' +
            '<span class="lista-total">' + F.escapar(F.numero(d.total)) + "</span>" +
            '<span class="quadro-nota">' + F.escapar(F.numero(d.total_linhas)) + " linha(s) em " +
              F.escapar(F.numero(d.arquivos_varridos)) + " arquivos varridos</span></h3>" +
          '<ul class="lista lista--corpo">' + d.documentos.map(function (doc) {
            return linhaDoCorpo(doc, termo);
          }).join("") + "</ul>" +
          (d.total > d.documentos.length
            ? '<p class="corpo-nota">mostrando ' + F.escapar(d.documentos.length) + " de " +
              F.escapar(F.numero(d.total)) + " documentos</p>"
            : "");
        return d;
      })
      .catch(function (erro) {
        if (meu !== tokenCorpo) return null;
        alvo.innerHTML = '<h3 class="corpo-titulo">No conteudo</h3><p class="erro">' +
          F.escapar(erro.message) + "</p>";
        return null;
      });
  }

  // A navegacao crua do acervo — o que a primeira entrega servia como HOME e que agora e UMA
  // rota entre outras. Ela nao virou tabela ordenavel porque a pergunta dela e outra: aqui se
  // procura UM documento por nome, e a resposta e uma lista de links, nao uma planilha.
  function documentos(alvo, params) {
    var q = params.get("q") || "";
    var tipo = params.get("tipo") || "";
    var offset = Number(params.get("offset")) || 0;
    var busca = new URLSearchParams();
    if (q) busca.set("q", q);
    if (tipo) busca.set("tipo", tipo);
    busca.set("limite", "100");
    busca.set("offset", String(offset));

    alvo.innerHTML = F.esqueleto("documento", "buscando no acervo");
    return fetch("/api/entidades?" + busca.toString())
      .then(function (r) { return r.json(); })
      .then(function (dados) {
        var fim = Math.min(dados.offset + dados.itens.length, dados.total);
        var itens = dados.itens.map(function (item) {
          var meta = [item.tipo, item.estado_documental].filter(Boolean).join(" · ");
          return "<li>" + F.linkDocumento(item.caminho, item.titulo || item.id || item.caminho,
              "item-titulo" + (item.erro ? " item-degradado" : "")) +
            '<span class="item-meta">' + F.escapar(meta) + "</span>" +
            '<span class="item-meta">' + F.escapar(item.caminho) + "</span></li>";
        }).join("");
        alvo.innerHTML =
          '<div class="lista-cabeca"><h2>Documentos<span class="lista-total">' +
            F.escapar(F.numero(dados.total)) + "</span></h2>" +
            '<p class="lista-resumo">' + F.escapar(dados.total
              ? (dados.offset + 1) + "–" + fim + " de " + dados.total + " (lista parcial por construcao)"
              : "nenhum documento com este nome") + "</p></div>" +
          '<form class="filtros filtros--linha" id="filtros-doc">' +
            '<label class="campo"><span>Busca</span>' +
              '<input type="search" id="q" value="' + F.escapar(q) + '" placeholder="nome ou conteudo" spellcheck="false"></label>' +
            '<label class="campo"><span>Tipo</span><select id="tipo"></select></label>' +
          "</form>" +
          '<ul class="lista">' + itens + "</ul>" +
          '<section class="corpo-busca" id="corpo-busca"></section>' +
          '<div class="paginacao">' +
            '<button type="button" data-pagina="' + (offset - 100) + '"' + (offset <= 0 ? " disabled" : "") + ">&larr; anteriores</button>" +
            '<button type="button" data-pagina="' + (offset + 100) + '"' + (fim >= dados.total ? " disabled" : "") + ">proximos &rarr;</button>" +
          "</div>";

        var seletor = alvo.querySelector("#tipo");
        var tipos = window.PainelApp && window.PainelApp.tipos ? window.PainelApp.tipos() : {};
        var nomes = Object.keys(tipos).sort(function (a, b) { return tipos[b] - tipos[a] || a.localeCompare(b); });
        seletor.innerHTML = ['<option value="">(todos)</option>'].concat(nomes.map(function (n) {
          return '<option value="' + F.escapar(n) + '"' + (n === tipo ? " selected" : "") + ">" +
            F.escapar(n) + " (" + F.escapar(tipos[n]) + ")</option>";
        })).join("");

        function irPara(campos) { window.location.hash = F.consulta("documentos", campos); }
        seletor.addEventListener("change", function () { irPara({ q: q, tipo: seletor.value }); });

        var caixa = alvo.querySelector("#q");
        var espera = null;
        caixa.addEventListener("input", function () {
          // 250 ms de espera: a lista tem milhares de entradas e o filtro roda no servidor.
          // Disparar por tecla faria uma requisicao por caractere, e a resposta fora de ordem
          // pintaria a lista de um prefixo que ja nao esta na caixa.
          window.clearTimeout(espera);
          espera = window.setTimeout(function () { irPara({ q: caixa.value.trim(), tipo: tipo }); }, 250);
        });

        var paginas = alvo.querySelectorAll("[data-pagina]");
        for (var i = 0; i < paginas.length; i += 1) {
          paginas[i].addEventListener("click", function (evento) {
            irPara({ q: q, tipo: tipo, offset: Math.max(0, Number(evento.currentTarget.getAttribute("data-pagina"))) });
          });
        }
        alvo.querySelector("#filtros-doc").addEventListener("submit", function (e) { e.preventDefault(); });
        buscarNoCorpo(alvo.querySelector("#corpo-busca"), q);
        return dados;
      })
      .catch(function (erro) {
        alvo.innerHTML = '<p class="erro">falha ao listar: ' + F.escapar(erro.message) + "</p>";
        return null;
      });
  }

  window.PainelListas = { ROTAS: ROTAS, documentos: documentos, mostrar: mostrar };
})();
