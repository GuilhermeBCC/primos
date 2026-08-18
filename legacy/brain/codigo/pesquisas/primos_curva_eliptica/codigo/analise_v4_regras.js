const fs = require('fs');

/**
 * ANÁLISE V4: Decodificação completa da regra de seleção
 * 
 * A V3 mostrou que a_p é SEMPRE uma das 3 expressões:
 *   ±(2a+b), ±(a+2b), ±(a-b)  [equivalente a ±(a+b) com troca]
 * 
 * onde (a,b) é a decomposição com a ≤ b de p = a²+ab+b²
 * 
 * Mas (a,b) e (b,a) dão o mesmo p. Vamos FIXAR a convenção a ≤ b
 * e descobrir qual das 3 expressões é escolhida, e por quê.
 * 
 * Observação crucial da V3:
 * - a_p é SEMPRE da forma: ±(2·max + min), ±(2·min + max), ou ±(max - min)
 *   onde min = min(a,b), max = max(a,b)
 * 
 * Vamos traduzir para (s, t) = (min(a,b), max(a,b)) e ver se a escolha
 * depende de (s mod k, t mod k) para algum k.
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

function calcularApDireto(p) {
    let N_p = 1n;
    for (let x = 0n; x < p; x++) {
        let y2 = (x * x * x + 7n) % p;
        if (y2 === 0n) N_p += 1n;
        else if (powerMod(y2, (p - 1n) / 2n, p) === 1n) N_p += 2n;
    }
    return Number(p + 1n - N_p);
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
                return { s: a, t: b }; // s ≤ t
            }
        }
    }
    return null;
}

console.log("=== V4: Decodificação da Regra de Seleção ===\n");

const LIMIT = 5000n;

// Para cada primo, identificar qual das 3 regras foi usada
// Regra 0: a_p = ±(2t + s)
// Regra 1: a_p = ±(2s + t)
// Regra 2: a_p = ±(t - s)
// E o sinal

const resultados = [];

for (let p = 7n; p <= LIMIT; p++) {
    if (!isPrime(p) || p % 3n !== 1n) continue;
    
    let ap = calcularApDireto(p);
    let d = decomporEisenstein(p);
    if (!d) continue;
    
    let { s, t } = d;
    let abs_ap = Math.abs(ap);
    let sinal = ap >= 0 ? 1 : -1;
    
    let regra = -1;
    if (abs_ap === 2*t + s)      regra = 0;
    else if (abs_ap === 2*s + t) regra = 1;
    else if (abs_ap === t - s)   regra = 2;
    
    if (regra === -1) {
        console.log(`ANOMALIA: p=${p}, ap=${ap}, s=${s}, t=${t}, 2t+s=${2*t+s}, 2s+t=${2*s+t}, t-s=${t-s}`);
        continue;
    }
    
    resultados.push({
        p: Number(p), ap, s, t, regra, sinal,
        s_mod3: s % 3, t_mod3: t % 3,
        s_mod7: s % 7, t_mod7: t % 7,
        mod30: Number(p % 30n), mod210: Number(p % 210n)
    });
}

console.log(`Total de primos analisados: ${resultados.length}`);

// === ANÁLISE 1: Regra vs (s mod 3, t mod 3) ===
console.log("\n=== REGRA vs (s mod 3, t mod 3) ===");
const regrasPor3 = {};
for (let r of resultados) {
    let key = `(${r.s_mod3},${r.t_mod3})`;
    if (!regrasPor3[key]) regrasPor3[key] = [0, 0, 0];
    regrasPor3[key][r.regra]++;
}
console.log("(s%3,t%3)\tR0(2t+s)\tR1(2s+t)\tR2(t-s)");
for (let key of Object.keys(regrasPor3).sort()) {
    let [r0, r1, r2] = regrasPor3[key];
    let total = r0 + r1 + r2;
    let dom = r0 > r1 && r0 > r2 ? "R0★" : r1 > r0 && r1 > r2 ? "R1★" : r2 > r0 && r2 > r1 ? "R2★" : "misto";
    console.log(`${key}\t\t${r0}\t\t${r1}\t\t${r2}\t${dom}`);
}

// === ANÁLISE 2: Regra vs (s mod 7, t mod 7) ===
console.log("\n=== REGRA vs (s mod 7, t mod 7) — Roda Quadrática ===");
const regrasPor7 = {};
for (let r of resultados) {
    let key = `(${r.s_mod7},${r.t_mod7})`;
    if (!regrasPor7[key]) regrasPor7[key] = [0, 0, 0];
    regrasPor7[key][r.regra]++;
}
console.log("(s%7,t%7)\tR0(2t+s)\tR1(2s+t)\tR2(t-s)");
for (let key of Object.keys(regrasPor7).sort()) {
    let [r0, r1, r2] = regrasPor7[key];
    let total = r0 + r1 + r2;
    if (total < 2) continue; // Ignorar amostras únicas
    let dom = r0 > r1 && r0 > r2 ? "R0★" : r1 > r0 && r1 > r2 ? "R1★" : r2 > r0 && r2 > r1 ? "R2★" : "misto";
    console.log(`${key}\t\t${r0}\t\t${r1}\t\t${r2}\t${dom}`);
}

// === ANÁLISE 3: Sinal vs Spoke Mod 30 ===
console.log("\n=== SINAL vs SPOKE MOD 30 ===");
const sinalPor30 = {};
for (let r of resultados) {
    if (!sinalPor30[r.mod30]) sinalPor30[r.mod30] = { pos: 0, neg: 0 };
    if (r.sinal > 0) sinalPor30[r.mod30].pos++; else sinalPor30[r.mod30].neg++;
}
console.log("Spoke\t(+)\t(-)\tViés");
for (let s of [1, 7, 13, 19]) {
    let d = sinalPor30[s];
    if (d) console.log(`${s}\t${d.pos}\t${d.neg}\t${d.pos > d.neg ? "+" : d.pos < d.neg ? "-" : "="}${((d.pos - d.neg)/(d.pos + d.neg) * 100).toFixed(1)}%`);
}

// === ANÁLISE 4: Combinação completa (Regra, Sinal) vs (s mod 3, t mod 3) ===
console.log("\n=== (REGRA, SINAL) vs (s mod 3, t mod 3) — TABELA COMPLETA ===");
const completa = {};
for (let r of resultados) {
    let key = `(${r.s_mod3},${r.t_mod3})`;
    let val = `R${r.regra}${r.sinal > 0 ? '+' : '-'}`;
    if (!completa[key]) completa[key] = {};
    completa[key][val] = (completa[key][val] || 0) + 1;
}
for (let key of Object.keys(completa).sort()) {
    let entries = Object.entries(completa[key]).sort((a,b) => b[1] - a[1]);
    let str = entries.map(([k,v]) => `${k}:${v}`).join(", ");
    console.log(`${key} => ${str}`);
}

// Salvar dados brutos
let csv = "p,mod30,mod210,ap,s,t,regra,sinal,s_mod3,t_mod3,s_mod7,t_mod7\n";
for (let r of resultados) {
    csv += `${r.p},${r.mod30},${r.mod210},${r.ap},${r.s},${r.t},${r.regra},${r.sinal},${r.s_mod3},${r.t_mod3},${r.s_mod7},${r.t_mod7}\n`;
}
fs.writeFileSync('analise_v4_completa.csv', csv);
console.log(`\nDados brutos salvos em analise_v4_completa.csv`);
