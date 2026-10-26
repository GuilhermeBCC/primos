// research-meta
// id: research.tarefas.t-269.gera-copias
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-26
// atualizado_em: 2026-10-26
//
// Gera em <saida-dir>: psie_rec.cpp = m2_ec_psiE.cpp VERBATIM ate antes de `int main(int argc, char** argv) {` + orig-t269.cpp;
//                      cmp_t269.cpp = m2_ec_fast_v2.cpp VERBATIM ate antes de `int main(){` + cmp-t269.cpp.
// Nenhuma fonte e editada. Uso: node gera-copias-t269.js <bundle/arquivos> <outbox/codigo> <saida-dir>
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
function main() {
  const [bund, cod, out] = process.argv.slice(2);
  if (!bund || !cod || !out) throw new Error("uso: gera-copias-t269.js <bundle/arquivos> <outbox/codigo> <saida-dir>");
  fs.mkdirSync(out, { recursive: true });
  const ler = (p) => fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n");
  const h = (t) => crypto.createHash("sha256").update(t).digest("hex");
  const log = [];
  const par = [
    [path.join(bund, "fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp"), "int main(int argc, char** argv) {", "orig-t269.cpp", "psie_rec.cpp"],
    [path.join(bund, "research/evidencias/m2_ec_fast_v2.cpp"), "int main(){", "cmp-t269.cpp", "cmp_t269.cpp"],
  ];
  for (const [src, marca, drvNome, saida] of par) {
    const s = ler(src), drv = ler(path.join(cod, drvNome));
    if (s.split(marca).length - 1 !== 1) throw new Error("main nao unico em " + src);
    const t = s.slice(0, s.indexOf(marca)) + "\n// ===== driver " + drvNome + " =====\n" + drv;
    fs.writeFileSync(path.join(out, saida), t);
    log.push(`${path.basename(src)} (LF) sha256=${h(s)}`, `${drvNome} (LF) sha256=${h(drv)}`, `${saida} sha256(LF)=${h(t)} bytes=${Buffer.byteLength(t)}`);
  }
  fs.writeFileSync(path.join(out, "gera-copias-t269.log"), log.join("\n") + "\n");
  process.stdout.write(log.join("\n") + "\n");
}
module.exports = { main };
if (require.main === module) main();
