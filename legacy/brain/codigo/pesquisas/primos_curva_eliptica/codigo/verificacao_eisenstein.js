const fs = require('fs');

/**
 * VERIFICAÇÃO RIGOROSA: secp256k1 via Inteiros de Eisenstein
 * 
 * Corrigindo os erros dos scripts anteriores:
 * 
 * 1. A forma CORRETA para CM com discriminante -3 é a norma de Eisenstein:
 *    p = a² - a·b + b²  (norma de π = a + b·ω, onde ω = e^(2πi/3))
 *    NÃO p = m² + 3n² (que só cobre metade dos primos ≡ 1 mod 3)
 * 
 * 2. Para secp256k1 (y² = x³ + 7), a fórmula exata do rastro é:
 *    a_p = π·χ(π) + conj(π·χ(π))
 *    onde χ é o caráter cúbico (não sêxtuplo!) de 7 mod π.
 *    Isso equivale a: escolher π primário (π ≡ 2 mod 3),
 *    calcular χ₃(7) = 7^((p-1)/3) mod p, e então
 *    a_p = 2·Re(π · χ₃(7))
 * 
 * 3. NENHUMA iteração sobre pontos da curva. Cálculo 100% algébrico.
 */

// === UTILIDADES BigInt ===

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

// === FATORAÇÃO DE EISENSTEIN ===
// Encontra π = a + b·ω tal que N(π) = a² - ab + b² = p
// Usando o algoritmo de Cornacchia para d = -3
function cornacchiaEisenstein(p) {
    if (p === 3n) return { a: 1n, b: 1n }; // special case
    
    // Passo 1: Encontrar raiz quadrada de -3 mod p
    // -3 ≡ p - 3 mod p. Precisamos de r tal que r² ≡ -3 (mod p)
    // Usando Tonelli-Shanks simplificado (p > 2)
    let r = tonelliShanks(p - 3n, p);
    if (r === null) return null;
    
    // Garantir r > p/2
    if (2n * r < p) r = p - r;
    
    // Passo 2: Algoritmo de Euclides até r < sqrt(p)
    let sqrtP = isqrt(p);
    let r0 = p;
    let r1 = r;
    while (r1 > sqrtP) {
        let tmp = r0 % r1;
        r0 = r1;
        r1 = tmp;
    }
    
    // Passo 3: a = r1, b tal que p = a² - ab + b²
    // p - r1² = r1·b·(-1) + b² => b² - r1·b + (r1² - p) = 0
    // Discriminante: r1² - 4(r1² - p) = 4p - 3·r1²
    let disc = 4n * p - 3n * r1 * r1;
    if (disc < 0n) return null;
    let sqrtDisc = isqrt(disc);
    if (sqrtDisc * sqrtDisc !== disc) return null;
    
    let b_num = r1 + sqrtDisc;
    if (b_num % 2n !== 0n) {
        b_num = r1 - sqrtDisc;
        if (b_num < 0n) b_num = -b_num;
    }
    if (b_num % 2n !== 0n) return null;
    let b = b_num / 2n;
    let a = r1;
    
    // Verificação
    if (a * a - a * b + b * b !== p) {
        // Tentar a outra raiz
        b = (r1 - sqrtDisc);
        if (b < 0n) b = -b;
        b = b / 2n;
        if (a * a - a * b + b * b !== p) return null;
    }
    
    return { a, b };
}

// Raiz quadrada inteira (floor)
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

// Tonelli-Shanks para raiz quadrada modular
function tonelliShanks(n, p) {
    n = ((n % p) + p) % p;
    if (n === 0n) return 0n;
    
    // Verificar se n é resíduo quadrático
    if (powerMod(n, (p - 1n) / 2n, p) !== 1n) return null;
    
    // Caso simples: p ≡ 3 (mod 4)
    if (p % 4n === 3n) {
        return powerMod(n, (p + 1n) / 4n, p);
    }
    
    // Caso geral
    let q = p - 1n;
    let s = 0n;
    while (q % 2n === 0n) { q /= 2n; s++; }
    
    // Encontrar não-resíduo
    let z = 2n;
    while (powerMod(z, (p - 1n) / 2n, p) !== p - 1n) z++;
    
    let M = s;
    let c = powerMod(z, q, p);
    let t = powerMod(n, q, p);
    let R = powerMod(n, (q + 1n) / 2n, p);
    
    while (true) {
        if (t === 0n) return 0n;
        if (t === 1n) return R;
        
        let i = 1n;
        let tmp = (t * t) % p;
        while (tmp !== 1n) { tmp = (tmp * tmp) % p; i++; }
        
        let b = c;
        for (let j = 0n; j < M - i - 1n; j++) b = (b * b) % p;
        
        M = i;
        c = (b * b) % p;
        t = (t * c) % p;
        R = (R * b) % p;
    }
}

// === NORMALIZAÇÃO PRIMÁRIA ===
// Um inteiro de Eisenstein π = a + b·ω é "primário" se π ≡ 2 (mod 3)
// Na representação (a, b), isso significa a ≡ 2 (mod 3) e b ≡ 0 (mod 3)
function normalizarPrimario(a, b) {
    // As 6 unidades de Z[ω] são: ±1, ±ω, ±ω²
    // Multiplicar por elas dá as 6 associadas:
    // (a,b), (-b, a-b), (b-a, -a), (-a, -b), (b, b-a), (a-b, a)
    const assoc = [
        [a, b],
        [-b, a - b],
        [b - a, -a],
        [-a, -b],
        [b, b - a],
        [a - b, a]
    ];
    
    for (let [x, y] of assoc) {
        let xmod = ((x % 3n) + 3n) % 3n;
        let ymod = ((y % 3n) + 3n) % 3n;
        if (xmod === 2n && ymod === 0n) {
            return { a: x, b: y };
        }
    }
    return null; // Não deveria acontecer
}

// === CÁLCULO DO RASTRO a_p VIA CARÁTER CÚBICO ===
// Para y² = x³ + D sobre Fp (p ≡ 1 mod 3):
// a_p = π·χ₃(D) + conj(π·χ₃(D))  onde π é primário
// χ₃(D) = D^((p-1)/3) mod p, que é uma raiz cúbica da unidade em Fp
function calcularApEisenstein(p) {
    // 1. Fatorar p em Z[ω]
    let decomp = cornacchiaEisenstein(p);
    if (!decomp) return null;
    
    // 2. Normalizar para π primário
    let pi = normalizarPrimario(decomp.a, decomp.b);
    if (!pi) return null;
    
    // 3. Calcular χ₃(D) = D^((p-1)/3) mod p
    let chi3 = powerMod(7n, (p - 1n) / 3n, p);
    // chi3 é 1, ω_p, ou ω_p² em Fp
    
    // 4. Precisamos encontrar ω em Fp (raiz primitiva cúbica de 1)
    // ω satisfaz ω² + ω + 1 = 0, ou seja, ω = (-1 + sqrt(-3))/2 mod p
    let sqrt_neg3 = tonelliShanks(p - 3n, p);
    if (sqrt_neg3 === null) return null;
    
    // Duas possíveis raízes cúbicas:
    let omega_p_1 = ((p - 1n + sqrt_neg3) * powerMod(2n, p - 2n, p)) % p;
    let omega_p_2 = ((p - 1n - sqrt_neg3 + p) * powerMod(2n, p - 2n, p)) % p;
    
    // 5. Identificar qual potência de ω corresponde a chi3
    // chi3 = 1 => k=0, chi3 = ω => k=1, chi3 = ω² => k=2
    let k;
    if (chi3 === 1n) {
        k = 0;
    } else if (chi3 === omega_p_1) {
        k = 1;
    } else if (chi3 === omega_p_2) {
        k = 2;
    } else {
        // Pode ser a outra escolha de sqrt(-3)
        return null;
    }
    
    // 6. Calcular π · ω^k no plano de Eisenstein
    // ω^0 = (1, 0), ω^1 = (0, 1), ω^2 = (-1, -1) na base (1, ω)
    let pa = pi.a, pb = pi.b;
    let ra, rb;
    if (k === 0) {
        ra = pa; rb = pb;         // π · 1
    } else if (k === 1) {
        ra = -pb; rb = pa - pb;   // π · ω
    } else {
        ra = pb - pa; rb = -pa;   // π · ω²
    }
    
    // 7. a_p = Tr(π · χ₃) = (π·χ₃) + conj(π·χ₃) = 2·Re(ra + rb·ω)
    // Na base de Eisenstein: Re(x + y·ω) = x - y/2
    // Então Tr = 2x - y = 2·ra - rb
    let a_p = 2n * ra - rb;
    
    return { a_p, pi_a: pi.a, pi_b: pi.b, k };
}

// === CÁLCULO DIRETO (FORÇA BRUTA) PARA VALIDAÇÃO ===
function calcularApDireto(p) {
    let N_p = 1n;
    for (let x = 0n; x < p; x++) {
        let y2 = (x * x * x + 7n) % p;
        if (y2 === 0n) N_p += 1n;
        else if (powerMod(y2, (p - 1n) / 2n, p) === 1n) N_p += 2n;
    }
    return p + 1n - N_p;
}

// === EXECUÇÃO PRINCIPAL ===

console.log("=== VERIFICAÇÃO RIGOROSA: Eisenstein vs Força Bruta (secp256k1) ===\n");

const LIMIT = 2000n;
let acertos = 0, erros = 0, falhas = 0;

// Dados para análise mod 210
const dadosMod210 = {};

console.log("p\tmod210\ta_p(Eis)\ta_p(Real)\tπ=(a,b)\t\tk\tOK?");
console.log("-".repeat(85));

for (let p = 5n; p <= LIMIT; p++) {
    if (!isPrime(p)) continue;
    if (p % 3n !== 1n) continue; // Apenas p ≡ 1 mod 3
    
    let resultado = calcularApEisenstein(p);
    let ap_real = calcularApDireto(p);
    
    if (resultado === null) {
        falhas++;
        console.log(`${p}\t-\tFALHA\t\t${ap_real}\t\t-\t\t-\t✗`);
        continue;
    }
    
    let ok = resultado.a_p === ap_real;
    if (ok) acertos++; else erros++;
    
    let mod210 = Number(p % 210n);
    
    // Registrar para análise
    if (!dadosMod210[mod210]) dadosMod210[mod210] = { primos: [], k_dist: [0, 0, 0] };
    dadosMod210[mod210].primos.push({
        p: Number(p),
        a_p: Number(ap_real),
        pi_a: Number(resultado.pi_a),
        pi_b: Number(resultado.pi_b),
        k: resultado.k
    });
    dadosMod210[mod210].k_dist[resultado.k]++;
    
    if (p <= 200n || !ok) {
        console.log(`${p}\t${mod210}\t${resultado.a_p}\t\t${ap_real}\t\tπ=(${resultado.pi_a},${resultado.pi_b})\t\tk=${resultado.k}\t${ok ? "✓" : "✗ ERRO"}`);
    }
}

console.log(`\n=== RESULTADO DA VALIDAÇÃO ===`);
console.log(`Acertos: ${acertos}/${acertos + erros + falhas}`);
console.log(`Erros:   ${erros}`);
console.log(`Falhas de decomposição: ${falhas}`);
console.log(`Taxa:    ${(100 * acertos / (acertos + erros + falhas)).toFixed(1)}%`);

// === ANÁLISE MOD 210: Distribuição do Caráter Cúbico k ===
console.log(`\n=== ASSINATURA PRIMORIAL MOD 210: Distribuição do Caráter Cúbico ===`);
console.log(`Spoke\tPrimos\tk=0\tk=1\tk=2\tDominante?`);

let csvOut = "Spoke_Mod210,Primos,k0,k1,k2,Entropia\n";
for (let spoke of Object.keys(dadosMod210).map(Number).sort((a,b) => a-b)) {
    let d = dadosMod210[spoke];
    let total = d.primos.length;
    let [k0, k1, k2] = d.k_dist;
    
    // Entropia de Shannon para medir "pureza" do spoke
    let probs = [k0, k1, k2].map(x => x / total).filter(x => x > 0);
    let entropia = -probs.reduce((s, p) => s + p * Math.log2(p), 0);
    
    let dominante = "Misto";
    if (k0 > 0.6 * total) dominante = "k=0 ★";
    else if (k1 > 0.6 * total) dominante = "k=1 ★";
    else if (k2 > 0.6 * total) dominante = "k=2 ★";
    
    console.log(`${spoke}\t${total}\t${k0}\t${k1}\t${k2}\t${dominante} (H=${entropia.toFixed(2)})`);
    csvOut += `${spoke},${total},${k0},${k1},${k2},${entropia.toFixed(4)}\n`;
}

fs.writeFileSync('verificacao_eisenstein_mod210.csv', csvOut);
console.log(`\nDados salvos em 'verificacao_eisenstein_mod210.csv'`);
