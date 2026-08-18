const fs = require('fs');

/**
 * CONJECTURA DO RESSONADOR: O filtro CM amplifica exatamente os
 * primos q que "splitam" no corpo CM Q(√d)?
 * 
 * Um primo q splita em Q(√d) sse o símbolo de Legendre (d/q) = 1.
 * 
 * Previsão: para cada disc d, os primos q com (d/q) = 1 devem ser
 * amplificados (excesso > 1), e os com (d/q) = -1 suprimidos.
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

// Símbolo de Legendre (a/p)
function legendre(a, p) {
    a = ((a % p) + p) % p;
    if (a === 0n) return 0;
    let result = powerMod(a, (p - 1n) / 2n, p);
    return result === 1n ? 1 : -1;
}

function calcularNp(A, B, p) {
    let N_p = 1n;
    for (let x = 0n; x < p; x++) {
        let y2 = (x * x * x + A * x + B) % p;
        if (y2 < 0n) y2 += p;
        if (y2 === 0n) N_p += 1n;
        else if (powerMod(y2, (p - 1n) / 2n, p) === 1n) N_p += 2n;
    }
    return Number(N_p);
}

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

const qPrimos = [5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
const LIMIT = 2000n;

console.log("═".repeat(100));
console.log("TESTE DA CONJECTURA DO RESSONADOR");
console.log("Se (disc/q) = +1 → q amplificado. Se (disc/q) = -1 → q suprimido.");
console.log("═".repeat(100));

let csvData = "disc,q,legendre,excesso,previsao,observado,match\n";
let totalMatchs = 0, totalTestes = 0;

for (let curva of cmCurvas) {
    let delta = -16n * (4n * curva.A * curva.A * curva.A + 27n * curva.B * curva.B);
    let d = BigInt(curva.disc);
    
    // Calcular excesso para cada q
    let divisibilidade = {};
    for (let q of qPrimos) divisibilidade[q] = { div: 0, total: 0 };
    
    for (let p = 5n; p <= LIMIT; p++) {
        if (!isPrime(p)) continue;
        if (((delta % p) + p) % p === 0n) continue;
        
        let Np = calcularNp(curva.A, curva.B, p);
        for (let q of qPrimos) {
            divisibilidade[q].total++;
            if (Np % q === 0) divisibilidade[q].div++;
        }
    }
    
    console.log(`\n── ${curva.nome} ──`);
    console.log("q\t(d/q)\tExcesso\t\tPrevisão\tObservado\tMatch?");
    
    let matches = 0, testes = 0;
    
    for (let q of qPrimos) {
        let qBig = BigInt(q);
        // Pular q que divide o discriminante
        if (Math.abs(curva.disc) % q === 0) continue;
        
        let leg = legendre(d, qBig);
        let dd = divisibilidade[q];
        let pct = dd.total > 0 ? (100 * dd.div / dd.total) : 0;
        let esperado = 100 / q;
        let excesso = pct / esperado;
        
        let previsao = leg === 1 ? "AMP" : "SUP";
        let observado = excesso > 1.2 ? "AMP" : excesso < 0.8 ? "SUP" : "NEU";
        let match = (previsao === "AMP" && observado === "AMP") || 
                    (previsao === "SUP" && observado === "SUP");
        
        testes++;
        if (match) matches++;
        totalTestes++;
        if (match) totalMatchs++;
        
        let matchStr = match ? "✓" : observado === "NEU" ? "~" : "✗";
        console.log(`${q}\t${leg === 1 ? "+1" : "-1"}\t${excesso.toFixed(2)}\t\t${previsao}\t\t${observado}\t\t${matchStr}`);
        
        csvData += `${curva.disc},${q},${leg},${excesso.toFixed(4)},${previsao},${observado},${match}\n`;
    }
    
    console.log(`  → Match: ${matches}/${testes} (${(100*matches/testes).toFixed(0)}%)`);
}

console.log(`\n${"═".repeat(100)}`);
console.log(`RESULTADO GLOBAL: ${totalMatchs}/${totalTestes} matches (${(100*totalMatchs/totalTestes).toFixed(1)}%)`);

// Análise mais fina: excesso médio para q split vs q inert
console.log(`\n\n${"═".repeat(100)}`);
console.log("EXCESSO MÉDIO: (d/q)=+1 (split) vs (d/q)=-1 (inert)");
console.log("═".repeat(100));

console.log("\nDiscriminante\t\t\t<Exc> split\t<Exc> inert\tRatio split/inert");

for (let curva of cmCurvas) {
    let delta = -16n * (4n * curva.A * curva.A * curva.A + 27n * curva.B * curva.B);
    let d = BigInt(curva.disc);
    
    let divisibilidade = {};
    for (let q of qPrimos) divisibilidade[q] = { div: 0, total: 0 };
    
    for (let p = 5n; p <= LIMIT; p++) {
        if (!isPrime(p)) continue;
        if (((delta % p) + p) % p === 0n) continue;
        let Np = calcularNp(curva.A, curva.B, p);
        for (let q of qPrimos) {
            divisibilidade[q].total++;
            if (Np % q === 0) divisibilidade[q].div++;
        }
    }
    
    let sumSplit = 0, countSplit = 0;
    let sumInert = 0, countInert = 0;
    
    for (let q of qPrimos) {
        let qBig = BigInt(q);
        if (Math.abs(curva.disc) % q === 0) continue;
        
        let leg = legendre(d, qBig);
        let dd = divisibilidade[q];
        let excesso = dd.total > 0 ? (100 * dd.div / dd.total) / (100 / q) : 1;
        
        if (leg === 1) { sumSplit += excesso; countSplit++; }
        else { sumInert += excesso; countInert++; }
    }
    
    let avgSplit = countSplit > 0 ? (sumSplit / countSplit).toFixed(3) : "N/A";
    let avgInert = countInert > 0 ? (sumInert / countInert).toFixed(3) : "N/A";
    let ratio = (countSplit > 0 && countInert > 0) ? 
        ((sumSplit/countSplit) / (sumInert/countInert)).toFixed(2) : "N/A";
    
    console.log(`${curva.nome.padEnd(25)}\t${avgSplit}\t\t${avgInert}\t\t${ratio}`);
}

fs.writeFileSync('conjectura_ressonador.csv', csvData);
console.log(`\nDados salvos em conjectura_ressonador.csv`);
