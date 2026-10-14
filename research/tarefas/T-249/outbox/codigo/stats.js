// research-meta
// id: research.tarefas.t-249.stats
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-13
// atualizado_em: 2026-10-13
//
// Le <dir>/out_nulo_S.txt e out_var_<k>_S.txt (S=7,8) e imprime: estatistica do nulo (mu: media, sd amostral n-1,
// min, max, p95 tipo 7, n), mu de cada variante, z=(mu-media)/sd, veredito acima-do-p95, decomposicao
// pre-registrada e criterio de morte. Uso: node stats.js <dir>
const fs = require("fs");
function q(a, p) { a = [...a].sort((x, y) => x - y); const i = p * (a.length - 1), lo = Math.floor(i); return a[lo] + (a[Math.min(lo + 1, a.length - 1)] - a[lo]) * (i - lo); }
function main(dir) {
  const ks = ["orig", "guarda", "corn", "guardacorn", "v2"];
  const morte = [];
  for (const s of [7, 8]) {
    const f = `${dir}/out_nulo_${s}.txt`; if (!fs.existsSync(f)) continue;
    const L = fs.readFileSync(f, "utf8").split("\n").filter((l) => l.startsWith("SEED ")).map((l) => l.split(" ").slice(1).map(Number));
    const r = L.filter((x) => x[0] > 0).map((x) => x[1]);
    const m = r.reduce((a, b) => a + b) / r.length, sd = Math.sqrt(r.reduce((a, b) => a + (b - m) ** 2, 0) / (r.length - 1)), p95 = q(r, 0.95);
    console.log(`10^${s} NULO n=${r.length} mean=${m.toPrecision(6)} sd=${sd.toPrecision(5)} min=${Math.min(...r).toPrecision(6)} max=${Math.max(...r).toPrecision(6)} p95t7=${p95.toPrecision(6)} seed0=${L[0][1]}`);
    const mu = {};
    for (const k of ks) {
      const t = fs.readFileSync(`${dir}/out_var_${k}_${s}.txt`, "utf8");
      mu[k] = Number(/Drift \S+ = (-?[0-9.]+)/.exec(t)[1]);
      console.log(`10^${s} ${k} mu=${mu[k]} z=${((mu[k] - m) / sd).toFixed(2)} acima_p95=${mu[k] > p95}`);
    }
    const d = mu.orig - mu.v2;
    for (const k of ["guarda", "corn", "guardacorn"]) console.log(`10^${s} componente ${k}: mu(orig)-mu(${k})=${(mu.orig - mu[k]).toFixed(8)} fracao=${((mu.orig - mu[k]) / d).toFixed(6)}`);
    console.log(`10^${s} mu(orig)-mu(v2)=${d.toFixed(8)} residuo interacao=${(d - ((mu.orig - mu.guarda) + (mu.orig - mu.corn))).toFixed(8)}`);
    morte.push(`10^${s}: (a) mu(guarda)>p95 = ${mu.guarda > p95}; (b) mu(corn)<=p95 = ${mu.corn <= p95}`);
  }
  console.log("CRITERIO DE MORTE " + morte.join(" | "));
}
module.exports = { main };
if (require.main === module) main(process.argv[2] || ".");
