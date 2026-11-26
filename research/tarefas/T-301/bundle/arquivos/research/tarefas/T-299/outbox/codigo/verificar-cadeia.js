// research-meta
// id: research.tarefas.T-299.verificar-cadeia
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-24
// atualizado_em: 2026-11-24
"use strict";
function principal() {
// Verificacao ALGEBRICA da cadeia da prova (nao e prova; so confere a transcricao dos passos):
//  (P1) v_p = soma_i g(N/p^i), g(u)=floor(u)-soma floor(theta_j u), contra Legendre direto (BigInt-free, N<2^53).
//  (P2) p*g(N/p) = p(k-1)/2 + soma_j p*psi(x_j/p) - p*psi(N/p)  (identidade exata, inteiros escalados por 2p).
//  (P3) Abel: soma_p ln p psi(x/p) = S(P) ln P - int_2^P S(t)/t dt  (exata, S constante por partes entre primos).
//  (P4) decomposicao C(N)=S1/sqrtN+S2/sqrtN+S3/sqrtN e residuos r1=S1/sqrtN-(k-1)/2, r2=S2/sqrtN-c2.
// Ground truth: pi(1e6)=78498, pi(1e5)=9592, zeta(1/2)=-1.4603545088095868 (tabelado; Borwein recomputado).
const GT = { pi1e5: 9592, pi1e6: 78498, zeta12: -1.4603545088095868 };
const LIM = 1000100;
const sv = new Uint8Array(LIM + 1); const primes = [];
for (let i = 2; i <= LIM; i++) { if (!sv[i]) { primes.push(i); for (let j = i * i; j <= LIM; j += i) sv[j] = 1; } }
const piAt = (x) => { let c = 0; for (const p of primes) { if (p > x) break; c++; } return c; };
function zetaHalf() { // eta por Borwein n=30, zeta = eta/(1-2^(1-s))
  const n = 30, s = 0.5;
  const fact = (m) => { let r = 1; for (let a = 2; a <= m; a++) r *= a; return r; };
  const dk = []; for (let k = 0; k <= n; k++) { let sum = 0; for (let i = 0; i <= k; i++) sum += fact(n + i - 1) * Math.pow(4, i) / (fact(n - i) * fact(2 * i)); dk.push(n * sum); }
  let sm = 0; for (let k = 0; k < n; k++) sm += ((k % 2 ? 1 : -1) * (dk[k] - dk[n])) / Math.pow(k + 1, s);
  const eta = sm / dk[n]; return eta / (1 - Math.pow(2, 1 - s));
}
const Z = zetaHalf();
console.log(`GT pi(1e5)=${piAt(1e5)} (esperado ${GT.pi1e5}) ${piAt(1e5) === GT.pi1e5 ? "OK" : "FALHA"}`);
console.log(`GT pi(1e6)=${piAt(1e6)} (esperado ${GT.pi1e6}) ${piAt(1e6) === GT.pi1e6 ? "OK" : "FALHA"}`);
console.log(`GT zeta(1/2)=${Z.toFixed(13)} (tabelado ${GT.zeta12}) ${Math.abs(Z - GT.zeta12) < 1e-9 ? "OK" : "FALHA"}`);
if (piAt(1e6) !== GT.pi1e6 || Math.abs(Z - GT.zeta12) > 1e-9) { console.log("GROUND TRUTH FALHOU: nenhum resultado vale"); process.exit(1); }
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const cases = [["binom 1:1", [1, 1]], ["binom 2:3", [2, 3]], ["central k=3", [1, 1, 1]], ["multinomial 1:2:4", [1, 2, 4]]];
const Ns = [1e8, 1e10, 1e12];
let falhas = 0;
console.log("caso | N | k | P1 falhas | P2 falhas | P3 max|dif| | r1=S1/sqrtN-(k-1)/2 | r2=S2/sqrtN-c2 | C(N) | lim | C/lim-1");
for (const [name, w] of cases) {
  const W = w.reduce((a, b) => a + b, 0), k = w.length;
  const c2 = -Z * (w.reduce((a, b) => a + Math.sqrt(b / W), 0) - 1), lim = (k - 1) / 2 + c2;
  for (const N0 of Ns) {
    const m = W; const N = Math.floor(N0 / m) * m; const x = w.map((a) => a / W * N); // inteiros exatos
    if (!x.every(Number.isInteger) || x.reduce((a, b) => a + b, 0) !== N) throw new Error("x_j nao inteiro");
    const sq = Math.sqrt(N); let f1 = 0, f2 = 0, S1 = 0, S2 = 0, S3 = 0, tot = 0;
    const g = (q) => Math.floor(N / q) - x.reduce((a, xj) => a + Math.floor(xj / q), 0);
    // P3: acumula S(t) com psi(x/p) para x = N e x = x_1
    const xs = [N, x[0]]; const S = xs.map(() => 0), absum = xs.map(() => 0), intgr = xs.map(() => 0); let prev = 2;
    let SlnP = [0, 0], direct = [0, 0];
    for (const p of primes) {
      if (p * p > N) break;
      // P1
      let vL = 0; for (let q = p; q <= N; q *= p) vL += Math.floor(N / q) - x.reduce((a, xj) => a + Math.floor(xj / q), 0);
      let vG = 0, q = p; for (let i = 1; q <= N; i++, q *= p) { const gv = g(q); vG += gv; if (i === 1) S1 += Math.log(p) * gv; else if (i === 2) S2 += Math.log(p) * gv; else S3 += Math.log(p) * gv; }
      if (vL !== vG) f1++;
      tot += vG * Math.log(p);
      // P2: 2p*g = p(k-1) + sum_j (2 (x_j mod p) - p) - (2 (N mod p) - p)
      const lhs = 2 * p * g(p), rhs = p * (k - 1) + x.reduce((a, xj) => a + (2 * (xj % p) - p), 0) - (2 * (N % p) - p);
      if (lhs !== rhs) f2++;
      // P3
      xs.forEach((xx, ii) => { const psi = (xx % p) / p - 0.5; intgr[ii] += S[ii] * Math.log(p / prev); S[ii] += psi; direct[ii] += Math.log(p) * psi; });
      prev = p;
    }
    const P = Math.floor(sq); let maxd = 0;
    xs.forEach((xx, ii) => { const integral = intgr[ii] + S[ii] * Math.log(P / prev); const abel = S[ii] * Math.log(P) - integral; maxd = Math.max(maxd, Math.abs(abel - direct[ii])); });
    falhas += f1 + f2 + (maxd > 1e-6 ? 1 : 0);
    const C = tot / sq;
    console.log(`${name} | ${N} | ${k} | ${f1} | ${f2} | ${maxd.toExponential(2)} | ${(S1 / sq - (k - 1) / 2).toExponential(3)} | ${(S2 / sq - c2).toExponential(3)} | ${C.toFixed(5)} | ${lim.toFixed(5)} | ${(C / lim - 1).toExponential(2)}`);
  }
}
console.log(`estado_execucao: ${falhas === 0 ? "passou" : "falhou"} (falhas de identidade: ${falhas}; r1,r2,C/lim sao informativos, nao criterio)`);
}
module.exports = { principal };
if (require.main === module) principal();
