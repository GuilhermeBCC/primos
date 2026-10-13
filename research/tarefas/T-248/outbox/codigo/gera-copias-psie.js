// research-meta
// id: research.tarefas.t-248.gera-copias-psie
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-13
// atualizado_em: 2026-10-13
//
// Gera em <saida-dir>: psie_orig.cpp (m2_ec_psiE.cpp VERBATIM, bytes iguais) e psie_v2.cpp (as duas chamadas
// `int ap = compute_ap_fast(p);` viram `compute_ap_fast_v2(p)`; cornacchia_v2 de T-235 e compute_ap_fast_v2 de T-239,
// verbatim, entram antes de `int main(`). Cada substituicao exige contagem exata. Nenhuma fonte e editada.
// Uso: node gera-copias-psie.js <bundle/arquivos> <saida-dir>
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

function main() {
  const [bund, out] = process.argv.slice(2);
  if (!bund || !out) throw new Error("uso: gera-copias-psie.js <bundle/arquivos> <saida-dir>");
  fs.mkdirSync(out, { recursive: true });
  const ler = (p) => fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n");
  const conta = (t, s) => t.split(s).length - 1;
  const h = (t) => crypto.createHash("sha256").update(t).digest("hex");
  const psi = ler(path.join(bund, "fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp"));
  const corn = ler(path.join(bund, "research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp"));
  const v2 = ler(path.join(bund, "research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp"));
  if (conta(psi, "int ap = compute_ap_fast(p);") !== 2) throw new Error("chamadas != 2: " + conta(psi, "int ap = compute_ap_fast(p);"));
  if (conta(psi, "int main(int argc, char** argv) {") !== 1) throw new Error("main nao unico");
  const iMain = psi.indexOf("int main(int argc, char** argv) {");
  const ins = "\n// ===== T-248: cornacchia_v2 (T-235) + compute_ap_fast_v2 (T-239), verbatim, inseridos antes de main =====\n" + corn + "\n" + v2 + "\n// ===== fim da insercao =====\n";
  let v = psi.slice(0, iMain) + ins + psi.slice(iMain);
  v = v.split("int ap = compute_ap_fast(p);").join("int ap = compute_ap_fast_v2(p);");
  const log = [`m2_ec_psiE.cpp (LF) sha256=${h(psi)}`];
  for (const [k, t] of [["psie_orig", psi], ["psie_v2", v]]) {
    fs.writeFileSync(path.join(out, k + ".cpp"), t);
    log.push(`${k}.cpp sha256(LF)=${h(t)} bytes=${Buffer.byteLength(t)}`);
  }
  fs.writeFileSync(path.join(out, "gera-copias-psie.log"), log.join("\n") + "\n");
  process.stdout.write(log.join("\n") + "\n");
}
module.exports = { main };
if (require.main === module) main();
