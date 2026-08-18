const fs = require('fs');

/**
 * ANÁLISE PROFUNDA DAS ENGRENAGENS: O que cada primo "vê" na curva
 * 
 * Dados da V5:
 * - p ≡ 2 (mod 3): N_p = p+1 SEMPRE. Grupo cíclico Z/(p+1). Ratio → 1.
 * - p ≡ 1 (mod 3): N_p oscila. Grupo pode ser cíclico ou não.
 * 
 * FOCO: Os primos p ≡ 1 (mod 3) onde o grupo NÃO é cíclico.
 * Nesses casos, E(Fp) ≅ Z/d × Z/d' (dois "eixos").
 * 
 * Hipótese: A estrutura bi-cíclica aparece quando N_p é divisível por
 * um quadrado perfeito, e a "forma" do grupo depende de como p se
 * decompõe na grade de Eisenstein.
 * 
 * Também: para os primos silenciosos (p≡2 mod 3), N_p = p+1.
 * Qual a ESTRUTURA INTERNA de Z/(p+1)? 
 * O fator p+1 é ele mesmo um produto primorial?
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

function fatorar(n) {
    let fatores = [];
    let d = 2;
    while (d * d <= n) {
        let count = 0;
        while (n % d === 0) { n /= d; count++; }
        if (count > 0) fatores.push([d, count]);
        d++;
    }
    if (n > 1) fatores.push([n, 1]);
    return fatores;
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

function calcularApDireto(p) {
    let N_p = 1n;
    for (let x = 0n; x < p; x++) {
        let y2 = (x * x * x + 7n) % p;
        if (y2 === 0n) N_p += 1n;
        else if (powerMod(y2, (p - 1n) / 2n, p) === 1n) N_p += 2n;
    }
    return { N_p: Number(N_p), a_p: Number(p + 1n - N_p) };
}

console.log("═".repeat(90));
console.log("ANÁLISE 1: Primos Silenciosos (p ≡ 2 mod 3) — O Espelho Primorial de p+1");
console.log("═".repeat(90));
console.log("\nPara esses primos, N_p = p+1 sempre. Mas p+1 TEM uma fatoração primorial.");
console.log("O grupo E(Fp) = Z/(p+1) é um relógio com p+1 dentes.");
console.log("A 'forma' desses dentes é a fatoração de p+1.\n");

console.log("p\tp+1\tFatoração de p+1\t\t\tSmooth?\t\tMaior fator primo");

let smoothCount = 0;
let totalSilenciosos = 0;

for (let p = 5n; p <= 500n; p++) {
    if (!isPrime(p) || p % 3n !== 2n) continue;
    
    let pp1 = Number(p) + 1;
    let fatores = fatorar(pp1);
    let fatStr = fatores.map(([f,e]) => e > 1 ? `${f}^${e}` : `${f}`).join(" × ");
    let maiorFator = fatores[fatores.length - 1][0];
    // Um número é "smooth" se seu maior fator primo é pequeno relativo a ele
    let smooth = maiorFator < Math.sqrt(pp1) ? "SIM" : "não";
    if (smooth === "SIM") smoothCount++;
    totalSilenciosos++;
    
    console.log(`${p}\t${pp1}\t${fatStr.padEnd(35)}\t${smooth}\t\t${maiorFator}`);
}

console.log(`\n→ Primos "smooth" (maior fator < sqrt(p+1)): ${smoothCount}/${totalSilenciosos}`);

console.log("\n\n" + "═".repeat(90));
console.log("ANÁLISE 2: Primos Turbulentos (p ≡ 1 mod 3) — Engrenagens Não-Cíclicas");
console.log("═".repeat(90));
console.log("\nQuando o grupo NÃO é cíclico, E(Fp) ≅ Z/d × Z/e (com d | e).");
console.log("Isso significa que a engrenagem tem DOIS eixos independentes.\n");

console.log("p\tN_p\ta_p\tN_p fatoração\t\t\tEstrutura\t\tBi-cíclico?");

let biCiclicos = [];

for (let p = 5n; p <= 1000n; p++) {
    if (!isPrime(p) || p % 3n !== 1n || p === 7n) continue;
    
    let { N_p, a_p } = calcularApDireto(p);
    let fatores = fatorar(N_p);
    let fatStr = fatores.map(([f,e]) => e > 1 ? `${f}^${e}` : `${f}`).join(" × ");
    
    // Verificar se N_p tem fator quadrado
    let temQuadrado = fatores.some(([f, e]) => e >= 2);
    
    // Se tem fator quadrado, pode ser bi-cíclico
    // Para verificar de verdade, precisaríamos checar a ordem dos pontos
    // Mas uma condição necessária é: N_p divisível por d² para algum d > 1
    
    let bi = temQuadrado ? "POSSÍVEL" : "cíclico";
    
    if (temQuadrado) {
        biCiclicos.push({ p: Number(p), N_p, a_p, fatStr });
    }
    
    if (Number(p) <= 300 || temQuadrado) {
        console.log(`${p}\t${N_p}\t${a_p}\t${fatStr.padEnd(25)}\t${bi}`);
    }
}

console.log(`\n→ Candidatos bi-cíclicos: ${biCiclicos.length}`);

console.log("\n\n" + "═".repeat(90));
console.log("ANÁLISE 3: A Ponte — Fatoração de N_p vs Classe Mod 30");
console.log("═".repeat(90));
console.log("\nSe o primo p (um spoke da roda mod 30) determina a FORMA da engrenagem N_p,");
console.log("então spokes diferentes devem produzir engrenagens com assinaturas diferentes.\n");

const spokesData = { 1: [], 7: [], 13: [], 19: [] };

for (let p = 5n; p <= 3000n; p++) {
    if (!isPrime(p) || p % 3n !== 1n || p === 7n) continue;
    
    let { N_p, a_p } = calcularApDireto(p);
    let mod30 = Number(p % 30n);
    
    if (spokesData[mod30]) {
        let fatores = fatorar(N_p);
        let menorFator = fatores[0][0];
        let maiorFator = fatores[fatores.length - 1][0];
        let numFatores = fatores.reduce((s, [f,e]) => s + e, 0); // Ω(N_p)
        let temQuadrado = fatores.some(([f, e]) => e >= 2);
        
        spokesData[mod30].push({
            p: Number(p), N_p, a_p, menorFator, maiorFator, numFatores, temQuadrado
        });
    }
}

console.log("Spoke\tN\t<N_p/p>\t\t<Ω(N_p)>\t<menor_f>\tBi-cíclicos\t% divisível por 3\t% divisível por 7");
for (let spoke of [1, 7, 13, 19]) {
    let dados = spokesData[spoke];
    let n = dados.length;
    let avgRatio = dados.reduce((s, d) => s + d.N_p / d.p, 0) / n;
    let avgOmega = dados.reduce((s, d) => s + d.numFatores, 0) / n;
    let avgMenor = dados.reduce((s, d) => s + d.menorFator, 0) / n;
    let biCount = dados.filter(d => d.temQuadrado).length;
    let div3 = dados.filter(d => d.N_p % 3 === 0).length;
    let div7 = dados.filter(d => d.N_p % 7 === 0).length;
    
    console.log(`${spoke}\t${n}\t${avgRatio.toFixed(4)}\t\t${avgOmega.toFixed(2)}\t\t${avgMenor.toFixed(1)}\t\t${biCount}/${n}\t\t${(100*div3/n).toFixed(1)}%\t\t\t${(100*div7/n).toFixed(1)}%`);
}

// === ANÁLISE 4: O padrão da divisibilidade de N_p por primos pequenos ===
console.log("\n\n" + "═".repeat(90));
console.log("ANÁLISE 4: Divisibilidade de N_p por primos pequenos (2,3,5,7)");
console.log("═".repeat(90));
console.log("\nSe a curva 'vê' o primo p através de UMA lente, que primos pequenos aparecem em N_p?");
console.log("Isso revela como a engrenagem do spoke se engrena com os primos da base primorial.\n");

const divisibilidade = {};
for (let q of [2, 3, 5, 7, 11, 13]) {
    divisibilidade[q] = { silenciosos: 0, turbulentos: 0, totalS: 0, totalT: 0 };
}

for (let p = 5n; p <= 3000n; p++) {
    if (!isPrime(p) || p === 7n) continue;
    let { N_p } = calcularApDireto(p);
    let silencioso = p % 3n === 2n;
    
    for (let q of [2, 3, 5, 7, 11, 13]) {
        if (silencioso) {
            divisibilidade[q].totalS++;
            if (N_p % q === 0) divisibilidade[q].silenciosos++;
        } else {
            divisibilidade[q].totalT++;
            if (N_p % q === 0) divisibilidade[q].turbulentos++;
        }
    }
}

console.log("q\t% N_p div q (silenciosos)\t% N_p div q (turbulentos)\tTeórico (1/q)");
for (let q of [2, 3, 5, 7, 11, 13]) {
    let pctS = (100 * divisibilidade[q].silenciosos / divisibilidade[q].totalS).toFixed(1);
    let pctT = (100 * divisibilidade[q].turbulentos / divisibilidade[q].totalT).toFixed(1);
    let teorico = (100 / q).toFixed(1);
    console.log(`${q}\t${pctS}%\t\t\t\t${pctT}%\t\t\t\t${teorico}%`);
}
