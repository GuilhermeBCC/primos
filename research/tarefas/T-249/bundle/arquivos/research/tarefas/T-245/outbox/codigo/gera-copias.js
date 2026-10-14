// research-meta
// id: research.tarefas.t-245.gera-copias
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-13
// atualizado_em: 2026-10-13
//
// Gera, a partir das copias CONGELADAS do bundle de T-245, em <tmpdir>/t245/:
//   fast_orig.cpp, fast_v2.cpp, logd_orig.cpp, logd_v2.cpp  (macro MAXP_VAL no lugar do literal de MAX_P;
//   nas *_v2 as duas chamadas `compute_ap_fast(p)` viram `compute_ap_fast_v2(p)` e cornacchia_v2 +
//   compute_ap_fast_v2 sao inseridas antes de `int main(){`), e nulo.cpp / oraculo.cpp (cabeca do
//   programa original + v2 + nulo-main.inc / oraculo-main.inc). Cada substituicao exige unicidade/contagem
//   exata; escreve diffs (diff -u) em <outdir>. Nenhuma fonte e editada.
// Uso: node gera-copias.js <bundle/arquivos> <outbox/codigo> <saida-dir>
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
function main() {
  const [bund, cod, out] = process.argv.slice(2);
  if (!bund || !cod || !out) throw new Error("uso: gera-copias.js <bundle/arquivos> <outbox/codigo> <saida-dir>");
  fs.mkdirSync(out, { recursive: true });
  const ler = (p) => fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n");
  const fastSrc = path.join(bund, "fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp");
  const logdSrc = path.join(bund, "research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp");
  const cornSrc = path.join(bund, "research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp");
  const v2Src = path.join(bund, "research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp");
  const corn = ler(cornSrc), v2 = ler(v2Src);
  const conta = (t, s) => t.split(s).length - 1;
  const h = (t) => crypto.createHash("sha256").update(t).digest("hex");
  const log = [];
  const saidas = {};
  for (const [nome, src] of [["fast", fastSrc], ["logd", logdSrc]]) {
    const t0 = ler(src);
    if (conta(t0, "const i64 MAX_P=1000000000LL;") !== 1) throw new Error(nome + ": MAX_P literal nao unico");
    if (conta(t0, "int ap=compute_ap_fast(p);") !== 2) throw new Error(nome + ": chamadas != 2");
    if (conta(t0, "int main(){") !== 1) throw new Error(nome + ": main nao unico");
    const base = t0.replace("const i64 MAX_P=1000000000LL;", "const i64 MAX_P=MAXP_VAL;");
    saidas[nome + "_orig"] = base;
    const iMain = base.indexOf("int main(){");
    const ins = "\n// ===== T-245: inserido antes de main (cornacchia_v2 de T-235 + compute_ap_fast_v2 de T-239, verbatim) =====\n" + corn + "\n" + v2 + "\n// ===== fim da insercao =====\n";
    let v = base.slice(0, iMain) + ins + base.slice(iMain);
    v = v.split("int ap=compute_ap_fast(p);").join("int ap=compute_ap_fast_v2(p);");
    saidas[nome + "_v2"] = v;
    log.push(`${nome}: fonte sha256(LF)=${h(t0)}`);
  }
  // cabeca para nulo/oraculo: m2_ec_fast.cpp ate antes de main (inclui compute_ap_fast ORIGINAL) + v2
  const f0 = ler(fastSrc);
  const head = f0.slice(0, f0.indexOf("int main(){"));
  const mk = (inc) => head + "\n// ===== T-245: cornacchia_v2 + compute_ap_fast_v2 =====\n" + corn + "\n" + v2 + "\n// ===== main do driver =====\n" + ler(path.join(cod, inc));
  saidas.nulo = mk("nulo-main.inc");
  saidas.oraculo = mk("oraculo-main.inc");
  for (const [k, t] of Object.entries(saidas)) {
    fs.writeFileSync(path.join(out, k + ".cpp"), t);
    log.push(`${k}.cpp sha256(LF)=${h(t)} bytes=${Buffer.byteLength(t)}`);
  }
  fs.writeFileSync(path.join(out, "gera-copias.log"), log.join("\n") + "\n");
  process.stdout.write(log.join("\n") + "\n");
}
module.exports = { main };
if (require.main === module) main();
