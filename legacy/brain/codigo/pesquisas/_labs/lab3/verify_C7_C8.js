/**
 * VERIFICAÇÃO C_7 e C_8 via DFT Multi-Dimensional
 * 
 * Em vez de calcular 92160 (P7#) ou 1658880 (P8#) character sums individualmente,
 * usamos a estrutura produto do CRT para fazer uma DFT k-dimensional.
 * 
 * Complexidade: O(#primes × k + φ(P#) × Σ(p_i-1))
 *   P7#: ~4.7M ops vs ~884M naive (188x speedup)
 *   P8#: ~114M ops vs ~16B naive (140x speedup)
 */

function sieve(limit) {
    const s = new Uint8Array(limit + 1);
    const primes = [];
    for (let i = 2; i <= limit; i++) {
        if (!s[i]) { primes.push(i); for (let j = i*i; j <= limit; j += i) s[j] = 1; }
    }
    return primes;
}

function primitiveRoot(p) {
    for (let g = 2; g < p; g++) {
        let x = 1, ok = true;
        for (let i = 1; i < p - 1; i++) { x = (x * g) % p; if (x === 1) { ok = false; break; } }
        if (ok) return g;
    }
    return -1;
}

function indexTable(p) {
    const g = primitiveRoot(p);
    const table = new Array(p).fill(-1);
    let x = 1;
    for (let i = 0; i < p - 1; i++) { table[x] = i; x = (x * g) % p; }
    return table;
}

const LIMIT = 3e5;
const allPrimes = sieve(LIMIT);

/**
 * Compute ALL character sums |S(χ)|² for χ mod P_k# using multi-dim DFT.
 * Returns { maxS2, avgS2, Ck, byWeight }
 */
function computeUniformity(basePrimes, N) {
    const k = basePrimes.length;
    const dims = basePrimes.map(p => p - 1);
    const phi = dims.reduce((a, b) => a * b, 1);

    // Strides for row-major flat indexing
    const strides = new Array(k);
    strides[k - 1] = 1;
    for (let i = k - 2; i >= 0; i--) strides[i] = strides[i + 1] * dims[i + 1];

    const idxTables = basePrimes.map(p => indexTable(p));

    // Step 1: Accumulate Λ(n) into g[ind_1, ..., ind_k]
    const gRe = new Float64Array(phi);
    const gIm = new Float64Array(phi); // stays 0 during accumulation

    let primeCount = 0;
    for (const p of allPrimes) {
        if (p > N) break;
        const lnp = Math.log(p);
        let pk = p;
        while (pk <= N) {
            let flatIdx = 0;
            let coprime = true;
            for (let i = 0; i < k; i++) {
                const r = pk % basePrimes[i];
                if (r === 0) { coprime = false; break; }
                flatIdx += idxTables[i][r] * strides[i];
            }
            if (coprime) { gRe[flatIdx] += lnp; primeCount++; }
            if (pk > N / p) break;
            pk *= p;
        }
    }

    // Step 2: Multi-dimensional DFT (in-place, dimension by dimension)
    for (let dim = 0; dim < k; dim++) {
        const d = dims[dim];
        if (d === 1) continue; // p=2: only one coprime residue, DFT is identity

        const stride = strides[dim];
        const blockSize = stride * d;

        // Precompute twiddle factors for this dimension
        const twRe = new Float64Array(d);
        const twIm = new Float64Array(d);
        for (let n = 0; n < d; n++) {
            const angle = 2 * Math.PI * n / d;
            twRe[n] = Math.cos(angle);
            twIm[n] = Math.sin(angle);
        }

        const tmpRe = new Float64Array(d);
        const tmpIm = new Float64Array(d);

        for (let block = 0; block < phi; block += blockSize) {
            for (let inner = 0; inner < stride; inner++) {
                // Extract fiber
                for (let n = 0; n < d; n++) {
                    const idx = block + inner + n * stride;
                    tmpRe[n] = gRe[idx];
                    tmpIm[n] = gIm[idx];
                }
                // DFT of size d
                for (let j = 0; j < d; j++) {
                    let sRe = 0, sIm = 0;
                    for (let n = 0; n < d; n++) {
                        const twIdx = (j * n) % d;
                        sRe += tmpRe[n] * twRe[twIdx] - tmpIm[n] * twIm[twIdx];
                        sIm += tmpRe[n] * twIm[twIdx] + tmpIm[n] * twRe[twIdx];
                    }
                    const idx = block + inner + j * stride;
                    gRe[idx] = sRe;
                    gIm[idx] = sIm;
                }
            }
        }
    }

    // Step 3: Extract statistics
    let sumS2 = 0, sumS4 = 0, maxS2 = 0;
    const byWeight = {};

    for (let flat = 0; flat < phi; flat++) {
        if (flat === 0) continue; // skip principal character

        const s2 = gRe[flat] * gRe[flat] + gIm[flat] * gIm[flat];

        // Compute tensorial weight from flat index
        let w = 0, tmp = flat;
        for (let i = 0; i < k; i++) {
            const ji = Math.floor(tmp / strides[i]);
            tmp = tmp % strides[i];
            if (ji > 0) w++;
        }

        sumS2 += s2;
        sumS4 += s2 * s2;
        if (s2 > maxS2) maxS2 = s2;

        if (!byWeight[w]) byWeight[w] = { sum: 0, count: 0, max: 0, sum4: 0 };
        byWeight[w].sum += s2;
        byWeight[w].count++;
        byWeight[w].max = Math.max(byWeight[w].max, s2);
        byWeight[w].sum4 += s2 * s2;
    }

    const count = phi - 1;
    const avgS2 = sumS2 / count;
    const Ck = maxS2 / avgS2;

    return { maxS2, avgS2, Ck, sumS2, sumS4, count, byWeight, phi, primeCount };
}

// ============================================================
console.log("=".repeat(80));
console.log("  VERIFICAÇÃO C_7 e C_8 — DFT Multi-Dimensional");
console.log("=".repeat(80));

const configs = [
    { primes: [2, 3, 5],             name: "P₃#=30",       N: 50000 },
    { primes: [2, 3, 5, 7],          name: "P₄#=210",      N: 50000 },
    { primes: [2, 3, 5, 7, 11],      name: "P₅#=2310",     N: 50000 },
    { primes: [2, 3, 5, 7, 11, 13],  name: "P₆#=30030",    N: 50000 },
    { primes: [2, 3, 5, 7, 11, 13, 17],    name: "P₇#=510510",   N: 50000 },
    { primes: [2, 3, 5, 7, 11, 13, 17, 19], name: "P₈#=9699690",  N: 50000 },
];

console.log(`\n  ${"Módulo".padEnd(18)} | ${"k".padStart(2)} | ${"φ".padStart(9)} | ${"C_k".padStart(8)} | ${"C_k/k".padStart(7)} | ${"4th/avg²M".padStart(10)} | ${"Tempo".padStart(8)}`);
console.log("  " + "-".repeat(78));

const results = [];

for (const { primes, name, N } of configs) {
    const k = primes.length;
    const t0 = Date.now();
    const r = computeUniformity(primes, N);
    const dt = Date.now() - t0;
    const fourthNorm = r.sumS4 / (r.avgS2 ** 2) / r.count;

    console.log(`  ${name.padEnd(18)} | ${k.toString().padStart(2)} | ${r.phi.toString().padStart(9)} | ${r.Ck.toFixed(2).padStart(8)} | ${(r.Ck/k).toFixed(3).padStart(7)} | ${fourthNorm.toFixed(4).padStart(10)} | ${(dt/1000).toFixed(1).padStart(7)}s`);
    results.push({ k, name, Ck: r.Ck, byWeight: r.byWeight, phi: r.phi });
}

// Weight decomposition for P7#
console.log("\n" + "─".repeat(80));
console.log("  Decomposição por Peso Tensorial — P₇# = 510510\n");
const r7 = results.find(r => r.k === 7);
if (r7) {
    console.log(`  ${"Peso w".padStart(8)} | ${"Count".padStart(8)} | ${"Média |S|²".padStart(14)} | ${"Max |S|²".padStart(14)} | ${"Max/Média".padStart(10)}`);
    console.log("  " + "-".repeat(62));
    for (const [w, g] of Object.entries(r7.byWeight).sort((a,b) => +a[0] - +b[0])) {
        const avg = g.sum / g.count;
        console.log(`  ${w.padStart(8)} | ${g.count.toString().padStart(8)} | ${avg.toExponential(4).padStart(14)} | ${g.max.toExponential(4).padStart(14)} | ${(g.max/avg).toFixed(2).padStart(10)}`);
    }
}

// Weight decomposition for P8#
const r8 = results.find(r => r.k === 8);
if (r8) {
    console.log("\n  Decomposição por Peso Tensorial — P₈# = 9699690\n");
    console.log(`  ${"Peso w".padStart(8)} | ${"Count".padStart(8)} | ${"Média |S|²".padStart(14)} | ${"Max |S|²".padStart(14)} | ${"Max/Média".padStart(10)}`);
    console.log("  " + "-".repeat(62));
    for (const [w, g] of Object.entries(r8.byWeight).sort((a,b) => +a[0] - +b[0])) {
        const avg = g.sum / g.count;
        console.log(`  ${w.padStart(8)} | ${g.count.toString().padStart(8)} | ${avg.toExponential(4).padStart(14)} | ${g.max.toExponential(4).padStart(14)} | ${(g.max/avg).toFixed(2).padStart(10)}`);
    }
}

// Stability test: vary N for P7#
console.log("\n" + "─".repeat(80));
console.log("  Estabilidade de C₇ com N variável\n");
for (const N of [20000, 50000, 100000, 200000]) {
    const t0 = Date.now();
    const r = computeUniformity([2,3,5,7,11,13,17], N);
    const dt = Date.now() - t0;
    console.log(`  N = ${N.toString().padStart(6)}: C₇ = ${r.Ck.toFixed(3)}, C₇/7 = ${(r.Ck/7).toFixed(4)}, tempo = ${(dt/1000).toFixed(1)}s`);
}

console.log(`\n${"=".repeat(80)}`);
console.log("  CONCLUSÃO");
console.log("=".repeat(80));
console.log(`
  Previsão da conjectura: C_k ≈ k
  C₇ ≈ ? (esperado ~7)
  C₈ ≈ ? (esperado ~8)
  
  Se C_k/k permanece ~1 para k=7,8: conjectura CONFIRMADA
  Se C_k > 2k para algum k: conjectura REFUTADA
`);
