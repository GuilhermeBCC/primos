// research-meta
// id: research.tarefas.T-200.outbox.codigo.usar-copia
// tipo_documento: evidencia.codigo
// estado_documental: final
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico
// criado_em: 2026-09-24
// atualizado_em: 2026-10-06
//
// Hook de ensaio (reentrega de 2026-10-06): com T200_USE_COPY=1, todo processo node que o
// carregue (por --require em NODE_OPTIONS, herdado pelos filhos) compila as copias da outbox
// de tarefas.js, montar-contexto.js e operacao.test.js no lugar dos arquivos vivos, mantendo o
// nome do arquivo vivo para que os require relativos resolvam as mesmas dependencias. Nada no
// repositorio e escrito.
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const PROJETO = path.resolve(__dirname, "../../../../..");
const TROCAS = new Map([
  [path.join(PROJETO, "research/ferramentas/tarefas.js"), path.join(__dirname, "tarefas.js")],
  [path.join(PROJETO, "research/ferramentas/montar-contexto.js"), path.join(__dirname, "montar-contexto.js")],
  [path.join(PROJETO, "research/testes/operacao.test.js"), path.join(__dirname, "operacao.test.js")],
]);
// Controle negativo: com T200_SO_TESTE=1 so a copia do teste entra, e os dois .js continuam
// os vivos. Serve para mostrar que os testes novos reprovam o codigo nao consertado.
if (process.env.T200_SO_TESTE === "1") {
  TROCAS.delete(path.join(PROJETO, "research/ferramentas/tarefas.js"));
  TROCAS.delete(path.join(PROJETO, "research/ferramentas/montar-contexto.js"));
}
const usadas = new Set();
function instalar() {
  const original = Module._extensions[".js"];
  Module._extensions[".js"] = function carregar(module, filename) {
    const copia = TROCAS.get(path.resolve(filename));
    if (!copia) return original(module, filename);
    usadas.add(path.resolve(filename));
    if (process.env.T200_LOG_TROCA) fs.appendFileSync(process.env.T200_LOG_TROCA, `${process.pid} ${path.relative(PROJETO, filename)}\n`);
    return module._compile(fs.readFileSync(copia, "utf8"), filename);
  };
  // O teste OP-362 le o TEXTO de montar-contexto.js do disco, sem require. So para esse
  // arquivo (fora de ARQUIVOS_ANCORADOS) a leitura por fs.readFileSync tambem e desviada para
  // a copia; tarefas.js NAO, porque a catraca hasheia o vivo e desviar a leitura simularia uma
  // instalacao que so o quorum de nivel 3 pode fazer.
  const lerOriginal = fs.readFileSync;
  const vivoMontar = path.join(PROJETO, "research/ferramentas/montar-contexto.js");
  fs.readFileSync = function ler(arquivo, ...resto) {
    if (typeof arquivo === "string" && TROCAS.has(vivoMontar) && path.resolve(arquivo) === vivoMontar) {
      if (process.env.T200_LOG_TROCA) fs.appendFileSync(process.env.T200_LOG_TROCA, `${process.pid} leitura ${path.relative(PROJETO, arquivo)}\n`);
      return lerOriginal.call(fs, TROCAS.get(vivoMontar), ...resto);
    }
    return lerOriginal.call(fs, arquivo, ...resto);
  };
}
module.exports = { instalar, TROCAS, usadas };
if (require.main === module || process.env.T200_USE_COPY === "1") instalar();
