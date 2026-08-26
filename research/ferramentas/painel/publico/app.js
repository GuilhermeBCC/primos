// research-meta
// id: research.ferramentas.painel.publico.app
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-26
// atualizado_em: 2026-08-26
//
// Casca do painel: cabecalho, lista de entidades e roteador. A tela de Documento mora em
// `visao-documento.js`; aqui so se decide O QUE mostrar.
//
// Roteador por `location.hash` e nao por `history.pushState` de propriedade: `#/documento/...`
// sobrevive a F5 sem precisar que o servidor conheca a rota, e o servidor deste painel serve
// estatico por caminho de arquivo. Rota de SPA no servidor seria uma rota a mais para a guarda
// de caminho cobrir, e a guarda e a peca que nao pode ganhar caso especial.
//
// O IIFE veio de defeito medido em 2026-08-26, na primeira abertura da pagina no navegador:
// dois `<script>` classicos compartilham o escopo global lexical, e `const escapar` daqui
// colidiu com `function escapar` de `visao-documento.js`. O erro e de PARSE
// (`SyntaxError: Identifier 'escapar' has already been declared`), entao ele acontece ANTES de
// qualquer linha rodar: o arquivo inteiro nao foi avaliado, a pagina ficou parada em
// "carregando indice…" e nenhum `try/catch` teria como ver. Cada arquivo de `publico/` fecha o
// proprio escopo, e a unica ponte entre eles e `window.PainelDocumento`.
(function () {
  "use strict";

  const LIMITE = 50;
  const escaparTexto = window.PainelDocumento.escapar;

  const el = {
    stats: document.getElementById("stats"),
    avisoProjecao: document.getElementById("aviso-projecao"),
    avisoParcial: document.getElementById("aviso-parcial"),
    q: document.getElementById("q"),
    tipo: document.getElementById("tipo"),
    lista: document.getElementById("lista"),
    resumo: document.getElementById("lista-resumo"),
    anterior: document.getElementById("anterior"),
    proximo: document.getElementById("proximo"),
    leitura: document.getElementById("leitura"),
  };

  const estado = { tipo: "", q: "", offset: 0, total: 0, atual: null };

  function caminhoDaHash() {
    const hash = window.location.hash || "";
    if (hash.indexOf("#/documento/") !== 0) return null;
    const resto = hash.slice("#/documento/".length);
    const corte = resto.indexOf("#");
    return corte === -1 ? resto : resto.slice(0, corte);
  }

  function ancoraDaHash() {
    const resto = (window.location.hash || "").slice("#/documento/".length);
    const corte = resto.indexOf("#");
    return corte === -1 ? null : resto.slice(corte + 1);
  }

  function carregarIndice() {
    return fetch("/api/indice")
      .then(function (r) { return r.json(); })
      .then(function (idx) {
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

        const tipos = Object.keys(idx.porTipo || {}).sort(function (a, b) {
          return idx.porTipo[b] - idx.porTipo[a] || a.localeCompare(b);
        });
        for (let i = 0; i < tipos.length; i += 1) {
          const opcao = document.createElement("option");
          opcao.value = tipos[i];
          opcao.textContent = tipos[i] + " (" + idx.porTipo[tipos[i]] + ")";
          el.tipo.appendChild(opcao);
        }
      })
      .catch(function (erro) {
        el.stats.textContent = "indice indisponivel: " + erro.message;
      });
  }

  function itemHtml(item, atual) {
    const rotulo = item.titulo || item.id || item.caminho.split("/").pop();
    const marca = atual === item.caminho ? ' aria-current="true"' : "";
    const meta = [item.tipo, item.estado_documental].filter(Boolean).join(" · ");
    return '<li><a href="#/documento/' + escaparTexto(item.caminho) + '"' + marca + ">" +
      '<span class="item-titulo' + (item.erro ? " item-degradado" : "") + '">' + escaparTexto(rotulo) + "</span>" +
      '<span class="item-meta">' + escaparTexto(meta) + "</span>" +
      '<span class="item-meta">' + escaparTexto(item.caminho) + "</span>" +
      "</a></li>";
  }

  function marcarAtual() {
    const links = el.lista.querySelectorAll("a");
    for (let i = 0; i < links.length; i += 1) {
      const alvo = links[i].getAttribute("href").slice("#/documento/".length);
      if (alvo === estado.atual) links[i].setAttribute("aria-current", "true");
      else links[i].removeAttribute("aria-current");
    }
  }

  function carregarLista() {
    const parametros = new URLSearchParams();
    if (estado.tipo) parametros.set("tipo", estado.tipo);
    if (estado.q) parametros.set("q", estado.q);
    parametros.set("limite", String(LIMITE));
    parametros.set("offset", String(estado.offset));

    el.resumo.textContent = "buscando…";
    return fetch("/api/entidades?" + parametros.toString())
      .then(function (r) { return r.json(); })
      .then(function (dados) {
        estado.total = dados.total;
        const fim = Math.min(dados.offset + dados.itens.length, dados.total);
        el.resumo.textContent = dados.total
          ? (dados.offset + 1) + "–" + fim + " de " + dados.total + " (parcial)"
          : "nenhum documento no filtro";
        el.lista.innerHTML = dados.itens.map(function (item) {
          return itemHtml(item, estado.atual);
        }).join("");
        el.anterior.disabled = dados.offset <= 0;
        el.proximo.disabled = fim >= dados.total;
      })
      .catch(function (erro) {
        el.resumo.textContent = "falha ao listar: " + erro.message;
        el.lista.innerHTML = "";
      });
  }

  function rotear() {
    const caminho = caminhoDaHash();
    estado.atual = caminho;
    marcarAtual();
    if (!caminho) {
      el.leitura.innerHTML = '<p class="vazio">Escolha um documento na lista.</p>';
      document.title = "Painel de leitura — acervo research/";
      return;
    }
    window.PainelDocumento.mostrar(el.leitura, caminho).then(function (doc) {
      if (!doc) return;
      document.title = caminho + " — painel de leitura";
      const ancora = ancoraDaHash();
      if (!ancora) return;
      const destino = document.getElementById(ancora);
      if (destino) destino.scrollIntoView();
    });
  }

  let debounce = null;
  el.q.addEventListener("input", function () {
    // 250 ms de espera porque a lista tem 2.868 entradas e o filtro roda no servidor: disparar
    // por tecla faria uma requisicao por caractere digitado, e a resposta fora de ordem pintaria
    // a lista de um prefixo que ja nao esta na caixa.
    window.clearTimeout(debounce);
    debounce = window.setTimeout(function () {
      estado.q = el.q.value.trim();
      estado.offset = 0;
      carregarLista();
    }, 250);
  });

  el.tipo.addEventListener("change", function () {
    estado.tipo = el.tipo.value;
    estado.offset = 0;
    carregarLista();
  });

  el.anterior.addEventListener("click", function () {
    estado.offset = Math.max(0, estado.offset - LIMITE);
    carregarLista();
  });

  el.proximo.addEventListener("click", function () {
    if (estado.offset + LIMITE >= estado.total) return;
    estado.offset += LIMITE;
    carregarLista();
  });

  document.getElementById("filtros").addEventListener("submit", function (evento) {
    evento.preventDefault();
  });

  window.addEventListener("hashchange", rotear);

  carregarIndice().then(carregarLista).then(rotear);
})();
