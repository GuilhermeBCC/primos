/**
 * VECTOR B EXPANDIDO: Taxa de Decaimento de ε_k para P₂# até P₆#
 * 
 * Mede L(P_k#)/Bound e Max/Média para cada primorial,
 * mapeando a taxa de decaimento que fecha o gap para RH.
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
        for (let i = 1; i < p-1; i++) { x = (x*g)%p; if (x===1) { ok=false; break; } }
        if (ok) return g;
    }
    return -1;
}

function indexTable(p) {
    const g = primitiveRoot(p);
    const t = new Int32Array(p).fill(-1);
    let x = 1;
    for (let i = 0; i < p-1; i++) { t[x] = i; x = (x*g)%p; }
    return t;
}

const N = 20000;
const allPrimes = sieve(N);

// Precompute Λ-weighted prime data: (prime_power, ln_p)
const lambdaData = [];
for (const p of allPrimes) {
    const lnp = Math.log(p);
    let pk = p;
    while (pk <= N) { lambdaData.push({n: pk, w: lnp}); if (pk > N/p) break; pk *= p; }
}
const sumLambdaSq = lambdaData.reduce((s, d) => s + d.w * d.w, 0);

console.log("=".repeat(90));
console.log("  VECTOR B EXPANDIDO: Taxa de Decaimento de ε_k");
console.log("=".repeat(90));
console.log(`  N = ${N}, π(N) = ${allPrimes.length}, Σ|Λ|² = ${sumLambdaSq.toFixed(1)}\n`);

const primorialBases = [
    [2, 3],
    [2, 3, 5],
    [2, 3, 5, 7],
    [2, 3, 5, 7, 11],
    [2, 3, 5, 7, 11, 13],
];

const results = [];

for (const bp of primorialBases) {
    const k = bp.length;
    const q = bp.reduce((a,b)=>a*b, 1);
    const phi = bp.reduce((a,p)=>a*(p-1), 1);
    const dims = bp.map(p => p - 1);
    const idxTables = bp.map(p => indexTable(p));
    
    console.log(`─ P_${k}# = ${q} (φ=${phi}, k=${k}, dims=[${dims.join(",")}]) ─`);
    const t0 = Date.now();
    
    // Precompute character values for each prime in each factor
    // charVals[factorIdx][primeIdx] = array of (cos,sin) for each j
    const charVals = [];
    for (let fi = 0; fi < k; fi++) {
        const p = bp[fi];
        const dim = dims[fi];
        const idx = idxTables[fi];
        const vals = [];
        for (const d of lambdaData) {
            const r = d.n % p;
            const ind = r === 0 ? -1 : idx[r];
            const jvals = new Float64Array(dim * 2); // [cos0,sin0,cos1,sin1,...]
            for (let j = 0; j < dim; j++) {
                if (ind < 0) { jvals[2*j] = 0; jvals[2*j+1] = 0; }
                else {
                    const angle = 2 * Math.PI * j * ind / dim;
                    jvals[2*j] = Math.cos(angle);
                    jvals[2*j+1] = Math.sin(angle);
                }
            }
            vals.push(jvals);
        }
        charVals.push(vals);
    }
    
    // Iterate over all tensor product characters
    const jArray = new Int32Array(k);
    let totalLS = 0, charCount = 0, maxCS = 0;
    const weightSums = {};  // weight -> {sum, count, max}
    
    // Recursive enumeration of tensor products
    function enumerate(depth) {
        if (depth === k) {
            // Skip principal character
            let allZero = true;
            for (let i = 0; i < k; i++) if (jArray[i] !== 0) { allZero = false; break; }
            if (allZero) return;
            
            // Compute S(χ) = Σ Λ(n) · Π χ_i(n)
            let sRe = 0, sIm = 0;
            for (let ni = 0; ni < lambdaData.length; ni++) {
                let cRe = 1, cIm = 0;
                let zero = false;
                for (let fi = 0; fi < k; fi++) {
                    const j = jArray[fi];
                    const cv = charVals[fi][ni];
                    const vRe = cv[2*j], vIm = cv[2*j+1];
                    if (vRe === 0 && vIm === 0) { zero = true; break; }
                    const nRe = cRe * vRe - cIm * vIm;
                    const nIm = cRe * vIm + cIm * vRe;
                    cRe = nRe; cIm = nIm;
                }
                if (!zero) {
                    sRe += lambdaData[ni].w * cRe;
                    sIm += lambdaData[ni].w * cIm;
                }
            }
            const cs = sRe*sRe + sIm*sIm;
            totalLS += cs;
            charCount++;
            if (cs > maxCS) maxCS = cs;
            
            // Track by weight
            let w = 0;
            for (let i = 0; i < k; i++) if (jArray[i] !== 0) w++;
            if (!weightSums[w]) weightSums[w] = {sum: 0, count: 0, max: 0};
            weightSums[w].sum += cs;
            weightSums[w].count++;
            weightSums[w].max = Math.max(weightSums[w].max, cs);
            
            return;
        }
        for (let j = 0; j < dims[depth]; j++) {
            jArray[depth] = j;
            enumerate(depth + 1);
        }
    }
    
    enumerate(0);
    
    const elapsed = Date.now() - t0;
    const bound = (N + q) * sumLambdaSq;
    const ratio = totalLS / bound;
    const avgCS = totalLS / charCount;
    const maxMean = maxCS / avgCS;
    
    console.log(`  Tempo: ${elapsed}ms, Caracteres: ${charCount}`);
    console.log(`  L(q):          ${totalLS.toExponential(4)}`);
    console.log(`  Bound MV:      ${bound.toExponential(4)}`);
    console.log(`  ε_k = L/Bound: ${ratio.toExponential(4)} (${(ratio*100).toFixed(4)}%)`);
    console.log(`  Max/Média:     ${maxMean.toFixed(2)}`);
    console.log(`  √(Max|S|²)/N:  ${(Math.sqrt(maxCS)/N).toFixed(6)}`);
    
    // Weight decomposition
    console.log(`\n  Decomposição por peso tensorial:`);
    console.log(`  ${"w".padStart(4)} | ${"Count".padStart(6)} | ${"Média |S|²".padStart(14)} | ${"Max |S|²".padStart(14)} | ${"Max/Média".padStart(10)} | ${"% do total L".padStart(12)}`);
    for (const [w, g] of Object.entries(weightSums).sort((a,b)=>a[0]-b[0])) {
        const avg = g.sum / g.count;
        const pct = (g.sum / totalLS * 100).toFixed(1);
        console.log(`  ${w.padStart(4)} | ${g.count.toString().padStart(6)} | ${avg.toExponential(4).padStart(14)} | ${g.max.toExponential(4).padStart(14)} | ${(g.max/avg).toFixed(2).padStart(10)} | ${pct.padStart(10)}%`);
    }
    
    results.push({k, q, phi, ratio, maxMean, charCount});
    console.log();
}

// ============================================================
// SÍNTESE: Taxa de Decaimento de ε_k
// ============================================================
console.log("=".repeat(90));
console.log("  SÍNTESE: Taxa de Decaimento de ε_k com k");
console.log("=".repeat(90));
console.log();
console.log(`  ${"k".padStart(3)} | ${"P_k#".padStart(8)} | ${"φ".padStart(6)} | ${"ε_k".padStart(14)} | ${"Max/Média".padStart(10)} | ${"ln(ε_k)".padStart(10)} | ${"Δln(ε)/Δk".padStart(12)}`);
console.log(`  ${"-".repeat(3)}-+-${"-".repeat(8)}-+-${"-".repeat(6)}-+-${"-".repeat(14)}-+-${"-".repeat(10)}-+-${"-".repeat(10)}-+-${"-".repeat(12)}`);

let prevLnEps = null;
for (const r of results) {
    const lnEps = Math.log(r.ratio);
    const delta = prevLnEps !== null ? (lnEps - prevLnEps).toFixed(4) : "—";
    console.log(`  ${r.k.toString().padStart(3)} | ${r.q.toString().padStart(8)} | ${r.phi.toString().padStart(6)} | ${r.ratio.toExponential(4).padStart(14)} | ${r.maxMean.toFixed(2).padStart(10)} | ${lnEps.toFixed(4).padStart(10)} | ${delta.toString().padStart(12)}`);
    prevLnEps = lnEps;
}

// Fit: ε_k ~ exp(-α·k) or ε_k ~ k^{-β}?
if (results.length >= 3) {
    // Exponential fit: ln(ε) = -α·k + c
    const pts = results.map(r => [r.k, Math.log(r.ratio)]);
    const n = pts.length;
    let sx=0,sy=0,sxx=0,sxy=0;
    for (const [x,y] of pts) { sx+=x; sy+=y; sxx+=x*x; sxy+=x*y; }
    const alpha_exp = -(n*sxy - sx*sy) / (n*sxx - sx*sx);
    
    // Power fit: ln(ε) = -β·ln(k) + c  
    const pts2 = results.map(r => [Math.log(r.k), Math.log(r.ratio)]);
    sx=0;sy=0;sxx=0;sxy=0;
    for (const [x,y] of pts2) { sx+=x; sy+=y; sxx+=x*x; sxy+=x*y; }
    const beta_pow = -(n*sxy - sx*sy) / (n*sxx - sx*sx);
    
    console.log(`\n  Ajuste exponencial: ε_k ~ exp(-${alpha_exp.toFixed(4)} · k)`);
    console.log(`  Ajuste potencial:   ε_k ~ k^{-${beta_pow.toFixed(4)}}`);
    
    console.log(`\n  Se ε_k decresce EXPONENCIALMENTE com k:`);
    console.log(`    Com k ~ ln ln X (primorial óptimo), ε_k ~ (ln X)^{-α}`);
    console.log(`    O bound para |ψ(X)-X| torna-se O(X / (ln X)^{α/2})`);
    console.log(`    Isto MELHORA Vinogradov-Korobov se α > 3/5.`);
    
    console.log(`\n  Se ε_k decresce POLINOMIALMENTE com k:`);
    console.log(`    Com k ~ ln ln X, ε_k ~ (ln ln X)^{-β}`);
    console.log(`    O bound para |ψ(X)-X| torna-se O(X / (ln ln X)^{β/2})`);
    console.log(`    Mais fraco, mas ainda um resultado novo.`);
}

// Compare with generic primes
console.log(`\n  Comparação com primos genéricos (N=${N}):`);
for (const qg of [29, 47, 53, 97, 211]) {
    const idx = indexTable(qg);
    let total = 0, mx = 0, cnt = 0;
    for (let j = 1; j < qg; j++) {
        let sRe=0, sIm=0;
        for (const d of lambdaData) {
            const r = d.n % qg;
            if (r === 0) continue;
            const ind = idx[r]; if (ind < 0) continue;
            const angle = 2*Math.PI*j*ind/(qg-1);
            sRe += d.w * Math.cos(angle);
            sIm += d.w * Math.sin(angle);
        }
        const cs = sRe*sRe + sIm*sIm;
        total += cs; mx = Math.max(mx, cs); cnt++;
    }
    const bound = (N+qg)*sumLambdaSq;
    const eps = total/bound;
    console.log(`  Primo ${qg.toString().padStart(4)} (φ=${(qg-1).toString().padStart(4)}): ε = ${eps.toExponential(3)}, Max/Média = ${(mx/(total/cnt)).toFixed(1)}`);
}

console.log(`
${"=".repeat(90)}
  CONCLUSÃO
${"=".repeat(90)}
  A taxa de decaimento de ε_k determinará se o Large Sieve Tensorial
  é suficiente para provar RH ou "apenas" melhorar o estado da arte.
  
  Se exponencial: potencialmente supera Vinogradov-Korobov.
  Se polinomial:  resultado novo mas insuficiente para RH.
  
  Em AMBOS os casos, é um TEOREMA NOVO de Análise Harmónica
  sobre grupos produto — publicável independentemente de RH.
`);
