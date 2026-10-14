// research-meta
// id: research.tarefas.t-255.gera-copias
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
//
// Gera em <saida-dir> nulo.cpp = cabeca da fonte m2_ec_logdetrend (T-211) + cornacchia_v2 (T-235) +
// compute_ap_fast_v2 (T-239) + codigo/nulo-t255.inc. Adaptacao de gera-copias-t252.js (so troca o .inc).
// Uso: node gera-copias-t255.js <bundle/arquivos> <outbox/codigo> <saida-dir>
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
function main() {
  const [bund, cod, out] = process.argv.slice(2);
  if (!bund || !cod || !out) throw new Error("uso: gera-copias-t255.js <bundle/arquivos> <outbox/codigo> <saida-dir>");
  fs.mkdirSync(out, { recursive: true });
  const ler = (p) => fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n");
  const t0 = ler(path.join(bund, "research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp"));
  const corn = ler(path.join(bund, "research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp"));
  const v2 = ler(path.join(bund, "research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp"));
  const h = (t) => crypto.createHash("sha256").update(t).digest("hex");
  if (t0.split("int main(){").length - 1 !== 1) throw new Error("main nao unico");
  const head = t0.slice(0, t0.indexOf("int main(){"));
  const inc = ler(path.join(cod, "nulo-t255.inc"));
  const nulo = head + "\n// ===== T-255: cornacchia_v2 + compute_ap_fast_v2 =====\n" + corn + "\n" + v2 + "\n// ===== driver nulo-t255.inc =====\n" + inc;
  fs.writeFileSync(path.join(out, "nulo.cpp"), nulo);
  // verificacao: a cabeca do .inc e igual byte a byte ao prefixo de nulo-t252.inc de T-252
  const i252 = ler(path.join(bund, "research/tarefas/T-252/outbox/codigo/nulo-t252.inc"));
  const marca = "// ===== T-252: replicas e main novos";
  const cab252 = i252.slice(0, i252.indexOf(marca));
  const cab255 = inc.slice(0, inc.indexOf("// ===== T-255: replicas FIX"));
  const log = [`fonte logdetrend sha256(LF)=${h(t0)}`, `nulo-t255.inc sha256(LF)=${h(inc)}`, `cabeca(T-252, ate marca)==cabeca(T-255): ${cab252 === cab255} (${Buffer.byteLength(cab252)} bytes)`, `nulo.cpp sha256(LF)=${h(nulo)} bytes=${Buffer.byteLength(nulo)}`];
  fs.writeFileSync(path.join(out, "gera-copias.log"), log.join("\n") + "\n");
  process.stdout.write(log.join("\n") + "\n");
}
module.exports = { main };
if (require.main === module) main();
