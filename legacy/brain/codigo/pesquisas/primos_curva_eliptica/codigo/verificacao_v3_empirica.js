const fs = require('fs');

/**
 * VERIFICAÇÃO V3: Abordagem pragmática e rigorosa
 * 
 * ESTRATÉGIA: Em vez de tentar reconstruir a_p algebricamente (que requer
 * controle perfeito de normalização), vamos usar a abordagem correta:
 * 
 * 1. Calcular a_p por contagem direta (ground truth, O(p))
 * 2. Decompor p = a² + ab + b² (norma de Eisenstein) por busca exaustiva  
 * 3. Verificar EMPIRICAMENTE qual relação existe entre (a,b) e a_p
 * 4. Cruzar com Mod 210
 * 
 * Isso é o método científico correto: observar primeiro, teorizar depois.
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

// Ground truth: contar pontos na curva y² = x³ + 7 mod p
function calcularApDireto(p) {
    let N_p = 1n; // ponto no infinito
    for (let x = 0n; x < p; x++) {
        let y2 = (x * x * x + 7n) % p;
        if (y2 === 0n) N_p += 1n;
        else if (powerMod(y2, (p - 1n) / 2n, p) === 1n) N_p += 2n;
    }
    return p + 1n - N_p;
}

// Encontrar TODAS as decomposições p = a² + ab + b² com a,b >= 0
function todasDecomposicoes(p) {
    let pn = Number(p);
    let lim = Math.floor(Math.sqrt(pn));
    let results = [];
    for (let a = 0; a <= lim; a++) {
        // b² + a·b + (a² - p) = 0
        // b = (-a + sqrt(4p - 3a²)) / 2
        let disc = 4 * pn - 3 * a * a;
        if (disc < 0) break;
        let sd = Math.round(Math.sqrt(disc));
        if (sd * sd === disc) {
            if ((-a + sd) % 2 === 0) {
                let b = (-a + sd) / 2;
                if (b >= 0 && a * a + a * b + b * b === pn) {
                    results.push({ a, b });
                }
            }
            if (sd > 0 && (-a - sd) % 2 === 0) {
                let b = (-a - sd) / 2;
                if (b >= 0 && a * a + a * b + b * b === pn) {
                    results.push({ a, b });
                }
            }
        }
    }
    return results;
}

// === EXECUÇÃO ===
console.log("=== V3: Mapeamento Empírico de a_p vs Decomposição de Eisenstein ===\n");

const LIMIT = 3000n;
let total = 0;
let semDecomp = 0;

// Para cada primo p ≡ 1 (mod 3), catalogar:
// - a_p (calculado diretamente)
// - Todas as decomposições (a, b)
// - Todas as expressões lineares possíveis de (a,b) que dão |a_p|
// - Cruzamento com mod 30 e mod 210

const dadosMod30 = {};

console.log("p\tmod30\ta_p\tDecomposições (a,b)\t\tRelação encontrada");
console.log("-".repeat(95));

for (let p = 7n; p <= LIMIT; p++) {
    if (!isPrime(p) || p % 3n !== 1n) continue;
    
    let ap = Number(calcularApDireto(p));
    let decomps = todasDecomposicoes(p);
    total++;
    
    if (decomps.length === 0) {
        semDecomp++;
        continue;
    }
    
    let mod30 = Number(p % 30n);
    if (!dadosMod30[mod30]) dadosMod30[mod30] = { count: 0, ap_sum: 0, ap_abs_sum: 0 };
    dadosMod30[mod30].count++;
    dadosMod30[mod30].ap_sum += ap;
    dadosMod30[mod30].ap_abs_sum += Math.abs(ap);
    
    // Para cada decomposição, testar relações lineares simples
    let relacoes = [];
    for (let { a, b } of decomps) {
        // Testar: a_p = ±(2a+b), ±(2b+a), ±(a-b), ±(2a-b), ±(a+2b), etc.
        let candidatos = [
            { expr: "2a+b", val: 2*a+b },
            { expr: "a+2b", val: a+2*b },
            { expr: "2a-b", val: 2*a-b },
            { expr: "a-2b", val: a-2*b },
            { expr: "2b-a", val: 2*b-a },
            { expr: "a+b",  val: a+b },
            { expr: "a-b",  val: a-b },
            { expr: "a",    val: a },
            { expr: "b",    val: b },
        ];
        for (let c of candidatos) {
            if (ap === c.val) relacoes.push(`(${a},${b}): a_p = +${c.expr} = ${c.val}`);
            if (ap === -c.val) relacoes.push(`(${a},${b}): a_p = -${c.expr} = ${-c.val}`);
        }
    }
    
    let decompStr = decomps.map(d => `(${d.a},${d.b})`).join(", ");
    let relStr = relacoes.length > 0 ? relacoes[0] : "???";
    
    if (Number(p) <= 500 || relacoes.length === 0) {
        console.log(`${p}\t${mod30}\t${ap}\t${decompStr}\t\t\t${relStr}`);
    }
}

console.log(`\n=== ESTATÍSTICAS ===`);
console.log(`Total primos p≡1(mod3): ${total}`);
console.log(`Sem decomposição: ${semDecomp}`);

console.log(`\n=== MÉDIA |a_p| POR SPOKE MOD 30 ===`);
console.log(`Spoke\tN\tΣa_p\tΣ|a_p|\t<|a_p|>`);
for (let s of [1, 7, 13, 19]) {
    let d = dadosMod30[s];
    if (d) {
        console.log(`${s}\t${d.count}\t${d.ap_sum}\t${d.ap_abs_sum}\t${(d.ap_abs_sum/d.count).toFixed(1)}`);
    }
}
