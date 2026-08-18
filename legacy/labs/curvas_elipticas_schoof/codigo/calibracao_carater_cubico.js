const fs = require('fs');

/**
 * CARÁTER CÚBICO V2: Correção da normalização primária
 * 
 * O problema: estamos acertando ~17% ≈ 1/6, sugerindo que a escolha
 * da associada primária está errada. Precisamos:
 * 
 * 1. Para cada primo, testar TODAS as 6 associadas
 * 2. Identificar qual delas dá a previsão correta
 * 3. Encontrar o PADRÃO de qual associada é a certa
 * 
 * Abordagem: calibração empírica.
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

function encontrarOmegaFp(p) {
    let neg3 = ((p - 3n) % p + p) % p;
    let sqrt_neg3 = tonelliSqrt(neg3, p);
    if (sqrt_neg3 === null) return null;
    let inv2 = (p + 1n) / 2n;
    let omega = ((p - 1n + sqrt_neg3) * inv2) % p;
    if ((omega * omega + omega + 1n) % p !== 0n) {
        omega = ((p - 1n + p - sqrt_neg3) * inv2) % p;
    }
    return omega;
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

// Gerar as 6 associadas de π = A + B·ω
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

// Para uma associada (A, B) e caráter k, calcular a previsão de a_p
function preverComAssociada(A, B, k) {
    let trA, trB;
    if (k === 0) { trA = A; trB = B; }
    else if (k === 1) { trA = -B; trB = A - B; }
    else { trA = B - A; trB = -A; }
    return 2n * trA - trB;
}

console.log("═".repeat(90));
console.log("CALIBRAÇÃO: Qual associada + convenção de sinal dá 100%?");
console.log("═".repeat(90));

const D = 7n; // secp256k1
const LIMIT = 1000n;

// Para cada primo, testar todas as 6 associadas × 2 sinais × 3 k-values
// e ver qual combinação (associada, sinal) funciona
let contadores = {}; // chave = "unit_sign" -> count

for (let p = 11n; p <= LIMIT; p++) {
    if (!isPrime(p) || p % 3n !== 1n) continue;
    if ((27n * D * D) % p === 0n) continue;
    
    let ap_real = BigInt(calcularApDireto(D, p));
    let decomp = decomporEisenstein(p);
    if (!decomp) continue;
    
    let rawA = decomp.s + decomp.t;
    let rawB = decomp.t;
    let assocs = gerarAssociadas(rawA, rawB);
    
    // Caráter cúbico
    let chi3 = powerMod(D, (p - 1n) / 3n, p);
    let omega = encontrarOmegaFp(p);
    if (omega === null) continue;
    let omega2 = (omega * omega) % p;
    
    let k;
    if (chi3 === 1n) k = 0;
    else if (chi3 === omega) k = 1;
    else if (chi3 === omega2) k = 2;
    else continue;
    
    // Testar cada associada
    for (let assoc of assocs) {
        let prev = preverComAssociada(assoc.A, assoc.B, k);
        
        if (prev === ap_real) {
            let key = `${assoc.unit}_pos_k${k}`;
            contadores[key] = (contadores[key] || 0) + 1;
        }
        if (-prev === ap_real) {
            let key = `${assoc.unit}_neg_k${k}`;
            contadores[key] = (contadores[key] || 0) + 1;
        }
    }
}

// Consolidar: qual unidade ganha para cada k?
console.log("\nContagem de acertos por (unidade, sinal, k):");
let unidades = ["1", "ω", "ω²", "-1", "-ω", "-ω²"];
let sinais = ["pos", "neg"];

console.log("Unidade\tSinal\tk=0\tk=1\tk=2\tTotal");
console.log("-".repeat(60));

let melhor = { total: 0, unit: "", sinal: "" };

for (let u of unidades) {
    for (let s of sinais) {
        let k0 = contadores[`${u}_${s}_k0`] || 0;
        let k1 = contadores[`${u}_${s}_k1`] || 0;
        let k2 = contadores[`${u}_${s}_k2`] || 0;
        let total = k0 + k1 + k2;
        if (total > 0) {
            console.log(`${u}\t${s}\t${k0}\t${k1}\t${k2}\t${total}`);
            if (total > melhor.total) {
                melhor = { total, unit: u, sinal: s };
            }
        }
    }
}

console.log(`\nMELHOR: unidade="${melhor.unit}", sinal="${melhor.sinal}", total=${melhor.total}`);

// Agora testar se a associada PRIMÁRIA (A≡2 mod 3, B≡0 mod 3)
// é sempre a mesma que ganha
console.log("\n\n── Verificando se associada primária é consistente ──");

let acertoPrimario = 0, totalPrimario = 0;

for (let p = 11n; p <= 3000n; p++) {
    if (!isPrime(p) || p % 3n !== 1n) continue;
    if ((27n * D * D) % p === 0n) continue;
    
    let ap_real = BigInt(calcularApDireto(D, p));
    let decomp = decomporEisenstein(p);
    if (!decomp) continue;
    
    let rawA = decomp.s + decomp.t;
    let rawB = decomp.t;
    let assocs = gerarAssociadas(rawA, rawB);
    
    let chi3 = powerMod(D, (p - 1n) / 3n, p);
    let omega = encontrarOmegaFp(p);
    if (omega === null) continue;
    let omega2 = (omega * omega) % p;
    
    let k;
    if (chi3 === 1n) k = 0;
    else if (chi3 === omega) k = 1;
    else if (chi3 === omega2) k = 2;
    else continue;
    
    totalPrimario++;
    
    // Encontrar associada primária (A≡2 mod 3, B≡0 mod 3)
    let primaria = assocs.find(a => {
        let am = Number(((a.A % 3n) + 3n) % 3n);
        let bm = Number(((a.B % 3n) + 3n) % 3n);
        return am === 2 && bm === 0;
    });
    
    if (!primaria) continue;
    
    // Usar a melhor convenção encontrada acima
    let prev = preverComAssociada(primaria.A, primaria.B, k);
    // Testar ambos sinais
    if (prev === ap_real || -prev === ap_real) {
        acertoPrimario++;
    }
}

console.log(`Acerto primário (qualquer sinal): ${acertoPrimario}/${totalPrimario} = ${(100*acertoPrimario/totalPrimario).toFixed(1)}%`);

// Testar se a escolha de sqrt(-3) (e portanto de omega) importa
console.log("\n\n── Testando com omega INVERTIDO ──");

let acertoInv = 0, totalInv = 0;

for (let p = 11n; p <= 3000n; p++) {
    if (!isPrime(p) || p % 3n !== 1n) continue;
    if ((27n * D * D) % p === 0n) continue;
    
    let ap_real = BigInt(calcularApDireto(D, p));
    let decomp = decomporEisenstein(p);
    if (!decomp) continue;
    
    let rawA = decomp.s + decomp.t;
    let rawB = decomp.t;
    let assocs = gerarAssociadas(rawA, rawB);
    
    let chi3 = powerMod(D, (p - 1n) / 3n, p);
    let omega = encontrarOmegaFp(p);
    if (omega === null) continue;
    // Usar o OUTRO omega (omega2 em vez de omega)
    let omega2 = (omega * omega) % p;
    
    let k;
    if (chi3 === 1n) k = 0;
    else if (chi3 === omega2) k = 1;  // INVERTIDO
    else if (chi3 === omega) k = 2;   // INVERTIDO
    else continue;
    
    totalInv++;
    
    let primaria = assocs.find(a => {
        let am = Number(((a.A % 3n) + 3n) % 3n);
        let bm = Number(((a.B % 3n) + 3n) % 3n);
        return am === 2 && bm === 0;
    });
    if (!primaria) continue;
    
    let prev = preverComAssociada(primaria.A, primaria.B, k);
    if (prev === ap_real || -prev === ap_real) acertoInv++;
}

console.log(`Acerto com omega invertido: ${acertoInv}/${totalInv} = ${(100*acertoInv/totalInv).toFixed(1)}%`);
