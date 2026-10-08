// research-meta
// id: research.testes.nucleo
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-09-23
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const { parseMarkdown, parseMarkdownFile, parseYamlSubset } = require("../ferramentas/metadata");
const { OwnershipError, parseOwnership, validateOwnership } = require("../ferramentas/propriedade");
const { caminhoLegado } = require("../../lib/legado");
const { parseRegistryFile } = require("../../lib/registry-parser");
const { buildGraph, renderHtml, renderIndex, validateRetractionLedger } = require("../ferramentas/projetar");
const { validateOpportunityReservations, validateResearch } = require("../ferramentas/validar");
const { assertNoRetiredDatabaseArtifacts, findRetiredDatabaseArtifacts } = require("../ferramentas/artefatos-aposentados");
const { comparePreparedClaim, prepareClaim } = require("../ferramentas/migrar");
const { createHistory } = require("../ferramentas/historico");
const { escopoDe } = require("../ferramentas/projetar-espinha");
const { dataLocal } = require("../ferramentas/metadata");
const { writeQueue } = require("../ferramentas/oportunidades");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");

// T-186: `propriedade.js` exige `origem_legada` e `hash_legado` em toda fase. Fixture que monta
// manifesto de propriedade para exercitar OUTRA regra grava uma origem legada real e declara o
// hash dela — senao o manifesto da fixture reprova no portao e o teste so passa porque filtra
// as issues por texto (medido em RES-T-186, sonda-fixtures-nucleo.js).
const ORIGEM_FIXTURE = "fontes-legadas/fixture-origem.md";
function origemLegadaDeFixture(root) {
  const alvo = path.join(root, ...ORIGEM_FIXTURE.split("/"));
  fs.mkdirSync(path.dirname(alvo), { recursive: true });
  fs.writeFileSync(alvo, "origem legada de fixture\n", "utf8");
  const hash = require("node:crypto").createHash("sha256").update(fs.readFileSync(alvo)).digest("hex");
  return { origem: ORIGEM_FIXTURE, hash };
}

test("OP-134: a escrita da fila materializa a projecao no mesmo caminho reutilizavel pela criacao", (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-op134-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const output = path.join(root, "fila-oportunidades.md");
  assert.equal(writeQueue(output), output);
  const fila = fs.readFileSync(output, "utf8");
  assert.match(fila, /# Fila de oportunidades/);
  assert.match(fila, /Total: \d+\./);
});

test("parser de front matter separa eixos e listas", () => {
  const parsed = parseMarkdown([
    "---",
    "id: EVD-A-001",
    "tipo_documento: evidencia.dossie",
    "rigor: R3",
    "modo_sustentacao:",
    "  - evidencia_computacional",
    "  - referencia_primaria",
    "relacoes:",
    "  apoia:",
    "    - '[[arquivo#^A-001]]'",
    "---",
    "corpo",
  ].join("\n"));
  assert.equal(parsed.metadata.id, "EVD-A-001");
  assert.deepEqual(parsed.metadata.modo_sustentacao, [
    "evidencia_computacional",
    "referencia_primaria",
  ]);
  assert.deepEqual(parsed.metadata.relacoes.apoia, ["[[arquivo#^A-001]]"]);
  assert.equal(parsed.body, "corpo");
});

// Z-049: o bloco `research-meta` em codigo era lido so na forma `//`, e o schema de cabecalho
// §3 sempre aceitou tambem `#`. Efeito medido em 2026-09-04: os quatro `.py` de `research/`
// que cumprem o schema devolviam `metadata.id` nulo, e com isso `researchFrameworkSource` de
// `montar-contexto.js` os recusava como `propriedade nao resolvida` — nenhuma tarefa cujo
// objeto fosse Python de `research/` podia ser montada pela porta normal.
//
// O teste aponta para os arquivos REAIS, e nao para literais fabricados aqui: um literal
// afirmaria que o parser aceita a forma que eu escrevi, e o que precisa ficar de pe e que ele
// aceita a forma que o acervo usa.
test("Z-049: cabecalho research-meta e lido com o comentario nativo da linguagem, e nao so com //", () => {
  const pythonComCabecalho = [
    "research/evidencias/gate-tautologia-rotas-16-20.py",
    "research/evidencias/op172-poder-faixa-barata-vs-cara.py",
    "research/labs/unificacao-fine-structure-alpha/codigo/espectro-squarefree-gamma-meio.py",
    "research/labs/unificacao-fine-structure-alpha/codigo/espectro-k-livre-gamma-sobre-k.py",
  ];
  for (const rel of pythonComCabecalho) {
    const alvo = path.join(PROJECT_ROOT, rel);
    if (!fs.existsSync(alvo)) continue;
    const lido = parseMarkdownFile(alvo);
    assert(lido.metadata?.id, `${rel} carrega bloco '# research-meta' e tem de resolver metadata.id`);
    assert.equal(lido.metadata.tipo_documento, "evidencia.codigo", `${rel}: o bloco inteiro tem de ser lido, nao so a primeira chave`);
  }
  // O `.js` continua valendo, inclusive com shebang antes do bloco.
  assert.equal(parseMarkdownFile(path.join(PROJECT_ROOT, "research/ferramentas/metadata.js")).metadata.id, "research.ferramentas.metadata");
  assert.equal(parseMarkdown("#!/usr/bin/env node\n// research-meta\n// id: X\nresto\n").metadata.id, "X");
  assert.equal(parseMarkdown("#!/usr/bin/env python3\n# research-meta\n# id: Y\nresto\n").metadata.id, "Y");
  assert.equal(parseMarkdown("# -*- coding: utf-8 -*-\n# research-meta\n# id: Z\nresto\n").metadata.id, "Z");

  // As duas guardas que o conserto NAO pode derrubar. A primeira e OP-197: a prosa comentada
  // que vem depois dos campos para o bloco em vez de chegar a `parseYamlSubset`, que lanca.
  const comProsa = parseMarkdown("# research-meta\n# id: W\n# compilar com gcc -O2\ncorpo\n");
  assert.equal(comProsa.metadata.id, "W");
  assert.equal(comProsa.body, "# compilar com gcc -O2\ncorpo\n");
  // A segunda: prefixo capturado, entao bloco aberto com `//` nao aceita continuacao `#`.
  const misturado = parseMarkdown("// research-meta\n// id: V\n# tipo_documento: evidencia.codigo\ncorpo\n");
  assert.equal(misturado.metadata.id, "V");
  assert.equal(misturado.metadata.tipo_documento, undefined, "linha com outro prefixo de comentario nao entra no bloco");
  // E comentario livre antes do marcador continua recusado: o schema §3 manda o bloco comecar
  // na primeira linha util, e so o preambulo obrigatorio da linguagem o precede.
  assert.equal(parseMarkdown("# nota qualquer\n# research-meta\n# id: U\ncorpo\n").metadata, null);
});

test("manifesto impede duas origens e detecta hash legado alterado", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-owner-"));
  try {
    fs.mkdirSync(path.join(root, "obsidian"));
    fs.mkdirSync(path.join(root, "research", "evidencias"), { recursive: true });
    fs.writeFileSync(path.join(root, "obsidian", "C-001.md"), "legado");
    const manifest = parseOwnership([
      "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |",
      "|---|---|---|---|---|---|---|",
      "| C-001 | research | research/evidencias/C-001.md | preparada | obsidian/C-001.md | incorreto | 2026-08-04 |",
    ].join("\n"));
    assert.throws(() => validateOwnership(manifest, root), OwnershipError);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("T-186: origem_legada e hash_legado sao obrigatorios em toda fase", () => {
  // RES-T-136 secao 2.2: o portao so exigia paridade, entao uma linha em qualquer fase podia
  // largar as DUAS colunas e a proveniencia deixava de ser conferida sem mudar norma nenhuma.
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-t186-"));
  try {
    fs.mkdirSync(path.join(root, "research"), { recursive: true });
    fs.writeFileSync(path.join(root, "research", "alvo.md"), "destino\n");
    const { origem, hash } = origemLegadaDeFixture(root);
    const fases = [["legado", "obsidian", ""], ["preparada", "obsidian", "research/alvo.md"],
      ["validada", "obsidian", "research/alvo.md"], ["migrada", "research", "research/alvo.md"]];
    const manifesto = (fase, origemAtual, destino, o, h) => parseOwnership([
      "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |",
      "|---|---|---|---|---|---|---|",
      `| X-1 | ${origemAtual} | ${destino} | ${fase} | ${o} | ${h} | 2026-09-23 |`,
    ].join("\n"));
    for (const [fase, origemAtual, destino] of fases) {
      // controle positivo: com as duas colunas, e a origem batendo, a linha passa
      assert.doesNotThrow(() => validateOwnership(manifesto(fase, origemAtual, destino, origem, hash), root), fase);
      for (const [o, h] of [["", ""], [origem, ""], ["", hash]]) {
        assert.throws(() => validateOwnership(manifesto(fase, origemAtual, destino, o, h), root),
          (error) => error instanceof OwnershipError && error.issues.some((i) => i.includes("obrigatorios em toda fase")),
          `${fase} com origem='${o}' hash='${h ? "..." : ""}' tinha de reprovar`);
      }
    }
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("projecao viva representa o REGISTRY completo", () => {
  const graph = buildGraph({ projectRoot: PROJECT_ROOT });
  // Contra o REGISTRY, e nao contra um numero escrito aqui. O teste se chama "representa o
  // REGISTRY completo": o que ele tem de afirmar e que a projecao nao PERDE claim, e um
  // literal afirma outra coisa — que o REGISTRY nao cresceu. Ele quebrou em 21/ago ao nascer
  // `C-112` da divisao de `C-097`, que e evento normal de pesquisa e nao regressao. O piso
  // continua porque parser quebrado devolvendo zero passaria numa igualdade consigo mesmo.
  const registry = parseRegistryFile(caminhoLegado(PROJECT_ROOT, "brain", "REGISTRY.md"));
  assert(registry.claims.length >= 79, "REGISTRY nao deveria encolher abaixo do medido em 2026-08-21");
  // Desde 2026-08-31 a lista e a UNIAO de `research/evidencias/brain/` com o REGISTRY, entao
  // a igualdade simples deixou de ser o enunciado certo: ela vale so ENQUANTO nao existir
  // dossie sem linha no legado. O que o teste passa a afirmar e a relacao, que continua
  // verdadeira nos dois regimes — e afirmar a relacao e o que impede a projecao de encolher
  // em silencio no dia em que os conjuntos divergirem.
  assert.equal(graph.claims.length, registry.claims.length + graph.reconciliacao.so_research.length);
  assert.equal(graph.reconciliacao.ambos + graph.reconciliacao.so_legado.length, registry.claims.length);
  assert.equal(graph.meta.stats.claims_so_legado, graph.reconciliacao.so_legado.length);
  for (const id of graph.reconciliacao.so_legado) {
    assert.equal(graph.claims.find((c) => c.id === id).presente_em, "so_legado", `${id} tem de sair marcado como so_legado`);
  }
  assert.match(renderIndex(graph), /## Reconciliacao das duas camadas/, "a distancia entre as camadas tem de ser PUBLICADA, nao so calculada");
  assert.equal(graph.retractions.length, registry.retractions.length);
  assert.equal(graph.retractions.length, 13);
  assert.equal(graph.claims.find((claim) => claim.id === "C-046").status, "retracted");
  assert(graph.frontiers.length >= 9);
  assert(graph.frontiers.find((frontier) => frontier.id === "F-05").claims.includes("C-044"));
  assert.deepEqual(buildGraph({ projectRoot: PROJECT_ROOT }), graph);
  assert.match(graph.meta.source_digest, /^[0-9a-f]{64}$/);
  assert.match(renderIndex(graph), /GERADO AUTOMATICAMENTE/);
  assert.match(renderHtml(graph), /nao e fonte cientifica/);
});

// O criterio de encerramento so podia ser exercido no regime de hoje (`so_legado > 0`), e por
// isso o defeito passou: lendo `claims_so_legado` sozinho, a projecao publicava "as duas
// camadas enumeram o mesmo conjunto" DUAS LINHAS abaixo da lista de claims que so existem em
// uma delas, no regime `so_legado == 0` com `so_research > 0`. O mecanismo escrito para tornar
// esse dia visivel era o que mentia nele. O teste percorre os quatro regimes, e nao so o vivo.
test("criterio de encerramento nao declara coincidencia enquanto qualquer camada divergir", () => {
  const grafo = (so_legado, so_research, entidades_migradas) => ({
    claims: [], retractions: [], objectives: [], frontiers: [], external_sources: [], connections: [],
    reconciliacao: {
      ambos: 70,
      so_legado: Array.from({ length: so_legado }, (_, i) => `C-${i}`),
      so_research: Array.from({ length: so_research }, (_, i) => `R-${i}`),
      divergencias_de_id: [],
    },
    meta: { stats: {
      claims_confirmed: 0, claims_partial: 0, claims_retracted: 0, claims_contested: 0,
      claims_registry_contradiction: 0, claims_with_external_neighbours: 0, retractions_total: 0,
      claims_em_ambos: 70, claims_so_legado: so_legado, claims_so_research: so_research,
      entidades_total: 630, entidades_migradas,
    } },
  });
  const COINCIDE = /As duas camadas enumeram o mesmo conjunto/;
  assert.doesNotMatch(renderIndex(grafo(10, 0, 0)), COINCIDE, "so_legado>0 diverge");
  assert.doesNotMatch(renderIndex(grafo(0, 3, 0)), COINCIDE, "so_research>0 diverge: era este o regime que mentia");
  assert.doesNotMatch(renderIndex(grafo(4, 3, 0)), COINCIDE, "as duas divergem");
  assert.match(renderIndex(grafo(0, 0, 12)), COINCIDE, "sem divergencia, a coincidencia de enumeracao e verdadeira");
  // A segunda metade publica a CONDICAO restante, nao o estado parcial como se bastasse.
  assert.match(renderIndex(grafo(0, 0, 12)), /pode cair quando as 618 entidades restantes alcancarem a fase `migrada`/);
  assert.match(renderIndex(grafo(0, 0, 629)), /pode cair quando a entidade restante alcancar a fase `migrada`/);
  assert.doesNotMatch(renderIndex(grafo(0, 0, 629)), /pode cair quando 629 das 630 entidades/);
  assert.match(renderIndex(grafo(0, 0, 630)), /todas as entidades estao em/);
  assert.match(renderIndex(grafo(10, 0, 0)), /nenhuma das 630 entidades do manifesto alcancou a fase `migrada`/);
});

// `AGENTS.md` §2.4 e "Todo numero cita sua fonte"; a regra de que o legado segue autoritativo
// enquanto a fase nao for `migrada` esta em `AGENTS.md`, sob "## 4. Onde esta a norma". A
// projecao citou o endereco errado na superficie mais lida do projeto — o teste ancora o certo.
test("a projecao cita a norma de autoridade no endereco que existe", () => {
  const agents = fs.readFileSync(path.join(PROJECT_ROOT, "AGENTS.md"), "utf8").split("\n");
  // Historico da ancora: 252 -> 254 em 2026-09-09 (T-176), quando `08d73f8e` acrescentou 2
  // linhas a 2.5; e de novo em 2026-10-08 (Z-096), quando a norma desceu de linha e
  // `agents[253]` passou a ler a linha de `npm run legado:*`. Duas derivas, nenhuma regressao.
  // A ancora agora e por TEXTO, como a catraca de `catraca-normativa.js` faz: reprova remocao
  // e tolera adicao. O numero que a projecao publica e conferido contra a linha MEDIDA.
  const linha24 = agents.findIndex((l) => /^### 2\.4 Todo n[uú]mero cita sua fonte/.test(l));
  const secao4 = agents.findIndex((l) => /^## 4\. Onde est[aá] a norma/.test(l));
  const secao5 = agents.findIndex((l, i) => i > secao4 && /^## /.test(l));
  const norma = agents.findIndex((l) => /continua autoritativo enquanto a entidade estiver em/.test(l));
  assert.ok(linha24 >= 0, "§2.4 (fonte de numero) tem de existir em AGENTS.md");
  assert.ok(secao4 >= 0, "a secao 4 tem de existir em AGENTS.md");
  assert.ok(norma > secao4 && (secao5 < 0 || norma < secao5), "a norma de autoridade tem de estar sob a secao 4, nao em §2.4");
  const index = renderIndex(buildGraph({ projectRoot: PROJECT_ROOT }));
  assert.doesNotMatch(index, /AGENTS\.md` §2\.4/, "a projecao nao pode enderecar a autoridade do legado em §2.4");
  assert.match(index, new RegExp(`AGENTS\\.md\`:${norma + 1}\\b`), `a projecao tem de citar AGENTS.md:${norma + 1}`);
});

test("ledger de retratacoes divergente bloqueia a projecao", () => {
  assert.throws(() => validateRetractionLedger([{ id: "R-01" }, { id: "R-02" }], "R-01 | data | claim | motivo\nR-03 | data | claim | motivo"), (error) => error.code === "RETRACTION_LEDGER_DIVERGED");
});

test("validador rejeita classificacoes derivadas declaradas", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-schema-"));
  try {
    fs.mkdirSync(path.join(root, "research", "migracao"), { recursive: true });
    fs.writeFileSync(
      path.join(root, "research", "migracao", "propriedade.md"),
      [
        "---",
        "id: MIG-PROPRIEDADE",
        "tipo_documento: governanca.protocolo",
        "estado_documental: ativo",
        "autoria: Guilherme Farias Lima",
        "---",
        "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |",
        "|---|---|---|---|---|---|---|",
      ].join("\n"),
    );
    fs.writeFileSync(
      path.join(root, "research", "invalido.md"),
      [
        "---",
        "id: DOC-INVALIDO",
        "tipo_documento: estudo.relatorio",
        "estado_documental: final",
        "autoria: Guilherme Farias Lima",
        "fato_cientifico: true",
        "---",
      ].join("\n"),
    );
    const result = validateResearch(root);
    assert.equal(result.ok, false);
    assert(result.issues.some((issue) => issue.includes("classificacao derivada")));
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("isencao da linhagem vale na fase preparada e cai na fase migrada", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-linhagem-"));
  const destino = "research/linhagens/tst/TST-prova.md";
  const legado = origemLegadaDeFixture(root);
  const manifesto = (fase) => [
    "---", "id: MIG-PROPRIEDADE", "tipo_documento: governanca.protocolo", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "criado_em: 2026-08-11", "atualizado_em: 2026-08-11", "---", "",
    "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |",
    "|---|---|---|---|---|---|---|",
    // origem_atual segue a fase: o legado so deixa de ser autoritativo em `migrada`
    `| TST-PROVA | ${fase === "migrada" ? "research" : "obsidian"} | ${destino} | ${fase} | ${legado.origem} | ${legado.hash} | 2026-08-11 |`,
  ].join("\n");
  const provaSemEstado = [
    "---", "id: TST-PROVA", "tipo_documento: formal.prova", "estado_documental: em_revisao",
    "autoria: Guilherme Farias Lima", "criado_em: 2026-08-11", "atualizado_em: 2026-08-11", "---", "",
    // wikilink na convencao do Obsidian: nome nu, que so resolve por busca no cofre legado
    "corpo verbatim citando [[um-arquivo-que-nao-existe-aqui]]",
  ].join("\n");
  const caminhoManifesto = path.join(root, "research", "migracao", "propriedade.md");
  const falhas = (fase) => {
    fs.writeFileSync(caminhoManifesto, manifesto(fase));
    return validateResearch(root).issues.filter((issue) => issue.includes("TST-prova"));
  };
  try {
    fs.mkdirSync(path.join(root, "research", "migracao"), { recursive: true });
    fs.mkdirSync(path.join(root, "research", "linhagens", "tst"), { recursive: true });
    fs.writeFileSync(path.join(root, destino), provaSemEstado);
    createHistory(path.join(root, destino), {
      motivo: "fixture de linhagem preparada, criada pelo proprio caso de teste",
      papel: "arquiteto", origem: "nucleo.test.js", data: "2026-08-11", root,
    });

    // Copia fiel: o legado ainda e autoritativo, e a preparacao transcreve sem atribuir.
    assert.deepEqual(falhas("preparada"), []);
    assert.deepEqual(falhas("validada"), []);

    // Autoridade transferida: as regras plenas voltam, e o documento nao as cumpre.
    const aposMigrar = falhas("migrada");
    assert(aposMigrar.some((issue) => issue.includes("formal.prova exige estado_prova")));
    assert(aposMigrar.some((issue) => issue.includes("um-arquivo-que-nao-existe-aqui")));

    // Fora do manifesto nao ha fase — logo nao ha isencao, mesmo estando sob linhagens/.
    fs.writeFileSync(caminhoManifesto, manifesto("preparada").replace(/^\| TST-PROVA .*$/m, ""));
    assert(validateResearch(root).issues.some((issue) => issue.includes("formal.prova exige estado_prova")));
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("projecao da espinha falha alto quando o dossie nao declara escopo", () => {
  const corpo = (linhas) => linhas.join(String.fromCharCode(10));
  const comEscopo = { relativo: "d.md", body: corpo(["## Estado legado", "", "- Status: CONFIRMED", "- Escopo: F-09", ""]) };
  assert.equal(escopoDe(comEscopo), "F-09");
  // Sem escopo o claim sairia da fronteira sem deixar rastro. Perder claim em silencio e
  // pior que a projecao nao rodar, entao o leitor tem de estourar.
  const semEscopo = { relativo: "d.md", body: corpo(["## Estado legado", "", "- Status: CONFIRMED", ""]) };
  assert.throws(() => escopoDe(semEscopo), /sem 'Escopo'/);
});

test("data civil usa o fuso do projeto, nao UTC", () => {
  // 12/ago 02:58Z ainda e 11/ago em -03:00. Carimbar UTC datava os documentos um dia a
  // frente do resto do acervo por tres horas todo dia — e isso chegou a acontecer.
  assert.equal(dataLocal(new Date("2026-08-12T02:58:59Z")), "2026-08-11");
  assert.equal(dataLocal(new Date("2026-08-12T03:00:01Z")), "2026-08-12");
});

test("parecer bloqueante aberto impede a entidade de chegar a migrada", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-parecer-"));
  const legado = origemLegadaDeFixture(root);
  const linha = (fase) => `| C-999 | ${fase === "migrada" ? "research" : "obsidian"} | research/evidencias/C-999.md | ${fase} | ${legado.origem} | ${legado.hash} | 2026-08-11 |`;
  const manifesto = (fase) => [
    "---", "id: MIG-PROPRIEDADE", "tipo_documento: governanca.protocolo", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "criado_em: 2026-08-11", "atualizado_em: 2026-08-11", "---", "",
    "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |",
    "|---|---|---|---|---|---|---|", linha(fase),
  ].join(String.fromCharCode(10));
  const parecer = (estado, severidade) => [
    "---", "id: RC-C-999", "tipo_documento: avaliacao.revisao_critica", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "alvo_entidade: C-999", `severidade: ${severidade}`, `estado: ${estado}`,
    "criado_em: 2026-08-11", "atualizado_em: 2026-08-11", "---", "", "# RC-C-999", "",
  ].join(String.fromCharCode(10));
  const dossie = [
    "---", "id: EVD-C-999", "tipo_documento: evidencia.dossie", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "criado_em: 2026-08-11", "atualizado_em: 2026-08-11",
    "alvo: C-999", "tipo_enunciado: medicao", "estado_epistemico: apoiado", "rigor: R2",
    "originalidade: nao_avaliada", "modo_sustentacao:", "  - evidencia_computacional", "---", "", "corpo", "",
  ].join(String.fromCharCode(10));

  const bloqueada = (fase, estado, severidade) => {
    fs.writeFileSync(path.join(root, "research", "migracao", "propriedade.md"), manifesto(fase));
    fs.writeFileSync(path.join(root, "research", "revisoes", "RC-C-999-x.md"), parecer(estado, severidade));
    return validateResearch(root).issues.some((issue) => issue.includes("parecer bloqueante aberto"));
  };

  try {
    for (const dir of ["migracao", "revisoes", "evidencias"]) fs.mkdirSync(path.join(root, "research", dir), { recursive: true });
    fs.writeFileSync(path.join(root, "research", "evidencias", "C-999.md"), dossie);
    for (const [nome, arquivo] of [["C-999", "evidencias/C-999.md"], ["RC-C-999-x", "revisoes/RC-C-999-x.md"]]) {
      fs.writeFileSync(path.join(root, "research", `${arquivo.slice(0, -3)}.log.md`), "");
    }

    // Em `validada` o legado ainda manda, e o parecer nao impede nada: ele existe para
    // barrar a transferencia de autoridade, nao a copia.
    assert.equal(bloqueada("validada", "aberta", "bloqueante"), false);

    // Em `migrada` o parecer aberto e bloqueante fecha a porta.
    assert.equal(bloqueada("migrada", "aberta", "bloqueante"), true);

    // Fechar o parecer levanta o bloqueio; rebaixar a severidade tambem — `maior` e
    // registro, nao porta.
    assert.equal(bloqueada("migrada", "resolvida", "bloqueante"), false);
    assert.equal(bloqueada("migrada", "aberta", "maior"), false);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("parser YAML recusa chaves duplicadas", () => {
  assert.throws(() => parseYamlSubset("id: A\nid: B", "fixture"), /chave duplicada/);
});

test("OP-411: oportunidade escrita a mao sem reserva falha no preflight", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-op411-"));
  try {
    const dir = path.join(root, "research", "oportunidades");
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "RESERVAS.jsonl"), `${JSON.stringify({ numero: 1, id: "OP-001", reservado_em: "2026-08-25T00:00:00Z" })}\n`);
    fs.writeFileSync(path.join(dir, "OP-001-reservada.md"), "---\nid: OP-001\ntipo_documento: investigacao.oportunidade\n---\n");
    fs.writeFileSync(path.join(dir, "OP-002-manual.md"), "---\nid: OP-002\ntipo_documento: investigacao.oportunidade\n---\n");
    const issues = [];
    validateOpportunityReservations(root, issues);
    assert.equal(issues.some((issue) => issue.includes("OP-001")), false);
    assert.equal(issues.filter((issue) => issue.includes("OP-002 ausente de RESERVAS.jsonl")).length, 1);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("brain.db e arquivos auxiliares bloqueiam startup e preflight", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-retired-db-"));
  try {
    const directory = path.join(root, "qualquer", "lugar");
    fs.mkdirSync(directory, { recursive: true });
    fs.writeFileSync(path.join(directory, "brain.db-wal"), "aposentado");
    assert.deepEqual(findRetiredDatabaseArtifacts(root), ["qualquer/lugar/brain.db-wal"]);
    assert.throws(() => assertNoRetiredDatabaseArtifacts(root), (error) => error.code === "RETIRED_BRAIN_DATABASE_PRESENT");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("promover transfere as DUAS colunas e recusa nos quatro portoes", () => {
  // `migrar.js promote` nasceu em 2026-08-31 porque nao existia rota nenhuma para a fase
  // `migrada`: as tres escritas em `propriedade.md` eram todas de insercao e todas gravavam
  // `preparada`. O que este teste protege nao e o caminho feliz — e as RECUSAS, porque um
  // comando de promocao sem portao e pior que promover a mao: parece conferido.
  const { promoteEntity } = require("../ferramentas/migrar.js");
  const { createHistory } = require("../ferramentas/historico.js");
  const crypto = require("node:crypto");
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-promote-"));

  // Origem legada REAL: `validateOwnership` confere que o arquivo existe e que o hash
  // registrado bate com o conteudo, entao um placeholder de hash fixo nao sobrevive a
  // `validateResearch` rodando de verdade (OP-530: antes o retorno era descartado e isso
  // nunca era testado).
  fs.mkdirSync(path.join(root, "fontes-legadas"), { recursive: true });
  fs.writeFileSync(path.join(root, "fontes-legadas", "x.md"), "conteudo legado de teste\n", "utf8");
  const hashLegado = crypto.createHash("sha256").update(fs.readFileSync(path.join(root, "fontes-legadas", "x.md"))).digest("hex");

  const linha = (ent, origem, fase, destino) =>
    `| ${ent} | ${origem} | ${destino} | ${fase} | fontes-legadas/x.md | ${hashLegado} | 2026-08-31T00:00:00Z |`;
  const manifesto = (linhas) => [
    "---", "id: propriedade:test", "tipo_documento: governanca.protocolo", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "criado_em: 2026-08-31", "atualizado_em: 2026-08-31", "---", "",
    "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |",
    "|---|---|---|---|---|---|---|", ...linhas, "", "## Regras da tabela", "", "Teste.", "",
  ].join(String.fromCharCode(10));
  const propriedadePath = path.join(root, "research", "migracao", "propriedade.md");
  let propriedadeHistoriada = false;
  const escrever = (linhas) => {
    fs.mkdirSync(path.join(root, "research", "migracao"), { recursive: true });
    fs.writeFileSync(propriedadePath, manifesto(linhas), "utf8");
    // Companheiro de historico criado uma vez so: digest desatualizado depois de reescritas
    // subsequentes e apenas WARNING em `validar.js` (nao derruba `ok`), o que importa para
    // `validateResearch` e o par existir.
    if (!propriedadeHistoriada) {
      createHistory(propriedadePath, { motivo: "manifesto de teste para exercitar as guardas de promocao", papel: "arquiteto", origem: "nucleo.test.js", root });
      propriedadeHistoriada = true;
    }
  };
  // `historia: false` cria o dossie SEM historico companheiro: usado no teste da guarda de
  // pos-escrita (PROMOCAO_INVALIDA) para induzir uma reprovacao real do validador depois que
  // a entidade sai de `FASES_ISENTAS`.
  const dossie = (ent, { historia = true } = {}) => {
    const dir = path.join(root, "research", "evidencias", "brain", ent);
    fs.mkdirSync(dir, { recursive: true });
    const alvo = path.join(dir, "evidencia.md");
    fs.writeFileSync(alvo, [
      "---", "id: EVD-" + ent, "tipo_documento: evidencia.saida_bruta", "estado_documental: ativo",
      "autoria: Guilherme Farias Lima", "criado_em: 2026-08-31", "atualizado_em: 2026-08-31", "---",
      "", "# EVD-" + ent, "",
    ].join(String.fromCharCode(10)), "utf8");
    if (historia && !fs.existsSync(alvo.slice(0, -3) + ".log.md")) {
      createHistory(alvo, { motivo: "dossie de teste para exercitar as guardas de promocao", papel: "arquiteto", origem: "nucleo.test.js", root });
    }
    return `research/evidencias/brain/${ent}/evidencia.md`;
  };
  const argsOk = { projectRoot: root, ator: "arquiteto", motivo: "causa declarada com mais de trinta caracteres para passar na guarda" };

  try {
    // --- portao: entidade fora do manifesto
    escrever([linha("TST-001", "obsidian", "preparada", dossie("TST-001"))]);
    assert.throws(() => promoteEntity({ ...argsOk, entityId: "TST-404" }), (e) => e.code === "OWNERSHIP_MISSING");

    // --- portao 1: fase nao promovivel (ja migrada, e tambem `legado`)
    escrever([linha("TST-001", "research", "migrada", dossie("TST-001"))]);
    assert.throws(() => promoteEntity({ ...argsOk, entityId: "TST-001" }), (e) => e.code === "FASE_NAO_PROMOVIVEL");
    escrever([linha("TST-001", "obsidian", "legado", dossie("TST-001"))]);
    assert.throws(() => promoteEntity({ ...argsOk, entityId: "TST-001" }), (e) => e.code === "FASE_NAO_PROMOVIVEL");

    // --- portao 4: destino declarado que nao existe em disco
    escrever([linha("TST-002", "obsidian", "preparada", "research/evidencias/brain/TST-002/evidencia.md")]);
    assert.throws(() => promoteEntity({ ...argsOk, entityId: "TST-002" }), (e) => e.code === "DESTINO_AUSENTE");

    // --- guardas de chamada: promover sem dizer quem, ou sem dizer por que
    escrever([linha("TST-001", "obsidian", "preparada", dossie("TST-001"))]);
    assert.throws(() => promoteEntity({ projectRoot: root, entityId: "TST-001", motivo: argsOk.motivo }), (e) => e.code === "INVALID_ARGUMENT");
    assert.throws(() => promoteEntity({ projectRoot: root, entityId: "TST-001", ator: "arquiteto", motivo: "curto" }), (e) => e.code === "INVALID_ARGUMENT");

    // --- portao 3: parecer bloqueante aberto contra a entidade
    const revisoes = path.join(root, "research", "revisoes");
    fs.mkdirSync(revisoes, { recursive: true });
    const rcPath = path.join(revisoes, "RC-TST-001-teste.md");
    fs.writeFileSync(rcPath, [
      "---", "id: RC-TST-001", "tipo_documento: avaliacao.revisao_critica", "estado_documental: ativo",
      "autoria: Guilherme Farias Lima", "alvo_entidade: TST-001", "severidade: bloqueante", "estado: aberta",
      "criado_em: 2026-08-31", "atualizado_em: 2026-08-31", "---", "", "# RC-TST-001", "",
    ].join(String.fromCharCode(10)), "utf8");
    createHistory(rcPath, { motivo: "parecer de teste para exercitar o portao 3 de promocao", papel: "arquiteto", origem: "nucleo.test.js", root });
    assert.throws(() => promoteEntity({ ...argsOk, entityId: "TST-001" }), (e) => e.code === "PARECER_BLOQUEANTE_ABERTO");

    // OP-580: a faixa precisa bloquear tanto a promocao quanto o backstop.
    const parecerExato = fs.readFileSync(rcPath, "utf8");
    fs.writeFileSync(rcPath, parecerExato.replace("alvo_entidade: TST-001", "alvo_entidade: TST-000..TST-002"));
    assert.throws(() => promoteEntity({ ...argsOk, entityId: "TST-001" }), (e) => e.code === "PARECER_BLOQUEANTE_ABERTO");
    escrever([linha("TST-001", "research", "migrada", dossie("TST-001"))]);
    assert(validateResearch(root).issues.some((i) => i.includes("TST-001 em fase migrada com parecer bloqueante aberto")));
    for (const alvoFora of ["TST-002..TST-003", "C-000..C-002"]) {
      fs.writeFileSync(rcPath, parecerExato.replace("alvo_entidade: TST-001", "alvo_entidade: " + alvoFora));
      assert(!validateResearch(root).issues.some((i) => i.includes("TST-001 em fase migrada com parecer bloqueante aberto")));
    }
    escrever([linha("TST-001", "obsidian", "preparada", dossie("TST-001"))]);
    fs.writeFileSync(rcPath, parecerExato.replace("alvo_entidade: TST-001", "alvo_entidade: TST-000..TST-002"));

    // --- caminho feliz, com o parecer resolvido: AS DUAS colunas mudam juntas
    fs.writeFileSync(path.join(revisoes, "RC-TST-001-teste.md"),
      fs.readFileSync(path.join(revisoes, "RC-TST-001-teste.md"), "utf8").replace("estado: aberta", "estado: resolvida"), "utf8");
    const seco = promoteEntity({ ...argsOk, entityId: "TST-001", seco: true });
    assert.equal(seco.seco, true);
    assert.match(fs.readFileSync(path.join(root, "research", "migracao", "propriedade.md"), "utf8"), /preparada/,
      "--seco nao pode escrever: simulacao que grava e pior que nenhuma");

    const feito = promoteEntity({ ...argsOk, entityId: "TST-001" });
    assert.equal(feito.de, "preparada");
    assert.equal(feito.para, "migrada");
    const depois = fs.readFileSync(path.join(root, "research", "migracao", "propriedade.md"), "utf8");
    const alvo = depois.split(String.fromCharCode(10)).find((l) => l.includes("TST-001"));
    assert.match(alvo, /\| migrada \|/, "a fase tem de virar migrada");
    assert.match(alvo, /\| research \|/, "origem_atual tem de virar research junto: propriedade.js exige o par");
    assert.doesNotMatch(alvo, /obsidian/, "deixar origem_atual em obsidian com fase migrada derruba o validador");

    // --- guarda POS-escrita (OP-530): promocao que o validador reprova tem de ser DESFEITA.
    // TST-003 sai de `preparada` promovivel, mas o dossie nao tem historico companheiro —
    // ao sair de `FASES_ISENTAS` isso vira reprovacao real de `validateResearch`. Antes do
    // conserto de OP-530 o retorno de `validateResearch` era descartado e este cenario
    // gravava `migrada` mesmo com o repositorio invalido.
    escrever([
      linha("TST-001", "research", "migrada", "research/evidencias/brain/TST-001/evidencia.md"),
      linha("TST-003", "obsidian", "preparada", dossie("TST-003", { historia: false })),
    ]);
    assert.throws(() => promoteEntity({ ...argsOk, entityId: "TST-003" }), (e) => e.code === "PROMOCAO_INVALIDA");
    const posGuarda = fs.readFileSync(path.join(root, "research", "migracao", "propriedade.md"), "utf8");
    const linhaTst003 = posGuarda.split(String.fromCharCode(10)).find((l) => l.includes("TST-003"));
    assert.match(linhaTst003, /\| preparada \|/, "reprovado pelo validador, TST-003 tem de VOLTAR a preparada");
    assert.match(linhaTst003, /\| obsidian \|/, "a escrita desfeita tem de restaurar origem_atual tambem");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

// PORTAO 2 (`DOSSIE_DIVERGE`), a cobertura que faltava — OP-579, achado 2 de RC-T-128.
//
// O portao vive atras de `if (/^C-[0-9]+$/.test(entityId))`, e o caso acima so usa `TST-NNN`:
// nenhuma daquelas entidades casa com o padrao, entao `comparePreparedClaim` nunca era chamada
// de dentro de `promoteEntity` em teste — nem no vermelho nem no verde. Ate 2026-08-31 quem
// exercitava a recusa era uma execucao ad-hoc contra `C-073` em producao; o dossie de `C-073`
// foi consertado em 03/set e com ele desapareceu o unico caso que a demonstrava.
//
// Por isso este bloco atravessa o portao NAS DUAS DIRECOES. So a recusa nao bastaria: um portao
// que recusa tudo tambem passa num teste que so mede recusa, e o caso convergente e o que prova
// que `comparacao.aplicavel` chega a `true` e que o verde passa POR DENTRO da comparacao.
test("portao 2 de promote: dossie que diverge do legado e recusado, e o convergente atravessa", () => {
  const { promoteEntity } = require("../ferramentas/migrar.js");
  const semear = (root) => {
    fs.mkdirSync(path.join(root, "obsidian", "brain"), { recursive: true });
    fs.mkdirSync(path.join(root, "research", "migracao"), { recursive: true });
    // Mesma fixture do caso de preparacao logo abaixo: a COPIA vem da raiz legada real, e o
    // destino fica em `obsidian/` para exercitar que a ferramenta resolve as duas raizes.
    fs.copyFileSync(caminhoLegado(PROJECT_ROOT, "brain", "REGISTRY.md"), path.join(root, "obsidian", "brain", "REGISTRY.md"));
    const ownership = path.join(root, "research", "migracao", "propriedade.md");
    fs.writeFileSync(ownership, [
      "---", "id: propriedade:test", "tipo_documento: governanca.protocolo", "estado_documental: ativo",
      "autoria: Guilherme Farias Lima", "criado_em: 2026-08-05", "atualizado_em: 2026-08-05", "---", "",
      "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |",
      "|---|---|---|---|---|---|---|", "", "## Regras da tabela", "", "Teste.", "",
    ].join(String.fromCharCode(10)), "utf8");
    createHistory(ownership, { motivo: "fixture de teste do manifesto de propriedade, criada pelo proprio caso", papel: "arquiteto", origem: "nucleo.test.js", data: "2026-08-05", root });
    // `prepareClaim` e quem grava os tres digests legados no dossie: sao eles que
    // `comparePreparedClaim` confere. Escrever a linha a mao pularia o objeto do teste.
    assert.equal(prepareClaim({ projectRoot: root, claimId: "C-046", statementType: "resultado_computacional", rigor: "R1", originality: "nao_avaliada", supportModes: ["evidencia_computacional"] }).ok, true);
    return ownership;
  };
  const argsOk = { ator: "arquiteto", motivo: "causa declarada com mais de trinta caracteres para passar na guarda" };

  // --- recusa: o REGISTRY deriva DEPOIS da preparacao, e `legado_registry_sha256` para de bater
  const rootRuim = fs.mkdtempSync(path.join(os.tmpdir(), "promote-portao2-ruim-"));
  try {
    const ownership = semear(rootRuim);
    fs.appendFileSync(path.join(rootRuim, "obsidian", "brain", "REGISTRY.md"), String.fromCharCode(10));
    const antes = fs.readFileSync(ownership, "utf8");
    assert.throws(() => promoteEntity({ ...argsOk, projectRoot: rootRuim, entityId: "C-046" }), (e) => e.code === "DOSSIE_DIVERGE" && /REGISTRY mudou/.test(e.message));
    assert.equal(fs.readFileSync(ownership, "utf8"), antes,
      "o portao 2 recusa ANTES de escrever: o ledger tem de sair byte a byte identico");
  } finally {
    fs.rmSync(rootRuim, { recursive: true, force: true });
  }

  // --- convergente: o portao e atravessado, e `aplicavel` prova que ele foi de fato consultado
  const rootBom = fs.mkdtempSync(path.join(os.tmpdir(), "promote-portao2-bom-"));
  try {
    const ownership = semear(rootBom);
    const feito = promoteEntity({ ...argsOk, projectRoot: rootBom, entityId: "C-046" });
    assert.equal(feito.comparacao.aplicavel, true, "C-046 casa com ^C-[0-9]+$: o portao 2 TEM de ter sido consultado");
    assert.equal(feito.comparacao.ok, true);
    assert.deepEqual(feito.comparacao.issues, []);
    const linha = fs.readFileSync(ownership, "utf8").split(String.fromCharCode(10)).find((l) => l.includes("C-046"));
    assert.match(linha, /\| migrada \|/);
    assert.match(linha, /\| research \|/);
  } finally {
    fs.rmSync(rootBom, { recursive: true, force: true });
  }
});

test("preparacao de claim exige classificacao e compara shadow read sem mudar autoridade", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-migration-"));
  try {
    fs.mkdirSync(path.join(root, "obsidian", "brain"), { recursive: true });
    fs.mkdirSync(path.join(root, "research", "migracao"), { recursive: true });
    // A COPIA vem da raiz legada real (`legacy/` hoje); o DESTINO fica em `obsidian/` de
    // proposito, porque o sandbox existe para exercitar que a ferramenta resolve as duas
    // raizes. Literal na origem foi o que quebrou este teste entre 18 e 21/ago (`OP-317`).
    fs.copyFileSync(caminhoLegado(PROJECT_ROOT, "brain", "REGISTRY.md"), path.join(root, "obsidian", "brain", "REGISTRY.md"));
    fs.writeFileSync(path.join(root, "research", "migracao", "propriedade.md"), [
      "---", "id: propriedade:test", "tipo_documento: governanca.protocolo", "estado_documental: ativo", "autoria: Guilherme Farias Lima",
      "criado_em: 2026-08-05", "atualizado_em: 2026-08-05", "---", "",
      "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |", "|---|---|---|---|---|---|---|", "", "## Regras da tabela", "", "Teste.", "",
    ].join("\n"));
    createHistory(path.join(root, "research", "migracao", "propriedade.md"), {
      motivo: "fixture de teste do manifesto de propriedade, criada pelo proprio caso de teste",
      papel: "arquiteto", origem: "nucleo.test.js", data: "2026-08-05", root,
    });
    const prepared = prepareClaim({ projectRoot: root, claimId: "C-046", statementType: "resultado_computacional", rigor: "R1", originality: "nao_avaliada", supportModes: ["evidencia_computacional"] });
    assert.equal(prepared.ok, true);
    // OP-628: ok sozinho nao acusa deriva de historico, que e aviso.
    const validation = validateResearch(root);
    assert.equal(validation.ok, true);
    assert.deepEqual(validation.warnings, []);
    const { readEntries } = require("../ferramentas/historico");
    const entries = readEntries(path.join(root, "research", "migracao", "propriedade.log.md"));
    assert.equal(entries.length, 2);
    assert.equal(entries.at(-1)[3], "migrar.js prepare-claim C-046");
    assert.equal(entries.at(-1)[6], require("node:crypto").createHash("sha256")
      .update(fs.readFileSync(path.join(root, "research", "migracao", "propriedade.md")))
      .digest("hex").slice(0, 12));
    const ownership = fs.readFileSync(path.join(root, "research", "migracao", "propriedade.md"), "utf8");
    assert.match(ownership, /\| C-046 \| obsidian \| research\/evidencias\/brain\/C-046\/evidencia\.md \| preparada \|/);
    fs.appendFileSync(path.join(root, "obsidian", "brain", "REGISTRY.md"), "\n");
    const diverged = comparePreparedClaim({ projectRoot: root, claimId: "C-046" });
    assert.equal(diverged.ok, false);
    assert(diverged.issues.some((issue) => issue.includes("REGISTRY mudou")));
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

// A quarta raiz. `fontes-legadas/` guarda as 547 origens declaradas no manifesto, e existe para
// que `legacy/` possa ser apagada sem que a regra de `propriedade.js` (a origem tem de existir e
// bater o hash) perca o objeto que confere. Ate 2026-08-26 `normalizeWikiTarget` conhecia so
// `research/`, `obsidian/` e `legacy/`, entao wikilink para a raiz nova resolvia relativo ao
// arquivo que o cita e nunca fechava — `AGENTS.md` declarava isso como limitacao conhecida.
test("wikilink para fontes-legadas resolve como raiz de projeto", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "wiki-fontes-"));
  try {
    fs.mkdirSync(path.join(root, "fontes-legadas", "brain"), { recursive: true });
    fs.mkdirSync(path.join(root, "research", "evidencias"), { recursive: true });
    fs.writeFileSync(path.join(root, "fontes-legadas", "brain", "REGISTRY.md"), "origem preservada");

    const doc = (corpo) => [
      "---", "id: C-777", "tipo_documento: evidencia.dossie", "estado_documental: ativo",
      "autoria: Guilherme Farias Lima", "criado_em: 2026-08-26", "atualizado_em: 2026-08-26",
      "---", "", "# C-777 — dossie de teste", "", corpo, "",
    ].join("\n");
    const alvo = path.join(root, "research", "evidencias", "C-777.md");
    const log = alvo.replace(/[.]md$/, ".log.md");
    const historico = [
      "# Historico", "", "## Entradas", "",
      "| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |",
      "|--:|------|-------|--------|--------------|--------|---------------|", "",
    ].join("\n");

    // a raiz nova resolve, e o wikilink nao vira erro
    fs.writeFileSync(alvo, doc("Origem em [[fontes-legadas/brain/REGISTRY.md]]."));
    fs.writeFileSync(log, historico);
    const bom = validateResearch(root);
    assert.equal(bom.issues.filter((i) => /Wikilink nao resolvido/.test(i)).length, 0,
      "wikilink para a quarta raiz tem de resolver: " + JSON.stringify(bom.issues));

    // e o portao continua acusando alvo que nao existe de verdade, sob a mesma raiz
    fs.writeFileSync(alvo, doc("Origem em [[fontes-legadas/brain/NAO-EXISTE.md]]."));
    const ruim = validateResearch(root);
    assert.equal(ruim.issues.filter((i) => /Wikilink nao resolvido/.test(i)).length, 1,
      "a raiz nova nao pode virar passe livre");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("OP-120 e OP-465: wikilink em codigo literal nao e resolvido", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "wiki-literal-"));
  try {
    fs.mkdirSync(path.join(root, "research", "migracao"), { recursive: true });
    fs.writeFileSync(path.join(root, "research", "migracao", "propriedade.md"), [
      "---", "id: MIG-PROPRIEDADE", "tipo_documento: governanca.protocolo", "estado_documental: ativo",
      "autoria: Guilherme Farias Lima", "criado_em: 2026-08-28", "atualizado_em: 2026-08-28", "---", "",
      "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |",
      "|---|---|---|---|---|---|---|", "",
    ].join("\n"));
    const doc = path.join(root, "research", "literal.md");
    fs.writeFileSync(doc, [
      "---", "id: DOC-LITERAL", "tipo_documento: governanca.protocolo", "estado_documental: ativo",
      "autoria: Guilherme Farias Lima", "criado_em: 2026-08-28", "atualizado_em: 2026-08-28", "---", "",
      "Inline: `[[nao-existe-inline]]`.", "", "```text", "[[nao-existe-fence]]", "```", "",
      "    [[nao-existe-indentado]]", "", "Referencia real: [[nao-existe-prosa]].", "",
    ].join("\n"));
    const issues = validateResearch(root).issues.filter((issue) => issue.includes("Wikilink nao resolvido"));
    assert.deepEqual(issues.map((issue) => issue.match(/\[\[.*?\]\]/)[0]), ["[[nao-existe-prosa]]"]);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

// OP-755 (T-192): evento de tarefa e historico `.log.md` sao append-only. Um wikilink quebrado
// ali nao tem canal de correcao — reescrever o arquivo e proibido —, e em 2026-09-23 isso deixou
// o preflight vermelho para sempre com 5 falso-positivos. A isencao vale so para esses dois
// portadores: o mesmo link quebrado em documento comum continua acusado.
test("OP-755: wikilink quebrado em evento de tarefa e em .log.md nao e acusado; em .md comum e", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "wiki-append-only-"));
  try {
    const cabecalho = (id, tipo) => [
      "---", `id: ${id}`, `tipo_documento: ${tipo}`, "estado_documental: ativo",
      "autoria: Guilherme Farias Lima", "criado_em: 2026-09-23", "atualizado_em: 2026-09-23", "---", "",
    ];
    const escrever = (rel, linhas) => {
      const alvo = path.join(root, ...rel.split("/"));
      fs.mkdirSync(path.dirname(alvo), { recursive: true });
      fs.writeFileSync(alvo, linhas.join("\n"));
    };
    escrever("research/comum.md", [...cabecalho("DOC-COMUM", "governanca.protocolo"),
      "Link real: [[nao-existe-comum]].", ""]);
    escrever("research/tarefas/T-999/eventos/000001-tarefa-criada.md", [...cabecalho("EV-999-1", "operacao.evento"),
      "Motivo cita [[nao-existe-evento]] sem crase.", ""]);
    escrever("research/oportunidades/OP-999-teste.log.md", [...cabecalho("HIST-OP-999", "governanca.historico"),
      "Motivo cita [[nao-existe-log]] sem crase.", ""]);
    const acusados = validateResearch(root).issues
      .filter((issue) => issue.includes("Wikilink nao resolvido"))
      .map((issue) => issue.match(/\[\[.*?\]\]/)[0])
      .sort();
    assert.deepEqual(acusados, ["[[nao-existe-comum]]"],
      "so o documento comum pode ser acusado: " + JSON.stringify(acusados));
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

// A armadilha de sequenciamento, medida por revisao adversarial em 2026-08-26: `relativoLegado`
// devolvia `legacy/...` enquanto a pasta existisse, e `migrar.js` grava esse valor em
// `origem_legada` no manifesto. Um `prepare-claim` rodado ANTES da exclusao plantava linha que
// `propriedade.js` reprovaria no dia seguinte, derrubando o preflight inteiro.
test("caminho GRAVADO aponta para a raiz duravel; caminho LIDO aponta para a raiz viva", () => {
  const { caminhoLegado, raizDuravel, raizLegada, relativoLegado } = require("../../lib/legado");
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "legado-duravel-"));
  try {
    // as duas raizes coexistem, que e o estado do repositorio hoje
    fs.mkdirSync(path.join(root, "legacy", "brain"), { recursive: true });
    fs.mkdirSync(path.join(root, "fontes-legadas", "brain"), { recursive: true });
    fs.writeFileSync(path.join(root, "legacy", "brain", "REGISTRY.md"), "conteudo");
    fs.writeFileSync(path.join(root, "fontes-legadas", "brain", "REGISTRY.md"), "conteudo");
    // este so existe do lado que vai sumir: nao ha copia declarada
    fs.writeFileSync(path.join(root, "legacy", "brain", "SO-NO-LEGADO.md"), "conteudo");

    // a raiz viva continua sendo `legacy` — a leitura de hoje nao muda
    assert.equal(raizLegada(root), "legacy");
    assert.match(caminhoLegado(root, "brain", "REGISTRY.md").split(path.sep).join("/"), /\/legacy\/brain\/REGISTRY[.]md$/);

    // o que se GRAVA aponta para a copia que sobrevive
    assert.equal(relativoLegado(root, "brain", "REGISTRY.md"), "fontes-legadas/brain/REGISTRY.md");
    assert.equal(raizDuravel(root, "brain", "REGISTRY.md"), "fontes-legadas");

    // sem copia declarada, gravar `fontes-legadas` seria mentira: aponta para onde ele mora
    assert.equal(relativoLegado(root, "brain", "SO-NO-LEGADO.md"), "legacy/brain/SO-NO-LEGADO.md");

    // e depois da exclusao os dois convergem, sem ninguem reescrever nada
    fs.rmSync(path.join(root, "legacy"), { recursive: true, force: true });
    assert.equal(raizLegada(root), "fontes-legadas");
    assert.equal(relativoLegado(root, "brain", "REGISTRY.md"), "fontes-legadas/brain/REGISTRY.md");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
