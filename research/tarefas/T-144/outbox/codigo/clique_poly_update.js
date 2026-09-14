#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// FÓRMULA DE ATUALIZAÇÃO DO POLINÔMIO DE CLIQUES
//
//   Remover aresta (u,v):
//     C_{G'}(t) = C_G(t) − t² · C_{G[Γ]}(t)
//     onde Γ = N(u) ∩ N(v)
//
//   Adicionar aresta (u,v):  
//     C_{G'}(t) = C_G(t) + t² · C_{G[Γ]}(t)
//     onde Γ = N(u) ∩ N(v) no grafo ANTES de adicionar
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

function cloneAdj(adj, n) {
    return adj.map(row => new Uint8Array(row));
}

// Contar k-cliques por brute force
function countCliques(adj, n, k) {
    if (k === 0) return 1;
    if (k === 1) return n;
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

// Polinômio de cliques completo
function cliquePolynomial(adj, n) {
    const poly = [1]; // c_0 = 1
    for (let k = 1; k <= n; k++) {
        const ck = countCliques(adj, n, k);
        if (ck === 0) break;
        poly.push(ck);
    }
    return poly;
}

// Vizinhos comuns de u e v
function commonNeighbors(adj, n, u, v) {
    const cn = [];
    for (let w = 0; w < n; w++) {
        if (w !== u && w !== v && adj[u][w] && adj[v][w]) cn.push(w);
    }
    return cn;
}

// Subgrafo induzido por um conjunto de vértices
function inducedSubgraph(adj, verts) {
    const n = verts.length;
    const sub = [];
    for (let i = 0; i < n; i++) {
        sub[i] = new Uint8Array(n);
        for (let j = 0; j < n; j++) {
            sub[i][j] = adj[verts[i]][verts[j]];
        }
    }
    return sub;
}

// Multiplicar polinômio por t^2
function shiftPoly(poly, shift) {
    return Array(shift).fill(0).concat(poly);
}

// Subtrair polinômios
function subtractPoly(a, b) {
    const n = Math.max(a.length, b.length);
    const result = [];
    for (let i = 0; i < n; i++) {
        result.push((a[i] || 0) - (b[i] || 0));
    }
    return result;
}

// Somar polinômios
function addPoly(a, b) {
    const n = Math.max(a.length, b.length);
    const result = [];
    for (let i = 0; i < n; i++) {
        result.push((a[i] || 0) + (b[i] || 0));
    }
    return result;
}

function polyToString(poly) {
    return poly.map((c, i) => {
        if (c === 0) return null;
        if (i === 0) return String(c);
        return `${c}t${i > 1 ? '^' + i : ''}`;
    }).filter(x => x !== null).join(' + ');
}

// ═══════════════════════════════════════════════════════════
// TESTE 1: Verificar a fórmula para P_29, remover aresta (0,1)
// ═══════════════════════════════════════════════════════════

console.log(`${'═'.repeat(70)}`);
console.log(`  TESTE 1: Remover aresta (0,1) de P_29`);
console.log(`${'═'.repeat(70)}\n`);

const adj = buildPaley(P);
const C_original = cliquePolynomial(adj, P);
console.log(`  C(P_29)  = ${polyToString(C_original)}`);

// Vizinhos comuns de 0 e 1
const gamma = commonNeighbors(adj, P, 0, 1);
console.log(`  Γ = N(0) ∩ N(1) = {${gamma.join(', ')}} (|Γ| = ${gamma.length} = λ)`);

// Subgrafo induzido por Γ
const subAdj = inducedSubgraph(adj, gamma);
const C_gamma = cliquePolynomial(subAdj, gamma.length);
console.log(`  C(G[Γ])  = ${polyToString(C_gamma)}`);

// Fórmula: C(G') = C(G) - t² · C(G[Γ])
const delta = shiftPoly(C_gamma, 2);
const C_predicted = subtractPoly(C_original, delta);
console.log(`\n  t² · C(G[Γ]) = ${polyToString(delta)}`);
console.log(`  C_fórmula = C(G) - t²·C(G[Γ]) = ${polyToString(C_predicted)}`);

// Verificação: computar diretamente
const adj2 = cloneAdj(adj, P);
adj2[0][1] = adj2[1][0] = 0;  // remover aresta (0,1)
const C_direct = cliquePolynomial(adj2, P);
console.log(`  C_direto  = ${polyToString(C_direct)}`);

const match1 = JSON.stringify(C_predicted) === JSON.stringify(C_direct);
console.log(`\n  ✅ Match: ${match1 ? 'SIM!' : 'NÃO'}`);

// ═══════════════════════════════════════════════════════════
// TESTE 2: Adicionar aresta ao complemento
// ═══════════════════════════════════════════════════════════

console.log(`\n${'═'.repeat(70)}`);
console.log(`  TESTE 2: Adicionar aresta (0,1) ao complemento Ḡ`);
console.log(`${'═'.repeat(70)}\n`);

// Construir complemento
const adjC = [];
for (let i = 0; i < P; i++) {
    adjC[i] = new Uint8Array(P);
    for (let j = 0; j < P; j++)
        if (i !== j) adjC[i][j] = 1 - adj[i][j];
}

const C_comp = cliquePolynomial(adjC, P);
console.log(`  C(Ḡ)     = ${polyToString(C_comp)}`);

// Em Ḡ, (0,1) NÃO é aresta. Vizinhos comuns em Ḡ:
const gammaC = commonNeighbors(adjC, P, 0, 1);
console.log(`  Γ_Ḡ = N_Ḡ(0) ∩ N_Ḡ(1) = {${gammaC.join(', ')}} (|Γ| = ${gammaC.length} = μ)`);

const subAdjC = inducedSubgraph(adjC, gammaC);
const C_gammaC = cliquePolynomial(subAdjC, gammaC.length);
console.log(`  C(Ḡ[Γ])  = ${polyToString(C_gammaC)}`);

// Fórmula: C(Ḡ + (0,1)) = C(Ḡ) + t² · C(Ḡ[Γ])
const deltaC = shiftPoly(C_gammaC, 2);
const C_predC = addPoly(C_comp, deltaC);
console.log(`\n  t² · C(Ḡ[Γ]) = ${polyToString(deltaC)}`);
console.log(`  C_fórmula = C(Ḡ) + t²·C(Ḡ[Γ]) = ${polyToString(C_predC)}`);

// Verificação direta
const adjC2 = cloneAdj(adjC, P);
adjC2[0][1] = adjC2[1][0] = 1;  // adicionar aresta (0,1) ao complemento
const C_directC = cliquePolynomial(adjC2, P);
console.log(`  C_direto  = ${polyToString(C_directC)}`);

const match2 = JSON.stringify(C_predC) === JSON.stringify(C_directC);
console.log(`\n  ✅ Match: ${match2 ? 'SIM!' : 'NÃO'}`);

// ═══════════════════════════════════════════════════════════
// TESTE 3: SWAP completo (remover de G, adicionar em Ḡ)
// ═══════════════════════════════════════════════════════════

console.log(`\n${'═'.repeat(70)}`);
console.log(`  TESTE 3: Swap — mover aresta (0,1) de G para Ḡ`);
console.log(`${'═'.repeat(70)}\n`);

console.log(`  ANTES:`);
console.log(`    C(G) = ${polyToString(C_original)}`);
console.log(`    C(Ḡ) = ${polyToString(C_comp)}`);

console.log(`\n  DELTA (vizinhos comuns):`);
console.log(`    Em G:  Γ = ${gamma.length} vértices, C(G[Γ]) = ${polyToString(C_gamma)}`);
console.log(`    Em Ḡ:  Γ = ${gammaC.length} vértices, C(Ḡ[Γ]) = ${polyToString(C_gammaC)}`);

console.log(`\n  DEPOIS:`);
console.log(`    C(G') = C(G) - t²·C(G[Γ]) = ${polyToString(C_predicted)}`);
console.log(`    C(Ḡ') = C(Ḡ) + t²·C(Ḡ[Γ]) = ${polyToString(C_predC)}`);

// Verificar conservação
console.log(`\n  CONSERVAÇÃO (nível por nível):`);
console.log(`  k │ c_k(G)+c_k(Ḡ) antes │ c_k(G')+c_k(Ḡ') depois │ C(n,k)  │ M_k antes │ M_k depois`);
console.log(`  ──┼──────────────────────┼────────────────────────┼─────────┼───────────┼──────────`);
function choose(n, k) {
    if (k > n || k < 0) return 0;
    let r = 1;
    for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1);
    return Math.round(r);
}

for (let k = 1; k <= 5; k++) {
    const before = (C_original[k] || 0) + (C_comp[k] || 0);
    const after = (C_predicted[k] || 0) + (C_predC[k] || 0);
    const total = choose(P, k);
    const Mbefore = total - before;
    const Mafter = total - after;
    console.log(`  ${k} │ ${String(before).padStart(10)}           │ ${String(after).padStart(10)}             │ ${String(total).padStart(7)} │ ${String(Mbefore).padStart(9)} │ ${String(Mafter).padStart(9)}`);
}

// ═══════════════════════════════════════════════════════════
// TESTE 4: Múltiplos swaps consecutivos com a fórmula
// ═══════════════════════════════════════════════════════════

console.log(`\n${'═'.repeat(70)}`);
console.log(`  TESTE 4: 10 swaps consecutivos usando APENAS a fórmula`);
console.log(`${'═'.repeat(70)}\n`);

// Reset to original Paley
const adjG = buildPaley(P);
let currentPoly = [...C_original];

// Target: build toward K_20 on vertices {0,...,19}
const T = 20;
const missing = [], removable = [];
for (let i = 0; i < P; i++)
    for (let j = i + 1; j < P; j++) {
        if (i < T && j < T && !adjG[i][j]) missing.push([i, j]);
        if (!(i < T && j < T) && adjG[i][j]) removable.push([i, j]);
    }

console.log(`  Swap │ C(t) via fórmula                                 │ ✓?`);
console.log(`  ─────┼──────────────────────────────────────────────────┼───`);

for (let s = 0; s < 10; s++) {
    const [ai, aj] = missing[s];
    const [ri, rj] = removable[s];

    // 1. Remover aresta (ri, rj): C -= t² · C(G[Γ_remove])
    const gammaR = commonNeighbors(adjG, P, ri, rj);
    const subR = inducedSubgraph(adjG, gammaR);
    const C_gammaR = cliquePolynomial(subR, gammaR.length);
    adjG[ri][rj] = adjG[rj][ri] = 0;
    currentPoly = subtractPoly(currentPoly, shiftPoly(C_gammaR, 2));

    // 2. Adicionar aresta (ai, aj): C += t² · C(G[Γ_add])
    const gammaA = commonNeighbors(adjG, P, ai, aj);
    const subA = inducedSubgraph(adjG, gammaA);
    const C_gammaA = cliquePolynomial(subA, gammaA.length);
    adjG[ai][aj] = adjG[aj][ai] = 1;
    currentPoly = addPoly(currentPoly, shiftPoly(C_gammaA, 2));

    // Verificar contra brute force
    const C_brute = cliquePolynomial(adjG, P);
    const ok = JSON.stringify(currentPoly.filter(x=>x)) === JSON.stringify(C_brute.filter(x=>x));
    
    // Format compact polynomial
    const polyStr = currentPoly.map((c, i) => c ? `${c}t^${i}` : null).filter(x=>x).join(' + ');
    console.log(`  ${String(s+1).padStart(4)} │ ${polyStr.padEnd(52)} │ ${ok ? '✅' : '❌'}`);
}

console.log(`\n${'═'.repeat(70)}`);
console.log(`  CONCLUSÃO`);
console.log(`${'═'.repeat(70)}`);
console.log(`
  A fórmula de atualização é EXATA:

  ┌──────────────────────────────────────────────────────────┐
  │                                                          │
  │   C(G ± e) = C(G) ± t² · C(G[N(u) ∩ N(v)])             │
  │                                                          │
  │   Onde:                                                  │
  │     e = (u,v) = aresta adicionada (+) ou removida (−)    │
  │     N(u) ∩ N(v) = vizinhos comuns de u e v               │
  │     G[S] = subgrafo induzido pelo conjunto S              │
  │                                                          │
  └──────────────────────────────────────────────────────────┘

  Para o grafo de Paley (SRG):
    - Remover aresta: |Γ| = λ = ${(P-5)/4} (constante!)
    - Adicionar aresta (em Ḡ): |Γ| = μ = ${(P-1)/4} (constante!)

  O custo computacional de um update é:
    O(λ² + polinômio de cliques de um grafo de ~λ vértices)
    ≪ O(recomputar C(G) do zero)
`);
