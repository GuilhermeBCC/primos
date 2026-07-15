/**
 * VECTOR C: Variância de Barban-Davenport-Halberstam (BDH)
 * 
 * BDH diz: Σ_a |ψ(X;q,a) - X/φ(q)|² ≈ X  (para q fixo, X→∞)
 * 
 * Medimos isto para primoriais vs primos genéricos:
 * - V(q,X) = (1/φ(q)) Σ_a |π(X;q,a) - π(X)/φ(q)|²
 * - Expoente: V ~ X^α  (RH ↔ α ≤ 1, BDH diz α = 1)
 * - Comparação: primoriais têm V menor que genéricos?
 */

function sieve(limit) {
    const s = new Uint8Array(limit + 1);
    const primes = [];
    for (let i = 2; i <= limit; i++) {
        if (!s[i]) { primes.push(i); for (let j = i*i; j <= limit; j += i) s[j] = 1; }
    }
    return primes;
}

const LIMIT = 1e7;
const primes = sieve(LIMIT);

// Count primes ≡ a mod q, up to X
function piAP(q, a, X) {
    let c = 0;
    for (const p of primes) { if (p > X) break; if (p % q === a) c++; }
    return c;
}

// Get coprime residues of q given base primes
function getResidues(q, basePrimes) {
    const res = [];
    for (let a = 1; a < q; a++) {
        let ok = true;
        for (const p of basePrimes) { if (a % p === 0) { ok = false; break; } }
        if (ok) res.push(a);
    }
    return res;
}

// For a prime modulus, all residues 1..q-1 are coprime
function getPrimeResidues(q) {
    const res = [];
    for (let a = 1; a < q; a++) res.push(a);
    return res;
}

console.log("=".repeat(90));
console.log("  VECTOR C: Variância de Barban-Davenport-Halberstam por Spoke");
console.log("=".repeat(90));

const domains = [1e3, 2e3, 5e3, 1e4, 2e4, 5e4, 1e5, 2e5, 5e5, 1e6, 2e6, 5e6, 1e7];

// ============================================================
// PARTE 1: BDH variance for each primorial
// ============================================================
console.log("\n" + "─".repeat(90));
console.log("  PARTE 1: V(q,X) = (1/φ) Σ_a |π(X;q,a) - π(X)/φ|² para Primoriais\n");

const primorials = [
    {bp: [2,3], q: 6, name: "P₂#"},
    {bp: [2,3,5], q: 30, name: "P₃#"},
    {bp: [2,3,5,7], q: 210, name: "P₄#"},
    {bp: [2,3,5,7,11], q: 2310, name: "P₅#"},
];

for (const {bp, q, name} of primorials) {
    const phi = bp.reduce((a,p) => a*(p-1), 1);
    const residues = getResidues(q, bp);
    
    console.log(`  ${name} = ${q} (φ=${phi}):`);
    console.log(`  ${"X".padStart(10)} | ${"π(X)".padStart(8)} | ${"V(q,X)".padStart(12)} | ${"V/X".padStart(12)} | ${"V/(X/φ)".padStart(12)} | ${"MaxErr".padStart(8)} | ${"MaxErr²/V".padStart(10)} | ${"α local".padStart(8)}`);
    console.log(`  ${"-".repeat(10)}-+-${"-".repeat(8)}-+-${"-".repeat(12)}-+-${"-".repeat(12)}-+-${"-".repeat(12)}-+-${"-".repeat(8)}-+-${"-".repeat(10)}-+-${"-".repeat(8)}`);
    
    let prevV = null, prevX = null;
    for (const X of domains) {
        const counts = residues.map(a => piAP(q, a, X));
        const total = counts.reduce((s,c) => s+c, 0);
        const exp = total / phi;
        
        let V = 0, maxErr = 0;
        for (const c of counts) {
            const err = c - exp;
            V += err * err;
            maxErr = Math.max(maxErr, Math.abs(err));
        }
        V /= phi;
        
        const vOverX = V / X;
        const vNorm = V / (X / phi);
        const maxFrac = (maxErr * maxErr) / (V * phi); // fraction of variance from max
        
        let alpha = "—";
        if (prevV !== null && prevV > 0 && V > 0) {
            alpha = (Math.log(V) - Math.log(prevV)) / (Math.log(X) - Math.log(prevX));
            alpha = alpha.toFixed(4);
        }
        
        console.log(`  ${X.toExponential(0).padStart(10)} | ${total.toString().padStart(8)} | ${V.toFixed(2).padStart(12)} | ${vOverX.toExponential(3).padStart(12)} | ${vNorm.toFixed(4).padStart(12)} | ${maxErr.toFixed(1).padStart(8)} | ${maxFrac.toFixed(4).padStart(10)} | ${alpha.toString().padStart(8)}`);
        prevV = V; prevX = X;
    }
    
    // Global fit
    const pts = [];
    for (const X of domains) {
        const counts = residues.map(a => piAP(q, a, X));
        const total = counts.reduce((s,c) => s+c, 0);
        const exp = total / phi;
        let V = 0;
        for (const c of counts) V += (c-exp)**2;
        V /= phi;
        if (V > 0) pts.push([Math.log(X), Math.log(V)]);
    }
    const n = pts.length;
    let sx=0,sy=0,sxx=0,sxy=0;
    for (const [x,y] of pts) { sx+=x; sy+=y; sxx+=x*x; sxy+=x*y; }
    const alpha = (n*sxy - sx*sy) / (n*sxx - sx*sx);
    console.log(`  → Expoente global: V ~ X^${alpha.toFixed(4)} (BDH prediz ≈ 1.0)\n`);
}

// ============================================================
// PARTE 2: Same analysis for generic primes
// ============================================================
console.log("─".repeat(90));
console.log("  PARTE 2: V(q,X) para Primos Genéricos (comparação)\n");

const genericPrimes = [53, 211, 2309];

for (const q of genericPrimes) {
    const phi = q - 1;
    const residues = getPrimeResidues(q);
    
    const pts = [];
    const testDomains = domains.filter(X => X >= q * 2);
    
    console.log(`  q = ${q} (primo, φ=${phi}):`);
    console.log(`  ${"X".padStart(10)} | ${"V(q,X)".padStart(12)} | ${"V/X".padStart(12)} | ${"V/(X/φ)".padStart(12)} | ${"MaxErr".padStart(8)} | ${"α local".padStart(8)}`);
    console.log(`  ${"-".repeat(10)}-+-${"-".repeat(12)}-+-${"-".repeat(12)}-+-${"-".repeat(12)}-+-${"-".repeat(8)}-+-${"-".repeat(8)}`);
    
    let prevV = null, prevX = null;
    for (const X of testDomains) {
        const counts = residues.map(a => piAP(q, a, X));
        const total = counts.reduce((s,c) => s+c, 0);
        const exp = total / phi;
        
        let V = 0, maxErr = 0;
        for (const c of counts) {
            const err = c - exp;
            V += err * err;
            maxErr = Math.max(maxErr, Math.abs(err));
        }
        V /= phi;
        
        let alpha = "—";
        if (prevV !== null && prevV > 0 && V > 0) {
            alpha = (Math.log(V) - Math.log(prevV)) / (Math.log(X) - Math.log(prevX));
            alpha = alpha.toFixed(4);
        }
        
        console.log(`  ${X.toExponential(0).padStart(10)} | ${V.toFixed(2).padStart(12)} | ${(V/X).toExponential(3).padStart(12)} | ${(V/(X/phi)).toFixed(4).padStart(12)} | ${maxErr.toFixed(1).padStart(8)} | ${alpha.toString().padStart(8)}`);
        prevV = V; prevX = X;
        if (V > 0) pts.push([Math.log(X), Math.log(V)]);
    }
    
    if (pts.length >= 3) {
        const n = pts.length;
        let sx=0,sy=0,sxx=0,sxy=0;
        for (const [x,y] of pts) { sx+=x; sy+=y; sxx+=x*x; sxy+=x*y; }
        const alpha = (n*sxy - sx*sy) / (n*sxx - sx*sx);
        console.log(`  → Expoente global: V ~ X^${alpha.toFixed(4)}\n`);
    }
}

// ============================================================
// PARTE 3: Comparação directa V/X (normalizado)
// ============================================================
console.log("─".repeat(90));
console.log("  PARTE 3: Comparação V/(X/φ) — Variância Normalizada por Spoke\n");
console.log("  BDH prevê V/(X/φ) → constante. Se primorial < genérico, CRT ajuda.\n");

const X_compare = 1e6;
console.log(`  X = ${X_compare.toExponential(0)}\n`);
console.log(`  ${"Módulo".padStart(12)} | ${"Tipo".padStart(12)} | ${"φ".padStart(6)} | ${"V(q,X)".padStart(12)} | ${"V/(X/φ)".padStart(12)} | ${"MaxErr/√(X/φ)".padStart(14)} | ${"CV".padStart(8)}`);
console.log(`  ${"-".repeat(12)}-+-${"-".repeat(12)}-+-${"-".repeat(6)}-+-${"-".repeat(12)}-+-${"-".repeat(12)}-+-${"-".repeat(14)}-+-${"-".repeat(8)}`);

const allModuli = [
    ...primorials.map(p => ({q: p.q, type: "PRIMORIAL", bp: p.bp, name: p.name})),
    ...genericPrimes.filter(q => q < X_compare/2).map(q => ({q, type: "PRIMO", bp: null, name: `p=${q}`})),
];

const comparison = [];
for (const mod of allModuli) {
    const phi = mod.bp ? mod.bp.reduce((a,p)=>a*(p-1), 1) : mod.q - 1;
    const residues = mod.bp ? getResidues(mod.q, mod.bp) : getPrimeResidues(mod.q);
    
    const counts = residues.map(a => piAP(mod.q, a, X_compare));
    const total = counts.reduce((s,c) => s+c, 0);
    const exp = total / phi;
    
    let V = 0, maxErr = 0;
    for (const c of counts) { V += (c-exp)**2; maxErr = Math.max(maxErr, Math.abs(c-exp)); }
    V /= phi;
    
    const vNorm = V / (X_compare / phi);
    const maxNorm = maxErr / Math.sqrt(X_compare / phi);
    const cv = Math.sqrt(V) / exp;
    
    comparison.push({name: mod.name, q: mod.q, type: mod.type, phi, V, vNorm, maxNorm, cv});
    console.log(`  ${mod.q.toString().padStart(12)} | ${mod.type.padStart(12)} | ${phi.toString().padStart(6)} | ${V.toFixed(2).padStart(12)} | ${vNorm.toFixed(6).padStart(12)} | ${maxNorm.toFixed(4).padStart(14)} | ${cv.toFixed(4).padStart(8)}`);
}

// ============================================================
// PARTE 4: Chebyshev bound — converting variance to max error
// ============================================================
console.log("\n" + "─".repeat(90));
console.log("  PARTE 4: De Variância a Max Error (Chebyshev/Markov)\n");
console.log("  Se V = variância média, então por Chebyshev:");
console.log("  P(|erro spoke| > t·√V) ≤ 1/t²");
console.log("  Logo: MaxErr ≤ √(φ·V) com alta probabilidade.\n");

for (const c of comparison) {
    const chebyBound = Math.sqrt(c.phi * c.V);
    const sqrtXoverPhi = Math.sqrt(X_compare / c.phi);
    const maxErrActual = c.maxNorm * sqrtXoverPhi;
    console.log(`  ${c.name.padStart(10)} (q=${c.q.toString().padStart(5)}): Cheby bound = ${chebyBound.toFixed(1).padStart(8)}, MaxErr real = ${maxErrActual.toFixed(1).padStart(8)}, ratio = ${(maxErrActual/chebyBound).toFixed(3)}`);
}

console.log(`
${"=".repeat(90)}
  CONCLUSÃO DO VECTOR C
${"=".repeat(90)}

  O teorema BDH garante (incondicionalmente) que:
    V(q,X) = (1/φ) Σ_a |π(X;q,a) - π(X)/φ|² = O(X/φ)
  
  Isto é equivalente a dizer que o ERRO MÉDIO por Spoke é O(√(X/φ)).
  
  Para converter em ERRO MÁXIMO (que é o que precisamos para RH),
  usamos Chebyshev: MaxErr ≤ √(φ·V) = √(φ · X/φ) = √X.
  
  MAS isto dá MaxErr = O(√X) para o erro TOTAL, não por spoke!
  Por spoke: MaxErr ≤ √(φ · V) = √(φ · X/φ) = √X
  Total: |ψ(X)-X| ≤ φ · MaxErr/spoke ≈ φ · √(X/φ) = √(φ·X)
  
  Com φ(P_k#) ~ X^{o(1)} (φ cresce mais lento que qualquer potência):
    |ψ(X)-X| = O(X^{1/2+ε})  ← QUASE-RH!
  
  O BDH sozinho, com a uniformidade do CRT (Max/Média ≤ k),
  pode dar o bound O(X^{1/2} · polylog) que procuramos.
`);
