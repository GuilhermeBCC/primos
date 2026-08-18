/**
 * Investigação: Quadrados Perfeitos na Estrutura Primorial
 * Hipótese: quadrados perfeitos são "topos" dentro da estrutura das bases primoriais
 * 
 * node investigacao_quadrados_primorial.js
 */

const primes = [2,3,5,7,11,13,17,19,23,29,31,37,41,43,47];

// Primorials
function primorial(k) {
    let p = 1n;
    for (let i = 0; i < k; i++) p *= BigInt(primes[i]);
    return p;
}

// Bases primoriais para decomposição
const bases = [];
for (let i = 0; i < 8; i++) bases.push(Number(primorial(i + 1)));
// bases = [2, 6, 30, 210, 2310, 30030, 510510, 9699690]

// Decomposição em base primorial mista (Tabela 4)
function decompose(N) {
    let curr = N;
    const coefs = [];
    for (let i = bases.length - 1; i >= 0; i--) {
        if (bases[i] > N * 2) { coefs.unshift(0); continue; }
        coefs.unshift(Math.floor(curr / bases[i]));
        curr = curr % bases[i];
    }
    return { coefs, seed: curr };
}

console.log(`\n${'═'.repeat(80)}`);
console.log(`  INVESTIGAÇÃO: Quadrados Perfeitos na Estrutura Primorial`);
console.log(`${'═'.repeat(80)}\n`);

// ═══════════════════════════════════════════════════════════════
// PARTE 1: Quadrados dos primos vs fronteiras primoriais
// ═══════════════════════════════════════════════════════════════
console.log(`── PARTE 1: Quadrados dos Primos vs Fronteiras Primoriais ──\n`);
console.log(`  p²  marca o PRIMEIRO LIXO de cada nível (Zona Segura)`);
console.log(`  P#  marca a FRONTEIRA de cada domínio primorial\n`);

const primorials = [];
for (let i = 1; i <= 8; i++) primorials.push({ k: i, p: primes[i-1], val: Number(primorial(i)) });

console.log(`  ${'p'.padStart(4)}  ${'p²'.padStart(10)}  ${'Nível'.padStart(6)}  ${'P#'.padStart(12)}  ${'p²/P#'.padStart(10)}  ${'log₂(p²)'.padStart(10)}  ${'log₂(P#)'.padStart(10)}  Posição`);
console.log(`  ${'─'.repeat(4)}  ${'─'.repeat(10)}  ${'─'.repeat(6)}  ${'─'.repeat(12)}  ${'─'.repeat(10)}  ${'─'.repeat(10)}  ${'─'.repeat(10)}  ${'─'.repeat(20)}`);

for (let i = 0; i < 10; i++) {
    const p = primes[i];
    const p2 = p * p;
    // Qual primorial está logo abaixo e acima de p²?
    let below = { k: 0, val: 1 }, above = { k: 99, val: Infinity };
    for (const pm of primorials) {
        if (pm.val <= p2 && pm.val > below.val) below = pm;
        if (pm.val > p2 && pm.val < above.val) above = pm;
    }
    const ratio = (p2 / below.val).toFixed(4);
    console.log(`  ${String(p).padStart(4)}  ${String(p2).padStart(10)}  ${String(below.k).padStart(6)}  ${String(below.val).padStart(12)}  ${ratio.padStart(10)}  ${Math.log2(p2).toFixed(3).padStart(10)}  ${Math.log2(below.val).toFixed(3).padStart(10)}  entre P${below.k}# e P${above.k}#`);
}

// ═══════════════════════════════════════════════════════════════
// PARTE 2: Decomposição primorial de n² para n = 1..50
// ═══════════════════════════════════════════════════════════════
console.log(`\n\n── PARTE 2: Decomposição Primorial dos Quadrados Perfeitos ──\n`);
console.log(`  N = c₁×2 + c₂×6 + c₃×30 + c₄×210 + ... + semente\n`);

const useBases = bases.slice(0, 5); // até 2310

function decomposeSmall(N) {
    let curr = N;
    const coefs = [];
    for (let i = useBases.length - 1; i >= 0; i--) {
        coefs.unshift(Math.floor(curr / useBases[i]));
        curr = curr % useBases[i];
    }
    return { coefs, seed: curr };
}

console.log(`  ${'n'.padStart(4)}  ${'n²'.padStart(8)}  ${'c₁(2)'.padStart(6)}  ${'c₂(6)'.padStart(6)}  ${'c₃(30)'.padStart(7)}  ${'c₄(210)'.padStart(8)}  ${'c₅(2310)'.padStart(9)}  Sem  ${'n²mod6'.padStart(7)}  ${'n²mod30'.padStart(8)}  ${'n²mod210'.padStart(9)}  Primo?`);
console.log(`  ${'─'.repeat(4)}  ${'─'.repeat(8)}  ${'─'.repeat(6)}  ${'─'.repeat(6)}  ${'─'.repeat(7)}  ${'─'.repeat(8)}  ${'─'.repeat(9)}  ${'─'.repeat(3)}  ${'─'.repeat(7)}  ${'─'.repeat(8)}  ${'─'.repeat(9)}  ${'─'.repeat(6)}`);

const isPrime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };

for (let n = 1; n <= 35; n++) {
    const n2 = n * n;
    const { coefs, seed } = decomposeSmall(n2);
    const pr = isPrime(n) ? '★' : '';
    console.log(`  ${String(n).padStart(4)}  ${String(n2).padStart(8)}  ${String(coefs[0]).padStart(6)}  ${String(coefs[1]).padStart(6)}  ${String(coefs[2]).padStart(7)}  ${String(coefs[3]).padStart(8)}  ${String(coefs[4]).padStart(9)}  ${String(seed).padStart(3)}  ${String(n2 % 6).padStart(7)}  ${String(n2 % 30).padStart(8)}  ${String(n2 % 210).padStart(9)}  ${pr}`);
}

// ═══════════════════════════════════════════════════════════════
// PARTE 3: Resíduos de n² mod P# (spokes dos quadrados)
// ═══════════════════════════════════════════════════════════════
console.log(`\n\n── PARTE 3: Spokes dos Quadrados (n² mod P#) ──\n`);
console.log(`  Quais spokes do vazio os quadrados perfeitos podem ocupar?\n`);

for (const pk of [6, 30, 210]) {
    const residues = new Set();
    for (let n = 0; n < pk; n++) residues.add((n * n) % pk);
    const sorted = [...residues].sort((a, b) => a - b);

    // Quais desses são spokes (coprimos com pk)?
    const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
    const spokesOfPk = [];
    for (let i = 1; i < pk; i++) if (gcd(i, pk) === 1) spokesOfPk.push(i);

    const qrSpokes = sorted.filter(r => gcd(r, pk) === 1);
    const nonQrSpokes = spokesOfPk.filter(s => !residues.has(s));

    console.log(`  P# = ${pk}:`);
    console.log(`    Total resíduos quadráticos: ${residues.size} de ${pk}`);
    console.log(`    Resíduos QR: [${sorted.join(', ')}]`);
    console.log(`    Spokes do vazio: ${spokesOfPk.length} total`);
    console.log(`    Spokes que SÃO QR: ${qrSpokes.length} → [${qrSpokes.join(', ')}]`);
    console.log(`    Spokes que NÃO são QR: ${nonQrSpokes.length} → [${nonQrSpokes.join(', ')}]`);
    console.log(`    Fração QR/total spokes: ${qrSpokes.length}/${spokesOfPk.length} = ${(qrSpokes.length/spokesOfPk.length*100).toFixed(1)}%`);
    console.log();
}

// ═══════════════════════════════════════════════════════════════
// PARTE 4: Coeficiente máximo por coluna — quadrados vs todos
// ═══════════════════════════════════════════════════════════════
console.log(`\n── PARTE 4: Coeficientes dos Quadrados vs Todos os Números ──\n`);
console.log(`  Os quadrados "usam" mais os coeficientes altos? São "topos"?\n`);

const limit = 2310;
const statsAll = Array(5).fill(null).map(() => ({ sum: 0, max: 0, count: 0 }));
const statsSquares = Array(5).fill(null).map(() => ({ sum: 0, max: 0, count: 0 }));
const statsPrimes = Array(5).fill(null).map(() => ({ sum: 0, max: 0, count: 0 }));

for (let N = 1; N <= limit; N++) {
    const { coefs } = decomposeSmall(N);
    const isSq = Math.round(Math.sqrt(N)) ** 2 === N;
    const isP = isPrime(N);

    for (let j = 0; j < 5; j++) {
        statsAll[j].sum += coefs[j]; statsAll[j].count++;
        statsAll[j].max = Math.max(statsAll[j].max, coefs[j]);
        if (isSq) { statsSquares[j].sum += coefs[j]; statsSquares[j].count++; statsSquares[j].max = Math.max(statsSquares[j].max, coefs[j]); }
        if (isP) { statsPrimes[j].sum += coefs[j]; statsPrimes[j].count++; statsPrimes[j].max = Math.max(statsPrimes[j].max, coefs[j]); }
    }
}

console.log(`  ${'Coluna'.padStart(10)}  ${'Média(todos)'.padStart(14)}  ${'Média(n²)'.padStart(14)}  ${'Média(primo)'.padStart(14)}  ${'n²/todos'.padStart(10)}  ${'Kmax'.padStart(5)}`);
console.log(`  ${'─'.repeat(10)}  ${'─'.repeat(14)}  ${'─'.repeat(14)}  ${'─'.repeat(14)}  ${'─'.repeat(10)}  ${'─'.repeat(5)}`);
const colNames = ['c₁(B2)', 'c₂(B6)', 'c₃(B30)', 'c₄(B210)', 'c₅(B2310)'];
for (let j = 0; j < 5; j++) {
    const avgAll = statsAll[j].sum / statsAll[j].count;
    const avgSq = statsSquares[j].sum / statsSquares[j].count;
    const avgP = statsPrimes[j].sum / statsPrimes[j].count;
    console.log(`  ${colNames[j].padStart(10)}  ${avgAll.toFixed(4).padStart(14)}  ${avgSq.toFixed(4).padStart(14)}  ${avgP.toFixed(4).padStart(14)}  ${(avgSq/avgAll).toFixed(4).padStart(10)}  ${String(statsAll[j].max).padStart(5)}`);
}

// ═══════════════════════════════════════════════════════════════
// PARTE 5: Distância de n² até a fronteira primorial mais próxima
// ═══════════════════════════════════════════════════════════════
console.log(`\n\n── PARTE 5: Quadrados como "Topos" — Distância às Fronteiras ──\n`);
console.log(`  Se quadrados são "topos", devem ter relação especial com as fronteiras P#\n`);

const pList = [2, 6, 30, 210, 2310, 30030];

for (let n = 2; n <= 20; n++) {
    const n2 = n * n;
    const dists = pList.map(pk => {
        const below = Math.floor(n2 / pk) * pk;
        const above = below + pk;
        const dBelow = n2 - below;
        const dAbove = above - n2;
        return { pk, dBelow, dAbove, fracBelow: dBelow / pk, fracAbove: dAbove / pk };
    });

    const line = dists.slice(0, 4).map(d =>
        `${d.dBelow}/${d.pk}(${(d.fracBelow * 100).toFixed(0)}%)`
    ).join('  ');
    console.log(`  n=${String(n).padStart(2)}, n²=${String(n2).padStart(5)}: posição em [${line}]  ${isPrime(n) ? '★primo' : ''}`);
}

// ═══════════════════════════════════════════════════════════════
// PARTE 6: Padrão de n² mod P# para primos consecutivos
// ═══════════════════════════════════════════════════════════════
console.log(`\n\n── PARTE 6: Padrão p² mod P# para primos ──\n`);
console.log(`  O quadrado de cada primo ocupa qual posição no ciclo primorial?\n`);

const allPrimes = [];
for (let i = 2; i <= 500; i++) if (isPrime(i)) allPrimes.push(i);

console.log(`  ${'p'.padStart(4)}  ${'p²'.padStart(8)}  ${'p²%2'.padStart(5)}  ${'p²%6'.padStart(5)}  ${'p²%30'.padStart(6)}  ${'p²%210'.padStart(7)}  ${'p²%2310'.padStart(9)}  ${'spoke30'.padStart(8)}  ${'spoke210'.padStart(9)}`);
console.log(`  ${'─'.repeat(4)}  ${'─'.repeat(8)}  ${'─'.repeat(5)}  ${'─'.repeat(5)}  ${'─'.repeat(6)}  ${'─'.repeat(7)}  ${'─'.repeat(9)}  ${'─'.repeat(8)}  ${'─'.repeat(9)}`);

const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
const spokeMap30 = {};
const spokeMap210 = {};

for (let i = 0; i < Math.min(allPrimes.length, 30); i++) {
    const p = allPrimes[i];
    const p2 = p * p;
    const r30 = p2 % 30;
    const r210 = p2 % 210;
    const isSpoke30 = gcd(r30, 30) === 1 ? 'vazio' : 'FORA';
    const isSpoke210 = gcd(r210, 210) === 1 ? 'vazio' : 'FORA';

    spokeMap30[r30] = (spokeMap30[r30] || 0) + 1;
    spokeMap210[r210] = (spokeMap210[r210] || 0) + 1;

    if (i < 20)
        console.log(`  ${String(p).padStart(4)}  ${String(p2).padStart(8)}  ${String(p2 % 2).padStart(5)}  ${String(p2 % 6).padStart(5)}  ${String(r30).padStart(6)}  ${String(r210).padStart(7)}  ${String(p2 % 2310).padStart(9)}  ${isSpoke30.padStart(8)}  ${isSpoke210.padStart(9)}`);
}

console.log(`\n  Distribuição de p² mod 30 (para ${allPrimes.length} primos):`);
for (const [r, count] of Object.entries(spokeMap30).sort((a, b) => b[1] - a[1])) {
    const bar = '█'.repeat(Math.round(count / 2));
    console.log(`    spoke ${r.padStart(2)}: ${String(count).padStart(3)} primos  ${bar}`);
}

console.log(`\n  Distribuição de p² mod 210 (para ${allPrimes.length} primos):`);
for (const [r, count] of Object.entries(spokeMap210).sort((a, b) => b[1] - a[1]).slice(0, 15)) {
    console.log(`    spoke ${r.padStart(3)}: ${String(count).padStart(3)} primos`);
}

// ═══════════════════════════════════════════════════════════════
// PARTE 7: Sequência P# / p² — razão entre primorial e quadrado
// ═══════════════════════════════════════════════════════════════
console.log(`\n\n── PARTE 7: Razão P_k# / p_k² — A Escala da "Lacuna" ──\n`);
console.log(`  Se p² é o "topo" do nível, P# é a "fronteira". Qual a relação?\n`);

let prim = 1n;
console.log(`  ${'k'.padStart(3)}  ${'p_k'.padStart(5)}  ${'p_k²'.padStart(10)}  ${'P_k#'.padStart(14)}  ${'P#/p²'.padStart(12)}  ${'P#/(p²×p_{k+1})'.padStart(16)}  ${'ln(P#/p²)'.padStart(12)}`);
console.log(`  ${'─'.repeat(3)}  ${'─'.repeat(5)}  ${'─'.repeat(10)}  ${'─'.repeat(14)}  ${'─'.repeat(12)}  ${'─'.repeat(16)}  ${'─'.repeat(12)}`);

for (let k = 0; k < 10; k++) {
    const p = primes[k];
    prim *= BigInt(p);
    const p2 = BigInt(p) * BigInt(p);
    const ratio = Number(prim) / Number(p2);
    const nextP = primes[k + 1] || 0;
    const ratio2 = nextP ? ratio / nextP : 0;
    console.log(`  ${String(k+1).padStart(3)}  ${String(p).padStart(5)}  ${String(Number(p2)).padStart(10)}  ${String(prim).padStart(14)}  ${ratio.toFixed(4).padStart(12)}  ${ratio2.toFixed(6).padStart(16)}  ${Math.log(ratio).toFixed(4).padStart(12)}`);
}

// ═══════════════════════════════════════════════════════════════
// PARTE 8: Estrutura multiplicativa — n² na árvore primorial
// ═══════════════════════════════════════════════════════════════
console.log(`\n\n── PARTE 8: n² na Árvore Primorial — Profundidade e Coeficiente Líder ──\n`);

function primorialDepth(N) {
    for (let k = primorials.length - 1; k >= 0; k--)
        if (primorials[k].val <= N) return { depth: k + 1, primorial: primorials[k].val, coefLider: Math.floor(N / primorials[k].val) };
    return { depth: 0, primorial: 1, coefLider: N };
}

console.log(`  ${'n'.padStart(4)}  ${'n²'.padStart(10)}  ${'Prof'.padStart(5)}  ${'P#'.padStart(10)}  ${'cLíder'.padStart(7)}  ${'n²/P#'.padStart(10)}  ${'√(n²/P#)'.padStart(10)}  Tipo`);
console.log(`  ${'─'.repeat(4)}  ${'─'.repeat(10)}  ${'─'.repeat(5)}  ${'─'.repeat(10)}  ${'─'.repeat(7)}  ${'─'.repeat(10)}  ${'─'.repeat(10)}  ${'─'.repeat(15)}`);

for (let n = 2; n <= 50; n++) {
    const n2 = n * n;
    const { depth, primorial: pm, coefLider } = primorialDepth(n2);
    const ratio = n2 / pm;
    const sqrtRatio = Math.sqrt(ratio);
    const tipo = isPrime(n) ? 'primo' : (Math.round(Math.sqrt(n)) ** 2 === n ? 'quad²' : '');
    if (isPrime(n) || n <= 15 || n2 === 2310 || n === 48)
        console.log(`  ${String(n).padStart(4)}  ${String(n2).padStart(10)}  ${String(depth).padStart(5)}  ${String(pm).padStart(10)}  ${String(coefLider).padStart(7)}  ${ratio.toFixed(4).padStart(10)}  ${sqrtRatio.toFixed(4).padStart(10)}  ${tipo}`);
}

// ═══════════════════════════════════════════════════════════════
// PARTE 9: A sequência p²_{k+1} / P_k# — crescimento relativo
// ═══════════════════════════════════════════════════════════════
console.log(`\n\n── PARTE 9: p²_{k+1} / P_k# — O "Teto" da Zona Segura ──\n`);
console.log(`  A Zona Segura vai de 1 até p²_{k+1}. Isso está DENTRO ou FORA do domínio P_k#?\n`);

prim = 1n;
for (let k = 0; k < 10; k++) {
    const p = primes[k];
    prim *= BigInt(p);
    const pNext = primes[k + 1];
    if (!pNext) break;
    const pNext2 = pNext * pNext;
    const ratio = pNext2 / Number(prim);
    const dentro = pNext2 < Number(prim) ? 'DENTRO de P#' : 'FORA de P#';
    const zonaFrac = pNext2 < Number(prim) ? (pNext2 / Number(prim) * 100).toFixed(2) + '%' : '---';

    console.log(`  k=${k+1}: P${k+1}# = ${String(prim).padStart(12)}, p²_{${k+2}} = ${String(pNext).padStart(3)}² = ${String(pNext2).padStart(8)}  ratio=${ratio.toFixed(6).padStart(12)}  ${dentro}  (${zonaFrac})`);
}

console.log(`\n  ACHADO: A partir de P₄# = 210, p²_{k+1} < P_k# (zona segura DENTRO do domínio).`);
console.log(`  Isso significa que os quadrados são "topos" INTERNOS da estrutura, não externos.\n`);

console.log(`${'═'.repeat(80)}`);
