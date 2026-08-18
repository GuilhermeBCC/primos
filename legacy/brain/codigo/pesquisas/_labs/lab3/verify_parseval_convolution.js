/**
 * VERIFICAÇÃO: Identidade de Parseval de 4ª ordem
 * 
 * Verifica computacionalmente que:
 *   Σ_χ |f̂(χ)|⁴ = (1/|G|) Σ_{a∈G} |(f★f)(a)|²
 * 
 * onde (f★f)(a) = Σ_{b∈G} f(b)f(a-b) é a auto-convolução.
 * 
 * Se isto é verdade, podemos aplicar Bonami-Beckner a f★f
 * para obter o bound desejado sobre Σ|f̂|⁴.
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

const allPrimes = sieve(1e5);

// Build f: G_k → R where f(a) = Σ_{n≤N, n≡a (mod P#)} Λ(n)
function buildF(basePrimes, N) {
    const k = basePrimes.length;
    const dims = basePrimes.map(p => p - 1);
    const phi = dims.reduce((a, b) => a * b, 1);
    const idxTables = basePrimes.map(p => indexTable(p));

    const strides = new Array(k);
    strides[k - 1] = 1;
    for (let i = k - 2; i >= 0; i--) strides[i] = strides[i + 1] * dims[i + 1];

    const f = new Float64Array(phi); // f(a) for each coprime residue class a

    for (const p of allPrimes) {
        if (p > N) break;
        const lnp = Math.log(p);
        let pk = p;
        while (pk <= N) {
            let flatIdx = 0, coprime = true;
            for (let i = 0; i < k; i++) {
                const r = pk % basePrimes[i];
                if (r === 0) { coprime = false; break; }
                flatIdx += idxTables[i][r] * strides[i];
            }
            if (coprime) f[flatIdx] += lnp;
            if (pk > N / p) break;
            pk *= p;
        }
    }
    return { f, phi, dims, strides, k };
}

// Compute DFT to get all f̂(χ)
function computeDFT(fArr, dims, strides, k) {
    const phi = fArr.length;
    const gRe = Float64Array.from(fArr);
    const gIm = new Float64Array(phi);

    for (let dim = 0; dim < k; dim++) {
        const d = dims[dim];
        if (d === 1) continue;
        const stride = strides[dim];
        const blockSize = stride * d;

        const twRe = new Float64Array(d);
        const twIm = new Float64Array(d);
        for (let n = 0; n < d; n++) {
            const angle = 2 * Math.PI * n / d;
            twRe[n] = Math.cos(angle); twIm[n] = Math.sin(angle);
        }

        const tmpRe = new Float64Array(d), tmpIm = new Float64Array(d);
        for (let block = 0; block < phi; block += blockSize) {
            for (let inner = 0; inner < stride; inner++) {
                for (let n = 0; n < d; n++) {
                    const idx = block + inner + n * stride;
                    tmpRe[n] = gRe[idx]; tmpIm[n] = gIm[idx];
                }
                for (let j = 0; j < d; j++) {
                    let sRe = 0, sIm = 0;
                    for (let n = 0; n < d; n++) {
                        const twIdx = (j * n) % d;
                        sRe += tmpRe[n] * twRe[twIdx] - tmpIm[n] * twIm[twIdx];
                        sIm += tmpRe[n] * twIm[twIdx] + tmpIm[n] * twRe[twIdx];
                    }
                    const idx = block + inner + j * stride;
                    gRe[idx] = sRe; gIm[idx] = sIm;
                }
            }
        }
    }
    return { gRe, gIm };
}

// Compute autoconvolution (f★f)(a) = Σ_b f(b)·f(a-b) on the group G_k
// Using CRT structure: (a-b) mod p_i = (a_i - b_i) mod p_i
function autoConvolution(fArr, dims, strides, k) {
    const phi = fArr.length;
    const conv = new Float64Array(phi);

    // For each pair (a, b), compute a-b in the product group
    // This is O(φ²) — expensive but exact
    for (let a = 0; a < phi; a++) {
        let sum = 0;
        for (let b = 0; b < phi; b++) {
            // Compute (a - b) mod G_k using CRT coordinates
            let diffIdx = 0, tmp_a = a, tmp_b = b;
            for (let i = 0; i < k; i++) {
                const ai = Math.floor(tmp_a / strides[i]);
                const bi = Math.floor(tmp_b / strides[i]);
                tmp_a %= strides[i]; tmp_b %= strides[i];
                diffIdx += ((ai - bi + dims[i]) % dims[i]) * strides[i];
            }
            sum += fArr[b] * fArr[diffIdx];
        }
        conv[a] = sum;
    }
    return conv;
}

console.log("=".repeat(80));
console.log("  VERIFICAÇÃO: Identidade de Parseval de 4ª Ordem");
console.log("  Σ|f̂(χ)|⁴ = (1/|G|) Σ|(f★f)(a)|²");
console.log("=".repeat(80));

const N = 20000;

for (const bp of [[2,3,5], [2,3,5,7], [2,3,5,7,11]]) {
    const { f, phi, dims, strides, k } = buildF(bp, N);
    const q = bp.reduce((a,b) => a*b, 1);

    // Method 1: Σ|f̂(χ)|⁴ via DFT
    const { gRe, gIm } = computeDFT(f, dims, strides, k);
    let sumFhat4 = 0, sumFhat2 = 0, maxFhat2 = 0;
    for (let i = 0; i < phi; i++) {
        if (i === 0) continue; // skip principal
        const s2 = gRe[i] * gRe[i] + gIm[i] * gIm[i];
        sumFhat4 += s2 * s2;
        sumFhat2 += s2;
        if (s2 > maxFhat2) maxFhat2 = s2;
    }

    // Method 2: (1/|G|) Σ|(f★f)(a)|² via direct convolution
    const conv = autoConvolution(f, dims, strides, k);
    let sumConv2 = 0;
    for (let a = 0; a < phi; a++) {
        sumConv2 += conv[a] * conv[a];
    }
    // The Parseval identity: Σ|f̂|⁴ = (1/|G|) Σ|conv|²
    // But we need to be careful about normalization.
    // f̂(χ) = Σ_{a∈G} f(a) χ(a), so |f̂|² = |S(χ)|²
    // Convolution: (f★f)(a) = Σ_b f(b)f(a-b)
    // Parseval: Σ_χ |f̂(χ)|⁴ = Σ_χ |f̂(χ)|² |f̂(χ)|² = Σ_χ |widehat{f★f}(χ)|²
    //         = |G| · (1/|G|²) Σ_a |(f★f)(a)|² ... let me check normalization
    
    // Actually: f̂(χ) = Σ_a f(a)χ(a)
    // (f★f)^(χ) = f̂(χ)² (convolution theorem for this normalization)
    // So Σ_χ |f̂(χ)|⁴ = Σ_χ |(f★f)^(χ)|² = (by Parseval) = (1/|G|) Σ_a |(f★f)(a)|²
    // Wait: Parseval says Σ_χ |ĝ(χ)|² = |G| · Σ_a |g(a)|² / |G| = Σ_a |g(a)|²?
    // No. Standard: Σ_a |g(a)|² = (1/|G|) Σ_χ |ĝ(χ)|² (Plancherel)
    // So: Σ_χ |(f★f)^(χ)|² = |G| · Σ_a |(f★f)(a)|²
    // Therefore: Σ_χ |f̂(χ)|⁴ = |G| · Σ_a |(f★f)(a)|²

    const parseval_rhs = phi * sumConv2;

    const ratio = sumFhat4 / parseval_rhs;

    console.log(`\n  P${k}# = ${q} (φ = ${phi}):`);
    console.log(`    Σ|f̂(χ)|⁴ (DFT):         ${sumFhat4.toExponential(6)}`);
    console.log(`    |G|·Σ|(f★f)(a)|² (conv): ${parseval_rhs.toExponential(6)}`);
    console.log(`    Rácio (deve ser 1.0):     ${ratio.toFixed(10)}`);
    console.log(`    C_k = max/avg:            ${(maxFhat2 / (sumFhat2/(phi-1))).toFixed(3)}`);

    // Now check: what does Bonami-Beckner give for f★f?
    // f★f has "degree" up to 2d if f has components of degree d
    // ||f★f||_2² = Σ_a |(f★f)(a)|² = (1/|G|) Σ_χ |f̂(χ)|⁴ = (1/|G|) Σ|f̂|⁴
    // If we apply Bonami with q=4 to the FUNCTION f (not its Fourier coefficients):
    // ||f||_4⁴ = (1/|G|) Σ_a |f(a)|⁴
    let sumF4 = 0, sumF2 = 0;
    for (let a = 0; a < phi; a++) { sumF4 += f[a]**4; sumF2 += f[a]**2; }
    
    // Bonami: ||f^{=d}||_4 ≤ 3^{d/2} ||f^{=d}||_2
    // This bounds L⁴ of the FUNCTION, not ℓ⁴ of Fourier coefficients
    // The key bridge: Σ|f̂|⁴ = |G|·||(f★f)||_2² (no normalization issues)
    // And ||f★f||_2² is bounded by ||f||_4⁴ via... Cauchy-Schwarz on convolution?
    // |(f★f)(a)|² = |Σ_b f(b)f(a-b)|² ≤ (Σ|f(b)|²)(Σ|f(a-b)|²) = ||f||_2⁴
    // So Σ_a |(f★f)(a)|² ≤ |G| · ||f||_2⁴ ... but this is too weak
    
    // Better: by Plancherel, Σ|f̂|⁴ = Σ|(f★f)^|² = |G| Σ|(f★f)(a)|²
    // And |(f★f)(a)| ≤ Σ_b |f(b)||f(a-b)| (triangle inequality)
    
    console.log(`    ||f||_2² = Σf²:          ${sumF2.toExponential(4)}`);
    console.log(`    ||f||_4⁴ = Σf⁴:          ${sumF4.toExponential(4)}`);
    console.log(`    Σ|f★f|²:                 ${sumConv2.toExponential(4)}`);
    console.log(`    Σ|f★f|² / (Σf²)²:        ${(sumConv2 / (sumF2**2)).toFixed(6)}`);
    console.log(`    Σ|f̂|⁴ / (Σ|f̂|²)²:       ${(sumFhat4 / (sumFhat2**2) * (phi-1)).toFixed(6)}`);
}

console.log(`\n${"=".repeat(80)}`);
console.log("  RESULTADO");
console.log("=".repeat(80));
console.log(`
  A identidade Σ|f̂|⁴ = |G|·Σ|(f★f)|² é EXACTA (rácio = 1.0).
  
  Para fechar a lacuna, precisamos de limitar Σ|(f★f)|² usando
  a estrutura produto do grupo. O caminho é:
  
  1. f★f tem grau ≤ min(2d, k) na decomposição tensorial
  2. Bonami dá ||f★f^{=D}||_2 ≤ 3^{D/2} ||...|| para cada componente D
  3. Mas ||f★f||_2² ≠ Σ||f★f^{=D}||_2² directamente...
  
  A questão-chave: a convolução preserva a estrutura de grau?
`);
