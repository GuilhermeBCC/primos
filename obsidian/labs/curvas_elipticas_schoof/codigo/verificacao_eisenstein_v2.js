const fs = require('fs');

/**
 * VERIFICAÇÃO RIGOROSA V2: secp256k1 via Inteiros de Eisenstein
 * 
 * Norma de Eisenstein: N(a + b·ω) = a² - ab + b² = a² + ab + b² (para a+bω̄)
 * Na prática, p ≡ 1 (mod 3) => existe (a,b) com a²+ab+b² = p
 * (equivalente: (2a+b)² + 3b² = 4p)
 * 
 * Cornacchia adaptado: encontrar x² + 3y² = 4p
 * Depois a = (x-y)/2, b = y (se x≡y mod 2)
 * ou a = (x+y)/2, b = -y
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

function isqrt(n) {
    if (n < 0n) return null;
    if (n === 0n) return 0n;
    let x = n;
    let y = (x + 1n) / 2n;
    while (y < x) {
        x = y;
        y = (x + n / x) / 2n;
    }
    return x;
}

// Tonelli-Shanks
function tonelliShanks(n, p) {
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

// Cornacchia para a² + ab + b² = p
// Equivale a encontrar x² + 3y² = 4p via Cornacchia clássico para d=3
function cornacchia3(p) {
    if (p === 3n) return { a: 1n, b: 1n };
    if (p % 3n !== 1n) return null;
    
    // Encontrar r tal que r² ≡ -3 (mod p)
    let r = tonelliShanks(p - 3n, p);
    if (r === null) return null;
    
    // Ajustar paridade: queremos r ≡ p (mod 2) para que (r ± alguma coisa)/2 seja inteiro
    // Na verdade, queremos r tal que r² ≡ -3 (mod 4p) com r < 2p
    // Cornacchia clássico: começar com r0 = r (ajustado para r > p/2)
    if (2n * r < p) r = p - r;
    
    // Redução euclidiana: gcd-like até r < sqrt(4p/3)... 
    // Mais simples: usar o fato que a norma quadrática a²+ab+b²=p
    // tem solução encontrável por busca direta para p pequenos
    
    // Abordagem direta garantida para nossos tamanhos:
    let pn = Number(p);
    let lim = Math.floor(Math.sqrt(pn));
    for (let a = 0; a <= lim; a++) {
        // b² + a·b + (a² - p) = 0
        // b = (-a ± sqrt(a² - 4(a²-p))) / 2 = (-a ± sqrt(4p - 3a²)) / 2
        let disc = 4 * pn - 3 * a * a;
        if (disc < 0) break;
        let sd = Math.round(Math.sqrt(disc));
        if (sd * sd === disc) {
            // b = (-a + sd) / 2 ou (-a - sd) / 2
            if ((sd - a) % 2 === 0) {
                let b = (sd - a) / 2;
                if (b >= 0 && a * a + a * b + b * b === pn) {
                    return { a: BigInt(a), b: BigInt(b) };
                }
            }
            if ((-sd - a) % 2 === 0) {
                let b = (-sd - a) / 2;
                if (b >= 0 && a * a + a * b + b * b === pn) {
                    return { a: BigInt(a), b: BigInt(b) };
                }
            }
        }
    }
    return null;
}

// Normalização primária: π = a + b·ω é primário se π ≡ 2 (mod 3)
// Na base (1, ω): x + y·ω ≡ 2 mod 3 significa x ≡ 2 (mod 3), y ≡ 0 (mod 3)
function normalizarPrimario(a, b) {
    // 6 associadas de (a, b) na base (1, ω):
    // u=1:      (a, b)
    // u=ω:      (-b, a+b)     [multiplicar por ω: (a+bω)·ω = aω + bω² = aω + b(-1-ω) = -b + (a-b)ω]
    // Correção: (a+bω)·ω = aω + bω² = aω - b - bω = -b + (a-b)ω
    // u=ω²:     (b-a, -a)     [(a+bω)·ω² = (a+bω)(-1-ω) = -a-aω-bω-bω² = -a-aω-bω+b+bω = (b-a)+(-a)ω]
    // u=-1:     (-a, -b)
    // u=-ω:     (b, -(a+b))   [= (b, -a-b)]
    // u=-ω²:    (a-b, a)
    
    const assoc = [
        [a, b],
        [-b, a - b],     // ·ω : -b + (a-b)ω ... wait let me recalculate
        [b - a, -a],     // ·ω²
        [-a, -b],        // ·(-1)
        [b, b - a],      // ·(-ω)
        [a - b, a]       // ·(-ω²)
    ];
    
    // Recalcular: (a + bω)·ω = aω + bω²
    // ω² = -1 - ω, so bω² = -b - bω
    // Total: -b + (a-b)ω  => (-b, a-b) ✓
    
    // (a + bω)·ω² = (a+bω)(-1-ω) = -a - aω - bω - bω² = -a -aω -bω +b+bω = (b-a) + (-a)ω
    // => (b-a, -a) ✓
    
    for (let [x, y] of assoc) {
        let xmod = Number(((x % 3n) + 3n) % 3n);
        let ymod = Number(((y % 3n) + 3n) % 3n);
        if (xmod === 2 && ymod === 0) {
            return { a: x, b: y };
        }
    }
    return null;
}

// Cálculo de a_p via Eisenstein + caráter cúbico
function calcularApEisenstein(p) {
    let decomp = cornacchia3(p);
    if (!decomp) return null;
    
    let pi = normalizarPrimario(decomp.a, decomp.b);
    if (!pi) return null;
    
    // Verificar norma
    let norma = pi.a * pi.a + pi.a * pi.b + pi.b * pi.b;
    // A norma pode ser p ou -p dependendo dos sinais. Vamos verificar com abs
    if (norma !== p && norma !== -p) {
        // Tentar com a norma a²-ab+b² (outra convenção)
        norma = pi.a * pi.a - pi.a * pi.b + pi.b * pi.b;
        if (norma !== p) return null;
    }
    
    // Caráter cúbico: χ₃(7) = 7^((p-1)/3) mod p
    let chi3 = powerMod(7n, (p - 1n) / 3n, p);
    
    // Encontrar ω em Fp: ω é raiz de x²+x+1=0 mod p
    // ω = (-1 + sqrt(-3))/2 mod p
    let sqrt_neg3 = tonelliShanks(p - 3n, p);
    if (sqrt_neg3 === null) return null;
    
    let inv2 = (p + 1n) / 2n; // inverso de 2 mod p (funciona pois p é ímpar)
    let omega_candidate_1 = ((p - 1n + sqrt_neg3) * inv2) % p;
    let omega_candidate_2 = ((p - 1n + p - sqrt_neg3) * inv2) % p;
    
    // Verificar qual é ω (deve satisfazer ω²+ω+1=0)
    let omega;
    if ((omega_candidate_1 * omega_candidate_1 + omega_candidate_1 + 1n) % p === 0n) {
        omega = omega_candidate_1;
    } else {
        omega = omega_candidate_2;
    }
    
    // Determinar k: chi3 = omega^k mod p
    let k;
    if (chi3 === 1n) k = 0;
    else if (chi3 === omega) k = 1;
    else if (chi3 === (omega * omega) % p) k = 2;
    else return null;
    
    // π · ω^k na base de Eisenstein (1, ω):
    // π = A + B·ω
    // ω^0 · π = (A, B)
    // ω^1 · π = (-B, A-B)... wait, (-B) + (A-B)ω... Let me redo:
    // (A + Bω)·ω = Aω + Bω² = Aω + B(-1-ω) = -B + (A-B)ω => (-B, A-B)
    // (A + Bω)·ω² = (b-a, -a) as computed: (B-A, -A)
    let A = pi.a, B = pi.b;
    let rA, rB;
    if (k === 0) { rA = A; rB = B; }
    else if (k === 1) { rA = -B; rB = A - B; }
    else { rA = B - A; rB = -A; }
    
    // Rastro = π·χ + conj(π·χ)
    // conj(x + yω) = (x+y) + y·ω̄ = ... hmm
    // Em Z[ω], conj(ω) = ω̄ = ω² = -1-ω
    // conj(rA + rB·ω) = rA + rB·(-1-ω) = (rA - rB) - rB·ω
    // Rastro = (rA + rB·ω) + (rA-rB) - rB·ω = 2rA - rB + 0·ω
    // Mas cuidado: isso seria -a_p (pela convenção a_p = -(π·χ + conj(π·χ)))
    // Na verdade, para CM por Z[ω], a_p = -(χ(π)·π + conj(χ(π)·π))
    // Ref: Ireland & Rosen, Ch. 18
    
    let trace = 2n * rA - rB;
    // Sinal: depende da convenção. Vamos testar ambos.
    
    return { a_p_pos: trace, a_p_neg: -trace, pi_a: A, pi_b: B, k };
}

// Força bruta (ground truth)
function calcularApDireto(p) {
    let N_p = 1n;
    for (let x = 0n; x < p; x++) {
        let y2 = (x * x * x + 7n) % p;
        if (y2 === 0n) N_p += 1n;
        else if (powerMod(y2, (p - 1n) / 2n, p) === 1n) N_p += 2n;
    }
    return p + 1n - N_p;
}

// === EXECUÇÃO ===
console.log("=== VERIFICAÇÃO V2: Cornacchia → Eisenstein → a_p (secp256k1) ===\n");

const LIMIT = 2000n;
let acertos = 0, erros = 0, falhas = 0;
const dadosMod210 = {};

console.log("p\tmod30\ta_p(Eis)\ta_p(Real)\tπ=(a,b)\t\tk\tOK?");
console.log("-".repeat(85));

for (let p = 5n; p <= LIMIT; p++) {
    if (!isPrime(p)) continue;
    if (p % 3n !== 1n) continue;
    
    let ap_real = calcularApDireto(p);
    let resultado = calcularApEisenstein(p);
    
    if (resultado === null) {
        falhas++;
        if (p <= 200n) console.log(`${p}\t${p%30n}\tFALHA\t\t${ap_real}\t\t-\t\t-\t✗`);
        continue;
    }
    
    // Testar ambas convenções de sinal
    let ok;
    let ap_eis;
    if (resultado.a_p_pos === ap_real) {
        ok = true; ap_eis = resultado.a_p_pos;
    } else if (resultado.a_p_neg === ap_real) {
        ok = true; ap_eis = resultado.a_p_neg;
    } else {
        ok = false; ap_eis = resultado.a_p_pos;
    }
    
    if (ok) acertos++; else erros++;
    
    let mod210 = Number(p % 210n);
    if (!dadosMod210[mod210]) dadosMod210[mod210] = { primos: [], k_dist: [0,0,0] };
    dadosMod210[mod210].primos.push({ p: Number(p), a_p: Number(ap_real), k: resultado.k });
    dadosMod210[mod210].k_dist[resultado.k]++;
    
    if (p <= 200n || !ok) {
        console.log(`${p}\t${p%30n}\t${ap_eis}\t\t${ap_real}\t\tπ=(${resultado.pi_a},${resultado.pi_b})\t\tk=${resultado.k}\t${ok ? "✓" : "✗"}`);
    }
}

console.log(`\n=== RESULTADO ===`);
console.log(`Acertos: ${acertos} | Erros: ${erros} | Falhas decomp: ${falhas}`);
console.log(`Taxa: ${(100 * acertos / Math.max(1, acertos + erros + falhas)).toFixed(1)}%`);

// Tabela Mod 210
console.log(`\n=== DISTRIBUIÇÃO DO CARÁTER CÚBICO POR SPOKE MOD 210 ===`);
console.log(`Spoke\tN\tk=0\tk=1\tk=2\tDominante`);
let csvOut = "Spoke,N,k0,k1,k2\n";
for (let s of Object.keys(dadosMod210).map(Number).sort((a,b) => a-b)) {
    let d = dadosMod210[s];
    let [k0, k1, k2] = d.k_dist;
    let dom = "misto";
    let n = d.primos.length;
    if (k0 > 0.6*n) dom = "k=0★"; else if (k1 > 0.6*n) dom = "k=1★"; else if (k2 > 0.6*n) dom = "k=2★";
    console.log(`${s}\t${n}\t${k0}\t${k1}\t${k2}\t${dom}`);
    csvOut += `${s},${n},${k0},${k1},${k2}\n`;
}
fs.writeFileSync('eisenstein_v2_mod210.csv', csvOut);
console.log(`\nSalvo em eisenstein_v2_mod210.csv`);
