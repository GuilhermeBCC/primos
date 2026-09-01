const http = require("http");
const fs = require("fs");
const path = require("path");
const { DEFAULT_LIMITE, gerarPrimosAte, gerarTabela } = require("./lib/tabela");
const { api: brainApi } = require("./brain");

console.log("  🧠 Segundo Cérebro: arquivos do projeto (SQLite removido)");

const initialPort = Number(process.env.PORT) || 3000;
let currentPort = initialPort;
const publicDir = path.join(__dirname, "public");

// `obsidianDir` existia aqui para as rotas publicas `/brain/` e `/notas/`. As rotas sairam em
// 2026-08-25 com a liberacao das dependencias de `legacy/` (`OP-414`), e a variavel saiu junto
// — este arquivo nao le mais nada da arvore legada. O historico do nome e do caminho congelado
// em `obsidian/` depois do rename de 425706c esta em `OP-317`.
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

  // As rotas `/brain`, `/brain/*` e `/notas/*` serviam o visualizador do vault legado
  // (`legacy/index.html` mais os 1.293 arquivos de `legacy/brain/`). Foram retiradas em
  // 2026-08-25 na liberacao das dependencias de `legacy/`, registrada em `OP-414`.
  //
  // O que a medicao mostrou antes de remover: uma varredura por `/brain` e `/notas/` em todo
  // o repositorio, fora de `legacy/` e `node_modules/`, nao devolveu NENHUM chamador alem
  // deste proprio arquivo. `legacy/index.html` era um visualizador autocontido do vault
  // antigo (`<title>Segundo Cerebro — Laboratorio de Pesquisa</title>`), e a aplicacao viva
  // entra por `public/index.html`. O visualizador nao integrava o app: ele mostrava o vault,
  // e sai junto com ele.
  //
  // O conteudo que o manifesto de migracao exige nao se perde com isso: as quatro fontes-nucleo
  // do brain estao preservadas verbatim em `research/linhagens/src/`, com digest conferido.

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
  // Escuta so em loopback: o app e local e brain.js responde com CORS aberto; sem host o Node
  // escutaria em todas as interfaces (Z-032).
  server.listen(port, "127.0.0.1");
}

server.on("listening", () => {
  const address = server.address();
  const port = typeof address === "object" && address ? address.port : currentPort;
  console.log(`Servidor ativo em http://127.0.0.1:${port}`);
  console.log(`  🧠 Segundo Cérebro: http://127.0.0.1:${port}/brain`);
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
