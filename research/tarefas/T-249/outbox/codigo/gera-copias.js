// research-meta
// id: research.tarefas.t-249.gera-copias
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-13
// atualizado_em: 2026-10-13
//
// Gera, a partir das copias CONGELADAS do bundle de T-249, em <saida-dir>:
//   var_orig.cpp, var_guarda.cpp, var_corn.cpp, var_guardacorn.cpp, var_v2.cpp  (programas completos m2_ec_fast
//   com MAX_P do literal para a macro MAXP_VAL e UMA variante de compute_ap), nulo.cpp (driver do nulo de
//   T-245, verbatim, sobre |a_p| de v2) e comp.cpp (driver de comparacao das cinco variantes).
// Variantes (todas por substituicao textual de contagem exata sobre m2_ec_fast.cpp):
//   guarda : `if(i>0&&(c[i]==c[0]||c[i]==-c[0]))continue;` -> `if(i>0&&c[i]==c[0])continue;`
//   corn   : `if(!cornacchia(p,s,t)&&` -> `if(!cornacchia_v2(p,s,t)&&`  (+ cornacchia_v2 de T-235 verbatim antes da funcao)
//   guardacorn: as duas; v2 : compute_ap_fast_v2 de T-239 verbatim (+ cornacchia_v2) antes de main, 2 chamadas trocadas.
// Escreve diff -u de cada variante contra var_orig em <saida-dir>/diffs. Nenhuma fonte e editada.
// Uso: node gera-copias.js <bundle/arquivos> <outbox/codigo> <saida-dir>
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { execFileSync } = require("child_process");
function main() {
  const [bund, cod, out] = process.argv.slice(2);
  if (!bund || !cod || !out) throw new Error("uso: gera-copias.js <bundle/arquivos> <outbox/codigo> <saida-dir>");
  fs.mkdirSync(path.join(out, "diffs"), { recursive: true });
  const ler = (p) => fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n");
  const f0 = ler(path.join(bund, "fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp"));
  const corn = ler(path.join(bund, "research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp"));
  const v2 = ler(path.join(bund, "research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp"));
  const conta = (t, s) => t.split(s).length - 1;
  const h = (t) => crypto.createHash("sha256").update(t).digest("hex");
  const unico = (t, s, n, rot) => { if (conta(t, s) !== n) throw new Error(`${rot}: ocorrencias de ${JSON.stringify(s)} = ${conta(t, s)}, esperado ${n}`); };
  const MAXP = "const i64 MAX_P=1000000000LL;", FN = "int compute_ap_fast(i64 p){", MAIN = "int main(){";
  const GORIG = "if(i>0&&(c[i]==c[0]||c[i]==-c[0]))continue;", GNOVA = "if(i>0&&c[i]==c[0])continue;";
  const CORN = "if(!cornacchia(p,s,t)&&", CORNV2 = "if(!cornacchia_v2(p,s,t)&&";
  const CALL = "int ap=compute_ap_fast(p);";
  unico(f0, MAXP, 1, "MAX_P"); unico(f0, FN, 1, "FN"); unico(f0, MAIN, 1, "main"); unico(f0, GORIG, 1, "guarda"); unico(f0, CORN, 1, "cornacchia"); unico(f0, CALL, 2, "chamadas");
  const iFn = f0.indexOf(FN), iMain = f0.indexOf(MAIN);
  const pre = f0.slice(0, iFn), fn = f0.slice(iFn, iMain), pos = f0.slice(iMain);
  const comMaxP = (t) => t.replace(MAXP, "const i64 MAX_P=MAXP_VAL;");
  const fnVar = { orig: fn, guarda: fn.replace(GORIG, GNOVA), corn: fn.replace(CORN, CORNV2), guardacorn: fn.replace(GORIG, GNOVA).replace(CORN, CORNV2) };
  const nota = (s) => `\n// ===== T-249: ${s} =====\n`;
  const log = [`m2_ec_fast.cpp sha256(LF)=${h(f0)}`, `cornacchia-sucessor.cpp sha256(LF)=${h(corn)}`, `compute-ap-sucessor.cpp sha256(LF)=${h(v2)}`];
  const saidas = {};
  for (const k of ["orig", "guarda", "corn", "guardacorn"]) {
    const usaCorn = k === "corn" || k === "guardacorn";
    saidas["var_" + k] = comMaxP(pre + (usaCorn ? nota("cornacchia_v2 de T-235, verbatim") + corn + nota("fim") : "") + fnVar[k] + pos);
  }
  const base = comMaxP(f0);
  let v = base.slice(0, base.indexOf(MAIN)) + nota("cornacchia_v2 (T-235) + compute_ap_fast_v2 (T-239), verbatim") + corn + "\n" + v2 + nota("fim") + base.slice(base.indexOf(MAIN));
  v = v.split(CALL).join("int ap=compute_ap_fast_v2(p);");
  saidas.var_v2 = v;
  // cabeca para nulo/comp: m2_ec_fast ate antes de main (compute_ap_fast ORIGINAL inclusa)
  const cabeca = f0.slice(0, iMain);
  const renomeia = (k) => fnVar[k].replace(FN, `int compute_ap_${k}(i64 p){`);
  saidas.nulo = cabeca + nota("cornacchia_v2 + compute_ap_fast_v2") + corn + "\n" + v2 + nota("main do driver") + ler(path.join(cod, "nulo-main.inc"));
  saidas.comp = cabeca + nota("cornacchia_v2 + compute_ap_fast_v2") + corn + "\n" + v2 + nota("variantes renomeadas")
    + ["orig", "guarda", "corn", "guardacorn"].map(renomeia).join("\n") + nota("main do driver") + ler(path.join(cod, "comp-main.cpp"));
  for (const [k, t] of Object.entries(saidas)) {
    fs.writeFileSync(path.join(out, k + ".cpp"), t);
    log.push(`${k}.cpp sha256(LF)=${h(t)} bytes=${Buffer.byteLength(t)}`);
  }
  for (const k of ["guarda", "corn", "guardacorn", "v2"]) {
    let d = "";
    try { execFileSync("diff", ["-u", path.join(out, "var_orig.cpp"), path.join(out, "var_" + k + ".cpp")], { encoding: "utf8" }); } catch (e) { d = e.stdout || ""; }
    fs.writeFileSync(path.join(out, "diffs", k + ".diff"), d);
    log.push(`diff var_orig -> var_${k}: ${d.split("\n").filter((l) => /^[+-][^+-]/.test(l)).length} linhas +/-`);
  }
  fs.writeFileSync(path.join(out, "gera-copias.log"), log.join("\n") + "\n");
  process.stdout.write(log.join("\n") + "\n");
}
module.exports = { main };
if (require.main === module) main();
