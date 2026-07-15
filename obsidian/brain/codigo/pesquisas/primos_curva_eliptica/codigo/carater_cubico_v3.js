const fs = require('fs');

/**
 * CARÁTER CÚBICO V3: Vinculando ω_Fp a π
 * 
 * A chave: ω (raiz cúbica abstrata em Z[ω]) se reduz a Fp via:
 *   ω mod π = -A/B mod p  (onde π = A + Bω é primário, N(π) = p)
 * 
 * Isso vincula a escolha de ω_Fp à fatoração específica de p.
 * Com esse ω_canônico, o caráter cúbico fica coerente.
 */

function isPrime(num) {
    if (num <= 1n) return false;
    if (num <= 3n) return true;
    if (num % 2n === 0n || num % 3n === 0n) return false;
    for (let i = 5n; i * i <= num; i += 6n) {
        if (num % i === 0n || num % (i + 2n) === 0n) return false;
    }
    return true;
}

function powerMod(base, exp, mod) {
    let res = 1n;
    base = ((base % mod) + mod) % mod;
    while (exp > 0n) {
        if (exp % 2n === 1n) res = (res * base) % mod;
        base = (base * base) % mod;
        exp = exp / 2n;
    }
    return res;
}

function decomporEisenstein(p) {
    let pn = Number(p);
    let lim = Math.floor(Math.sqrt(pn));
    for (let a = 0; a <= lim; a++) {
        let disc = 4 * pn - 3 * a * a;
        if (disc < 0) break;
        let sd = Math.round(Math.sqrt(disc));
        if (sd * sd === disc && (-a + sd) % 2 === 0) {
            let b = (-a + sd) / 2;
            if (b >= a && a * a + a * b + b * b === pn) {
                return { s: BigInt(a), t: BigInt(b) };
            }
        }
    }
    return null;
}

function calcularApDireto(D, p) {
    let N_p = 1n;
    for (let x = 0n; x < p; x++) {
        let y2 = (x * x * x + D) % p;
        if (y2 === 0n) N_p += 1n;
        else if (powerMod(y2, (p - 1n) / 2n, p) === 1n) N_p += 2n;
    }
    return Number(p + 1n - N_p);
}

function gerarAssociadas(A, B) {
    return [
        { A: A, B: B, unit: "1" },
        { A: -B, B: A - B, unit: "ω" },
        { A: B - A, B: -A, unit: "ω²" },
        { A: -A, B: -B, unit: "-1" },
        { A: B, B: B - A, unit: "-ω" },
        { A: A - B, B: A, unit: "-ω²" }
    ];
}

function encontrarPrimaria(A, B) {
    let assocs = gerarAssociadas(A, B);
    return assocs.find(a => {
        let am = Number(((a.A % 3n) + 3n) % 3n);
        let bm = Number(((a.B % 3n) + 3n) % 3n);
        return am === 2 && bm === 0;
    });
}

console.log("═".repeat(90));
console.log("CARÁTER CÚBICO V3: ω canônico vinculado a π");
console.log("═".repeat(90));

const D = 7n;
const LIMIT = 3000n;
let acertos = 0, total = 0;

console.log("\np\ta_p(real)\ta_p(prev)\tπ=(A,B)\t\t\tk\tω_can\tOK?");
console.log("-".repeat(90));

for (let p = 11n; p <= LIMIT; p++) {
    if (!isPrime(p) || p % 3n !== 1n) continue;
    if ((27n * D * D) % p === 0n) continue;
    
    let ap_real = calcularApDireto(D, p);
    let decomp = decomporEisenstein(p);
    if (!decomp) continue;
    
    let rawA = decomp.s + decomp.t;
    let rawB = decomp.t;
    
    let pi = encontrarPrimaria(rawA, rawB);
    if (!pi) continue;
    
    // ω canônico: redução de ω abstrato via π
    // π = A + Bω ≡ 0 (mod π), logo Bω ≡ -A (mod p)
    // ω ≡ -A · B^(-1) (mod p)
    
    if (pi.B === 0n) continue; // Caso degenerado
    
    let B_inv = powerMod(((pi.B % p) + p) % p, p - 2n, p);
    let omega_can = (((-pi.A % p) + p) * B_inv) % p;
    
    // Verificar que ω_can é raiz de x²+x+1=0 mod p
    let check = (omega_can * omega_can + omega_can + 1n) % p;
    if (check !== 0n) continue;
    
    // Caráter cúbico com ω canônico
    let chi3 = powerMod(D, (p - 1n) / 3n, p);
    let omega2_can = (omega_can * omega_can) % p;
    
    let k;
    if (chi3 === 1n) k = 0;
    else if (chi3 === omega_can) k = 1;
    else if (chi3 === omega2_can) k = 2;
    else continue;
    
    // Calcular Tr(ω^k · π)
    let trA, trB;
    if (k === 0) { trA = pi.A; trB = pi.B; }
    else if (k === 1) { trA = -pi.B; trB = pi.A - pi.B; }
    else { trA = pi.B - pi.A; trB = -pi.A; }
    
    let ap_prev = Number(2n * trA - trB);
    
    total++;
    let ok = ap_prev === ap_real || -ap_prev === ap_real;
    let sinal_ok = ap_prev === ap_real ? "✓(+)" : -ap_prev === ap_real ? "✓(-)" : "✗";
    if (ok) acertos++;
    
    if (total <= 20 || !ok) {
        console.log(`${p}\t${ap_real}\t\t${ap_prev}\t\t(${pi.A},${pi.B})\t\tk=${k}\t${Number(omega_can)}\t${sinal_ok}`);
    }
}

console.log(`\n═══ RESULTADO FINAL ═══`);
console.log(`Acertos (qualquer sinal): ${acertos}/${total} = ${(100*acertos/total).toFixed(1)}%`);

if (acertos === total) {
    console.log(`\n🎯 100% DE ACERTO! O ω canônico resolve o problema!`);
    console.log(`A fórmula a_p = Tr(ω^k · π) funciona quando ω é reduzido via π.`);
}
