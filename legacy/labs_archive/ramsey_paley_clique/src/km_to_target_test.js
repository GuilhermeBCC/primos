#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// TESTE CRUCIAL: Começar de K_m, transformar em G alvo
// por edge-swaps, usando a fórmula de update.
//
// Questão: C(G_i[Γ]) é sempre computável em tempo polinomial?
// ═══════════════════════════════════════════════════════════

const P = 29;

function buildPaley(p) {
    const QR = new Set();
    for (let i = 1; i < p; i++) QR.add((i * i) % p);
    const adj = [];
    for (let i = 0; i < p; i++) {
        adj[i] = new Uint8Array(p);
        for (let j = 0; j < p; j++)
            if (i !== j && QR.has(((i - j) % p + p) % p)) adj[i][j] = 1;
    }
    return adj;
}

function commonNeighbors(adj, n, u, v) {
    const cn = [];
    for (let w = 0; w < n; w++)
        if (w !== u && w !== v && adj[u][w] && adj[v][w]) cn.push(w);
    return cn;
}

function inducedSubgraph(adj, verts) {
    const n = verts.length;
    const sub = [];
    for (let i = 0; i < n; i++) {
        sub[i] = new Uint8Array(n);
        for (let j = 0; j < n; j++) sub[i][j] = adj[verts[i]][verts[j]];
    }
    return sub;
}

function cliquePolynomial(adj, n) {
    const poly = [1];
    function countK(k) {
        let count = 0;
        function search(clique, start) {
            if (clique.length === k) { count++; return; }
            for (let v = start; v < n; v++) {
                let ok = true;
                for (const u of clique) if (!adj[u][v]) { ok = false; break; }
                if (ok) search([...clique, v], v + 1);
            }
        }
        search([], 0);
        return count;
    }
    for (let k = 1; k <= n; k++) {
        const ck = countK(k);
        if (ck === 0) break;
        poly.push(ck);
    }
    return poly;
}

function shiftPoly(poly, s) { return Array(s).fill(0).concat(poly); }
function addPoly(a, b) {
    const r = [];
    for (let i = 0; i < Math.max(a.length, b.length); i++)
        r.push((a[i]||0) + (b[i]||0));
    return r;
}
function subPoly(a, b) {
    const r = [];
    for (let i = 0; i < Math.max(a.length, b.length); i++)
        r.push((a[i]||0) - (b[i]||0));
    return r;
}
function choose(n, k) {
    if (k > n || k < 0) return 0;
    let r = 1;
    for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1);
    return Math.round(r);
}

// ═══════════════════════════════════════════════════════════
// CONSTRUIR G₀ = K_m ∪ I_{n-m}
// ═══════════════════════════════════════════════════════════

const n = P;
const totalEdges = P * (P - 1) / 4;  // 203
// K_m: m(m-1)/2 ≤ 203 → m = 20
let m = 2;
while (m * (m - 1) / 2 <= totalEdges) m++;
m--;

console.log(`╔════════════════════════════════════════════════════════════════════╗`);
console.log(`║  TESTE: K_${m} → P_${P} via edge-swaps com fórmula de update       ║`);
console.log(`╚════════════════════════════════════════════════════════════════════╝\n`);

// Build K_m on vertices {0,...,m-1}
const adj0 = [];
for (let i = 0; i < n; i++) {
    adj0[i] = new Uint8Array(n);
    for (let j = 0; j < n; j++)
        if (i !== j && i < m && j < m) adj0[i][j] = 1;
}

// Remaining edges: 203 - 190 = 13 edges scattered
// Place them on remaining vertices to match total
let extraCount = totalEdges - m * (m - 1) / 2;
for (let i = m; i < n && extraCount > 0; i++)
    for (let j = i + 1; j < n && extraCount > 0; j++) {
        adj0[i][j] = adj0[j][i] = 1;
        extraCount--;
    }

// C(G₀) - compute trivially
let currentPoly = cliquePolynomial(adj0, n);
console.log(`  G₀: K_${m} + extras`);
console.log(`  C(G₀) = [${currentPoly.join(', ')}]`);
console.log(`  ω(G₀) = ${currentPoly.length - 1}\n`);

// Target: Paley
const target = buildPaley(P);

// Find all edge differences
const toAdd = [];    // edges in target NOT in G₀
const toRemove = []; // edges in G₀ NOT in target
for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++) {
        if (target[i][j] && !adj0[i][j]) toAdd.push([i, j]);
        if (!target[i][j] && adj0[i][j]) toRemove.push([i, j]);
    }

console.log(`  Diferenças: ${toRemove.length} a remover, ${toAdd.length} a adicionar`);
console.log(`  Total de swaps: ${Math.max(toRemove.length, toAdd.length)}\n`);

// ═══════════════════════════════════════════════════════════
// EXECUTAR SWAPS COM TIMING
// ═══════════════════════════════════════════════════════════

const adjCurrent = adj0.map(r => new Uint8Array(r));
const steps = Math.min(toRemove.length, toAdd.length);

console.log(`  Step │ Op       │ |Γ|  │ ω(Γ) │ T(C[Γ])    │ ω(G) │ Acumulado`);
console.log(`  ${'─'.repeat(75)}`);

let totalTime = 0;
let stepCount = 0;

for (let s = 0; s < steps; s++) {
    // REMOVE one edge
    const [ri, rj] = toRemove[s];
    const gammaR = commonNeighbors(adjCurrent, n, ri, rj);
    
    const t0r = performance.now();
    const subR = inducedSubgraph(adjCurrent, gammaR);
    const C_gammaR = cliquePolynomial(subR, gammaR.length);
    const t1r = performance.now();
    
    adjCurrent[ri][rj] = adjCurrent[rj][ri] = 0;
    currentPoly = subPoly(currentPoly, shiftPoly(C_gammaR, 2));
    
    const timeR = t1r - t0r;
    totalTime += timeR;
    stepCount++;
    
    const omegaR = C_gammaR.length - 1;
    
    // ADD one edge
    const [ai, aj] = toAdd[s];
    const gammaA = commonNeighbors(adjCurrent, n, ai, aj);
    
    const t0a = performance.now();
    const subA = inducedSubgraph(adjCurrent, gammaA);
    const C_gammaA = cliquePolynomial(subA, gammaA.length);
    const t1a = performance.now();
    
    adjCurrent[ai][aj] = adjCurrent[aj][ai] = 1;
    currentPoly = addPoly(currentPoly, shiftPoly(C_gammaA, 2));
    
    const timeA = t1a - t0a;
    totalTime += timeA;
    stepCount++;
    
    const omegaA = C_gammaA.length - 1;
    const currentOmega = currentPoly.length - 1;
    while (currentPoly.length > 0 && currentPoly[currentPoly.length-1] === 0) currentPoly.pop();
    
    if (s < 10 || s === steps - 1 || s % 20 === 0) {
        console.log(
            `  ${String(s+1).padStart(4)} │ -[${ri},${String(rj).padStart(2)}]  │ ${String(gammaR.length).padStart(3)}  │  ${String(omegaR).padStart(2)}  │ ${timeR.toFixed(3).padStart(8)}ms  │  ${currentOmega}   │ ${totalTime.toFixed(1)}ms`
        );
        console.log(
            `       │ +[${ai},${String(aj).padStart(2)}]  │ ${String(gammaA.length).padStart(3)}  │  ${String(omegaA).padStart(2)}  │ ${timeA.toFixed(3).padStart(8)}ms  │      │`
        );
    }
}

console.log(`  ${'─'.repeat(75)}`);

// Verificar resultado final
const C_paley_direct = cliquePolynomial(target, P);
while (currentPoly.length > 0 && currentPoly[currentPoly.length-1] === 0) currentPoly.pop();
const match = JSON.stringify(currentPoly) === JSON.stringify(C_paley_direct);

console.log(`\n  Resultado final:`);
console.log(`    C(fórmula) = [${currentPoly.join(', ')}]`);
console.log(`    C(direto)  = [${C_paley_direct.join(', ')}]`);
console.log(`    Match: ${match ? '✅' : '❌'}`);

// ═══════════════════════════════════════════════════════════
// ANÁLISE: TAMANHO DE |Γ| AO LONGO DOS PASSOS
// ═══════════════════════════════════════════════════════════

console.log(`\n${'═'.repeat(70)}`);
console.log(`  ANÁLISE CRÍTICA: O que acontece com |Γ| e ω(Γ)?`);
console.log(`${'═'.repeat(70)}\n`);

// Redo tracking |Γ| sizes
const adjTrack = adj0.map(r => new Uint8Array(r));
const gammaSizes = [];
const gammaOmegas = [];

for (let s = 0; s < steps; s++) {
    const [ri, rj] = toRemove[s];
    const gR = commonNeighbors(adjTrack, n, ri, rj);
    const subR = inducedSubgraph(adjTrack, gR);
    const omR = cliquePolynomial(subR, gR.length).length - 1;
    gammaSizes.push(gR.length);
    gammaOmegas.push(omR);
    adjTrack[ri][rj] = adjTrack[rj][ri] = 0;
    
    const [ai, aj] = toAdd[s];
    const gA = commonNeighbors(adjTrack, n, ai, aj);
    const subA = inducedSubgraph(adjTrack, gA);
    const omA = cliquePolynomial(subA, gA.length).length - 1;
    gammaSizes.push(gA.length);
    gammaOmegas.push(omA);
    adjTrack[ai][aj] = adjTrack[aj][ai] = 1;
}

console.log(`  |Γ| ao longo dos ${gammaSizes.length} passos:`);
console.log(`    min = ${Math.min(...gammaSizes)}`);
console.log(`    max = ${Math.max(...gammaSizes)}`);
console.log(`    médio = ${(gammaSizes.reduce((a,b)=>a+b)/gammaSizes.length).toFixed(1)}`);

console.log(`\n  ω(G[Γ]) ao longo dos passos:`);
console.log(`    min = ${Math.min(...gammaOmegas)}`);
console.log(`    max = ${Math.max(...gammaOmegas)}`);
console.log(`    médio = ${(gammaOmegas.reduce((a,b)=>a+b)/gammaOmegas.length).toFixed(1)}`);

// Histogram of |Γ|
console.log(`\n  Histograma de |Γ|:`);
const hist = {};
for (const g of gammaSizes) {
    hist[g] = (hist[g] || 0) + 1;
}
for (const [size, count] of Object.entries(hist).sort((a,b) => a[0]-b[0])) {
    const bar = '█'.repeat(Math.ceil(count / 2));
    console.log(`    |Γ|=${String(size).padStart(2)}: ${bar} (${count})`);
}

// THE KEY QUESTION: Is computing C(G[Γ]) polynomial?
console.log(`\n${'═'.repeat(70)}`);
console.log(`  A QUESTÃO CENTRAL`);
console.log(`${'═'.repeat(70)}`);
console.log(`
  Complexidade de cada passo: O(|Γ|^{ω(Γ)-2})
  
  No INÍCIO (perto de K_m):
    |Γ| ≈ ${m-2} (quase todo K_m é vizinho comum)
    MAS: G[Γ] ≈ K_{${m-2}} → C(K_s) = binomial, TRIVIAL! O(1)
    ∴ Início é BARATO apesar de |Γ| grande

  No MEIO (grafo intermediário):
    |Γ| ≈ ${(gammaSizes.reduce((a,b)=>a+b)/gammaSizes.length).toFixed(0)} (vizinhança genérica)
    ω(Γ) ≈ ${(gammaOmegas.reduce((a,b)=>a+b)/gammaOmegas.length).toFixed(0)}
    G[Γ] = grafo ARBITRÁRIO → precisa computar C(G[Γ]) do zero!
    ∴ Meio é CARO: O(|Γ|^{ω(Γ)})

  No FINAL (perto de Paley):
    |Γ| ≈ λ = ${(P-5)/4} (SRG regularidade)
    ω(Γ) ≈ 2-3
    ∴ Final é BARATO: O(λ²)

  O GARGALO está no meio da transição, onde G[Γ] é um
  grafo genérico de ~${(gammaSizes.reduce((a,b)=>a+b)/gammaSizes.length).toFixed(0)} vértices e computar seu C(t) é #P-hard.
`);

console.log(`  Para P_29 (pequeno), |Γ| máximo = ${Math.max(...gammaSizes)}, factível.`);
console.log(`  Para P_997: |Γ| ≈ 250, e computar C de um grafo de 250 vértices`);
console.log(`  é intratável — 2^250 operações no pior caso.`);
