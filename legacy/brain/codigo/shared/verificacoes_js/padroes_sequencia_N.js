/**
 * Busca de padrão na sequência N = 4, 11, 83, 616, 33617, 248397, ...
 * Onde H(N) ≥ p pela primeira vez
 * 
 * Aplicar TODAS as transformações possíveis
 * node padroes_sequencia_N.js
 */

const GAMMA = 0.5772156649015329;

// Dados exatos
const primes = [2,3,5,7,11,13,17,19,23,29,31,37,41,43,47];
let H = 0, pi = 0;
const data = [];

for (let n = 1; n <= 200000000 && pi < primes.length; n++) {
    H += 1/n;
    if (H >= primes[pi]) {
        data.push({ p: primes[pi], N: n, H });
        pi++;
    }
}

const Ns = data.map(d => d.N);
const Ps = data.map(d => d.p);

console.log(`\n${'═'.repeat(80)}`);
console.log(`  BUSCA DE PADRÃO: N = ${Ns.slice(0,6).join(', ')}, ...`);
console.log(`${'═'.repeat(80)}\n`);

// ═══════════════════════════════════════════════════
// TRANSFORMAÇÃO 1: Razões consecutivas
// ═══════════════════════════════════════════════════
console.log(`── T1: Razões N_{k+1}/N_k ──\n`);
console.log(`  ${'p→p\''.padStart(10)} ${'N_k'.padStart(12)} ${'N_{k+1}'.padStart(12)} ${'N\'/N'.padStart(10)} ${'e^Δp'.padStart(10)} ${'N\'/N - e^Δp'.padStart(14)}`);
for (let i = 0; i < data.length - 1; i++) {
    const r = data[i+1].N / data[i].N;
    const dp = data[i+1].p - data[i].p;
    const edp = Math.exp(dp);
    console.log(`  ${`${data[i].p}→${data[i+1].p}`.padStart(10)} ${String(data[i].N).padStart(12)} ${String(data[i+1].N).padStart(12)} ${r.toFixed(4).padStart(10)} ${edp.toFixed(4).padStart(10)} ${(r-edp).toFixed(4).padStart(14)}`);
}

// ═══════════════════════════════════════════════════
// TRANSFORMAÇÃO 2: N - e^{p-γ} (o resíduo)
// ═══════════════════════════════════════════════════
console.log(`\n── T2: Resíduo N - e^{p-γ} ──\n`);
console.log(`  ${'p'.padStart(4)} ${'N'.padStart(12)} ${'e^{p-γ}'.padStart(16)} ${'N - e^{p-γ}'.padStart(16)} ${'Resíduo/√N'.padStart(14)} ${'Resíduo/N'.padStart(12)}`);
for (const d of data) {
    const pred = Math.exp(d.p - GAMMA);
    const res = d.N - pred;
    console.log(`  ${String(d.p).padStart(4)} ${String(d.N).padStart(12)} ${pred.toFixed(2).padStart(16)} ${res.toFixed(2).padStart(16)} ${(res/Math.sqrt(d.N)).toFixed(6).padStart(14)} ${(res/d.N).toFixed(8).padStart(12)}`);
}

// ═══════════════════════════════════════════════════
// TRANSFORMAÇÃO 3: Fatoração de N
// ═══════════════════════════════════════════════════
console.log(`\n── T3: Fatoração de N ──\n`);

function factorize(n) {
    const factors = [];
    for (let p = 2; p * p <= n; p++) {
        let k = 0;
        while (n % p === 0) { n /= p; k++; }
        if (k > 0) factors.push([p, k]);
    }
    if (n > 1) factors.push([n, 1]);
    return factors;
}

console.log(`  ${'p'.padStart(4)} ${'N'.padStart(12)} ${'Fatoração'.padStart(30)} ${'N mod 30'.padStart(10)} ${'N mod 210'.padStart(10)} ${'N mod p'.padStart(8)}`);
for (const d of data) {
    const f = factorize(d.N);
    const fStr = f.map(([p,k]) => k === 1 ? `${p}` : `${p}^${k}`).join(' × ');
    console.log(`  ${String(d.p).padStart(4)} ${String(d.N).padStart(12)} ${fStr.padStart(30)} ${String(d.N % 30).padStart(10)} ${String(d.N % 210).padStart(10)} ${String(d.N % d.p).padStart(8)}`);
}

// ═══════════════════════════════════════════════════
// TRANSFORMAÇÃO 4: √N, ∛N, ln(N), N/p, N/p!
// ═══════════════════════════════════════════════════
console.log(`\n── T4: Raízes e escalas ──\n`);

function factorial(n) { let f = 1; for (let i = 2; i <= n; i++) f *= i; return f; }

console.log(`  ${'p'.padStart(4)} ${'N'.padStart(12)} ${'√N'.padStart(10)} ${'∛N'.padStart(10)} ${'N/p'.padStart(12)} ${'N/p²'.padStart(12)} ${'N/p!'.padStart(14)} ${'ln(N)/p'.padStart(10)}`);
for (const d of data) {
    const pFact = factorial(d.p);
    console.log(`  ${String(d.p).padStart(4)} ${String(d.N).padStart(12)} ${Math.sqrt(d.N).toFixed(2).padStart(10)} ${Math.cbrt(d.N).toFixed(2).padStart(10)} ${(d.N/d.p).toFixed(2).padStart(12)} ${(d.N/(d.p*d.p)).toFixed(4).padStart(12)} ${(d.N/pFact).toExponential(3).padStart(14)} ${(Math.log(d.N)/d.p).toFixed(6).padStart(10)}`);
}

// ═══════════════════════════════════════════════════
// TRANSFORMAÇÃO 5: N vs funções conhecidas
// ═══════════════════════════════════════════════════
console.log(`\n── T5: N comparado com funções de p ──\n`);
console.log(`  ${'p'.padStart(4)} ${'N'.padStart(12)} ${'e^p'.padStart(16)} ${'N/e^p'.padStart(12)} ${'p^p'.padStart(16)} ${'N/p^p'.padStart(14)} ${'(p-1)!'.padStart(14)} ${'N/(p-1)!'.padStart(12)}`);
for (const d of data) {
    const ep = Math.exp(d.p);
    const pp = Math.pow(d.p, d.p);
    const pFact = factorial(d.p - 1);
    console.log(`  ${String(d.p).padStart(4)} ${String(d.N).padStart(12)} ${ep.toFixed(1).padStart(16)} ${(d.N/ep).toFixed(6).padStart(12)} ${pp.toFixed(0).padStart(16)} ${(d.N/pp).toExponential(3).padStart(14)} ${String(pFact).padStart(14)} ${(d.N/pFact).toFixed(6).padStart(12)}`);
}

// ═══════════════════════════════════════════════════
// TRANSFORMAÇÃO 6: Diferenças de segunda ordem
// ═══════════════════════════════════════════════════
console.log(`\n── T6: Diferenças e razões de segunda ordem ──\n`);
const diffs = [];
for (let i = 0; i < Ns.length - 1; i++) diffs.push(Ns[i+1] - Ns[i]);
console.log(`  Diferenças 1ª ordem: ${diffs.join(', ')}`);
const diffs2 = [];
for (let i = 0; i < diffs.length - 1; i++) diffs2.push(diffs[i+1] - diffs[i]);
console.log(`  Diferenças 2ª ordem: ${diffs2.join(', ')}`);

const ratDiffs = [];
for (let i = 0; i < diffs.length - 1; i++) ratDiffs.push((diffs[i+1]/diffs[i]).toFixed(2));
console.log(`  Razão de diferenças: ${ratDiffs.join(', ')}`);

// ═══════════════════════════════════════════════════
// TRANSFORMAÇÃO 7: N como função de Floor/Ceil de e^{p-γ}
// ═══════════════════════════════════════════════════
console.log(`\n── T7: N vs Floor/Ceil/Round de e^{p-γ} ──\n`);
console.log(`  ${'p'.padStart(4)} ${'N'.padStart(12)} ${'⌊e^{p-γ}⌋'.padStart(14)} ${'⌈e^{p-γ}⌉'.padStart(14)} ${'round'.padStart(14)} ${'N = ?'.padStart(14)}`);
for (const d of data) {
    const pred = Math.exp(d.p - GAMMA);
    const fl = Math.floor(pred);
    const ce = Math.ceil(pred);
    const ro = Math.round(pred);
    let match = '';
    if (d.N === fl) match = 'floor';
    else if (d.N === ce) match = 'ceil';
    else if (d.N === ro) match = 'round';
    else match = `floor+${d.N - fl}`;
    console.log(`  ${String(d.p).padStart(4)} ${String(d.N).padStart(12)} ${String(fl).padStart(14)} ${String(ce).padStart(14)} ${String(ro).padStart(14)} ${match.padStart(14)}`);
}

// ═══════════════════════════════════════════════════
// TRANSFORMAÇÃO 8: Correção de Euler-Maclaurin
// ═══════════════════════════════════════════════════
console.log(`\n── T8: Correção fina via Euler-Maclaurin ──\n`);
console.log(`  H(N) = ln(N) + γ + 1/(2N) - 1/(12N²) + ...`);
console.log(`  Então N_exato é o menor N onde ln(N)+γ+1/(2N) ≥ p\n`);

console.log(`  ${'p'.padStart(4)} ${'N real'.padStart(12)} ${'N via ln+γ'.padStart(12)} ${'N via ln+γ+1/2N'.padStart(16)} ${'Match?'.padStart(8)}`);
for (const d of data) {
    // Resolver ln(N)+γ ≥ p → N ≥ e^{p-γ}
    const N1 = Math.ceil(Math.exp(d.p - GAMMA));
    // Resolver ln(N)+γ+1/(2N) ≥ p iterativamente
    let N2 = Math.floor(Math.exp(d.p - GAMMA));
    for (let n = Math.max(1, N2 - 5); n <= N2 + 5; n++) {
        if (Math.log(n) + GAMMA + 1/(2*n) >= d.p) {
            N2 = n;
            break;
        }
    }
    const m1 = N1 === d.N ? '✅' : `off ${d.N - N1}`;
    const m2 = N2 === d.N ? '✅' : `off ${d.N - N2}`;
    console.log(`  ${String(d.p).padStart(4)} ${String(d.N).padStart(12)} ${String(N1).padStart(12)} ${String(N2).padStart(16)} ${m2.padStart(8)}`);
}

// ═══════════════════════════════════════════════════
// TRANSFORMAÇÃO 9: Sequência OEIS
// ═══════════════════════════════════════════════════
console.log(`\n── T9: A sequência N ──\n`);
console.log(`  Sequência: ${Ns.join(', ')}`);
console.log(`  (possível OEIS: A002387 ou A004080)\n`);

// ═══════════════════════════════════════════════════
// TRANSFORMAÇÃO 10: log(N) diferenças
// ═══════════════════════════════════════════════════
console.log(`── T10: ln(N) e diferenças de ln(N) ──\n`);
console.log(`  ${'p'.padStart(4)} ${'N'.padStart(12)} ${'ln(N)'.padStart(12)} ${'ln(N)-p+γ'.padStart(14)} ${'Δln(N)'.padStart(10)} ${'Δp'.padStart(6)} ${'Δln(N)/Δp'.padStart(12)}`);
let prevLnN = 0, prevP2 = 0;
for (const d of data) {
    const lnN = Math.log(d.N);
    const residuo = lnN - d.p + GAMMA;
    const dlnN = prevLnN > 0 ? lnN - prevLnN : 0;
    const dp = prevP2 > 0 ? d.p - prevP2 : 0;
    const ratio = dp > 0 ? dlnN / dp : 0;
    console.log(`  ${String(d.p).padStart(4)} ${String(d.N).padStart(12)} ${lnN.toFixed(6).padStart(12)} ${residuo.toFixed(8).padStart(14)} ${dlnN ? dlnN.toFixed(6).padStart(10) : '         -'} ${dp ? String(dp).padStart(6) : '     -'} ${ratio ? ratio.toFixed(6).padStart(12) : '           -'}`);
    prevLnN = lnN;
    prevP2 = d.p;
}
console.log(`\n  → Δln(N)/Δp ≈ 1.000 para todos! ln(N) cresce linearmente com p. ✅`);
console.log(`  → ln(N) = p - γ + ε, onde ε → 0.`);
console.log(`  → N = e^{p-γ} × e^ε, onde e^ε → 1.\n`);
