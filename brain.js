/**
 * Backend documental do Segundo Cérebro.
 *
 * O SQLite foi removido em 2026-08-04. As rotas que já liam arquivos continuam
 * disponíveis. O grafo é montado em memória a partir das fontes autorizadas;
 * projeções persistidas são apenas derivados descartáveis.
 */

const fs = require("fs");
const path = require("path");
const { buildGraph } = require("./research/ferramentas/projetar");
const { assertNoRetiredDatabaseArtifacts } = require("./research/ferramentas/artefatos-aposentados");
const { RAIZES_PRESERVADAS, caminhoLegado, raizLegada } = require("./lib/legado");

// A raiz do legado e resolvida, nao escrita: o commit 425706c renomeou `obsidian/` para
// `legacy/` em 2026-08-18 e este arquivo nao foi atualizado junto, entao `BRAIN_DIR` apontou
// para diretorio inexistente por tres dias — o backend lia o grafo de lugar nenhum. Medido e
// registrado em `OP-317`.
//
// `BRAIN_DIR` sobrevive de proposito a liberacao de `OP-414`. O comentario que estava aqui
// dizia que, com a pasta ausente, `scanMarkdown` guarda com `existsSync` e o backend devolve
// LISTA VAZIA. **Isso era falso**, e uma revisao adversarial de 2026-08-26 mediu o quanto:
//
//   `caminhoLegado` cai para `fontes-legadas/brain`, que EXISTE — logo o `existsSync` de
//   `scanMarkdown` nunca dispara. A arvore tem 338 `.md` contra 535 de `legacy/brain`, e as
//   rotas respondem **200 com lista parcial**:
//
//     /api/brain/claims/C-001/doc   11 docs -> 9
//     /api/brain/claims/C-046/doc    8 docs -> 6
//     /api/brain/system-docs/README.md         200 -> 404
//     /api/brain/find-doc?name=INDEX.md        200 -> 404
//
//   Somem, entre outros, `descobertas/TIMELINE.md`, `fronteiras/F-01_*`, `fronteiras/F-05_*`
//   e `analise_claims_fronteiras.md`. Lista parcial servida como 200 e pior que lista vazia:
//   quem consome nao tem como saber que falta algo.
//
// A queda continua existindo — tira-la faria a rota do REGISTRY morrer, e ela e a unica com
// teste. O que muda e que a degradacao passa a FALAR: `avisarAcervoParcial()` diz, uma vez,
// qual raiz respondeu e quantos documentos ela tem. Quando `legacy/` for excluida, esta
// constante e as rotas `/api/brain/*` sao a ultima coisa a sair daqui.
const BRAIN_DIR = caminhoLegado(__dirname, "brain");
const ACERVO_PARCIAL = RAIZES_PRESERVADAS.includes(raizLegada(__dirname)); // T-328: `fontes/fontes-legadas` (ou `fontes-legadas`, antes do movimento)
let avisouAcervoParcial = false;

// Uma vez por processo, e em `stderr`: o objetivo e que quem rodar o servidor veja, nao que
// cada requisicao pague o preco.
function avisarAcervoParcial() {
  if (!ACERVO_PARCIAL || avisouAcervoParcial) return;
  avisouAcervoParcial = true;
  console.error(
    "[BRAIN] ACERVO PARCIAL: `legacy/brain/` nao existe e as rotas /api/brain/* estao lendo\n"
    + "        `fontes/fontes-legadas/brain/`, que guarda so as origens DECLARADAS no manifesto de\n"
    + "        propriedade. As respostas sao 200 com lista INCOMPLETA, nao lista vazia.\n"
    + "        Documento ausente aqui nao significa documento inexistente — significa nao\n"
    + "        declarado. Ver OP-414."
  );
}
const MIGRATION_TASK = "research/oportunidades/OP-414-o-alvo-declarado-passa-a-ser-excluir-legacy-e-a-distancia-me.md";
const RESEARCH_ROOT = path.join(__dirname, "research");

// Estas quatro fontes eram anunciadas pelo caminho legado (`legacy/brain/...`). Em 2026-08-25,
// na liberacao das dependencias de `legacy/` (`OP-414`), foram transcritas VERBATIM para
// `research/linhagens/src/`, com o digest da origem no cabecalho de cada uma, conferido byte a
// byte contra o manifesto. A lista passa a apontar para a copia preservada, porque e ela que
// sobrevive a exclusao da pasta: anunciar ao cliente um caminho que vai deixar de existir seria
// entregar uma referencia morta.
const AUTHORITATIVE_FILES = [
  "research/linhagens/src/SRC-BRAIN-REGISTRY.md",
  "research/linhagens/src/SRC-BRAIN-ROADMAP.md",
  "research/linhagens/src/SRC-BRAIN-STATE.md",
  "research/linhagens/src/SRC-BRAIN-RETRACTIONS.md",
  "research/migracao/propriedade.md",
  "research/evidencias/**",
];

assertNoRetiredDatabaseArtifacts(__dirname);

let sseClients = [];

function sendJson(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
}

function broadcast(event, data) {
  const msg = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
  sseClients = sseClients.filter((res) => {
    try {
      res.write(msg);
      return true;
    } catch {
      return false;
    }
  });
}

function scanMarkdown(dir, predicate, baseDir = BRAIN_DIR) {
  const docs = [];
  if (!fs.existsSync(dir)) return docs;

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory() && !entry.name.startsWith(".") && entry.name !== "node_modules") {
      docs.push(...scanMarkdown(full, predicate, baseDir));
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      const content = fs.readFileSync(full, "utf8");
      if (predicate(entry.name, content)) {
        docs.push({
          path: full.replace(baseDir, "").replace(/\\/g, "/"),
          content,
        });
      }
    }
  }
  return docs;
}

function readProposals() {
  const proposalsDir = path.join(BRAIN_DIR, "propostas");
  if (!fs.existsSync(proposalsDir)) return [];
  const proposals = [];
  for (const entry of fs.readdirSync(proposalsDir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith(".")) continue;
    const proposalPath = path.join(proposalsDir, entry.name, "PROPOSTA.md");
    if (!fs.existsSync(proposalPath)) continue;
    const content = fs.readFileSync(proposalPath, "utf8");
    const title = content.match(/^#\s+(.+)$/m)?.[1]?.trim() || entry.name;
    const status = content.match(/^\*\*Status:\*\*\s*(.+)$/mi)?.[1]?.trim() || "nao informado";
    const declaredType = content.match(/^\*\*Tipo:\*\*\s*(.+)$/mi)?.[1]?.trim() || "proposta";
    proposals.push({
      dir: entry.name,
      path: `propostas/${entry.name}/PROPOSTA.md`,
      type: /retrata/i.test(`${title} ${declaredType}`) ? "retraction" : "proposal",
      text: title,
      detail: status,
      status,
      source: "obsidian-markdown",
    });
  }
  return proposals.sort((left, right) => left.dir.localeCompare(right.dir));
}

function api(req, res, url) {
  avisarAcervoParcial();
  const route = url.pathname;

  if (route.startsWith("/api/brain/") && ["POST", "PUT", "PATCH", "DELETE"].includes(req.method)) {
    sendJson(res, 410, {
      error: "DATABASE_WRITE_API_REMOVED",
      message: "Alterações no brain exigem o fluxo de proposta e edição aprovada dos arquivos canônicos.",
      migration_task: MIGRATION_TASK,
    });
    return true;
  }

  if (route === "/api/brain/status" && req.method === "GET") {
    sendJson(res, 200, {
      storage: "project-files",
      database: "removed",
      database_guard: "startup-and-preflight",
      graph: "file-projection",
      migration: "controlled-coexistence",
      research_root: "research",
      ownership_manifest: "research/migracao/propriedade.md",
      authoritative_files: AUTHORITATIVE_FILES,
    });
    return true;
  }

  if (route === "/api/brain/events") {
    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
      "Access-Control-Allow-Origin": "*",
    });
    res.write(`data: ${JSON.stringify({ type: "connected", storage: "project-files" })}\n\n`);
    sseClients.push(res);
    req.on("close", () => {
      sseClients = sseClients.filter((client) => client !== res);
    });
    return true;
  }

  if (route === "/api/brain/graph" && req.method === "GET") {
    try {
      sendJson(res, 200, buildGraph({ projectRoot: __dirname }));
    } catch (error) {
      sendJson(res, 500, {
        error: "BRAIN_FILE_PROJECTION_FAILED",
        message: error.message,
        authoritative_files: AUTHORITATIVE_FILES,
      });
    }
    return true;
  }

  const claimDocMatch = route.match(/^\/api\/brain\/claims\/(C-\d+)\/doc$/);
  if (claimDocMatch && req.method === "GET") {
    const id = claimDocMatch[1];
    const docs = scanMarkdown(
      BRAIN_DIR,
      (name, content) => !["REGISTRY.md", "CLAIMS.md"].includes(name) && content.includes(id),
    );
    docs.push(
      ...scanMarkdown(
        path.join(RESEARCH_ROOT, "evidencias"),
        (_name, content) => content.includes(id),
        __dirname,
      ),
    );
    const indexes = new Set(["timeline.md", "state.md", "roadmap.md", "readme.md"]);
    docs.sort((a, b) => {
      const nameA = a.path.split("/").pop().toLowerCase();
      const nameB = b.path.split("/").pop().toLowerCase();
      if (indexes.has(nameA) !== indexes.has(nameB)) return indexes.has(nameA) ? 1 : -1;
      const header = new RegExp(`^#+.*(?:^|[^0-9])${id}(?![0-9])`, "m");
      return Number(header.test(b.content)) - Number(header.test(a.content));
    });
    sendJson(res, 200, docs);
    return true;
  }

  if (route === "/api/brain/proposals" && req.method === "GET") {
    sendJson(res, 200, readProposals());
    return true;
  }

  const systemDocMatch = route.match(/^\/api\/brain\/system-docs\/([^/]+)$/);
  if (systemDocMatch && req.method === "GET") {
    const safeName = path.basename(systemDocMatch[1]);
    const file = path.join(BRAIN_DIR, safeName);
    if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
      sendJson(res, 404, { error: "File not found" });
      return true;
    }
    sendJson(res, 200, { path: safeName, content: fs.readFileSync(file, "utf8") });
    return true;
  }

  if (route === "/api/brain/find-doc" && req.method === "GET") {
    const name = path.basename(url.searchParams.get("name") || "");
    const docs = scanMarkdown(BRAIN_DIR, (entryName) => entryName === name);
    docs.push(...scanMarkdown(RESEARCH_ROOT, (entryName) => entryName === name, __dirname));
    if (docs.length === 0) sendJson(res, 404, { error: "Not found" });
    else sendJson(res, 200, docs[0]);
    return true;
  }

  return false;
}

module.exports = { api, broadcast };
