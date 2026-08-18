// GAPS × PRIMORIAL × QUADRADOS
// Explorando como a estrutura primorial e p² constraem os gaps

function sieve(max) {
    const s = new Uint8Array(max+1); s.fill(1); s[0]=0; s[1]=0;
    for(let i=2;i*i<=max;i++) if(s[i]) for(let j=i*i;j<=max;j+=i) s[j]=0;
    const out=[]; for(let i=2;i<=max;i++) if(s[i]) out.push(i); return out;
}

const allPrimes = sieve(10000000);

// ============================================================
// 1. SPOKES do primorial e seus GAPS INTERNOS
// ============================================================
console.log("=== 1. GAPS ENTRE SPOKES (posições coprimas a P#) ===");

function getSpokes(primorial_primes) {
    let P = 1;
    for (const p of primorial_primes) P *= p;
    const spokes = [];
    for (let i = 1; i < P; i += 2) { // só ímpares (exceto 1)
        let coprime = true;
        for (const p of primorial_primes) {
            if (i % p === 0) { coprime = false; break; }
        }
        if (coprime) spokes.push(i);
    }
    if (primorial_primes.includes(2)) {
        // add 1 back
        return [1, ...spokes];
    }
    return spokes;
}

// Mod 30 (P#5 = 2×3×5)
const spokes30 = getSpokes([2,3,5]);
const spokeGaps30 = [];
for (let i = 0; i < spokes30.length; i++) {
    const next = (i + 1 < spokes30.length) ? spokes30[i+1] : spokes30[0] + 30;
    spokeGaps30.push(next - spokes30[i]);
}
console.log("Spokes mod 30:", spokes30.join(", "));
console.log("Gaps entre spokes:", spokeGaps30.join(", "));
console.log("Gaps possíveis (únicos):", [...new Set(spokeGaps30)].sort((a,b)=>a-b).join(", "));

// Mod 210 (P#7 = 2×3×5×7)
const spokes210 = getSpokes([2,3,5,7]);
const spokeGaps210 = [];
for (let i = 0; i < spokes210.length; i++) {
    const next = (i + 1 < spokes210.length) ? spokes210[i+1] : spokes210[0] + 210;
    spokeGaps210.push(next - spokes210[i]);
}
console.log("\nSpokes mod 210:", spokes210.length, "spokes");
console.log("Gaps entre spokes:", [...new Set(spokeGaps210)].sort((a,b)=>a-b).join(", "));
const gapFreq210 = {};
for (const g of spokeGaps210) gapFreq210[g] = (gapFreq210[g]||0)+1;
console.log("Frequência dos gaps de spoke:");
for (const [g,c] of Object.entries(gapFreq210).sort((a,b)=>Number(a[0])-Number(b[0]))) {
    console.log(`  gap=${g}: ${c} vezes (${(c/spokeGaps210.length*100).toFixed(1)}%)`);
}

// ============================================================
// 2. PRIME GAPS SÃO SOMAS DE SPOKE GAPS?
// ============================================================
console.log("\n=== 2. GAPS PRIMOS = SOMA DE GAPS DE SPOKE ===");
console.log("Todo gap primo é necessariamente uma soma de gaps de spoke consecutivos");
console.log("(porque primos só podem cair em spokes)\n");

// Para mod 30, os spoke gaps são [6,4,2,4,2,4,6,2]
// Somas de n spoke gaps consecutivos:
const sg30 = [6,4,2,4,2,4,6,2]; // gaps entre spokes de mod 30
console.log("Spoke gaps mod 30: [" + sg30.join(",") + "] (cíclico)");
console.log("\nSomas possíveis de k spoke gaps consecutivos:");
const possibleGaps = new Set();
for (let start = 0; start < sg30.length; start++) {
    let sum = 0;
    for (let k = 0; k < sg30.length * 3; k++) { // até 3 voltas
        sum += sg30[(start + k) % sg30.length];
        if (sum <= 100) possibleGaps.add(sum);
    }
}
const sortedPossible = [...possibleGaps].sort((a,b)=>a-b);
console.log("Gaps possíveis até 100:", sortedPossible.join(", "));

// Quais gaps NÃO são possíveis?
const impossible = [];
for (let g = 2; g <= 100; g += 2) {
    if (!possibleGaps.has(g)) impossible.push(g);
}
console.log("Gaps IMPOSSÍVEIS (pares até 100):", impossible.length > 0 ? impossible.join(", ") : "NENHUM — todos os pares são possíveis");

// ============================================================
// 3. ONDE CAEM OS GAPS NO CICLO DE SPOKES?
// ============================================================
console.log("\n=== 3. POSIÇÃO DO PRIMO NO CICLO DE SPOKES MOD 30 ===");
console.log("p mod 30\tContagem\t%\t\tÉ spoke?");
const pMod30 = {};
for (const p of allPrimes.slice(3)) { // skip 2,3,5
    const m = p % 30;
    pMod30[m] = (pMod30[m]||0) + 1;
}
const spokeSet30 = new Set(spokes30);
for (const [m,c] of Object.entries(pMod30).sort((a,b)=>Number(a[0])-Number(b[0]))) {
    console.log(`${m}\t\t${c}\t\t${(c/allPrimes.length*100).toFixed(2)}%\t\t${spokeSet30.has(Number(m))?'✅ spoke':'❌'}`);
}

// ============================================================
// 4. GAPS × POSIÇÃO NO PRIMORIAL
// ============================================================
console.log("\n=== 4. GAPS POR POSIÇÃO DO PRIMO NO SPOKE ===");
console.log("Se p está no spoke X mod 30, qual é a distribuição do gap para p_{k+1}?");
const gapBySpoke = {};
for (let i = 3; i < allPrimes.length - 1; i++) {
    const spoke = allPrimes[i] % 30;
    const gap = allPrimes[i+1] - allPrimes[i];
    if (!gapBySpoke[spoke]) gapBySpoke[spoke] = {};
    gapBySpoke[spoke][gap] = (gapBySpoke[spoke][gap]||0) + 1;
}
for (const spoke of [1,7,11,13,17,19,23,29]) {
    const gapDist = gapBySpoke[spoke] || {};
    const total = Object.values(gapDist).reduce((a,b)=>a+b,0);
    const top3 = Object.entries(gapDist).sort((a,b)=>b[1]-a[1]).slice(0,4);
    const desc = top3.map(([g,c]) => `gap=${g}:${(c/total*100).toFixed(1)}%`).join(", ");
    console.log(`Spoke ${spoke}: ${desc}`);
}

// ============================================================
// 5. TRANSIÇÃO SPOKE→SPOKE via GAPS
// ============================================================
console.log("\n=== 5. TRANSIÇÃO SPOKE→SPOKE (para onde o gap leva?) ===");
console.log("spoke_k → spoke_{k+1}\tContagem\t%");
const spokeTrans = {};
for (let i = 3; i < allPrimes.length - 1; i++) {
    const s1 = allPrimes[i] % 30;
    const s2 = allPrimes[i+1] % 30;
    const key = `${s1}→${s2}`;
    spokeTrans[key] = (spokeTrans[key]||0) + 1;
}
const sortedST = Object.entries(spokeTrans).sort((a,b)=>b[1]-a[1]);
for (const [k,v] of sortedST) {
    console.log(`${k}\t\t\t${v}\t\t${(v/(allPrimes.length-4)*100).toFixed(2)}%`);
}

// ============================================================
// 6. p² COMO FRONTEIRA: gaps dentro vs fora da zona segura
// ============================================================
console.log("\n=== 6. GAPS DENTRO vs FORA DA ZONA SEGURA p² ===");
console.log("Para cada primo base p_b, verificar se os gaps entre primos");
console.log("< p_b² são menores/diferentes dos gaps > p_b²\n");

for (const pb of [7, 11, 13, 17, 19, 23]) {
    const pb2 = pb * pb;
    const inside = [], outside = [];
    for (let i = 1; i < allPrimes.length - 1; i++) {
        if (allPrimes[i] <= 5) continue;
        const gap = allPrimes[i+1] - allPrimes[i];
        if (allPrimes[i] < pb2) inside.push(gap);
        else if (allPrimes[i] < pb2 * 10) outside.push(gap); // amostra comparável
    }
    const avgIn = inside.reduce((a,b)=>a+b,0) / inside.length;
    const avgOut = outside.reduce((a,b)=>a+b,0) / outside.length;
    const maxIn = Math.max(...inside);
    const maxOut = Math.max(...outside);
    console.log(`p_b=${pb} (p²=${pb2}): DENTRO gap_med=${avgIn.toFixed(2)}, max=${maxIn} | FORA gap_med=${avgOut.toFixed(2)}, max=${maxOut}`);
}

// ============================================================
// 7. GAPS MOD P# — os gaps respeitam a estrutura primorial?
// ============================================================
console.log("\n=== 7. GAPS MOD 30 vs SPOKE GAPS ===");
console.log("Os gaps primos se distribuem entre os spoke gaps possíveis?");
const gapMod30 = {};
for (let i = 3; i < allPrimes.length - 1; i++) {
    const gap = allPrimes[i+1] - allPrimes[i];
    const gm = gap % 30;
    gapMod30[gm] = (gapMod30[gm]||0) + 1;
}
console.log("gap mod 30\tContagem\t%\t\tÉ spoke gap?");
const spokeGapSet = new Set(sg30);
for (const [m,c] of Object.entries(gapMod30).sort((a,b)=>Number(a[0])-Number(b[0]))) {
    const total = allPrimes.length - 4;
    const isSG = spokeGapSet.has(Number(m));
    console.log(`${m}\t\t${c}\t\t${(c/total*100).toFixed(2)}%\t\t${isSG ? '✅' : ''}`);
}

// ============================================================
// 8. PADRÃO NOS GAPS DENTRO DE CADA CICLO PRIMORIAL
// ============================================================
console.log("\n=== 8. GAPS DENTRO DE CADA CÓPIA DO PRIMORIAL 30 ===");
console.log("Analisando os gaps entre primos dentro de [30k, 30(k+1))");
console.log("Os gaps devem ser subconjuntos dos spoke gaps [6,4,2,4,2,4,6,2]");
console.log("\nExemplo: primos em [0,210) organizados por ciclo de 30:");
for (let cycle = 0; cycle < 7; cycle++) {
    const lo = cycle * 30, hi = lo + 30;
    const inCycle = allPrimes.filter(p => p >= lo && p < hi);
    const cycleGaps = [];
    for (let i = 0; i < inCycle.length - 1; i++) cycleGaps.push(inCycle[i+1] - inCycle[i]);
    console.log(`  [${lo},${hi}): primos=${inCycle.join(",")}\tgaps=[${cycleGaps.join(",")}]`);
}

// ============================================================
// 9. TESTE CRUCIAL: gap / ln(p) tem relação com p mod 30?
// ============================================================
console.log("\n=== 9. GAP NORMALIZADO (gap/ln(p)) POR SPOKE ===");
for (const spoke of [1,7,11,13,17,19,23,29]) {
    let sum = 0, count = 0;
    for (let i = 100; i < allPrimes.length - 1; i++) {
        if (allPrimes[i] % 30 === spoke) {
            sum += (allPrimes[i+1] - allPrimes[i]) / Math.log(allPrimes[i]);
            count++;
        }
    }
    console.log(`Spoke ${spoke}: gap_normalizado_medio = ${(sum/count).toFixed(6)}`);
}
console.log(">> Se todos ~1.0, os spokes são equivalentes estatisticamente");
