// T-108 - conferencia dos sha256 das fontes congeladas do bundle contra a tabela
// "## Arquivos" de manifesto-montagem.md. Etapa de ACEITE (secao 1 do papel
// agente-cientifico): "Confira, antes de tocar em dado: os sha256 das fontes congeladas".
//
// Regra de canonicalizacao replicada de montar-contexto.js/OP-437: para fontes sob
// research/tarefas/T-NNN/outbox/ com extensao .txt/.csv/.tsv/.json o digest pinado e o
// da forma LF (CRLF->LF). Para todo o resto o digest e dos bytes brutos do arquivo
// congelado em bundle/arquivos/.
//
// Uso: node outbox/codigo/conferir-digests.js   (a partir de research/tarefas/T-108)
const fs = require("fs");
const crypto = require("crypto");
const path = require("path");

const manifesto = fs.readFileSync("manifesto-montagem.md", "utf8");
const linhas = manifesto.split(/\r?\n/);
const inicio = linhas.findIndex((l) => l.startsWith("| entidade | caminho | sha256"));
if (inicio < 0) throw new Error("tabela ## Arquivos nao encontrada");

const CANON = new Set([".txt", ".csv", ".tsv", ".json"]);
function canonicaliza(caminho, buf) {
  const ext = path.extname(caminho).toLowerCase();
  const emOutbox = /^research\/tarefas\/T-\d+\/outbox\//.test(caminho);
  if (emOutbox && CANON.has(ext)) {
    return Buffer.from(buf.toString("utf8").replace(/\r\n/g, "\n"), "utf8");
  }
  return buf;
}

let total = 0, ok = 0;
const falhas = [], ausentes = [];
for (let i = inicio + 2; i < linhas.length; i++) {
  const l = linhas[i];
  if (!l.startsWith("|")) break;
  const col = l.split("|").map((s) => s.trim());
  const [, entidade, caminho, sha] = col;
  if (!/^[0-9a-f]{64}$/.test(sha || "")) continue;
  total++;
  const congelado = path.join("bundle", "arquivos", caminho);
  if (!fs.existsSync(congelado)) { ausentes.push(caminho); continue; }
  const bruto = fs.readFileSync(congelado);
  const d = crypto.createHash("sha256").update(canonicaliza(caminho, bruto)).digest("hex");
  if (d === sha) ok++;
  else falhas.push({ entidade, caminho, esperado: sha, obtido: d });
}

console.log("fontes na tabela ## Arquivos : " + total);
console.log("congeladas e CONFEREM        : " + ok);
console.log("congeladas e DIVERGEM        : " + falhas.length);
console.log("ausentes de bundle/arquivos/ : " + ausentes.length);
for (const f of falhas) console.log("  DIVERGE " + f.caminho + "\n    esperado " + f.esperado + "\n    obtido   " + f.obtido);
for (const a of ausentes) console.log("  AUSENTE  " + a);

// os dois digests conferiveis contra um TERCEIRO documento (RES-T-086 secao 2),
// citados em bundle/instrucoes.md item 1
const TERCEIROS = {
  "research/tarefas/T-083/outbox/enumeracao-mutantes.py":
    "55a17bc41f7487e5e04b70d43eed223250bffec52aeb8aa10dcd931fbb1e1c8c",
  "research/tarefas/T-064/outbox/verificacao-kummer-estendida.py":
    "e326f0f99bf7d15b1dc9a79b2d7518f84305ead8dcfc52ae261087fb81dec847",
};
console.log("\nancoragem cruzada contra RES-T-086 secao 2:");
for (const [c, esperado] of Object.entries(TERCEIROS)) {
  const d = crypto.createHash("sha256").update(fs.readFileSync(path.join("bundle", "arquivos", c))).digest("hex");
  console.log("  " + (d === esperado ? "CONFERE" : "DIVERGE") + "  " + c + "  " + d);
}
console.log("\nveredito do aceite: " + (falhas.length === 0 && ausentes.length === 0 ? "TODAS AS FONTES CONFEREM" : "RECUSAR"));
