/**
 * Backend documental do Segundo Cérebro.
 *
 * O SQLite foi removido em 2026-08-04. As rotas que já liam arquivos continuam
 * disponíveis. A montagem do grafo a partir dos arquivos canônicos está
 * registrada em obsidian/engenharia/frontend_brain_files/TAREFA.md.
 */

const fs = require("fs");
const path = require("path");

const BRAIN_DIR = path.join(__dirname, "obsidian", "brain");
const MIGRATION_TASK = "obsidian/engenharia/frontend_brain_files/TAREFA.md";
const AUTHORITATIVE_FILES = [
  "obsidian/brain/REGISTRY.md",
  "obsidian/brain/ROADMAP.md",
  "obsidian/brain/.research/STATE.md",
  "obsidian/brain/.research/RETRACTIONS.md",
];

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

function api(req, res, url) {
  const route = url.pathname;

  if (route === "/api/brain/status" && req.method === "GET") {
    sendJson(res, 200, {
      storage: "project-files",
      database: "removed",
      graph: "migration-pending",
      migration_task: MIGRATION_TASK,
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
    sendJson(res, 503, {
      error: "BRAIN_FILE_MIGRATION_PENDING",
      message: "O brain.db foi removido; o grafo ainda precisa ser derivado dos arquivos canônicos.",
      migration_task: MIGRATION_TASK,
      authoritative_files: AUTHORITATIVE_FILES,
    });
    return true;
  }

  const claimDocMatch = route.match(/^\/api\/brain\/claims\/(C-\d+)\/doc$/);
  if (claimDocMatch && req.method === "GET") {
    const id = claimDocMatch[1];
    const docs = scanMarkdown(
      BRAIN_DIR,
      (name, content) => !["REGISTRY.md", "CLAIMS.md"].includes(name) && content.includes(id),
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
    const proposalsDir = path.join(BRAIN_DIR, "propostas");
    const proposals = [];
    if (fs.existsSync(proposalsDir)) {
      for (const entry of fs.readdirSync(proposalsDir, { withFileTypes: true })) {
        if (!entry.isDirectory() || entry.name.startsWith(".")) continue;
        const jsonPath = path.join(proposalsDir, entry.name, "proposal.json");
        if (!fs.existsSync(jsonPath)) continue;
        try {
          proposals.push({ dir: entry.name, ...JSON.parse(fs.readFileSync(jsonPath, "utf8")) });
        } catch {
          // Proposta malformada é ignorada nesta rota legada; o preflight é o gate canônico.
        }
      }
    }
    sendJson(res, 200, proposals);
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
    if (docs.length === 0) sendJson(res, 404, { error: "Not found" });
    else sendJson(res, 200, docs[0]);
    return true;
  }

  if (route.startsWith("/api/brain/") && ["POST", "PUT", "PATCH", "DELETE"].includes(req.method)) {
    sendJson(res, 410, {
      error: "DATABASE_WRITE_API_REMOVED",
      message: "Alterações no brain exigem o fluxo de proposta e edição aprovada dos arquivos canônicos.",
      migration_task: MIGRATION_TASK,
    });
    return true;
  }

  return false;
}

module.exports = { api, broadcast };
