// T-053 — teste anti-R-13 na forma EXATA que RETRACTIONS.md descreve.
//
// R-13, verbatim (legacy/brain/.research/RETRACTIONS.md, linha 21):
//   "O256/O11 sao polinomios puros em p -> identidade formal em Z[p] (vale composto/
//    negativo/zero), sem conteudo aritmetico."
//
// Logo o teste decisivo NAO e "T_O = 0". E: T_O(p) e um POLINOMIO em p? Se for, o candidato
// vale para composto, negativo e zero, e nao tem conteudo aritmetico.
//
// Aritmetica exata (BigInt racional) do inicio ao fim: nada aqui e ajuste numerico.
// Ground truth do proprio teste: |D4| = (p-2)(p-3)(p-4)(p-5) e polinomio de grau 4 conhecido,
// e o script tem de redescobri-lo sem ajuda.

"use strict";
const fs = require("fs");
const path = require("path");
const RAIZ = path.resolve(__dirname, "..", "..");
const TAB = path.join(RAIZ, "outbox", "tabelas");
const N = 14, NMASK = 1 << N;
const out = [];
const say = (s) => { out.push(s); console.log(s); };

// primos ≡ 1 mod 4 medidos.  AJUSTE (5 pontos) x PREDICAO (11 pontos).
const AJUSTE = [61, 73, 89, 97, 101];
const PREDICAO = [13, 17, 29, 37, 41, 53, 109, 113, 137, 149, 157];
const TODOS = [...AJUSTE, ...PREDICAO].sort((a, b) => a - b);
const GATE = [61, 73, 89, 97];

// ------------------------------------------------------------------ racionais exatos
const abs = (a) => (a < 0n ? -a : a);
function gcd(a, b) { a = abs(a); b = abs(b); while (b) { const t = a % b; a = b; b = t; } return a; }
function R(n, d = 1n) {
  n = BigInt(n); d = BigInt(d);
  if (d === 0n) throw new Error("denominador zero");
  if (d < 0n) { n = -n; d = -d; }
  const g = gcd(n, d) || 1n;
  return { n: n / g, d: d / g };
}
const rAdd = (a, b) => R(a.n * b.d + b.n * a.d, a.d * b.d);
const rSub = (a, b) => R(a.n * b.d - b.n * a.d, a.d * b.d);
const rMul = (a, b) => R(a.n * b.n, a.d * b.d);
const rDiv = (a, b) => R(a.n * b.d, a.d * b.n);
const rZero = (a) => a.n === 0n;
const rEq = (a, b) => a.n === b.n && a.d === b.d;
const rStr = (a) => (a.d === 1n ? `${a.n}` : `${a.n}/${a.d}`);

// diferencas divididas de Newton, exatas
function newton(xs, ys) {
  const c = ys.map((y) => R(y));
  for (let k = 1; k < xs.length; k++)
    for (let i = xs.length - 1; i >= k; i--)
      c[i] = rDiv(rSub(c[i], c[i - 1]), R(BigInt(xs[i]) - BigInt(xs[i - k])));
  return c; // c[k] = diferenca dividida de ordem k
}
function evalNewton(xs, c, x) {
  x = R(x);
  let acc = R(0), prod = R(1);
  for (let k = 0; k < c.length; k++) { acc = rAdd(acc, rMul(c[k], prod)); prod = rMul(prod, rSub(x, R(xs[k]))); }
  return acc;
}
function grauMedido(c) { let g = -1; for (let k = 0; k < c.length; k++) if (!rZero(c[k])) g = k; return g; }

// ------------------------------------------------------------------ o grupo e as orbitas
const FACTORS = [];
for (let i = 0; i < 4; i++) { FACTORS.push(["A", i, 0]); FACTORS.push(["A", i, 1]); }
for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) FACTORS.push(["E", i, j]);
const KEY = (f) => f.join("|");
const INDEX = new Map(FACTORS.map((f, i) => [KEY(f), i]));
function transformFactor(f, perm, swap) {
  const [kind, a, b] = f;
  if (kind === "A") { let s = b; if (swap) s = 1 - s; return ["A", perm[a], s]; }
  const i = perm[a], j = perm[b];
  return ["E", Math.min(i, j), Math.max(i, j)];
}
function permutacoes(arr) { if (arr.length <= 1) return [arr]; const r = [];
  for (let i = 0; i < arr.length; i++) { const rest = [...arr.slice(0, i), ...arr.slice(i + 1)];
    for (const q of permutacoes(rest)) r.push([arr[i], ...q]); } return r; }
const G = [];
for (const perm of permutacoes([0, 1, 2, 3])) for (const swap of [false, true])
  G.push(FACTORS.map((f) => INDEX.get(KEY(transformFactor(f, perm, swap)))));
function popcount(x) { let c = 0; while (x) { x &= x - 1; c++; } return c; }
const orbId = new Int32Array(NMASK).fill(-1), orbs = [];
{
  const permMask = (g, m) => { let r = 0; for (let i = 0; i < N; i++) if (m & (1 << i)) r |= (1 << g[i]); return r; };
  for (let m = 0; m < NMASK; m++) { if (orbId[m] !== -1) continue;
    const id = orbs.length, mem = new Set();
    for (const g of G) mem.add(permMask(g, m));
    for (const s of mem) orbId[s] = id;
    orbs.push({ id, rep: m, grau: popcount(m), membros: [...mem] }); }
}
const orbsGate = orbs.filter((o) => o.grau >= 1);

// ------------------------------------------------------------------ leitura + WHT
function wht(h) { const w = Float64Array.from(h);
  for (let len = 1; len < NMASK; len <<= 1) for (let i = 0; i < NMASK; i += len << 1)
    for (let j = i; j < i + len; j++) { const a = w[j], b = w[j + len]; w[j] = a + b; w[j + len] = a - b; }
  return w; }
const W = {}, D4 = {};
for (const p of TODOS) {
  const h = new Float64Array(NMASK); let soma = 0;
  for (const l of fs.readFileSync(path.join(TAB, `hist_sinais_p${p}.csv`), "utf8").trim().split(/\r?\n/).slice(1)) {
    const c = l.split(","); h[+c[1]] = +c[3]; soma += +c[3];
  }
  const esp = (p - 2) * (p - 3) * (p - 4) * (p - 5);
  if (soma !== esp) throw new Error(`histograma p=${p} nao bate: ${soma} != ${esp}`);
  D4[p] = soma; W[p] = wht(h);
}
const modNorm = (x, m) => { const r = x % m; return r < 0 ? r + m : r; };
const TO = (o, p) => { let s = 0; const w = W[p]; for (const m of o.membros) s += w[m]; return s; };

// ============================================================== GROUND TRUTH do teste
say("[GROUND_TRUTH_DO_TESTE_DE_POLINOMIALIDADE]");
{
  // |D4| e polinomio de grau 4 conhecido. O ajuste em 5 primos tem de reproduzi-lo e
  // predizer os outros 11 exatamente, e tem de dar raiz em p=5.
  const c = newton(AJUSTE, AJUSTE.map((p) => BigInt(D4[p])));
  const g = grauMedido(c);
  let acertos = 0;
  for (const p of PREDICAO) { const v = evalNewton(AJUSTE, c, p); if (v.d === 1n && v.n === BigInt(D4[p])) acertos++; }
  const em5 = evalNewton(AJUSTE, c, 5);
  say(`alvo=|D4|=(p-2)(p-3)(p-4)(p-5)`);
  say(`grau_medido=${g} esperado=4 ok=${g === 4}`);
  say(`predicoes_exatas_fora_da_amostra=${acertos}/${PREDICAO.length}`);
  say(`P(5)=${rStr(em5)} esperado=0 ok=${rZero(em5)}`);
  // D4 vazio em p=5, conferido por enumeracao direta (nao por extrapolacao)
  let d4em5 = 0; const vals = [2, 3, 4];
  for (const a of vals) for (const b of vals) for (const cc of vals) for (const d of vals)
    if (new Set([a, b, cc, d]).size === 4) d4em5++;
  say(`|D4| em p=5 por enumeracao direta=${d4em5} (F_5 tem so 3 valores fora de {0,1}: nao ha 4 distintos)`);
  const ok = g === 4 && acertos === PREDICAO.length && rZero(em5) && d4em5 === 0;
  say(`status_ground_truth: ${ok ? "PASSOU" : "FALHOU"}`);
  if (!ok) { fs.writeFileSync(path.join(TAB, "saida_polinomialidade.txt"), out.join("\n") + "\n"); process.exit(1); }
}
say("");

// ============================================================== o teste, orbita a orbita
say("[POLINOMIALIDADE_POR_ORBITA]");
const COMPOSTOS = [9, 15, 21, 25, 33, 49];      // interpretacao aritmetica nao existe
const NEGATIVOS = [-3, -7, -11];
const linhas = [];
let nPoli = 0, nNaoPoli = 0;
for (const o of orbsGate) {
  const ysAjuste = AJUSTE.map((p) => BigInt(TO(o, p)));
  const c = newton(AJUSTE, ysAjuste);
  const grau = grauMedido(c);
  let acertos = 0;
  for (const p of PREDICAO) { const v = evalNewton(AJUSTE, c, p); if (v.d === 1n && v.n === BigInt(TO(o, p))) acertos++; }
  const ehPoli = acertos === PREDICAO.length;
  if (ehPoli) nPoli++; else nNaoPoli++;
  const em5 = evalNewton(AJUSTE, c, 5);
  const fecha = GATE.every((p) => modNorm(TO(o, p), p - 5) === 0);
  // identidade (p-5) | P(p) avaliada onde a interpretacao aritmetica nao existe
  let valeEmComposto = null, valeEmNegativo = null, valeEmZero = null;
  if (ehPoli) {
    valeEmComposto = COMPOSTOS.every((q) => { const v = evalNewton(AJUSTE, c, q); return v.d === 1n && v.n % BigInt(q - 5) === 0n; });
    valeEmNegativo = NEGATIVOS.every((q) => { const v = evalNewton(AJUSTE, c, q); return v.d === 1n && v.n % BigInt(q - 5) === 0n; });
    const v0 = evalNewton(AJUSTE, c, 0); valeEmZero = v0.d === 1n && v0.n % 5n === 0n;
  }
  linhas.push({ orbita: o.id, grau_orbita: o.grau, tamanho_orbita: o.membros.length,
    fecha_no_gate: fecha ? "FECHA" : "FALHA",
    eh_polinomio_em_p: ehPoli, grau_do_polinomio: ehPoli ? grau : "",
    predicoes_exatas: `${acertos}/${PREDICAO.length}`, P_em_5: ehPoli ? rStr(em5) : "",
    vale_em_composto: valeEmComposto === null ? "" : valeEmComposto,
    vale_em_negativo: valeEmNegativo === null ? "" : valeEmNegativo,
    vale_em_zero: valeEmZero === null ? "" : valeEmZero });
}
say(`orbitas_testadas=${orbsGate.length}`);
say(`polinomios_em_p (predizem 11/11 fora da amostra)=${nPoli}`);
say(`nao_polinomiais=${nNaoPoli}`);
say("");

// ---------------------------------------------------------- a tabela 2x2 que decide tudo
say("[FECHA_NO_GATE  x  EH_POLINOMIO]");
const t = { FF: 0, FN: 0, NF: 0, NN: 0 };
for (const r of linhas) {
  if (r.fecha_no_gate === "FECHA" && r.eh_polinomio_em_p) t.FF++;
  else if (r.fecha_no_gate === "FECHA" && !r.eh_polinomio_em_p) t.FN++;
  else if (r.fecha_no_gate === "FALHA" && r.eh_polinomio_em_p) t.NF++;
  else t.NN++;
}
say(`FECHA  &  polinomio  = ${t.FF}`);
say(`FECHA  & ~polinomio  = ${t.FN}   <- unicos candidatos possiveis de conteudo aritmetico`);
say(`FALHA  &  polinomio  = ${t.NF}`);
say(`FALHA  & ~polinomio  = ${t.NN}`);
say(`concordancia_fecha<->polinomio = ${(100 * (t.FF + t.NN) / linhas.length).toFixed(2)} por cento das ${linhas.length} orbitas`);
say("");

const fechamPoli = linhas.filter((r) => r.fecha_no_gate === "FECHA" && r.eh_polinomio_em_p);
say("[IDENTIDADE_FORMAL_CONFIRMADA_ONDE_A_ARITMETICA_NAO_EXISTE]");
say(`candidatos_que_fecham_e_sao_polinomio=${fechamPoli.length}`);
say(`  com P(5)=0 (raiz exata em p=5, onde D4 e vazio)=${fechamPoli.filter((r) => r.P_em_5 === "0").length}`);
say(`  identidade (p-5)|P(p) vale em p composto ${JSON.stringify(COMPOSTOS)}=${fechamPoli.filter((r) => r.vale_em_composto === true).length}`);
say(`  identidade (p-5)|P(p) vale em p negativo ${JSON.stringify(NEGATIVOS)}=${fechamPoli.filter((r) => r.vale_em_negativo === true).length}`);
say(`  identidade (p-5)|P(p) vale em p=0=${fechamPoli.filter((r) => r.vale_em_zero === true).length}`);
say(`graus_dos_polinomios=${JSON.stringify(fechamPoli.reduce((a, r) => (a[r.grau_do_polinomio] = (a[r.grau_do_polinomio] || 0) + 1, a), {}))}`);
say("");

const sobreviventes = linhas.filter((r) => r.fecha_no_gate === "FECHA" && !r.eh_polinomio_em_p);
say("[SOBREVIVENTES_AO_CONTROLE_DECISIVO]");
say(`sobreviventes=${sobreviventes.length}`);
for (const r of sobreviventes) say(`  orbita_${r.orbita} grau=${r.grau_orbita} |O|=${r.tamanho_orbita} predicoes=${r.predicoes_exatas}`);
say("");

// exemplos legiveis
say("[EXEMPLOS]");
for (const r of fechamPoli.slice(0, 3)) {
  const o = orbs[r.orbita];
  const c = newton(AJUSTE, AJUSTE.map((p) => BigInt(TO(o, p))));
  say(`orbita_${r.orbita} (grau=${r.grau_orbita}, |O|=${r.tamanho_orbita}): grau_do_polinomio=${r.grau_do_polinomio}, P(5)=${r.P_em_5}`);
  say(`  T_O medido:  ${TODOS.slice(0, 8).map((p) => `p=${p}:${TO(o, p)}`).join("  ")}`);
  say(`  P(9)=${rStr(evalNewton(AJUSTE, c, 9))} (9 composto; 9-5=4 divide: ${evalNewton(AJUSTE, c, 9).n % 4n === 0n})`);
  say(`  P(-3)=${rStr(evalNewton(AJUSTE, c, -3))} (p negativo; -3-5=-8 divide: ${evalNewton(AJUSTE, c, -3).n % 8n === 0n})`);
}
say("");

const csv = (rows, cols) => [cols.join(",")].concat(rows.map((r) => cols.map((c) => r[c]).join(","))).join("\n") + "\n";
fs.writeFileSync(path.join(TAB, "polinomialidade_orbitas.csv"), csv(linhas,
  ["orbita", "grau_orbita", "tamanho_orbita", "fecha_no_gate", "eh_polinomio_em_p", "grau_do_polinomio",
   "predicoes_exatas", "P_em_5", "vale_em_composto", "vale_em_negativo", "vale_em_zero"]));
fs.writeFileSync(path.join(TAB, "saida_polinomialidade.txt"), out.join("\n") + "\n");
console.log("[saida integral em outbox/tabelas/saida_polinomialidade.txt]");
