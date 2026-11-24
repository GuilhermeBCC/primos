// research-meta
// id: research.tarefas.t-298.sander-discrepancia
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-24
// atualizado_em: 2026-11-24
"use strict";
// T-298 / OP-993. SANIDADE, nao prova. Mede, para J=1, P=floor(sqrt(N)), x=floor(theta*N):
//   D*(P,x)   = pi(P) * sup_s | D(s;P,x)/pi(P) - s |  (discrepancia extrema, contagem absoluta; D de Sander, Crelle 430, Teorema 3)
//   S0        = soma_{p<=P} psi(x/p),  psi(t) = {t} - 1/2
//   S1        = soma_{p<=P} ln p * psi(x/p)  (H1* de RES-T-288)
// e o termo explicito x^(1/4)(ln x)^4 da cota (eps=0). A constante c de P^(1-cA) nao e explicita em Sander: nao e testavel.
// Uso: node sander-discrepancia.js
function principal() {
function sieve(n) { const s = new Uint8Array(n + 1); const ps = []; for (let i = 2; i <= n; i++) { if (!s[i]) { ps.push(i); for (let j = i * i; j <= n; j += i) s[j] = 1; } } return ps; }
const NMAX = 1e14, PMAX = Math.floor(Math.sqrt(NMAX));
const primes = sieve(PMAX);
const piOf = (m) => { let lo = 0, hi = primes.length; while (lo < hi) { const mid = (lo + hi) >> 1; if (primes[mid] <= m) lo = mid + 1; else hi = mid; } return lo; };
// ground truth (agente-cientifico 3)
const gt = [[1e6, 78498], [1e7, 664579]]; let ok = true;
for (const [m, v] of gt) { const g = piOf(m); console.log(`GT pi(${m}) = ${g} esperado ${v} ${g === v ? "OK" : "FALHOU"}`); if (g !== v) ok = false; }
let psi6 = 0; for (const p of primes) { if (p > 1e6) break; let q = p; while (q <= 1e6) { psi6 += Math.log(p); q *= p; } }
console.log(`GT psi(1e6)/1e6 = ${(psi6 / 1e6).toFixed(4)} esperado ~0,9996 ${Math.abs(psi6 / 1e6 - 0.9996) < 5e-4 ? "OK" : "FALHOU"}`);
if (Math.abs(psi6 / 1e6 - 0.9996) >= 5e-4) ok = false;
if (!ok) { console.log("GROUND TRUTH FALHOU: nenhum resultado vale"); process.exit(1); }
const out = [["N", "theta", "x", "P", "pi(P)", "Dstar_abs", "Dstar_rel_pi", "sqrt(pi)*KS", "S0", "S0/pi(P)", "S1", "S1/sqrt(N)", "S1/P", "termo2=x^(1/4)(ln x)^4", "termo2/pi(P)"]];
const thetas = [[1, 1, "1"], [1, 2, "1/2"], [1, 3, "1/3"]];
for (const N of [1e8, 1e10, 1e12, 1e14]) for (const [a, b, tn] of thetas) {
  const x = Math.floor(a * N / b); const P = Math.floor(Math.sqrt(N)); const k = piOf(P);
  if (x > 9e15 || P > PMAX) throw new Error("fora da faixa exata");
  const f = new Float64Array(k); let S0 = 0, S1 = 0;
  for (let i = 0; i < k; i++) { const p = primes[i]; const fr = (x % p) / p; f[i] = fr; const ps = fr - 0.5; S0 += ps; S1 += Math.log(p) * ps; }
  f.sort(); let ks = 0;
  for (let i = 0; i < k; i++) { ks = Math.max(ks, Math.abs((i + 1) / k - f[i]), Math.abs(i / k - f[i])); }
  const t2 = Math.pow(x, 0.25) * Math.pow(Math.log(x), 4);
  out.push([N.toExponential(0), tn, x, P, k, (ks * k).toFixed(2), ks.toExponential(3), (Math.sqrt(k) * ks).toFixed(4), S0.toFixed(2), (S0 / k).toExponential(3), S1.toFixed(1), (S1 / Math.sqrt(N)).toExponential(3), (S1 / P).toExponential(3), t2.toExponential(3), (t2 / k).toExponential(3)]);
}
for (const r of out) console.log(r.join("\t"));
// onde o termo 2 explicito (eps=0, P=sqrt x, pi(P)~P/ln P) cai abaixo de pi(P): (ln x)^5 / 2 = x^(1/4)
let lo = 1, hi = 1e6; // em ln x
const g = (L) => Math.pow(L, 5) / 2 - Math.exp(L / 4);
// procura o maior L tal que g(L) > 0 (termo 2 domina) e depois o L onde g muda de sinal
let Ls = []; let prev = g(1); for (let L = 1.01; L < 2000; L += 0.01) { const c = g(L); if ((prev > 0) !== (c > 0)) Ls.push(L.toFixed(2)); prev = c; }
console.log(`CRUZAMENTO termo2 = pi(P) em ln x: ${Ls.join(", ")} (x ~ e^L)`);
}
if (require.main === module) principal();
module.exports = { principal };
