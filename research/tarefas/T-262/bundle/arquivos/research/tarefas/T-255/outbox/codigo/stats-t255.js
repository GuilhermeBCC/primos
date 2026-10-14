// research-meta
// id: research.tarefas.t-255.stats
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
// Estatisticas de theta_lin do nulo FIX (T-255).
// Uso: node stats-t255.js <out_nulo_k.txt> <out_logd_orig_k.txt> <out_logd_v2_k.txt> <out_nulo_T245_k.txt> <stats_prim_T253_k.txt> <stats_T245.txt> <k> [Mprim=1000]
// p95 tipo 7 (indice 0,95*(n-1)); sd amostral (n-1); bootstrap percentil B=10000, xorshift64 semente 20261014 (pre-registro).
const fs = require("fs");
const q7 = (a, p) => { const s = [...a].sort((x, y) => x - y); const i = p * (s.length - 1), lo = Math.floor(i); return s[lo] + (s[Math.min(lo + 1, s.length - 1)] - s[lo]) * (i - lo); };
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const sd = (a) => { const m = mean(a); return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / (a.length - 1)); };
function rng(seed) { let x = BigInt(seed) | 1n; const M = (1n << 64n) - 1n; return () => { x ^= (x << 13n) & M; x ^= x >> 7n; x ^= (x << 17n) & M; return Number(x >> 11n) / 2 ** 53; }; }
function boot(a, f, B, seed) { const r = rng(seed), n = a.length, v = []; for (let b = 0; b < B; b++) { const s = new Array(n); for (let i = 0; i < n; i++) s[i] = a[Math.floor(r() * n)]; v.push(f(s)); } v.sort((x, y) => x - y); return [q7(v, 0.025), q7(v, 0.975)]; }
const lines = (f) => fs.readFileSync(f, "utf8").replace(/\r/g, "").split("\n");
function linear(f) { const l = lines(f).find((x) => x.includes("LINEAR (mu*pi)")); return Number(l.trim().split(/\s+/)[2]); }
function describe(rot, th, delta, out) {
  const m = q7(th, 0.5), D = th.map((x) => Math.abs(x - m));
  const p95D = q7(D, 0.95), ci = boot(D, (x) => q7(x, 0.95), 10000, 20261014);
  const acima = D.filter((x) => x >= delta).length;
  const pares = []; for (let j = 0; j + 1 < th.length; j += 2) pares.push(Math.abs(th[j] - th[j + 1]));
  const p95P = q7(pares, 0.95), ciP = boot(pares, (x) => q7(x, 0.95), 10000, 20261014);
  const acimaP = pares.filter((x) => x >= delta).length;
  out.push(`${rot} n ${th.length} mean ${mean(th).toFixed(5)} sd ${sd(th).toFixed(5)} median ${m.toFixed(5)} min ${Math.min(...th).toFixed(4)} max ${Math.max(...th).toFixed(4)} q25 ${q7(th, 0.25).toFixed(4)} q75 ${q7(th, 0.75).toFixed(4)} q05 ${q7(th, 0.05).toFixed(4)} q95 ${q7(th, 0.95).toFixed(4)}`);
  out.push(`${rot} D=|theta-mediana|: p95_t7 ${p95D.toFixed(5)} IC95_boot [${ci[0].toFixed(5)} ; ${ci[1].toFixed(5)}] ; delta ${delta.toFixed(4)} ; delta/p95D ${(delta / p95D).toFixed(4)} ; replicas com D >= delta: ${acima} de ${D.length} (${(100 * acima / D.length).toFixed(2)} por cento) ; delta > p95D: ${delta > p95D} ; delta > limite sup do IC: ${delta > ci[1]}`);
  out.push(`${rot} pares disjuntos (seed 2j-1, 2j) |theta_a-theta_b|: n ${pares.length} p95_t7 ${p95P.toFixed(5)} IC95_boot [${ciP[0].toFixed(5)} ; ${ciP[1].toFixed(5)}] ; pares com diferenca >= delta: ${acimaP} de ${pares.length} (${(100 * acimaP / pares.length).toFixed(2)} por cento) ; delta > p95_pares: ${delta > p95P}`);
  return { p95D, sd: sd(th) };
}
function main() {
  const [fo, forig, fv2, f245, f253, fst245, ks, mp] = process.argv.slice(2);
  const Mprim = Number(mp || 1000);
  const L = lines(fo), out = [];
  const th0o = linear(forig), th0v = linear(fv2), delta = Math.abs(th0v - th0o);
  out.push(`escala 10^${ks}: theta_lin original ${th0o} (${forig}) ; theta_lin v2 ${th0v} (${fv2}) ; delta = |v2-orig| = ${delta.toFixed(4)} (4 casas impressas nas fontes)`);
  const s0 = L.find((l) => l.startsWith("SEED0 ")).split(" ");
  out.push(`SEED0 mu ${s0[1]} S2 ${s0[2]} theta_lin ${s0[3]} ; theta_lin v2 de T-245: ${th0v} ; igual em 4 casas: ${Number(s0[3]).toFixed(4) === th0v.toFixed(4)}`);
  const fix = [], leg = [];
  for (const l of L) { let m; if ((m = l.match(/^FIX (\d+) (\S+) (\S+) (\S+) (\S+)$/))) fix.push({ s: +m[1], mur: +m[2], mua: +m[4], th: +m[5], raw: m }); else if ((m = l.match(/^LEG (\d+) (\S+) (\S+) (\S+)$/))) leg.push({ s: +m[1], mu: +m[2], th: +m[4] }); }
  out.push(L.filter((l) => l.startsWith("FIM_FAMILIA")).join(" | "));
  // controle LEG x T-245
  const t = lines(f245).filter((l) => /^SEED [1-9]/.test(l)).map((l) => l.split(" "));
  let okmu = 0, okth = 0, tot = 0;
  for (const r of t) { const m = leg.find((x) => x.s === +r[1]); if (!m) continue; tot++; if (m.mu.toFixed(8) === Number(r[2]).toFixed(8)) okmu++; if (m.th.toFixed(4) === Number(r[5]).toFixed(4)) okth++; }
  out.push(`CONTROLE LEG seeds 1..40 contra T-245 (${f245}): mu igual em 8 casas ${okmu} de ${tot} ; theta_lin igual em 4 casas ${okth} de ${tot}`);
  const thLeg = leg.map((x) => x.th), sdLeg = sd(thLeg);
  const st245 = lines(fst245).find((l) => l.startsWith(`${ks} theta_lin`));
  out.push(`LEG (esta corrida) theta_lin n ${thLeg.length} mean ${mean(thLeg).toFixed(5)} sd ${sdLeg.toFixed(5)} ; linha de T-245 stats.txt: ${st245}`);
  // controle FIX mu
  const prim = fix.filter((x) => x.s <= Mprim);
  const mu = prim.map((x) => x.mur);
  const ndifmu = fix.filter((x) => x.mur !== x.mua).length;
  out.push(`CONTROLE FIX: replicas com mu_replica != mu_amostras (bit a bit) ${ndifmu} de ${fix.length}`);
  const fl = lines(f253), a = fl.find((l) => l.startsWith("FIX n 1000")), b = fl.find((l) => l.startsWith("FIX p95_t7"));
  out.push(`CONTROLE FIX mu M=${prim.length} esta corrida: mean ${mean(mu).toExponential(5)} sd ${sd(mu).toExponential(5)} p95_t7 ${q7(mu, 0.95).toExponential(5)}`);
  out.push(`  T-253 ${f253}: ${(a || "").split(" ").slice(0, 7).join(" ")} | ${(b || "").split(" ").slice(0, 3).join(" ")}`);
  const r1 = describe(`FIX_PRIM M=${prim.length}`, prim.map((x) => x.th), delta, out);
  if (fix.length > prim.length) describe(`FIX_SEC M=${fix.length}`, fix.map((x) => x.th), delta, out);
  out.push(`sd theta FIX_PRIM / sd theta LEG (esta corrida, 40 replicas) = ${(r1.sd / sdLeg).toFixed(4)} ; dentro de 10 por cento (0,9-1,1): ${r1.sd / sdLeg >= 0.9 && r1.sd / sdLeg <= 1.1}`);
  out.push(`delta / sd theta FIX_PRIM = ${(delta / r1.sd).toFixed(4)}`);
  out.push(`CRITERIO DE MORTE T-255 (escala 10^${ks}): delta ${delta.toFixed(4)} > p95D ${r1.p95D.toFixed(5)}: ${delta > r1.p95D}`);
  process.stdout.write(out.join("\n") + "\n");
}
module.exports = { main };
if (require.main === module) main();
