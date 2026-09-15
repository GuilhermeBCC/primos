// T-158 / criterio de morte item 2 ("Decisao de sandbox" de OP-577): roda cada .js elegivel
// (sistema de arquivos, sem rede, sem child_process) DUAS vezes, numa copia fora da arvore
// git, e compara sha256 da saida padrao. Nunca escreve em research/tarefas/* — cada execucao
// roda numa copia temporaria de os.tmpdir(), removida ao final.
//
// Uso: node outbox/codigo/medir-determinismo.js <lista.txt> <saida.json> [tetoMs]
//   <lista.txt>: um caminho relativo (research/tarefas/T-NNN/outbox/codigo/x.js) por linha.
"use strict";
const fs = require("fs");
const path = require("path");
const os = require("os");
const crypto = require("crypto");
const { spawnSync } = require("child_process");

function sha256(buf) {
  return crypto.createHash("sha256").update(buf).digest("hex");
}

function copiarRecursivo(origem, destino) {
  const st = fs.statSync(origem);
  if (st.isDirectory()) {
    fs.mkdirSync(destino, { recursive: true });
    for (const nome of fs.readdirSync(origem)) copiarRecursivo(path.join(origem, nome), path.join(destino, nome));
  } else if (st.isFile()) {
    fs.copyFileSync(origem, destino);
  }
}

// `projectRoot` e o repositorio real, de onde os candidatos sao copiados; a execucao roda
// sempre dentro da copia (nunca no `projectRoot`), imitando a convencao "da raiz do projeto"
// que os `resultado.md` de outbox documentam.
function medirDeterminismo(projectRoot, listaCaminhos, timeoutMs = 20000) {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "medir-determinismo-"));
  const tarefasCopiadas = new Set();
  const resultados = [];
  try {
    for (const rel of listaCaminhos) {
      const m = rel.match(/^research\/tarefas\/(T-\d+)\//);
      if (!m) { resultados.push({ arquivo: rel, erro: "caminho fora do padrao research/tarefas/T-NNN/" }); continue; }
      const taskId = m[1];
      if (!tarefasCopiadas.has(taskId)) {
        copiarRecursivo(path.join(projectRoot, "research", "tarefas", taskId), path.join(tmpRoot, "research", "tarefas", taskId));
        tarefasCopiadas.add(taskId);
      }
      const execucoes = [];
      for (let i = 0; i < 2; i += 1) {
        const started = Date.now();
        const r = spawnSync(process.execPath, [rel], { cwd: tmpRoot, timeout: timeoutMs, encoding: "buffer", windowsHide: true });
        execucoes.push({
          exit: r.status === null ? (r.signal ? `sinal:${r.signal}` : "null") : r.status,
          estourou: Boolean(r.error && r.error.code === "ETIMEDOUT"),
          elapsedMs: Date.now() - started,
          stdoutSha256: sha256(r.stdout || Buffer.alloc(0)),
          stdoutBytes: (r.stdout || Buffer.alloc(0)).length,
        });
      }
      resultados.push({
        arquivo: rel, taskId,
        exit1: execucoes[0].exit, exit2: execucoes[1].exit,
        elapsedMs1: execucoes[0].elapsedMs, elapsedMs2: execucoes[1].elapsedMs,
        stdoutSha1: execucoes[0].stdoutSha256, stdoutSha2: execucoes[1].stdoutSha256,
        stdoutBytes1: execucoes[0].stdoutBytes, stdoutBytes2: execucoes[1].stdoutBytes,
        estourou: execucoes.some((e) => e.estourou || e.elapsedMs >= timeoutMs),
        divergiu: execucoes[0].stdoutSha256 !== execucoes[1].stdoutSha256,
      });
    }
    return { timeoutMsUsado: timeoutMs, resultados };
  } finally {
    try { fs.rmSync(tmpRoot, { recursive: true, force: true }); } catch { /* melhor esforco */ }
  }
}

module.exports = { medirDeterminismo, sha256, copiarRecursivo };

if (require.main === module) {
  const [listaPath, saidaPath, tetoMsArg] = process.argv.slice(2);
  if (!listaPath || !saidaPath) {
    console.error("Uso: node medir-determinismo.js <lista.txt> <saida.json> [tetoMs]");
    process.exitCode = 1;
  } else {
    const projectRoot = path.resolve(__dirname, "..", "..", "..", "..", "..");
    const lista = fs.readFileSync(listaPath, "utf8").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const saida = medirDeterminismo(projectRoot, lista, tetoMsArg ? Number(tetoMsArg) : undefined);
    fs.writeFileSync(saidaPath, JSON.stringify(saida, null, 2));
    console.log(`gravado em ${saidaPath}: ${saida.resultados.length} arquivo(s).`);
  }
}
