// research-meta
// id: research.ferramentas.painel.publico.formato
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-26
// atualizado_em: 2026-09-07
//
// Utilidades de apresentacao compartilhadas pelas telas do painel: escape, tempo relativo,
// numero e o pedaco de HTML que toda coluna e toda tabela repete.
//
// IIFE, como todo arquivo de `publico/`, e a razao e um defeito medido em 2026-08-26: dois
// `<script>` classicos COMPARTILHAM o escopo global lexical, entao `const escapar` em dois
// arquivos da `SyntaxError: Identifier 'escapar' has already been declared`. O erro e de PARSE
// e acontece ANTES de qualquer linha rodar — o arquivo inteiro nao e avaliado, a pagina para, e
// NADA aparece no console. A superficie publica deste arquivo e uma so: `window.PainelFormato`.
(function () {
  "use strict";

  // ESPELHO de `painel/markdown.js`: mesmas quatro trocas, na mesma ordem. A duplicacao existe
  // porque `markdown.js` e CommonJS e isto roda no navegador sem bundler — importar traria a
  // primeira dependencia do projeto. Obrigatoria e nao decorativa: medido em 2026-08-26, 123
  // valores de frontmatter deste acervo contem `<` ou `>`, e nenhum passa pelo renderizador.
  function escapar(texto) {
    return String(texto == null ? "" : texto)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Tempo relativo, e nao a data ISO crua. O painel responde "onde as coisas estao paradas", e
  // `2026-08-12T13:55:36.778Z` obriga quem le a fazer a subtracao de cabeca a cada cartao.
  // A data exata continua no `title` do elemento — nada e perdido, so movido para o hover.
  function desde(iso) {
    if (!iso) return "—";
    var ms = Date.parse(iso);
    if (!isFinite(ms)) return String(iso);
    var seg = Math.max(0, Math.round((Date.now() - ms) / 1000));
    if (seg < 90) return seg + " s";
    var min = Math.round(seg / 60);
    if (min < 90) return min + " min";
    var hor = Math.round(min / 60);
    if (hor < 48) return hor + " h";
    var dia = Math.round(hor / 24);
    if (dia < 60) return dia + " d";
    return Math.round(dia / 30) + " mes";
  }

  // Quao velho e velho. Vira classe CSS: o cartao parado ha meses tem de saltar sem que quem
  // le precise comparar 117 datas. Os cortes sao de leitura operacional, nao estatisticos.
  function idade(iso) {
    var ms = Date.parse(iso || "");
    if (!isFinite(ms)) return "";
    var dias = (Date.now() - ms) / 86400000;
    if (dias >= 30) return " e-parado";
    if (dias >= 7) return " e-morno";
    return "";
  }

  function numero(valor) {
    return String(valor == null ? 0 : valor);
  }

  // Todo id de tarefa, OP, lab, revisao ou item de zeladoria e LINK para o documento dele. E a
  // ponte entre o quadro e a visao Documento, que continua sendo a camada de fundo do painel.
  function linkDocumento(caminho, rotulo, classe) {
    if (!caminho) return '<span class="' + escapar(classe || "") + '">' + escapar(rotulo) + "</span>";
    return '<a class="' + escapar(classe || "") + '" href="#/documento/' + escapar(caminho) + '">' +
      escapar(rotulo) + "</a>";
  }

  // Uma consulta de hash (`#/tarefas?status=bloqueada`) montada a partir de um objeto, pulando
  // o campo vazio. Sem o pulo, `#/tarefas?status=&papel=` viraria filtro por string vazia, que
  // nao casa com nada e devolve lista vazia parecendo defeito do painel.
  function consulta(rota, campos) {
    var partes = [];
    var chaves = Object.keys(campos || {});
    for (var i = 0; i < chaves.length; i += 1) {
      var valor = campos[chaves[i]];
      if (valor === null || valor === undefined || valor === "") continue;
      partes.push(encodeURIComponent(chaves[i]) + "=" + encodeURIComponent(valor));
    }
    return "#/" + rota + (partes.length ? "?" + partes.join("&") : "");
  }

  // Cor SEMANTICA e nao enfeite: o estado decide a faixa, e a faixa decide a cor. Uma unica
  // funcao para as cinco filas, para que `aberta` de oportunidade e `aberta` de lab nao fiquem
  // de cores diferentes na mesma tela.
  var FAIXA = {
    // fila viva
    criada: "fila", contexto_pendente: "fila", montando_contexto: "fila", contexto_pronto: "fila",
    reivindicada: "fila", executando: "fila", resultado_entregue: "fila", em_revisao: "fila",
    em_conformidade: "fila", aberta: "fila", aceita: "fila", em_tarefa: "fila", em_curso: "fila",
    // saida boa
    concluida: "bom", encerrada: "bom", resolvida: "bom", promovida: "bom",
    confirmado_no_escopo: "bom",
    // saida ruim
    falhou: "ruim", bloqueante: "ruim", retratado: "ruim",
    // lateral / parado
    //
    // `sem_desfecho` (DEC-006, T-170) e lateral e nao "fila": o item saiu da fila — a triagem
    // do planejador recusa tudo que nao e `aberta` nem `aceita` — e o que vem depois e decisao
    // de alguem (refazer, encerrar, recusar). E nao e "bom": `encerrada` e verde porque algo a
    // resolveu, e aqui nada resolveu. Sem esta linha o estado cairia em `neutro`, que a folha
    // chama de "sem estado conhecido" — e ele e conhecido.
    bloqueada: "lateral", devolvida: "lateral", suspensa: "lateral", recusada: "lateral",
    sem_desfecho: "lateral", cancelada: "lateral", maior: "lateral",
  };

  function faixaDe(estado) {
    return FAIXA[String(estado)] || "neutro";
  }

  // Le `#/rota?a=1&b=2` sem `new URL`: a hash nao e uma URL, e montar uma so para ler dois
  // campos obriga a inventar uma base. `URLSearchParams` sozinho ja resolve o resto.
  function lerHash(hash) {
    var bruto = String(hash || "").replace(/^#\/?/, "");
    var corte = bruto.indexOf("?");
    var rota = corte === -1 ? bruto : bruto.slice(0, corte);
    var busca = corte === -1 ? "" : bruto.slice(corte + 1);
    return { rota: rota, params: new URLSearchParams(busca) };
  }

  // O ESQUELETO DE CARGA. "carregando…" seco troca uma tela vazia por outra e deixa a pagina
  // PULAR quando a resposta chega: medido em 2026-08-31 no acervo vivo, o indice percorre
  // 3.049 documentos em 336 ms e nesse intervalo a home era UMA linha de texto que virava mais
  // de mil pixels de altura de uma vez — a barra de rolagem aparecia junto e deslocava a faixa
  // inteira para a esquerda. Aqui a forma que vai chegar ja ocupa o lugar dela.
  //
  // Os blocos sao ESTATICOS. Brilho que corre custa um repaint por quadro e nao informa nada;
  // o que informa e a forma estar no lugar certo. E eles sao mudos para leitor de tela, entao
  // a frase continua existindo em `.so-leitor` — esconder a apresentacao e legitimo, deixar
  // quem nao ve a tela sem saber que ha carga em curso nao seria.
  function repetir(html, vezes) {
    var saida = "";
    for (var i = 0; i < vezes; i += 1) saida += html;
    return saida;
  }

  var BLOCO = '<span class="esq-bloco"></span>';

  var FORMAS = {
    // As medidas saem da home real: 14 degraus na faixa, 9 colunas com item, ~4 cartoes
    // visiveis antes do corte de 32rem de altura.
    quadro: function () {
      return '<div class="esq-faixa">' + repetir(BLOCO, 14) + "</div>" +
        '<div class="esq-colunas">' +
          repetir('<div class="esq-coluna">' + repetir(BLOCO, 5) + "</div>", 9) +
        "</div>";
    },
    // Barra de filtros mais a regiao de linhas: e o que toda lista devolve.
    tabela: function () {
      return '<div class="esq-bloco esq-barra"></div>' +
        '<div class="esq-linhas">' + repetir(BLOCO, 16) + "</div>";
    },
    documento: function () {
      return '<div class="esq-bloco esq-barra"></div>' +
        '<div class="esq-linhas">' + repetir(BLOCO, 12) + "</div>";
    },
  };

  function esqueleto(forma, aviso) {
    var monta = FORMAS[forma] || FORMAS.tabela;
    return '<div class="esqueleto" aria-hidden="true">' + monta() + "</div>" +
      '<p class="so-leitor" role="status">' + escapar(aviso || "carregando") + "</p>";
  }

  window.PainelFormato = {
    consulta: consulta,
    desde: desde,
    escapar: escapar,
    esqueleto: esqueleto,
    faixaDe: faixaDe,
    idade: idade,
    lerHash: lerHash,
    linkDocumento: linkDocumento,
    numero: numero,
  };
})();
