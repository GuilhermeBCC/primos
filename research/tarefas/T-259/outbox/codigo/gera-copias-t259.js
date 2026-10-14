// research-meta
// id: research.tarefas.t-259.gera-copias
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
//
// Gera em <saida-dir> psie_nulo.cpp = m2_ec_psiE.cpp VERBATIM ate antes de `int main(int argc, char** argv) {` +
// nulo-t259.cpp (driver). O compute_ap_fast ORIGINAL ja esta em m2_ec_psiE.cpp: sem cornacchia_v2/v2. Adaptacao de
// gera-copias-t256.js. Nenhuma fonte e editada. Uso: node gera-copias-t259.js <bundle/arquivos> <outbox/codigo> <saida-dir>
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

function main() {
  const [bund, cod, out] = process.argv.slice(2);
  if (!bund || !cod || !out) throw new Error("uso: gera-copias-t259.js <bundle/arquivos> <outbox/codigo> <saida-dir>");
  fs.mkdirSync(out, { recursive: true });
  const ler = (p) => fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n");
  const h = (t) => crypto.createHash("sha256").update(t).digest("hex");
  const psi = ler(path.join(bund, "fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp"));
  const drv = ler(path.join(cod, "nulo-t259.cpp"));
  const marca = "int main(int argc, char** argv) {";
  if (psi.split(marca).length - 1 !== 1) throw new Error("main nao unico em psiE");
  const head = psi.slice(0, psi.indexOf(marca));
  const t = head + "\n// ===== driver nulo-t259.cpp (compute_ap_fast original) =====\n" + drv;
  fs.writeFileSync(path.join(out, "psie_nulo.cpp"), t);
  const log = [`m2_ec_psiE.cpp (LF) sha256=${h(psi)}`, `nulo-t259.cpp (LF) sha256=${h(drv)}`, `psie_nulo.cpp sha256(LF)=${h(t)} bytes=${Buffer.byteLength(t)}`];
  fs.writeFileSync(path.join(out, "gera-copias.log"), log.join("\n") + "\n");
  process.stdout.write(log.join("\n") + "\n");
}
module.exports = { main };
if (require.main === module) main();
