/**
 * DIAGNÓSTICO CIRÚRGICO: Qual associada + k + sinal dá a_p correto?
 * 
 * Teoria: a_p = -Tr(χ₃(D) · π) onde π é normalizado.
 * O bug: a normalização "primária" (A≡2 mod3, B≡0 mod3) pode não ser
 * a convenção correta para a fórmula de contagem de pontos.
 * 
 * Estratégia: Para cada p, testar TODAS combinações e achar o padrão.
 */

function isPrime(n) {
    if (n <= 1n) return false;
    if (n <= 3n) return true;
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
function decomporEisenstein(p) {
    let pn = Number(p), lim = Math.floor(Math.sqrt(pn));
    for (let a = 0; a <= lim; a++) {
        let disc = 4*pn - 3*a*a;
        if (disc < 0) break;
        let sd = Math.round(Math.sqrt(disc));
        if (sd*sd === disc && (-a+sd)%2 === 0) {
            let b = (-a+sd)/2;
            if (b >= a && a*a+a*b+b*b === pn) return {s:BigInt(a), t:BigInt(b)};
        }
    }
    return null;
}
function calcularAp(D, p) {
    let Np = 1n;
    for (let x = 0n; x < p; x++) {
        let y2 = (x*x*x + D) % p;
        if (y2 === 0n) Np += 1n;
        else if (powerMod(y2, (p-1n)/2n, p) === 1n) Np += 2n;
    }
    return Number(p + 1n - Np);
}

// 6 associadas de π = A + Bω
function associadas(A, B) {
    return [
        {A, B, u:"1"}, {A:-B, B:A-B, u:"ω"}, {A:B-A, B:-A, u:"ω²"},
        {A:-A, B:-B, u:"-1"}, {A:B, B:B-A, u:"-ω"}, {A:A-B, B:A, u:"-ω²"}
    ];
}

// Tr(ω^k · (A+Bω)) for k=0,1,2
function trace_wk(A, B, k) {
    if (k === 0) return 2n*A - B;           // Tr(A+Bω) = 2A-B
    if (k === 1) return -(A + B);            // Tr(ω(A+Bω)) = -(A+B)
    return 2n*B - A;                          // Tr(ω²(A+Bω)) = 2B-A
}

const D = 7n;
const LIMIT = 500n;
console.log("═══ DIAGNÓSTICO: y² = x³ + 7 (secp256k1) ═══\n");

// Track which (unit, sign_convention) wins
let winCount = {};
let results = [];

for (let p = 7n; p <= LIMIT; p++) {
    if (!isPrime(p) || p % 3n !== 1n) continue;
    if ((27n * D * D) % p === 0n) continue;
    
    let ap_real = calcularAp(D, p);
    let decomp = decomporEisenstein(p);
    if (!decomp) continue;
    
    let rawA = decomp.s + decomp.t, rawB = decomp.t;
    let assocs = associadas(rawA, rawB);
    
    // Determine k using BOTH ω choices
    let chi3 = powerMod(D, (p-1n)/3n, p);
    
    // Find which associate + k + sign gives a_p
    let winners = [];
    for (let ass of assocs) {
        for (let k = 0; k < 3; k++) {
            let tr = trace_wk(ass.A, ass.B, k);
            if (Number(tr) === ap_real) winners.push({u:ass.u, k, sign:"+Tr", A:ass.A, B:ass.B});
            if (Number(-tr) === ap_real) winners.push({u:ass.u, k, sign:"-Tr", A:ass.A, B:ass.B});
        }
    }
    
    // Also check: what k does chi3 correspond to for each omega choice?
    // ω_1 = smallest root of x²+x+1 mod p
    let roots = [];
    for (let x = 1n; x < p; x++) {
        if ((x*x + x + 1n) % p === 0n) roots.push(x);
    }
    
    let k_for_root = {};
    for (let r of roots) {
        let r2 = (r * r) % p;
        if (chi3 === 1n) k_for_root[Number(r)] = 0;
        else if (chi3 === r) k_for_root[Number(r)] = 1;
        else if (chi3 === r2) k_for_root[Number(r)] = 2;
    }
    
    // For each winner, check if the k matches chi3 with some omega
    for (let w of winners) {
        // Canonical omega for this associate: ω_can = -A/B mod p
        if (w.B === 0n) continue;
        let Binv = powerMod(((w.B % p) + p) % p, p - 2n, p);
        let omega_can = (((-w.A % p) + p) * Binv) % p;
        let k_can = k_for_root[Number(omega_can)];
        w.k_matches_chi3 = (k_can === w.k);
        w.omega_can = Number(omega_can);
        w.k_chi3 = k_can;
    }
    
    // Find the winner where k matches chi3
    let perfect = winners.filter(w => w.k_matches_chi3);
    
    if (perfect.length > 0) {
        for (let w of perfect) {
            let key = `${w.u}_${w.sign}`;
            winCount[key] = (winCount[key] || 0) + 1;
        }
    }
    
    results.push({p: Number(p), ap_real, winners: perfect, chi3: Number(chi3), roots: roots.map(Number)});
}

console.log("Padrão de vencedores (unit + sign) quando k é consistente com χ₃:");
let sorted = Object.entries(winCount).sort((a,b) => b[1] - a[1]);
for (let [key, count] of sorted) {
    console.log(`  ${key}: ${count} vezes`);
}

// Show first examples
console.log("\nPrimeiros exemplos detalhados:");
console.log("p\ta_p\tunit\tsign\tk\tA\tB\tω_can");
for (let r of results.slice(0, 20)) {
    for (let w of r.winners) {
        console.log(`${r.p}\t${r.ap_real}\t${w.u}\t${w.sign}\tk=${w.k}\t${w.A}\t${w.B}\tω=${w.omega_can}`);
    }
}

// KEY INSIGHT: Check if the correct associate is always the CONJUGATE of primary
console.log("\n\n═══ TESTE: É sempre o conjugado do primário? ═══");
let conjWins = 0, totalTest = 0;
for (let r of results) {
    if (r.winners.length === 0) continue;
    totalTest++;
    // Check if any winner has the conjugate primary normalization
    // Conjugate of (A+Bω) = (A-B) + (-B)ω
    // Primary conjugate: (A-B) ≡ 2 mod 3, (-B) ≡ 0 mod 3
    // Since B ≡ 0 mod 3 → -B ≡ 0 mod 3 ✓
    // A-B ≡ 2 mod 3 (same as A since B ≡ 0)
    for (let w of r.winners) {
        let am = Number(((w.A % 3n) + 3n) % 3n);
        let bm = Number(((w.B % 3n) + 3n) % 3n);
        if (am === 2 && bm === 0) conjWins++;
    }
}
console.log(`Primário direto entre vencedores: ${conjWins}/${totalTest}`);

// Check ALL mod-3 patterns of winners
console.log("\nPadrões (A mod 3, B mod 3) dos vencedores:");
let modPatterns = {};
for (let r of results) {
    for (let w of r.winners) {
        let am = Number(((w.A % 3n) + 3n) % 3n);
        let bm = Number(((w.B % 3n) + 3n) % 3n);
        let key = `(${am},${bm})`;
        modPatterns[key] = (modPatterns[key] || 0) + 1;
    }
}
for (let [pat, cnt] of Object.entries(modPatterns).sort((a,b) => b[1]-a[1])) {
    console.log(`  ${pat}: ${cnt}`);
}
