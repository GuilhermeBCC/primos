// research-meta
// id: research.ferramentas.painel.publico.visao-atividade
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-26
// atualizado_em: 2026-08-26
//
// A ABA ATIVIDADE. Uma linha do tempo so, sobre os DOIS ledgers que o acervo ja mantem —
// `eventos/*.md` (1.342, a autoridade do fluxo) e `*.log.md` (2.990 entradas, mudanca de
// arquivo). Nenhuma estrutura nova foi criada para isto existir.
//
// A granularidade das duas fontes E DIFERENTE e a tela diz isso em vez de esconder: evento
// carrega instante ISO; entrada de historico carrega so a data (`historico.schema.md:36`).
// Item de dia entra marcado, e item sem data nenhuma — 62 medidos, resto do defeito que
// OP-069/OP-084 mediram — vai para o FIM com a marca `sem data`, porque desconhecido nao e
// recente.
//
// IIFE: `const` repetido entre dois `<script>` classicos e SyntaxError de parse e mata a
// pagina inteira sem console. Superficie publica: `window.PainelAtividade`.
(function () {
  "use strict";

  var F = window.PainelFormato;
  var LIMITE = 200;
  var CAMPOS = ["fonte", "quem", "tipo", "alvo", "desde", "offset"];

  // `F.lerHash` devolve `params` como URLSearchParams, e nao como objeto simples. Ler
  // `params.fonte` num URLSearchParams da `undefined` em silencio: os filtros mudavam o hash
  // e a lista nao mudava. Medido na primeira abertura da aba, com a API ja filtrando certo.
  function paraObj(params) {
    var o = {};
    if (!params) return o;
    if (typeof params.get === "function") {
      for (var i = 0; i < CAMPOS.length; i += 1) {
        var v = params.get(CAMPOS[i]);
        if (v) o[CAMPOS[i]] = v;
      }
      return o;
    }
    for (var k in params) if (Object.prototype.hasOwnProperty.call(params, k) && params[k]) o[k] = params[k];
    return o;
  }

  function marcaFonte(i) {
    var rot = i.fonte === "evento" ? "evento" : "historico";
    return '<span class="ativ-fonte ativ-fonte--' + F.escapar(i.fonte) + '">' + F.escapar(rot) + "</span>";
  }

  function quando(i) {
    if (!i.data) return '<span class="ativ-quando ativ-quando--sem" title="o ledger nao registrou data">sem data</span>';
    var titulo = i.data + (i.precisao === "dia" ? " (o historico registra so o dia)" : "");
    var texto = i.precisao === "dia" ? i.data : F.desde(i.data);
    return '<span class="ativ-quando" title="' + F.escapar(titulo) + '">' + F.escapar(texto) +
      (i.precisao === "dia" ? '<span class="ativ-aprox" title="precisao de dia">~</span>' : "") + "</span>";
  }

  function transicao(i) {
    if (!i.de && !i.para) return "";
    return '<span class="ativ-transicao">' + F.escapar(i.de || "?") +
      ' <span class="ativ-seta">-&gt;</span> ' + F.escapar(i.para || "?") + "</span>";
  }

  function linha(i) {
    return '<li class="ativ ativ--' + F.escapar(i.fonte) + '">' +
      '<div class="ativ-cabeca">' +
        quando(i) + marcaFonte(i) +
        '<span class="ativ-tipo">' + F.escapar(i.tipo) + "</span>" +
        (i.alvo ? F.linkDocumento(i.caminho, i.alvo, "ativ-alvo") : "") +
        '<span class="ativ-quem">' + F.escapar(i.quem || "nao declarado") + "</span>" +
        transicao(i) +
      "</div>" +
      (i.motivo ? '<p class="ativ-motivo">' + F.escapar(i.motivo) + "</p>" : "") +
    "</li>";
  }

  function faceta(nome, campo, itens, atual) {
    var opcoes = ['<option value="">' + F.escapar(nome) + " (tudo)</option>"];
    for (var i = 0; i < itens.length; i += 1) {
      var v = itens[i].chave === "(nao declarado)" ? "" : itens[i].chave;
      if (!v) continue;
      opcoes.push('<option value="' + F.escapar(v) + '"' + (atual === v ? " selected" : "") + ">" +
        F.escapar(v) + " (" + F.escapar(F.numero(itens[i].total)) + ")</option>");
    }
    return '<label class="campo"><span>' + F.escapar(nome) + "</span>" +
      '<select data-campo="' + F.escapar(campo) + '">' + opcoes.join("") + "</select></label>";
  }

  function montar(dados, params) {
    // `filtros filtros--linha` e `campo` sao as classes das OUTRAS listas. Esta aba tinha as
    // proprias — `.lista-filtros` e `.filtro` — e medido em 2026-08-31 no painel vivo nenhuma
    // das duas existia em `painel.css`: os quatro controles saiam crus, com o `<select>` do
    // sistema operacional e o rotulo em corpo de paragrafo, ao lado de abas onde o mesmo
    // controle vinha vestido. Uma classe inventada e uma classe que ninguem estiliza.
    var filtros =
      '<div class="filtros filtros--linha" id="ativ-filtros">' +
        faceta("fonte", "fonte", dados.facetas.fonte, params.fonte || "") +
        faceta("quem", "quem", dados.facetas.quem, params.quem || "") +
        faceta("tipo", "tipo", dados.facetas.tipo, params.tipo || "") +
        '<label class="campo"><span>desde</span>' +
          '<input type="date" data-campo="desde" value="' + F.escapar(params.desde || "") + '"></label>' +
      "</div>";

    var mostrando = dados.itens.length;
    var maisAdiante = dados.offset + mostrando < dados.total;

    // `ativ-secao` e nao `lista`. A secao usava a MESMA classe da navegacao crua do acervo, e
    // `.lista` declara `columns: 22rem`: medido em 2026-08-31 no painel vivo a 1280px, a aba
    // inteira era diagramada em tres colunas de 352px, a secao tinha 6.796px de altura, cada
    // item media 531px numa tela de 1.265px, e `documentElement.scrollWidth` dava 1384 contra
    // `clientWidth` 1265 — a pagina rolava de lado, e como `body` esconde esse eixo o que caia
    // fora da terceira coluna nao era alcancavel por ninguem. Duas telas nao compartilham nome.
    return '<section class="ativ-secao">' +
      '<header class="lista-cabeca">' +
        "<h2>Atividade" +
          '<span class="lista-total">' + F.escapar(F.numero(dados.total)) + "</span>" +
          '<span class="quadro-nota">os dois ledgers append-only do acervo: eventos de tarefa e historico de arquivo</span>' +
        "</h2>" +
      "</header>" +
      filtros +
      '<p class="ativ-resumo">mostrando ' + F.escapar(F.numero(mostrando)) +
        " de " + F.escapar(F.numero(dados.total)) + " · montado em " + F.escapar(dados.ms) + " ms</p>" +
      '<ul class="ativ-lista">' + dados.itens.map(linha).join("") + "</ul>" +
      (maisAdiante
        ? '<p class="ativ-mais"><a href="' + F.consulta("atividade", Object.assign({}, params, {
            offset: dados.offset + mostrando
          })) + '">ver os proximos ' + F.escapar(Math.min(LIMITE, dados.total - dados.offset - mostrando)) + "</a></p>"
        : "") +
    "</section>";
  }

  function ligarFiltros(alvo, params) {
    var caixa = alvo.querySelector("#ativ-filtros");
    if (!caixa) return;
    caixa.addEventListener("change", function (ev) {
      var campo = ev.target.getAttribute("data-campo");
      if (!campo) return;
      var novos = Object.assign({}, params);
      if (ev.target.value) novos[campo] = ev.target.value;
      else delete novos[campo];
      // Trocar de filtro volta para a primeira pagina: manter o offset mostraria uma janela
      // no meio de um conjunto que o leitor acabou de mudar.
      delete novos.offset;
      location.hash = F.consulta("atividade", novos);
    });
  }

  function mostrar(alvo, params) {
    var p = paraObj(params);
    alvo.innerHTML = F.esqueleto("tabela", "lendo os dois ledgers");
    var q = [];
    CAMPOS.forEach(function (k) {
      if (p[k]) q.push(encodeURIComponent(k) + "=" + encodeURIComponent(p[k]));
    });
    q.push("limite=" + LIMITE);
    return fetch("/api/atividade?" + q.join("&"))
      .then(function (r) {
        return r.json().then(function (corpo) { return { status: r.status, corpo: corpo }; });
      })
      .then(function (resp) {
        if (resp.status !== 200) {
          alvo.innerHTML = '<p class="erro">' + F.escapar(String(resp.status)) + " " +
            F.escapar(resp.corpo && resp.corpo.erro ? resp.corpo.erro : "falha ao ler a atividade") + "</p>";
          return null;
        }
        alvo.innerHTML = montar(resp.corpo, p);
        ligarFiltros(alvo, p);
        return resp.corpo;
      })
      .catch(function (erro) {
        alvo.innerHTML = '<p class="erro">falha de rede ao ler a atividade: ' + F.escapar(erro.message) + "</p>";
        return null;
      });
  }

  window.PainelAtividade = { montar: montar, mostrar: mostrar };
})();
