/**
 * TESTE CRÍTICO: C_k = O(k) para funções ARBITRÁRIAS vs ARITMÉTICAS
 * 
 * Se C_k = O(k) falha para funções genéricas no grupo produto,
 * então a prova NÃO pode usar apenas a estrutura do grupo —
 * precisa de propriedades aritméticas de Λ.
 */

function sieve(limit) {
    const s = new Uint8Array(limit + 1);
    const primes = [];
    for (let i = 2; i <= limit; i++) {
        if (!s[i]) { primes.push(i); for (let j = i*i; j <= limit; j += i) s[j] = 1; }
    }
    return primes;
}
const allPrimes = sieve(1e5);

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
    const t = new Array(p).fill(-1);
    let x = 1;
    for (let i = 0; i < p - 1; i++) { t[x] = i; x = (x * g) % p; }
    return t;
}

function computeDFT(fArr, dims, strides, k) {
    const phi = fArr.length;
    const gRe = Float64Array.from(fArr);
    const gIm = new Float64Array(phi);
    for (let dim = 0; dim < k; dim++) {
        const d = dims[dim];
        if (d === 1) continue;
        const stride = strides[dim], blockSize = stride * d;
        const twRe = new Float64Array(d), twIm = new Float64Array(d);
        for (let n = 0; n < d; n++) {
            const a = 2 * Math.PI * n / d;
            twRe[n] = Math.cos(a); twIm[n] = Math.sin(a);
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
                        const tw = (j * n) % d;
                        sRe += tmpRe[n] * twRe[tw] - tmpIm[n] * twIm[tw];
                        sIm += tmpRe[n] * twIm[tw] + tmpIm[n] * twRe[tw];
                    }
                    gRe[block + inner + j * stride] = sRe;
                    gIm[block + inner + j * stride] = sIm;
                }
            }
        }
    }
    return { gRe, gIm };
}

function getCk(fArr, dims, strides, k) {
    const phi = fArr.length;
    const { gRe, gIm } = computeDFT(fArr, dims, strides, k);
    let sum = 0, max = 0;
    for (let i = 1; i < phi; i++) {
        const s2 = gRe[i] * gRe[i] + gIm[i] * gIm[i];
        sum += s2;
        if (s2 > max) max = s2;
    }
    return { Ck: max / (sum / (phi - 1)), maxS2: max, avgS2: sum / (phi - 1) };
}

const bp = [2, 3, 5, 7]; // P4# = 210
const k = bp.length;
const dims = bp.map(p => p - 1);
const phi = dims.reduce((a, b) => a * b, 1);
const strides = new Array(k);
strides[k - 1] = 1;
for (let i = k - 2; i >= 0; i--) strides[i] = strides[i + 1] * dims[i + 1];
const idxTables = bp.map(p => indexTable(p));

console.log("=".repeat(70));
console.log("  TESTE: C_k para diferentes tipos de funções em G₄ = (Z/210Z)*");
console.log("=".repeat(70));

// Test 1: f = Λ (arithmetic)
const fLambda = new Float64Array(phi);
for (const p of allPrimes) {
    if (p > 50000) break;
    const lnp = Math.log(p);
    let pk = p;
    while (pk <= 50000) {
        let idx = 0, cop = true;
        for (let i = 0; i < k; i++) {
            const r = pk % bp[i];
            if (r === 0) { cop = false; break; }
            idx += idxTables[i][r] * strides[i];
        }
        if (cop) fLambda[idx] += lnp;
        if (pk > 50000 / p) break;
        pk *= p;
    }
}
const r1 = getCk(fLambda, dims, strides, k);
console.log(`\n  f = Λ (von Mangoldt):     C₄ = ${r1.Ck.toFixed(2)}, C₄/k = ${(r1.Ck/k).toFixed(3)}`);

// Test 2: f = uniform + small noise
const fUniform = new Float64Array(phi);
for (let i = 0; i < phi; i++) fUniform[i] = 100 + 5 * Math.sin(i * 0.1);
const r2 = getCk(fUniform, dims, strides, k);
console.log(`  f = uniform + noise:     C₄ = ${r2.Ck.toFixed(2)}, C₄/k = ${(r2.Ck/k).toFixed(3)}`);

// Test 3: f = delta function (concentrated on 1 element)
const fDelta = new Float64Array(phi);
fDelta[1] = 1;
const r3 = getCk(fDelta, dims, strides, k);
console.log(`  f = δ (one element):     C₄ = ${r3.Ck.toFixed(2)}, C₄/k = ${(r3.Ck/k).toFixed(3)}`);

// Test 4: f = character (worst case)
const fChar = new Float64Array(phi);
for (let i = 0; i < phi; i++) fChar[i] = Math.cos(2 * Math.PI * i / phi);
const r4 = getCk(fChar, dims, strides, k);
console.log(`  f = cos (char-like):     C₄ = ${r4.Ck.toFixed(2)}, C₄/k = ${(r4.Ck/k).toFixed(3)}`);

// Test 5: f = random iid
const fRand = new Float64Array(phi);
for (let i = 0; i < phi; i++) fRand[i] = Math.random();
const r5 = getCk(fRand, dims, strides, k);
console.log(`  f = random iid:          C₄ = ${r5.Ck.toFixed(2)}, C₄/k = ${(r5.Ck/k).toFixed(3)}`);

// Test 6: f = random, approximately uniform (mean 100, std 10)
const fRandU = new Float64Array(phi);
for (let i = 0; i < phi; i++) fRandU[i] = 100 + 10 * (Math.random() - 0.5);
const r6 = getCk(fRandU, dims, strides, k);
console.log(`  f = approx uniform:      C₄ = ${r6.Ck.toFixed(2)}, C₄/k = ${(r6.Ck/k).toFixed(3)}`);

// Test 7: f factorizes as product f(a) = g1(a1)·g2(a2)·...
const fProd = new Float64Array(phi);
const factors = bp.map(p => {
    const g = new Float64Array(p - 1);
    for (let i = 0; i < p - 1; i++) g[i] = 1 + 0.5 * Math.sin(i);
    return g;
});
for (let flat = 0; flat < phi; flat++) {
    let val = 1, tmp = flat;
    for (let i = 0; i < k; i++) {
        const idx = Math.floor(tmp / strides[i]);
        tmp %= strides[i];
        val *= factors[i][idx];
    }
    fProd[flat] = val;
}
const r7 = getCk(fProd, dims, strides, k);
console.log(`  f = product (factoriz.):  C₄ = ${r7.Ck.toFixed(2)}, C₄/k = ${(r7.Ck/k).toFixed(3)}`);

// Now test on P5# for comparison
const bp5 = [2, 3, 5, 7, 11];
const k5 = 5;
const dims5 = bp5.map(p => p - 1);
const phi5 = dims5.reduce((a, b) => a * b, 1);
const strides5 = new Array(k5);
strides5[k5 - 1] = 1;
for (let i = k5 - 2; i >= 0; i--) strides5[i] = strides5[i + 1] * dims5[i + 1];
const idxTables5 = bp5.map(p => indexTable(p));

console.log(`\n  --- Mesmos testes em G₅ = (Z/2310Z)* (φ=480) ---\n`);

const fL5 = new Float64Array(phi5);
for (const p of allPrimes) {
    if (p > 50000) break;
    const lnp = Math.log(p);
    let pk = p;
    while (pk <= 50000) {
        let idx = 0, cop = true;
        for (let i = 0; i < k5; i++) {
            const r = pk % bp5[i];
            if (r === 0) { cop = false; break; }
            idx += idxTables5[i][r] * strides5[i];
        }
        if (cop) fL5[idx] += lnp;
        if (pk > 50000 / p) break;
        pk *= p;
    }
}
console.log(`  f = Λ:                   C₅ = ${getCk(fL5, dims5, strides5, k5).Ck.toFixed(2)}`);

const fD5 = new Float64Array(phi5); fD5[1] = 1;
console.log(`  f = δ:                   C₅ = ${getCk(fD5, dims5, strides5, k5).Ck.toFixed(2)}`);

const fR5 = new Float64Array(phi5);
for (let i = 0; i < phi5; i++) fR5[i] = Math.random();
console.log(`  f = random:              C₅ = ${getCk(fR5, dims5, strides5, k5).Ck.toFixed(2)}`);

console.log(`
${"=".repeat(70)}
  DIAGNÓSTICO
${"=".repeat(70)}
  Se C_k = O(k) falha para f = δ ou f = character,
  então a prova PRECISA de propriedades aritméticas de Λ,
  não apenas da estrutura do grupo produto.
`);
