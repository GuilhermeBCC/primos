/**
 * exp03_c6_walsh_hadamard.js — Lab 22, Experimento 03
 * =====================================================
 * Derivação analítica de c₆ via decomposição de Walsh-Hadamard.
 *
 * Estratégia (análoga à c₅):
 * 1. Edge-transitivity: c₆ = p(p-1)/60 · c₄(Gamma)
 *    onde Gamma = N(0) ∩ N(1)
 *
 * 2. c₄(Gamma) = # de 4-cliques no subgrafo induzido por Gamma
 *    4 vértices x,y,z,w em Gamma satisfazem:
 *    - chi(x)=chi(x-1)=1  (x ∈ Gamma)
 *    - chi(y)=chi(y-1)=1
 *    - chi(z)=chi(z-1)=1
 *    - chi(w)=chi(w-1)=1
 *    - chi(x-y)=chi(x-z)=chi(x-w)=chi(y-z)=chi(y-w)=chi(z-w)=1
 *
 * 3. Total de fatores de caráter:
 *    - 4 vértices × 2 condições = 8 fatores (vértice + shift)
 *    - C(4,2) = 6 arestas = 6 fatores
 *    - Total: 14 fatores → 2^14 = 16384 subconjuntos
 *
 * 4. Cada subconjunto S ⊆ [14] contribui um termo T_S
 *    Agrupar por padrão de simetria → identificar termos não-polinomiais
 *
 * ESTE SCRIPT computa os 2^14 termos para primos pequenos
 * e identifica os padrões, como foi feito com 2^9 para c₅.
 *
 * Uso: node exp03_c6_walsh_hadamard.js
 */

function legendreSymbol(a, p) {
    a = ((a % p) + p) % p;
    if (a === 0) return 0;
    let result = 1;
    let base = a;
    let exp = (p - 1) / 2;
    base = base % p;
    while (exp > 0) {
        if (exp & 1) result = Number(BigInt(result) * BigInt(base) % BigInt(p));
        base = Number(BigInt(base) * BigInt(base) % BigInt(p));
        exp >>= 1;
    }
    return result === p - 1 ? -1 : result === 1 ? 1 : 0;
}

function run(p) {
    console.log(`\n${"=".repeat(72)}`);
    console.log(` Walsh-Hadamard decomposition for c₆(P_${p})`);
    console.log(`${"=".repeat(72)}`);
    
    // Precompute Legendre symbols
    const chi = new Int8Array(p);
    for (let x = 0; x < p; x++) chi[x] = legendreSymbol(x, p);
    
    // The 14 character factors for 4-vertex clique in Gamma = N(0) ∩ N(1):
    // Vertices: x, y, z, w (all ≠ 0, 1, and distinct)
    //
    // Factor  0: chi(x)      (x ∈ QR)
    // Factor  1: chi(x-1)    (x-1 ∈ QR, i.e. x neighbor of 1)
    // Factor  2: chi(y)
    // Factor  3: chi(y-1)
    // Factor  4: chi(z)
    // Factor  5: chi(z-1)
    // Factor  6: chi(w)
    // Factor  7: chi(w-1)
    // Factor  8: chi(x-y)    (edge xy)
    // Factor  9: chi(x-z)    (edge xz)
    // Factor 10: chi(x-w)    (edge xw)
    // Factor 11: chi(y-z)    (edge yz)
    // Factor 12: chi(y-w)    (edge yw)
    // Factor 13: chi(z-w)    (edge zw)
    
    // 2^14 = 16384 subsets
    const numSubsets = 1 << 14;
    const T = new Array(numSubsets).fill(0);
    
    // For small p, enumerate all distinct 4-tuples (x,y,z,w) with x,y,z,w ∉ {0,1}
    const vertices = [];
    for (let v = 2; v < p; v++) vertices.push(v);
    const n = vertices.length;
    
    let count = 0;
    
    for (let ix = 0; ix < n; ix++) {
        const x = vertices[ix];
        const f0 = chi[x];
        const f1 = chi[((x - 1) % p + p) % p];
        
        for (let iy = ix + 1; iy < n; iy++) {
            const y = vertices[iy];
            const f2 = chi[y];
            const f3 = chi[((y - 1) % p + p) % p];
            const f8 = chi[((x - y) % p + p) % p];
            
            for (let iz = iy + 1; iz < n; iz++) {
                const z = vertices[iz];
                const f4 = chi[z];
                const f5 = chi[((z - 1) % p + p) % p];
                const f9 = chi[((x - z) % p + p) % p];
                const f11 = chi[((y - z) % p + p) % p];
                
                for (let iw = iz + 1; iw < n; iw++) {
                    const w = vertices[iw];
                    const f6 = chi[w];
                    const f7 = chi[((w - 1) % p + p) % p];
                    const f10 = chi[((x - w) % p + p) % p];
                    const f12 = chi[((y - w) % p + p) % p];
                    const f13 = chi[((z - w) % p + p) % p];
                    
                    count++;
                    
                    // The 14 factor values
                    const factors = [f0, f1, f2, f3, f4, f5, f6, f7, f8, f9, f10, f11, f12, f13];
                    
                    // For each subset S, compute product of (1 + f_i) for i∈S
                    // The Walsh-Hadamard trick: 
                    // Product_{i=0}^{13} (1 + f_i) = Sum_{S} Prod_{i∈S} f_i
                    
                    // Accumulate contribution to each T_S
                    // We need: T_S = Sum_{(x,y,z,w)} Prod_{i∈S} factors[i]
                    
                    // For efficiency, compute using the NQR signature approach:
                    // signature = bitmask of which factors are -1
                    let sig = 0;
                    for (let i = 0; i < 14; i++) {
                        if (factors[i] === -1) sig |= (1 << i);
                        // if factors[i] === 0, this tuple contributes 0 to any subset containing i
                    }
                    
                    // Check if any factor is 0 (vertex or edge at 0)
                    let hasZero = false;
                    let zeroMask = 0;
                    for (let i = 0; i < 14; i++) {
                        if (factors[i] === 0) {
                            hasZero = true;
                            zeroMask |= (1 << i);
                        }
                    }
                    
                    if (!hasZero) {
                        // No zeros: contribution to T_S = (-1)^|S ∩ sig|
                        // Use fast Walsh-Hadamard: for each S, sign = parity of popcount(S & sig)
                        for (let S = 0; S < numSubsets; S++) {
                            const bits = S & sig;
                            // Popcount parity
                            let parity = 0;
                            let tmp = bits;
                            while (tmp) { parity ^= 1; tmp &= (tmp - 1); }
                            T[S] += (parity ? -1 : 1);
                        }
                    } else {
                        // Has zeros: contribution is 0 for any S that overlaps zeroMask
                        for (let S = 0; S < numSubsets; S++) {
                            if (S & zeroMask) continue; // zero contribution
                            const bits = S & sig;
                            let parity = 0;
                            let tmp = bits;
                            while (tmp) { parity ^= 1; tmp &= (tmp - 1); }
                            T[S] += (parity ? -1 : 1);
                        }
                    }
                }
            }
        }
        if (ix % 5 === 0) process.stdout.write(`  [${ix}/${n}]\r`);
    }
    
    // c₄(Gamma) * 2^14 = Sum of all T_S
    const c4_gamma_x16384 = T.reduce((a, b) => a + b, 0);
    const c4_gamma = c4_gamma_x16384 / (16384);
    
    console.log(`  4-tuples enumerated: ${count}`);
    console.log(`  Sum of all T_S: ${c4_gamma_x16384}`);
    console.log(`  c₄(Gamma) = ${c4_gamma}`);
    console.log(`  c₆ = p(p-1)/60 × c₄(Gamma) = ${p * (p-1) / 60 * c4_gamma}`);
    
    // Classify the T_S values
    const valMap = new Map();
    for (let S = 0; S < numSubsets; S++) {
        const key = T[S];
        if (!valMap.has(key)) valMap.set(key, []);
        valMap.get(key).push(S);
    }
    
    console.log(`\n  Distinct T_S values: ${valMap.size}`);
    console.log(`  ${"Value".padStart(12)} | ${"Count".padStart(6)} | Example subsets`);
    console.log(`  ${"-".repeat(50)}`);
    
    const sorted = [...valMap.entries()].sort((a, b) => b[1].length - a[1].length);
    for (const [val, subsets] of sorted.slice(0, 20)) {
        const examples = subsets.slice(0, 3).map(s => s.toString(2).padStart(14, '0')).join(', ');
        console.log(`  ${String(val).padStart(12)} | ${String(subsets.length).padStart(6)} | ${examples}`);
    }
    
    return { p, T, c4_gamma };
}

// Main
console.log("Lab 22 — exp03: Walsh-Hadamard decomposition of c₆");
console.log("14 character factors → 2^14 = 16384 subsets");
console.log();

// Small primes only (4-loop is O(p^4))
const results = [];
for (const p of [5, 13, 17, 29, 37, 41]) {
    results.push(run(p));
}

// Cross-tabulate T_S values across primes to find patterns
console.log("\n" + "=".repeat(72));
console.log(" PATTERN IDENTIFICATION (cross-prime analysis)");
console.log("=".repeat(72));
console.log();

// For each subset S, collect values across primes
const numSubsets = 1 << 14;
const patterns = new Map();

for (let S = 0; S < numSubsets; S++) {
    const key = results.map(r => r.T[S]).join(',');
    if (!patterns.has(key)) patterns.set(key, []);
    patterns.get(key).push(S);
}

console.log(`Total distinct patterns: ${patterns.size}`);
console.log();
console.log(`${"Pattern#".padStart(10)} | ${"Mult".padStart(5)} | Values across primes`);
console.log("-".repeat(72));

let patternIdx = 0;
const sortedPatterns = [...patterns.entries()].sort((a, b) => b[1].length - a[1].length);
for (const [key, subsets] of sortedPatterns.slice(0, 25)) {
    console.log(`${String(patternIdx).padStart(10)} | ${String(subsets.length).padStart(5)} | ${key}`);
    patternIdx++;
}
