// research-meta
// id: research.tarefas.T-288.outbox.codigo.tendencia-e-nulo
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-23
// atualizado_em: 2026-11-23
// Uso: node tendencia-e-nulo.js <ruido-kummer-componentes.saida.txt>
// (1) le a tabela B da saida e calcula, por escala de N (arredondada a meia decada), o rms dos residuos r1 (passo 1),
//     r2 (passo 2, teorema) e r3 (cauda i>=3), e o expoente da regressao log-log rms ~ N^a.
// (2) NULO do passo 1: no lugar de g(N/p) com p primo, sorteia u ~ U[0,m) iid (mesmos pesos ln p e mesmo numero de
//     primos em (sqrt N/L, sqrt N]), 30 sementes, e mede a mesma distancia de variacao total TV que a tabela E.
//     Se TV(primos) estiver no mesmo patamar de TV(nulo iid), a distribuicao de N/p mod m e indistinguivel do
//     sorteio independente nesta escala; TV(primos) >> nulo seria sinal contra o passo 1.
'use strict';
const fs = require('fs');
function parte1() {
const L0 = fs.readFileSync(process.argv[2], 'utf8').split('\n');
const iB = L0.findIndex(l => l.startsWith('## tabela B'));
const rows = [];
for (let j = iB + 2; j < L0.length && L0[j].trim(); j++) { const c = L0[j].split(' | '); rows.push({ N: +c[1], r1: +c[2], r2: +c[3], r3: +c[4] }); }
const buckets = {};
for (const r of rows) { const b = (Math.round(Math.log10(r.N) * 2) / 2).toFixed(1); (buckets[b] = buckets[b] || []).push(r); }
const pontos = { r1: [], r2: [], r3: [] };
console.log(`linhas lidas da tabela B: ${rows.length}`);
console.log('escala | n | rms r1 | rms r2 | rms r3');
for (const b of Object.keys(buckets).sort((a, c) => a - c)) {
  const v = buckets[b], rms = k => Math.sqrt(v.reduce((s, x) => s + x[k] ** 2, 0) / v.length);
  console.log(`1e${b} | ${v.length} | ${rms('r1').toExponential(2)} | ${rms('r2').toExponential(2)} | ${rms('r3').toExponential(2)}`);
  for (const k of ['r1', 'r2', 'r3']) pontos[k].push([+b * Math.LN10, Math.log(rms(k))]);
}
function ols(p) { const n = p.length, mx = p.reduce((s, q) => s + q[0], 0) / n, my = p.reduce((s, q) => s + q[1], 0) / n; let a = 0, b = 0; for (const [x, y] of p) { a += (x - mx) * (y - my); b += (x - mx) ** 2; } return a / b; }
console.log(`expoente a em rms ~ N^a (OLS em ${Object.keys(buckets).length} escalas): r1 a=${ols(pontos.r1).toFixed(3)}  r2 a=${ols(pontos.r2).toFixed(3)}  r3 a=${ols(pontos.r3).toFixed(3)}  (referencia: N^(-1/4) = -0.250; r3 heuristico, esperado mais ingreme)`);
}
// ---- nulo ----
function crivo() {
const LIM = 1e7 + 10, comp = new Uint8Array(LIM + 1), P = [];
for (let i = 2; i * i <= LIM; i++) if (!comp[i]) for (let j = i * i; j <= LIM; j += i) comp[j] = 1;
for (let i = 2; i <= LIM; i++) if (!comp[i]) P.push(i);
return P;
}
function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function fl(a, q) { let f = Math.floor(a / q); const r = a - f * q; if (r < 0) f--; else if (r >= q) f++; return f; }
function gReal(u, w, m) { return Math.floor(u) - w.reduce((s, wj) => s + Math.floor(wj * u / m + 1e-12), 0); }
function esperada(w) {
  const m = w.reduce((a, b) => a + b, 0), pts = new Set(); for (let a = 0; a < m; a++) pts.add(a);
  for (const wj of w) for (let a = 0; a < wj; a++) pts.add(a * m / wj);
  const bs = [...pts].sort((a, b) => a - b); bs.push(m); const d = {};
  for (let i = 0; i + 1 < bs.length; i++) { const v = gReal((bs[i] + bs[i + 1]) / 2, w, m); d[v] = (d[v] || 0) + (bs[i + 1] - bs[i]) / m; } return d;
}
const tv = (a, b) => { let s = 0; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) s += Math.abs((a[k] || 0) - (b[k] || 0)); return s / 2; };
function parte2() {
const P = crivo();
console.log('\nNULO do passo 1 (N~1e14): TV(primos, g exato) vs TV(u iid uniforme, mesmos primos/pesos), 30 sementes');
for (const w of [[1, 1], [2, 3], [1, 1, 1], [1, 2, 4], [1, 2, 3, 4]]) {
  const m = w.reduce((a, b) => a + b, 0), n = Math.floor(1e14 / m), N = m * n, xs = w.map(x => x * n), r = Math.sqrt(N), ex = esperada(w);
  for (const L of [4, 16]) {
    const ps = P.filter(p => p > r / L && p <= r), lw = ps.map(Math.log), tot = lw.reduce((a, b) => a + b, 0);
    const real = {}; ps.forEach((p, i) => { let v = fl(N, p); for (const x of xs) v -= fl(x, p); real[v] = (real[v] || 0) + lw[i] / tot; });
    const tvs = [];
    for (let seed = 1; seed <= 30; seed++) { const rnd = mulberry(seed * 7919 + m), d = {}; ps.forEach((p, i) => { const v = gReal(rnd() * m, w, m); d[v] = (d[v] || 0) + lw[i] / tot; }); tvs.push(tv(ex, d)); }
    const mu = tvs.reduce((a, b) => a + b, 0) / 30, sd = Math.sqrt(tvs.reduce((a, b) => a + (b - mu) ** 2, 0) / 29);
    console.log(`w=${w.join(':')} L=${L} nprimos=${ps.length}: TV(primos)=${tv(ex, real).toExponential(2)}  nulo iid: media=${mu.toExponential(2)} dp=${sd.toExponential(2)} min=${Math.min(...tvs).toExponential(2)} max=${Math.max(...tvs).toExponential(2)}  z=${((tv(ex, real) - mu) / sd).toFixed(2)}`);
  }
}
}
if (require.main === module) { parte1(); parte2(); }
module.exports = { tv, esperada, parte1, parte2 };
