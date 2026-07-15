#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// INVESTIGAÇÃO: Estrutura aritmética dos A_v
//
// A_v = Σ_{T ⊆ E : v(T)=v} (-1)^|T|
//
// Se A_v tem fórmula fechada usando invariantes do grafo
// de Paley (eigenvalues, Legendre, etc.), então
// C(K_s \ E) é computável em tempo polinomial.
// ═══════════════════════════════════════════════════════════

function choose(n, k) {
    if (k > n || k < 0) return 0;
    let r = 1;
    for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1);
    return Math.round(r);
}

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

// Compute A_v by brute force (only for small r!)
function computeAv(s, nonEdges) {
    const r = nonEdges.length;
    if (r > 24) return null; // too many subsets
    const Av = new Array(s + 1).fill(0);
    for (let mask = 0; mask < (1 << r); mask++) {
        const verts = new Set();
        let bits = 0;
        for (let i = 0; i < r; i++) {
            if (mask & (1 << i)) {
                bits++;
                verts.add(nonEdges[i][0]);
                verts.add(nonEdges[i][1]);
            }
        }
        const v = verts.size;
        const sign = (bits % 2 === 0) ? 1 : -1;
        Av[v] += sign;
    }
    return Av;
}

// Compute non-edges of Paley within vertex set
function nonEdgesWithin(adj, verts) {
    const E = [];
    for (let i = 0; i < verts.length; i++)
        for (let j = i + 1; j < verts.length; j++)
            if (!adj[verts[i]][verts[j]]) E.push([verts[i], verts[j]]);
    return E;
}

// Count subgraph types in non-edge graph for understanding A_v
function graphInvariants(adj, verts) {
    const n = verts.length;
    // Build non-edge subgraph
    const H = [];
    for (let i = 0; i < n; i++) {
        H[i] = new Uint8Array(n);
        for (let j = 0; j < n; j++)
            if (i !== j && !adj[verts[i]][verts[j]]) H[i][j] = 1;
    }
    // Count edges, triangles, degrees in H
    let edges = 0;
    const deg = new Array(n).fill(0);
    for (let i = 0; i < n; i++)
        for (let j = i + 1; j < n; j++)
            if (H[i][j]) { edges++; deg[i]++; deg[j]++; }
    let tri = 0;
    for (let i = 0; i < n; i++)
        for (let j = i + 1; j < n; j++)
            for (let k = j + 1; k < n; k++)
                if (H[i][j] && H[j][k] && H[i][k]) tri++;
    // Wedges (paths of length 2)
    let wedges = 0;
    for (let i = 0; i < n; i++) wedges += choose(deg[i], 2);
    // Count K4 in H
    let k4 = 0;
    for (let i = 0; i < n; i++)
        for (let j = i+1; j < n; j++)
            if (H[i][j])
                for (let k = j+1; k < n; k++)
                    if (H[i][k] && H[j][k])
                        for (let l = k+1; l < n; l++)
                            if (H[i][l] && H[j][l] && H[k][l]) k4++;
    return { n, edges, tri, wedges, deg, k4 };
}

// ═══════════════════════════════════════════════════════════
// MÉTODO ALGÉBRICO: Derivar A_v das equações c_k = Σ A_v C(s-v,k-v)
// ═══════════════════════════════════════════════════════════
function deriveAv(s, cliquePoly) {
    // c_k = Σ_v A_v · C(s-v, k-v)
    // Solve sequentially: A_0 from c_0, A_1 from c_1, etc.
    const A = new Array(s + 1).fill(0);
    for (let v = 0; v <= s; v++) {
        // c_v = Σ_{w=0}^{v} A_w · C(s-w, v-w)
        // A_v = c_v - Σ_{w=0}^{v-1} A_w · C(s-w, v-w)
        let sum = 0;
        for (let w = 0; w < v; w++) {
            sum += A[w] * choose(s - w, v - w);
        }
        A[v] = (cliquePoly[v] || 0) - sum;
    }
    return A;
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

// ═══════════════════════════════════════════════════════════
// ANÁLISE PRINCIPAL
// ═══════════════════════════════════════════════════════════

const primes = [5, 13, 17, 29];

for (const p of primes) {
    console.log(`\n${'═'.repeat(75)}`);
    console.log(`  PALEY P_${p}: Análise de A_v`);
    console.log(`${'═'.repeat(75)}\n`);

    const adj = buildPaley(p);

    // Full graph analysis
    const fullVerts = Array.from({length: p}, (_, i) => i);
    const fullNE = nonEdgesWithin(adj, fullVerts);
    const fullPoly = cliquePolynomial(adj, p);

    console.log(`  C(P_${p}) = [${fullPoly.join(', ')}]`);
    console.log(`  |E| = ${p*(p-1)/4}, não-arestas = ${fullNE.length}`);

    // Derive A_v algebraically from clique polynomial
    const Av_alg = deriveAv(p, fullPoly);
    const nonzeroAv = Av_alg.map((a, v) => [v, a]).filter(([v, a]) => a !== 0);

    console.log(`\n  A_v (derivado de c_k = Σ A_v · C(${p}-v, k-v)):`);
    console.log(`  v    │ A_v            │ Fatoração`);
    console.log(`  ─────┼────────────────┼──────────────────`);
    for (const [v, a] of nonzeroAv) {
        // Try to factorize
        let factors = '';
        if (a % p === 0) factors += ` = ${a/p}·${p}`;
        if (Math.abs(a) === choose(fullNE.length, 1)) factors += ` = -|E|`;
        console.log(`  ${String(v).padStart(4)} │ ${String(a).padStart(14)} │${factors}`);
    }

    // For small p, verify with brute force
    if (fullNE.length <= 24) {
        const Av_bf = computeAv(p, fullNE);
        const match = nonzeroAv.every(([v, a]) => Av_bf[v] === a);
        console.log(`\n  Verificação brute force (2^${fullNE.length} = ${1 << fullNE.length}): ${match ? '✅' : '❌'}`);
    }

    // Graph invariants of non-edge graph
    const inv = graphInvariants(adj, fullVerts);
    console.log(`\n  Invariantes do grafo de não-arestas H:`);
    console.log(`    |V(H)| = ${inv.n}, |E(H)| = ${inv.edges}`);
    console.log(`    Triângulos = ${inv.tri}`);
    console.log(`    Wedges (caminhos-2) = ${inv.wedges}`);
    console.log(`    K₄ = ${inv.k4}`);

    // Compare A_v with invariants
    console.log(`\n  Relação A_v ↔ Invariantes:`);
    if (nonzeroAv.length >= 3) {
        const A0 = nonzeroAv.find(x => x[0] === 0)?.[1] || 0;
        const A2 = nonzeroAv.find(x => x[0] === 2)?.[1] || 0;
        const A3 = nonzeroAv.find(x => x[0] === 3)?.[1] || 0;
        const A4 = nonzeroAv.find(x => x[0] === 4)?.[1] || 0;
        console.log(`    A_0 = ${A0} = 1 ✓`);
        console.log(`    A_2 = ${A2} vs -|E(H)| = ${-inv.edges} → ${A2 === -inv.edges ? '✅ A₂ = -|E(H)|' : '❌'}`);
        console.log(`    A_3 = ${A3} vs wedges-tri = ${inv.wedges - inv.tri} → ${A3 === inv.wedges - inv.tri ? '✅ A₃ = wedges - tri' : '❌'}`);
        // A_4 analysis
        const nonadj_pairs = choose(inv.edges, 2) - inv.wedges;
        const expected_A4 = -(nonadj_pairs) + 3*inv.tri - inv.k4; // hypothesis
        const paths3 = (() => {
            // Count paths of length 3 in H
            const H = [];
            for (let i = 0; i < p; i++) {
                H[i] = new Uint8Array(p);
                for (let j = 0; j < p; j++)
                    if (i !== j && !adj[i][j]) H[i][j] = 1;
            }
            // P3: a-b-c-d where all edges exist, a≠d, and (a,c),(a,d),(b,d) may or may not exist
            // Actually for A_4 we need subsets T with v(T)=4
            // |T|=2, v=4: non-adjacent pair of non-edges. Sign +1. Count = C(|E|,2) - wedges
            // |T|=3, v=4: 3 edges on 4 vertices. Sign -1. Multiple types.
            // |T|=4, v=4: 4 edges on 4 vertices (various). Sign +1.
            // |T|=5, v=4: 5 edges on 4 vertices. Sign -1.
            // |T|=6, v=4: K_4 in H. Sign +1.
            return null;
        })();

        // Direct computation of A_4 components
        console.log(`    A_4 = ${A4}`);
        console.log(`      Componentes (para v(T)=4):`);
        console.log(`        |T|=2, v=4: +${nonadj_pairs} (pares não-adjacentes)`);

        // |T|=3, v=4: subsets of 3 edges covering exactly 4 vertices
        // These are: path of length 2 + isolated edge, triangle + pendant, etc.
        // Actually, 3 edges on 4 vertices: must be a tree + maybe extra
        // Types: path P₃ (a-b-c-d: 3 edges), star K_{1,3}, triangle + pendant
        // Wait: 3 edges on 4 vertices forming a connected graph: path or star
        // Not connected: impossible (3 edges, 4 vertices, each edge has 2 endpoints)
        // If disconnected: would need ≥ 2 components, smallest has ≥ 1 edge (2 verts),
        // remaining 2 edges on 2 vertices = one edge, total = 3 verts. 3+2=5 > 4.
        // Wait: 1 edge (2 verts) + 2 edges on 2 verts = can't, 2 edges on 2 verts means parallel.
        // So all 3-edge-4-vertex subgraphs ARE connected: path P₄ or star S₃.
    }
}

// ═══════════════════════════════════════════════════════════
// TESTE: A_v para Paley completo - relação com eigenvalues
// ═══════════════════════════════════════════════════════════

console.log(`\n${'═'.repeat(75)}`);
console.log(`  PADRÃO: A_v / C(|E|, v/2) para matching perfeito vs real`);
console.log(`${'═'.repeat(75)}\n`);

for (const p of [5, 13, 17, 29]) {
    const adj = buildPaley(p);
    const fullPoly = cliquePolynomial(adj, p);
    const Av = deriveAv(p, fullPoly);
    const nE = p * (p - 1) / 4; // non-edges

    console.log(`  P_${p}: |E|=${nE} não-arestas`);
    const row = [];
    for (let v = 0; v <= p; v++) {
        if (Av[v] !== 0) row.push(`A_${v}=${Av[v]}`);
    }
    console.log(`    ${row.join(', ')}`);

    // Check: does A_v satisfy alternating sum = 0?
    const total = Av.reduce((a, b) => a + b, 0);
    console.log(`    Σ A_v = ${total} (should be 0 for |E|>0: ${total === 0 ? '✅' : '❌'})`);

    // Euler characteristic of clique complex
    const chi = fullPoly.reduce((s, c, k) => s + ((k % 2 === 0 ? 1 : -1) * c), 0);
    console.log(`    C(P_${p}, -1) = ${chi} (Euler characteristic)`);
    console.log(`    A_${p} = ${Av[p]} vs (-1)^${p}·χ = ${Math.pow(-1,p)*chi} → ${Av[p] === Math.pow(-1,p)*chi ? '✅ A_s = (-1)^s · C(G,-1)' : '❌'}`);
    console.log();
}
