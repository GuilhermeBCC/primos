// T-108 - conferencia dos sha256 das fontes congeladas do bundle contra a tabela
// "## Arquivos" de manifesto-montagem.md. Etapa de ACEITE (secao 1 do papel
// agente-cientifico): "Confira, antes de tocar em dado: os sha256 das fontes congeladas".
//
// Regra de canonicalizacao replicada de montar-contexto.js / OP-437: para fontes sob
// research/tarefas/T-NNN/outbox/ com extensao .txt/.csv/.tsv/.json o digest pinado e o da
// forma LF (CRLF->LF). Para todo o resto o digest e dos bytes brutos do arquivo congelado
// em bundle/arquivos/.
//
// Uso: node outbox/codigo/conferir-digests.js [taskDir]
//      (sem argumento, assume o diretorio corrente, que deve ser research/tarefas/T-108)
//
// Interface reutilizavel (OP-482): lerTabelaArquivos, canonicaliza, conferirDigests,
// conferirAncorasCruzadas, relatorio.
"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

// Extensoes que montar-contexto.js canonicaliza CRLF->LF quando a fonte vem de uma outbox.
const EXT_CANONICALIZADAS = new Set([".txt", ".csv", ".tsv", ".json"]);

// Os dois digests que RES-T-086 secao 2 publica por via independente, citados em
// bundle/instrucoes.md item 1: se divergirem, o aceite RECUSA.
const ANCORAS_CRUZADAS = {
  "research/tarefas/T-083/outbox/enumeracao-mutantes.py":
    "55a17bc41f7487e5e04b70d43eed223250bffec52aeb8aa10dcd931fbb1e1c8c",
  "research/tarefas/T-064/outbox/verificacao-kummer-estendida.py":
    "e326f0f99bf7d15b1dc9a79b2d7518f84305ead8dcfc52ae261087fb81dec847",
};

/** Le a tabela "## Arquivos" do manifesto de montagem: [{entidade, caminho, sha256}]. */
function lerTabelaArquivos(manifestoPath) {
  const linhas = fs.readFileSync(manifestoPath, "utf8").split(/\r?\n/);
  const inicio = linhas.findIndex((l) => l.startsWith("| entidade | caminho | sha256"));
  if (inicio < 0) throw new Error(`tabela "## Arquivos" nao encontrada em ${manifestoPath}`);
  const out = [];
  for (let i = inicio + 2; i < linhas.length; i++) {
    if (!linhas[i].startsWith("|")) break;
    const col = linhas[i].split("|").map((s) => s.trim());
    const [, entidade, caminho, sha256] = col;
    if (/^[0-9a-f]{64}$/.test(sha256 || "")) out.push({ entidade, caminho, sha256 });
  }
  return out;
}

/** Aplica a canonicalizacao CRLF->LF quando, e somente quando, o pino usa a forma LF. */
function canonicaliza(caminho, buf) {
  const emOutbox = /^research\/tarefas\/T-\d+\/outbox\//.test(caminho);
  if (emOutbox && EXT_CANONICALIZADAS.has(path.extname(caminho).toLowerCase())) {
    return Buffer.from(buf.toString("utf8").replace(/\r\n/g, "\n"), "utf8");
  }
  return buf;
}

/** Confere cada fonte congelada em bundle/arquivos/ contra o sha256 do manifesto. */
function conferirDigests(taskDir) {
  const entradas = lerTabelaArquivos(path.join(taskDir, "manifesto-montagem.md"));
  const conferem = [];
  const divergem = [];
  const ausentes = [];
  for (const { entidade, caminho, sha256 } of entradas) {
    const congelado = path.join(taskDir, "bundle", "arquivos", caminho);
    if (!fs.existsSync(congelado)) {
      ausentes.push({ entidade, caminho });
      continue;
    }
    const obtido = crypto.createHash("sha256")
      .update(canonicaliza(caminho, fs.readFileSync(congelado)))
      .digest("hex");
    if (obtido === sha256) conferem.push({ entidade, caminho });
    else divergem.push({ entidade, caminho, esperado: sha256, obtido });
  }
  return { total: entradas.length, conferem, divergem, ausentes };
}

/** Confere os dois digests que um TERCEIRO documento (RES-T-086 secao 2) tambem publica. */
function conferirAncorasCruzadas(taskDir, ancoras = ANCORAS_CRUZADAS) {
  return Object.entries(ancoras).map(([caminho, esperado]) => {
    const obtido = crypto.createHash("sha256")
      .update(fs.readFileSync(path.join(taskDir, "bundle", "arquivos", caminho)))
      .digest("hex");
    return { caminho, esperado, obtido, confere: obtido === esperado };
  });
}

/** Monta o relatorio textual e o veredito do aceite. */
function relatorio(taskDir) {
  const d = conferirDigests(taskDir);
  const a = conferirAncorasCruzadas(taskDir);
  const aprovado = d.divergem.length === 0 && d.ausentes.length === 0 && a.every((x) => x.confere);
  const l = [];
  l.push(`fontes na tabela ## Arquivos : ${d.total}`);
  l.push(`congeladas e CONFEREM        : ${d.conferem.length}`);
  l.push(`congeladas e DIVERGEM        : ${d.divergem.length}`);
  l.push(`ausentes de bundle/arquivos/ : ${d.ausentes.length}`);
  for (const f of d.divergem) {
    l.push(`  DIVERGE ${f.caminho}`, `    esperado ${f.esperado}`, `    obtido   ${f.obtido}`);
  }
  for (const f of d.ausentes) l.push(`  AUSENTE  ${f.caminho}`);
  l.push("", "ancoragem cruzada contra RES-T-086 secao 2:");
  for (const x of a) l.push(`  ${x.confere ? "CONFERE" : "DIVERGE"}  ${x.caminho}  ${x.obtido}`);
  l.push("", `veredito do aceite: ${aprovado ? "TODAS AS FONTES CONFEREM" : "RECUSAR"}`);
  return { aprovado, texto: l.join("\n") };
}

module.exports = {
  ANCORAS_CRUZADAS,
  canonicaliza,
  conferirAncorasCruzadas,
  conferirDigests,
  lerTabelaArquivos,
  relatorio,
};

if (require.main === module) {
  const { aprovado, texto } = relatorio(process.argv[2] || process.cwd());
  process.stdout.write(`${texto}\n`);
  process.exitCode = aprovado ? 0 : 1;
}
