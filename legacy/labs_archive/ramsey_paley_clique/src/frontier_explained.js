#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// A FRONTEIRA: Inclusão-Exclusão para C(K_s \ E)
//
// Fórmula exata:
//   c_k(K_s \ E) = Σ_{T ⊆ E} (-1)^|T| · C(s - v(T), k - v(T))
//
// onde v(T) = |vertices cobertos por T|
// ═══════════════════════════════════════════════════════════

function choose(n, k) {
    if (k > n || k < 0) return 0;
    let r = 1;
    for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1);
    return Math.round(r);
}

function cliquePolyBrute(adj, n) {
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

// Computar C(K_s \ E) via inclusão-exclusão
function cliquePolyIE(s, removedEdges) {
    const r = removedEdges.length;
    const maxK = s;
    const poly = new Array(maxK + 1).fill(0);

    // Enumerar todos os 2^r subconjuntos T de E
    for (let mask = 0; mask < (1 << r); mask++) {
        // Encontrar v(T) = vértices cobertos por T
        const verts = new Set();
        let bits = 0;
        for (let i = 0; i < r; i++) {
            if (mask & (1 << i)) {
                bits++;
                verts.add(removedEdges[i][0]);
                verts.add(removedEdges[i][1]);
            }
        }
        const vT = verts.size;
        const sign = (bits % 2 === 0) ? 1 : -1;

        // Contribuir C(s - v(T), k - v(T)) para cada k
        for (let k = vT; k <= s; k++) {
            poly[k] += sign * choose(s - vT, k - vT);
        }
    }

    // Trim trailing zeros
    while (poly.length > 0 && poly[poly.length - 1] === 0) poly.pop();
    return poly;
}

// ═══════════════════════════════════════════════════════════
// EXEMPLO 1: K_5 menos 2 arestas NÃO adjacentes
// ═══════════════════════════════════════════════════════════
console.log(`${'═'.repeat(70)}`);
console.log(`  EXEMPLO 1: K₅ \\ {(0,1), (2,3)}  — arestas NÃO adjacentes`);
console.log(`${'═'.repeat(70)}\n`);

const s1 = 5;
const E1 = [[0,1], [2,3]];

console.log(`  Inclusão-Exclusão (4 termos = 2² subconjuntos):`);
console.log(`  ──────────────────────────────────────────────────`);
console.log(`  T = ∅         │ |T|=0, v(T)=0 │ +C(5,k)   │ +1, +5, +10, +10, +5, +1`);
console.log(`  T = {(0,1)}   │ |T|=1, v(T)=2 │ -C(3,k-2) │  0,  0,  -1,  -3, -3, -1`);
console.log(`  T = {(2,3)}   │ |T|=1, v(T)=2 │ -C(3,k-2) │  0,  0,  -1,  -3, -3, -1`);
console.log(`  T = {ambas}   │ |T|=2, v(T)=4 │ +C(1,k-4) │  0,  0,   0,   0, +1, +1`);
console.log(`  ──────────────┼───────────────┼───────────┼─────────────────────────`);
console.log(`  TOTAL         │               │           │ +1, +5,  +8,  +4,  0,  0`);

const polyIE1 = cliquePolyIE(s1, E1);

// Verificar com brute force
const adj1 = [];
for (let i = 0; i < s1; i++) {
    adj1[i] = new Uint8Array(s1);
    for (let j = 0; j < s1; j++) if (i !== j) adj1[i][j] = 1;
}
adj1[0][1] = adj1[1][0] = 0;
adj1[2][3] = adj1[3][2] = 0;
const polyBF1 = cliquePolyBrute(adj1, s1);

console.log(`\n  Fórmula I-E: [${polyIE1.join(', ')}]`);
console.log(`  Brute force: [${polyBF1.join(', ')}]`);
console.log(`  Match: ${JSON.stringify(polyIE1) === JSON.stringify(polyBF1) ? '✅' : '❌'}`);

// ═══════════════════════════════════════════════════════════
// EXEMPLO 2: K_5 menos 2 arestas ADJACENTES
// ═══════════════════════════════════════════════════════════
console.log(`\n${'═'.repeat(70)}`);
console.log(`  EXEMPLO 2: K₅ \\ {(0,1), (0,2)}  — arestas ADJACENTES (compartilham 0)`);
console.log(`${'═'.repeat(70)}\n`);

const E2 = [[0,1], [0,2]];

console.log(`  T = ∅         │ |T|=0, v(T)=0 │ +C(5,k)   │ +1, +5, +10, +10, +5, +1`);
console.log(`  T = {(0,1)}   │ |T|=1, v(T)=2 │ -C(3,k-2) │  0,  0,  -1,  -3, -3, -1`);
console.log(`  T = {(0,2)}   │ |T|=1, v(T)=2 │ -C(3,k-2) │  0,  0,  -1,  -3, -3, -1`);
console.log(`  T = {ambas}   │ |T|=2, v(T)=3 │ +C(2,k-3) │  0,  0,   0,  +1, +2, +1`);
console.log(`  ─────────────────────────────────────────────────────────────────`);
console.log(`  TOTAL         │               │           │ +1, +5,  +8,  +5, +1,  0`);
console.log(`                                              ↑ diferente do Ex.1!`);

const polyIE2 = cliquePolyIE(s1, E2);
const adj2 = [];
for (let i = 0; i < s1; i++) {
    adj2[i] = new Uint8Array(s1);
    for (let j = 0; j < s1; j++) if (i !== j) adj2[i][j] = 1;
}
adj2[0][1] = adj2[1][0] = 0;
adj2[0][2] = adj2[2][0] = 0;
const polyBF2 = cliquePolyBrute(adj2, s1);

console.log(`\n  Fórmula I-E: [${polyIE2.join(', ')}]`);
console.log(`  Brute force: [${polyBF2.join(', ')}]`);
console.log(`  Match: ${JSON.stringify(polyIE2) === JSON.stringify(polyBF2) ? '✅' : '❌'}`);

// ═══════════════════════════════════════════════════════════
// EXEMPLO 3: K_8 menos 5 arestas (caso realista)
// ═══════════════════════════════════════════════════════════
console.log(`\n${'═'.repeat(70)}`);
console.log(`  EXEMPLO 3: K₈ \\ {5 arestas}  — caso intermediário`);
console.log(`${'═'.repeat(70)}\n`);

const s3 = 8;
const E3 = [[0,1], [2,3], [4,5], [1,3], [0,5]]; // mix de adjacentes e não

console.log(`  Arestas removidas: ${E3.map(e => '('+e.join(',')+')').join(', ')}`);
console.log(`  Subconjuntos T: 2^5 = ${1 << 5} termos\n`);

// Agrupar por v(T)
const groups = {};
for (let mask = 0; mask < (1 << E3.length); mask++) {
    const verts = new Set();
    let bits = 0;
    for (let i = 0; i < E3.length; i++) {
        if (mask & (1 << i)) {
            bits++;
            verts.add(E3[i][0]);
            verts.add(E3[i][1]);
        }
    }
    const vT = verts.size;
    const sign = (bits % 2 === 0) ? 1 : -1;
    if (!groups[vT]) groups[vT] = { count: 0, signSum: 0 };
    groups[vT].count++;
    groups[vT].signSum += sign;
}

console.log(`  v(T) │ #subconjuntos │ Σ(-1)^|T| │ Contribuição para c_k`);
console.log(`  ─────┼───────────────┼───────────┼────────────────────────`);
for (const [v, g] of Object.entries(groups).sort((a,b) => a[0]-b[0])) {
    const contrib = g.signSum !== 0 ? `${g.signSum > 0 ? '+' : ''}${g.signSum} × C(${s3-v}, k-${v})` : '(cancela!)';
    console.log(`    ${String(v).padStart(2)} │ ${String(g.count).padStart(13)} │ ${String(g.signSum).padStart(9)} │ ${contrib}`);
}

const polyIE3 = cliquePolyIE(s3, E3);
const adj3 = [];
for (let i = 0; i < s3; i++) {
    adj3[i] = new Uint8Array(s3);
    for (let j = 0; j < s3; j++) if (i !== j) adj3[i][j] = 1;
}
for (const [a, b] of E3) { adj3[a][b] = adj3[b][a] = 0; }
const polyBF3 = cliquePolyBrute(adj3, s3);

console.log(`\n  Fórmula I-E:  [${polyIE3.join(', ')}]`);
console.log(`  Brute force:  [${polyBF3.join(', ')}]`);
console.log(`  Match: ${JSON.stringify(polyIE3) === JSON.stringify(polyBF3) ? '✅' : '❌'}`);

// ═══════════════════════════════════════════════════════════
// O PADRÃO: Quando os termos COLAPSAM?
// ═══════════════════════════════════════════════════════════
console.log(`\n${'═'.repeat(70)}`);
console.log(`  QUANDO 2^r COLAPSA PARA POUCOS TERMOS?`);
console.log(`${'═'.repeat(70)}\n`);

// Caso 1: Matching (arestas sem vértices em comum)
console.log(`  CASO A: Matching (arestas independentes)`);
console.log(`  ──────────────────────────────────────────`);
for (const r of [2, 5, 10, 20]) {
    const matching = [];
    for (let i = 0; i < r; i++) matching.push([2*i, 2*i+1]);
    // Todos os v(T) = 2|T|, e C(r, |T|) subconjuntos têm v(T)=2|T|
    // Σ(-1)^|T| para |T|=j é (-1)^j · C(r,j)
    // Total de termos DISTINTOS: r+1 (j = 0,1,...,r)
    console.log(`    r=${String(r).padStart(2)}: 2^r = ${String(1<<r).padStart(10)} termos → colapsam para ${r+1} termos`);
}

// Caso 2: Star (todas as arestas compartilham um vértice)
console.log(`\n  CASO B: Estrela (todas compartilham vértice 0)`);
console.log(`  ──────────────────────────────────────────`);
for (const r of [2, 5, 10, 20]) {
    const star = [];
    for (let i = 0; i < r; i++) star.push([0, i+1]);
    // v(T) = |T|+1 (vértice 0 + |T| pontas)
    // C(r, |T|) subconjuntos com |T|=j têm v(T)=j+1
    console.log(`    r=${String(r).padStart(2)}: 2^r = ${String(1<<r).padStart(10)} termos → colapsam para ${r+1} termos`);
}

// Caso 3: Genérico (sem estrutura especial)
console.log(`\n  CASO C: Arestas genéricas`);
console.log(`  ──────────────────────────────────────────`);
console.log(`    Os 2^r termos NÃO colapsam em geral.`);
console.log(`    MAS: podem ser agrupados por v(T).`);
console.log(`    Se existem no máximo V valores distintos de v(T),`);
console.log(`    precisamos de V coeficientes A_v = Σ_{T:v(T)=v} (-1)^|T|`);
console.log(`    e o resultado é: c_k = Σ_v A_v · C(s-v, k-v)`);
console.log(`    → no máximo s+1 termos!\n`);

// ═══════════════════════════════════════════════════════════
// A QUESTÃO REAL: Computar os A_v
// ═══════════════════════════════════════════════════════════
console.log(`${'═'.repeat(70)}`);
console.log(`  A QUESTÃO REAL: Computar A_v eficientemente`);
console.log(`${'═'.repeat(70)}`);
console.log(`
  Definimos:
    A_v = Σ_{T ⊆ E : v(T) = v} (-1)^|T|

  Então:
    c_k(K_s \\ E) = Σ_{v=0}^{s} A_v · C(s-v, k-v)

  Se conhecemos os A_v, o polinômio inteiro custa O(s²) — POLINOMIAL!

  A questão é: como computar os A_v?

  ┌───────────────────────────────────────────────────────┐
  │  Método Brute Force: enumerar 2^r subconjuntos        │
  │  Custo: O(2^r)                                        │
  │  Para r=46: 2^46 ≈ 10^14 → INTRATÁVEL                │
  │                                                       │
  │  Método "Estrutural": explorar o grafo das arestas    │
  │  Se as arestas removidas formam um grafo H com        │
  │  treewidth tw(H), os A_v podem ser computados         │
  │  via DP em O(r · 2^tw(H))                             │
  │  Para tw(H) = O(log r): POLINOMIAL!                   │
  │                                                       │
  │  Método "Algébrico": para o grafo de Paley, as        │
  │  arestas removidas têm estrutura aritmética            │
  │  (diferenças que são não-resíduos quadráticos).        │
  │  Pode existir uma fórmula fechada para A_v            │
  │  usando somas de caracteres.                           │
  └───────────────────────────────────────────────────────┘
`);

// ═══════════════════════════════════════════════════════════
// TESTE: Agrupamento por v(T) para caso realista
// ═══════════════════════════════════════════════════════════
console.log(`${'═'.repeat(70)}`);
console.log(`  TESTE: Agrupamento para K_18 \\ 46 arestas (do bootstrap P_29)`);
console.log(`${'═'.repeat(70)}\n`);

// Simular: arestas de Paley NÃO presentes entre vértices 0..17
// (estas são as arestas que faltam no meio do bootstrap)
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

const paley = buildPaley(29);
// Non-edges of Paley within {0,...,17}
const nonEdges = [];
for (let i = 0; i < 18; i++)
    for (let j = i+1; j < 18; j++)
        if (!paley[i][j]) nonEdges.push([i,j]);

console.log(`  K_18 tem ${choose(18,2)} = 153 arestas`);
console.log(`  Paley tem ${(() => { let c=0; for(let i=0;i<18;i++) for(let j=i+1;j<18;j++) if(paley[i][j]) c++; return c; })()} arestas entre {0,...,17}`);
console.log(`  Arestas faltando (não-arestas Paley): ${nonEdges.length}`);
console.log(`  Subconjuntos: 2^${nonEdges.length} ≈ ${Math.pow(2, nonEdges.length).toExponential(1)}\n`);

// Contar quantos valores DISTINTOS de v(T) existem
// Para r=46, não podemos enumerar 2^46. Mas podemos amostrar.
console.log(`  Amostragem aleatória de 100.000 subconjuntos:`);
const vCounts = {};
const SAMPLES = 100000;
for (let s = 0; s < SAMPLES; s++) {
    const verts = new Set();
    let bits = 0;
    for (let i = 0; i < nonEdges.length; i++) {
        if (Math.random() < 0.5) {
            bits++;
            verts.add(nonEdges[i][0]);
            verts.add(nonEdges[i][1]);
        }
    }
    const v = verts.size;
    vCounts[v] = (vCounts[v] || 0) + 1;
}

console.log(`  v(T) │ Frequência │ (de 100K amostras)`);
console.log(`  ─────┼────────────┼──────────────────`);
for (const [v, c] of Object.entries(vCounts).sort((a,b) => a[0]-b[0])) {
    const bar = '█'.repeat(Math.round(c / 1000));
    console.log(`    ${String(v).padStart(2)} │ ${String(c).padStart(10)} │ ${bar}`);
}

console.log(`
  Valores distintos de v(T): ${Object.keys(vCounts).length}
  → Precisamos de apenas ${Object.keys(vCounts).length} coeficientes A_v!
  → O polinômio c_k = Σ A_v · C(s-v, k-v) tem ${Object.keys(vCounts).length} termos.
  → Se soubermos os A_v, cada c_k custa O(${Object.keys(vCounts).length}) — INSTANTÂNEO!

  A FRONTEIRA:
  ════════════════════════════════════════════════════════
  Temos no máximo s+1 = 19 coeficientes A_v a determinar.
  Cada A_v é um número inteiro.
  
  Calcular os A_v por brute force: O(2^${nonEdges.length}) — intratável.
  
  MAS: se existe uma fórmula para A_v baseada na
  ESTRUTURA das arestas removidas (que para Paley
  são determinadas pelo símbolo de Legendre), então
  o custo total é POLINOMIAL.
  
  A_v = f(estrutura do grafo de não-arestas de Paley)
  
  Essa é a ÚNICA peça que falta.
  ════════════════════════════════════════════════════════
`);
