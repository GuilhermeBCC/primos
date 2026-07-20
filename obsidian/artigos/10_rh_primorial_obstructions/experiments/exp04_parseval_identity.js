// Paper 10 §3 — Validação numérica do TEOREMA 1 (identidade de Parseval), ver theorem1_proof.md
//
//   V_q(x) = (Δ(x)-δ_q(x))²/φ(q)  +  (1/φ(q)) Σ_{χ≠χ0} |ψ(x,χ)|²        (★)
//
// Truque: não precisamos da tabela de caracteres. Por ortogonalidade,
//   Σ_{χ mod q} |ψ(x,χ)|² = φ(q) Σ*_a ψ(x;q,a)²,
// logo  Σ_{χ≠χ0}|ψ(x,χ)|² = φ(q)·S − P²,  com S=Σ*_a ψ(x;q,a)², P=Σ*_a ψ(x;q,a)=ψ(x)−δ_q.
// Assim ($\star$) é checável só com os buckets de resíduos.
//
// Rodamos em MÓDULOS PRIMORIAIS (30, 210, 2310) — o caso de interesse do paper. A coluna
// "% RH" mostra a fração da variância que o termo χ0 (o único que vê RH) carrega: ela ENCOLHE
// com q, que é o conteúdo do Corolário 2 (V_q é essencialmente uma quantidade GRH).

'use strict';
const X = 1e6;

function vonMangoldt(L) {           // Λ(n) = log p se n=p^k, senão 0
  const Lam = new Float64Array(L + 1), comp = new Uint8Array(L + 1);
  for (let p = 2; p <= L; p++) {
    if (!comp[p]) {
      for (let j = 2 * p; j <= L; j += p) comp[j] = 1;
      for (let pk = p; pk <= L; pk *= p) Lam[pk] = Math.log(p);
    }
  }
  return Lam;
}
const gcd = (a, b) => { while (b) { [a, b] = [b, a % b]; } return a; };

console.time('sieve'); const Lam = vonMangoldt(X); console.timeEnd('sieve');
let psi = 0; for (let n = 2; n <= X; n++) psi += Lam[n];
const Delta = psi - X;
console.log(`\nx = ${X.toExponential(0)}   ψ(x) = ${psi.toFixed(2)}   Δ(x) = ${Delta.toFixed(2)}\n`);

console.log('    q  φ(q)      V_q(x)         termo χ₀      termo caracteres    ★ bate?   % RH');
console.log('  ' + '-'.repeat(84));

for (const q of [30, 210, 2310]) {                         // primoriais p#
  const reduced = []; for (let a = 0; a < q; a++) if (gcd(a, q) === 1) reduced.push(a);
  const phi = reduced.length;
  const bucket = new Float64Array(q);
  for (let n = 2; n <= X; n++) if (Lam[n]) { const r = n % q; if (gcd(r, q) === 1) bucket[r] += Lam[n]; }

  // δ_q(x) = Σ_{p|q} Σ_{p^m≤x} log p
  let deltaQ = 0;
  for (let p = 2, m = q; p <= m; p++) if (m % p === 0) { while (m % p === 0) m /= p; for (let pk = p; pk <= X; pk *= p) deltaQ += Math.log(p); }

  let Vq = 0, S = 0, P = 0;
  for (const a of reduced) { Vq += (bucket[a] - X / phi) ** 2; S += bucket[a] ** 2; P += bucket[a]; }

  const chi0 = (Delta - deltaQ) ** 2 / phi;                // termo que "vê" RH
  const chars = (phi * S - P * P) / phi;                   // Σ_{χ≠χ0}|ψ(x,χ)|² / φ(q)
  const ok = Math.abs(Vq - (chi0 + chars)) / Math.max(1, Vq) < 1e-9;

  console.log('  ' + String(q).padStart(5) + String(phi).padStart(6) + '  ' +
    Vq.toExponential(6).padStart(14) + '  ' + chi0.toExponential(4).padStart(13) + '  ' +
    chars.toExponential(6).padStart(15) + '     ' + (ok ? '✅' : '❌') +
    '     ' + (100 * chi0 / Vq).toFixed(3) + '%');
}

console.log('\n  ✅ = identidade (★) fecha com erro relativo < 1e-9 (é EXATA, não assintótica).');
console.log('  "% RH" = fração da variância no termo χ₀. Encolhe com q ⇒ V_q é dominada pelos');
console.log('  caracteres não principais: bounda-la exige GRH, não só RH (Corolário 2 / no-go).');
