// research-meta
// id: research.ferramentas.painel.atividade
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-26
// atualizado_em: 2026-08-27
//
// O FEED DE ATIVIDADE, montado sobre dois ledgers que o acervo JA MANTEM. Nada de estrutura
// nova: o repositorio ja registra atividade em dois lugares append-only, e ninguem os le junto.
//
//   eventos/*.md   1.342 arquivos. A AUTORIDADE do fluxo (`tarefa.schema.md:84` diz que
//                  `tarefa.md` e projecao e o evento e a fonte). Traz `ocorrido_em`,
//                  `tipo_evento`, `tarefa_id`, `estado_anterior`, `estado_destino`, `ator` e
//                  `motivo`. Custo ZERO: o frontmatter ja esta no indice do painel.
//   *.log.md       1.353 arquivos, 2.990 entradas. O ledger de MUDANCA DE ARQUIVO, com
//                  `data | papel | origem | tipo_mudanca | motivo | digest_depois`. Medido:
//                  471 ms para ler os 1.353 inteiros, zero erro de parse.
//
// As duas fontes respondem perguntas diferentes e por isso vem juntas: o evento diz "a tarefa
// T-107 mudou de estado e por que", o historico diz "este documento mudou e por que". Quem
// olha atividade quer as duas na mesma linha do tempo.
//
// UMA HONESTIDADE DE GRANULARIDADE, e ela aparece na tela: evento carrega instante ISO
// completo; entrada de historico carrega so a DATA (`historico.schema.md:36`). Ordenar as duas
// juntas poe a entrada de historico no comeco do dia dela. O campo `precisao` sai no item para
// que a interface possa dizer isso, em vez de fingir um relogio que o dado nao tem.
//
// Medido em 2026-08-15 e ainda visivel no acervo: 48 arquivos de historico carregam a string
// literal `undefined` na coluna de data (OP-069, OP-084). Esses itens entram com
// `data: null` e `precisao: "sem-data"` — some-los seria esconder que o ledger tem buraco.

"use strict";

const fs = require("node:fs");
const path = require("node:path");

const indice = require("./indice.js");
const historico = require("../historico.js");
const metadata = require("../metadata.js");

const RX_ISO = /^\d{4}-\d{2}-\d{2}/;

function barras(p) {
  return String(p).split(path.sep).join("/");
}

// `T-107` a partir de `research/tarefas/T-107/eventos/000009-....md`, e o `.md` alvo de um
// `.log.md`. Nenhuma das duas precisa abrir arquivo: o caminho ja diz.
function tarefaDoCaminho(rel) {
  const m = /research\/tarefas\/(T-\d+)\//.exec(rel);
  return m ? m[1] : null;
}

function eventos() {
  const saida = [];
  const lista = indice.porTipo("operacao.evento");
  for (let i = 0; i < lista.length; i += 1) {
    const e = lista[i];
    const m = e.metadata || {};
    const quando = m.ocorrido_em || m.criado_em || null;
    saida.push({
      fonte: "evento",
      data: quando,
      precisao: quando ? "instante" : "sem-data",
      tipo: m.tipo_evento || "evento",
      alvo: m.tarefa_id || tarefaDoCaminho(e.caminho),
      caminho: e.caminho,
      // `ator` NAO esta no schema do evento e mesmo assim e o que permite ler a linha do
      // tempo por pessoa. Ausente vira null e a interface diz "nao declarado".
      quem: m.ator || m.gerado_por || null,
      de: m.estado_anterior || null,
      para: m.estado_destino || null,
      motivo: m.motivo || "",
      sequencia: typeof m.sequencia === "number" ? m.sequencia : null,
      digest: m.hash ? String(m.hash).slice(0, 12) : null
    });
  }
  return saida;
}

// CACHE DE LEDGER POR ARQUIVO, invalidado por `mtimeMs` + `size` — a mesma chave que
// `indice.js` usa para o resto do acervo, e pela mesma razao: `mtimeMs` sozinho perde a
// escrita que cai dentro da resolucao do relogio, e `size` sozinho perde a troca de mesmo
// tamanho.
//
// Medido 2026-09-01 sobre o acervo vivo, decompondo os 619 ms de `construir()`:
//   varrer a arvore ............  93 ms   (4.697 .md, dos quais 1.458 .log.md)
//   ler e parsear os .log.md ... 249 ms   (4.259 entradas)
//   statSync nos mesmos ........  27 ms
//   eventos() ..................   1 ms   (le do indice, ja parseado)
// Entre duas geracoes muda um punhado de arquivos — o autocommit toca poucos por minuto — e
// mesmo assim os 1.458 eram relidos inteiros. Trocar 249 ms de leitura por 27 ms de stat e o
// unico corte grande que existe aqui sem mudar onde o dado mora.
//
// O que NAO foi feito, de propositio: derivar isto do `observador.js`. Ele ja sabe o que mudou,
// mas amarrar o feed ao observador faria a atividade depender de o watcher estar de pe, e a
// reconstrucao sob demanda deixaria de ser correta sozinha. `statSync` e barato o bastante.
//
// A chave e o caminho ABSOLUTO, e nao o relativo que o item carrega. Duas raizes diferentes
// produzem o MESMO relativo — `research/MANIFESTO.log.md` numa raiz temporaria de teste e na
// raiz real sao a mesma string — e o cache serviria as entradas de uma como se fossem da
// outra. Mesmo motivo pelo qual o memo de `quadro.js` compara `base` antes de reusar.
const cacheLedger = new Map();

function historicos(raiz) {
  const saida = [];
  const arquivos = metadata
    .listMarkdownFiles(path.join(raiz, "research"), { exclude: ["bundle", "lease", "outbox", "projecoes"] })
    .filter(function (p) { return /\.log\.md$/.test(p); });

  const vistos = new Set();

  for (let i = 0; i < arquivos.length; i += 1) {
    const abs = arquivos[i];
    const rel = barras(path.relative(raiz, abs));
    vistos.add(abs);

    // O arquivo pode ter sumido entre a varredura e agora — o acervo e escrito enquanto e
    // lido. Sumico nao e defeito do ledger: e ausencia, e ausencia nao vira item.
    let st = null;
    try {
      st = fs.statSync(abs);
    } catch (erro) {
      cacheLedger.delete(abs);
      continue;
    }

    const guardado = cacheLedger.get(abs);
    if (guardado && guardado.mtimeMs === st.mtimeMs && guardado.size === st.size) {
      // Empurrados POR REFERENCIA. Verificado: nada a jusante muta item — `filtrar` e `contar`
      // so leem, `pagina` fatia, e `ordenar` ordena o array novo desta passada, nao os de
      // dentro do cache. Copiar 4.259 objetos por reconstrucao desfaria metade do ganho.
      for (let k = 0; k < guardado.itens.length; k += 1) saida.push(guardado.itens[k]);
      continue;
    }

    const doArquivo = [];
    let linhas = [];
    try {
      linhas = historico.readEntries(abs) || [];
    } catch (erro) {
      // Ledger ilegivel entra como UM item de defeito, e nao como silencio. Um feed que
      // engole o arquivo quebrado faz o buraco parecer ausencia de atividade. E o item de
      // defeito TAMBEM e guardado: sem isso, o unico arquivo quebrado do acervo seria o unico
      // relido a cada geracao, para sempre.
      doArquivo.push({
        fonte: "historico", data: null, precisao: "sem-data", tipo: "ledger-ilegivel",
        alvo: rel.replace(/\.log\.md$/, ".md"), caminho: rel, quem: null,
        de: null, para: null, motivo: String(erro.message || erro), sequencia: null, digest: null
      });
      cacheLedger.set(abs, { mtimeMs: st.mtimeMs, size: st.size, itens: doArquivo });
      for (let k = 0; k < doArquivo.length; k += 1) saida.push(doArquivo[k]);
      continue;
    }

    const alvo = rel.replace(/\.log\.md$/, ".md");
    for (let j = 0; j < linhas.length; j += 1) {
      const c = linhas[j];
      const data = RX_ISO.test(String(c[1] || "")) ? String(c[1]).slice(0, 10) : null;
      doArquivo.push({
        fonte: "historico",
        data: data,
        precisao: data ? "dia" : "sem-data",
        tipo: c[4] || "mudanca",
        alvo: alvo,
        caminho: rel,
        quem: c[2] || null,
        de: null,
        para: null,
        motivo: c[5] || "",
        sequencia: Number(c[0]) || null,
        digest: c[6] || null
      });
    }
    cacheLedger.set(abs, { mtimeMs: st.mtimeMs, size: st.size, itens: doArquivo });
    for (let k = 0; k < doArquivo.length; k += 1) saida.push(doArquivo[k]);
  }

  // Despejo do que sumiu. Sem isto o Map so cresce, e num processo que fica de pe por dias
  // ele viraria uma segunda copia do acervo — inclusive dos arquivos ja apagados.
  //
  // Num processo com DUAS raizes — a suite, que alterna raizes temporarias — isto despeja a
  // raiz que nao foi varrida nesta passada. E perda de cache, nunca dado errado: a chave
  // absoluta ja garante que nenhuma raiz le a entrada da outra. O servidor tem uma raiz so.
  if (cacheLedger.size > vistos.size) {
    for (const chave of [...cacheLedger.keys()]) if (!vistos.has(chave)) cacheLedger.delete(chave);
  }
  return saida;
}

// Item sem data vai para o FIM, nao para o comeco: ele nao e o mais novo, e desconhecido.
function ordenar(itens) {
  return itens.sort(function (a, b) {
    if (!a.data && !b.data) return 0;
    if (!a.data) return 1;
    if (!b.data) return -1;
    if (a.data === b.data) return (b.sequencia || 0) - (a.sequencia || 0);
    return a.data < b.data ? 1 : -1;
  });
}

let memo = null;

// A chave da reconstrucao de fundo em voo, ou null — mesma guarda de `quadro.js`: uma
// reconstrucao por vez, senao cada F5 durante a leitura dos 1.353 `.log.md` enfileira outra.
let renovacao = null;

function construir(raiz) {
  const t0 = Date.now();
  const geracao = indice.geracao();
  const itens = ordenar(eventos().concat(historicos(raiz)));
  return { raiz: raiz, geracao: geracao, itens: itens, ms: Date.now() - t0 };
}

// Stale-while-revalidate, como o memo de `quadro.js` (decisao 5 de la). Medido em 2026-08-27:
// a chamada quente responde em 5 ms, mas a primeira apos a geracao subir pagava 520 ms — e o
// autocommit sobe a geracao a cada minuto. O memo velho sai ja, rotulado por `renovando` em
// `pagina`, e a releitura dos ledgers roda em `setImmediate`, uma por vez.
function montar(opcoes) {
  const o = opcoes || {};
  const raiz = o.raiz || indice.raiz();
  const geracao = indice.geracao();
  if (memo && memo.raiz === raiz && memo.geracao === geracao) return memo;
  if (!memo || memo.raiz !== raiz) {
    // Sem dado velho DESTA raiz nao ha o que servir no lugar: constroi na frente do pedido.
    memo = construir(raiz);
    return memo;
  }
  const chave = raiz + "|" + geracao;
  if (renovacao !== chave) {
    renovacao = chave;
    setImmediate(function () {
      try {
        // O indice e singleton e a suite o reaponta entre testes; reconstruir com o indice
        // apontado para outra raiz misturaria duas arvores no mesmo memo.
        if (indice.raiz() !== raiz) return;
        memo = construir(raiz);
      } finally {
        renovacao = null;
      }
    });
  }
  return memo;
}

function filtrar(itens, f) {
  return itens.filter(function (i) {
    if (f.fonte && i.fonte !== f.fonte) return false;
    if (f.quem && String(i.quem || "") !== f.quem) return false;
    if (f.tipo && String(i.tipo || "") !== f.tipo) return false;
    if (f.alvo && String(i.alvo || "").indexOf(f.alvo) === -1) return false;
    if (f.desde && (!i.data || i.data < f.desde)) return false;
    return true;
  });
}

function contar(itens, campo) {
  const c = {};
  for (let i = 0; i < itens.length; i += 1) {
    const k = itens[i][campo] === null || itens[i][campo] === undefined ? "(nao declarado)" : String(itens[i][campo]);
    c[k] = (c[k] || 0) + 1;
  }
  return Object.keys(c)
    .sort(function (a, b) { return c[b] - c[a]; })
    .map(function (k) { return { chave: k, total: c[k] }; });
}

function pagina(opcoes) {
  const o = opcoes || {};
  const base = montar(o);
  const filtrados = filtrar(base.itens, o);
  const limite = Math.min(Math.max(Number(o.limite) || 200, 1), 1000);
  const inicio = Math.max(Number(o.offset) || 0, 0);
  return {
    itens: filtrados.slice(inicio, inicio + limite),
    total: filtrados.length,
    offset: inicio,
    limite: limite,
    ms: base.ms,
    // A geracao do DADO servido, que durante a reconstrucao de fundo e mais velha que a do
    // indice. Servir memo velho sem rotulo seria cache que mente; o par abaixo e o rotulo.
    geracao_dados: base.geracao,
    renovando: base.geracao !== indice.geracao(),
    // As facetas saem do conjunto FILTRADO por fonte apenas, para que escolher um ator nao
    // apague os outros da lista de escolha.
    facetas: {
      fonte: contar(base.itens, "fonte"),
      quem: contar(filtrar(base.itens, { fonte: o.fonte }), "quem").slice(0, 24),
      tipo: contar(filtrar(base.itens, { fonte: o.fonte }), "tipo").slice(0, 24)
    }
  };
}

module.exports = { pagina: pagina, montar: montar, eventos: eventos, historicos: historicos };
