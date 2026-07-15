const fs = require('fs');

/**
 * PROVA DO FILTRO PRIMORIAL: Variando B para confirmar
 * 
 * Se B=7 amplifica o primo 7 na engrenagem, então:
 * - B=1 deve amplificar o primo 1... (neutro)
 * - B=2 deve amplificar o primo 2
 * - B=5 deve amplificar o primo 5
 * - B=11 deve amplificar o primo 11
 * 
 * Isso provaria que a constante B da curva é literalmente
 * um "spoke selector" na roda primorial.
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

function calcularNp(B, p) {
    let N_p = 1n;
    for (let x = 0n; x < p; x++) {
        let y2 = (x * x * x + B) % p;
        if (y2 === 0n) N_p += 1n;
        else if (powerMod(y2, (p - 1n) / 2n, p) === 1n) N_p += 2n;
    }
    return Number(N_p);
}

// Primos pequenos para medir divisibilidade
const qPrimos = [2, 3, 5, 7, 11, 13];

// Curvas para testar: y² = x³ + B
const curvasB = [1n, 2n, 3n, 5n, 7n, 11n, 13n];

const LIMIT = 2000n;

console.log("═".repeat(90));
console.log("PROVA DO FILTRO PRIMORIAL: B da curva como spoke selector");
console.log("═".repeat(90));

console.log("\nPara cada curva y² = x³ + B, calculamos % de N_p divisível por q");
console.log("APENAS para primos turbulentos (p ≡ 1 mod 3, p ≠ B)\n");

// Header
let header = "B\\q\t";
for (let q of qPrimos) header += `q=${q}\t`;
header += "Assinatura";
console.log(header);
console.log("-".repeat(80));

const resultados = {};

for (let B of curvasB) {
    let divisibilidade = {};
    for (let q of qPrimos) divisibilidade[q] = { div: 0, total: 0 };
    
    for (let p = 5n; p <= LIMIT; p++) {
        if (!isPrime(p) || p % 3n !== 1n) continue;
        // Pular primos de má redução (onde 4·0³ + 27·B² = 27B² ≡ 0 mod p)
        if ((27n * B * B) % p === 0n) continue;
        
        let Np = calcularNp(B, p);
        
        for (let q of qPrimos) {
            divisibilidade[q].total++;
            if (Np % q === 0) divisibilidade[q].div++;
        }
    }
    
    let row = `B=${B}\t`;
    let maxExcesso = 0;
    let primoAmplificado = "-";
    
    for (let q of qPrimos) {
        let d = divisibilidade[q];
        let pct = d.total > 0 ? (100 * d.div / d.total) : 0;
        let esperado = 100 / q;
        let excesso = pct / esperado;
        row += `${pct.toFixed(1)}%\t`;
        
        if (q >= 5 && excesso > maxExcesso) {
            maxExcesso = excesso;
            primoAmplificado = `q=${q} (${excesso.toFixed(1)}×)`;
        }
    }
    row += primoAmplificado;
    console.log(row);
    
    resultados[Number(B)] = divisibilidade;
}

// Tabela de excesso normalizado
console.log("\n\n" + "═".repeat(90));
console.log("TABELA DE EXCESSO NORMALIZADO (observado / esperado)");
console.log("═".repeat(90));
console.log("Valores > 1.5 indicam amplificação significativa\n");

let header2 = "B\\q\t";
for (let q of qPrimos) header2 += `q=${q}\t`;
console.log(header2);
console.log("-".repeat(80));

for (let B of curvasB) {
    let row = `B=${B}\t`;
    let d = resultados[Number(B)];
    for (let q of qPrimos) {
        let pct = d[q].total > 0 ? (100 * d[q].div / d[q].total) : 0;
        let esperado = 100 / q;
        let excesso = pct / esperado;
        let marker = excesso > 1.5 ? " ★" : excesso > 1.2 ? " ↑" : excesso < 0.5 ? " ↓" : "";
        row += `${excesso.toFixed(2)}${marker}\t`;
    }
    console.log(row);
}
