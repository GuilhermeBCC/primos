// research-meta
// id: research.ferramentas.painel.publico.visao-documento
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-26
// atualizado_em: 2026-08-26
//
// Visao Documento. Roda no navegador: sem `require`, sem `import`, sem build. O que ela mostra
// e o que `/api/documento` devolveu — corpo renderizado, frontmatter em tabela, o `.log.md`
// companheiro ao lado, e a fonte crua sob um alternador.
//
// NAO ESCREVE. Nao ha `fetch` com metodo diferente de GET neste arquivo, e o servidor recusa
// qualquer outro verbo com 405. Escrita canonica tem ator, rito e ferramenta propria.
//
// O IIFE nao e enfeite. Medido em 2026-08-26 abrindo a pagina no navegador: dois `<script>`
// classicos COMPARTILHAM o escopo global lexical, entao `function escapar` daqui e
// `const escapar` de `app.js` colidiram com `SyntaxError: Identifier 'escapar' has already been
// declared` — e a falha e SILENCIOSA para quem so olha a tela: `app.js` inteiro deixou de ser
// avaliado, o painel ficou parado em "carregando indice…", e nada apareceu no console porque o
// erro e de PARSE e acontece antes de qualquer `try`. A superficie publica deste arquivo e uma
// so: `window.PainelDocumento`.
(function () {
  "use strict";

  // `escapar` e ESPELHO de `research/ferramentas/painel/markdown.js`: mesmas quatro trocas, na
  // mesma ordem. A duplicacao existe porque `markdown.js` e CommonJS e este arquivo roda no
  // navegador sem bundler — e a alternativa (importar) traria a primeira dependencia do projeto.
  //
  // Ela e obrigatoria aqui e nao decorativa: medido em 2026-08-26, 123 valores de frontmatter
  // deste acervo, em 122 arquivos, contem `<` ou `>` — e frontmatter NAO passa pelo renderizador
  // de markdown, entao nenhum escape aconteceu antes desta linha.
  function escapar(texto) {
    return String(texto == null ? "" : texto)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatarValor(valor) {
    if (valor === null) return "~";
    if (valor === "") return "(vazio)";
    if (typeof valor === "boolean") return valor ? "true" : "false";
    return String(valor);
  }

  // Frontmatter deste acervo e aninhado de verdade: `relacoes.apoia` e lista de wikilinks,
  // `modo_sustentacao` e lista de escalares. Achatar em linhas com nivel mantem a forma visivel
  // sem precisar de um componente de arvore.
  function achatar(objeto, linhas, nivel) {
    const alvo = objeto || {};
    const chaves = Object.keys(alvo);
    for (let i = 0; i < chaves.length; i += 1) {
      const chave = chaves[i];
      const valor = alvo[chave];
      if (Array.isArray(valor)) {
        linhas.push({ chave: chave, temValor: valor.length === 0, valor: "[]", nivel: nivel });
        for (let j = 0; j < valor.length; j += 1) {
          const item = valor[j];
          if (item && typeof item === "object") {
            linhas.push({ chave: "-", temValor: false, valor: "", nivel: nivel + 1 });
            achatar(item, linhas, nivel + 2);
          } else {
            linhas.push({ chave: "-", temValor: true, valor: formatarValor(item), nivel: nivel + 1 });
          }
        }
      } else if (valor && typeof valor === "object") {
        linhas.push({ chave: chave, temValor: false, valor: "", nivel: nivel });
        achatar(valor, linhas, nivel + 1);
      } else {
        linhas.push({ chave: chave, temValor: true, valor: formatarValor(valor), nivel: nivel });
      }
    }
    return linhas;
  }

  function tabelaFrontmatter(metadata) {
    if (!metadata || !Object.keys(metadata).length) {
      return '<p class="vazio">Documento sem front matter.</p>';
    }
    const linhas = achatar(metadata, [], 0).map(function (linha) {
      const nivel = Math.min(2, linha.nivel);
      const celula = linha.temValor ? escapar(linha.valor) : "";
      return '<tr><th class="nivel-' + nivel + '">' + escapar(linha.chave) + "</th><td>" + celula + "</td></tr>";
    });
    return '<table class="frontmatter"><tbody>' + linhas.join("") + "</tbody></table>";
  }

  function blocoAvisos(avisos) {
    if (!avisos || !avisos.length) return "";
    const itens = avisos.map(function (a) { return "<li>" + escapar(a) + "</li>"; }).join("");
    return '<div class="avisos"><strong>Avisos do renderizador</strong><ul>' + itens + "</ul></div>";
  }

  // O servidor devolve `href="/raw/<rel>"` para wikilink resolvido — e o contrato de
  // `/api/documento`, e o `/raw/` serve os BYTES. Sair do painel a cada wikilink seria perder a
  // navegacao inteira, entao a rota interna e costurada AQUI, na camada que e dona da navegacao,
  // e so para alvo `.md`. Quem tem JS desligado continua com o link cru funcionando.
  function costurarLinks(raiz) {
    const links = raiz.querySelectorAll('a.wiki[href^="/raw/"]');
    for (let i = 0; i < links.length; i += 1) {
      const bruto = links[i].getAttribute("href").slice("/raw/".length);
      const partes = bruto.split("#");
      let alvo;
      try { alvo = decodeURIComponent(partes[0]); } catch (e) { alvo = partes[0]; }
      if (!/\.md$/.test(alvo)) continue;
      links[i].dataset.bruto = links[i].getAttribute("href");
      links[i].setAttribute("href", "#/documento/" + alvo + (partes[1] ? "#" + partes[1] : ""));
    }
  }

  function secao(titulo, htmlInterno, largo) {
    return '<section class="doc-secao' + (largo ? " doc-secao--largo" : "") + '"><h2>' +
      escapar(titulo) + "</h2>" + htmlInterno + "</section>";
  }

  function montarHtml(doc) {
    const rotuloEstado = doc.indexado ? "indexado" : "fora do indice primario";
    const cabecalho =
      '<div class="doc-cabecalho">' +
        '<p class="doc-caminho">' + escapar(doc.caminho) + "</p>" +
        '<p class="cabecalho-stats">' + escapar(rotuloEstado) +
          " · " + escapar(String(doc.size)) + " bytes" +
          " · geracao " + escapar(String(doc.geracao)) + "</p>" +
        '<div class="doc-acoes">' +
          '<button type="button" data-acao="crua" aria-pressed="false">fonte crua</button>' +
          (doc.historico ? '<button type="button" data-acao="historico" aria-pressed="true">historico</button>' : "") +
          '<a href="' + escapar(doc.bruto) + '" target="_blank" rel="noopener">abrir bruto</a>' +
        "</div>" +
      "</div>";

    const corpo =
      '<div class="doc-lado-a-lado' + (doc.historico ? "" : " doc-lado-a-lado--sozinho") + '">' +
        '<article class="doc-corpo" data-papel="corpo">' + doc.html + "</article>" +
        (doc.historico
          ? '<aside class="doc-historico" data-papel="historico">' +
              secao("historico — " + doc.historico.caminho, doc.historico.html, true) +
            "</aside>"
          : "") +
      "</div>";

    return cabecalho +
      blocoAvisos(doc.avisos) +
      secao("frontmatter", tabelaFrontmatter(doc.metadata), true) +
      '<pre class="fonte-crua" data-papel="crua" hidden>carregando fonte…</pre>' +
      corpo;
  }

  function ligarAcoes(alvo, doc) {
    const crua = alvo.querySelector('[data-papel="crua"]');
    const historico = alvo.querySelector('[data-papel="historico"]');
    const botoes = alvo.querySelectorAll(".doc-acoes button");

    for (let i = 0; i < botoes.length; i += 1) {
      botoes[i].addEventListener("click", function (evento) {
        const botao = evento.currentTarget;
        const ligado = botao.getAttribute("aria-pressed") !== "true";
        botao.setAttribute("aria-pressed", ligado ? "true" : "false");

        if (botao.dataset.acao === "historico" && historico) {
          historico.hidden = !ligado;
          return;
        }
        if (botao.dataset.acao !== "crua" || !crua) return;
        crua.hidden = !ligado;
        if (!ligado || crua.dataset.carregado === "1") return;
        // A fonte crua vem do disco a cada pedido, e nao de um campo do JSON: o corpo NAO entra
        // no indice (sao dezenas de MB para 2.868 documentos), e quem quer a fonte quer a fonte
        // de agora — nao a que o servidor leu quando montou a resposta.
        fetch(doc.bruto, { headers: { Accept: "text/plain" } })
          .then(function (r) { return r.ok ? r.text() : Promise.reject(new Error("HTTP " + r.status)); })
          .then(function (texto) { crua.textContent = texto; crua.dataset.carregado = "1"; })
          .catch(function (erro) { crua.textContent = "falhou ao ler a fonte crua: " + erro.message; });
      });
    }
  }

  function mostrar(alvo, caminho) {
    alvo.innerHTML = window.PainelFormato.esqueleto("documento", "carregando " + caminho);
    return fetch("/api/documento?caminho=" + encodeURIComponent(caminho))
      .then(function (r) {
        return r.json().then(function (corpo) { return { status: r.status, corpo: corpo }; });
      })
      .then(function (resposta) {
        if (resposta.status !== 200) {
          // O motivo do servidor sai INTEIRO na tela. Recusa sem motivo obriga quem le a
          // adivinhar se o documento nao existe, esta fora do acervo ou foi barrado pela guarda.
          alvo.innerHTML = '<p class="erro">' + escapar(String(resposta.status)) + " " +
            escapar(resposta.corpo && resposta.corpo.erro ? resposta.corpo.erro : "falha") +
            " — " + escapar(caminho) + "</p>";
          return null;
        }
        const doc = resposta.corpo;
        alvo.innerHTML = montarHtml(doc);
        costurarLinks(alvo);
        ligarAcoes(alvo, doc);
        alvo.scrollTop = 0;
        return doc;
      })
      .catch(function (erro) {
        alvo.innerHTML = '<p class="erro">falha de rede ao ler ' + escapar(caminho) + ": " + escapar(erro.message) + "</p>";
        return null;
      });
  }

  window.PainelDocumento = { escapar: escapar, mostrar: mostrar, tabelaFrontmatter: tabelaFrontmatter };
})();
