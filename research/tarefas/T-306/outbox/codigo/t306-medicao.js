// research-meta: tarefa T-306; autoria intelectual: Guilherme Farias Lima; executor: executor-t306
// Comando: node research/tarefas/T-306/outbox/codigo/t306-medicao.js
// Mede, para n em varias escalas, tres rotas EXATAS (inteiros) para v_p(binom(2n,n)):
//   (L) Legendre direto:  sum_j floor(2n/p^j) - 2 floor(n/p^j)       [o que 06_central_binomial_factorization.py faz]
//   (F) Legendre de fatoriais: v_p(N!) - 2 v_p(n!), N=2n              [a definicao de C(N) de C-113, x1=x2=n]
//   (K) Kummer: numero de vai-uns de n+n na base p
// e compara ln A_n (def. do script 06: p <= sqrt(2n)) com sqrt(N)*C(N) (def. C-113: p <= sqrt(N)).
// Sem ponto flutuante na contagem: floor-div por (a - a%b)/b, exato para a < 2^53. Floats so em ln e em sqrt de exibicao.
"use strict";

const LIM = 9007199254740991; // 2^53 - 1

function isqrt(x) { let r = Math.floor(Math.sqrt(x)); while (r * r > x) r--; while ((r + 1) * (r + 1) <= x) r++; return r; }
function fdiv(a, b) { return (a - (a % b)) / b; } // exato para a, b inteiros < 2^53

function sieve(limit) {
  const s = new Uint8Array(limit + 1); // 0 = primo candidato
  s[0] = 1; if (limit >= 1) s[1] = 1;
  for (let i = 2; i * i <= limit; i++) if (!s[i]) for (let j = i * i; j <= limit; j += i) s[j] = 1;
  return s;
}

function vpLegendreDireto(n, p) { // rota L
  const N = 2 * n; let v = 0;
  for (let q = p; q <= N; q *= p) { v += fdiv(N, q) - 2 * fdiv(n, q); if (q > N / p) break; }
  return v;
}
function vpFatorial(m, p) { let v = 0; for (let q = p; q <= m; q *= p) { v += fdiv(m, q); if (q > m / p) break; } return v; }
function vpFatoriais(n, p) { return vpFatorial(2 * n, p) - 2 * vpFatorial(n, p); } // rota F
function vpKummer(n, p) { // rota K: vai-uns de n+n na base p
  let a = n, carry = 0, count = 0;
  while (a > 0 || carry > 0) {
    const d = a % p; const soma = d + d + carry;
    if (soma >= p) { count++; carry = 1; } else carry = 0;
    a = fdiv(a, p);
  }
  return count;
}

class Neumaier { constructor() { this.s = 0; this.c = 0; }
  add(x) { const t = this.s + x; if (Math.abs(this.s) >= Math.abs(x)) this.c += (this.s - t) + x; else this.c += (x - t) + this.s; this.s = t; }
  get() { return this.s + this.c; } }

function main() {
// ---------- 1. ground truth ----------
const out = [];
function P(s = "") { out.push(s); console.log(s); }
const motor = `node ${process.version}`;
P(`# t306-medicao.js — motor: ${motor}; plataforma ${process.platform}`);

const NMAX_LIST = [1e3, 1e4, 1e5, 1e6, 3e6, 1e8, 1e10, 1e12, 1e14, 1e15, 4e15];
const maxSqrt = isqrt(2 * NMAX_LIST[NMAX_LIST.length - 1]);
const S = sieve(Math.max(maxSqrt, 1e7));
let pi6 = 0, pi7 = 0; for (let i = 2; i <= 1e7; i++) if (!S[i]) { pi7++; if (i <= 1e6) pi6++; }
P(`GT pi(10^6) = ${pi6} (esperado 78498): ${pi6 === 78498 ? "OK" : "FALHOU"}`);
P(`GT pi(10^7) = ${pi7} (esperado 664579): ${pi7 === 664579 ? "OK" : "FALHOU"}`);
if (pi6 !== 78498 || pi7 !== 664579) { P("GROUND TRUTH FALHOU: nenhum resultado vale"); process.exit(1); }

// GT 2: binom(2n,n) exato por BigInt, fatorado, para n=1..400: A_n := prod_{p<=isqrt(2n)} p^{v_p}, B_n := resto;
// confere A_n*B_n = binom, B_n squarefree e livre de primos <= sqrt(2n), v_p(L)=v_p(F)=v_p(K)=v_p(BigInt).
function binomBig(n) { let r = 1n; for (let k = 1n; k <= BigInt(n); k++) r = r * (BigInt(n) + k) / k; return r; }
let gtFalhas = 0, gtPares = 0;
for (let n = 1; n <= 400; n++) {
  let b = binomBig(n); const b0 = b; let A = 1n;
  for (let p = 2; p <= 2 * n; p++) if (!S[p]) {
    let vb = 0; const P_ = BigInt(p); while (b % P_ === 0n) { b /= P_; vb++; }
    const vL = vpLegendreDireto(n, p), vF = vpFatoriais(n, p), vK = vpKummer(n, p);
    gtPares++; if (vb !== vL || vb !== vF || vb !== vK) gtFalhas++;
    if (p * p <= 2 * n) A *= P_ ** BigInt(vb);
  }
  if (b !== 1n) gtFalhas++; // fatoracao completa
  const B = b0 / A; if (A * B !== b0) gtFalhas++;
}
P(`GT binom exato BigInt n=1..400: ${gtPares} pares (n,p) conferidos nas 3 rotas; falhas = ${gtFalhas}`);
if (gtFalhas) { P("GROUND TRUTH FALHOU"); process.exit(1); }
{ const b = binomBig(10); P(`GT n=10: binom(20,10) = ${b} (esperado 184756 = 2^2*11*13*17*19); A_10 = 2^${vpLegendreDireto(10, 2)} * 3^${vpLegendreDireto(10, 3)} = ${2 ** vpLegendreDireto(10, 2) * 3 ** vpLegendreDireto(10, 3)}`); }

// ---------- 2. medicao ----------
const CINF = 0.5 - (-1.4603545088095868) * (Math.SQRT2 - 1); // (k-1)/2 - zeta(1/2)(sqrt2 - 1), k=2, theta=1/2; zeta(1/2) conferido em t306-op982.js
P("");
P(`C_inf (forma de C-113, k=2, theta=1/2) = ${CINF.toFixed(10)}   [zeta(1/2) = -1.4603545088095868 recalculado por t306-op982.js]`);
P("");
P("n | N=2n | isqrt(N) | #primos<=sqrt | lnA (06, rota L, p<=sqrt(2n) float) | sqrtN*C(N) (C-113, rota F, p<=isqrt) | rota K = L em todos os p? | #p onde L!=F | #p onde L!=K | lnA - sqrtN*C(N) | lnA/sqrtN | lnA - sqrtN*C_inf | (lnA - sqrtN*C_inf)/sqrtN");
const linhas = [];
for (const n of NMAX_LIST) {
  const N = 2 * n; if (N > LIM) throw new Error("fora de 2^53");
  const r = isqrt(N), rf = Math.sqrt(N);
  const sA = new Neumaier(), sC = new Neumaier();
  let nPrimos = 0, difLF = 0, difLK = 0, somaV = 0, setDifere = 0;
  for (let p = 2; p <= r; p++) if (!S[p]) {
    nPrimos++;
    const vL = vpLegendreDireto(n, p), vF = vpFatoriais(n, p), vK = vpKummer(n, p);
    if (vL !== vF) difLF++; if (vL !== vK) difLK++;
    somaV += vL;
    sC.add(vF * Math.log(p));
    if (p <= rf) sA.add(vL * Math.log(p)); else setDifere++;
  }
  // verificacao do conjunto: nenhum primo p com p<=sqrt float e p>isqrt, nem o contrario
  const lim2 = Math.min(maxSqrt, Math.floor(rf) + 2);
  for (let p = r + 1; p <= lim2; p++) if (!S[p] && p <= rf) setDifere++;
  const lnA = sA.get(), sqC = sC.get(), sN = Math.sqrt(N);
  const linha = { n, N, r, nPrimos, lnA, sqC, difLF, difLK, setDifere, somaV, razao: lnA / sN, exc: lnA - sN * CINF };
  linhas.push(linha);
  P([n.toExponential(0), N.toExponential(1), r, nPrimos, lnA.toFixed(9), sqC.toFixed(9), (difLK === 0 ? "sim" : "NAO"), difLF, difLK, (lnA - sqC).toExponential(2), linha.razao.toFixed(7), linha.exc.toFixed(6), (linha.exc / sN).toFixed(7)].join(" | ") + `   [sum v_p = ${somaV}; p divergentes do conjunto = ${setDifere}]`);
}
P("");
P("Leitura da ultima coluna: (lnA - sqrtN*C_inf)/sqrtN = C(N) - C_inf. Se tende a 0, a diferenca em relacao ao limite e o(sqrt N).");
// n=3e6 vs o '1.14' do dossie
const l3 = linhas.find((x) => x.n === 3e6);
P(`n = 3e6: lnA/sqrt(2n) = ${l3.razao.toFixed(6)} (dossie C-091 registra ~1.14 em n<=3M; limite ${CINF.toFixed(7)})`);

// ---------- 3. leitura alternativa literal de B_n (produto de TODOS os primos em (sqrt(2n),2n]) ----------
P("");
P("Leitura alternativa (prosa de P-012: 'B_n = prod_{sqrt(2n) < p <= 2n} p'): ln A' := ln binom - [theta(2n) - theta(sqrt(2n))]");
P("n | ln binom(2n,n) (soma exata de v_p ln p, todos p<=2n) | theta(2n)-theta(sqrt2n) | ln A' | ln A'/sqrt(2n)");
const S2 = sieve(2e7);
for (const n of [1e3, 1e4, 1e5, 1e6, 1e7]) {
  const N = 2 * n, r = isqrt(N); const sb = new Neumaier(), st = new Neumaier();
  for (let p = 2; p <= N; p++) if (!S2[p]) { const v = vpLegendreDireto(n, p); sb.add(v * Math.log(p)); if (p > r) st.add(Math.log(p)); }
  const lb = sb.get(), th = st.get(), lp = lb - th;
  P([n.toExponential(0), lb.toFixed(4), th.toFixed(4), lp.toFixed(4), (lp / Math.sqrt(N)).toFixed(4)].join(" | "));
}
const txt = out.join("\n") + "\n";
require("fs").writeFileSync(process.argv[2] || require("path").join(__dirname, "..", "tabelas", "t306-medicao.saida.txt"), txt);
}

module.exports = { isqrt, fdiv, sieve, vpLegendreDireto, vpFatorial, vpFatoriais, vpKummer, Neumaier, main };
if (require.main === module) main();
