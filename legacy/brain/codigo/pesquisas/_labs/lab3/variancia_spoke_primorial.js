/**
 * VARIÂNCIA POR SPOKE DO PRIMORIAL
 * 
 * Teste empírico do Vector B: A estrutura tensorial do CRT
 * produz variância mais apertada que o caso genérico?
 * 
 * Para cada primorial P_k#, medimos:
 *   - Contagem de primos em cada Spoke (classe de resíduos coprimos)
 *   - Variância empírica entre Spokes
 *   - Comparação com o bound teórico de Barban-Davenport-Halberstam
 *   - Expoente de crescimento da variância máxima (o que queremos: ≤ 0.5)
 */

function sieve(limit) {
    const s = new Uint8Array(limit + 1);
    const primes = [];
    for (let i = 2; i <= limit; i++) {
        if (!s[i]) {
            primes.push(i);
            for (let j = i * i; j <= limit; j += i) s[j] = 1;
        }
    }
    return primes;
}

// Compute phi(n) for primorial
function phiPrimorial(basePrimes) {
    let phi = 1;
    for (const p of basePrimes) phi *= (p - 1);
    return phi;
}

function prodPrimorial(basePrimes) {
    let prod = 1;
    for (const p of basePrimes) prod *= p;
    return prod;
}

// Get coprime residues of primorial
function getCoprimeResidues(primorial, basePrimes) {
    const residues = [];
    for (let a = 1; a < primorial; a++) {
        let coprime = true;
        for (const p of basePrimes) {
            if (a % p === 0) { coprime = false; break; }
        }
        if (coprime) residues.push(a);
    }
    return residues;
}

// Count primes in arithmetic progression a mod q up to X
function countPrimesInAP(primes, q, a, X) {
    let count = 0;
    for (const p of primes) {
        if (p > X) break;
        if (p % q === a) count++;
    }
    return count;
}

// Main analysis
const LIMIT = 1e7;
const allPrimes = sieve(LIMIT);

console.log("=".repeat(100));
console.log("  VARIÂNCIA POR SPOKE DO PRIMORIAL — Teste Empírico do Vector B");
console.log("=".repeat(100));
console.log();

// Test for different primorials and domain sizes
const primorialBases = [
    [2, 3],           // P_2# = 6,    φ = 2
    [2, 3, 5],        // P_3# = 30,   φ = 8
    [2, 3, 5, 7],     // P_4# = 210,  φ = 48
    [2, 3, 5, 7, 11], // P_5# = 2310, φ = 480
    [2, 3, 5, 7, 11, 13], // P_6# = 30030, φ = 5760
];

const domains = [1e4, 5e4, 1e5, 5e5, 1e6, 5e6, 1e7];

// ============================================================
// PART 1: Variance per Spoke for each primorial at each domain
// ============================================================
console.log("─".repeat(100));
console.log("  PARTE 1: Variância Empírica por Spoke");
console.log("─".repeat(100));
console.log();

for (const bp of primorialBases) {
    const q = prodPrimorial(bp);
    const phi = phiPrimorial(bp);
    const residues = getCoprimeResidues(q, bp);
    
    console.log(`  Primorial ${q} (φ = ${phi}, ${bp.length} primos base: {${bp.join(",")}})`);
    console.log(`  ${"X".padStart(10)} | ${"π(X)".padStart(8)} | ${"Esperado/Spoke".padStart(14)} | ${"Var(empírica)".padStart(14)} | ${"σ/média".padStart(10)} | ${"MaxErr".padStart(10)} | ${"MaxErr/√X".padStart(12)} | ${"MaxErr/X^α".padStart(12)}`);
    console.log(`  ${"-".repeat(10)}-+-${"-".repeat(8)}-+-${"-".repeat(14)}-+-${"-".repeat(14)}-+-${"-".repeat(10)}-+-${"-".repeat(10)}-+-${"-".repeat(12)}-+-${"-".repeat(12)}`);
    
    const maxErrList = [];
    const domainList = [];
    
    for (const X of domains) {
        if (X > LIMIT) continue;
        
        // Count primes in each spoke
        const counts = [];
        for (const a of residues) {
            counts.push(countPrimesInAP(allPrimes, q, a, X));
        }
        
        // Primes that are factors of the primorial itself (handled separately)
        const totalPrimesInSpokes = counts.reduce((s, c) => s + c, 0);
        const totalPrimes = allPrimes.filter(p => p <= X).length;
        
        // Expected count per spoke (under equidistribution)
        const expected = totalPrimesInSpokes / phi;
        
        // Variance
        let variance = 0;
        let maxErr = 0;
        for (const c of counts) {
            const err = c - expected;
            variance += err * err;
            if (Math.abs(err) > maxErr) maxErr = Math.abs(err);
        }
        variance /= phi;
        
        const sigma = Math.sqrt(variance);
        const cv = sigma / expected;
        const maxErrOverSqrtX = maxErr / Math.sqrt(X);
        
        maxErrList.push(maxErr);
        domainList.push(X);
        
        // Find best-fit exponent α such that MaxErr ~ X^α
        let alpha = "—";
        if (maxErrList.length >= 2) {
            const i = maxErrList.length - 1;
            const j = i - 1;
            if (maxErrList[j] > 0 && maxErrList[i] > 0) {
                alpha = (Math.log(maxErrList[i]) - Math.log(maxErrList[j])) / 
                        (Math.log(domainList[i]) - Math.log(domainList[j]));
                alpha = alpha.toFixed(4);
            }
        }
        
        console.log(`  ${X.toExponential(0).padStart(10)} | ${totalPrimes.toString().padStart(8)} | ${expected.toFixed(2).padStart(14)} | ${variance.toFixed(2).padStart(14)} | ${cv.toFixed(4).padStart(10)} | ${maxErr.toFixed(1).padStart(10)} | ${maxErrOverSqrtX.toFixed(4).padStart(12)} | α=${alpha.toString().padStart(8)}`);
    }
    
    console.log();
}

// ============================================================
// PART 2: Compare primorial vs generic modulus
// ============================================================
console.log("─".repeat(100));
console.log("  PARTE 2: Primorial vs Módulo Genérico (Mesmo φ)");
console.log("─".repeat(100));
console.log();
console.log("  Se a estrutura tensorial do CRT produz variância mais apertada,");
console.log("  o primorial deve ter variância MENOR que um módulo genérico com o mesmo φ.");
console.log();

const X_test = 1e6;

// Primorial P_4# = 210, φ = 48
{
    const q_prim = 210;
    const bp = [2, 3, 5, 7];
    const phi_prim = 48;
    const residues_prim = getCoprimeResidues(q_prim, bp);
    
    // Generic modulus with similar φ: use q = 67 (prime, φ = 66 ≈ 48)
    // Actually let's use q = 53 (prime, φ = 52) for closer match
    // Or better: q = 97 (prime, φ = 96) — too big
    // Let's use several primes for comparison
    const genericModuli = [47, 53, 59, 67, 71];  // primes with φ = q-1 ≈ 48-70
    
    console.log(`  X = ${X_test.toExponential(0)}`);
    console.log();
    console.log(`  ${"Módulo q".padStart(12)} | ${"Tipo".padStart(12)} | ${"φ(q)".padStart(6)} | ${"Var(Spokes)".padStart(14)} | ${"MaxErr".padStart(10)} | ${"MaxErr/√X".padStart(12)} | ${"CV".padStart(8)}`);
    console.log(`  ${"-".repeat(12)}-+-${"-".repeat(12)}-+-${"-".repeat(6)}-+-${"-".repeat(14)}-+-${"-".repeat(10)}-+-${"-".repeat(12)}-+-${"-".repeat(8)}`);
    
    // Primorial
    {
        const counts = [];
        for (const a of residues_prim) {
            counts.push(countPrimesInAP(allPrimes, q_prim, a, X_test));
        }
        const total = counts.reduce((s, c) => s + c, 0);
        const exp = total / phi_prim;
        let variance = 0, maxErr = 0;
        for (const c of counts) {
            const err = c - exp;
            variance += err * err;
            maxErr = Math.max(maxErr, Math.abs(err));
        }
        variance /= phi_prim;
        const cv = Math.sqrt(variance) / exp;
        console.log(`  ${q_prim.toString().padStart(12)} | ${"PRIMORIAL".padStart(12)} | ${phi_prim.toString().padStart(6)} | ${variance.toFixed(2).padStart(14)} | ${maxErr.toFixed(1).padStart(10)} | ${(maxErr/Math.sqrt(X_test)).toFixed(4).padStart(12)} | ${cv.toFixed(4).padStart(8)}`);
    }
    
    // Generic primes
    for (const q of genericModuli) {
        const phi_q = q - 1;
        const counts = [];
        for (let a = 1; a < q; a++) {
            counts.push(countPrimesInAP(allPrimes, q, a, X_test));
        }
        const total = counts.reduce((s, c) => s + c, 0);
        const exp = total / phi_q;
        let variance = 0, maxErr = 0;
        for (const c of counts) {
            const err = c - exp;
            variance += err * err;
            maxErr = Math.max(maxErr, Math.abs(err));
        }
        variance /= phi_q;
        const cv = Math.sqrt(variance) / exp;
        console.log(`  ${q.toString().padStart(12)} | ${"PRIMO".padStart(12)} | ${phi_q.toString().padStart(6)} | ${variance.toFixed(2).padStart(14)} | ${maxErr.toFixed(1).padStart(10)} | ${(maxErr/Math.sqrt(X_test)).toFixed(4).padStart(12)} | ${cv.toFixed(4).padStart(8)}`);
    }
}

console.log();

// ============================================================
// PART 3: Exponent fitting — does MaxErr grow as X^α with α ≤ 0.5?
// ============================================================
console.log("─".repeat(100));
console.log("  PARTE 3: Ajuste do Expoente α (MaxErr ~ X^α)");
console.log("─".repeat(100));
console.log();
console.log("  RH exige: α ≤ 0.5");
console.log("  Vinogradov-Korobov garante: α < 1 (mas não dá valor preciso)");
console.log("  O CRT PROVA α ≤ 0.5? → É o que queremos descobrir.");
console.log();

for (const bp of primorialBases) {
    const q = prodPrimorial(bp);
    const phi = phiPrimorial(bp);
    const residues = getCoprimeResidues(q, bp);
    
    const points = [];
    for (const X of domains) {
        if (X > LIMIT) continue;
        
        const counts = [];
        for (const a of residues) {
            counts.push(countPrimesInAP(allPrimes, q, a, X));
        }
        const total = counts.reduce((s, c) => s + c, 0);
        const exp = total / phi;
        let maxErr = 0;
        for (const c of counts) {
            maxErr = Math.max(maxErr, Math.abs(c - exp));
        }
        if (maxErr > 0) points.push([Math.log(X), Math.log(maxErr)]);
    }
    
    // Linear regression on log-log: log(MaxErr) = α·log(X) + β
    if (points.length >= 3) {
        const n = points.length;
        let sx = 0, sy = 0, sxx = 0, sxy = 0;
        for (const [x, y] of points) {
            sx += x; sy += y; sxx += x * x; sxy += x * y;
        }
        const alpha = (n * sxy - sx * sy) / (n * sxx - sx * sx);
        const beta = (sy - alpha * sx) / n;
        
        // R² 
        const ybar = sy / n;
        let sstot = 0, ssres = 0;
        for (const [x, y] of points) {
            sstot += (y - ybar) * (y - ybar);
            ssres += (y - alpha * x - beta) * (y - alpha * x - beta);
        }
        const r2 = 1 - ssres / sstot;
        
        const verdict = alpha <= 0.52 ? "✅ Consistente com RH (α ≤ 0.5)" :
                        alpha <= 0.6  ? "⚠️ Marginal" : 
                                        "❌ Viola RH";
        
        console.log(`  P_${bp.length}# = ${q.toString().padStart(6)} (φ=${phi.toString().padStart(5)}): α = ${alpha.toFixed(4)} ± R²=${r2.toFixed(4)}  → ${verdict}`);
    }
}

console.log();
console.log("─".repeat(100));
console.log("  PARTE 4: Distribuição Individual dos Spokes (Histograma)");
console.log("─".repeat(100));
console.log();

// For P_4# = 210 at X = 10^7
{
    const bp = [2, 3, 5, 7];
    const q = 210;
    const phi = 48;
    const residues = getCoprimeResidues(q, bp);
    const X = 1e7;
    
    const counts = [];
    for (const a of residues) {
        counts.push(countPrimesInAP(allPrimes, q, a, X));
    }
    const total = counts.reduce((s, c) => s + c, 0);
    const expected = total / phi;
    
    // Compute errors and sort
    const errors = counts.map((c, i) => ({spoke: residues[i], count: c, err: c - expected, relErr: (c - expected)/expected}));
    errors.sort((a, b) => a.err - b.err);
    
    console.log(`  P_4# = 210 at X = ${X.toExponential(0)}, π(X) em spokes = ${total}, esperado/spoke = ${expected.toFixed(2)}`);
    console.log(`  √X = ${Math.sqrt(X).toFixed(0)}, esperado/spoke/√X = ${(expected/Math.sqrt(X)).toFixed(4)}`);
    console.log();
    
    // Show extremes
    console.log(`  5 Spokes com MENOS primos (deficit):`);
    for (let i = 0; i < 5; i++) {
        const e = errors[i];
        console.log(`    Spoke ${e.spoke.toString().padStart(3)}: ${e.count} primos, erro = ${e.err.toFixed(1)} (${(e.relErr*100).toFixed(2)}%), err/√X = ${(Math.abs(e.err)/Math.sqrt(X)).toFixed(4)}`);
    }
    console.log(`  5 Spokes com MAIS primos (excesso):`);
    for (let i = errors.length - 5; i < errors.length; i++) {
        const e = errors[i];
        console.log(`    Spoke ${e.spoke.toString().padStart(3)}: ${e.count} primos, erro = ${e.err.toFixed(1)} (${(e.relErr*100).toFixed(2)}%), err/√X = ${(Math.abs(e.err)/Math.sqrt(X)).toFixed(4)}`);
    }
    
    const maxAbsErr = Math.max(...errors.map(e => Math.abs(e.err)));
    console.log();
    console.log(`  MaxErr absoluto: ${maxAbsErr.toFixed(1)}`);
    console.log(`  MaxErr / √X:     ${(maxAbsErr / Math.sqrt(X)).toFixed(4)}`);
    console.log(`  MaxErr / X^0.5:  ${(maxAbsErr / Math.pow(X, 0.5)).toFixed(4)}`);
    console.log(`  MaxErr / X^0.52: ${(maxAbsErr / Math.pow(X, 0.52)).toFixed(4)}`);
    console.log(`  MaxErr / X^0.55: ${(maxAbsErr / Math.pow(X, 0.55)).toFixed(4)}`);
}

console.log();
console.log("=".repeat(100));
console.log("  CONCLUSÃO");
console.log("=".repeat(100));
console.log(`
  Se o expoente α medido for consistentemente ≤ 0.5 para todos os primoriais,
  isso é evidência empírica forte de que a rigidez combinatória do CRT
  realmente restringe a variância dos primos ao nível de RH.
  
  O passo seguinte seria provar FORMALMENTE que a factorização tensorial
  dos caracteres de Dirichlet sobre primoriais força α ≤ 0.5.
`);
