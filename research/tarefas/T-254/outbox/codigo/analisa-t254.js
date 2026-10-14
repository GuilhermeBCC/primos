// research-meta
// id: research.tarefas.t-254.analisa
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
//
// Analise de T-254. Uso: node analisa-t254.js <tmp-dir-com-out_*.txt> <bundle/arquivos> <saida-dir>
// Para k em 7, 8: (1) confere mu das cinco variantes do comp desta tarefa contra o out_comp_k de T-249 (8 decimais, texto %.8f);
// (2) confere SEED0 do nulo contra mu(v2) do comp; (3) roda stats-t252.js (verbatim, do bundle) sobre FIX 1..1000 (primaria) e
// FIX 1..10000 (secundaria) uma vez por variante; (4) aplica o criterio de morte pre-registrado.
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const VARS = ["orig", "guarda", "corn", "guardacorn", "v2"];
const lerLinhas = (f) => fs.readFileSync(f, "utf8").replace(/\r/g, "").split("\n");
function varMu(f) { const r = {}; for (const l of lerLinhas(f)) { const m = l.match(/^VAR (\S+) (\S+) /); if (m) r[m[1]] = m[2]; } return r; }
function main() {
  const [tmp, bund, saida] = process.argv.slice(2);
  if (!tmp || !bund || !saida) throw new Error("uso: analisa-t254.js <tmp> <bundle/arquivos> <saida-dir>");
  const stats = path.join(bund, "research/tarefas/T-252/outbox/codigo/stats-t252.js");
  const t249 = path.join(bund, "research/tarefas/T-249/outbox/tabelas");
  const ref249 = lerLinhas(path.join(t249, "stats.txt"));
  const out = []; let disparou = false, invalido = false;
  for (const k of [7, 8]) {
    const X = `10^${k}`;
    const comp = varMu(path.join(tmp, `out_comp_${k}.txt`)), ref = varMu(path.join(t249, `out_comp_${k}.txt`));
    out.push(`== ${X} ==`);
    const compL = lerLinhas(path.join(tmp, `out_comp_${k}.txt`)), nuloL = lerLinhas(path.join(tmp, `out_nulo_${k}.txt`));
    out.push(`GT comp: ${compL.find((l) => l.startsWith("GT "))} ; GT nulo: ${nuloL.find((l) => l.startsWith("GT "))}`);
    out.push(`APV2 nulo: ${nuloL.find((l) => l.startsWith("APV2"))}`);
    // (1) mu das variantes contra T-249
    for (const v of VARS) { const ok = comp[v] === ref[v]; if (!ok) invalido = true; out.push(`CONTROLE mu(${v}): esta tarefa ${comp[v]} ; T-249 ${ref[v]} ; igual em 8 decimais: ${ok}`); }
    // (2) SEED0
    const s0 = nuloL.find((l) => l.startsWith("SEED0 ")).split(" ")[1]; const ok0 = s0 === comp.v2; if (!ok0) invalido = true;
    out.push(`CONTROLE SEED0 do nulo ${s0} ; mu(v2) do comp ${comp.v2} ; igual: ${ok0}`);
    // (3) estatistica por variante
    const prim = nuloL.filter((l) => !(/^FIX (\d+) /.test(l) && Number(l.split(" ")[1]) > 1000));
    fs.writeFileSync(path.join(tmp, `out_nulo_${k}_prim.txt`), prim.join("\n") + "\n");
    // p95 LEG (M=40) contra o correlacionado de T-249
    const refLine = ref249.find((l) => l.startsWith(`${X} NULO`)); const refP95 = refLine.match(/p95t7=(\S+)/)[1];
    const statsRun = (arq, mu) => execFileSync("node", [stats, arq, String(mu)], { encoding: "utf8", maxBuffer: 1 << 26 }).split("\n");
    const sv = {};
    for (const v of VARS) sv[v] = { prim: statsRun(path.join(tmp, `out_nulo_${k}_prim.txt`), comp[v]), sec: statsRun(path.join(tmp, `out_nulo_${k}.txt`), comp[v]) };
    const pLeg = sv.v2.prim.find((l) => l.startsWith("LEG p95_t7")).match(/LEG p95_t7 (\S+)/)[1];
    const legOk = Number(pLeg).toPrecision(6) === Number(refP95).toPrecision(6) || Math.abs(Number(pLeg) - Number(refP95)) / Number(refP95) < 1e-5;
    out.push(`CONTROLE p95 LEG (M=40) desta tarefa ${pLeg} ; p95 correlacionado de T-249 (stats.txt) ${refP95} ; iguais a ~6 algarismos: ${legOk}`);
    const p95 = sv.v2.prim.find((l) => l.startsWith("FIX p95_t7"));
    out.push(`FIX primaria (M=1000): ${p95}`);
    out.push(`FIX secundaria (M=10000): ${sv.v2.sec.find((l) => l.startsWith("FIX p95_t7"))}`);
    out.push(`FIX primaria: ${sv.v2.prim.find((l) => l.startsWith("FIX n"))}`);
    const p95v = Number(p95.match(/FIX p95_t7 (\S+)/)[1]), ciHi = Number(p95.match(/\; (\S+)\]/)[1]);
    out.push(`p95 correlacionado de T-249 / p95 FIX = ${(Number(refP95) / p95v).toFixed(4)}`);
    // (4) por variante
    out.push("variante | mu | classe em T-249 | posicao no FIX M=1000 | acima do p95 FIX | acima do IC95 sup | |mu|>p95|mu| | veredito do criterio");
    for (const v of VARS) {
      const mu = Number(comp[v]);
      const t249l = ref249.find((l) => l.startsWith(`${X} ${v} `)); const fora249 = /acima_p95=true/.test(t249l);
      const pos = sv[v].prim.find((l) => l.startsWith("FIX mu_v2 posicao")), posSec = sv[v].sec.find((l) => l.startsWith("FIX mu_v2 posicao"));
      const acima = mu > p95v, acimaIC = mu > ciHi;
      const dispara = fora249 ? !acima : acima; if (dispara) disparou = true;
      out.push(`${v} | ${comp[v]} | ${fora249 ? "fora do nulo (acima do p95 correlacionado)" : "dentro do nulo"} | ${pos.replace("FIX mu_v2 posicao: ", "")} | ${acima} | ${acimaIC} | ${/\|mu_v2\| > p95_abs: true/.test(pos)} | ${dispara ? "DISPARA" : "nao dispara"}`);
      out.push(`  secundaria M=10000: ${posSec.replace("FIX mu_v2 posicao: ", "")}`);
    }
    out.push("");
  }
  out.push(`CONTROLES INVALIDOS (mu de T-249 nao reproduzido em 8 decimais ou SEED0 != mu(v2)): ${invalido}`);
  out.push(`CRITERIO DE MORTE (i: fora->dentro, ii: dentro->fora) DISPARA: ${disparou}`);
  fs.mkdirSync(saida, { recursive: true });
  fs.writeFileSync(path.join(saida, "analise.txt"), out.join("\n") + "\n");
  process.stdout.write(out.join("\n") + "\n");
}
module.exports = { main };
if (require.main === module) main();
