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
const { caminhoLegado, relativoLegado } = require("./lib/legado");

// A raiz do legado e resolvida, nao escrita: o commit 425706c renomeou `obsidian/` para
// `legacy/` em 2026-08-18 e este arquivo nao foi atualizado junto, entao `BRAIN_DIR` apontou
// para diretorio inexistente por tres dias — o backend lia o grafo de lugar nenhum. Medido e
// registrado em `OP-317`.
const BRAIN_DIR = caminhoLegado(__dirname, "brain");
const MIGRATION_TASK = relativoLegado(__dirname, "engenharia", "frontend_brain_files", "TAREFA.md");
const RESEARCH_ROOT = path.join(__dirname, "research");
const AUTHORITATIVE_FILES = [
  relativoLegado(__dirname, "brain", "REGISTRY.md"),
  relativoLegado(__dirname, "brain", "ROADMAP.md"),
  relativoLegado(__dirname, "brain", ".research", "STATE.md"),
  relativoLegado(__dirname, "brain", ".research", "RETRACTIONS.md"),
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
