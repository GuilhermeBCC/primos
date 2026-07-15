#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c_k VIA EIGENVALUES + JACOBI SUMS (sem brute force)
//
// Eigenvalues de P_p:
//   r₁ = (p-1)/2,  multiplicidade 1
//   r₂ = (-1+√p)/2, multiplicidade (p-1)/2
//   r₃ = (-1-√p)/2, multiplicidade (p-1)/2
//
// trace(Aᵏ) = r₁ᵏ + (p-1)/2·(r₂ᵏ + r₃ᵏ)
//           = conta closed walks de comprimento k
//
// c_k NÃO é trace(Aᵏ)/k! — precisa de correções
// para subgrafos menores. Mas TODAS as correções
// envolvem contagens de subgrafos menores (c_1,...,c_{k-1})
// que já foram computados.
//
// Se a recursão funciona: c_k = f(eigenvalues, c_1,...,c_{k-1})
// E se c_1,...,c_3 são fechados, a questão é c_4.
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
// MÉTODO 1: trace(Aᵏ) dos eigenvalues
// ═══════════════════════════════════════════════════════════

console.log(`
╔══════════════════════════════════════════════════════════════════════════╗
║          c_k DOS EIGENVALUES: Até onde funciona?                       ║
╚══════════════════════════════════════════════════════════════════════════╝
`);

for (const p of [5, 13, 17, 29, 37, 41, 53]) {
    const d = (p - 1) / 2;
    const r1 = d;
    const r2 = (-1 + Math.sqrt(p)) / 2;
    const r3 = (-1 - Math.sqrt(p)) / 2;

    // trace(A^k) = r1^k + (p-1)/2 * (r2^k + r3^k)
    function traceAk(k) {
        return Math.round(
            Math.pow(r1, k) + d * (Math.pow(r2, k) + Math.pow(r3, k))
        );
    }

    const adj = buildPaley(p);
    const poly = cliquePolynomial(adj, p);

    // c_1 = p (trivial)
    // c_2 = trace(A²)/2
    // c_3 = trace(A³)/6
    // c_4 = ??? from trace(A⁴)
    //   trace(A⁴) = Σ_i Σ_j Σ_k Σ_l A_ij A_jk A_kl A_li (closed walks)
    //   = # closed walks of length 4
    //   = 4·(# 4-cycles) + # degenerate walks
    //   Degenerate: i-j-i-j, i-j-k-j, i-j-i-k, etc.

    const t2 = traceAk(2);
    const t3 = traceAk(3);
    const t4 = traceAk(4);

    const c2_from_eigen = t2 / 2;
    const c3_from_eigen = t3 / 6;

    // For c_4: we need the number of 4-cycles
    // trace(A⁴) = 8·(# C_4) + (degenerate walks)
    // Degenerate closed walks of length 4:
    //   Type 1: i-j-i-j (back and forth): each edge contributes 1, total = 2·|E| (2 orderings)
    //   Wait, a closed walk i→j→i→j→i: starts at i, goes to j, back to i, to j, back to i.
    //   That's ABAB pattern. For each edge (i,j): contributes 2 (start at i or start at j)... no,
    //   the walk is (i,j,i,j) counted once (starts at i).
    //   Actually trace(A⁴)_ii = Σ_j Σ_k Σ_l A_ij A_jk A_kl A_li
    //   = Σ paths of length 4 from i back to i.
    //   
    //   The degenerate contributions:
    //   (a) i-j-i-j-i: needs A_ij·A_ji·A_ij·A_ji = 1 for each edge (i,j). Σ_j A_ij² = deg(i) = d.
    //       Wait: Σ_j Σ_k Σ_l [j=l, k=i]: A_ij·A_ji·A_ij·A_ji = A_ij² = A_ij. So contribution per i: Σ_j A_ij = d.
    //       Total: p·d = p(p-1)/2
    //   (b) i-j-k-j-i (return through k): Σ_j Σ_k A_ij·A_jk·A_kj·A_ji = Σ_j A_ij² · Σ_k A_jk = Σ_j 1·d = d² per i? No...
    //       Wait: trace(A⁴) = Σ_i (A⁴)_ii = Σ_i Σ_j (A²)_ij² (by Cauchy-Schwarz-like decomposition)
    //       Actually trace(A⁴) = Σ_{i,j} (A²)_{ij}² = ||A²||_F²

    // Let me use the proper formula:
    // trace(A⁴) = Σ_{i,j} (A²)_{ij}²
    // For SRG(n,k,λ,μ): (A²)_{ij} = k if i=j, λ if i~j, μ if i≁j
    // trace(A⁴) = n·k² + |E|·2·λ² + (C(n,2)-|E|)·2·μ²
    // Wait: Σ_{i,j} (A²)_{ij}² = Σ_i (A²)_{ii}² + Σ_{i≠j} (A²)_{ij}²
    // = n·k² + |edges|·λ² + |non-edges|·μ²
    // But (A²)_{ij} for i~j is λ (common neighbors for edge), for i≁j is μ.
    // No wait: for i≠j: (A²)_{ij} = λ if edge, μ if non-edge. Each ORDERED pair counted once.
    // trace(A⁴) = n·k² + (# ordered edges)·λ² + (# ordered non-edges)·μ²
    // = n·k² + 2|E|·λ² + (n(n-1)-2|E|)·μ²
    // = n·k² + n·k·λ² + (n(n-1)-n·k)·μ²
    // = n·[k² + k·λ² + (n-1-k)·μ²]

    const k = d;
    const lam = (p - 5) / 4;  // lambda for Paley
    const mu = (p - 1) / 4;   // mu for Paley
    const t4_formula = p * (k * k + k * lam * lam + (p - 1 - k) * mu * mu);
    
    // Number of closed walks of length 4:
    // trace(A⁴) includes:
    //   (1) walks i-j-i-j-i (return paths): p·d (one per vertex per neighbor)
    //   (2) walks i-j-k-j-i (wedge retraces): for each wedge j-i-k, walk = i→j→i→k→... no
    //   Actually, the standard decomposition of trace(A⁴) in terms of subgraphs:
    //   trace(A⁴) = 8·C₄ + 2·(# paths of length 2) + (# edges)·2 + something
    //   
    //   More precisely, for a simple graph:
    //   trace(A⁴) = 2|E| + 4·Σ_i C(d_i,2) + 8·C₄
    //   where d_i is degree of vertex i, C₄ = # 4-cycles
    //   For d-regular: trace(A⁴) = 2·n·d/2·2 + 4·n·C(d,2) + 8·C₄
    //   Hmm, let me get this right.
    //   
    //   Closed walks of length 4 from vertex i:
    //   (a) i→j→i→j→i: d choices (back-and-forth on edge). Count: d per vertex.
    //   (b) i→j→i→k→i: d choices for j, (d-1) for k≠j. Count: d(d-1) per vertex.
    //   (c) i→j→k→j→i: for each neighbor j of i, and each neighbor k of j (k≠i):
    //       d choices for j, (d-1) choices for k. Count: d(d-1) per vertex.
    //   (d) i→j→k→l→i: genuine 4-cycle or path. This is the non-degenerate part.
    //
    //   Total degenerate: d + d(d-1) + d(d-1) = d + 2d(d-1) = d(2d-1) per vertex.
    //   Total degenerate all vertices: p·d·(2d-1)
    //   Non-degenerate: trace(A⁴) - p·d·(2d-1)
    //   
    //   The non-degenerate part counts 4-cycles and also paths i→j→k→l→i where
    //   {i,j,k,l} are 4 distinct vertices forming a cycle. Each 4-cycle is counted
    //   8 times (4 starting points × 2 directions).
    //   
    //   So: C₄ = (trace(A⁴) - p·d·(2d-1)) / 8

    const degenerate = p * d * (2 * d - 1);
    const C4 = (t4 - degenerate) / 8;

    // But C₄ (number of 4-cycles) is NOT c₄ (number of K₄).
    // For K₄ = complete graph on 4 vertices, we need a DIFFERENT formula.
    // K₄ counting from eigenvalues requires going beyond trace(A⁴).
    
    // The number of K₄ requires knowing the number of triangles sharing an edge,
    // which is related to trace(A³) and more.
    
    // For SRG: number of K₄ can be computed using:
    // 24·c₄ = Σ_{(i,j) edge} (# triangles through (i,j))·(# triangles through (i,j) - 1) - correction
    // Actually this isn't quite right.
    // 
    // For each edge (i,j), let t_ij = # common neighbors that are mutually adjacent.
    // Then K₄ through (i,j) = C(t_ij, 2).
    // But t_ij depends on the SPECIFIC edge, not just SRG parameters!
    // For SRG: common neighbors of edge (i,j) = λ vertices.
    // Among these λ vertices, the number of edges = t_ij is NOT determined by SRG params!
    // It varies from edge to edge.
    
    // THIS is exactly why eigenvalues alone DON'T determine c₄.

    console.log(`  P_${p}: d=${d}, λ=${lam}, μ=${mu}`);
    console.log(`    c_2: eigen=${c2_from_eigen}, real=${poly[2]} ${c2_from_eigen === poly[2] ? '✅' : '❌'}`);
    console.log(`    c_3: eigen=${c3_from_eigen}, real=${poly[3]} ${c3_from_eigen === (poly[3]||0) ? '✅' : '❌'}`);
    console.log(`    trace(A⁴)=${t4}, formula=${t4_formula} ${t4 === t4_formula ? '✅' : '❌'}`);
    console.log(`    C₄(4-cycles)=${C4}, c₄(K₄)=${poly[4]||0}`);
    console.log(`    C₄ ≠ c₄ em geral: eigenvalues dão C₄ mas NÃO c₄`);
    console.log();
}

// ═══════════════════════════════════════════════════════════
// MÉTODO 2: JACOBI SUM para c_4
//
// A soma de Jacobi J₂ = Σ_{a+b=1} χ(a)χ(b)
// para Legendre χ dá J₂ = -χ(-1) = -1 (trivial!)
//
// Precisamos de uma soma de MAIOR ORDEM.
// A soma relevante para c_4 é:
// S₄ = Σ_{distinct a,b,c} χ(a)χ(b)χ(c)χ(a-b)χ(a-c)χ(b-c)
// ═══════════════════════════════════════════════════════════

console.log(`${'═'.repeat(70)}`);
console.log(`  JACOBI SUM E SOMAS DE CARACTERES PARA c_4`);
console.log(`${'═'.repeat(70)}\n`);

// Compute various character sums
for (const p of [5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97]) {
    const QR = new Set();
    for (let i = 1; i < p; i++) QR.add((i * i) % p);
    const chi = (x) => {
        const m = ((x % p) + p) % p;
        if (m === 0) return 0;
        return QR.has(m) ? 1 : -1;
    };

    // J₂ = Σ_{a ∈ F_p^*, a≠1} χ(a)χ(1-a) = standard Jacobi sum
    let J2 = 0;
    for (let a = 1; a < p; a++) {
        if (a === 1) { J2 += chi(a) * 0; continue; } // 1-a = 0, chi(0) = 0... wait
        // Actually Jacobi sum: J(χ,χ) = Σ_{a+b=1, a,b ∈ F_p^*} χ(a)χ(b)
        // = Σ_{a=1}^{p-1}, a≠1: χ(a)χ(1-a) [since b = 1-a, b≠0 means a≠1]
        // Correction: a goes from 2 to p-1 (a≠0, a≠1... wait a=0 gives b=1 but a must be nonzero)
        // a ∈ {1, ..., p-1}, b = 1-a, b ∈ {1, ..., p-1} means a ≠ 0 and a ≠ 1
        // But a = 1: b = 0, excluded. So a ranges from 2 to p-1.
    }
    J2 = 0;
    for (let a = 2; a < p; a++) {
        J2 += chi(a) * chi(((1 - a) % p + p) % p);
    }

    // S₄: the specific 6th-degree character sum for c₄
    // S₄ = Σ_{b,c,d distinct, ≠0} Π_{6 pairs involving 0,b,c,d} χ(diff)
    // = Σ χ(b)χ(c)χ(d)χ(b-c)χ(b-d)χ(c-d)
    let S4 = 0;
    for (let b = 1; b < p; b++)
        for (let c = 1; c < p; c++) {
            if (c === b) continue;
            for (let d = 1; d < p; d++) {
                if (d === b || d === c) continue;
                S4 += chi(b) * chi(c) * chi(d) * chi(b - c) * chi(b - d) * chi(c - d);
            }
        }

    // c_4 from character sum (the full formula)
    // c_4 = (p/24) × Σ_{b,c,d} Π (1+χ)/2 = p/(24·64) × Σ_S T_S
    // where each T_S is a specific character sum
    // The FULL product expansion: Π(1+χ) = Σ_{S ⊆ 6 pairs} Π χ
    // has 64 terms. We need to compute all of them.
    let full_sum = 0;
    for (let b = 1; b < p; b++)
        for (let c = 1; c < p; c++) {
            if (c === b) continue;
            for (let d = 1; d < p; d++) {
                if (d === b || d === c) continue;
                full_sum +=
                    (1 + chi(b)) * (1 + chi(c)) * (1 + chi(d)) *
                    (1 + chi(b - c)) * (1 + chi(b - d)) * (1 + chi(c - d));
            }
        }
    const c4_from_sum = p * full_sum / (24 * 64);

    // Now decompose: full_sum = T_∅ + S₄ + (other terms)
    const T0 = (p - 1) * (p - 2) * (p - 3); // ordered distinct triples from F_p^*
    const other_terms = full_sum - T0 - S4;

    const adj = buildPaley(p);
    const poly = cliquePolynomial(adj, p);
    const c4_real = poly[4] || 0;

    // Gauss decomposition
    let ga = 0, gb = 0;
    for (let a = 0; a * a <= p; a++)
        for (let b = a; b * b <= p; b++)
            if (a * a + b * b === p) { ga = a; gb = b; }

    console.log(`  P_${p}: p = ${ga}² + ${gb}² = ${p}`);
    console.log(`    J₂ = ${J2} (trivial: = -χ(-1) = ${-chi(-1)})`);
    console.log(`    S₄ = ${S4}  (6ª ordem)`);
    console.log(`    T₀ = ${T0}  (leading: (p-1)(p-2)(p-3))`);
    console.log(`    full_sum = ${full_sum} = T₀ + S₄ + other = ${T0} + ${S4} + ${other_terms}`);
    console.log(`    c₄ = p·full_sum/(24·64) = ${c4_from_sum} vs real ${c4_real} ${c4_from_sum === c4_real ? '✅' : '❌'}`);
    
    // Key question: is S₄ determined by (p, a, b)?
    // Or equivalently: can we predict S₄ from the Gauss decomposition?
    console.log(`    S₄/p = ${(S4/p).toFixed(2)}, S₄/p² = ${(S4/p/p).toFixed(4)}`);
    console.log(`    (a²-b²) = ${ga*ga - gb*gb}, 2ab = ${2*ga*gb}`);
    console.log();
}

// ═══════════════════════════════════════════════════════════
// MÉTODO 3: Buscar fórmula c₄ = f(p, S₄) ou c₄ = f(p, a, b)
// ═══════════════════════════════════════════════════════════

console.log(`${'═'.repeat(70)}`);
console.log(`  BUSCA: c₄ como função de p e S₄`);
console.log(`${'═'.repeat(70)}\n`);

console.log(`  p   │ c₄     │ QR=C(p,4)/64 │ c₄-QR   │ S₄      │ other   │ full_sum`);
console.log(`  ────┼────────┼──────────────┼─────────┼─────────┼─────────┼─────────`);

for (const p of [5, 13, 17, 29, 37, 41, 53, 61, 73]) {
    const QR_set = new Set();
    for (let i = 1; i < p; i++) QR_set.add((i * i) % p);
    const chi = (x) => { const m = ((x % p) + p) % p; return m === 0 ? 0 : QR_set.has(m) ? 1 : -1; };

    let S4 = 0, full_sum = 0;
    const T0 = (p-1)*(p-2)*(p-3);
    for (let b = 1; b < p; b++)
        for (let c = 1; c < p; c++) {
            if (c === b) continue;
            for (let d = 1; d < p; d++) {
                if (d === b || d === c) continue;
                const cb = chi(b), cc = chi(c), cd = chi(d);
                const cbc = chi(b-c), cbd = chi(b-d), ccd = chi(c-d);
                S4 += cb * cc * cd * cbc * cbd * ccd;
                full_sum += (1+cb)*(1+cc)*(1+cd)*(1+cbc)*(1+cbd)*(1+ccd);
            }
        }
    
    const c4 = p * full_sum / (24 * 64);
    const qr = Math.round(choose(p, 4) / 64);
    const other = full_sum - T0 - S4;

    console.log(
        `  ${String(p).padStart(3)} │ ${String(c4).padStart(6)} │ ` +
        `${String(qr).padStart(12)} │ ${String(c4-qr).padStart(7)} │ ` +
        `${String(S4).padStart(7)} │ ${String(other).padStart(7)} │ ${full_sum}`
    );
}

// ═══════════════════════════════════════════════════════════
// INSIGHT FINAL: Relação entre "other terms" e SRG params
// ═══════════════════════════════════════════════════════════

console.log(`\n${'═'.repeat(70)}`);
console.log(`  DECOMPOSIÇÃO COMPLETA: full_sum = T₀ + T_lower + S₄`);
console.log(`${'═'.repeat(70)}\n`);

console.log(`  "other" são termos com 1-5 fatores χ.`);
console.log(`  Para SRG, termos com número PAR de χ por variável → polinomial em p.`);
console.log(`  Termos com número ÍMPAR → cancelam (Σ χ(x) = 0).\n`);

console.log(`  p   │ T₀             │ other          │ S₄          │ other/p²    │ S₄/p`);
console.log(`  ────┼────────────────┼────────────────┼─────────────┼─────────────┼──────`);

for (const p of [5, 13, 17, 29, 37, 41, 53, 61, 73]) {
    const QR_set = new Set();
    for (let i = 1; i < p; i++) QR_set.add((i * i) % p);
    const chi = (x) => { const m = ((x % p) + p) % p; return m === 0 ? 0 : QR_set.has(m) ? 1 : -1; };

    let S4 = 0, full_sum = 0;
    const T0 = (p-1)*(p-2)*(p-3);
    for (let b = 1; b < p; b++)
        for (let c = 1; c < p; c++) {
            if (c === b) continue;
            for (let d = 1; d < p; d++) {
                if (d === b || d === c) continue;
                const cb = chi(b), cc = chi(c), cd = chi(d);
                const cbc = chi(b-c), cbd = chi(b-d), ccd = chi(c-d);
                S4 += cb * cc * cd * cbc * cbd * ccd;
                full_sum += (1+cb)*(1+cc)*(1+cd)*(1+cbc)*(1+cbd)*(1+ccd);
            }
        }
    const other = full_sum - T0 - S4;

    // Check if "other" is a polynomial in p
    // Expected: other depends on SRG parameters (p, d, λ, μ) only
    const d = (p-1)/2;
    const lam = (p-5)/4;

    // Hypothesis: other = f(p) where f is a specific polynomial
    // Let me check other / (p-1):
    const ratio = other / (p - 1);

    console.log(
        `  ${String(p).padStart(3)} │ ${String(T0).padStart(14)} │ ${String(other).padStart(14)} │ ` +
        `${String(S4).padStart(11)} │ ${(other/p/p).toFixed(4).padStart(11)} │ ${(S4/p).toFixed(2).padStart(6)}`
    );
}

// Verify: full_sum = Σ over all 64 subsets S of Π χ for each S
// = T_∅ + Σ_{|S|=1}^{6} T_S
// Most T_S with |S| odd-per-variable cancel.
// The surviving non-trivial ones are:
//   |S|=2: "matchings" (pairs of non-adjacent edges in K_4's pair graph)
//   |S|=4: "complement matchings" 
//   |S|=6: all edges (but each vertex has degree 3 = odd, so this IS zero by character cancellation)
// Wait, for |S|=6: all 6 pairs, each vertex appears 3 times (odd).
// Σ over b: Σ χ(b)³ · ... = Σ χ(b) · ... (since χ²=1) → cancels? Not necessarily because b appears
// in multiple terms.

// Let me just enumerate all 64 subsets and classify which contribute
console.log(`\n${'═'.repeat(70)}`);
console.log(`  ENUMERAÇÃO COMPLETA: Todos os 64 termos para P_29`);
console.log(`${'═'.repeat(70)}\n`);

{
    const p = 29;
    const QR_set = new Set();
    for (let i = 1; i < p; i++) QR_set.add((i * i) % p);
    const chi = (x) => { const m = ((x % p) + p) % p; return m === 0 ? 0 : QR_set.has(m) ? 1 : -1; };
    
    const pairs = [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
    // labels: 0=a(=0), 1=b, 2=c, 3=d
    
    const results = [];
    for (let mask = 0; mask < 64; mask++) {
        // Compute the vertex degrees in this subset
        const vdeg = [0,0,0,0];
        let bits = 0;
        for (let i = 0; i < 6; i++) {
            if (mask & (1 << i)) {
                bits++;
                vdeg[pairs[i][0]]++;
                vdeg[pairs[i][1]]++;
            }
        }
        const balanced = vdeg.every(v => v % 2 === 0);
        
        // Compute the character sum for this subset
        let T = 0;
        for (let b = 1; b < p; b++)
            for (let c = 1; c < p; c++) {
                if (c === b) continue;
                for (let d = 1; d < p; d++) {
                    if (d === b || d === c) continue;
                    const diffs = [b, c, d, b-c, b-d, c-d];
                    let prod = 1;
                    for (let i = 0; i < 6; i++)
                        if (mask & (1 << i)) prod *= chi(diffs[i]);
                    T += prod;
                }
            }
        
        if (T !== 0) {
            const pairsStr = [];
            for (let i = 0; i < 6; i++)
                if (mask & (1 << i)) pairsStr.push(`(${pairs[i]})`);
            results.push({ mask, bits, balanced, T, pairsStr: pairsStr.join(',') || '∅', vdeg: vdeg.join('') });
        }
    }
    
    console.log(`  |S| │ Bal │ vdeg │ T_S         │ T_S/p    │ Pares`);
    console.log(`  ────┼─────┼──────┼─────────────┼──────────┼──────────────────────`);
    for (const r of results) {
        console.log(
            `   ${r.bits}  │  ${r.balanced ? 'Y' : 'N'}  │ ${r.vdeg}  │ ${String(r.T).padStart(11)} │ ` +
            `${(r.T/p).toFixed(2).padStart(8)} │ ${r.pairsStr}`
        );
    }
    
    const total = results.reduce((s, r) => s + r.T, 0) + (p-1)*(p-2)*(p-3); // T_∅ not in results if it's there
    console.log(`\n  Total de termos não-zero: ${results.length} (de 63 não-vazios)`);
}
