/**
 * CARÁTER CÚBICO V6: O problema é APENAS o sinal de π
 * 
 * Da calibração V2: a associada correta é sempre "1" ou "-1",
 * i.e., π ou -π. Nunca ωπ ou ω²π.
 * 
 * Isso significa: a decomposição de Eisenstein (s,t) com s≤t
 * já dá a associada QUASE certa. Falta apenas decidir o sinal.
 * 
 * Para curva y²=x³+D:
 *   a_p = -Tr(ω^k · π)  se o sinal é "+"
 *   a_p = +Tr(ω^k · π)  se o sinal é "-"
 * 
 * Onde k é determinado por χ₃(D) = D^((p-1)/3) mod p.
 * 
 * Questão: o sinal depende de quê?
 */

function isPrime(n) {
    if (n <= 1n) return false; if (n <= 3n) return true;
    if (n % 2n === 0n || n % 3n === 0n) return false;
    for (let i = 5n; i * i <= n; i += 6n)
        if (n % i === 0n || n % (i + 2n) === 0n) return false;
    return true;
}
function powerMod(b, e, m) {
    let r = 1n; b = ((b % m) + m) % m;
    while (e > 0n) { if (e % 2n === 1n) r = (r * b) % m; b = (b * b) % m; e /= 2n; }
    return r;
}
function calcularAp(D, p) {
    let Np = 1n;
    for (let x = 0n; x < p; x++) {
        let y2 = (x * x * x + D) % p;
        if (y2 === 0n) Np += 1n;
        else if (powerMod(y2, (p - 1n) / 2n, p) === 1n) Np += 2n;
    }
    return Number(p + 1n - Np);
}
function decomporEisenstein(p) {
    let pn = Number(p);
    for (let s = 0; s*s <= pn; s++) {
        let disc = 4*pn - 3*s*s;
        if (disc < 0) break;
        let sd = Math.round(Math.sqrt(disc));
        if (sd*sd === disc && (-s+sd) % 2 === 0) {
            let t = (-s+sd)/2;
            if (t >= s && s*s+s*t+t*t === pn) return {s,t};
        }
    }
    return null;
}
function tonelliSqrt(n, p) {
    n = ((n % p) + p) % p;
    if (n === 0n) return 0n;
    if (powerMod(n, (p - 1n) / 2n, p) !== 1n) return null;
    if (p % 4n === 3n) return powerMod(n, (p + 1n) / 4n, p);
    let q = p - 1n, s = 0n;
    while (q % 2n === 0n) { q /= 2n; s++; }
    let z = 2n;
    while (powerMod(z, (p - 1n) / 2n, p) !== p - 1n) z++;
    let M = s, c = powerMod(z, q, p);
    let t = powerMod(n, q, p), R = powerMod(n, (q + 1n) / 2n, p);
    while (true) {
        if (t === 1n) return R;
        let i = 1n, tmp = (t * t) % p;
        while (tmp !== 1n) { tmp = (tmp * tmp) % p; i++; }
        let b = c;
        for (let j = 0n; j < M - i - 1n; j++) b = (b * b) % p;
        M = i; c = (b * b) % p; t = (t * c) % p; R = (R * b) % p;
    }
}

const D = 7n;
const LIMIT = 3000n;

console.log("═".repeat(90));
console.log("V6: Determinação do sinal via χ₃(D) com ω canônico");
console.log("═".repeat(90));

// π = (s+t) + t·ω, com s ≤ t
// A = s+t, B = t
// ω_canônico em Fp: ω ≡ -A/B mod p (redução de ω via π)

let acertos_total = 0, total = 0;

console.log("\np\ta_p\tA\tB\tω_can\tchi3\tk\tTr_k\t-Tr\tOK?");

for (let p = 11n; p <= LIMIT; p++) {
    if (!isPrime(p) || p % 3n !== 1n) continue;
    if ((27n * D * D) % p === 0n) continue;
    
    let ap = calcularAp(D, p);
    let decomp = decomporEisenstein(p);
    if (!decomp) continue;
    
    let A = decomp.s + decomp.t;
    let B = decomp.t;
    
    // Calcular ω canônico via π
    // π = A + Bω ≡ 0 mod π, logo ω ≡ -A/B mod p
    if (B === 0) continue;
    let Abig = BigInt(A), Bbig = BigInt(B);
    let Binv = powerMod(Bbig, p - 2n, p);
    let omega_can = (((-Abig % p) + p) * Binv) % p;
    
    // Verificar
    if ((omega_can * omega_can + omega_can + 1n) % p !== 0n) continue;
    
    // χ₃(D) = D^((p-1)/3) mod p
    let chi3 = powerMod(D, (p - 1n) / 3n, p);
    let omega2_can = (omega_can * omega_can) % p;
    
    let k;
    if (chi3 === 1n) k = 0;
    else if (chi3 === omega_can) k = 1;
    else if (chi3 === omega2_can) k = 2;
    else continue;
    
    // Tr(ω^k · π) para as coordenadas (A, B)
    let tA, tB;
    if (k === 0) { tA = A; tB = B; }
    else if (k === 1) { tA = -B; tB = A - B; }
    else { tA = B - A; tB = -A; }
    let tr = 2 * tA - tB;
    
    // a_p deveria ser -tr (sinal +) ou +tr (sinal -)
    total++;
    let ok_pos = (-tr === ap);
    let ok_neg = (tr === ap);
    if (ok_pos || ok_neg) acertos_total++;
    
    if (total <= 25) {
        let status = ok_pos ? "✓(+)" : ok_neg ? "✓(-)" : "✗";
        console.log(`${p}\t${ap}\t${A}\t${B}\t${omega_can}\t${chi3===1n?1:chi3===omega_can?"ω":"ω²"}\tk=${k}\t${tr}\t${-tr}\t${status}`);
    }
}

console.log(`\n═══ RESULTADO ═══`);
console.log(`Acertos (qualquer sinal): ${acertos_total}/${total} = ${(100*acertos_total/total).toFixed(1)}%`);

// Agora: para os que acertam, ver se há padrão no sinal
console.log(`\n\n═══ PADRÃO DO SINAL ═══`);
console.log("Para cada primo, o sinal correto (+/-) depende de quê?\n");

let signVsK = {0: {pos: 0, neg: 0}, 1: {pos: 0, neg: 0}, 2: {pos: 0, neg: 0}};
let signVsAmod = {};

for (let p = 11n; p <= LIMIT; p++) {
    if (!isPrime(p) || p % 3n !== 1n) continue;
    if ((27n * D * D) % p === 0n) continue;
    
    let ap = calcularAp(D, p);
    let decomp = decomporEisenstein(p);
    if (!decomp) continue;
    
    let A = decomp.s + decomp.t, B = decomp.t;
    if (B === 0) continue;
    let Abig = BigInt(A), Bbig = BigInt(B);
    let Binv = powerMod(Bbig, p - 2n, p);
    let omega_can = (((-Abig % p) + p) * Binv) % p;
    if ((omega_can * omega_can + omega_can + 1n) % p !== 0n) continue;
    
    let chi3 = powerMod(D, (p - 1n) / 3n, p);
    let omega2_can = (omega_can * omega_can) % p;
    let k;
    if (chi3 === 1n) k = 0;
    else if (chi3 === omega_can) k = 1;
    else if (chi3 === omega2_can) k = 2;
    else continue;
    
    let tA, tB;
    if (k === 0) { tA = A; tB = B; }
    else if (k === 1) { tA = -B; tB = A - B; }
    else { tA = B - A; tB = -A; }
    let tr = 2 * tA - tB;
    
    let sinal = (-tr === ap) ? "+" : (tr === ap) ? "-" : "?";
    if (sinal === "?") continue;
    
    signVsK[k][sinal === "+" ? "pos" : "neg"]++;
    
    let Amod3 = ((A % 3) + 3) % 3;
    let Bmod3 = ((B % 3) + 3) % 3;
    let key = `A%3=${Amod3},B%3=${Bmod3}`;
    if (!signVsAmod[key]) signVsAmod[key] = {pos: 0, neg: 0};
    signVsAmod[key][sinal === "+" ? "pos" : "neg"]++;
}

console.log("Sinal vs k:");
for (let k of [0, 1, 2]) {
    let s = signVsK[k];
    console.log(`  k=${k}: +=${s.pos} -=${s.neg} (${s.pos > s.neg ? "+" : "-"} dominante)`);
}

console.log("\nSinal vs (A mod 3, B mod 3):");
for (let [key, s] of Object.entries(signVsAmod).sort()) {
    let total = s.pos + s.neg;
    let pct = (100 * s.pos / total).toFixed(0);
    console.log(`  ${key}: +=${s.pos} -=${s.neg} (${pct}% positivo)`);
}
