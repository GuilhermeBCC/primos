// research-meta
// id: research.ferramenta.benchmark-busca-contexto.v1
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-27
// atualizado_em: 2026-08-27
"use strict";

// Compara duas rotas para LOCALIZAR contexto, nunca para julga-lo: rg guiado por regex e
// RAG local pela pergunta natural. Casos e arquivos esperados ficam declarados antes da
// execucao; arquivos benchmark-* sao excluidos do indice regeneravel.

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { performance } = require("node:perf_hooks");
const { listarArquivos } = require("./rag-piloto.js");
const { rgEmLotes } = require("./rg-em-lotes.js");

const RAIZ = path.resolve(__dirname, "../..");
const RAG = path.join(RAIZ, "research", "ferramentas", "rag-piloto.js");
const SAIDA_JSON = path.join(RAIZ, ".rag", "benchmark-comparativo.json");
const SAIDA_MD = path.join(RAIZ, ".rag", "benchmark-comparativo.md");
const EXECUCOES = 3;
const TOP = 6;

const CASOS = [
  {
    id: "zelador-ferramenta-fluxo",
    pergunta: "qual papel cuida das ferramentas do proprio fluxo e nao julga merito?",
    papel: "zelador",
    grep: "Ferramenta do fluxo|Não julga mérito|Nao julga merito",
    esperados: ["research/governanca/papeis/zelador.md"],
  },
  {
    id: "revisor-merito",
    pergunta: "quem tenta refutar a entrega e decide se a evidencia sustenta a conclusao?",
    papel: "revisor-critico",
    grep: "Ataca o .*mérito|Ataca o .*merito|evidência sustenta a conclusão|evidencia sustenta a conclusao",
    esperados: ["research/governanca/papeis/revisor-critico.md"],
  },
  {
    id: "revisor-conformidade",
    pergunta: "quem verifica proveniencia hashes e conformidade antes da integracao canonica?",
    papel: "revisor-integrador",
    grep: "Julga .*conformidade|Proveniência e hashes|Proveniencia e hashes",
    esperados: ["research/governanca/papeis/revisor-integrador.md"],
  },
  {
    id: "limite-bundle",
    pergunta: "depois de congelar o bundle o executor pode procurar novas fontes fora dele?",
    papel: "agente-cientifico",
    grep: "fora do bundle|bundle é o mundo|bundle e o mundo|não pesquisa mais o repositório",
    esperados: ["research/governanca/papeis/agente-cientifico.md"],
  },
  {
    id: "projecao-nao-fonte",
    pergunta: "onde esta definido que uma projecao divergente nao vence a fonte canonica?",
    papel: "arquiteto",
    grep: "projeção divergente|projecao divergente|Projeção nunca é fonte",
    esperados: ["research/MANIFESTO.md"],
  },
  {
    id: "decisao-exata",
    pergunta: "onde esta a decisao DEC-005?",
    papel: "arquiteto",
    grep: "DEC-005",
    esperados: ["research/governanca/DEC-005-quorum-e-um-refutador-mais-um-auditor.md"],
  },
  {
    id: "rag-catalogo-papeis",
    pergunta: "onde o planejador local ativa opcionalmente o catalogo de papeis?",
    papel: "zelador",
    grep: "catalogoAplicavel|catalogo_papeis|catálogo de papéis",
    esperados: ["research/ferramentas/rag-orquestrador-local.js"],
  },
  {
    id: "historico-motivo-digest",
    pergunta: "onde esta o contrato de historico que exige motivo e digest depois da mudanca?",
    papel: "zelador",
    grep: "digest_depois|campo .*motivo.*produto",
    esperados: ["research/governanca/protocolos/historico-de-arquivo.md"],
  },
  {
    id: "curador-abre-lab",
    pergunta: "qual papel decide quando uma oportunidade e grande demais para tarefa e abre um lab?",
    papel: "curador",
    grep: "abre lab|Abrir lab é caro|Abrir lab e caro",
    esperados: ["research/governanca/papeis/curador.md"],
  },
  {
    id: "oportunidade-registra",
    pergunta: "onde esta a regra de que quem encontra uma oportunidade registra mas nao decide se vale?",
    papel: "agente-cientifico",
    grep: "registra, não se decide|registra, nao se decide|Quem detecta não decide|Quem detecta nao decide",
    esperados: ["AGENTS.md", "research/governanca/protocolos/oportunidades.md"],
  },
  {
    id: "fonte-externa-profundidade",
    pergunta: "onde esta a exigencia de declarar a profundidade da leitura de fonte externa?",
    papel: "revisor-critico",
    grep: "profundidade da leitura|LIDO — texto completo|LIDO - texto completo",
    esperados: ["AGENTS.md"],
  },
  {
    id: "rag-somente-local",
    pergunta: "onde o recuperador impede enviar o corpus para um endereco remoto?",
    papel: "zelador",
    grep: "loopback|nao envia corpus pela rede",
    esperados: ["research/ferramentas/rag-piloto.js"],
  },
];

function mediana(valores) {
  const ordem = [...valores].sort((a, b) => a - b);
  return ordem[Math.floor(ordem.length / 2)];
}

function percentil95(valores) {
  const ordem = [...valores].sort((a, b) => a - b);
  return ordem[Math.max(0, Math.ceil(ordem.length * 0.95) - 1)];
}

function executar(programa, argumentos, statusUmAceito = false) {
  const r = spawnSync(programa, argumentos, { cwd: RAIZ, encoding: "utf8", windowsHide: true, maxBuffer: 32 * 1024 * 1024 });
  if (r.status !== 0 && !(statusUmAceito && r.status === 1)) {
    throw new Error(`${programa} saiu com ${r.status}: ${r.stderr || r.stdout}`);
  }
  return r.stdout || "";
}

function normalizarArquivo(arquivo) {
  let valor = String(arquivo).replace(/\\/g, "/").replace(/^\.\//, "");
  if (/^(?:ferramentas|governanca|taxonomia|schemas)\//.test(valor)) valor = `research/${valor}`;
  return valor;
}

function unicos(valores) {
  return [...new Set(valores.map(normalizarArquivo))];
}

function arquivosGrep(saida) {
  return unicos(saida.split(/\r?\n/).map((linha) => linha.match(/^(.*?):\d+:/)?.[1]).filter(Boolean));
}

function arquivosRag(saida) {
  return unicos(JSON.parse(saida).resultados.map((resultado) => resultado.arquivo));
}

function posicaoEsperado(arquivos, esperados) {
  const conjunto = new Set(esperados.map(normalizarArquivo));
  const indice = arquivos.findIndex((arquivo) => conjunto.has(arquivo));
  return indice < 0 ? null : indice + 1;
}

function medir(acao, extrairArquivos, esperados) {
  const tempos = [];
  let saida = "";
  for (let i = 0; i < EXECUCOES; i += 1) {
    const inicio = performance.now();
    saida = acao();
    tempos.push(performance.now() - inicio);
  }
  const arquivos = extrairArquivos(saida);
  return {
    posicao_primeiro_esperado: posicaoEsperado(arquivos, esperados),
    latencia_mediana_ms: Number(mediana(tempos).toFixed(2)),
    latencia_p95_ms: Number(percentil95(tempos).toFixed(2)),
    saida_utf8_bytes: Buffer.byteLength(saida, "utf8"),
    linhas_nao_vazias: saida.split(/\r?\n/).filter(Boolean).length,
    arquivos_distintos: arquivos.length,
    primeiros_arquivos: arquivos.slice(0, TOP),
  };
}

function medirCaso(caso, corpus) {
  let lotes = 0;
  return {
    id: caso.id,
    pergunta: caso.pergunta,
    papel: caso.papel,
    esperados: caso.esperados,
    grep: medir(
      () => { const r = rgEmLotes(["-n", "-i", "--no-heading", "--color", "never", "--sort", "path", "--max-count", "2", "-e", caso.grep], corpus, { cwd: RAIZ }); lotes = r.lotes; return r.saida; },
      arquivosGrep,
      caso.esperados,
    ),
    lotes_do_motor_grep: lotes,
    rag_local: medir(
      () => executar(process.execPath, [RAG, "buscar", "--papel", caso.papel, "--consulta", caso.pergunta, "--top", String(TOP)]),
      arquivosRag,
      caso.esperados,
    ),
  };
}

function agregar(resultados, metodo) {
  const valores = resultados.map((resultado) => resultado[metodo]);
  const posicoes = valores.map((valor) => valor.posicao_primeiro_esperado);
  const hit = (k) => posicoes.filter((posicao) => posicao !== null && posicao <= k).length / posicoes.length;
  return {
    hit_at_1: Number(hit(1).toFixed(6)),
    hit_at_3: Number(hit(3).toFixed(6)),
    hit_at_6: Number(hit(6).toFixed(6)),
    mrr_at_6: Number((posicoes.reduce((soma, posicao) => soma + (posicao && posicao <= TOP ? 1 / posicao : 0), 0) / posicoes.length).toFixed(6)),
    latencia_mediana_ms: Number(mediana(valores.map((valor) => valor.latencia_mediana_ms)).toFixed(2)),
    latencia_p95_entre_casos_ms: Number(percentil95(valores.map((valor) => valor.latencia_p95_ms)).toFixed(2)),
    saida_mediana_utf8_bytes: mediana(valores.map((valor) => valor.saida_utf8_bytes)),
    arquivos_distintos_mediana: mediana(valores.map((valor) => valor.arquivos_distintos)),
  };
}

function celula(valor) {
  if (valor === null || valor === undefined) return "—";
  return valor > TOP ? `>${TOP}` : String(valor);
}

function markdown(relatorio) {
  const m = relatorio.metricas;
  const linhas = [
    "# Benchmark comparativo — localização de contexto",
    "",
    `Gerado por \`${relatorio.comando}\`. Cada método executou ${EXECUCOES} vezes por caso; são ${relatorio.casos} casos. A posição é avaliada até o corte ${TOP}; \`>${TOP}\` indica que a fonte apareceu depois do corte e \`—\` que não apareceu na saída.`,
    "",
    "## Resultado agregado",
    "",
    "| método | hit@1 | hit@3 | hit@6 | MRR@6 | mediana ms | p95 entre casos ms | bytes medianos | arquivos medianos |",
    "|---|---:|---:|---:|---:|---:|---:|---:|---:|",
    `| grep guiado | ${m.grep.hit_at_1} | ${m.grep.hit_at_3} | ${m.grep.hit_at_6} | ${m.grep.mrr_at_6} | ${m.grep.latencia_mediana_ms} | ${m.grep.latencia_p95_entre_casos_ms} | ${m.grep.saida_mediana_utf8_bytes} | ${m.grep.arquivos_distintos_mediana} |`,
    `| RAG local | ${m.rag_local.hit_at_1} | ${m.rag_local.hit_at_3} | ${m.rag_local.hit_at_6} | ${m.rag_local.mrr_at_6} | ${m.rag_local.latencia_mediana_ms} | ${m.rag_local.latencia_p95_entre_casos_ms} | ${m.rag_local.saida_mediana_utf8_bytes} | ${m.rag_local.arquivos_distintos_mediana} |`,
    "",
    "## Caso a caso — posição do primeiro arquivo esperado",
    "",
    "| caso | grep | RAG local |",
    "|---|---:|---:|",
    ...relatorio.resultados.map((r) => `| ${r.id} | ${celula(r.grep.posicao_primeiro_esperado)} | ${celula(r.rag_local.posicao_primeiro_esperado)} |`),
    "",
    "## Prós e contras observados",
    "",
    "### Grep guiado",
    ...relatorio.pros_contras.grep.pros.map((v) => `- Pró: ${v}`),
    ...relatorio.pros_contras.grep.contras.map((v) => `- Contra: ${v}`),
    "",
    "### RAG local",
    ...relatorio.pros_contras.rag_local.pros.map((v) => `- Pró: ${v}`),
    ...relatorio.pros_contras.rag_local.contras.map((v) => `- Contra: ${v}`),
    "",
    "## Limites",
    "",
    `- ${relatorio.limites.join("\n- ")}`,
    "",
  ];
  return linhas.join("\n");
}

function main() {
  const corpus = listarArquivos();
  const resultados = CASOS.map((caso) => medirCaso(caso, corpus));
  const metricas = {
    grep: agregar(resultados, "grep"),
    rag_local: agregar(resultados, "rag_local"),
  };
  const relatorio = {
    gerado_em: new Date().toISOString(),
    comando: "npm run research:search:benchmark",
    quantidade_exata: "posicao do primeiro arquivo esperado, latencia de processo local, bytes UTF-8 e arquivos distintos da saida",
    casos: resultados.length,
    execucoes_por_metodo_por_caso: EXECUCOES,
    top_avaliado: TOP,
    protocolo: {
      corpus_grep: `${corpus.length} arquivos, mesmo recorte do indice RAG`,
      grep: "rg recebe regex curta preparada por caso, ordena por caminho e devolve linhas; custo humano de formular a regex nao e medido",
      rag_local: `recebe a mesma pergunta natural e devolve ${TOP} ponteiros sem corpo da fonte`,
    },
    metricas,
    resultados,
    pros_contras: {
      grep: {
        pros: ["nao exige indice nem modelo; resultado e linha literal da fonte", "latencia e comportamento sao deterministas para a mesma regex"],
        contras: ["exige que o agente antecipe palavras, grafia e sinonimos", "devolve corpo das linhas e pode ampliar a entrada do agente quando a regex e larga"],
      },
      rag_local: {
        pros: ["aceita parafrase e devolve somente caminho, linhas, secao e hash", "combina exato, BM25 e embeddings; IDs exatos pulam o modelo"],
        contras: ["exige Ollama, modelo local e indice regenerado", "similaridade nao garante cobertura; toda fonte indicada ainda precisa ser aberta e confirmada"],
      },
    },
    limites: [
      "casos cobrem governanca e ferramentas, nao bundles cientificos",
      "arquivos esperados foram declarados manualmente; nao provam que sejam o contexto completo",
      "grep recebe regex guiada e por isso sua preparacao humana nao entra na latencia",
      "bytes UTF-8 medem a saida real do processo, inclusive a estrutura JSON do RAG, e nao sao tokens de modelo",
    ],
  };
  fs.mkdirSync(path.dirname(SAIDA_JSON), { recursive: true });
  fs.writeFileSync(SAIDA_JSON, `${JSON.stringify(relatorio, null, 2)}\n`, "utf8");
  fs.writeFileSync(SAIDA_MD, `${markdown(relatorio)}\n`, "utf8");
  console.log(markdown(relatorio));
  console.error(`[BUSCA-BENCHMARK] JSON: ${path.relative(RAIZ, SAIDA_JSON)}`);
  console.error(`[BUSCA-BENCHMARK] Markdown: ${path.relative(RAIZ, SAIDA_MD)}`);
}

if (require.main === module) {
  try { main(); }
  catch (erro) {
    console.error(`[BUSCA-BENCHMARK] ${erro.message}`);
    process.exit(1);
  }
}

module.exports = { arquivosGrep, arquivosRag, main, normalizarArquivo, posicaoEsperado };
