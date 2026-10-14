// research-meta
// id: research.tarefas.t-250.gera-copias
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-13
// atualizado_em: 2026-10-13
//
// Gera em <saida-dir>: logd_orig.cpp (BYTES da fonte, LF, sem edicao), logd_v2.cpp (2 chamadas trocadas +
// cornacchia_v2 e compute_ap_fast_v2 inseridas antes de main) e nulo.cpp (cabeca da fonte logdetrend +
// v2 + nulo-main.inc de T-245, copiado verbatim para esta outbox). Adaptacao de T-245 gera-copias.js:
// aqui MAX_P NAO e trocado (10^9 literal), e a cabeca do nulo e a de m2_ec_logdetrend (nao m2_ec_fast).
// Uso: node gera-copias-t250.js <bundle/arquivos> <outbox/codigo> <saida-dir>
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
function main() {
  const [bund, cod, out] = process.argv.slice(2);
  if (!bund || !cod || !out) throw new Error("uso: gera-copias-t250.js <bundle/arquivos> <outbox/codigo> <saida-dir>");
  fs.mkdirSync(out, { recursive: true });
  const ler = (p) => fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n");
  const logdSrc = path.join(bund, "research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp");
  const corn = ler(path.join(bund, "research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp"));
  const v2 = ler(path.join(bund, "research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp"));
  const conta = (t, s) => t.split(s).length - 1;
  const h = (t) => crypto.createHash("sha256").update(t).digest("hex");
  const t0 = ler(logdSrc);
  if (conta(t0, "const i64 MAX_P=1000000000LL;") !== 1) throw new Error("MAX_P literal nao unico");
  if (conta(t0, "int ap=compute_ap_fast(p);") !== 2) throw new Error("chamadas != 2");
  if (conta(t0, "int main(){") !== 1) throw new Error("main nao unico");
  const iMain = t0.indexOf("int main(){");
  const ins = "\n// ===== T-250: inserido antes de main (cornacchia_v2 de T-235 + compute_ap_fast_v2 de T-239, verbatim) =====\n" + corn + "\n" + v2 + "\n// ===== fim da insercao =====\n";
  const v = (t0.slice(0, iMain) + ins + t0.slice(iMain)).split("int ap=compute_ap_fast(p);").join("int ap=compute_ap_fast_v2(p);");
  const head = t0.slice(0, iMain);
  const nulo = head + "\n// ===== T-250: cornacchia_v2 + compute_ap_fast_v2 =====\n" + corn + "\n" + v2 + "\n// ===== main do driver (nulo-main.inc de T-245) =====\n" + ler(path.join(cod, "nulo-main.inc"));
  const saidas = { logd_orig: t0, logd_v2: v, nulo };
  const log = [`fonte logdetrend sha256(LF)=${h(t0)}`];
  for (const [k, t] of Object.entries(saidas)) {
    fs.writeFileSync(path.join(out, k + ".cpp"), t);
    log.push(`${k}.cpp sha256(LF)=${h(t)} bytes=${Buffer.byteLength(t)}`);
  }
  fs.writeFileSync(path.join(out, "gera-copias.log"), log.join("\n") + "\n");
  process.stdout.write(log.join("\n") + "\n");
}
module.exports = { main };
if (require.main === module) main();
