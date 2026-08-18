/**
 * Prova computacional: kf_mirror = (p - 1 - kf) % p
 * Para spokes pareados (s, P# - s), o offset do tractor do espelho
 * é derivável em O(1) sem mod_inv.
 */
function mod_inv(a, m) {
    a = ((a % m) + m) % m;
    let [old_r, r, old_s, s] = [a, m, 1, 0];
    while (r) { let q = Math.floor(old_r / r), t;
        t = r; r = old_r - q * r; old_r = t;
        t = s; s = old_s - q * s; old_s = t; }
    return ((old_s % m) + m) % m;
}

function gcd(a, b) { while (b) { [a, b] = [b, a % b]; } return a; }

// Build wheel 210 spokes
const P_WHEEL = 210;
const spokes = [];
for (let i = 1; i <= P_WHEEL; i++) if (gcd(i, P_WHEEL) === 1) spokes.push(i);

// Build pairs
const pairs = [];
const used = new Set();
for (const s of spokes) {
    if (used.has(s)) continue;
    const mirror = P_WHEEL - s;
    pairs.push([s, mirror]);
    used.add(s); used.add(mirror);
}

console.log("═══════════════════════════════════════════════════════════");
console.log("  PROVA: kf_mirror = (p - 1 - kf) % p");
console.log("═══════════════════════════════════════════════════════════\n");
console.log(`${spokes.length} spokes → ${pairs.length} pares espelho\n`);

// Test primes (intruders for base 210)
const testPrimes = [11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];

let totalTests = 0, totalPass = 0;

for (const p of testPrimes) {
    const inv = mod_inv(P_WHEEL % p, p);
    let pass = 0, fail = 0;
    
    for (const [s, mirror] of pairs) {
        const kf_s = (((-s % p) + p) * inv) % p;
        const kf_mirror_computed = (((-mirror % p) + p) * inv) % p;
        const kf_mirror_formula = (p - 1 - kf_s + p) % p;
        
        if (kf_mirror_computed === kf_mirror_formula) pass++;
        else {
            fail++;
            console.log(`  FALHA: p=${p}, s=${s}, mirror=${mirror}, computed=${kf_mirror_computed}, formula=${kf_mirror_formula}`);
        }
    }
    totalTests += pass + fail;
    totalPass += pass;
}

console.log(`Testados: ${totalTests} combinações (${testPrimes.length} primos × ${pairs.length} pares)`);
console.log(`Resultado: ${totalPass}/${totalTests} ${totalPass === totalTests ? '✅ 100% CORRETO' : '❌ FALHAS'}\n`);

// Also test for wheel 30 (WaveMatrix)
console.log("═══ Wheel 30 (WaveMatrix) ═══\n");
const P30 = 30;
const spokes30 = [];
for (let i = 1; i <= P30; i++) if (gcd(i, P30) === 1) spokes30.push(i);
const pairs30 = [];
const used30 = new Set();
for (const s of spokes30) {
    if (used30.has(s)) continue;
    pairs30.push([s, P30 - s]);
    used30.add(s); used30.add(P30 - s);
}
console.log(`${spokes30.length} spokes → ${pairs30.length} pares: ${pairs30.map(p => `(${p[0]},${p[1]})`).join(' ')}\n`);

let t2 = 0, p2 = 0;
const wavePrimes = [7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109, 113, 127, 131, 137, 139, 149, 151, 157, 163, 167, 173, 179, 181, 191, 193, 197, 199, 211, 223, 227, 229, 233, 239, 241, 251];
for (const p of wavePrimes) {
    const inv = mod_inv(P30 % p, p);
    for (const [s, mirror] of pairs30) {
        const kf_s = (((-s % p) + p) * inv) % p;
        const kf_m_computed = (((-mirror % p) + p) * inv) % p;
        const kf_m_formula = (p - 1 - kf_s + p) % p;
        t2++; if (kf_m_computed === kf_m_formula) p2++;
    }
}
console.log(`Testados: ${t2} (${wavePrimes.length} primos × ${pairs30.length} pares)`);
console.log(`Resultado: ${p2}/${t2} ${p2 === t2 ? '✅ 100% CORRETO' : '❌ FALHAS'}\n`);

// Show the formula impact
console.log("═══ IMPACTO NA PRÁTICA ═══\n");
console.log("ANTES (por spoke):");
console.log("  inv = mod_inv(P_WHEEL % p, p);     // ~10 iterações");
console.log("  kf  = ((-S % p + p) * inv) % p;    // 3 operações");
console.log("  Total por primo: ~13 operações × N_primos\n");
console.log("DEPOIS (spoke espelho):");
console.log("  kf_mirror = (p - 1 - kf) % p;      // 2 operações");
console.log("  Total por primo: 2 operações × N_primos\n");

const nPrimes1B = 3401; // primes up to sqrt(1B)
console.log(`Para N=1B (${nPrimes1B} primos):`);
console.log(`  Wheel 210: ${48 * nPrimes1B * 13} ops → ${24 * nPrimes1B * 13 + 24 * nPrimes1B * 2} ops (${(1 - (24*13+24*2)/(48*13)).toFixed(1)}% redução)`);
console.log(`  Wheel 30:  ${8 * nPrimes1B * 13} ops → ${4 * nPrimes1B * 13 + 4 * nPrimes1B * 2} ops (${(1 - (4*13+4*2)/(8*13)).toFixed(1)}% redução)`);
