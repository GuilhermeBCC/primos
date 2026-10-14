// research-meta
// id: research.tarefas.t-252.stats
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-13
// atualizado_em: 2026-10-13
// Estatisticas do nulo de T-252. Uso: node stats-t252.js <out_nulo.txt> <mu_v2> [out_nulo_T250.txt]
// p95 tipo 7 (indice 0,95*(n-1)); sd amostral (n-1); bootstrap percentil B=10000, xorshift64 semente 20261013 (pre-registro).
const fs = require("fs");
const q7 = (a, p) => { const s = [...a].sort((x, y) => x - y); const i = p * (s.length - 1), lo = Math.floor(i); return s[lo] + (s[Math.min(lo + 1, s.length - 1)] - s[lo]) * (i - lo); };
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const sd = (a) => { const m = mean(a); return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / (a.length - 1)); };
function rng(seed) { let x = BigInt(seed) | 1n; const M = (1n << 64n) - 1n; return () => { x ^= (x << 13n) & M; x ^= x >> 7n; x ^= (x << 17n) & M; return Number(x >> 11n) / 2 ** 53; }; }
function boot(a, f, B, seed) { const r = rng(seed), n = a.length, v = []; for (let b = 0; b < B; b++) { const s = new Array(n); for (let i = 0; i < n; i++) s[i] = a[Math.floor(r() * n)]; v.push(f(s)); } v.sort((x, y) => x - y); return [q7(v, 0.025), q7(v, 0.975)]; }
function main() {
  const [f, muv2s, f250] = process.argv.slice(2);
  const muv2 = Number(muv2s);
  const L = fs.readFileSync(f, "utf8").replace(/\r/g, "").split("\n");
  const fam = { LEG: [], FIX: [], MT: [] };
  for (const l of L) { const m = l.match(/^(LEG|FIX|MT) (\d+) (\S+) (\S+)$/); if (m) fam[m[1]].push({ s: +m[2], mu: +m[3], S2: +m[4] }); }
  const sig = Number(L.find((l) => l.startsWith("E[a_p^2/p]")).match(/sqrt\(E\/pi\) = (\S+)/)[1]);
  const s0 = L.find((l) => l.startsWith("SEED0 ")).split(" ");
  const out = [];
  out.push(`sigma_previsto ${sig.toExponential(6)} ; SEED0 mu ${s0[1]} S2 ${s0[2]} theta_lin ${s0[3]} ; mu_v2 informado ${muv2}`);
  const rl = L.find((l) => l.startsWith("RHO_MEDIO_PARES_LEG")); if (rl) out.push(rl);
  const rhoLines = L.filter((l) => l.startsWith("RHO ")); out.push(...rhoLines);
  if (f250) { // controle positivo da replicacao: LEG 1..40 contra T-250
    const t = fs.readFileSync(f250, "utf8").replace(/\r/g, "").split("\n").filter((l) => /^SEED [1-9]/.test(l)).map((l) => l.split(" "));
    let ok = 0, tot = 0, maxd = 0;
    for (const r of t) { const m = fam.LEG.find((x) => x.s === +r[1]); if (!m) continue; tot++; const d = Math.abs(m.mu - Number(r[2])); maxd = Math.max(maxd, d); if (m.mu.toFixed(8) === Number(r[2]).toFixed(8)) ok++; }
    out.push(`CONTROLE LEG seeds 1..40 contra T-250: ${ok} de ${tot} iguais em 8 decimais; max |diff| ${maxd.toExponential(3)}`);
  }
  for (const k of ["LEG", "FIX", "MT"]) {
    const a = fam[k].map((x) => x.mu); if (a.length < 2) continue;
    const m = mean(a), s = sd(a), p95 = q7(a, 0.95), ci = boot(a, (x) => q7(x, 0.95), 10000, 20261013);
    const absa = a.map(Math.abs);
    const EPn = s / Math.sqrt(a.length), EPp = sig / Math.sqrt(a.length);
    out.push(`${k} n ${a.length} mean ${m.toExponential(5)} sd ${s.toExponential(5)} sd/sigma_prev ${(s / sig).toFixed(4)} EP_ingenuo(sd/sqrt n) ${EPn.toExponential(3)} mean/EP_ingenuo ${(m / EPn).toFixed(2)} mean/EP_prev(sigma_prev/sqrt n) ${(m / EPp).toFixed(2)} min ${Math.min(...a).toExponential(4)} max ${Math.max(...a).toExponential(4)}`);
    out.push(`${k} p95_t7 ${p95.toExponential(5)} IC95_boot [${ci[0].toExponential(4)} ; ${ci[1].toExponential(4)}] p95/sigma_prev ${(p95 / sig).toFixed(4)} p95_normal_prev(1,6449*sigma) ${(1.6448536269514722 * sig).toExponential(4)} p95_abs ${q7(absa, 0.95).toExponential(4)}`);
    const nacima = a.filter((x) => x > muv2).length;
    out.push(`${k} mu_v2 posicao: replicas com mu > mu_v2 ${nacima} de ${a.length} (${(100 * nacima / a.length).toFixed(2)} por cento) ; z=(mu_v2-mean)/sd ${((muv2 - m) / s).toFixed(3)} ; mu_v2/sigma_prev ${(muv2 / sig).toFixed(3)} ; mu_v2 > p95_t7: ${muv2 > p95} ; mu_v2 > limite sup do IC do p95: ${muv2 > ci[1]} ; |mu_v2| > p95_abs: ${Math.abs(muv2) > q7(absa, 0.95)}`);
  }
  if (fam.FIX.length >= 100 && fam.MT.length >= 100) {
    const a = fam.FIX.map((x) => x.mu), b = fam.MT.map((x) => x.mu);
    out.push(`FIX x MT: diff medias ${(mean(a) - mean(b)).toExponential(3)} ; razao sd ${(sd(a) / sd(b)).toFixed(4)}`);
  }
  process.stdout.write(out.join("\n") + "\n");
}
module.exports = { main };
if (require.main === module) main();
