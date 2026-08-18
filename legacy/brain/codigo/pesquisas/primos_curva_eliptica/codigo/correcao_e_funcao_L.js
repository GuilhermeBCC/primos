const fs = require('fs');

/**
 * CORREÇÃO DOS DISCRIMINANTES + FUNÇÃO-L
 * 
 * Problema anterior: as curvas para disc -11, -19, -43 estavam ERRADAS.
 * A curva "disc -43" (A=-7370, B=243528) era na verdade disc -67!
 * 
 * Curvas CM corretas (forma geral y² + a1·xy + a3·y = x³ + a2·x² + a4·x + a6):
 * disc -3:   y² = x³ + 1
 * disc -4:   y² = x³ + x  
 * disc -7:   y² + xy = x³ - x² - 2x - 1
 * disc -8:   y² = x³ - 4320x + 96768
 * disc -11:  y² + y = x³ - x² - 7x + 10
 * disc -19:  y² + y = x³ - 38x + 90
 * disc -43:  y² + y = x³ - 860x + 9707
 * disc -67:  y² + y = x³ - 7370x + 243528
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

function legendre(a, p) {
    a = ((a % p) + p) % p;
    if (a === 0n) return 0;
    return powerMod(a, (p - 1n) / 2n, p) === 1n ? 1 : -1;
}

// Conta pontos para y² = x³ + Ax + B (short Weierstrass)
function contarPontosShort(A, B, p) {
    let N = 1n;
    for (let x = 0n; x < p; x++) {
        let rhs = (x * x * x + A * x + B) % p;
        if (rhs < 0n) rhs += p;
        if (rhs === 0n) N += 1n;
        else if (powerMod(rhs, (p - 1n) / 2n, p) === 1n) N += 2n;
    }
    return Number(N);
}

// Conta pontos para y² + y = x³ + a2·x² + a4·x + a6
// Para cada x: y² + y - f(x) = 0, disc = 1 + 4f(x)
function contarPontosGeral(a2, a4, a6, p) {
    let N = 1n;
    for (let x = 0n; x < p; x++) {
        let fx = (x * x * x + a2 * x * x + a4 * x + a6) % p;
        if (fx < 0n) fx += p;
        let disc = (1n + 4n * fx) % p;
        if (disc < 0n) disc += p;
        if (disc === 0n) N += 1n;
        else if (powerMod(disc, (p - 1n) / 2n, p) === 1n) N += 2n;
    }
    return Number(N);
}

// Conta pontos para y² + xy = x³ + a2·x² + a4·x + a6
// Para cada x: y² + xy - f(x) = 0 onde f(x) = x³+a2x²+a4x+a6
// disc = x² + 4f(x)
function contarPontosXY(a2, a4, a6, p) {
    let N = 1n;
    for (let x = 0n; x < p; x++) {
        let fx = (x * x * x + a2 * x * x + a4 * x + a6) % p;
        if (fx < 0n) fx += p;
        let disc = (x * x + 4n * fx) % p;
        if (disc < 0n) disc += p;
        if (disc === 0n) N += 1n;
        else if (powerMod(disc, (p - 1n) / 2n, p) === 1n) N += 2n;
    }
    return Number(N);
}

const cmCurvas = [
    { tipo: "short", A: 0n, B: 1n, a2: 0n, a4: 0n, a6: 0n, disc: -3, nome: "disc -3" },
    { tipo: "short", A: 1n, B: 0n, a2: 0n, a4: 0n, a6: 0n, disc: -4, nome: "disc -4" },
    { tipo: "xy",    A: 0n, B: 0n, a2: -1n, a4: -2n, a6: -1n, disc: -7, nome: "disc -7" },
    { tipo: "short", A: -4320n, B: 96768n, a2: 0n, a4: 0n, a6: 0n, disc: -8, nome: "disc -8" },
    { tipo: "geral", A: 0n, B: 0n, a2: -1n, a4: -7n, a6: 10n, disc: -11, nome: "disc -11" },
    { tipo: "geral", A: 0n, B: 0n, a2: 0n, a4: -38n, a6: 90n, disc: -19, nome: "disc -19" },
    { tipo: "geral", A: 0n, B: 0n, a2: 0n, a4: -860n, a6: 9707n, disc: -43, nome: "disc -43" },
    { tipo: "geral", A: 0n, B: 0n, a2: 0n, a4: -7370n, a6: 243528n, disc: -67, nome: "disc -67" },
];

function contarPontos(curva, p) {
    if (curva.tipo === "short") return contarPontosShort(curva.A, curva.B, p);
    if (curva.tipo === "geral") return contarPontosGeral(curva.a2, curva.a4, curva.a6, p);
    if (curva.tipo === "xy")    return contarPontosXY(curva.a2, curva.a4, curva.a6, p);
}

const qPrimos = [5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43];
const LIMIT = 2000n;

// === PARTE 1: Verificar que as curvas têm o CM correto ===
console.log("═".repeat(90));
console.log("VERIFICAÇÃO: a_p = 0 quando (disc/p) = -1?");
console.log("═".repeat(90));

for (let curva of cmCurvas) {
    let d = BigInt(curva.disc);
    let zeros_inert = 0, total_inert = 0;
    let zeros_split = 0, total_split = 0;
    
    for (let p = 5n; p <= 500n; p++) {
        if (!isPrime(p)) continue;
        if (p === 2n || p === 3n) continue;
        let Np = contarPontos(curva, p);
        let ap = Number(p) + 1 - Np;
        let leg = legendre(d, p);
        
        if (leg === -1) { total_inert++; if (ap === 0) zeros_inert++; }
        else if (leg === 1) { total_split++; if (ap === 0) zeros_split++; }
    }
    
    let ok = zeros_inert === total_inert && zeros_split === 0;
    console.log(`${curva.nome.padEnd(12)} inert: ${zeros_inert}/${total_inert} zeros | split: ${zeros_split}/${total_split} zeros | ${ok ? "✅ CM CORRETO" : "❌ CM ERRADO"}`);
}

// === PARTE 2: Teste do ressonador com curvas corrigidas ===
console.log(`\n${"═".repeat(90)}`);
console.log("CONJECTURA DO RESSONADOR (curvas corrigidas)");
console.log("═".repeat(90));

for (let curva of cmCurvas) {
    let d = BigInt(curva.disc);
    let divisibilidade = {};
    for (let q of qPrimos) divisibilidade[q] = { div: 0, total: 0 };
    
    for (let p = 5n; p <= LIMIT; p++) {
        if (!isPrime(p)) continue;
        let Np = contarPontos(curva, p);
        for (let q of qPrimos) { divisibilidade[q].total++; if (Np % q === 0) divisibilidade[q].div++; }
    }
    
    let matches = 0, testes = 0;
    let sumSplit = 0, cSplit = 0, sumInert = 0, cInert = 0;
    
    for (let q of qPrimos) {
        if (Math.abs(curva.disc) % q === 0) continue;
        let leg = legendre(d, BigInt(q));
        let exc = divisibilidade[q].total > 0 ? (100*divisibilidade[q].div/divisibilidade[q].total)/(100/q) : 1;
        let prev = leg === 1 ? "AMP" : "SUP";
        let obs = exc > 1.2 ? "AMP" : exc < 0.8 ? "SUP" : "NEU";
        let match = (prev === "AMP" && obs === "AMP") || (prev === "SUP" && obs === "SUP");
        testes++; if (match) matches++;
        if (leg === 1) { sumSplit += exc; cSplit++; } else { sumInert += exc; cInert++; }
    }
    
    let ratio = (cSplit > 0 && cInert > 0) ? ((sumSplit/cSplit)/(sumInert/cInert)).toFixed(2) : "N/A";
    console.log(`${curva.nome.padEnd(12)} Match: ${matches}/${testes} (${(100*matches/testes).toFixed(0)}%) | Ratio: ${ratio}`);
}

// === PARTE 3: FUNÇÃO-L ===
console.log(`\n\n${"═".repeat(90)}`);
console.log("CONSTRUÇÃO DA FUNÇÃO-L: L(E, s) = Π (1 - a_p·p^(-s) + p^(1-2s))^(-1)");
console.log("═".repeat(90));

// Calculamos L(E, s) para s = 1, 1.5, 2, 3 usando produto de Euler parcial
function calcularFuncaoL(curva, s, maxPrimo) {
    let logL = 0; // Trabalhamos com log para evitar overflow
    
    for (let p = 2n; p <= maxPrimo; p++) {
        if (!isPrime(p)) continue;
        let pf = Number(p);
        let Np = contarPontos(curva, p);
        let ap = pf + 1 - Np;
        
        // Fator local: (1 - a_p·p^(-s) + p^(1-2s))^(-1)
        let ps = Math.pow(pf, -s);
        let fator = 1 - ap * ps + pf * ps * ps;
        
        if (fator > 0) logL -= Math.log(fator);
        else logL -= Math.log(Math.abs(fator)); // Cuidado com sinal
    }
    
    return Math.exp(logL);
}

console.log("\nL(E, s) calculada com produto de Euler parcial até p = 1000:");
console.log("Curva".padEnd(14) + "L(E,1)\t\tL(E,1.5)\tL(E,2)\t\tL(E,3)");
console.log("-".repeat(80));

let csvL = "disc,s,L_value\n";

for (let curva of cmCurvas.slice(0, 6)) { // Primeiras 6 para performance
    let L1   = calcularFuncaoL(curva, 1.0, 1000n);
    let L15  = calcularFuncaoL(curva, 1.5, 1000n);
    let L2   = calcularFuncaoL(curva, 2.0, 1000n);
    let L3   = calcularFuncaoL(curva, 3.0, 1000n);
    
    console.log(`${curva.nome.padEnd(14)}${L1.toFixed(6)}\t${L15.toFixed(6)}\t${L2.toFixed(6)}\t${L3.toFixed(6)}`);
    
    for (let [s, v] of [[1, L1], [1.5, L15], [2, L2], [3, L3]]) {
        csvL += `${curva.disc},${s},${v}\n`;
    }
}

// Convergência de L(E,1) vs número de primos usados
console.log("\n\nConvergência de L(E, s=1) para secp256k1 (disc -3):");
console.log("Primos até\tL(E,1)\t\tΔ relativo");
let prevL = 0;
for (let lim of [50n, 100n, 200n, 500n, 1000n, 2000n]) {
    let L = calcularFuncaoL(cmCurvas[0], 1.0, lim);
    let delta = prevL > 0 ? Math.abs(L - prevL) / prevL : 0;
    console.log(`${lim}\t\t${L.toFixed(8)}\t${(delta*100).toFixed(4)}%`);
    prevL = L;
}

// BSD: L(E,1) = 0 ↔ rank > 0
console.log("\n\nConjectura de Birch e Swinnerton-Dyer:");
console.log("Se L(E,1) ≠ 0, o rank da curva é 0 (finitos pontos racionais).");
console.log("Se L(E,1) = 0, o rank é > 0 (infinitos pontos racionais).\n");

for (let curva of cmCurvas.slice(0, 6)) {
    let L1 = calcularFuncaoL(curva, 1.0, 2000n);
    let status = Math.abs(L1) < 0.1 ? "L≈0 → rank > 0" : "L≠0 → rank = 0";
    console.log(`${curva.nome.padEnd(14)} L(E,1) = ${L1.toFixed(6)} → ${status}`);
}

fs.writeFileSync('funcao_L_dados.csv', csvL);
console.log(`\nDados salvos em funcao_L_dados.csv`);
