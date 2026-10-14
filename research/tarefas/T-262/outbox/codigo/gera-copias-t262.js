// research-meta
// id: research.tarefas.t-262.gera-copias
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
//
// Gera em <saida-dir> nulo.cpp = cabeca da fonte m2_ec_logdetrend (T-211) + cornacchia_v2 (T-235) + compute_ap_fast_v2 (T-239)
// + cabeca de nulo-t255.inc (T-255, ate a marca "T-255: replicas FIX") + codigo/nulo-t262.inc. Adaptacao de gera-copias-t255.js.
// Uso: node gera-copias-t262.js <bundle/arquivos> <outbox/codigo> <saida-dir>
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
function main() {
  const [bund, cod, out] = process.argv.slice(2);
  if (!bund || !cod || !out) throw new Error("uso: gera-copias-t262.js <bundle/arquivos> <outbox/codigo> <saida-dir>");
  fs.mkdirSync(out, { recursive: true });
  const ler = (p) => fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n");
  const t0 = ler(path.join(bund, "research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp"));
  const corn = ler(path.join(bund, "research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp"));
  const v2 = ler(path.join(bund, "research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp"));
  const i255 = ler(path.join(bund, "research/tarefas/T-255/outbox/codigo/nulo-t255.inc"));
  const h = (t) => crypto.createHash("sha256").update(t).digest("hex");
  if (t0.split("int main(){").length - 1 !== 1) throw new Error("main nao unico");
  const head = t0.slice(0, t0.indexOf("int main(){"));
  const marca = "// ===== T-255: replicas FIX";
  if (i255.split(marca).length - 1 !== 1) throw new Error("marca de T-255 nao unica");
  const cab255 = i255.slice(0, i255.indexOf(marca));
  const inc = ler(path.join(cod, "nulo-t262.inc"));
  const nulo = head + "\n// ===== T-262: cornacchia_v2 + compute_ap_fast_v2 =====\n" + corn + "\n" + v2 + "\n// ===== cabeca de nulo-t255.inc (T-255) =====\n" + cab255 + "\n// ===== driver nulo-t262.inc =====\n" + inc;
  fs.writeFileSync(path.join(out, "nulo.cpp"), nulo);
  const log = [`fonte logdetrend sha256(LF)=${h(t0)}`, `cornacchia-sucessor sha256(LF)=${h(corn)}`, `compute-ap-sucessor sha256(LF)=${h(v2)}`, `nulo-t255.inc sha256(LF)=${h(i255)} ; cabeca usada ${Buffer.byteLength(cab255)} bytes sha256(LF)=${h(cab255)}`, `nulo-t262.inc sha256(LF)=${h(inc)}`, `nulo.cpp sha256(LF)=${h(nulo)} bytes=${Buffer.byteLength(nulo)}`];
  fs.writeFileSync(path.join(out, "gera-copias.log"), log.join("\n") + "\n");
  process.stdout.write(log.join("\n") + "\n");
}
module.exports = { main };
if (require.main === module) main();
