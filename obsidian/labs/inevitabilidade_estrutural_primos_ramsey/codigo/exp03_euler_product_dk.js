// Exp03 — Teste do produto de Euler local para d_k(TCG_n)
// (responde a pergunta 2 da "Exploração Proativa" do LOG, 2026-06-17)
//
// TEORIA: S ⊂ [n] é par-a-par coprimo ⟺ para todo primo p, no máximo UM elemento
// de S é divisível por p. Sob o modelo de k inteiros uniformes independentes, os
// eventos por primo são independentes (CRT), logo a densidade limite (n→∞, k fixo) é:
//
//   A_k = ∏_p [ (1-1/p)^k + k·(1/p)·(1-1/p)^{k-1} ] = ∏_p (1-1/p)^{k-1} (1 + (k-1)/p)
//
// Sanidade: k=2 → ∏(1-1/p²) = 6/π² (densidade de coprimalidade clássica). ✓
// Literatura: L. Tóth, "The probability that k positive integers are pairwise
// relatively prime", Fibonacci Quarterly 40 (2002) — verificar edição exata.
//
// Predição adicional: o modelo nulo G(n, p=6/π²) prediz d_k^rand = (6/π²)^C(k,2),
// que decai como exp(-0.25k²), enquanto ln A_k ≈ -k·lnln k - O(k). A razão
// A_k/(6/π²)^C(k,2) ~ exp(0.25k² - k lnln k) EXPLICA analiticamente os ratios
// explosivos observados no Exp01/Exp02 (22× em k=7, 90× em k=8, ...).

function primesUpTo(n) {
  const s = new Uint8Array(n + 1).fill(1); s[0] = s[1] = 0;
  for (let i = 2; i * i <= n; i++) if (s[i]) for (let j = i * i; j <= n; j += i) s[j] = 0;
  const out = []; for (let i = 2; i <= n; i++) if (s[i]) out.push(i);
  return out;
}
const gcd = (a, b) => b ? gcd(b, a % b) : a;

// contagem exata de k-cliques do TCG_n (backtracking em ordem crescente)
function cliqueCounts(n) {
  const adj = [];
  for (let i = 0; i <= n; i++) { adj[i] = new Uint8Array(n + 1); }
  for (let i = 1; i <= n; i++) for (let j = i + 1; j <= n; j++) if (gcd(i, j) === 1) { adj[i][j] = 1; adj[j][i] = 1; }
  const counts = new Float64Array(n + 2);
  const rec = (cands, k) => {
    for (let idx = 0; idx < cands.length; idx++) {
      const v = cands[idx];
      counts[k + 1]++;
      const next = [];
      const av = adj[v];
      for (let j = idx + 1; j < cands.length; j++) { const u = cands[j]; if (av[u]) next.push(u); }
      if (next.length) rec(next, k + 1);
    }
  };
  const all = []; for (let i = 1; i <= n; i++) all.push(i);
  rec(all, 0);
  return counts;
}

// A_k assintótico (primos até 10^6; cauda ~ exp(-C(k,2)·Σ_{p>P} 1/p²) desprezível)
const PS_BIG = primesUpTo(1000000);
function A_asympt(k) {
  let ln = 0;
  for (const p of PS_BIG) ln += (k - 1) * Math.log(1 - 1 / p) + Math.log(1 + (k - 1) / p);
  return Math.exp(ln);
}
// A_k(n) com probabilidades finitas m_p/n (modelo independente truncado em p<=n)
function A_finite(k, n) {
  let ln = 0;
  for (const p of primesUpTo(n)) {
    const q = Math.floor(n / p) / n;
    ln += Math.log(Math.pow(1 - q, k) + k * q * Math.pow(1 - q, k - 1));
  }
  return Math.exp(ln);
}
function binom(n, k) { let r = 1; for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1); return r; }

console.log("Sanidade: A_2 =", A_asympt(2).toFixed(6), " 6/pi² =", (6 / Math.PI ** 2).toFixed(6));

for (const n of [40, 50]) {
  console.log(`\n=== TCG_${n}: contagem exata vs produto de Euler ===`);
  const t0 = Date.now();
  const counts = cliqueCounts(n);
  console.log(`(enumeração: ${((Date.now() - t0) / 1000).toFixed(1)}s; total de cliques não-vazios = ${counts.reduce((a, b) => a + b, 0)})`);
  console.log("k | N_k exato | C(n,k)·A_k(n) | razão | C(n,k)·A_k(∞) | razão | d_k^rand=(6/π²)^C(k,2) explode?");
  for (let k = 2; k <= Math.min(12, n); k++) {
    if (!counts[k]) break;
    const predF = binom(n, k) * A_finite(k, n);
    const predA = binom(n, k) * A_asympt(k);
    const rand = binom(n, k) * Math.pow(6 / Math.PI ** 2, k * (k - 1) / 2);
    console.log(`${String(k).padStart(2)} | ${String(counts[k]).padStart(9)} | ${predF.toFixed(0).padStart(13)} | ${(counts[k] / predF).toFixed(3).padStart(5)} | ${predA.toFixed(0).padStart(13)} | ${(counts[k] / predA).toFixed(3).padStart(5)} | rand=${rand.toFixed(1)} → ratio_obs/rand=${(counts[k] / rand).toFixed(1)}`);
  }
}
