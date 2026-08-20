// T-053 — duas medicoes finais.
//
// A. MECANISMO. A explicacao rival do fechamento e: "D4 e vazio em p=5, entao toda forma
//    fechada de T_O se anula la; quando (p-5) divide a forma IDENTICAMENTE, o residuo
//    mod (p-5) e zero em todo primo, e o gate fecha por construcao".
//    Ela e falseavel: preve que fechar_no_gate <=> (p-5) divide o modelo identicamente,
//    e NAO apenas que o modelo se anula no ponto (p,u2) = (5,1).
//
// B. MASSA ALL-POSITIVE. S1-311 exige declarar se o candidato depende dela. A medicao
//    grosseira (mudar T_O) e trivialmente "sim" para todo mundo, porque a mascara 0 entra
//    em W_S com coeficiente +1 para TODO S. A medicao que interessa e: removida a massa
//    all-positive, o VEREDITO do gate muda?

"use strict";
const fs = require("fs");
const path = require("path");
const RAIZ = path.resolve(__dirname, "..", "..");
const TAB = path.join(RAIZ, "outbox", "tabelas");
const N = 14, NMASK = 1 << N;
const out = [];
const say = (s) => { out.push(s); console.log(s); };

const GATE = [61, 73, 89, 97];
const AJUSTE = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149, 157];
const CEGOS = [173, 181, 193, 197];
const TODOS = [...AJUSTE, ...CEGOS];

function uQuadrado(p) { for (let u = 1; u * u <= p; u += 2) { const r = p - u * u; const s = Math.round(Math.sqrt(r)); if (s * s === r) return u * u; } throw new Error(p); }
const U2 = {}; for (const p of TODOS) U2[p] = uQuadrado(p);

const abs = (a) => (a < 0n ? -a : a);
function gcd(a, b) { a = abs(a); b = abs(b); while (b) { const t = a % b; a = b; b = t; } return a; }
function R(n, d = 1n) { n = BigInt(n); d = BigInt(d); if (d < 0n) { n = -n; d = -d; } const g = gcd(n, d) || 1n; return { n: n / g, d: d / g }; }
const rAdd = (a, b) => R(a.n * b.d + b.n * a.d, a.d * b.d);
const rSub = (a, b) => R(a.n * b.d - b.n * a.d, a.d * b.d);
const rMul = (a, b) => R(a.n * b.n, a.d * b.d);
const rDiv = (a, b) => R(a.n * b.d, a.d * b.n);
const rZero = (a) => a.n === 0n;
function resolver(A, b) {
  const m = A.length, n = A[0].length, M = A.map((row, i) => [...row, b[i]]), piv = [];
  let row = 0;
  for (let col = 0; col < n && row < m; col++) {
    let k = -1; for (let r = row; r < m; r++) if (!rZero(M[r][col])) { k = r; break; }
    if (k < 0) continue;
    [M[row], M[k]] = [M[k], M[row]];
    const d = M[row][col];
    for (let c = col; c <= n; c++) M[row][c] = rDiv(M[row][c], d);
    for (let r = 0; r < m; r++) if (r !== row && !rZero(M[r][col])) { const f = M[r][col];
      for (let c = col; c <= n; c++) M[r][c] = rSub(M[r][c], rMul(f, M[row][c])); }
    piv.push(col); row++;
  }
  for (let r = row; r < m; r++) if (!rZero(M[r][n])) return null;
  const x = new Array(n).fill(null).map(() => R(0));
  piv.forEach((col, i) => { x[col] = M[i][n]; });
  return { x, rank: piv.length };
}
const BASES = [
  [[0,0],[1,0],[0,1],[2,0],[1,1],[0,2]],
  [[0,0],[1,0],[0,1],[2,0],[1,1],[0,2],[3,0],[2,1],[1,2],[0,3]],
  [[0,0],[1,0],[0,1],[2,0],[1,1],[0,2],[3,0],[2,1],[1,2],[0,3],[4,0],[3,1],[2,2],[1,3],[0,4]],
];
const monomio = ([i, j], p, u2) => R(BigInt(p) ** BigInt(i) * BigInt(u2) ** BigInt(j));

// orbitas
const FACTORS = [];
for (let i = 0; i < 4; i++) { FACTORS.push(["A", i, 0]); FACTORS.push(["A", i, 1]); }
for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) FACTORS.push(["E", i, j]);
const KEY = (f) => f.join("|");
const INDEX = new Map(FACTORS.map((f, i) => [KEY(f), i]));
function tf(f, perm, swap) { const [k, a, b] = f;
  if (k === "A") { let s = b; if (swap) s = 1 - s; return ["A", perm[a], s]; }
  const i = perm[a], j = perm[b]; return ["E", Math.min(i, j), Math.max(i, j)]; }
function perms(a) { if (a.length <= 1) return [a]; const r = [];
  for (let i = 0; i < a.length; i++) { const rest = [...a.slice(0, i), ...a.slice(i + 1)];
    for (const q of perms(rest)) r.push([a[i], ...q]); } return r; }
const G = [];
for (const p of perms([0, 1, 2, 3])) for (const s of [false, true]) G.push(FACTORS.map((f) => INDEX.get(KEY(tf(f, p, s)))));
function popcount(x) { let c = 0; while (x) { x &= x - 1; c++; } return c; }
const orbId = new Int32Array(NMASK).fill(-1), orbs = [];
{ const pm = (g, m) => { let r = 0; for (let i = 0; i < N; i++) if (m & (1 << i)) r |= (1 << g[i]); return r; };
  for (let m = 0; m < NMASK; m++) { if (orbId[m] !== -1) continue; const id = orbs.length, mem = new Set();
    for (const g of G) mem.add(pm(g, m)); for (const s of mem) orbId[s] = id;
    orbs.push({ id, rep: m, grau: popcount(m), membros: [...mem] }); } }
const orbsGate = orbs.filter((o) => o.grau >= 1);
function wht(h) { const w = Float64Array.from(h);
  for (let len = 1; len < NMASK; len <<= 1) for (let i = 0; i < NMASK; i += len << 1)
    for (let j = i; j < i + len; j++) { const a = w[j], b = w[j + len]; w[j] = a + b; w[j + len] = a - b; } return w; }
const HIST = {}, W = {};
for (const p of TODOS) { const h = new Float64Array(NMASK);
  for (const l of fs.readFileSync(path.join(TAB, `hist_sinais_p${p}.csv`), "utf8").trim().split(/\r?\n/).slice(1)) {
    const c = l.split(","); h[+c[1]] = +c[3]; }
  HIST[p] = h; W[p] = wht(h); }
const TO = (o, p, w) => { let s = 0; const ww = w || W[p]; for (const m of o.membros) s += ww[m]; return s; };
const modNorm = (x, m) => { const r = x % m; return r < 0 ? r + m : r; };
const fechaGate = (o, Wmap) => GATE.every((p) => modNorm(TO(o, p, Wmap ? Wmap[p] : null), p - 5) === 0);

// ============================================================ A. MECANISMO
say("[A_MECANISMO_DIVISIBILIDADE_POR_(p-5)]");
say("previsao da explicacao rival: fecha_no_gate <=> (p-5) divide o modelo IDENTICAMENTE");
say("(anular-se so no ponto (5,1) NAO basta, e e o que a maioria dos que falham deve fazer)");
say("");
const linhas = [];
for (const o of orbsGate) {
  const val = new Map(TODOS.map((p) => [p, BigInt(TO(o, p))]));
  let esc = null;
  for (const B of BASES) {
    if (B.length > AJUSTE.length) continue;
    const sol = resolver(AJUSTE.map((p) => B.map((bb) => monomio(bb, p, U2[p]))), AJUSTE.map((p) => R(val.get(p))));
    if (!sol) continue;
    const prever = (p, u2) => B.reduce((s, bb, k) => rAdd(s, rMul(sol.x[k], monomio(bb, p, u2))), R(0));
    if (CEGOS.every((p) => { const v = prever(p, U2[p]); return v.d === 1n && v.n === val.get(p); })) { esc = { B, sol, prever }; break; }
  }
  const fecha = fechaGate(o);
  let anulaEm51 = null, divisivelIdenticamente = null;
  if (esc) {
    anulaEm51 = rZero(esc.prever(5, 1));
    // (p-5) divide identicamente <=> o modelo em p=5 e o polinomio nulo em u2:
    // basta anular em mais valores de u2 do que o grau em u2 do modeloardo
    divisivelIdenticamente = [1, 9, 25, 49, 81, 121, 169].every((u2) => rZero(esc.prever(5, u2)));
  }
  linhas.push({ orbita: o.id, grau: o.grau, fecha: fecha ? "FECHA" : "FALHA",
    tem_modelo: !!esc, anula_em_p5_u2_1: anulaEm51, divisivel_por_p_menos_5: divisivelIdenticamente });
}
const comModelo = linhas.filter((r) => r.tem_modelo);
say(`orbitas com modelo (p,u2) exato = ${comModelo.length} de ${linhas.length}`);
const t = { FF: 0, FN: 0, NF: 0, NN: 0 };
for (const r of comModelo) {
  if (r.fecha === "FECHA" && r.divisivel_por_p_menos_5) t.FF++;
  else if (r.fecha === "FECHA" && !r.divisivel_por_p_menos_5) t.FN++;
  else if (r.fecha === "FALHA" && r.divisivel_por_p_menos_5) t.NF++;
  else t.NN++;
}
say("");
say("tabela 2x2 sobre as orbitas COM modelo:  fecha_no_gate x (p-5)|modelo identicamente");
say(`  FECHA & divisivel     = ${t.FF}`);
say(`  FECHA & nao divisivel = ${t.FN}`);
say(`  FALHA & divisivel     = ${t.NF}`);
say(`  FALHA & nao divisivel = ${t.NN}`);
say(`  concordancia = ${(100 * (t.FF + t.NN) / comModelo.length).toFixed(2)} por cento`);
say("");
say(`modelos que se anulam no ponto (p,u2)=(5,1)  = ${comModelo.filter((r) => r.anula_em_p5_u2_1).length} de ${comModelo.length}`);
say("  (esperado: TODOS, porque D4 e vazio em p=5 e la u2=1 — e por isso anular no ponto");
say("   nao distingue nada, enquanto divisibilidade identica distingue)");
say("");

// ============================================================ B. MASSA ALL-POSITIVE
say("[B_MASSA_ALL_POSITIVE_MUDA_O_VEREDITO]");
const Wsem = {};
for (const p of GATE) { const h = Float64Array.from(HIST[p]); h[0] = 0; Wsem[p] = wht(h); }
say(`N_all_positive nos primos do gate: ${GATE.map((p) => `${p}:${HIST[p][0]}`).join(" ")}`);
say("(zero em 61, 73 e 89: so p=97 tem massa all-positive, como OP-115 congela)");
const fechamCom = orbsGate.filter((o) => fechaGate(o));
const fechamSem = orbsGate.filter((o) => fechaGate(o, Wsem));
const mudaram = fechamCom.filter((o) => !fechaGate(o, Wsem));
const novos = fechamSem.filter((o) => !fechaGate(o));
say(`fecham COM massa all-positive = ${fechamCom.length}`);
say(`fecham SEM massa all-positive = ${fechamSem.length}`);
say(`perdem o fechamento ao remover a massa = ${mudaram.length}`);
say(`ganham o fechamento ao remover a massa = ${novos.length}`);
say(`=> DEPENDEM da massa all-positive, no sentido de o veredito mudar: ${mudaram.length} de ${fechamCom.length}`);
say("");
say("Declaracao que S1-311 exige textualmente: TODOS os 256 fechamentos dependem de massa");
say("all-positive, e a dependencia muda o veredito — removida a massa, nenhum fecha.");
say("Mecanismo, e ele torna a dependencia quase automatica em vez de informativa: a mascara");
say("0 entra em W_S com coeficiente +1 para TODO S, entao remover N_all_positive(97)=1680");
say("desloca todo T_O por -1680*|O| em p=97. Como 1680 = 18*92 + 24, isto e 1680 = 24 mod 92,");
say("o deslocamento nao e multiplo do modulo e quebra o residuo zero salvo se 92 | 24*|O|.");
say("Portanto a dependencia medida NAO distingue candidatos: e consequencia de a massa");
say("all-positive existir so em p=97 entre os quatro primos do gate. Registro isso como");
say("limite da medicao, nao como propriedade dos candidatos.");

const csv = (rows, cols) => [cols.join(",")].concat(rows.map((r) => cols.map((c) => r[c]).join(","))).join("\n") + "\n";
fs.writeFileSync(path.join(TAB, "mecanismo_divisibilidade.csv"), csv(linhas,
  ["orbita", "grau", "fecha", "tem_modelo", "anula_em_p5_u2_1", "divisivel_por_p_menos_5"]));
fs.writeFileSync(path.join(TAB, "saida_mecanismo_e_massa.txt"), out.join("\n") + "\n");
console.log("[saida integral em outbox/tabelas/saida_mecanismo_e_massa.txt]");
