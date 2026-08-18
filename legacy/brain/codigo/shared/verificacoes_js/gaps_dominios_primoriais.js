// GAPS × DOMÍNIOS PRIMORIAIS
// Analisando gaps dentro de cada domínio [P_k#, P_{k+1}#)
// Zona segura vs Ponte, intrusos, e gaps por base primorial

function sieve(max) {
    const s = new Uint8Array(max+1); s.fill(1); s[0]=0; s[1]=0;
    for(let i=2;i*i<=max;i++) if(s[i]) for(let j=i*i;j<=max;j+=i) s[j]=0;
    const out=[]; for(let i=2;i<=max;i++) if(s[i]) out.push(i); return out;
}

const allPrimes = sieve(10000000);
const primeSet = new Set(allPrimes);

// Definição dos domínios primoriais
const domains = [
    { base: [2],         P: 2,      nextP: 3,  primorial: 2,      nextPrimorial: 6 },
    { base: [2,3],       P: 3,      nextP: 5,  primorial: 6,      nextPrimorial: 30 },
    { base: [2,3,5],     P: 5,      nextP: 7,  primorial: 30,     nextPrimorial: 210 },
    { base: [2,3,5,7],   P: 7,      nextP: 11, primorial: 210,    nextPrimorial: 2310 },
    { base: [2,3,5,7,11],P: 11,     nextP: 13, primorial: 2310,   nextPrimorial: 30030 },
    { base: [2,3,5,7,11,13], P: 13, nextP: 17, primorial: 30030,  nextPrimorial: 510510 },
    { base: [2,3,5,7,11,13,17], P: 17, nextP: 19, primorial: 510510, nextPrimorial: 9699690 },
];

// ============================================================
// 1. GAPS DENTRO DE CADA DOMÍNIO PRIMORIAL
// ============================================================
console.log("=== 1. GAPS DENTRO DE CADA DOMÍNIO PRIMORIAL ===\n");

for (const d of domains) {
    const lo = d.primorial;
    const hi = d.nextPrimorial;
    const safeZone = d.nextP * d.nextP; // p²_{k+1}
    
    const primesInDomain = allPrimes.filter(p => p >= lo && p < hi);
    const gaps = [];
    for (let i = 0; i < primesInDomain.length - 1; i++) {
        gaps.push(primesInDomain[i+1] - primesInDomain[i]);
    }
    
    // Gaps na zona segura vs ponte
    const gapsSafe = [], gapsBridge = [];
    for (let i = 0; i < primesInDomain.length - 1; i++) {
        const gap = primesInDomain[i+1] - primesInDomain[i];
        if (primesInDomain[i] < safeZone) gapsSafe.push(gap);
        else gapsBridge.push(gap);
    }
    
    const freq = {};
    for (const g of gaps) freq[g] = (freq[g]||0) + 1;
    const top = Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,5);
    const topStr = top.map(([g,c]) => `${g}(${(c/gaps.length*100).toFixed(1)}%)`).join(", ");
    
    const avgGap = gaps.reduce((a,b)=>a+b,0) / gaps.length;
    let maxGap = 0; for(const g of gaps) if(g>maxGap) maxGap=g;
    let maxSafe = 0; for(const g of gapsSafe) if(g>maxSafe) maxSafe=g;
    let maxBridge = 0; for(const g of gapsBridge) if(g>maxBridge) maxBridge=g;
    const avgSafe = gapsSafe.length ? gapsSafe.reduce((a,b)=>a+b,0)/gapsSafe.length : 0;
    const avgBridge = gapsBridge.length ? gapsBridge.reduce((a,b)=>a+b,0)/gapsBridge.length : 0;

    console.log(`DOMÍNIO Base ${d.primorial} [${lo}, ${hi})  |  Zona segura < ${safeZone} (=${d.nextP}²)`);
    console.log(`  Primos: ${primesInDomain.length}  |  Gaps: ${gaps.length}`);
    console.log(`  Gap médio: ${avgGap.toFixed(2)}  |  Gap máx: ${maxGap}`);
    console.log(`  ZONA SEGURA: ${gapsSafe.length} gaps, média=${avgSafe.toFixed(2)}, máx=${maxSafe}`);
    console.log(`  PONTE:       ${gapsBridge.length} gaps, média=${avgBridge.toFixed(2)}, máx=${maxBridge}`);
    console.log(`  Top 5 gaps: ${topStr}`);
    console.log();
}

// ============================================================
// 2. GAPS MAIS COMUNS vs BASE PRIMORIAL
// ============================================================
console.log("=== 2. GAPS MAIS COMUNS SÃO MÚLTIPLOS DA BASE? ===\n");
console.log("Gap\tContagem\t÷2?\t÷6?\t÷30?\t÷210?\t÷2310?");
const globalGaps = {};
for (let i = 0; i < allPrimes.length - 1; i++) {
    const g = allPrimes[i+1] - allPrimes[i];
    globalGaps[g] = (globalGaps[g]||0) + 1;
}
const topGlobal = Object.entries(globalGaps).sort((a,b)=>b[1]-a[1]).slice(0,15);
for (const [g,c] of topGlobal) {
    const gn = Number(g);
    console.log(`${g}\t${c}\t\t${gn%2===0?'✅':'❌'}\t${gn%6===0?'✅':''}\t${gn%30===0?'✅':''}\t${gn%210===0?'✅':''}\t${gn%2310===0?'✅':''}`);
}

// ============================================================
// 3. GAPS COMO MÚLTIPLOS DE PRIMORIAIS
// ============================================================
console.log("\n=== 3. GAPS COMO MÚLTIPLOS DE PRIMORIAIS ===\n");
console.log("Que fração dos gaps é divisível por cada primorial?");
const total = allPrimes.length - 1;
for (const prim of [2, 6, 30, 210, 2310]) {
    let count = 0;
    for (let i = 1; i < allPrimes.length - 1; i++) { // skip gap 2→3
        if ((allPrimes[i+1] - allPrimes[i]) % prim === 0) count++;
    }
    console.log(`  Gaps ÷ ${String(prim).padEnd(5)}: ${count} (${(count/total*100).toFixed(2)}%)`);
}

// ============================================================
// 4. DENTRO DA ZONA SEGURA: gaps são constraídos?
// ============================================================
console.log("\n=== 4. GAPS NA ZONA SEGURA p² vs FORA (detalhado) ===\n");
for (const d of domains.slice(2, 6)) {
    const safeZone = d.nextP * d.nextP;
    const gapsSafe = [], gapsOut = [];
    
    for (let i = 3; i < allPrimes.length - 1; i++) {
        const g = allPrimes[i+1] - allPrimes[i];
        if (allPrimes[i] < safeZone) gapsSafe.push(g);
        else if (allPrimes[i] < safeZone * 3) gapsOut.push(g);
    }
    
    const freqS = {}, freqO = {};
    for (const g of gapsSafe) freqS[g] = (freqS[g]||0) + 1;
    for (const g of gapsOut) freqO[g] = (freqO[g]||0) + 1;
    
    const topS = Object.entries(freqS).sort((a,b)=>b[1]-a[1]).slice(0,3);
    const topO = Object.entries(freqO).sort((a,b)=>b[1]-a[1]).slice(0,3);
    
    console.log(`Base ${d.primorial}, zona < ${safeZone}:`);
    console.log(`  DENTRO: top = ${topS.map(([g,c])=>`${g}(${(c/gapsSafe.length*100).toFixed(0)}%)`).join(", ")}`);
    console.log(`  FORA:   top = ${topO.map(([g,c])=>`${g}(${(c/gapsOut.length*100).toFixed(0)}%)`).join(", ")}`);
}

// ============================================================
// 5. LIXO vs GAPS: onde o lixo cai, os gaps crescem?
// ============================================================
console.log("\n=== 5. LIXO (compostos coprimos ao primorial) E GAPS ===\n");
console.log("Analisando o domínio Base 30 [30, 210):");
console.log("Candidatos coprimos a 30 neste intervalo:");

const base30 = [2,3,5];
for (let cycle = 1; cycle <= 7; cycle++) {
    const lo = cycle * 30;
    const hi = lo + 30;
    const candidates = [];
    for (let n = lo + 1; n < hi; n++) {
        let coprime = true;
        for (const b of base30) { if (n % b === 0) { coprime = false; break; } }
        if (coprime) candidates.push(n);
    }
    const statuses = candidates.map(c => {
        const isPrime = primeSet.has(c);
        return `${c}${isPrime ? '✓' : '✗(' + findSmallFactor(c, base30) + ')'}`;
    });
    console.log(`  [${lo},${hi}): ${statuses.join(", ")}`);
}

function findSmallFactor(n, base) {
    for (let i = 2; i * i <= n; i++) {
        if (base.includes(i)) continue;
        if (n % i === 0) return `${i}×${n/i}`;
    }
    return "primo?";
}

// ============================================================
// 6. GAPS ENTRE CONSECUTIVOS COPRIMOS (spoke gaps) vs PRIME GAPS
// ============================================================
console.log("\n=== 6. GAP PRIMO vs GAP DE SPOKE (coprimo) ===");
console.log("Dentro do domínio Base 210 [210, 2310):\n");

const base210 = [2,3,5,7];
const coprimesIn210 = [];
for (let n = 211; n < 2310; n++) {
    let coprime = true;
    for (const b of base210) { if (n % b === 0) { coprime = false; break; } }
    if (coprime) coprimesIn210.push(n);
}

console.log(`Total candidatos (coprimos): ${coprimesIn210.length}`);
console.log(`Total primos: ${coprimesIn210.filter(c => primeSet.has(c)).length}`);
console.log(`Total lixo: ${coprimesIn210.filter(c => !primeSet.has(c)).length}`);

// Gaps between primes in this domain
const primesIn210 = coprimesIn210.filter(c => primeSet.has(c));
const primeGaps210 = [];
for (let i = 0; i < primesIn210.length - 1; i++) {
    primeGaps210.push(primesIn210[i+1] - primesIn210[i]);
}

// Gaps between ALL coprimes
const coprimeGaps210 = [];
for (let i = 0; i < coprimesIn210.length - 1; i++) {
    coprimeGaps210.push(coprimesIn210[i+1] - coprimesIn210[i]);
}

const freqPG = {}, freqCG = {};
for (const g of primeGaps210) freqPG[g] = (freqPG[g]||0)+1;
for (const g of coprimeGaps210) freqCG[g] = (freqCG[g]||0)+1;

console.log("\nGaps entre COPRIMOS (spoke gaps):");
for (const [g,c] of Object.entries(freqCG).sort((a,b)=>Number(a[0])-Number(b[0]))) {
    console.log(`  gap=${g}: ${c} (${(c/coprimeGaps210.length*100).toFixed(1)}%)`);
}

console.log("\nGaps entre PRIMOS (prime gaps) — top 10:");
const topPG = Object.entries(freqPG).sort((a,b)=>b[1]-a[1]).slice(0,10);
for (const [g,c] of topPG) {
    console.log(`  gap=${g}: ${c} (${(c/primeGaps210.length*100).toFixed(1)}%)`);
}

console.log("\n>> Os gaps primos são SOMAS de spoke gaps, porque o lixo");
console.log(">> 'apaga' certos spokes, forçando o gap a pular.");

// ============================================================
// 7. ONDE CAEM OS LIXOS — eles criam os gaps grandes?
// ============================================================
console.log("\n=== 7. LIXO CRIA GAPS: exemplos concretos ===\n");
console.log("Quando o lixo cai entre dois primos, o gap primo é a SOMA");
console.log("dos spoke gaps que o lixo ocupa:\n");

// Show sequences where trash creates big gaps
let run = [];
for (let i = 0; i < coprimesIn210.length; i++) {
    const c = coprimesIn210[i];
    if (!primeSet.has(c)) {
        run.push(c);
    } else {
        if (run.length >= 2) {
            // Find the primes before and after this trash run
            const prevPrime = primesIn210.find(p => p < run[0] && primeSet.has(p));
            const nextPrime = c;
            const gap = nextPrime - (primesIn210[primesIn210.indexOf(nextPrime)-1] || 0);
            console.log(`  Lixo consecutivo: [${run.join(", ")}]`);
            console.log(`    → Gap primo resultante: ${primesIn210[primesIn210.indexOf(nextPrime)-1]} → ${nextPrime} = ${gap}`);
            console.log(`    → Fatores: ${run.map(r => `${r}=${findSmallFactor(r, base210)}`).join(", ")}`);
            console.log();
        }
        run = [];
    }
}
