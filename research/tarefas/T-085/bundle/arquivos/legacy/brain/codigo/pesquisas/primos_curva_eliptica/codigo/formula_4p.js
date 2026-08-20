/**
 * JACOBI SUM EM ARITMÉTICA EXATA Z[ω]
 * 
 * ω² + ω + 1 = 0, logo ω² = -1 - ω
 * Z[ω] = {a + bω : a,b ∈ Z}
 * Multiplicação: (a+bω)(c+dω) = (ac-bd) + (ad+bc-bd)ω
 * 
 * χ₃(x) = ω^(dlog(x) mod 3) ∈ {1, ω, ω²}
 * Como Z[ω]-valores: 1=(1,0), ω=(0,1), ω²=(-1,-1)
 * 
 * J(χ₃,χ₃) = Σ_{a∈Fp*, a≠1} χ₃(a)·χ₃(1-a)
 *           = Σ ω^(ka+k_{1-a}) como soma em Z[ω]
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
function gerador(p) {
    for (let g = 2n; g < p; g++) {
        if (powerMod(g, (p-1n)/2n, p) !== 1n && powerMod(g, (p-1n)/3n, p) !== 1n)
            return g;
    }
    return null;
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

// Z[ω] elements as [a, b] where element = a + b·ω
// ω^0 = [1, 0]
// ω^1 = [0, 1]
// ω^2 = [-1, -1]  (since ω² = -1-ω)
const W = [[1,0], [0,1], [-1,-1]];

// Multiply in Z[ω]: (a+bω)(c+dω) = (ac-bd) + (ad+bc-bd)ω
function zmul([a,b], [c,d]) {
    return [a*c - b*d, a*d + b*c - b*d];
}

const D = 7n;
const LIMIT = 5000n;
let total = 0, acertos = 0;

console.log("═══ JACOBI SUM EXATO EM Z[ω] ═══\n");
console.log("p\ta_p\tJ_a\tJ_b\tNorm\tkD\tap_calc\tOK?");

for (let p = 7n; p <= LIMIT; p++) {
    if (!isPrime(p) || p % 3n !== 1n) continue;
    if ((27n * D * D) % p === 0n) continue;
    
    let ap_real = calcularAp(D, p);
    let g = gerador(p);
    if (!g) continue;
    
    // Build dlog mod 3 table
    let dlog = new Map();
    let gn = 1n;
    let ord = Number(p - 1n);
    for (let n = 0; n < ord; n++) {
        dlog.set(gn, n % 3);
        gn = (gn * g) % p;
    }
    
    // J(χ₃, χ₃) = Σ_{a ∈ Fp*, a≠1} χ₃(a) · χ₃(1-a) in Z[ω]
    let Ja = 0, Jb = 0;
    for (let a = 2n; a < p; a++) { // skip a=0 (not in Fp*) and a=1 (1-a=0)
        let b = (p + 1n - a) % p;
        if (b === 0n) continue;
        
        let ka = dlog.get(a);
        let kb = dlog.get(b);
        if (ka === undefined || kb === undefined) continue;
        
        // χ₃(a)·χ₃(1-a) = ω^ka · ω^kb = ω^((ka+kb) mod 3)
        let ksum = (ka + kb) % 3;
        Ja += W[ksum][0];
        Jb += W[ksum][1];
    }
    
    // J = Ja + Jb·ω, verify |J|² = Ja²-Ja·Jb+Jb² = p
    let norm = Ja*Ja - Ja*Jb + Jb*Jb;
    
    // χ₃(D) = ω^kD
    let kD = dlog.get(((D % p) + p) % p);
    if (kD === undefined) continue;
    
    // a_p = -(χ₃(D)·J + conj(χ₃(D)·J))
    //      = -Tr(χ₃(D)·J)
    // χ₃(D)·J = ω^kD · (Ja + Jb·ω)
    let prod = zmul(W[kD], [Ja, Jb]);
    // Tr(a + bω) = 2a - b  (since Tr(ω) = ω + ω² = -1)
    let ap_calc = -(2*prod[0] - prod[1]);
    
    total++;
    let ok = ap_calc === ap_real;
    if (ok) acertos++;
    
    if (total <= 30 || !ok) {
        console.log(`${p}\t${ap_real}\t${Ja}\t${Jb}\t${norm===Number(p)?"✓p":"≠p!"}\tk=${kD}\t${ap_calc}\t${ok?"✓":"✗"}`);
    }
}

console.log(`\n═══ RESULTADO ═══`);
console.log(`Acertos: ${acertos}/${total} = ${(100*acertos/total).toFixed(1)}%`);
if (acertos === total) {
    console.log("\n🎯 100%! A fórmula a_p = -Tr(χ₃(D) · J(χ₃,χ₃)) funciona!");
    console.log("J(χ₃,χ₃) depende da escolha do gerador g, mas a_p é invariante.");
}
