// research-meta
// id: research.tarefas.t-250.stats
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-13
// atualizado_em: 2026-10-13
// Estatisticas do nulo a 10^9 (adaptacao de T-245 stats.js: le out_nulo_<s>.txt, s dado). p95 tipo 7 (indice 0,95*(n-1)); sigma amostral n-1.
// Uso: node stats-t250.js <dir> <s>   (le <dir>/out_nulo_<s>.txt, out_logd_orig.txt, out_logd_v2.txt se existirem)
const fs = require("fs");
const path = require("path");
function main(dir, s) {
  const L = fs.readFileSync(path.join(dir, `out_nulo_${s}.txt`), "utf8").split("\n").filter((l) => l.startsWith("SEED ")).map((l) => l.split(" ").slice(1).map(Number));
  const r = L.filter((x) => x[0] > 0);
  const q = (a, p) => { a = [...a].sort((x, y) => x - y); const i = p * (a.length - 1), lo = Math.floor(i); return a[lo] + (a[Math.min(lo + 1, a.length - 1)] - a[lo]) * (i - lo); };
  const out = [];
  const res = {};
  for (const [nm, k] of [["mu", 1], ["theta_det(informativo,fast)", 3], ["theta_lin", 4]]) {
    const v = r.map((x) => x[k]); const m = v.reduce((a, b) => a + b) / v.length;
    const sd = Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / (v.length - 1));
    res[nm] = { m, sd, p95: q(v, 0.95) };
    out.push(`${s} ${nm} n ${v.length} mean ${m.toPrecision(6)} sd ${sd.toPrecision(5)} min ${Math.min(...v).toPrecision(6)} max ${Math.max(...v).toPrecision(6)} p95t7 ${q(v, 0.95).toPrecision(6)} seed0 ${L[0][k]}`);
  }
  const a = r.map((x) => Math.abs(x[1]));
  out.push(`${s} |mu| p95t7 ${q(a, 0.95).toPrecision(6)}`);
  const num = (f, re) => { try { const t = fs.readFileSync(path.join(dir, f), "utf8"); const m = t.match(re); return m ? Number(m[1]) : null; } catch (e) { return null; } };
  for (const prog of ["logd_orig", "logd_v2"]) {
    const mu = num(`out_${prog}.txt`, /mu_linear = (-?[0-9.]+)/);
    const tl = num(`out_${prog}.txt`, /LINEAR \(mu\*pi\)\s+(-?[0-9.]+)/);
    if (mu === null) continue;
    const z = (mu - res.mu.m) / res.mu.sd;
    out.push(`${prog} mu ${mu} theta_lin ${tl} z_vs_nulo ${z.toFixed(2)} acima_p95_nulo ${mu > res.mu.p95} abs_mu_acima_p95_abs ${Math.abs(mu) > q(a, 0.95)}`);
  }
  process.stdout.write(out.join("\n") + "\n");
}
module.exports = { main };
if (require.main === module) main(process.argv[2], process.argv[3]);
