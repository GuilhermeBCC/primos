// research-meta
// id: research.ferramentas.painel.markdown
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-26
// atualizado_em: 2026-08-26
//
// Renderizador de Markdown do painel. Escrito a mao porque o repositorio nao tem
// nenhum e nao tem dependencia — e a primeira dependencia do projeto nao vai ser
// para compor negrito.
//
// O ESCOPO NAO E OPINIAO: saiu da frequencia medida nos 4.921 documentos fora de
// `bundle/`. Entra o que aparece; fica de fora o que nao aparece, e o que aparece
// mas cujo custo de errar e maior que o de nao renderizar.
//
//   heading 100%   codigo inline 71%   TABELA 52%   negrito 36%   lista 28%
//   blockquote 24%   hr 18%   lista num. 17%   fence 16%   comentario HTML 6%
//   codigo indentado 5%   math 4%   wikilink 3%   callout 3%   block id 1,4%
//
// Tres exclusoes com razao medida, e nenhuma e "achei melhor":
//
// 1. HTML CRU: zero ocorrencia perigosa em 8.595 arquivos (`<script`, `<img`,
//    `on*=`, `javascript:` — busca feita, 0 acertos). Entao escapa-se `& < >`
//    incondicionalmente e nao ha sanitizador nenhum: nada legitimo se perde. Os
//    131 arquivos que tem `<PFX>`, `<prefixo>`, `<voce>` sao TEXTO em forma de
//    tag, e escapar e exatamente o que eles precisam.
// 2. MATH fica verbatim. As 334 ocorrencias sao LaTeX de verdade
//    (`$S(X)=\sum_{p\le X}a_p/\sqrt p$`). Compor exigiria KaTeX, que e
//    dependencia. Formula meio composta seria mentira num acervo de teoria dos
//    numeros; fonte a vista e honesta.
// 3. ITALICO `_x_` fica de fora, e NAO por ser raro (3 documentos). O acervo e
//    feito de `estado_documental`, `hash_anterior`, `criterio_de_morte`:
//    snake_case aos milhares dentro de prosa. A heuristica corromperia muito
//    mais texto do que estilizaria.
//
// O escape mora aqui E na fronteira de render (ver `escapar`, exportada): 122
// valores de frontmatter contem `<` ou `>` e nunca passam por este arquivo. Quem
// imprime frontmatter, motivo de evento ou rotulo de aresta chama `escapar`.

"use strict";

// Esquemas que podem virar href. `javascript:` fora daqui nao e detalhe: escapar
// `& < >` nao protege atributo, e o plano mantem `[texto](url)` no escopo.
const ESQUEMAS_SEGUROS = /^(?:https?:|mailto:|#|\/|\.{1,2}\/)/i;

function escapar(texto) {
  return String(texto == null ? "" : texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function hrefSeguro(bruto) {
  const url = String(bruto || "").trim();
  return ESQUEMAS_SEGUROS.test(url) ? url : null;
}

// Divide linha de tabela respeitando `\|` escapado. `historico.js:55` faz o
// mesmo e o comentario de la diz por que: partir em `|` cru quebrava a linha e
// reiniciava a numeracao append-only (OP-078).
function celulas(linha) {
  return linha
    .replace(/^\s*\|/, "")
    .replace(/\|\s*$/, "")
    .split(/(?<!\\)\|/)
    .map((c) => c.replace(/\\\|/g, "|").trim());
}

const RX_WIKILINK = /\[\[([^\]|#]+)?(?:#(\^[^\]|]+|[^\]|]+))?(?:\|([^\]]+))?\]\]/g;
// Um nivel de parenteses aninhado: sem isso `[m](javascript:alert(1))` casa so
// ate `alert(1` e deixa um `)` orfao na tela. O href ja seria recusado; o que se
// conserta aqui e o lixo visivel.
const RX_LINK = /\[([^\]]*)\]\(([^()\s]*(?:\([^()]*\)[^()\s]*)*)\)/g;

/* Inline em UMA passada, com o codigo tokenizado ANTES de tudo. Sem isso,
   `` `relacoes.apoia: [[x]]` `` vira link dentro de bloco de codigo — e o acervo
   e cheio de exemplo de sintaxe dentro de crase. */
function renderizarInline(texto, opcoes = {}) {
  const guardados = [];
  const guardar = (html) => `\u0000${guardados.push(html) - 1}\u0000`;

  let s = String(texto == null ? "" : texto);

  // 1. codigo inline e math: saem da circulacao antes de qualquer outra regra
  s = s.replace(/`([^`]+)`/g, (_, cod) => guardar(`<code>${escapar(cod)}</code>`));
  s = s.replace(/\$\$([^$]+)\$\$|\$([^$\n]+)\$/g, (todo) =>
    guardar(`<code class="math">${escapar(todo)}</code>`));

  // 2. wikilink: o rotulo e o alias depois de `|`, senao o basename sem .md
  s = s.replace(RX_WIKILINK, (todo, alvo, ancora, alias) => {
    const bruto = (alvo || "").trim();
    const rotulo = alias ? alias.trim()
      : (bruto ? bruto.split("/").pop().replace(/\.md$/, "") : (ancora || todo));
    const r = opcoes.resolverLink
      ? opcoes.resolverLink(bruto, ancora ? String(ancora) : null)
      : { resolvido: false, motivo: "SEM_RESOLVEDOR" };
    if (!r || !r.resolvido) {
      // Link quebrado NUNCA sai como link que funciona. Vira marca com o motivo.
      return guardar(
        `<span class="link-quebrado" title="${escapar((r && r.motivo) || "nao resolvido")}"
          >${escapar(rotulo)}</span>`.replace(/\s*\n\s*/g, " "));
    }
    return guardar(`<a class="wiki" href="${escapar(r.href)}">${escapar(rotulo)}</a>`);
  });

  // 3. link comum, com filtro de esquema
  s = s.replace(RX_LINK, (todo, rotulo, url) => {
    const href = hrefSeguro(url);
    if (!href) return guardar(`<span class="link-recusado" title="esquema nao permitido"
      >${escapar(rotulo)}</span>`.replace(/\s*\n\s*/g, " "));
    return guardar(`<a href="${escapar(href)}">${escapar(rotulo)}</a>`);
  });

  // 4. o resto do texto e escapado, e so entao ganha negrito e tachado
  s = escapar(s)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/~~([^~]+)~~/g, "<del>$1</del>");

  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => guardados[Number(i)]);
}

const RX_BLOCK_ID = /^\^([A-Za-z][\w.-]*)\s*$/;
const RX_CALLOUT = /^>\s*\[!([a-zA-Z-]+)\]\s*(.*)$/;

/* Renderiza o corpo. Maquina de estados por bloco, sem AST: a gramatica acima
   nao pede uma, e uma teria de ser mantida. */
function renderizar(corpo, opcoes = {}) {
  const linhas = String(corpo == null ? "" : corpo).split(/\r?\n/);
  const base = Number(opcoes.nivelBaseHeading || 2);
  const out = [];
  const avisos = [];
  const ancoras = [];
  let i = 0;

  const paragrafo = [];
  const fecharParagrafo = () => {
    if (!paragrafo.length) return;
    out.push(`<p>${renderizarInline(paragrafo.join(" "), opcoes)}</p>`);
    paragrafo.length = 0;
  };

  while (i < linhas.length) {
    const linha = linhas[i];

    // fence — o conteudo sai verbatim, sem nenhuma regra inline
    const fence = linha.match(/^\s*```+\s*([\w-]*)\s*$/);
    if (fence) {
      fecharParagrafo();
      const lingua = fence[1] || "";
      const dentro = [];
      i++;
      while (i < linhas.length && !/^\s*```+\s*$/.test(linhas[i])) dentro.push(linhas[i++]);
      if (i >= linhas.length) avisos.push("fence de codigo aberto ate o fim do arquivo");
      i++;
      const cls = lingua ? ` class="lang-${escapar(lingua)}"` : "";
      out.push(`<pre${cls}><code>${escapar(dentro.join("\n"))}</code></pre>`);
      continue;
    }

    // comentario HTML: 6% dos documentos, e quase sempre a instrucao do template.
    // Guardado num <details> em vez de descartado — e informacao sobre o campo.
    if (/^\s*<!--/.test(linha)) {
      fecharParagrafo();
      const dentro = [];
      let l = linha;
      while (i < linhas.length && !/-->/.test(l)) { dentro.push(l); l = linhas[++i]; }
      if (i < linhas.length) dentro.push(l);
      i++;
      const texto = dentro.join("\n").replace(/^\s*<!--/, "").replace(/-->\s*$/, "").trim();
      out.push(opcoes.mostrarComentarios
        ? `<div class="comentario">${escapar(texto)}</div>`
        : `<details class="comentario"><summary>comentário do modelo</summary><pre>${escapar(texto)}</pre></details>`);
      continue;
    }

    // tabela GFM — 52% dos documentos, a construcao mais frequente depois de heading
    if (/^\s*\|/.test(linha) && i + 1 < linhas.length && /^\s*\|?[\s:|-]+\|[\s:|-]*$/.test(linhas[i + 1])) {
      fecharParagrafo();
      const cab = celulas(linha);
      i += 2;
      const corpoTab = [];
      while (i < linhas.length && /^\s*\|/.test(linhas[i])) corpoTab.push(celulas(linhas[i++]));
      out.push(
        `<div class="tabela"><table><thead><tr>` +
        cab.map((c) => `<th>${renderizarInline(c, opcoes)}</th>`).join("") +
        `</tr></thead><tbody>` +
        corpoTab.map((r) => `<tr>${r.map((c) => `<td>${renderizarInline(c, opcoes)}</td>`).join("")}</tr>`).join("") +
        `</tbody></table></div>`);
      continue;
    }

    const heading = linha.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      fecharParagrafo();
      const n = Math.min(6, base + heading[1].length - 1);
      out.push(`<h${n}>${renderizarInline(heading[2], opcoes)}</h${n}>`);
      i++;
      continue;
    }

    if (/^\s*(---+|\*\*\*+|___+)\s*$/.test(linha)) {
      fecharParagrafo();
      out.push("<hr>");
      i++;
      continue;
    }

    // block id numa linha propria: nao e texto, e o alvo dos 744 wikilinks com ancora
    const bid = linha.trim().match(RX_BLOCK_ID);
    if (bid) {
      fecharParagrafo();
      ancoras.push(bid[1]);
      out.push(`<a id="${escapar(bid[1])}" class="ancora"></a>`);
      i++;
      continue;
    }

    // blockquote e callout
    if (/^\s*>/.test(linha)) {
      fecharParagrafo();
      const dentro = [];
      let tipo = null;
      while (i < linhas.length && /^\s*>/.test(linhas[i])) {
        const c = linhas[i].match(RX_CALLOUT);
        if (c && tipo === null) { tipo = c[1].toLowerCase(); if (c[2]) dentro.push(c[2]); }
        else dentro.push(linhas[i].replace(/^\s*>\s?/, ""));
        i++;
      }
      const cls = tipo ? ` class="callout callout-${escapar(tipo)}"` : "";
      const rot = tipo ? `<div class="callout-tipo">${escapar(tipo)}</div>` : "";
      out.push(`<blockquote${cls}>${rot}<p>${renderizarInline(dentro.join(" "), opcoes)}</p></blockquote>`);
      continue;
    }

    // listas — um nivel so; aninhamento aparece em 1,6% e nao paga a maquinaria
    const item = linha.match(/^\s*([-*+]|\d+[.)])\s+(.*)$/);
    if (item) {
      fecharParagrafo();
      const ordenada = /\d/.test(item[1]);
      const itens = [];
      while (i < linhas.length) {
        const m = linhas[i].match(/^\s*([-*+]|\d+[.)])\s+(.*)$/);
        if (!m || /\d/.test(m[1]) !== ordenada) break;
        itens.push(m[2]);
        i++;
      }
      const tag = ordenada ? "ol" : "ul";
      out.push(`<${tag}>${itens.map((t) => `<li>${renderizarInline(t, opcoes)}</li>`).join("")}</${tag}>`);
      continue;
    }

    // codigo indentado por 4 espacos
    if (/^ {4}\S/.test(linha)) {
      fecharParagrafo();
      const dentro = [];
      while (i < linhas.length && (/^ {4}/.test(linhas[i]) || linhas[i].trim() === "")) {
        dentro.push(linhas[i].replace(/^ {4}/, ""));
        i++;
      }
      while (dentro.length && dentro[dentro.length - 1].trim() === "") dentro.pop();
      out.push(`<pre><code>${escapar(dentro.join("\n"))}</code></pre>`);
      continue;
    }

    if (linha.trim() === "") { fecharParagrafo(); i++; continue; }

    paragrafo.push(linha.trim());
    i++;
  }
  fecharParagrafo();

  return { html: out.join("\n"), avisos, ancoras };
}

module.exports = { renderizar, renderizarInline, escapar, hrefSeguro, celulas };
