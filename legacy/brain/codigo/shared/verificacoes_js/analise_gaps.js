// Análise profunda dos gaps primos: existe padrão?
function sieve(max) {
    const s = new Uint8Array(max+1); s.fill(1); s[0]=0; s[1]=0;
    for(let i=2;i*i<=max;i++) if(s[i]) for(let j=i*i;j<=max;j+=i) s[j]=0;
    const out=[]; for(let i=2;i<=max;i++) if(s[i]) out.push(i); return out;
}

const primes = sieve(10000000); // ~664.579 primos até 10M
const gaps = [];
for (let i = 1; i < primes.length; i++) gaps.push(primes[i] - primes[i-1]);

// ============================================================
// 1. DISTRIBUIÇÃO DOS GAPS
// ============================================================
console.log("=== 1. DISTRIBUIÇÃO DOS GAPS (primeiros 10M) ===");
const freq = {};
for (const g of gaps) freq[g] = (freq[g] || 0) + 1;
const sortedGaps = Object.keys(freq).map(Number).sort((a,b) => a-b);
console.log("Gap\tContagem\t%\t\tAcumulado%");
let accum = 0;
for (const g of sortedGaps.slice(0, 20)) {
    accum += freq[g];
    const pct = (freq[g] / gaps.length * 100).toFixed(2);
    const accPct = (accum / gaps.length * 100).toFixed(2);
    console.log(`${g}\t${freq[g]}\t\t${pct}%\t\t${accPct}%`);
}

// ============================================================
// 2. GAPS SÃO SEMPRE PARES (exceto gap=1 entre 2→3)
// ============================================================
console.log("\n=== 2. PARIDADE DOS GAPS ===");
let odd = 0, even = 0;
for (const g of gaps) { if (g % 2 === 0) even++; else odd++; }
console.log(`Pares: ${even} (${(even/gaps.length*100).toFixed(2)}%)`);
console.log(`Ímpares: ${odd} (todos são o gap 1 entre 2→3)`);

// ============================================================
// 3. GAPS MOD 6 — padrão modular?
// ============================================================
console.log("\n=== 3. GAPS MOD 6 ===");
const mod6 = {};
for (let i = 1; i < gaps.length; i++) { // skip gap 2→3
    const m = gaps[i] % 6;
    mod6[m] = (mod6[m] || 0) + 1;
}
for (const m of Object.keys(mod6).sort((a,b) => a-b)) {
    console.log(`gap ≡ ${m} (mod 6): ${mod6[m]} (${(mod6[m]/(gaps.length-1)*100).toFixed(2)}%)`);
}

// ============================================================
// 4. AUTOCORRELAÇÃO — gap_k depende de gap_{k-1}?
// ============================================================
console.log("\n=== 4. AUTOCORRELAÇÃO (gap_k vs gap_{k-1}) ===");
// Compute correlation coefficient
let n = gaps.length - 1;
let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0, sumY2 = 0;
for (let i = 1; i <= n; i++) {
    const x = gaps[i-1], y = gaps[i];
    sumX += x; sumY += y; sumXY += x*y; sumX2 += x*x; sumY2 += y*y;
}
const corrNum = n*sumXY - sumX*sumY;
const corrDen = Math.sqrt((n*sumX2 - sumX*sumX) * (n*sumY2 - sumY*sumY));
const corr1 = corrNum / corrDen;
console.log(`Correlação lag-1: ${corr1.toFixed(6)}`);

// Lag-2
sumX=0; sumY=0; sumXY=0; sumX2=0; sumY2=0; n=gaps.length-2;
for (let i = 2; i <= n+1; i++) {
    const x=gaps[i-2], y=gaps[i];
    sumX+=x; sumY+=y; sumXY+=x*y; sumX2+=x*x; sumY2+=y*y;
}
const corr2 = (n*sumXY-sumX*sumY)/Math.sqrt((n*sumX2-sumX*sumX)*(n*sumY2-sumY*sumY));
console.log(`Correlação lag-2: ${corr2.toFixed(6)}`);

// Lag-3
sumX=0; sumY=0; sumXY=0; sumX2=0; sumY2=0; n=gaps.length-3;
for(let i=3;i<=n+2;i++){const x=gaps[i-3],y=gaps[i];sumX+=x;sumY+=y;sumXY+=x*y;sumX2+=x*x;sumY2+=y*y;}
const corr3 = (n*sumXY-sumX*sumY)/Math.sqrt((n*sumX2-sumX*sumX)*(n*sumY2-sumY*sumY));
console.log(`Correlação lag-3: ${corr3.toFixed(6)}`);

// ============================================================
// 5. PARES CONSECUTIVOS — quais transições são mais comuns?
// ============================================================
console.log("\n=== 5. TRANSIÇÕES gap_k → gap_{k+1} (top 15) ===");
const trans = {};
for (let i = 0; i < gaps.length - 1; i++) {
    const key = `${gaps[i]}→${gaps[i+1]}`;
    trans[key] = (trans[key] || 0) + 1;
}
const sortedTrans = Object.entries(trans).sort((a,b) => b[1]-a[1]);
console.log("Transição\tContagem\t%");
for (let i = 0; i < 15; i++) {
    const [k,v] = sortedTrans[i];
    console.log(`${k}\t\t${v}\t\t${(v/gaps.length*100).toFixed(2)}%`);
}

// ============================================================
// 6. RAZÕES ENTRE GAPS CONSECUTIVOS
// ============================================================
console.log("\n=== 6. RAZÕES gap_{k+1}/gap_k ===");
const ratios = {};
for (let i = 1; i < gaps.length - 1; i++) {
    if (gaps[i] === 0) continue;
    const r = gaps[i+1] / gaps[i];
    const rKey = r.toFixed(2);
    ratios[rKey] = (ratios[rKey] || 0) + 1;
}
const sortedR = Object.entries(ratios).sort((a,b) => b[1]-a[1]);
console.log("Razão\tContagem\t%");
for (let i = 0; i < 10; i++) {
    const [k,v] = sortedR[i];
    console.log(`${k}\t${v}\t\t${(v/(gaps.length-2)*100).toFixed(2)}%`);
}

// ============================================================
// 7. GAPS MOD 30 (primorial P#5) — estrutura modular?
// ============================================================
console.log("\n=== 7. GAPS MOD 30 ===");
const mod30 = {};
for (let i = 1; i < gaps.length; i++) {
    const m = gaps[i] % 30;
    mod30[m] = (mod30[m] || 0) + 1;
}
const sorted30 = Object.entries(mod30).sort((a,b) => b[1]-a[1]);
console.log("gap mod 30\tContagem\t%");
for (let i = 0; i < 15; i++) {
    const [k,v] = sorted30[i];
    console.log(`${k}\t\t${v}\t\t${(v/(gaps.length-1)*100).toFixed(2)}%`);
}

// ============================================================
// 8. SOMA ACUMULADA DOS GAPS — detectar drift
// ============================================================
console.log("\n=== 8. MÉDIA CORRENTE DOS GAPS ===");
console.log("k (primo #)\tPrimo\t\tGap médio\tln(primo)\tGap/ln(p)");
const checkpoints = [100, 1000, 10000, 100000, 500000];
for (const cp of checkpoints) {
    if (cp >= primes.length) break;
    let sumG = 0;
    for (let i = 0; i < cp; i++) sumG += gaps[i];
    const avg = sumG / cp;
    const lnP = Math.log(primes[cp]);
    console.log(`${cp}\t\t${primes[cp]}\t\t${avg.toFixed(4)}\t\t${lnP.toFixed(4)}\t\t${(avg/lnP).toFixed(4)}`);
}
console.log(">> PNT prevê gap médio ~ ln(p). A razão gap/ln(p) → 1");

// ============================================================
// 9. SEQUÊNCIA DE GAPS COMO "PALAVRA" — runs de gaps iguais
// ============================================================
console.log("\n=== 9. RUNS (sequências repetidas do mesmo gap) ===");
let runLen = 1;
const runs = {};
for (let i = 1; i < gaps.length; i++) {
    if (gaps[i] === gaps[i-1]) {
        runLen++;
    } else {
        const key = `gap=${gaps[i-1]},run=${runLen}`;
        runs[key] = (runs[key] || 0) + 1;
        runLen = 1;
    }
}
const sortedRuns = Object.entries(runs).sort((a,b) => b[1]-a[1]);
console.log("Gap + Comprimento\tContagem");
for (let i = 0; i < 12; i++) {
    console.log(`${sortedRuns[i][0]}\t\t${sortedRuns[i][1]}`);
}

// ============================================================
// 10. SOMA DE PARES DE GAPS CONSECUTIVOS
// ============================================================
console.log("\n=== 10. g_k + g_{k+1} (soma de pares consecutivos) ===");
const pairSums = {};
for (let i = 0; i < gaps.length - 1; i++) {
    const s = gaps[i] + gaps[i+1];
    pairSums[s] = (pairSums[s] || 0) + 1;
}
const sortedPS = Object.entries(pairSums).sort((a,b) => b[1]-a[1]);
console.log("Soma\tContagem\t%\t\tSoma mod 6");
for (let i = 0; i < 12; i++) {
    const [k,v] = sortedPS[i];
    console.log(`${k}\t${v}\t\t${(v/(gaps.length-1)*100).toFixed(2)}%\t\t${Number(k)%6}`);
}

// ============================================================
// 11. TESTE: gaps seguem distribuição de Cramér-Granville?
// Gap/ln²(p) deveria ter distribuição exponencial
// ============================================================
console.log("\n=== 11. GAPS NORMALIZADOS: gap/ln(p) ===");
console.log("Faixa\t\tContagem\t%");
const norm_bins = [0, 0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 10];
const norm_counts = new Array(norm_bins.length).fill(0);
for (let i = 10; i < gaps.length; i++) {
    const normalized = gaps[i] / Math.log(primes[i]);
    for (let b = norm_bins.length - 1; b >= 0; b--) {
        if (normalized >= norm_bins[b]) {
            norm_counts[b]++;
            break;
        }
    }
}
for (let b = 0; b < norm_bins.length - 1; b++) {
    const label = `[${norm_bins[b]}, ${norm_bins[b+1]})`;
    console.log(`${label.padEnd(12)}\t${norm_counts[b]}\t\t${(norm_counts[b]/(gaps.length-10)*100).toFixed(2)}%`);
}
console.log(`[${norm_bins[norm_bins.length-1]}, ∞)\t\t${norm_counts[norm_bins.length-1]}\t\t${(norm_counts[norm_bins.length-1]/(gaps.length-10)*100).toFixed(2)}%`);
