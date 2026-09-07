// research-meta
// id: research.ferramentas.painel.quadro
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-26
// atualizado_em: 2026-09-07
//
// Agregado do PROCESSO para o painel: as filas do repositorio arrumadas em colunas de estado.
// Este arquivo nao le markdown de corpo nem renderiza nada — ele so responde "onde estao as
// coisas paradas", que e a pergunta que a primeira entrega do painel nao respondia.
//
// NAO ESCREVE NADA, como o resto do painel. Nao ha `writeFileSync` aqui.
//
// --- quatro decisoes, todas com medicao de 2026-08-26 nesta arvore ------------------------
//
// 1. A ORDEM das colunas vem de `tarefas.js` (`STATES`, `TERMINAL`, `NEXT`), nao de uma lista
//    escrita aqui. Repetir a lista e o defeito que OP-218 mediu: `planejar.js` e `labs.js`
//    mantinham cada um a sua copia de "estado vivo", os dois esqueceram `devolvida` e ainda
//    divergiram sobre `em_conformidade`. As LATERAIS (`bloqueada`, `devolvida`) sao DERIVADAS
//    — sao as chaves de `NEXT` que nao estao na cadeia linear nem no terminal —, entao um
//    estado lateral novo aparece no painel sozinho, sem ninguem lembrar de o acrescentar.
//
// 2. Tarefa sai de `listTasks`, que REDUZ os eventos; oportunidade, lab e revisao saem do
//    INDICE, que le frontmatter. A assimetria e do dominio e nao de gosto: o estado de uma
//    tarefa e a projecao de um ledger append-only e pode divergir de `tarefa.md` (por isso o
//    item carrega `erro`), enquanto `estado`/`estado_lab`/`severidade` sao campos de
//    frontmatter e ja estao no indice, sem um byte de disco a mais.
//
// 3. `listOpportunities()` e `labs.ler()` NAO sao chamadas aqui, e nao por preguica: as duas
//    calculam a raiz do projeto de `__dirname` e ignoram qualquer raiz recebida. Chamadas de
//    um painel apontado para uma raiz temporaria, elas responderiam sobre a arvore VIVA — a
//    suite passaria lendo 481 oportunidades reais achando que leu as 2 da fixture. O indice e
//    parametrizado por raiz e le o mesmo frontmatter dos mesmos arquivos. `zeladoria.listar`
//    aceita raiz, entao ela e usada direto.
//
// 4. O agregado inteiro e memoizado por `(raiz, geracao)`. Medido: `listTasks` sobre as 117
//    tarefas desta arvore custa 434 ms na primeira chamada e 358 ms nas seguintes — sem memo,
//    cada F5 da home pagaria isso, e a home tem de abrir mostrando o processo. A geracao ja
//    sobe a cada `.md` que muda sob `research/`, inclusive os eventos das tarefas, entao ela e
//    a chave certa: cache que nao expira quando a fonte muda e cache que mente.
//
// 5. O memo e stale-while-revalidate, e nao "expira e reconstroi na frente do pedido". Medido
//    em 2026-08-27 no servidor vivo: a chamada quente responde em 3 ms, mas a PRIMEIRA apos a
//    geracao subir pagava 520-650 ms (2,5 s com cache de SO frio) — e o autocommit do
//    repositorio sobe a geracao a cada minuto, entao o caso "primeira apos a geracao subir"
//    era o caso comum, nao o raro. Agora o dado da geracao anterior sai IMEDIATAMENTE e a
//    reconstrucao roda em `setImmediate`; quem rotula a resposta como velha e a rota, que
//    compara `dados.geracao` com `indice.geracao()` e estampa `renovando:true`. Servir dado
//    velho SEM rotulo seria cache que mente; servir com rotulo e so honestidade barata.
"use strict";

const fs = require("node:fs");
const path = require("node:path");

const indice = require("./indice");
const { ESTADOS_VIVOS, NEXT, STATES, TERMINAL, listTasks } = require("../tarefas");
const { ALLOWED } = require("../validar");
const { listar: listarZeladoria } = require("../zeladoria");

const VIVOS = [...STATES];
const TERMINAIS = [...TERMINAL];
// Derivadas, decisao 1: tudo o que a maquina de transicao conhece e que nao esta na cadeia
// linear nem no terminal. Hoje sao `bloqueada` e `devolvida`.
const LATERAIS = Object.keys(NEXT).filter((estado) => !VIVOS.includes(estado) && !TERMINAIS.includes(estado));
const ORDEM_TAREFA = [...VIVOS, ...LATERAIS, ...TERMINAIS];

// Ordem de leitura, nao alfabetica: e a fila da esquerda para a direita. `aceita` existe no
// schema de `oportunidades.js` e tem zero ocorrencia hoje; fica na lista para nao sumir a
// coluna no dia em que a primeira aparecer.
//
// POSICAO DE `sem_desfecho`, DECIDIDA E NAO HERDADA (T-170, `DEC-006`): quarta, logo depois de
// `em_tarefa` e antes de `recusada`/`encerrada`. Duas razoes, e as duas saem da regra que a
// lista ja segue:
//   1. a ordem e a FILA, e a fila segue a aresta — `sem_desfecho` so e alcancavel a partir de
//      `em_tarefa`, entao le-la logo a direita dela mostra o caminho que o item percorreu;
//   2. a metade esquerda desta lista e "ainda espera alguem" e a direita e "a decisao ja foi
//      tomada". Uma OP `sem_desfecho` NAO teve decisao nenhuma tomada sobre ela — nada a
//      resolveu, ninguem a recusou. Por-la depois de `encerrada` a leria como desfecho, que e
//      exatamente a afirmacao que `DEC-006` recusou ao descartar `encerrada`.
const ORDEM_OPORTUNIDADE = ["aberta", "aceita", "em_tarefa", "sem_desfecho", "recusada", "encerrada"];
const ORDEM_LAB = ["aberta", "em_curso", "suspensa", "encerrada"];
const ORDEM_ZELADORIA = ["aberta", "promovida", "resolvida"];
const ORDEM_SEVERIDADE = ["bloqueante", "maior", "menor"];
const ORDEM_REVISAO = ["aberta", "resolvida"];

// A ordem do rigor e do FORTE para o FRACO: R4 primeiro. `ORDEM_*` alimenta a coluna do
// quadro e o desempate da lista, e para evidencia o leitor procura o topo da escala.
const ORDEM_RIGOR = ["R4", "R3", "R2", "R1", "R0"];

// DERIVADO de `ALLOWED.estado_epistemico`, e nao mais uma lista escrita a mao.
//
// Escrito a mao, era `["confirmado_no_escopo", "retratado"]` — os dois unicos estados que o
// acervo tinha em 2026-09-01. Em 2026-09-07 apareceram 3 dossies `apoiado_parcialmente`, que e
// canonico em `validar.js:44` desde sempre e nunca tinha ocorrido. A coluna nao sumiu, porque
// `colunas()` poe valor desconhecido no fim — mas caiu DEPOIS de `retratado`, e ler a faixa da
// esquerda para a direita passava a sugerir que apoio parcial e pior que retratacao.
//
// A ordem sai do validador; o FILTRO sai do dado. As duas metades tem razao propria:
//   - ordem canonica: `apoiado_parcialmente` (indice 3) vem antes de `confirmado_no_escopo`
//     (4), que vem antes de `retratado` (8). Estado novo entra no lugar certo sozinho.
//   - so o que tem conteudo: servir as 10 faixas daria 7 colunas vazias, e coluna vazia
//     empurra para fora da tela as que tem numero. Foi por isso que a lista era subconjunto.
function ordemEpistemica(itens) {
  const presentes = new Set(itens.map((e) => e.estado_epistemico));
  return [...ALLOWED.estado_epistemico].filter((estado) => presentes.has(estado));
}

const SEM_ESTADO = "(sem estado)";

// Quantos itens cada coluna que NAO e de tarefa leva na home. As 481 oportunidades inteiras
// no payload da home seriam ~300 KB por F5 para mostrar cartao que ninguem le sem rolar; a
// coluna leva a CONTAGEM (que e o dado) e uma amostra, e declara `truncado` quando cortou.
// Tarefa nao e truncada: o quadro de tarefas E a tela, e 117 cartoes cabem.
const AMOSTRA = 12;

const memo = { base: null, geracao: null, dados: null };

// A chave da reconstrucao de fundo em voo, ou null. E UMA promessa de trabalho por vez: sem
// esta guarda, tres F5 durante a mesma reconstrucao agendariam tres `listTasks` de 500 ms em
// fila, e o terceiro terminaria depois de a geracao ja ter subido de novo.
let renovacao = null;

function posix(valor) {
  return String(valor).replace(/\\/g, "/");
}

// Titulo de documento deste acervo mora no H1, nao no frontmatter: medido em 2026-08-26, 0 das
// 481 oportunidades tem `titulo` no YAML, e as 481 tem `# OP-NNN — <titulo>` na primeira linha
// do corpo. O corpo nao entra no indice de proposito (dezenas de MB), entao a leitura e aqui,
// por arquivo, com cache por `mtimeMs`+`size` — o mesmo par que `indice.invalidar` usa para
// decidir reparse. Medido: os 481 H1 saem em 22 ms, e so na primeira montagem apos a mudanca.
const cacheTitulo = new Map();

function tituloDe(raiz, caminhoRelativo, id) {
  const rel = posix(caminhoRelativo);
  const absoluto = path.join(raiz, rel);
  let st;
  try { st = fs.statSync(absoluto); } catch { return null; }
  const guardado = cacheTitulo.get(absoluto);
  if (guardado && guardado.mtimeMs === st.mtimeMs && guardado.size === st.size) return guardado.titulo;

  let bruto = "";
  try { bruto = fs.readFileSync(absoluto, "utf8"); } catch { return null; }
  const linha = bruto.match(/^#[ \t]+(.+?)[ \t]*$/m);
  let titulo = linha ? linha[1] : null;
  // `# OP-001 — aliases-legado ...` repete o id que a coluna ja mostra ao lado. Cortar o
  // prefixo so quando ele E o id evita comer um titulo que por acaso comece com travessao.
  if (titulo && id) {
    const separado = titulo.match(/^(\S+)\s+[—–-]\s+(.+)$/);
    if (separado && separado[1] === String(id)) titulo = separado[2];
  }
  cacheTitulo.set(absoluto, { mtimeMs: st.mtimeMs, size: st.size, titulo });
  return titulo;
}

function texto(valor) {
  if (valor === undefined || valor === null || valor === "") return null;
  return String(valor);
}

// Coluna com contagem SEMPRE presente, inclusive a de contagem zero que esta na ordem
// declarada. Coluna que some quando esvazia faz o quadro mudar de forma a cada F5, e quem le
// perde a referencia de onde a fila estava — o vazio e informacao.
function colunas(itens, campo, ordem, opcoes = {}) {
  const limite = opcoes.limite === undefined ? AMOSTRA : opcoes.limite;
  const balde = new Map();
  for (const estado of ordem) balde.set(estado, []);
  for (const item of itens) {
    const chave = texto(item[campo]) || SEM_ESTADO;
    if (!balde.has(chave)) balde.set(chave, []);
    balde.get(chave).push(item);
  }
  const saida = [];
  for (const [estado, lista] of balde) {
    const cortada = limite === null ? lista : lista.slice(0, limite);
    saida.push({
      estado,
      total: lista.length,
      truncado: cortada.length < lista.length,
      itens: cortada,
      ...(opcoes.faixa ? { faixa: opcoes.faixa(estado) } : {}),
    });
  }
  return saida;
}

function faixaDeTarefa(estado) {
  if (TERMINAIS.includes(estado)) return "terminal";
  if (LATERAIS.includes(estado)) return "lateral";
  if (VIVOS.includes(estado)) return "vivo";
  return "desconhecido";
}

function lerTarefas(raiz) {
  const base = path.join(raiz, "research", "tarefas");
  return listTasks(base).map((t) => ({
    id: t.id,
    // `titulo` de tarefa ja vem de `listTasks` (ele le o H1 de `tarefa.md`). O `||` cobre o
    // item degradado: quando `readTask` lanca, `listTasks` devolve `{id, status:null, erro}` e
    // mais nada — e o painel tem de MOSTRAR essa tarefa, nao a esconder.
    titulo: texto(t.titulo) || t.id,
    status: texto(t.status) || SEM_ESTADO,
    papel: texto(t.papel),
    lab: texto(t.lab),
    classe: texto(t.classe),
    prioridade: t.prioridade === undefined || t.prioridade === null || Number.isNaN(t.prioridade) ? null : Number(t.prioridade),
    // BOOLEANO, e nao o texto. Medido nesta arvore: o `criterio_de_morte` de T-049 tem 470
    // caracteres, e nenhuma coluna do painel o mostra — carregar 117 blocos desses no payload
    // da home seria peso puro. Quem quer o texto abre o documento da tarefa, que e um clique.
    tem_criterio_de_morte: Boolean(texto(t.criterio_de_morte)),
    eventos: Number(t.eventos || 0),
    atualizado_em: texto(t.atualizado_em),
    lease: t.lease ? { owner: texto(t.lease.owner), expira_em: texto(t.lease.expira_em) } : null,
    caminho: `research/tarefas/${t.id}/tarefa.md`,
    // A projecao `tarefa.md` divergindo dos eventos vira CAMPO, e nao excecao que derruba a
    // rota. Uma tarefa ilegivel em 117 nao pode apagar as outras 116 da tela: e a mesma licao
    // de OP-197, onde uma excecao de `parseMarkdownFile` abortou um build inteiro em vez de
    // virar uma referencia nao resolvida.
    erro: texto(t.erro),
  }));
}

function lerOportunidades(raiz) {
  return indice.porTipo("investigacao.oportunidade").map((e) => {
    const m = e.metadata || {};
    return {
      id: texto(m.id) || e.caminho.split("/").pop(),
      titulo: tituloDe(raiz, e.caminho, m.id) || texto(m.id) || e.caminho,
      tipo: texto(m.tipo) || SEM_ESTADO,
      estado: texto(m.estado) || SEM_ESTADO,
      classe_defeito: texto(m.classe_defeito) || texto(m.classe),
      papel_alvo: texto(m.papel_alvo) || texto(m.papel),
      destino: texto(m.destino),
      origem: texto(m.origem),
      medido_em: texto(m.medido_em),
      criado_em: texto(m.criado_em),
      atualizado_em: texto(m.atualizado_em),
      caminho: e.caminho,
      erro: texto(e.erro),
    };
  }).sort((a, b) => String(a.id).localeCompare(String(b.id)));
}

function lerLabs(raiz, tarefas) {
  const vivasPorLab = new Map();
  const totalPorLab = new Map();
  for (const t of tarefas) {
    if (!t.lab) continue;
    totalPorLab.set(t.lab, (totalPorLab.get(t.lab) || 0) + 1);
    if (ESTADOS_VIVOS.has(t.status)) vivasPorLab.set(t.lab, (vivasPorLab.get(t.lab) || 0) + 1);
  }
  return indice.porTipo("investigacao.lab").map((e) => {
    const m = e.metadata || {};
    const id = texto(m.id) || e.caminho;
    return {
      id,
      titulo: tituloDe(raiz, e.caminho, m.id) || id,
      estado_lab: texto(m.estado_lab) || SEM_ESTADO,
      desfecho: texto(m.desfecho),
      origem_legada: texto(m.origem_legada),
      slug: e.caminho.split("/").slice(-2, -1)[0] || null,
      // Lab aberto com ZERO tarefa viva e o gatilho do diretor (`labs.semTarefaViva`): nao ha
      // o que executar ali e alguem precisa decidir o que vem em seguida. O painel mostra o
      // numero em vez de esconder a pergunta atras de um comando de terminal.
      tarefas_vivas: vivasPorLab.get(id) || 0,
      tarefas_total: totalPorLab.get(id) || 0,
      caminho: e.caminho,
      erro: texto(e.erro),
    };
  }).sort((a, b) => String(a.id).localeCompare(String(b.id)));
}

// AS EVIDENCIAS (Q3 do FLUXO.md §6: qual evidencia sustenta ou refuta cada afirmacao).
// 79 dossies no indice, ate hoje alcancaveis so pela busca generica de Documentos.
//
// `alvo` e a coluna que fecha Q3: aponta a afirmacao que o dossie sustenta, e vem como
// wikilink `[[caminho#^bloco]]`. Serve cru, sem resolver — resolver aqui exigiria ler os 79
// corpos a cada geracao, e a visao Documento ja navega wikilink.
//
// NAO tratar ausencia de `rigor`/`estado_epistemico` como defeito: medidos 2026-09-01, 9 dos
// 79 vivem em `research/linhagens/` e sao copia VERBATIM do legado. `validar.js:76-84` os
// isenta de propositio — "exigir rigor/estado obrigaria o migrador a inventar classificacao".
// Exibir isso como falha seria o mesmo erro que a revisao do plano ja pegou uma vez com os
// 1.525 arquivos sem `.log.md`. A visao conta quantos sao e diz por que, sem acusar.
function lerEvidencias(raiz) {
  return indice.porTipo("evidencia.dossie").map((e) => {
    const m = e.metadata || {};
    const id = texto(m.id) || e.caminho.split("/").pop();
    // `modo_sustentacao` e LISTA no schema (`evidencia.schema.md`), nao escalar. Um `String()`
    // cru daria "a,b"; a virgula-espaco e o que a celula da tabela consegue quebrar.
    const modo = Array.isArray(m.modo_sustentacao)
      ? m.modo_sustentacao.map((v) => texto(v)).filter(Boolean).join(", ")
      : texto(m.modo_sustentacao);
    return {
      id,
      titulo: texto(m.titulo) || tituloDe(raiz, e.caminho, m.id) || id,
      alvo: texto(m.alvo),
      tipo_enunciado: texto(m.tipo_enunciado) || SEM_ESTADO,
      estado_epistemico: texto(m.estado_epistemico) || SEM_ESTADO,
      rigor: texto(m.rigor) || SEM_ESTADO,
      originalidade: texto(m.originalidade) || SEM_ESTADO,
      modo_sustentacao: modo,
      atualizado_em: texto(m.atualizado_em),
      caminho: e.caminho,
      erro: texto(e.erro),
    };
  }).sort((a, b) => String(a.id).localeCompare(String(b.id)));
}

function lerRevisoes(raiz) {
  return indice.porTipo("avaliacao.revisao_critica").map((e) => {
    const m = e.metadata || {};
    const id = texto(m.id) || e.caminho.split("/").pop();
    return {
      id,
      titulo: texto(m.titulo) || tituloDe(raiz, e.caminho, m.id) || id,
      estado: texto(m.estado) || SEM_ESTADO,
      severidade: texto(m.severidade) || SEM_ESTADO,
      alvo_entidade: texto(m.alvo_entidade),
      atualizado_em: texto(m.atualizado_em),
      caminho: e.caminho,
      erro: texto(e.erro),
    };
  }).sort((a, b) => String(a.id).localeCompare(String(b.id)));
}

function lerZeladoria(raiz) {
  let itens = [];
  try { itens = listarZeladoria({ raiz: path.join(raiz, "research", "zeladoria") }); } catch { itens = []; }
  return itens.map((z) => ({
    id: texto(z.id) || z.arquivo,
    titulo: texto(z.titulo) || texto(z.id) || z.arquivo,
    estado: texto(z.estado) || SEM_ESTADO,
    alvo: texto(z.alvo),
    op: texto(z.op),
    caminho: posix(z.arquivo),
  }));
}

function construirDados(base) {
  const inicio = Date.now();
  const tarefas = lerTarefas(base);
  const dados = {
    raiz: base,
    tarefas,
    oportunidades: lerOportunidades(base),
    labs: lerLabs(base, tarefas),
    evidencias: lerEvidencias(base),
    revisoes: lerRevisoes(base),
    zeladoria: lerZeladoria(base),
    ms: 0,
    geracao: indice.geracao(),
  };
  dados.ms = Date.now() - inicio;
  return dados;
}

function guardar(dados) {
  memo.base = dados.raiz;
  memo.geracao = dados.geracao;
  memo.dados = dados;
}

// A coleta inteira, memoizada por `(raiz, geracao)` — decisoes 4 e 5. Devolve o material CRU;
// quem agrupa em coluna e `montarQuadro`, e quem filtra sao as rotas.
//
// Tres saidas, nesta ordem:
//   memo na geracao atual  -> devolve, caso comum;
//   sem memo desta raiz    -> constroi SINCRONO: nao ha dado velho para servir, e a primeira
//                             abertura do painel tem de mostrar o processo, nao um vazio;
//   memo de geracao velha  -> devolve o VELHO ja e agenda UMA reconstrucao de fundo. O dado
//                             carrega `geracao` antiga de proposito: e por ela que a rota
//                             sabe estampar `renovando:true` e trocar o ETag.
function coletar(raiz) {
  const base = path.resolve(raiz);
  const geracao = indice.geracao();
  if (memo.dados && memo.base === base && memo.geracao === geracao) return memo.dados;
  if (!memo.dados || memo.base !== base) {
    const dados = construirDados(base);
    guardar(dados);
    return dados;
  }
  const chave = `${base}|${geracao}`;
  if (renovacao !== chave) {
    renovacao = chave;
    setImmediate(() => {
      try {
        // O indice e singleton de modulo e a suite o reaponta entre testes. Reconstruir aqui
        // com o indice ja apontado para OUTRA raiz misturaria duas arvores no mesmo memo.
        if (indice.raiz() !== base) return;
        guardar(construirDados(base));
      } finally {
        renovacao = null;
      }
    });
  }
  return memo.dados;
}

function montarQuadro(raiz) {
  const dados = coletar(raiz);
  return {
    geracao: dados.geracao,
    ms: dados.ms,
    amostra: AMOSTRA,
    tarefas: {
      total: dados.tarefas.length,
      degradadas: dados.tarefas.filter((t) => t.erro).length,
      ordem: { vivos: VIVOS, laterais: LATERAIS, terminais: TERMINAIS },
      // `limite:null` — o quadro de tarefas E a tela pedida, com os cartoes dentro das colunas.
      colunas: colunas(dados.tarefas, "status", ORDEM_TAREFA, { limite: null, faixa: faixaDeTarefa }),
    },
    oportunidades: {
      total: dados.oportunidades.length,
      ordem: ORDEM_OPORTUNIDADE,
      colunas: colunas(dados.oportunidades, "estado", ORDEM_OPORTUNIDADE),
    },
    labs: {
      total: dados.labs.length,
      ordem: ORDEM_LAB,
      colunas: colunas(dados.labs, "estado_lab", ORDEM_LAB, { limite: null }),
      // O gatilho do diretor, contado aqui para nao obrigar a tela a refazer a conta.
      sem_tarefa_viva: dados.labs.filter((l) => (l.estado_lab === "aberta" || l.estado_lab === "em_curso") && l.tarefas_vivas === 0).length,
    },
    evidencias: {
      total: dados.evidencias.length,
      ordem: ordemEpistemica(dados.evidencias),
      // `limite: 0` porque a faixa do quadro so precisa dos numeros: os 79 dossies moram na
      // aba, e cartao de evidencia no quadro competiria com as tarefas pela mesma largura.
      colunas: colunas(dados.evidencias, "estado_epistemico", ordemEpistemica(dados.evidencias), { limite: 0 }),
      porRigor: colunas(dados.evidencias, "rigor", ORDEM_RIGOR, { limite: 0 }),
    },
    revisoes: {
      total: dados.revisoes.length,
      ordem: ORDEM_SEVERIDADE,
      colunas: colunas(dados.revisoes, "severidade", ORDEM_SEVERIDADE),
      porEstado: colunas(dados.revisoes, "estado", ORDEM_REVISAO, { limite: 0 }),
    },
    zeladoria: {
      total: dados.zeladoria.length,
      ordem: ORDEM_ZELADORIA,
      colunas: colunas(dados.zeladoria, "estado", ORDEM_ZELADORIA),
    },
  };
}

function casa(valor, filtro) {
  if (!filtro) return true;
  return String(valor === null || valor === undefined ? "" : valor) === String(filtro);
}

function filtrarTarefas(raiz, filtros = {}) {
  return coletar(raiz).tarefas.filter((t) =>
    casa(t.status, filtros.status) &&
    casa(t.papel, filtros.papel) &&
    casa(t.lab, filtros.lab) &&
    casa(t.classe, filtros.classe));
}

function filtrarOportunidades(raiz, filtros = {}) {
  return coletar(raiz).oportunidades.filter((o) =>
    casa(o.estado, filtros.estado) &&
    casa(o.tipo, filtros.tipo) &&
    casa(o.classe_defeito, filtros.classe_defeito) &&
    casa(o.papel_alvo, filtros.papel_alvo));
}

function filtrarEvidencias(raiz, filtros = {}) {
  return coletar(raiz).evidencias.filter((e) =>
    casa(e.rigor, filtros.rigor) &&
    casa(e.estado_epistemico, filtros.estado_epistemico) &&
    casa(e.tipo_enunciado, filtros.tipo_enunciado) &&
    casa(e.originalidade, filtros.originalidade));
}

function filtrarRevisoes(raiz, filtros = {}) {
  return coletar(raiz).revisoes.filter((r) =>
    casa(r.estado, filtros.estado) &&
    casa(r.severidade, filtros.severidade));
}

// Os valores que EXISTEM hoje em cada eixo, para a tela montar `<select>` sem inventar opcao
// que nao filtra nada. Vem dos dados e nao do schema de proposito: schema ja divergiu do
// disco nesta arvore, e um filtro que devolve lista vazia parece defeito do painel.
function facetas(itens, campos) {
  const saida = {};
  for (const campo of campos) {
    const contagem = new Map();
    for (const item of itens) {
      const chave = texto(item[campo]);
      if (chave === null) continue;
      contagem.set(chave, (contagem.get(chave) || 0) + 1);
    }
    saida[campo] = [...contagem.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([valor, total]) => ({ valor, total }));
  }
  return saida;
}

/* ORDENACAO NO SERVIDOR, e nao no cliente, por um defeito que ja disparou.
   O cliente ordenava o array que tinha recebido. Enquanto as oportunidades cabiam no teto de
   500 isso coincidia com ordenar tudo — e a revisao de merito registrou a borda por escrito:
   "se as OPs passarem de 500 a ordenacao passa a ordenar so a primeira pagina, silenciosamente".
   Medido em 2026-08-27: sao 512. O teto entrega 500, e clicar em `prio` ordenava 500 de 512
   sem dizer nada; as 12 de fora nunca podiam aparecer no topo, por mais alta que fosse a
   prioridade delas. Ordenar aqui e ver o conjunto inteiro antes de fatiar.

   Ausencia vai para o FIM nos DOIS sentidos: prioridade ausente nao e prioridade 0, e deixar a
   ausencia liderar a ordem crescente diria que ela e a mais urgente. */
function comparavel(valor) {
  if (valor === null || valor === undefined || valor === "") return null;
  if (typeof valor === "number") return valor;
  const n = Number(valor);
  return Number.isFinite(n) && String(valor).trim() !== "" ? n : String(valor).toLowerCase();
}

function ordenarItens(itens, chave, desc) {
  if (!chave) return itens;
  const sentido = desc ? -1 : 1;
  return itens.slice().sort((a, b) => {
    const x = comparavel(a[chave]);
    const y = comparavel(b[chave]);
    if (x === null && y === null) return 0;
    if (x === null) return 1;
    if (y === null) return -1;
    if (typeof x === typeof y) return x < y ? -sentido : x > y ? sentido : 0;
    return String(x) < String(y) ? -sentido : sentido;
  });
}

module.exports = {
  AMOSTRA,
  LATERAIS,
  ordenarItens,
  ordemEpistemica,
  ORDEM_LAB,
  ORDEM_OPORTUNIDADE,
  ORDEM_RIGOR,
  ORDEM_SEVERIDADE,
  ORDEM_TAREFA,
  ORDEM_ZELADORIA,
  SEM_ESTADO,
  TERMINAIS,
  VIVOS,
  coletar,
  facetas,
  faixaDeTarefa,
  filtrarEvidencias,
  filtrarOportunidades,
  filtrarRevisoes,
  filtrarTarefas,
  montarQuadro,
  tituloDe,
};
