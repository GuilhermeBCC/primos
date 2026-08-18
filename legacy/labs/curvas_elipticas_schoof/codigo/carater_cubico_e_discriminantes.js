const fs = require('fs');

/**
 * CARÁTER CÚBICO CORRETO: Previsão de a_p sem contar pontos
 * 
 * Para y² = x³ + D sobre Fp com p ≡ 1 (mod 3):
 * 
 * 1. Decompor p = s² + st + t² (s ≤ t)
 *    → π = (s+t) + t·ω  (inteiro de Eisenstein, norma = p)
 *    → A = s+t, B = t  (na base {1, ω})
 * 
 * 2. Normalizar π para primário: A ≡ 2 (mod 3), B ≡ 0 (mod 3)
 * 
 * 3. Calcular χ₃(D) = D^((p-1)/3) mod p
 *    Identificar k tal que χ₃(D) = ω^k em Fp
 * 
 * 4. a_p depende de k:
 *    k=0: a_p = 2A - B  (= 2s + t)
 *    k=1: a_p = -(A + B) (= -(s + 2t))
 *    k=2: a_p = 2B - A  (= t - s)
 *    Mas pode ter sinal global a ser calibrado.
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

// Decomposição de Eisenstein: p = s² + st + t² com s ≤ t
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

// Normalização primária: encontrar associada com A ≡ 2 (mod 3), B ≡ 0 (mod 3)
// π = A + B·ω, as 6 associadas são obtidas multiplicando pelas unidades
function normalizarPrimario(A, B) {
    // (A+Bω)·1       = (A, B)
    // (A+Bω)·ω       = (-B, A-B)        [pois ω²=-1-ω]
    // (A+Bω)·ω²      = (B-A, -A)
    // (A+Bω)·(-1)    = (-A, -B)
    // (A+Bω)·(-ω)    = (B, B-A)
    // (A+Bω)·(-ω²)   = (A-B, A)
    const assoc = [
        [A, B],
        [-B, A - B],
        [B - A, -A],
        [-A, -B],
        [B, B - A],
        [A - B, A]
    ];
    
    for (let [x, y] of assoc) {
        let xmod = Number(((x % 3n) + 3n) % 3n);
        let ymod = Number(((y % 3n) + 3n) % 3n);
        if (xmod === 2 && ymod === 0) {
            return { A: x, B: y };
        }
    }
    return null;
}

// Encontrar ω em Fp: raiz de x² + x + 1 = 0
function encontrarOmegaFp(p) {
    // ω = (-1 + √(-3)) / 2 mod p
    let neg3 = p - 3n;
    // Raiz quadrada de -3 mod p
    let sqrt_neg3 = powerMod(neg3, (p + 1n) / 4n, p);
    // Verificar (caso p ≡ 3 mod 4, funciona direto; senão precisamos Tonelli-Shanks)
    if ((sqrt_neg3 * sqrt_neg3) % p !== neg3 % p) {
        // Tentar Tonelli-Shanks completo
        sqrt_neg3 = tonelliSqrt(neg3, p);
        if (sqrt_neg3 === null) return null;
    }
    
    let inv2 = (p + 1n) / 2n;
    let omega = ((p - 1n + sqrt_neg3) * inv2) % p;
    
    // Verificar: ω² + ω + 1 ≡ 0 (mod p)
    if ((omega * omega + omega + 1n) % p !== 0n) {
        omega = ((p - 1n + p - sqrt_neg3) * inv2) % p;
        if ((omega * omega + omega + 1n) % p !== 0n) return null;
    }
    return omega;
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

// Ground truth
function calcularApDireto(D, p) {
    let N_p = 1n;
    for (let x = 0n; x < p; x++) {
        let y2 = (x * x * x + D) % p;
        if (y2 === 0n) N_p += 1n;
        else if (powerMod(y2, (p - 1n) / 2n, p) === 1n) N_p += 2n;
    }
    return Number(p + 1n - N_p);
}

// === CALCULAR a_p VIA CARÁTER CÚBICO ===
function preverAp(D, p) {
    let decomp = decomporEisenstein(p);
    if (!decomp) return null;
    
    // π = (s+t) + t·ω na base de Eisenstein
    let rawA = decomp.s + decomp.t;
    let rawB = decomp.t;
    
    let pi = normalizarPrimario(rawA, rawB);
    if (!pi) return null;
    
    // Verificar norma: A² - AB + B² = p
    let norma = pi.A * pi.A - pi.A * pi.B + pi.B * pi.B;
    if (norma !== p) return null;
    
    // Caráter cúbico: χ₃(D) = D^((p-1)/3) mod p
    let chi3 = powerMod(D, (p - 1n) / 3n, p);
    
    // Encontrar ω em Fp
    let omega = encontrarOmegaFp(p);
    if (omega === null) return null;
    
    let omega2 = (omega * omega) % p;
    
    // Identificar k: chi3 = ω^k
    let k;
    if (chi3 === 1n) k = 0;
    else if (chi3 === omega) k = 1;
    else if (chi3 === omega2) k = 2;
    else return null;
    
    // Calcular rastro: Tr(ω^k · π)
    // π = A + B·ω
    // Tr(x + yω) = 2x - y  (pois ω + ω̄ = -1, logo Tr = 2Re - Im·(-1)... 
    //   na verdade, Tr(a+bω) = (a+bω) + (a+bω²) = 2a + b(ω+ω²) = 2a - b)
    
    let trA, trB; // componentes de ω^k · π
    if (k === 0) {
        trA = pi.A; trB = pi.B;
    } else if (k === 1) {
        // ω·(A+Bω) = Aω + Bω² = -B + (A-B)ω
        trA = -pi.B; trB = pi.A - pi.B;
    } else {
        // ω²·(A+Bω) = (B-A) + (-A)ω
        trA = pi.B - pi.A; trB = -pi.A;
    }
    
    let trace = 2n * trA - trB;
    
    // Testar ambas convenções de sinal
    return { pos: Number(trace), neg: Number(-trace), k };
}

// === EXECUÇÃO ===
console.log("═".repeat(90));
console.log("CARÁTER CÚBICO: Previsão algébrica de a_p para y² = x³ + D");
console.log("═".repeat(90));

const curvasD = [7n, 1n, 2n, 5n, 11n];
const LIMIT = 3000n;

for (let D of curvasD) {
    console.log(`\n── Curva y² = x³ + ${D} ──`);
    
    let acertosPos = 0, acertosNeg = 0, erros = 0, falhas = 0, total = 0;
    
    for (let p = 5n; p <= LIMIT; p++) {
        if (!isPrime(p) || p % 3n !== 1n) continue;
        if ((27n * D * D) % p === 0n) continue; // má redução
        
        let ap_real = calcularApDireto(D, p);
        let previsao = preverAp(D, p);
        total++;
        
        if (previsao === null) { falhas++; continue; }
        
        if (previsao.pos === ap_real) acertosPos++;
        else if (previsao.neg === ap_real) acertosNeg++;
        else erros++;
        
        // Mostrar primeiros exemplos
        if (total <= 8) {
            let match = previsao.pos === ap_real ? "✓(+)" : previsao.neg === ap_real ? "✓(-)" : "✗";
            console.log(`  p=${p}\treal=${ap_real}\tprev+=${previsao.pos}\tprev-=${previsao.neg}\tk=${previsao.k}\t${match}`);
        }
    }
    
    let convencao = acertosPos >= acertosNeg ? "POSITIVA" : "NEGATIVA";
    let acertos = Math.max(acertosPos, acertosNeg);
    
    console.log(`  → Total: ${total} | Acertos: ${acertos} (${(100*acertos/total).toFixed(1)}%) | Conv: ${convencao} | Falhas: ${falhas} | Erros: ${erros}`);
}

// === PARTE 2: Outros discriminantes CM ===
console.log("\n\n" + "═".repeat(90));
console.log("OUTROS DISCRIMINANTES CM: Cada anel gera um filtro diferente?");
console.log("═".repeat(90));

// Curvas CM com diferentes discriminantes:
// disc -3:  y² = x³ + D (A=0)     — já testado
// disc -4:  y² = x³ + Ax (B=0)    — CM por Z[i]
// disc -7:  y² = x³ - 35x - 98    — CM por Z[(1+√-7)/2]
// disc -8:  y² = x³ - 30x + 56    — CM por Z[√-2]
// disc -11: y² = x³ - 9504x + 365904  — CM por Z[(1+√-11)/2]

const cmCurvas = [
    { A: 0n,     B: 1n,     disc: -3,  nome: "disc -3 (Eisenstein)" },
    { A: 1n,     B: 0n,     disc: -4,  nome: "disc -4 (Gauss)" },
    { A: -35n,   B: -98n,   disc: -7,  nome: "disc -7" },
    { A: -30n,   B: 56n,    disc: -8,  nome: "disc -8" },
    { A: -120n,  B: 506n,   disc: -11, nome: "disc -11" },
    { A: -15n,   B: 22n,    disc: -12, nome: "disc -12" },
    { A: -595n,  B: 5586n,  disc: -19, nome: "disc -19" },
    { A: -7370n, B: 243528n,disc: -43, nome: "disc -43" },
];

function calcularNpGeral(A, B, p) {
    let N_p = 1n;
    for (let x = 0n; x < p; x++) {
        let y2 = (x * x * x + A * x + B) % p;
        if (y2 < 0n) y2 += p;
        if (y2 === 0n) N_p += 1n;
        else if (powerMod(y2, (p - 1n) / 2n, p) === 1n) N_p += 2n;
    }
    return Number(N_p);
}

const qPrimos = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43];
const LIMIT2 = 2000n;

console.log("\nExcesso normalizado de divisibilidade de N_p por q:");
let header = "Discriminante".padEnd(25);
for (let q of [2, 3, 5, 7, 11, 13, 17, 19]) header += `q=${q}\t`;
header += "Filtro detectado";
console.log(header);
console.log("-".repeat(130));

let csvData = "disc,nome,q,excesso,pct_obs,pct_esp\n";

for (let curva of cmCurvas) {
    let delta = -16n * (4n * curva.A * curva.A * curva.A + 27n * curva.B * curva.B);
    
    let divisibilidade = {};
    for (let q of qPrimos) divisibilidade[q] = { div: 0, total: 0 };
    
    // % de primos com a_p = 0 por classe
    let zero_count = 0, total_primos = 0;
    
    for (let p = 5n; p <= LIMIT2; p++) {
        if (!isPrime(p)) continue;
        if (((delta % p) + p) % p === 0n) continue;
        
        let Np = calcularNpGeral(curva.A, curva.B, p);
        let ap = Number(p) + 1 - Np;
        total_primos++;
        if (ap === 0) zero_count++;
        
        for (let q of qPrimos) {
            divisibilidade[q].total++;
            if (Np % q === 0) divisibilidade[q].div++;
        }
    }
    
    let row = curva.nome.padEnd(25);
    // Detectar filtro: agrupar excessos por q mod |disc|
    let excessos = {};
    for (let q of [2, 3, 5, 7, 11, 13, 17, 19]) {
        let d = divisibilidade[q];
        let pct = d.total > 0 ? (100 * d.div / d.total) : 0;
        let esperado = 100 / q;
        let excesso = pct / esperado;
        let marker = excesso > 1.5 ? "★" : excesso > 1.2 ? "↑" : excesso < 0.5 ? "↓" : " ";
        row += `${excesso.toFixed(2)}${marker}\t`;
        excessos[q] = excesso;
        
        csvData += `${curva.disc},${curva.nome},${q},${excesso.toFixed(4)},${pct.toFixed(2)},${esperado.toFixed(2)}\n`;
    }
    
    // Detectar padrão do filtro
    let filtro = "";
    let d = Math.abs(curva.disc);
    // Checar se q ≡ 1 (mod algo) são amplificados
    let amp = [], sup = [];
    for (let q of [5, 7, 11, 13, 17, 19]) {
        if (excessos[q] > 1.3) amp.push(q);
        if (excessos[q] < 0.7) sup.push(q);
    }
    if (amp.length > 0) filtro += `amp:[${amp}] `;
    if (sup.length > 0) filtro += `sup:[${sup}]`;
    
    row += filtro + ` (${zero_count}/${total_primos} zeros)`;
    console.log(row);
}

fs.writeFileSync('carater_cubico_e_discriminantes.csv', csvData);
console.log(`\nDados salvos em carater_cubico_e_discriminantes.csv`);
