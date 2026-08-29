// research-meta
// id: research.ferramenta.benchmark-contexto-ponta-a-ponta.v1
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-28
// atualizado_em: 2026-08-28
"use strict";

// Mede pergunta -> recuperacao -> abertura de fonte -> presenca da evidencia declarada.
// "Respondivel" significa que todos os trechos-oraculo chegaram ao contexto, nao que um LLM
// redigiria a resposta correta. Bytes UTF-8 sao proxy de contexto, nunca contagem de tokens.

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { performance } = require("node:perf_hooks");
const { buscar, listarArquivos } = require("./rag-piloto.js");
const { localizar, localizarComCatalogoPapeis, localizarHierarquico } = require("./rag-orquestrador-local.js");

const RAIZ = path.resolve(__dirname, "../..");
const REPETICOES = 3;
const TOP = 6;

const TAREFAS = [
  {
    id: "separacao-tres-atores",
    pergunta: "explique quem produz, quem tenta refutar o merito e quem verifica conformidade antes da integracao",
    papel: null,
    fatos: [
      { fonte: "research/governanca/papeis/agente-cientifico.md", padrao: "não pesquisa mais o repositório", grep: "não pesquisa mais o repositório|nao pesquisa mais o repositorio", subconsulta: "qual papel produz depois de montar e congelar o contexto sem voltar a pesquisar o repositorio?" },
      { fonte: "research/governanca/papeis/revisor-critico.md", padrao: "Ataca o **mérito**", grep: "Ataca o .*mérito|Ataca o .*merito", subconsulta: "qual papel ataca o merito e pergunta se a evidencia sustenta a conclusao?" },
      { fonte: "research/governanca/papeis/revisor-integrador.md", padrao: "Julga **conformidade**", grep: "Julga .*conformidade", subconsulta: "qual papel julga conformidade e anexa a transicao canonica?" },
    ],
  },
  {
    id: "limites-do-harness",
    pergunta: "por que um veredito do grafo depende da modelagem humana e da identidade da versao congelada do motor?",
    papel: "zelador",
    fatos: [
      { fonte: "research/schemas/execucao.schema.md", padrao: "A modelagem decide o veredito", grep: "A modelagem decide o veredito", subconsulta: "onde esta demonstrado que a modelagem decide o veredito e o auditor nao detecta a troca de redacao?" },
      { fonte: "research/ferramentas/harness/PROVENIENCIA.md", padrao: "invalida todo veredito", grep: "invalida todo veredito", subconsulta: "onde esta definido que alterar os arquivos do motor invalida os vereditos registrados?" },
    ],
  },
  {
    id: "projecao-e-historico",
    pergunta: "o que fazer quando uma projecao diverge da fonte e quando um arquivo muda sem registrar a razao?",
    papel: "revisor-integrador",
    fatos: [
      { fonte: "research/MANIFESTO.md", padrao: "projecao divergente e defeito", grep: "projecao divergente e defeito|projeção divergente é defeito", subconsulta: "onde diz que uma projecao divergente e defeito e nao fonte concorrente?" },
      { fonte: "research/governanca/protocolos/historico-de-arquivo.md", padrao: "por que este arquivo precisou mudar", grep: "por que este arquivo precisou mudar", subconsulta: "qual protocolo exige que o motivo responda por que o arquivo precisou mudar?" },
    ],
  },
  {
    id: "bundle-e-implementacao",
    pergunta: "qual limite passa a valer depois de congelar o contexto e qual codigo materializa esse bundle?",
    papel: "agente-cientifico",
    fatos: [
      { fonte: "research/governanca/papeis/agente-cientifico.md", padrao: "bundle é o mundo", grep: "bundle é o mundo|bundle e o mundo", subconsulta: "depois de congelar o contexto onde esta a regra de que o bundle e o mundo?" },
      { fonte: "research/ferramentas/montar-contexto.js", padrao: "function mountContext", grep: "function mountContext", subconsulta: "qual implementacao monta materialmente o contexto e publica o bundle?" },
    ],
  },
  {
    id: "escritor-e-lease",
    pergunta: "como a regra de escritor unico se liga ao mecanismo que adquire renova e libera uma lease?",
    papel: "revisor-integrador",
    fatos: [
      { fonte: "research/governanca/FONTES-E-ESCRITA.md", padrao: "Regra de escritor unico", grep: "Regra de escritor unico", subconsulta: "onde esta a regra abstrata de escritor unico por transicao?" },
      { fonte: "research/ferramentas/lease.js", padrao: "async function acquireLease", grep: "function acquireLease|function renewLease|function releaseLease", subconsulta: "qual codigo implementa aquisicao renovacao e liberacao da lease operacional?" },
    ],
  },
  {
    id: "oportunidade-e-zeladoria",
    pergunta: "um achado lateral deve ser registrado sem decisao, mas como separar ciencia de defeito da ferramenta do fluxo?",
    papel: "zelador",
    fatos: [
      { fonte: "research/governanca/protocolos/oportunidades.md", padrao: "Quem detecta não decide se vale", grep: "Quem detecta não decide|Quem detecta nao decide", subconsulta: "onde esta a regra de registrar uma oportunidade sem decidir se ela vale?" },
      { fonte: "research/governanca/papeis/zelador.md", padrao: "fila de oportunidades é só ciência", grep: "fila de oportunidades é só ciência|fila de oportunidades e so ciencia", subconsulta: "onde se separa oportunidade cientifica de defeito da ferramenta do proprio fluxo?" },
    ],
  },
];

const normalizarArquivo = (v) => String(v).replace(/\\/g, "/").replace(/^\.\//, "").replace(/^(ferramentas|governanca|schemas|taxonomia)\//, "research/$1/");
const mediana = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];

function executar(programa, args, statusUm = false) {
  const r = spawnSync(programa, args, { cwd: RAIZ, encoding: "utf8", windowsHide: true, maxBuffer: 32 * 1024 * 1024 });
  if (r.status !== 0 && !(statusUm && r.status === 1)) throw new Error(`${programa} saiu com ${r.status}: ${r.stderr || r.stdout}`);
  return r.stdout || "";
}

function trecho(ponteiro, margem = 0) {
  const linhas = fs.readFileSync(path.join(RAIZ, ponteiro.arquivo), "utf8").replace(/\r\n/g, "\n").split("\n");
  return linhas.slice(Math.max(0, ponteiro.linhas[0] - 1 - margem), Math.min(linhas.length, ponteiro.linhas[1] + margem)).join("\n");
}

function avaliar(tarefa, fragmentos, meta) {
  const fatos = tarefa.fatos.map((fato) => {
    const candidatos = fragmentos.filter((x) => normalizarArquivo(x.arquivo) === normalizarArquivo(fato.fonte));
    return { fonte: fato.fonte, presente: candidatos.some((x) => x.texto.includes(fato.padrao)) };
  });
  return {
    ...meta,
    fatos,
    fatos_presentes: fatos.filter((f) => f.presente).length,
    fatos_total: fatos.length,
    respondivel: fatos.every((f) => f.presente),
  };
}

async function medir(acao) {
  const tempos = [];
  let valor;
  for (let i = 0; i < REPETICOES; i += 1) {
    const inicio = performance.now();
    valor = await acao();
    tempos.push(performance.now() - inicio);
  }
  return { valor, latencia_mediana_ms: Number(mediana(tempos).toFixed(2)) };
}

async function estrategiaRag(tarefa, modo) {
  const decomposto = modo === "decomposto" || modo === "aprimorado";
  const aprimorado = modo === "aprimorado";
  const corrida = await medir(async () => {
    if (decomposto) {
      const saidas = [];
      for (const fato of tarefa.fatos) saidas.push(await buscar({ consulta: fato.subconsulta, papel: aprimorado ? null : tarefa.papel, top: aprimorado ? 6 : 3 }));
      return saidas;
    }
    return [await buscar({ consulta: tarefa.pergunta, papel: tarefa.papel, top: modo === "diverso" ? 12 : TOP })];
  });
  let ponteiros = corrida.valor.flatMap((s) => s.resultados);
  if (modo === "diverso") {
    const vistos = new Set();
    ponteiros = ponteiros.filter((p) => !vistos.has(p.arquivo) && vistos.add(p.arquivo)).slice(0, TOP);
  }
  const unicos = new Map();
  for (const p of ponteiros) unicos.set(`${p.arquivo}:${p.linhas.join("-")}`, p);
  ponteiros = [...unicos.values()];
  const fragmentos = ponteiros.map((p) => ({ arquivo: p.arquivo, texto: trecho(p, aprimorado ? 32 : 0) }));
  const buscaBytes = Buffer.byteLength(JSON.stringify(corrida.valor.map((s) => ({ ...s, resultados: modo === "diverso" ? ponteiros : s.resultados }))), "utf8");
  const fonteBytes = fragmentos.reduce((n, f) => n + Buffer.byteLength(f.texto, "utf8"), 0);
  return avaliar(tarefa, fragmentos, {
    latencia_mediana_ms: corrida.latencia_mediana_ms,
    chamadas: decomposto ? tarefa.fatos.length : 1,
    arquivos_abertos: new Set(fragmentos.map((f) => f.arquivo)).size,
    bytes_busca: buscaBytes,
    bytes_fontes: fonteBytes,
    bytes_total: buscaBytes + fonteBytes,
  });
}

async function estrategiaGrep(tarefa, corpus) {
  const corrida = await medir(async () => tarefa.fatos.map((fato) => executar("rg", ["-n", "-i", "--no-heading", "--color", "never", "--sort", "path", "-e", fato.grep, ...corpus], true)));
  const fragmentos = [];
  for (const saida of corrida.valor) {
    for (const linha of saida.split(/\r?\n/).filter(Boolean)) {
      const m = linha.match(/^(.*?):\d+:(.*)$/);
      if (m) fragmentos.push({ arquivo: normalizarArquivo(m[1]), texto: m[2] });
    }
  }
  const bytes = corrida.valor.reduce((n, s) => n + Buffer.byteLength(s, "utf8"), 0);
  return avaliar(tarefa, fragmentos, { latencia_mediana_ms: corrida.latencia_mediana_ms, chamadas: tarefa.fatos.length, arquivos_abertos: 0, bytes_busca: bytes, bytes_fontes: 0, bytes_total: bytes });
}

async function estrategiaHibrida(tarefa) {
  const corrida = await medir(async () => {
    const itens = [];
    for (const fato of tarefa.fatos) {
      const rag = await buscar({ consulta: fato.subconsulta, papel: null, top: TOP });
      const arquivos = [...new Set(rag.resultados.map((p) => p.arquivo))];
      const grep = executar("rg", ["-n", "-i", "--no-heading", "--color", "never", "--sort", "path", "-e", fato.grep, ...arquivos], true);
      itens.push({ rag, grep });
    }
    return itens;
  });
  const fragmentos = [];
  for (const item of corrida.valor) {
    for (const linha of item.grep.split(/\r?\n/).filter(Boolean)) {
      const m = linha.match(/^(.*?):\d+:(.*)$/);
      if (m) fragmentos.push({ arquivo: normalizarArquivo(m[1]), texto: m[2] });
    }
  }
  const bytesRag = corrida.valor.reduce((n, x) => n + Buffer.byteLength(JSON.stringify(x.rag), "utf8"), 0);
  const bytesGrep = corrida.valor.reduce((n, x) => n + Buffer.byteLength(x.grep, "utf8"), 0);
  return avaliar(tarefa, fragmentos, {
    latencia_mediana_ms: corrida.latencia_mediana_ms,
    chamadas: tarefa.fatos.length * 2,
    arquivos_abertos: 0,
    bytes_busca: bytesRag + bytesGrep,
    bytes_fontes: 0,
    bytes_total: bytesRag + bytesGrep,
  });
}

async function estrategiaAutonoma(tarefa, hierarquico = false, catalogoPapeis = false) {
  // A estrategia recebe somente pergunta e papel. Os fatos, regex e subconsultas do
  // oraculo permanecem exclusivos da avaliacao posterior.
  const localizador = catalogoPapeis ? localizarComCatalogoPapeis : hierarquico ? localizarHierarquico : localizar;
  const corrida = await medir(() => localizador({ pergunta: tarefa.pergunta, papel: tarefa.papel, top: TOP }));
  const fragmentos = corrida.valor.resultados.map((p) => ({ arquivo: p.arquivo, texto: trecho(p) }));
  const buscaBytes = Buffer.byteLength(JSON.stringify(corrida.valor), "utf8");
  const fonteBytes = fragmentos.reduce((n, f) => n + Buffer.byteLength(f.texto, "utf8"), 0);
  const chamadas = Object.values(corrida.valor.chamadas || {}).reduce((n, x) => n + x, 0);
  return avaliar(tarefa, fragmentos, {
    latencia_mediana_ms: corrida.latencia_mediana_ms,
    chamadas,
    arquivos_abertos: new Set(fragmentos.map((f) => f.arquivo)).size,
    bytes_busca: buscaBytes,
    bytes_fontes: fonteBytes,
    bytes_total: buscaBytes + fonteBytes,
  });
}

function agregar(resultados, metodo) {
  const xs = resultados.map((r) => r[metodo]);
  const fatosTotal = xs.reduce((n, x) => n + x.fatos_total, 0);
  const fatosPresentes = xs.reduce((n, x) => n + x.fatos_presentes, 0);
  return {
    tarefas_respondiveis: xs.filter((x) => x.respondivel).length,
    tarefas: xs.length,
    fatos_presentes: fatosPresentes,
    fatos: fatosTotal,
    cobertura: fatosPresentes / fatosTotal,
    latencia_mediana_ms: mediana(xs.map((x) => x.latencia_mediana_ms)),
    chamadas_mediana: mediana(xs.map((x) => x.chamadas)),
    bytes_total_mediana: mediana(xs.map((x) => x.bytes_total)),
    arquivos_abertos_mediana: mediana(xs.map((x) => x.arquivos_abertos)),
  };
}

function markdown(r) {
  const nomes = { grep_guiado: "grep guiado", rag_atual: "RAG atual", rag_diverso: "RAG diverso", rag_decomposto: "RAG decomposto", rag_aprimorado: "RAG aprimorado", rag_autonomo: "RAG autônomo local", rag_hierarquico: "RAG hierárquico local", rag_catalogo_papeis: "RAG + catálogo de papéis", hibrido_rag_grep: "RAG + grep local" };
  const linhas = [
    "# Benchmark ponta a ponta de montagem de contexto",
    "",
    `Gerado por \`${r.comando}\`: ${r.protocolo.tarefas} tarefas, ${r.protocolo.fatos} fatos-oráculo e ${r.protocolo.repeticoes} repetições.`,
    "",
    "| método | tarefas respondíveis | fatos presentes | mediana ms | chamadas medianas | bytes medianos entregues | arquivos abertos |",
    "|---|---:|---:|---:|---:|---:|---:|",
    ...Object.entries(r.metricas).map(([k, m]) => `| ${nomes[k]} | ${m.tarefas_respondiveis}/${m.tarefas} | ${m.fatos_presentes}/${m.fatos} (${(100 * m.cobertura).toFixed(1)}%) | ${m.latencia_mediana_ms} | ${m.chamadas_mediana} | ${m.bytes_total_mediana} | ${m.arquivos_abertos_mediana} |`),
    "",
    "## Caso a caso",
    "",
    "| tarefa | grep | RAG atual | RAG diverso | RAG decomposto | RAG aprimorado | RAG autônomo | RAG hierárquico | RAG + catálogo | RAG + grep |",
    "|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|",
    ...r.resultados.map((x) => `| ${x.id} | ${x.grep_guiado.fatos_presentes}/${x.grep_guiado.fatos_total} | ${x.rag_atual.fatos_presentes}/${x.rag_atual.fatos_total} | ${x.rag_diverso.fatos_presentes}/${x.rag_diverso.fatos_total} | ${x.rag_decomposto.fatos_presentes}/${x.rag_decomposto.fatos_total} | ${x.rag_aprimorado.fatos_presentes}/${x.rag_aprimorado.fatos_total} | ${x.rag_autonomo.fatos_presentes}/${x.rag_autonomo.fatos_total} | ${x.rag_hierarquico.fatos_presentes}/${x.rag_hierarquico.fatos_total} | ${x.rag_catalogo_papeis.fatos_presentes}/${x.rag_catalogo_papeis.fatos_total} | ${x.hibrido_rag_grep.fatos_presentes}/${x.hibrido_rag_grep.fatos_total} |`),
    "",
    "## Limites",
    "",
    "- respondível significa que todos os trechos-oráculo chegaram ao contexto; não mede redação nem julgamento do agente",
    "- grep recebe uma regex preparada por fato e RAG decomposto recebe uma subconsulta preparada por fato; esse custo humano não entra nos números",
    "- RAG autônomo recebe somente pergunta e papel; o planejador local não recebe fatos, regex, subconsultas nem corpus",
    "- RAG hierárquico usa a mesma entrada autônoma, mas reranqueia linhas nos três documentos mais fortes e aponta símbolos exportados de código",
    "- RAG + catálogo só o ativa em perguntas sobre quem, papel ou responsável; acrescenta nome, caminho e introdução derivados em memória, sem fatos-oráculo ou restante do corpus",
    "- bytes UTF-8 são proxy de contexto e não tokens do modelo principal",
    "- o oráculo exige o fato no arquivo declarado; uma fonte normativa alternativa que permita responder não conta como acerto",
    "- os casos cobrem governança e ferramentas, não mérito científico",
    "",
  ];
  return linhas.join("\n");
}

async function main() {
  const corpus = listarArquivos();
  const resultados = [];
  for (const tarefa of TAREFAS) {
    resultados.push({
      id: tarefa.id,
      grep_guiado: await estrategiaGrep(tarefa, corpus),
      rag_atual: await estrategiaRag(tarefa, "atual"),
      rag_diverso: await estrategiaRag(tarefa, "diverso"),
      rag_decomposto: await estrategiaRag(tarefa, "decomposto"),
      rag_aprimorado: await estrategiaRag(tarefa, "aprimorado"),
      rag_autonomo: await estrategiaAutonoma(tarefa),
      rag_hierarquico: await estrategiaAutonoma(tarefa, true),
      rag_catalogo_papeis: await estrategiaAutonoma(tarefa, true, true),
      hibrido_rag_grep: await estrategiaHibrida(tarefa),
    });
  }
  const metodos = ["grep_guiado", "rag_atual", "rag_diverso", "rag_decomposto", "rag_aprimorado", "rag_autonomo", "rag_hierarquico", "rag_catalogo_papeis", "hibrido_rag_grep"];
  const relatorio = {
    gerado_em: new Date().toISOString(),
    comando: "npm run research:context:e2e",
    quantidade_exata: "fatos-oraculo presentes no contexto recuperado, tarefas respondiveis, latencia, chamadas e bytes UTF-8 entregues",
    protocolo: { tarefas: TAREFAS.length, fatos: TAREFAS.reduce((n, t) => n + t.fatos.length, 0), repeticoes: REPETICOES, top: TOP },
    metricas: Object.fromEntries(metodos.map((m) => [m, agregar(resultados, m)])),
    resultados,
  };
  const base = path.join(RAIZ, ".rag", "benchmark-contexto-ponta-a-ponta");
  fs.writeFileSync(`${base}.json`, `${JSON.stringify(relatorio, null, 2)}\n`, "utf8");
  fs.writeFileSync(`${base}.md`, `${markdown(relatorio)}\n`, "utf8");
  console.log(markdown(relatorio));
}

if (require.main === module) main().catch((erro) => { console.error(`[CONTEXTO-E2E] ${erro.message}`); process.exit(1); });

module.exports = { avaliar, agregar };
