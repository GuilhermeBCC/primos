const http = require("http");
const fs = require("fs");
const path = require("path");
const { DEFAULT_LIMITE, gerarPrimosAte, gerarTabela } = require("./lib/tabela");
const { initDB, api: brainApi } = require("./brain");
const syncRegistryToDB = require("./sync_registry");

// Init SQLite
const db = initDB();
console.log('  🧠 Segundo Cérebro: SQLite ativo');

const initialPort = Number(process.env.PORT) || 3000;
let currentPort = initialPort;
const publicDir = path.join(__dirname, "public");

const obsidianDir = path.join(__dirname, "obsidian");
const registryPath = path.join(obsidianDir, "brain", "REGISTRY.md");

// Watch REGISTRY.md for changes
if (fs.existsSync(registryPath)) {
  console.log("  👀 Observando REGISTRY.md por mudanças...");
  let syncTimeout;
  fs.watch(registryPath, (eventType) => {
    if (eventType === 'change') {
      clearTimeout(syncTimeout);
      syncTimeout = setTimeout(() => {
        console.log("Detectada alteração no REGISTRY.md. Sincronizando com o SQLite...");
        syncRegistryToDB();
      }, 500); // Debounce
    }
  });
}

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".tex": "text/plain; charset=utf-8",
};

function lerLimite(url) {
  const valor = Number(url.searchParams.get("x"));

  if (!Number.isFinite(valor) || valor < 2) {
    return DEFAULT_LIMITE;
  }

  return Math.floor(valor);
}

function enviarJson(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function enviarArquivo(res, filePath) {
  const ext = path.extname(filePath);
  const contentType = mimeTypes[ext] || "application/octet-stream";

  fs.readFile(filePath, (erro, conteudo) => {
    if (erro) {
      enviarJson(res, 404, { error: "Arquivo nao encontrado" });
      return;
    }

    res.writeHead(200, { "Content-Type": contentType });
    res.end(conteudo);
  });
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  // Brain API routes
  if (url.pathname.startsWith('/api/brain/')) {
    if (brainApi(req, res, url)) return;
  }

  if (url.pathname === "/api/tabela") {
    const limite = lerLimite(url);
    const listaPrimos = gerarPrimosAte(limite);

    enviarJson(res, 200, {
      limite,
      quantidade: listaPrimos.length,
      tabela: gerarTabela(listaPrimos),
    });
    return;
  }

  // Obsidian/Brain viewer
  if (url.pathname === '/brain' || url.pathname === '/brain/') {
    enviarArquivo(res, path.join(obsidianDir, 'index.html'));
    return;
  }
  if (url.pathname.startsWith('/brain/')) {
    const filePath = path.join(obsidianDir, url.pathname.replace('/brain/', ''));
    if (!filePath.startsWith(obsidianDir)) {
      enviarJson(res, 403, { error: "Acesso negado" });
      return;
    }
    enviarArquivo(res, filePath);
    return;
  }

  // API Notas (Expose obsidian/brain directly)
  if (url.pathname.startsWith('/notas/')) {
    const notasDir = path.join(obsidianDir, 'brain');
    const relativePath = decodeURIComponent(url.pathname.replace('/notas/', ''));
    const filePath = path.join(notasDir, relativePath);
    if (!filePath.startsWith(notasDir)) {
      enviarJson(res, 403, { error: "Acesso negado" });
      return;
    }
    enviarArquivo(res, filePath);
    return;
  }

  const requestedPath = url.pathname === "/" ? "/index.html" : url.pathname;
  const filePath = path.join(publicDir, requestedPath);

  if (!filePath.startsWith(publicDir)) {
    enviarJson(res, 403, { error: "Acesso negado" });
    return;
  }

  enviarArquivo(res, filePath);
});

function iniciarServidor(port) {
  currentPort = port;
  server.listen(port);
}

server.on("listening", () => {
  const address = server.address();
  const port = typeof address === "object" && address ? address.port : currentPort;
  console.log(`Servidor ativo em http://localhost:${port}`);
  console.log(`  🧠 Segundo Cérebro: http://localhost:${port}/brain`);
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    const nextPort = Number(currentPort) + 1;

    console.warn(`Porta ${currentPort} ocupada. Tentando ${nextPort}...`);
    setTimeout(() => {
      iniciarServidor(nextPort);
    }, 100);
    return;
  }

  throw error;
});

iniciarServidor(initialPort);
