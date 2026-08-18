const fs = require('fs');

/**
 * INVESTIGAÇÃO: O Filtro Mod 3 persiste quando A ≠ 0?
 * 
 * Curvas testadas: y² = x³ + Ax + B
 * 
 * Quando A=0, a curva tem CM por Z[ω] (discriminante -3).
 * Quando A≠0, essa simetria se QUEBRA.
 * 
 * Pergunta central: o filtro primorial (amplifica q≡1 mod 3,
 * suprime q≡2 mod 3) é propriedade do x³ ou da simetria CM?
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

function calcularNp(A, B, p) {
    let N_p = 1n; // ponto no infinito
    for (let x = 0n; x < p; x++) {
        let y2 = (x * x * x + A * x + B) % p;
        if (y2 < 0n) y2 += p;
        if (y2 === 0n) N_p += 1n;
        else if (powerMod(y2, (p - 1n) / 2n, p) === 1n) N_p += 2n;
    }
    return Number(N_p);
}

// Discriminante: Δ = -16(4A³ + 27B²)
function discriminante(A, B) {
    return -16n * (4n * A * A * A + 27n * B * B);
}

const qPrimos = [2, 3, 5, 7, 11, 13, 17, 19];

// Curvas com diferentes valores de A e B
const curvas = [
    // CM curves (A=0)
    { A: 0n, B: 7n,  nome: "secp256k1 (CM, A=0)" },
    { A: 0n, B: 1n,  nome: "CM pura (A=0, B=1)" },
    
    // Non-CM curves (A≠0) — genéricas
    { A: 1n,  B: 1n,  nome: "Genérica (A=1, B=1)" },
    { A: -1n, B: 1n,  nome: "Genérica (A=-1, B=1)" },
    { A: 2n,  B: 3n,  nome: "Genérica (A=2, B=3)" },
    { A: -7n, B: 10n, nome: "Genérica (A=-7, B=10)" },
    { A: 3n,  B: 5n,  nome: "Genérica (A=3, B=5)" },
    
    // CM by Z[i] (discriminant -4): A≠0, B=0
    { A: 1n,  B: 0n,  nome: "CM Z[i] (A=1, B=0)" },
    { A: -1n, B: 0n,  nome: "CM Z[i] (A=-1, B=0)" },
];

const LIMIT = 2000n;

console.log("═".repeat(100));
console.log("INVESTIGAÇÃO: O Filtro Primorial Muda com A ≠ 0?");
console.log("═".repeat(100));

// === TESTE 1: O silêncio (a_p = 0) persiste? ===
console.log("\n╔══════════════════════════════════════════════════════════════════╗");
console.log("║  TESTE 1: % de primos com a_p = 0 por classe mod 3            ║");
console.log("╚══════════════════════════════════════════════════════════════════╝\n");

console.log("Curva".padEnd(30) + "% a_p=0 (p≡1 mod3)\t% a_p=0 (p≡2 mod3)");
console.log("-".repeat(80));

for (let curva of curvas) {
    let delta = discriminante(curva.A, curva.B);
    
    let zero_mod1 = 0, total_mod1 = 0;
    let zero_mod2 = 0, total_mod2 = 0;
    
    for (let p = 5n; p <= LIMIT; p++) {
        if (!isPrime(p)) continue;
        // Pular má redução
        if (delta % p === 0n) continue;
        
        let Np = calcularNp(curva.A, curva.B, p);
        let ap = Number(p) + 1 - Np;
        
        if (p % 3n === 1n) {
            total_mod1++;
            if (ap === 0) zero_mod1++;
        } else if (p % 3n === 2n) {
            total_mod2++;
            if (ap === 0) zero_mod2++;
        }
    }
    
    let pct1 = total_mod1 > 0 ? (100 * zero_mod1 / total_mod1).toFixed(1) : "N/A";
    let pct2 = total_mod2 > 0 ? (100 * zero_mod2 / total_mod2).toFixed(1) : "N/A";
    
    console.log(`${curva.nome.padEnd(30)}${pct1}%\t\t\t${pct2}%`);
}

// === TESTE 2: Divisibilidade de N_p por primos pequenos ===
console.log("\n\n╔══════════════════════════════════════════════════════════════════╗");
console.log("║  TESTE 2: Excesso Normalizado de divisibilidade (obs/esperado) ║");
console.log("║  Apenas primos turbulentos (p ≡ 1 mod 3)                       ║");
console.log("╚══════════════════════════════════════════════════════════════════╝\n");

let header = "Curva".padEnd(30);
for (let q of qPrimos) header += `q=${q}\t`;
console.log(header);
console.log("-".repeat(120));

for (let curva of curvas) {
    let delta = discriminante(curva.A, curva.B);
    let divisibilidade = {};
    for (let q of qPrimos) divisibilidade[q] = { div: 0, total: 0 };
    
    for (let p = 5n; p <= LIMIT; p++) {
        if (!isPrime(p) || p % 3n !== 1n) continue;
        if (delta % p === 0n) continue;
        
        let Np = calcularNp(curva.A, curva.B, p);
        for (let q of qPrimos) {
            divisibilidade[q].total++;
            if (Np % q === 0) divisibilidade[q].div++;
        }
    }
    
    let row = curva.nome.padEnd(30);
    for (let q of qPrimos) {
        let d = divisibilidade[q];
        let pct = d.total > 0 ? (100 * d.div / d.total) : 0;
        let esperado = 100 / q;
        let excesso = pct / esperado;
        let marker = excesso > 1.5 ? "★" : excesso > 1.2 ? "↑" : excesso < 0.5 ? "↓" : " ";
        row += `${excesso.toFixed(2)}${marker}\t`;
    }
    console.log(row);
}

// === TESTE 3: TODOS os primos (não apenas p≡1 mod 3) ===
console.log("\n\n╔══════════════════════════════════════════════════════════════════╗");
console.log("║  TESTE 3: Excesso Normalizado — TODOS os primos               ║");
console.log("╚══════════════════════════════════════════════════════════════════╝\n");

header = "Curva".padEnd(30);
for (let q of qPrimos) header += `q=${q}\t`;
console.log(header);
console.log("-".repeat(120));

for (let curva of curvas) {
    let delta = discriminante(curva.A, curva.B);
    let divisibilidade = {};
    for (let q of qPrimos) divisibilidade[q] = { div: 0, total: 0 };
    
    for (let p = 5n; p <= LIMIT; p++) {
        if (!isPrime(p)) continue;
        if (delta % p === 0n) continue;
        
        let Np = calcularNp(curva.A, curva.B, p);
        for (let q of qPrimos) {
            divisibilidade[q].total++;
            if (Np % q === 0) divisibilidade[q].div++;
        }
    }
    
    let row = curva.nome.padEnd(30);
    for (let q of qPrimos) {
        let d = divisibilidade[q];
        let pct = d.total > 0 ? (100 * d.div / d.total) : 0;
        let esperado = 100 / q;
        let excesso = pct / esperado;
        let marker = excesso > 1.5 ? "★" : excesso > 1.2 ? "↑" : excesso < 0.5 ? "↓" : " ";
        row += `${excesso.toFixed(2)}${marker}\t`;
    }
    console.log(row);
}

// === TESTE 4: Padrão por classe mod 3 do q (a questão central) ===
console.log("\n\n╔══════════════════════════════════════════════════════════════════╗");
console.log("║  TESTE 4: Excesso médio agrupado por q mod 3                   ║");
console.log("║  Todos os primos. Se o filtro é do x³, q≡1(3) > q≡2(3)        ║");
console.log("╚══════════════════════════════════════════════════════════════════╝\n");

console.log("Curva".padEnd(30) + "Média(q≡1 mod3)\t\tMédia(q≡2 mod3)\t\tRatio");
console.log("-".repeat(90));

for (let curva of curvas) {
    let delta = discriminante(curva.A, curva.B);
    let divisibilidade = {};
    for (let q of qPrimos) divisibilidade[q] = { div: 0, total: 0 };
    
    for (let p = 5n; p <= LIMIT; p++) {
        if (!isPrime(p)) continue;
        if (delta % p === 0n) continue;
        
        let Np = calcularNp(curva.A, curva.B, p);
        for (let q of qPrimos) {
            divisibilidade[q].total++;
            if (Np % q === 0) divisibilidade[q].div++;
        }
    }
    
    // q ≡ 1 (mod 3): 7, 13, 19
    // q ≡ 2 (mod 3): 2, 5, 11, 17
    // q ≡ 0 (mod 3): 3
    let sum1 = 0, count1 = 0;
    let sum2 = 0, count2 = 0;
    
    for (let q of qPrimos) {
        if (q === 2 || q === 3) continue; // Pular 2 e 3 (comportamento especial)
        let d = divisibilidade[q];
        let pct = d.total > 0 ? (100 * d.div / d.total) : 0;
        let excesso = pct / (100 / q);
        
        if (q % 3 === 1) { sum1 += excesso; count1++; } // 7, 13, 19
        else if (q % 3 === 2) { sum2 += excesso; count2++; } // 5, 11, 17
    }
    
    let media1 = count1 > 0 ? (sum1 / count1).toFixed(3) : "N/A";
    let media2 = count2 > 0 ? (sum2 / count2).toFixed(3) : "N/A";
    let ratio = (count1 > 0 && count2 > 0) ? (sum1/count1 / (sum2/count2)).toFixed(2) : "N/A";
    
    console.log(`${curva.nome.padEnd(30)}${media1}\t\t\t${media2}\t\t\t${ratio}`);
}
