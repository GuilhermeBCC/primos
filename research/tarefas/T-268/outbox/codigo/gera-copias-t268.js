// research-meta
// id: research.tarefas.t-268.gera-copias
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
//
// Gera em <saida-dir> cmp_t268.cpp = m2_ec_fast_v2.cpp VERBATIM ate antes de `int main(){` + cmp-t268.cpp (driver).
// Nenhuma fonte e editada. Uso: node gera-copias-t268.js <bundle/arquivos> <outbox/codigo> <saida-dir>
// (psie_nulo.cpp, o lado ORIGINAL, e gerado por gera-copias-t263.js, inalterado.)
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
function main() {
  const [bund, cod, out] = process.argv.slice(2);
  if (!bund || !cod || !out) throw new Error("uso: gera-copias-t268.js <bundle/arquivos> <outbox/codigo> <saida-dir>");
  fs.mkdirSync(out, { recursive: true });
  const ler = (p) => fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n");
  const h = (t) => crypto.createHash("sha256").update(t).digest("hex");
  const v2 = ler(path.join(bund, "research/evidencias/m2_ec_fast_v2.cpp"));
  const drv = ler(path.join(cod, "cmp-t268.cpp"));
  const marca = "int main(){";
  if (v2.split(marca).length - 1 !== 1) throw new Error("main nao unico em m2_ec_fast_v2.cpp");
  const head = v2.slice(0, v2.indexOf(marca));
  const t = head + "\n// ===== driver cmp-t268.cpp =====\n" + drv;
  fs.writeFileSync(path.join(out, "cmp_t268.cpp"), t);
  const log = [`m2_ec_fast_v2.cpp (LF) sha256=${h(v2)}`, `cmp-t268.cpp (LF) sha256=${h(drv)}`, `cmp_t268.cpp sha256(LF)=${h(t)} bytes=${Buffer.byteLength(t)}`];
  fs.writeFileSync(path.join(out, "gera-copias-t268.log"), log.join("\n") + "\n");
  process.stdout.write(log.join("\n") + "\n");
}
module.exports = { main };
if (require.main === module) main();
