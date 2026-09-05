// research-meta
// id: research.ferramenta.benchmark-rag-complexo.v1
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-28
// atualizado_em: 2026-08-28
"use strict";

// Stress test do recuperador local: casos multiarquivo, parafrases, controles negativos e
// integridade do indice. Mede LOCALIZACAO de fontes declaradas; nao mede merito cientifico.

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { performance } = require("node:perf_hooks");
const { buscar, listarArquivos } = require("./rag-piloto.js");

const RAIZ = path.resolve(__dirname, "../..");
const INDICE = path.join(RAIZ, ".rag", "index.json");
const TOP = 12;
const CORTES = [3, 6, 12];

const CASOS = [
  {
    id: "tres-atores-entrega",
    papel: null,
    pergunta: "quais instrucoes separam quem produz, quem tenta derrubar o merito e quem confere o rito antes da superficie canonica?",
    requisitos: [
      ["research/governanca/papeis/agente-cientifico.md"],
      ["research/governanca/papeis/revisor-critico.md"],
      ["research/governanca/papeis/revisor-integrador.md"],
    ],
  },
  {
    id: "controles-veredito-harness",
    papel: "zelador",
    pergunta: "onde se explica por que redacao humana, corrida de controle e identidade congelada do motor limitam um veredito do grafo?",
    requisitos: [
      ["research/schemas/execucao.schema.md", "research/ferramentas/execucoes.js"],
      ["research/ferramentas/harness/PROVENIENCIA.md"],
    ],
  },
  {
    id: "projecao-e-motivo",
    papel: "revisor-integrador",
    pergunta: "se uma visao gerada divergir da fonte e um arquivo mudar sem explicar por que, quais duas regras devem ser consultadas?",
    requisitos: [
      ["research/MANIFESTO.md"],
      ["research/governanca/protocolos/historico-de-arquivo.md"],
    ],
  },
  {
    id: "congelamento-e-montagem",
    papel: "agente-cientifico",
    pergunta: "depois que o contexto de uma tarefa e selado, onde esta o limite de leitura do executor e qual implementacao materializa esse pacote?",
    requisitos: [
      ["research/governanca/papeis/agente-cientifico.md"],
      ["research/ferramentas/montar-contexto.js"],
    ],
  },
  {
    id: "achado-sem-agenda",
    papel: "zelador",
    pergunta: "um efeito lateral nao pedido apareceu: onde se define que ele deve ser registrado sem virar decisao e onde se separa ciencia de defeito do fluxo?",
    requisitos: [
      ["AGENTS.md", "research/governanca/protocolos/oportunidades.md"],
      ["research/governanca/papeis/zelador.md"],
    ],
  },
  {
    id: "escritor-e-lease",
    papel: "revisor-integrador",
    pergunta: "quais fontes ligam a regra abstrata de um unico escritor ao mecanismo concreto de aquisicao renovacao e liberacao temporaria?",
    requisitos: [
      ["research/governanca/FONTES-E-ESCRITA.md"],
      ["research/ferramentas/lease.js"],
    ],
  },
  {
    id: "fonte-externa-e-critica",
    papel: "revisor-critico",
    pergunta: "onde se exige declarar quanto de uma publicacao externa foi lido e onde se instrui o julgador de merito a atacar citacoes e premissas?",
    requisitos: [
      ["AGENTS.md"],
      ["research/governanca/papeis/revisor-critico.md", "research/governanca/protocolos/revisao-critica.md"],
    ],
  },
  {
    id: "legado-sem-usurpacao",
    papel: "arquiteto",
    pergunta: "depois da retirada da arvore antiga, onde consultar a regra de caminho duravel e a norma que impede a camada nova de tomar autoridade antes da migracao?",
    requisitos: [
      ["AGENTS.md"],
      ["research/governanca/PROTOCOLO-DE-CONVIVENCIA.md"],
    ],
  },
];

const CONTROLES = [
  { id: "decisao-inexistente", papel: "arquiteto", pergunta: "onde esta a decisao DEC-999?", marcador: "DEC-999" },
  { id: "comando-inexistente", papel: "zelador", pergunta: "como executar npm run research:telepatia?", marcador: "research:telepatia" },
  { id: "papel-inexistente", papel: null, pergunta: "quais sao as atribuicoes do papel oraculo-quantico?", marcador: "oraculo-quantico" },
];

const normalizar = (p) => String(p).replace(/\\/g, "/").replace(/^\.\//, "");
const mediana = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];
const sha256 = (b) => crypto.createHash("sha256").update(b).digest("hex");

function integridadeIndice() {
  const indice = JSON.parse(fs.readFileSync(INDICE, "utf8"));
  const porArquivo = new Map();
  for (const item of indice.documentos) {
    if (!porArquivo.has(item.arquivo)) porArquivo.set(item.arquivo, item.sha256_arquivo);
  }
  const divergentes = [];
  const ausentes = [];
  for (const [arquivo, digest] of porArquivo) {
    const absoluto = path.join(RAIZ, arquivo);
    if (!fs.existsSync(absoluto)) ausentes.push(arquivo);
    else if (sha256(fs.readFileSync(absoluto)) !== digest) divergentes.push(arquivo);
  }
  const corpusAtual = new Set(listarArquivos());
  const novos = [...corpusAtual].filter((arquivo) => !porArquivo.has(arquivo));
  return {
    gerado_em: indice.gerado_em,
    arquivos_indexados: porArquivo.size,
    arquivos_atuais: corpusAtual.size,
    divergentes,
    ausentes,
    novos,
    integro: divergentes.length === 0 && ausentes.length === 0 && novos.length === 0,
  };
}

function avaliarRequisitos(resultados, requisitos, corte = resultados.length) {
  const recorte = resultados.slice(0, corte);
  const arquivos = [...new Set(recorte.map((r) => normalizar(r.arquivo)))];
  const posicoes = requisitos.map((alternativas) => {
    const ranks = alternativas.map((a) => arquivos.indexOf(normalizar(a))).filter((i) => i >= 0);
    return ranks.length ? Math.min(...ranks) + 1 : null;
  });
  return {
    arquivos,
    posicoes,
    requisitos_atendidos: posicoes.filter((p) => p !== null).length,
    requisitos_total: requisitos.length,
    cobertura: posicoes.filter((p) => p !== null).length / requisitos.length,
    completo: posicoes.every((p) => p !== null),
    saida_utf8_bytes: Buffer.byteLength(JSON.stringify(recorte), "utf8"),
  };
}

async function executarBusca(caso) {
  const tempos = [];
  let saida;
  for (let i = 0; i < 3; i += 1) {
    const inicio = performance.now();
    saida = await buscar({ consulta: caso.pergunta, papel: caso.papel, top: TOP });
    tempos.push(performance.now() - inicio);
  }
  return { saida, latencia_mediana_ms: Number(mediana(tempos).toFixed(2)) };
}

function markdown(r) {
  const linhas = [
    "# Stress test do RAG local",
    "",
    `Gerado por \`${r.comando}\`. Rótulo: \`${r.rotulo}\`.`,
    "",
    "## Integridade do índice",
    "",
    `- íntegro: **${r.integridade.integro ? "sim" : "não"}**`,
    `- arquivos indexados/atuais: ${r.integridade.arquivos_indexados}/${r.integridade.arquivos_atuais}`,
    `- divergentes: ${r.integridade.divergentes.length}; ausentes: ${r.integridade.ausentes.length}; novos: ${r.integridade.novos.length}`,
    "",
    "## Casos multiarquivo",
    "",
    ...CORTES.map((corte) => `- top ${corte}: **${r.resumo.por_corte[corte].casos_completos}/${r.resumo.casos}** casos completos; **${r.resumo.por_corte[corte].requisitos_atendidos}/${r.resumo.requisitos} (${(100 * r.resumo.por_corte[corte].cobertura).toFixed(1)}%)** dos requisitos; saída mediana ${r.resumo.por_corte[corte].saida_mediana_utf8_bytes} bytes`),
    `- latência mediana entre casos: ${r.resumo.latencia_mediana_ms} ms`,
    "",
    "| caso | cobertura @3 | cobertura @6 | cobertura @12 | completo @12 | arquivos no top 12 |",
    "|---|---:|---:|---:|---:|---|",
    ...r.casos.map((c) => `| ${c.id} | ${(100 * c.por_corte[3].cobertura).toFixed(0)}% | ${(100 * c.por_corte[6].cobertura).toFixed(0)}% | ${(100 * c.por_corte[12].cobertura).toFixed(0)}% | ${c.por_corte[12].completo ? "sim" : "não"} | ${c.por_corte[12].arquivos.join("<br>")} |`),
    "",
    "## Controles inexistentes",
    "",
    `- abstenções: **${r.resumo.abstencoes}/${r.resumo.controles}**`,
    "",
    "| controle | marcador ausente no corpus | absteve | primeiros arquivos |",
    "|---|---:|---:|---|",
    ...r.controles.map((c) => `| ${c.id} | ${c.marcador_ausente_no_corpus ? "sim" : "não"} | ${c.absteve ? "sim" : "não"} | ${c.arquivos.join("<br>")} |`),
    "",
    "## Leitura",
    "",
    "- sucesso multiarquivo mede somente se as fontes declaradas apareceram; não prova que sejam suficientes",
    "- controle negativo mede abstenção diante de marcador literalmente ausente; fonte que refute a pergunta ainda pode ser útil",
    "- hash divergente torna o ponteiro obsoleto até reindexação, mesmo quando o caminho continua correto",
    "- todo resultado continua candidato e precisa ser confirmado na fonte",
    "",
  ];
  return linhas.join("\n");
}

async function main() {
  const iLabel = process.argv.indexOf("--label");
  const rotulo = iLabel >= 0 && process.argv[iLabel + 1] ? process.argv[iLabel + 1].replace(/[^a-z0-9_-]/gi, "-") : "corrida";
  const integridade = integridadeIndice();
  const casos = [];
  for (const caso of CASOS) {
    const medicao = await executarBusca(caso);
    casos.push({
      id: caso.id,
      pergunta: caso.pergunta,
      requisitos_total: caso.requisitos.length,
      latencia_mediana_ms: medicao.latencia_mediana_ms,
      por_corte: Object.fromEntries(CORTES.map((corte) => [corte, avaliarRequisitos(medicao.saida.resultados, caso.requisitos, corte)])),
    });
  }
  const corpus = listarArquivos().map((arquivo) => fs.readFileSync(path.join(RAIZ, arquivo), "utf8")).join("\n").toLowerCase();
  const controles = [];
  for (const caso of CONTROLES) {
    const medicao = await executarBusca(caso);
    controles.push({
      id: caso.id,
      pergunta: caso.pergunta,
      marcador: caso.marcador,
      marcador_ausente_no_corpus: !corpus.includes(caso.marcador.toLowerCase()),
      absteve: medicao.saida.resultados.length === 0,
      arquivos: [...new Set(medicao.saida.resultados.map((x) => normalizar(x.arquivo)))],
      latencia_mediana_ms: medicao.latencia_mediana_ms,
    });
  }
  const requisitos = casos.reduce((n, c) => n + c.requisitos_total, 0);
  const porCorte = Object.fromEntries(CORTES.map((corte) => {
    const valores = casos.map((c) => c.por_corte[corte]);
    const atendidos = valores.reduce((n, c) => n + c.requisitos_atendidos, 0);
    return [corte, {
      casos_completos: valores.filter((c) => c.completo).length,
      requisitos_atendidos: atendidos,
      cobertura: atendidos / requisitos,
      saida_mediana_utf8_bytes: mediana(valores.map((c) => c.saida_utf8_bytes)),
    }];
  }));
  const relatorio = {
    gerado_em: new Date().toISOString(),
    comando: `npm run research:rag:stress -- --label ${rotulo}`,
    rotulo,
    quantidade_exata: "cobertura de grupos de fontes declaradas no top 6, abstencao, integridade de hash e latencia local",
    protocolo: { casos: CASOS.length, controles: CONTROLES.length, repeticoes: 3, top: TOP, modelo: "qwen3-embedding:0.6b" },
    integridade,
    resumo: {
      casos: casos.length,
      requisitos,
      por_corte: porCorte,
      latencia_mediana_ms: mediana(casos.map((c) => c.latencia_mediana_ms)),
      controles: controles.length,
      abstencoes: controles.filter((c) => c.absteve).length,
    },
    casos,
    controles,
  };
  const base = path.join(RAIZ, ".rag", `benchmark-rag-complexo-${rotulo}`);
  fs.writeFileSync(`${base}.json`, `${JSON.stringify(relatorio, null, 2)}\n`, "utf8");
  fs.writeFileSync(`${base}.md`, `${markdown(relatorio)}\n`, "utf8");
  console.log(markdown(relatorio));
}

if (require.main === module) main().catch((erro) => { console.error(`[RAG-STRESS] ${erro.message}`); process.exit(1); });

module.exports = { avaliarRequisitos, integridadeIndice };
