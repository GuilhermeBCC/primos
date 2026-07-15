#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// RASTREIO EXATO: Em cada passo do bootstrap K_m → P_p,
// qual é a ESTRUTURA de G[Γ]?
//
// Se G[Γ] for "K_s menos r arestas", e r for pequeno,
// podemos computar C(G[Γ]) via Pascal + r correções.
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

function choose(n, k) {
    if (k > n || k < 0) return 0;
    let r = 1;
    for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1);
    return Math.round(r);
}

function cliquePolyComplete(m) {
    // C(K_m) = Σ C(m,k) t^k  — Pascal puro
    const poly = [];
    for (let k = 0; k <= m; k++) poly.push(choose(m, k));
    return poly;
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

function countEdges(adj, n) {
    let e = 0;
    for (let i = 0; i < n; i++)
        for (let j = i + 1; j < n; j++) if (adj[i][j]) e++;
    return e;
}

function cliquePolynomial(adj, n) {
    const poly = [1];
    for (let k = 1; k <= n; k++) {
        let count = 0;
        function go(cl, s) {
            if (cl.length === k) { count++; return; }
            for (let v = s; v < n; v++) {
                let ok = true;
                for (const u of cl) if (!adj[u][v]) { ok = false; break; }
                if (ok) go([...cl, v], v + 1);
            }
        }
        go([], 0);
        if (count === 0) break;
        poly.push(count);
    }
    return poly;
}

function shiftPoly(p, s) { return Array(s).fill(0).concat(p); }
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

// ═══════════════════════════════════════════════════════════
const n = P;
const totalEdges = P * (P - 1) / 4;  // 203
let m = 2;
while (m * (m - 1) / 2 <= totalEdges) m++;
m--;

console.log(`╔════════════════════════════════════════════════════════════════════════╗`);
console.log(`║  RASTREIO: Estrutura de G[Γ] durante bootstrap K_${m} → P_${P}          ║`);
console.log(`╚════════════════════════════════════════════════════════════════════════╝\n`);

const target = buildPaley(P);

// Build K_m + extras
const adj = [];
for (let i = 0; i < n; i++) {
    adj[i] = new Uint8Array(n);
    for (let j = 0; j < n; j++)
        if (i !== j && i < m && j < m) adj[i][j] = 1;
}
let extraCount = totalEdges - m * (m - 1) / 2;
for (let i = m; i < n && extraCount > 0; i++)
    for (let j = i + 1; j < n && extraCount > 0; j++) {
        adj[i][j] = adj[j][i] = 1;
        extraCount--;
    }

// Edge differences
const toRemove = [], toAdd = [];
for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++) {
        if (target[i][j] && !adj[i][j]) toAdd.push([i, j]);
        if (!target[i][j] && adj[i][j]) toRemove.push([i, j]);
    }

const steps = Math.min(toRemove.length, toAdd.length);

console.log(`  K_${m}: ${m*(m-1)/2} arestas, C(K_${m}) = Pascal`);
console.log(`  Target: P_${P} com ${totalEdges} arestas`);
console.log(`  Swaps: ${steps}\n`);

console.log(`  Step │ Remove   │ |Γ_R| │ edges(Γ) │ max_edges │ missing │ density │ ω(Γ) │ Add      │ |Γ_A| │ ω_A`);
console.log(`  ${'─'.repeat(105)}`);

let currentPoly = cliquePolyComplete(m);
// Add c_1 for isolated vertices
currentPoly[1] = n;

for (let s = 0; s < steps; s++) {
    const [ri, rj] = toRemove[s];
    const [ai, aj] = toAdd[s];

    // REMOVE side
    const gammaR = commonNeighbors(adj, n, ri, rj);
    const subR = inducedSubgraph(adj, gammaR);
    const edgesR = countEdges(subR, gammaR.length);
    const maxEdgesR = gammaR.length * (gammaR.length - 1) / 2;
    const missingR = maxEdgesR - edgesR;
    const densityR = maxEdgesR > 0 ? (edgesR / maxEdgesR * 100).toFixed(0) : 'N/A';
    const C_R = cliquePolynomial(subR, gammaR.length);
    const omegaR = C_R.length - 1;

    // Apply removal
    adj[ri][rj] = adj[rj][ri] = 0;
    currentPoly = subPoly(currentPoly, shiftPoly(C_R, 2));

    // ADD side
    const gammaA = commonNeighbors(adj, n, ai, aj);
    const subA = inducedSubgraph(adj, gammaA);
    const C_A = cliquePolynomial(subA, gammaA.length);
    const omegaA = C_A.length - 1;

    adj[ai][aj] = adj[aj][ai] = 1;
    currentPoly = addPoly(currentPoly, shiftPoly(C_A, 2));

    // Clean trailing zeros
    while (currentPoly.length > 0 && currentPoly[currentPoly.length-1] === 0) currentPoly.pop();

    if (s < 15 || s % 10 === 0 || s === steps - 1) {
        console.log(
            `  ${String(s+1).padStart(4)} │ [${ri},${String(rj).padStart(2)}]    │ ${String(gammaR.length).padStart(4)}  │ ` +
            `${String(edgesR).padStart(7)}  │ ${String(maxEdgesR).padStart(8)}  │ ${String(missingR).padStart(6)}  │ ` +
            `${densityR.padStart(5)}%  │  ${String(omegaR).padStart(2)}  │ ` +
            `[${ai},${String(aj).padStart(2)}]    │ ${String(gammaA.length).padStart(4)}  │  ${omegaA}`
        );
    }
}

// Verify
const C_target = cliquePolynomial(target, P);
while (currentPoly.length > 0 && currentPoly[currentPoly.length-1] === 0) currentPoly.pop();
const match = JSON.stringify(currentPoly) === JSON.stringify(C_target);
console.log(`\n  Resultado: ${match ? '✅ CORRETO' : '❌ ERRO'}`);
console.log(`  C(P_29) = [${currentPoly.join(', ')}]`);

console.log(`\n${'═'.repeat(75)}`);
console.log(`  ANÁLISE: Quando G[Γ] deixa de ser "Pascal"?`);
console.log(`${'═'.repeat(75)}`);
console.log(`
  Se G[Γ] = K_s:         density = 100%, missing = 0  → C = Pascal, GRÁTIS
  Se G[Γ] = K_s - 1e:    density ≈ 99%,  missing = 1  → C = Pascal - 1 correção
  Se G[Γ] = K_s - re:    density ≈ ...,  missing = r  → C = Pascal - r correções?
  Se G[Γ] = genérico:    density ≈ 50%                → precisa brute force

  A QUESTÃO: podemos usar as "r correções" em vez do brute force?
  Se G[Γ] = K_s menos r arestas, e r é pequeno,
  cada aresta faltando contribui -t²·C(sub-subgrafo).
  Mas as contribuições INTERAGEM (uma aresta pode afetar
  os cliques que outra aresta destrói).

  Inclusão-exclusão exata: 2^r termos.
  Para r = O(1): polinomial.
  Para r = O(m): exponencial.
`);
