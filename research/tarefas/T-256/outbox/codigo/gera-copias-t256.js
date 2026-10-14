// research-meta
// id: research.tarefas.t-256.gera-copias
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
//
// Gera em <saida-dir> psie_nulo.cpp = m2_ec_psiE.cpp VERBATIM ate antes de `int main(int argc, char** argv) {` +
// cornacchia_v2 (T-235) + compute_ap_fast_v2 (T-239), verbatim, + nulo-t256.cpp (driver). Adaptacao de gera-copias-psie.js
// (T-248). Nenhuma fonte e editada. Uso: node gera-copias-t256.js <bundle/arquivos> <outbox/codigo> <saida-dir>
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

function main() {
  const [bund, cod, out] = process.argv.slice(2);
  if (!bund || !cod || !out) throw new Error("uso: gera-copias-t256.js <bundle/arquivos> <outbox/codigo> <saida-dir>");
  fs.mkdirSync(out, { recursive: true });
  const ler = (p) => fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n");
  const h = (t) => crypto.createHash("sha256").update(t).digest("hex");
  const psi = ler(path.join(bund, "fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp"));
  const corn = ler(path.join(bund, "research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp"));
  const v2 = ler(path.join(bund, "research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp"));
  const drv = ler(path.join(cod, "nulo-t256.cpp"));
  const marca = "int main(int argc, char** argv) {";
  if (psi.split(marca).length - 1 !== 1) throw new Error("main nao unico em psiE");
  const head = psi.slice(0, psi.indexOf(marca));
  const t = head + "\n// ===== T-256: cornacchia_v2 (T-235) + compute_ap_fast_v2 (T-239), verbatim =====\n" + corn + "\n" + v2 + "\n// ===== driver nulo-t256.cpp =====\n" + drv;
  fs.writeFileSync(path.join(out, "psie_nulo.cpp"), t);
  const log = [`m2_ec_psiE.cpp (LF) sha256=${h(psi)}`, `cornacchia-sucessor.cpp (LF) sha256=${h(corn)}`, `compute-ap-sucessor.cpp (LF) sha256=${h(v2)}`, `nulo-t256.cpp (LF) sha256=${h(drv)}`, `psie_nulo.cpp sha256(LF)=${h(t)} bytes=${Buffer.byteLength(t)}`];
  fs.writeFileSync(path.join(out, "gera-copias.log"), log.join("\n") + "\n");
  process.stdout.write(log.join("\n") + "\n");
}
module.exports = { main };
if (require.main === module) main();
