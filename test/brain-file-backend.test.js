"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { EventEmitter } = require("node:events");
const test = require("node:test");

const { api } = require("../brain.js");
const { parseRegistryFile } = require("../lib/registry-parser.js");
const { caminhoLegado } = require("../lib/legado.js");
const { parseMarkdownFile } = require("../research/ferramentas/metadata.js");

// Z-106: `legado_id` do dossie pelo MESMO parser que `projetar.js` usa para classificar legado x nativo
// (`parseMarkdownFile(...).metadata.legado_id`). A regex `/^legado_id:/m` perdia a chave com recuo, que o parser
// aceita (RC-T-302 achado 1, ataque A1). Dossie sem front matter nao tem metadata: devolve undefined, e nao TypeError.
function legadoIdDoDossie(arquivo) {
  let metadata;
  try { ({ metadata } = parseMarkdownFile(arquivo)); } catch (erro) { assert.fail(`${arquivo}: dossie ilegivel pelo parser (${erro.message})`); }
  return metadata ? metadata.legado_id : undefined;
}

function callApi(method, pathname) {
  const req = new EventEmitter();
  req.method = method;
  req.url = pathname;
  req.headers = { host: "localhost" };
  const response = { status: null, headers: null, body: "" };
  const res = {
    writeHead(status, headers) {
      response.status = status;
      response.headers = headers;
    },
    write(chunk) {
      response.body += chunk;
    },
    end(chunk = "") {
      response.body += chunk;
    },
  };
  const handled = api(req, res, new URL(pathname, "http://localhost"));
  return { handled, response };
}

test("backend inicia sem qualquer artefato brain.db", () => {
  const dataDir = caminhoLegado(path.resolve(__dirname, ".."), "data");
  // O diretorio NAO existir e a forma mais forte da garantia, nao um caso de erro: zero
  // artefato e zero lugar onde pode haver um. `legacy/data/brain.db*` e gitignorado, entao
  // o diretorio so existia na maquina onde o banco tinha rodado; num clone limpo ele nunca
  // aparece, e o teste quebrava com ENOENT ao tentar ler o que nao ha.
  //
  // Isto deixava `npm test` vermelho enquanto `npm run research:preflight` passava — e a
  // sessao inteira de 12/ago reportou "37/37" rodando so os dois arquivos de research/testes,
  // sem tocar o portao completo.
  const artifacts = fs.existsSync(dataDir)
    ? fs.readdirSync(dataDir).filter((name) => /^brain\.db(?:[.-].*)?$/i.test(name))
    : [];
  assert.deepEqual(artifacts, []);
});

test("status declara arquivos como armazenamento e projecao do grafo", () => {
  const { handled, response } = callApi("GET", "/api/brain/status");
  assert.equal(handled, true);
  assert.equal(response.status, 200);
  const body = JSON.parse(response.body);
  assert.equal(body.storage, "project-files");
  assert.equal(body.database, "removed");
  assert.equal(body.database_guard, "startup-and-preflight");
  assert.equal(body.graph, "file-projection");
  assert.equal(body.ownership_manifest, "research/migracao/propriedade.md");
});

test("grafo e projetado do REGISTRY sem banco ou arquivo estatico", () => {
  const { response } = callApi("GET", "/api/brain/graph");
  assert.equal(response.status, 200);
  const body = JSON.parse(response.body);
  const registry = parseRegistryFile(caminhoLegado(path.resolve(__dirname, ".."), "brain", "REGISTRY.md"));
  assert.equal(body.meta.projection, true);
  // OP-1011: a contagem sozinha nao distingue um claim nativo (dossie sem `legado_id`, que a
  // projecao marca `so_research`) de um legado que sumiu. Entao: (a) todo claim do REGISTRY esta
  // no grafo, uma vez cada; (b) todo claim a mais e nativo — `so_research` e dossie em
  // `research/evidencias/brain/` sem `legado_id`.
  const ids = body.claims.map((claim) => claim.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const claim of registry.claims) assert(ids.includes(claim.id), `claim legado ${claim.id} ausente do grafo`);
  const noRegistry = new Set(registry.claims.map((claim) => claim.id));
  for (const extra of body.claims.filter((claim) => !noRegistry.has(claim.id))) {
    assert.equal(extra.presente_em, "so_research", `${extra.id} esta no grafo, nao esta no REGISTRY e nao e nativo`);
    assert.equal(extra.source, "research", extra.id);
    const dossie = path.resolve(__dirname, "..", "research", "evidencias", "brain", extra.id, "evidencia.md");
    assert(fs.existsSync(dossie), `${extra.id}: sem dossie em research/evidencias/brain`);
    // Z-106: a mesma definicao de `projetar.js` (parser, nao regex): `legado_id` com recuo tambem conta.
    assert.equal(legadoIdDoDossie(dossie), undefined, `${extra.id}: dossie com legado_id nao e nativo`);
  }
  assert.equal(body.retractions.length, registry.retractions.length);
  assert.equal(body.meta.stats.claims_confirmed, registry.claims.filter((claim) => claim.status === "CONFIRMED").length);
  assert.equal(body.claims.find((claim) => claim.id === "C-046").status, "retracted");
});

test("Z-106: o classificador de nativo e o parser, nao uma regex (A1 recuo, A2 coluna 0, sem front matter, front matter aberto)", () => {
  const dir = fs.mkdtempSync(path.join(require("node:os").tmpdir(), "z106-"));
  try {
    const escreve = (nome, texto) => { const p = path.join(dir, nome); fs.writeFileSync(p, texto); return p; };
    assert.equal(legadoIdDoDossie(escreve("coluna0.md", "---\nid: X\nlegado_id: C-998\n---\n# x\n")), "C-998", "A2: coluna 0");
    assert.equal(legadoIdDoDossie(escreve("recuo.md", "---\nid: X\n legado_id: C-998\n---\n# x\n")), "C-998", "A1: com recuo (a regex nao via)");
    assert.equal(legadoIdDoDossie(escreve("nativo.md", "---\nid: X\norigem_claim: nativa\n---\n# x\n")), undefined, "nativo: sem legado_id");
    assert.equal(legadoIdDoDossie(escreve("sem-fm.md", "# x\nsem front matter\n")), undefined, "sem front matter: undefined, nao TypeError");
    assert.throws(() => legadoIdDoDossie(escreve("aberto.md", "---\nid: X\nlegado_id: C-998\n# x\n")), /dossie ilegivel pelo parser/, "front matter nao fechado: mensagem legivel");
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test("toda API mutavel do brain permanece removida", () => {
  for (const method of ["POST", "PUT", "PATCH", "DELETE"]) {
    for (const route of ["/api/brain/claims", "/api/brain/retractions", "/api/brain/events"]) {
      const { response } = callApi(method, route);
      assert.equal(response.status, 410, `${method} ${route}`);
      assert.equal(JSON.parse(response.body).error, "DATABASE_WRITE_API_REMOVED");
    }
  }
});

test("guard mutavel precede inclusive a rota SSE", () => {
  const { response } = callApi("POST", "/api/brain/events");
  assert.equal(response.status, 410);
  assert.equal(JSON.parse(response.body).error, "DATABASE_WRITE_API_REMOVED");
});

test("propostas sao projetadas de PROPOSTA.md, sem proposal.json", () => {
  const { response } = callApi("GET", "/api/brain/proposals");
  assert.equal(response.status, 200);
  const proposals = JSON.parse(response.body);
  assert(proposals.length >= 3);
  assert(proposals.every((proposal) => proposal.source === "obsidian-markdown"));
  assert(proposals.some((proposal) => proposal.dir.startsWith("P-018_")));
});

test("rotas documentais continuam lendo arquivos do projeto", () => {
  const { response } = callApi("GET", "/api/brain/system-docs/REGISTRY.md");
  assert.equal(response.status, 200);
  const body = JSON.parse(response.body);
  assert.equal(body.path, "REGISTRY.md");
  assert.match(body.content, /C-046/);
});

// O segundo dos dois testes destes arquivos que nao sobrevive a exclusao de `legacy/`.
// O alvo aqui e `legacy/index.html`, o visualizador autocontido do vault legado — NAO o
// frontend vivo, que e `public/index.html` (ver `server.js`, onde as rotas `/brain` foram
// retiradas). O visualizador nunca integrou o app: mostrava o vault ao lado dele. Some com a
// pasta, e o teste da garantia dele some junto, o que esta certo.
//
// `skip` com motivo, e nao remocao: enquanto o legado existir a garantia continua sendo
// exercitada, e quem rodar sem ele le por que o teste nao rodou.
const FRONTEND_LEGADO = caminhoLegado(path.resolve(__dirname, ".."), "index.html");
test("frontend nao contem escrita nem segunda fonte estatica do grafo", {
  skip: fs.existsSync(FRONTEND_LEGADO) ? false : "legacy/index.html e o visualizador do vault legado, nao o frontend vivo (public/index.html): sai com a pasta",
}, () => {
  const html = fs.readFileSync(FRONTEND_LEGADO, "utf8");
  assert.doesNotMatch(html, /id=["']graph-data["']/);
  assert.doesNotMatch(html, /\/api\/brain\/claims["']/);
  assert.doesNotMatch(html, /data\/graph\.json/);
  assert.match(html, /Erro na projeção canônica/i);
});
