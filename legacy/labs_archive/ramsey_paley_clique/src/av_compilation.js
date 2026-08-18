#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// COMPILAÇÃO DOS PADRÕES DESCOBERTOS
//
// 5 Leis confirmadas + questões abertas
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

function deriveAv(s, cliquePoly) {
    const A = new Array(s + 1).fill(0);
    for (let v = 0; v <= s; v++) {
        let sum = 0;
        for (let w = 0; w < v; w++) sum += A[w] * choose(s - w, v - w);
        A[v] = (cliquePoly[v] || 0) - sum;
    }
    return A;
}

console.log(`
╔══════════════════════════════════════════════════════════════════════════╗
║             LEIS DOS COEFICIENTES A_v PARA GRAFOS DE PALEY             ║
╚══════════════════════════════════════════════════════════════════════════╝

  Contexto: c_k(K_p \\ E) = Σ_v A_v · C(p-v, k-v)
  onde E = não-arestas de P_p (i.e., K_p \\ E = P_p)
  Cada A_v é computável em O(1) se tiver fórmula fechada.

  ═══════════════════════════════════════════════════════════════
  LEI 1: A_0 = 1    (sempre)
  LEI 2: A_1 = 0    (sempre — nenhuma aresta cobre 1 vértice)
  LEI 3: A_2 = -pd/2    onde d = (p-1)/2
         = -(número de não-arestas)
  LEI 4: A_3 = pd(d-1)/2 - pdλ/6
         = (wedges do grafo H) - (triângulos de H)
         onde λ = (p-5)/4  (parâmetro SRG do complemento)
  LEI 5: A_p = (-1)^p · C(P_p, -1)
         = (-1)^p · (característica de Euler do complexo de cliques)
  LEI 6: A_v ≡ 0 (mod p) para 2 ≤ v ≤ p-1  (p ≡ 1 mod 4)
         (consequência da vertex-transitivity de P_p)
`);

// Verify Lei 6 and compute A_{p-1}
console.log(`  ═══════════════════════════════════════════════════════════════`);
console.log(`  VERIFICAÇÃO DAS LEIS + BUSCA DE A_4, A_{p-1}`);
console.log(`  ═══════════════════════════════════════════════════════════════\n`);

const primes = [5, 13, 17, 29, 37, 41];
const results = [];

for (const p of primes) {
    const adj = buildPaley(p);
    const poly = cliquePolynomial(adj, p);
    const Av = deriveAv(p, poly);
    const d = (p-1)/2;
    const lam = (p-5)/4;

    // LEI 3: A_2
    const A2_formula = -p * d / 2;
    // LEI 4: A_3
    const A3_formula = p * d * (d-1) / 2 - p * d * lam / 6;

    // A_4: buscar fórmula
    // Na notação do SRG complementar, H tem parâmetros (p, d, λ_H, μ_H) = (p, d, lam, lam+1)
    // Contagem de subgrafos de H com 4 vértices:
    //   matchings de tamanho 2 em H: C(|E|,2) - wedges
    //   P₃ (caminhos) em H: ...
    //   K_{1,3} (estrelas) em H: ...
    //   C₄ (4-ciclos) em H: ...
    //   K₄ em H: c_4(H) = c_4(P_p) (self-complementary)

    // Non-adjacent pairs:
    const nE = p * d / 2;
    const wedges = p * d * (d-1) / 2;
    const nonadj = choose(nE, 2) - wedges;

    // Paths P₃ in H (ordered: a-b-c-d):
    // For each edge (b,c), count (a neighbors of b but not c) × (d neighbors of c but not b)
    // For SRG: neighbors of b that are NOT neighbors of c (for edge (b,c)): d - 1 - λ_H = d-1-lam
    // So P₃ through edge (b,c) = (d-1-lam)^2 (choosing a and d independently)
    // Total ordered P₃ = |E| · (d-1-lam)^2
    // Unordered: /2 (for direction along the path)
    const P3_ordered = nE * Math.pow(d-1-lam, 2);
    const P3 = P3_ordered / 2;

    // Stars K_{1,3} in H: p · C(d, 3)
    const stars = p * choose(d, 3);

    // C₄ (4-cycles) in H for SRG: known formula
    // For SRG(n,k,λ,μ): # 4-cycles = n(n-1)/2 · [μ² terms...]
    // Using: 4·C₄ = Σ_{(u,v)} [number of common neighbors of u,v]^2 - terms
    // For edge (u,v): common neighbors = λ_H
    // For non-edge (u,v): common neighbors = μ_H = lam+1
    // trace(A_H^4) = Σ (eigenvalue)^4 = ... but complex

    // Let's just compute A_4 = nonadj - (3-edge-4-vertex subgraphs) + (4-edge-4-vertex) - (5-edge-4-vertex) + (K_4)
    // A_4 known from data, let's check patterns
    const A4_actual = Av[4];

    // Try: A_4 = -C(d, 2) · p? (hypothesis)
    // P_5: A_4=0, C(2,2)·5=5. No.
    // P_13: A_4=-260, C(6,2)·13=195. No.

    // Try expressing A_4/p and relating to SRG parameters
    const B4 = A4_actual / p;

    results.push({ p, d, lam, A2: Av[2], A3: Av[3], A4: Av[4], Ap: Av[p], Apm1: Av[p-1], B4 });

    console.log(`  P_${p} (d=${d}, λ=${lam}):`);
    console.log(`    A_2/p = ${Av[2]/p}  = -d = ${-d}  → ${Av[2]/p === -d ? '✅ A_2 = -pd' : '❌'}`);

    // Actually A_2 = -|E(H)| = -pd/2. So A_2/p = -d/2
    console.log(`    A_2/p = ${Av[2]/p}  vs -d/2 = ${-d/2}  → ${Av[2]/p === -d/2 ? '✅ A_2/p = -d/2' : '❌'}`);
    console.log(`    A_3/p = ${Av[3]/p}  formula = d(d-1)/2 - dλ/6 = ${d*(d-1)/2 - d*lam/6} → ${Av[3]/p === d*(d-1)/2 - d*lam/6 ? '✅' : '❌'}`);
    console.log(`    A_4/p = ${B4}`);
    console.log(`    A_p   = ${Av[p]} = p-1 = ${p-1}? → ${Av[p] === p-1 ? '✅' : '❌'}`);
    console.log(`    A_{p-1}/p = ${Av[p-1]/p}`);
    console.log();
}

// Buscar padrão em A_4/p
console.log(`  ═══════════════════════════════════════════════════════════════`);
console.log(`  BUSCA DE FÓRMULA PARA A_4/p`);
console.log(`  ═══════════════════════════════════════════════════════════════\n`);

console.log(`  p  │ d  │ λ  │ A_4/p     │ -C(d,3)   │ nonadj-P3-stars │ d(d-1)(d-2)/6`);
console.log(`  ───┼────┼────┼───────────┼───────────┼─────────────────┼──────────────`);

for (const r of results) {
    const cd3 = choose(r.d, 3);
    // Also compute: A_4/p using combinatorial formula
    // A_4 = Σ_{T⊆E, v(T)=4} (-1)^|T|
    // = (non-adj pairs) - (P₃ paths) - (K_{1,3} stars) + (C₄ cycles) + 3·(K₄ completes) + ...

    // For SRG complement, try A_4/p = -d(d-1)(d-2)/6 + correction
    const pred1 = -r.d * (r.d-1) * (r.d-2) / 6;
    // Or try -C(d,2)·(d-1-λ)/? ...
    const pred2 = -(choose(r.d, 2) * (r.d - 1 - r.lam));

    console.log(
        `  ${String(r.p).padStart(2)} │ ${String(r.d).padStart(2)} │ ${String(r.lam).padStart(2)} │ ` +
        `${String(r.B4).padStart(9)} │ ${String(-cd3).padStart(9)} │ ${String(pred2).padStart(15)} │ ${String(pred1).padStart(12)}`
    );
}

// Let's look at A_p and A_{p-1} patterns
console.log(`\n  ═══════════════════════════════════════════════════════════════`);
console.log(`  PADRÕES A_p e A_{p-1}`);
console.log(`  ═══════════════════════════════════════════════════════════════\n`);

console.log(`  p  │ A_p   │ p-1  │ A_{p-1}/p │ (-1)^p·C(G,-1)`);
console.log(`  ───┼───────┼──────┼───────────┼───────────────`);

for (const r of results) {
    const adj = buildPaley(r.p);
    const poly = cliquePolynomial(adj, r.p);
    const chi = poly.reduce((s, c, k) => s + ((k % 2 === 0 ? 1 : -1) * c), 0);
    const Av = deriveAv(r.p, poly);

    console.log(
        `  ${String(r.p).padStart(2)} │ ${String(Av[r.p]).padStart(5)} │ ${String(r.p-1).padStart(4)} │ ` +
        `${String(Av[r.p-1] % r.p === 0 ? Av[r.p-1]/r.p : 'N/A').padStart(9)} │ ${Math.pow(-1, r.p) * chi}`
    );
}

// Check: A_p = p-1 for all Paley? Or A_p = (-1)^p · chi?
console.log(`\n  Hipótese: A_p = (-1)^p · Σ_k (-1)^k c_k(P_p)`);
console.log(`  = (-1)^p · [1 - p + |E| - c_3 + c_4 - ...]`);
console.log();

// Check A_{p-1}: sequence -0, 2, -11, -27, -41, ...
// For p=5: 0
// For p=13: 2
// For p=17: -11
// For p=29: -27
// For p=37: -41
// Differences: 2, -13, -16, -14, ...
// Not obvious. Try: A_{p-1}/p vs d-1, d², etc.
console.log(`  A_{p-1}/p para vários p:`);
for (const r of results) {
    const v = r.Apm1 / r.p;
    if (Number.isInteger(v)) {
        console.log(`    p=${r.p}: ${v}  (d-1=${r.d-1}, -(d-1)=${-(r.d-1)}, -d²+d=${-r.d*r.d+r.d})`);
    } else {
        console.log(`    p=${r.p}: ${v.toFixed(2)} (NÃO INTEIRO!) d=${r.d}`);
    }
}

console.log(`
═══════════════════════════════════════════════════════════════════════
RESUMO: O QUE SABEMOS E O QUE FALTA
═══════════════════════════════════════════════════════════════════════

  SABEMOS (fórmulas fechadas em termos dos parâmetros SRG):
  ────────────────────────────────────────────────────────────
  A_0 = 1
  A_1 = 0
  A_2 = -pd/2  = -(não-arestas) = -p(p-1)/4
  A_3 = pd(d-1)/2 - pdλ/6  = wedges - triângulos
  A_p = (-1)^p · C(P_p, -1)  (Euler characteristic)
  A_v ≡ 0 (mod p) para 2 ≤ v ≤ p-1  (vertex-transitivity)

  FALTA (para completar o algoritmo):
  ────────────────────────────────────────────────────────────
  Fórmulas para A_4, A_5, ..., A_{p-1}

  OBSERVAÇÃO CRUCIAL:
  ────────────────────────────────────────────────────────────
  Todos os A_v são determinados UNICAMENTE pelo polinômio de
  cliques c_k. A relação é:

    A_v = c_v - Σ_{w<v} A_w · C(p-w, v-w)

  Ou seja: SE soubermos c_k para todo k, SABEMOS A_v para todo v.
  E vice-versa.

  Portanto: computar A_v = computar c_k.
  A_v é apenas uma RECODIFICAÇÃO do mesmo problema!

  A QUESTÃO REAL não é "encontrar A_v",
  mas sim "encontrar uma fórmula que NÃO dependa de c_k".
  Uma fórmula em termos de:
    - Parâmetros SRG (p, d, λ, μ)
    - Eigenvalues do Paley
    - Somas de caracteres / Jacobi sums
    - Invariantes topológicos
`);
