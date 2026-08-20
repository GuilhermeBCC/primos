// T-053 — anomalia: 36 orbitas fecham o gate nos 4 primos e NAO sao polinomio de grau <=4 em p.
//
// Reporte ANTES de interpretar (papel secao 7): o que era esperado, o que foi observado,
// por que e estranho, e o teste que distingue bug de fenomeno.
//
// Testes aplicados aqui, em ordem:
//   T1. o fechamento se sustenta nos 16 primos medidos, ou so nos 4 do gate?
//   T2. sao QUASI-polinomios (polinomio em p dentro de cada classe p mod 8)?  Se sim, ainda
//       e identidade formal, so que por classe de congruencia.
//   T3. sao polinomio em p de grau <=4 quando ajustados noutra amostra de 5 primos?
//       (protege contra ajuste azarado)
//   T4. qual a forma dos valores: T_O/|O| e divisivel por que?

"use strict";
const fs = require("fs");
const path = require("path");
const RAIZ = path.resolve(__dirname, "..", "..");
const TAB = path.join(RAIZ, "outbox", "tabelas");
const N = 14, NMASK = 1 << N;
const out = [];
const say = (s) => { out.push(s); console.log(s); };

const TODOS = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149, 157];
const GATE = [61, 73, 89, 97];

const abs = (a) => (a < 0n ? -a : a);
function gcd(a, b) { a = abs(a); b = abs(b); while (b) { const t = a % b; a = b; b = t; } return a; }
function R(n, d = 1n) { n = BigInt(n); d = BigInt(d); if (d < 0n) { n = -n; d = -d; }
  const g = gcd(n, d) || 1n; return { n: n / g, d: d / g }; }
const rAdd = (a, b) => R(a.n * b.d + b.n * a.d, a.d * b.d);
const rSub = (a, b) => R(a.n * b.d - b.n * a.d, a.d * b.d);
const rMul = (a, b) => R(a.n * b.n, a.d * b.d);
const rDiv = (a, b) => R(a.n * b.d, a.d * b.n);
function newton(xs, ys) { const c = ys.map((y) => R(y));
  for (let k = 1; k < xs.length; k++) for (let i = xs.length - 1; i >= k; i--)
    c[i] = rDiv(rSub(c[i], c[i - 1]), R(BigInt(xs[i]) - BigInt(xs[i - k]))); return c; }
function evalNewton(xs, c, x) { x = R(x); let acc = R(0), prod = R(1);
  for (let k = 0; k < c.length; k++) { acc = rAdd(acc, rMul(c[k], prod)); prod = rMul(prod, rSub(x, R(xs[k]))); }
  return acc; }

const FACTORS = [];
for (let i = 0; i < 4; i++) { FACTORS.push(["A", i, 0]); FACTORS.push(["A", i, 1]); }
for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) FACTORS.push(["E", i, j]);
const KEY = (f) => f.join("|");
const INDEX = new Map(FACTORS.map((f, i) => [KEY(f), i]));
function tf(f, perm, swap) { const [k, a, b] = f;
  if (k === "A") { let s = b; if (swap) s = 1 - s; return ["A", perm[a], s]; }
  const i = perm[a], j = perm[b]; return ["E", Math.min(i, j), Math.max(i, j)]; }
function perms(arr) { if (arr.length <= 1) return [arr]; const r = [];
  for (let i = 0; i < arr.length; i++) { const rest = [...arr.slice(0, i), ...arr.slice(i + 1)];
    for (const q of perms(rest)) r.push([arr[i], ...q]); } return r; }
const G = [];
for (const p of perms([0, 1, 2, 3])) for (const s of [false, true]) G.push(FACTORS.map((f) => INDEX.get(KEY(tf(f, p, s)))));
function popcount(x) { let c = 0; while (x) { x &= x - 1; c++; } return c; }
const orbId = new Int32Array(NMASK).fill(-1), orbs = [];
{ const pm = (g, m) => { let r = 0; for (let i = 0; i < N; i++) if (m & (1 << i)) r |= (1 << g[i]); return r; };
  for (let m = 0; m < NMASK; m++) { if (orbId[m] !== -1) continue; const id = orbs.length, mem = new Set();
    for (const g of G) mem.add(pm(g, m)); for (const s of mem) orbId[s] = id;
    orbs.push({ id, rep: m, grau: popcount(m), membros: [...mem] }); } }

function wht(h) { const w = Float64Array.from(h);
  for (let len = 1; len < NMASK; len <<= 1) for (let i = 0; i < NMASK; i += len << 1)
    for (let j = i; j < i + len; j++) { const a = w[j], b = w[j + len]; w[j] = a + b; w[j + len] = a - b; } return w; }
const W = {};
for (const p of TODOS) { const h = new Float64Array(NMASK);
  for (const l of fs.readFileSync(path.join(TAB, `hist_sinais_p${p}.csv`), "utf8").trim().split(/\r?\n/).slice(1)) {
    const c = l.split(","); h[+c[1]] = +c[3]; }
  W[p] = wht(h); }
const modNorm = (x, m) => { const r = x % m; return r < 0 ? r + m : r; };
const TO = (o, p) => { let s = 0; const w = W[p]; for (const m of o.membros) s += w[m]; return s; };

// os 36, lidos da tabela ja gravada (nao redefinidos aqui)
const poli = fs.readFileSync(path.join(TAB, "polinomialidade_orbitas.csv"), "utf8").trim().split(/\r?\n/);
const head = poli[0].split(",");
const rows = poli.slice(1).map((l) => { const c = l.split(","), r = {}; head.forEach((k, i) => r[k] = c[i]); return r; });
const alvos = rows.filter((r) => r.fecha_no_gate === "FECHA" && r.eh_polinomio_em_p === "false").map((r) => +r.orbita);
say(`[ALVO] orbitas que fecham e nao sao polinomio de grau<=4: ${alvos.length}`);
say("");

// ---- T1: o fechamento se sustenta nos 16 primos medidos?
say("[T1_FECHAMENTO_NOS_16_PRIMOS]");
const t1 = [];
for (const id of alvos) { const o = orbs[id];
  const fechaEm = TODOS.filter((p) => modNorm(TO(o, p), p - 5) === 0);
  t1.push({ orbita: id, grau: o.grau, tam: o.membros.length, fecha_em: fechaEm.length, primos: fechaEm.join(";") }); }
const sustentam = t1.filter((r) => r.fecha_em === TODOS.length);
say(`orbitas_que_fecham_nos_16_primos=${sustentam.length} de ${alvos.length}`);
say(`distribuicao_de_quantos_primos_fecham=${JSON.stringify(t1.reduce((a, r) => (a[r.fecha_em] = (a[r.fecha_em] || 0) + 1, a), {}))}`);
for (const r of t1.filter((x) => x.fecha_em < TODOS.length).slice(0, 40))
  say(`  orbita_${r.orbita} grau=${r.grau} fecha em ${r.fecha_em}/16 primos: ${r.primos}`);
say("");

// ---- T2: quasi-polinomialidade por classe p mod 8
say("[T2_QUASI_POLINOMIO_POR_CLASSE_p_mod_8]");
const cls = { 1: TODOS.filter((p) => p % 8 === 1), 5: TODOS.filter((p) => p % 8 === 5) };
say(`classe p=1 mod 8: ${cls[1].join(",")}  (${cls[1].length} primos)`);
say(`classe p=5 mod 8: ${cls[5].join(",")}  (${cls[5].length} primos)`);
let quasi = 0;
const t2 = [];
for (const id of alvos) { const o = orbs[id];
  let ok = true; const det = {};
  for (const c of [1, 5]) { const ps = cls[c]; const fit = ps.slice(0, 5), test = ps.slice(5);
    const nc = newton(fit, fit.map((p) => BigInt(TO(o, p))));
    const acertos = test.filter((p) => { const v = evalNewton(fit, nc, p); return v.d === 1n && v.n === BigInt(TO(o, p)); }).length;
    det[c] = `${acertos}/${test.length}`; if (acertos !== test.length) ok = false; }
  if (ok) quasi++;
  t2.push({ orbita: id, classe1: det[1], classe5: det[5], quasi_polinomio: ok }); }
say(`quasi_polinomios (predizem fora da amostra nas DUAS classes)=${quasi} de ${alvos.length}`);
for (const r of t2) say(`  orbita_${r.orbita}: p=1mod8 ${r.classe1}  p=5mod8 ${r.classe5}  quasi=${r.quasi_polinomio}`);
say("");

// ---- T3: reajuste noutra amostra de 5 primos (protege contra amostra azarada)
say("[T3_REAJUSTE_EM_OUTRA_AMOSTRA_DE_5_PRIMOS]");
{
  const fit = [13, 17, 29, 37, 41], test = TODOS.filter((p) => !fit.includes(p));
  let poliAgora = 0;
  for (const id of alvos) { const o = orbs[id];
    const nc = newton(fit, fit.map((p) => BigInt(TO(o, p))));
    const acertos = test.filter((p) => { const v = evalNewton(fit, nc, p); return v.d === 1n && v.n === BigInt(TO(o, p)); }).length;
    if (acertos === test.length) poliAgora++; }
  say(`ajuste em ${fit.join(",")} -> polinomios entre os ${alvos.length}: ${poliAgora}`);
  // e o controle: os 220 ja classificados como polinomio continuam polinomio nesta amostra?
  const jaPoli = rows.filter((r) => r.eh_polinomio_em_p === "true").map((r) => +r.orbita);
  let mantem = 0;
  for (const id of jaPoli) { const o = orbs[id];
    const nc = newton(fit, fit.map((p) => BigInt(TO(o, p))));
    if (test.every((p) => { const v = evalNewton(fit, nc, p); return v.d === 1n && v.n === BigInt(TO(o, p)); })) mantem++; }
  say(`controle: dos ${jaPoli.length} classificados como polinomio, seguem polinomio nesta outra amostra: ${mantem}`);
}
say("");

// ---- T4: forma dos valores
say("[T4_FORMA_DOS_VALORES]");
for (const id of alvos.slice(0, 6)) { const o = orbs[id];
  const vals = TODOS.map((p) => TO(o, p));
  say(`orbita_${id} grau=${o.grau} |O|=${o.membros.length}`);
  say(`  T_O: ${TODOS.map((p, i) => `${p}:${vals[i]}`).join(" ")}`);
  say(`  T_O/(p-5): ${TODOS.map((p, i) => `${p}:${vals[i] / (p - 5)}`).join(" ")}`); }
say("");

const csv = (rows, cols) => [cols.join(",")].concat(rows.map((r) => cols.map((c) => r[c]).join(","))).join("\n") + "\n";
fs.writeFileSync(path.join(TAB, "anomalia_36_sobreviventes.csv"), csv(t1.map((r, i) => ({ ...r, ...t2[i] })),
  ["orbita", "grau", "tam", "fecha_em", "primos", "classe1", "classe5", "quasi_polinomio"]));
fs.writeFileSync(path.join(TAB, "saida_anomalia_36.txt"), out.join("\n") + "\n");
console.log("[saida integral em outbox/tabelas/saida_anomalia_36.txt]");
