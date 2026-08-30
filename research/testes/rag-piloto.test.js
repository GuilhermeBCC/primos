// research-meta
// id: research.teste.rag-piloto.v1
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-27
// atualizado_em: 2026-08-28
"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");
const { criarChunks, fundirRankings, idsEm, listarArquivos, ponteiro, prepararEstatisticas } = require("../ferramentas/rag-piloto.js");
const { avaliarRequisitos } = require("../ferramentas/benchmark-rag-complexo.js");
const { avaliar } = require("../ferramentas/benchmark-contexto-ponta-a-ponta.js");
const { aspectosDaPergunta, catalogoAplicavel, criarCatalogoPapeis, ponteiroIntroducaoPapel, simbolosExportados, validarPlano } = require("../ferramentas/rag-orquestrador-local.js");

test("corpus exclui caches e projecoes aninhadas", () => {
  const arquivos = listarArquivos();
  assert.equal(arquivos.some((arquivo) => arquivo.includes("/.rag/")), false);
  assert.equal(arquivos.some((arquivo) => arquivo.split("/").some((parte) => parte.startsWith("."))), false);
  assert.equal(arquivos.some((arquivo) => /\/benchmark-[^/]+\.js$/i.test(arquivo)), false);
});

test("chunk Markdown preserva secao e intervalo de linhas", () => {
  const chunks = criarChunks("research/exemplo.md", "---\nid: exemplo\n---\n# Um\ntexto\n## Dois\noutro\n");
  assert.deepEqual(chunks.map((c) => [c.secao, c.linha_inicio, c.linha_fim]), [
    ["cabecalho", 1, 3],
    ["Um", 4, 5],
    ["Dois", 6, 8],
  ]);
});

test("chunk limita entrada de embedding sem perder linha longa", () => {
  const longo = "x".repeat(5001);
  const chunks = criarChunks("research/longo.js", longo);
  assert.equal(chunks.length, 2);
  assert.equal(chunks.every((chunk) => chunk.texto.length <= 3200), true);
  assert.equal(chunks.map((chunk) => chunk.texto).join(""), longo);
});

test("extracao de IDs normaliza e deduplica", () => {
  assert.deepEqual(idsEm("t-121 aponta OP-414 e T-121"), ["OP-414", "T-121"]);
});

test("ID exato vence similaridade vetorial rival", () => {
  const base = [
    { id: "a", arquivo: "a.md", linha_inicio: 1, linha_fim: 2, secao: "T-121", sha256_arquivo: "a", ids: ["T-121"], papeis: [], texto: "alvo", termos: ["t-121"], embedding: [0, 1] },
    { id: "b", arquivo: "b.md", linha_inicio: 1, linha_fim: 2, secao: "vizinho", sha256_arquivo: "b", ids: [], papeis: [], texto: "vizinho", termos: ["vizinho"], embedding: [1, 0] },
  ];
  const ranking = fundirRankings(base, "T-121", [1, 0], prepararEstatisticas(base));
  assert.equal(ranking[0].chunk.id, "a");
  assert.equal(ranking[0].exata, true);
});

test("ponteiro nao vaza texto nem embedding", () => {
  const item = {
    chunk: { arquivo: "x.md", linha_inicio: 4, linha_fim: 9, secao: "X", sha256_arquivo: "abc", ids: [], texto: "segredo", embedding: [1] },
    score: 0.5,
    lexical: 1,
    semantica: 0.9,
    exata: false,
  };
  const resultado = ponteiro(item);
  assert.equal(Object.hasOwn(resultado, "texto"), false);
  assert.equal(Object.hasOwn(resultado, "embedding"), false);
  assert.deepEqual(resultado.linhas, [4, 9]);
});

test("stress test exige todos os grupos de fontes dentro do corte", () => {
  const resultados = [
    { arquivo: "a.md" },
    { arquivo: "a.md" },
    { arquivo: "alternativa.md" },
    { arquivo: "b.md" },
  ];
  const requisitos = [["a.md"], ["b.md", "alternativa.md"]];
  assert.equal(avaliarRequisitos(resultados, requisitos, 2).completo, false);
  assert.equal(avaliarRequisitos(resultados, requisitos, 3).completo, true);
  assert.deepEqual(avaliarRequisitos(resultados, requisitos, 3).posicoes, [1, 2]);
});

test("ponta a ponta so chama tarefa de respondivel quando todo fato chegou da fonte certa", () => {
  const tarefa = { fatos: [
    { fonte: "a.md", padrao: "alfa" },
    { fonte: "b.md", padrao: "beta" },
  ] };
  const parcial = avaliar(tarefa, [{ arquivo: "a.md", texto: "alfa beta" }], {});
  const completo = avaliar(tarefa, [{ arquivo: "a.md", texto: "alfa" }, { arquivo: "b.md", texto: "beta" }], {});
  assert.equal(parcial.respondivel, false);
  assert.equal(parcial.fatos_presentes, 1);
  assert.equal(completo.respondivel, true);
});

test("orquestrador separa clausulas compostas sem consultar oraculo", () => {
  assert.deepEqual(
    aspectosDaPergunta("quem produz, quem refuta o merito e quem verifica conformidade"),
    ["quem produz", "quem refuta o merito", "quem verifica conformidade"],
  );
  assert.deepEqual(
    aspectosDaPergunta("como adquirir renovar e liberar uma lease"),
    ["como adquirir renovar e liberar uma lease"],
  );
});

test("orquestrador saneia plano estruturado e remove termos genericos", () => {
  const plano = validarPlano({ consultas: [{ consulta: " onde buscar? ", termos: ["onde", "código", "codigo", "lease", "lease"] }] });
  assert.deepEqual(plano, { consultas: [{ consulta: "onde buscar?", termos: ["código", "lease"] }] });
  assert.throws(() => validarPlano({ consultas: [] }), /plano vazio/);
});

test("indice estrutural aponta simbolo exportado compativel com a pergunta", () => {
  const simbolos = simbolosExportados(
    "research/ferramentas/montar-contexto.js",
    "qual codigo materializa o contexto e o bundle?",
    10,
  );
  assert.equal(simbolos.some((item) => item.termos.includes("mountContext")), true);
  assert.equal(simbolos.every((item) => item.estrutura === "simbolo_exportado"), true);
});

test("catalogo de papeis e derivado dos arquivos ativos e aponta suas introducoes", () => {
  const catalogo = criarCatalogoPapeis();
  assert.equal(catalogo.length, 7);
  const critico = catalogo.find((item) => item.papel === "revisor-critico");
  assert.match(critico.descricao, /mérito/);
  const ponteiro = ponteiroIntroducaoPapel(critico.arquivo, "quem refuta o merito?");
  assert.deepEqual(ponteiro.linhas, [10, 14]);
  assert.equal(ponteiro.estrutura, "introducao_catalogo_papeis");
});

test("plano aceita somente fontes presentes no catalogo permitido", () => {
  const permitida = "research/governanca/papeis/revisor-critico.md";
  const plano = validarPlano({ consultas: [{ consulta: "merito", termos: ["merito"], fontes: [permitida, "segredo.md"] }] }, null, "", [permitida]);
  assert.deepEqual(plano.consultas[0].fontes, [permitida]);
});

test("catalogo de papeis e opcional e so ativa para pergunta de roteamento", () => {
  assert.equal(catalogoAplicavel("quem verifica conformidade antes da integracao?"), true);
  assert.equal(catalogoAplicavel("qual papel deve revisar isto?"), true);
  assert.equal(catalogoAplicavel("qual codigo monta o bundle?"), false);
  assert.equal(catalogoAplicavel("como adquirir e liberar uma lease?"), false);
});
