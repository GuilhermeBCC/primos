#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// CONSTRUINDO A FÓRMULA GERAL DE A_v
//
// Insight: A_v = Σ_{w=0}^{v} (-1)^{v-w} · c_w · C(p-w, v-w)
//
// Isso é Möbius inversion! Cada A_v é uma combinação linear
// dos c_w com coeficientes BINOMIAIS conhecidos.
//
// Os c_w para w ≤ 3 têm fórmulas fechadas (SRG).
// Vamos verificar se c_4 também tem fórmula para Paley.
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
// PARTE 1: Mostrar que A_v = Σ (-1)^{v-w} c_w C(p-w, v-w)
//          e que para w ≤ 3, c_w tem fórmula fechada
// ═══════════════════════════════════════════════════════════

console.log(`
╔══════════════════════════════════════════════════════════════════════════╗
║     A FÓRMULA DE MÖBIUS: A_v = Σ (-1)^{v-w} · c_w · C(p-w, v-w)      ║
╚══════════════════════════════════════════════════════════════════════════╝

  Cada A_v é uma soma FINITA de termos, onde cada termo usa:
    • um coeficiente binomial C(p-w, v-w) — CONHECIDO
    • um sinal (-1)^{v-w} — CONHECIDO
    • um c_w — o polinômio de cliques!

  Portanto: A_v é EXATAMENTE o mesmo que c_k, recodificado.

  MAS: para w ≤ 3, c_w tem fórmula fechada dos parâmetros SRG:
    c_0 = 1
    c_1 = p
    c_2 = p(p-1)/4
    c_3 = p(p-1)(p-5)/48
`);

// Verify c_3 formula for several primes
console.log(`  Verificação c_3 = p(p-1)(p-5)/48:`);
for (const p of [5, 13, 17, 29, 37, 41, 53, 61]) {
    const adj = buildPaley(p);
    const poly = cliquePolynomial(adj, p);
    const c3_formula = p * (p-1) * (p-5) / 48;
    const c3_real = poly[3] || 0;
    console.log(`    P_${p}: formula=${c3_formula}, real=${c3_real} ${c3_formula === c3_real ? '✅' : '❌'}`);
}

// ═══════════════════════════════════════════════════════════
// PARTE 2: Buscar fórmula para c_4
//
// Para Paley, c_4 envolve somas de caracteres de ordem 4.
// A decomposição de Gauss: p = a² + b² (única para p ≡ 1 mod 4)
// ═══════════════════════════════════════════════════════════

console.log(`\n${'═'.repeat(70)}`);
console.log(`  BUSCA DE c_4: Soma de caracteres para Paley`);
console.log(`${'═'.repeat(70)}\n`);

// Para cada primo p ≡ 1 mod 4, encontrar a,b tais que p = a² + b²
function gaussDecomp(p) {
    for (let a = 0; a <= Math.sqrt(p); a++)
        for (let b = a; b <= Math.sqrt(p); b++)
            if (a*a + b*b === p) return [a, b];
    return null;
}

console.log(`  p   │ p=a²+b²     │ c_4 real │ c_4 QR predict │ Diff   │ Diff/p │ a,b relation?`);
console.log(`  ────┼─────────────┼──────────┼────────────────┼────────┼────────┼─────────────`);

const c4data = [];

for (const p of [5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97]) {
    const adj = buildPaley(p);
    const poly = cliquePolynomial(adj, p);
    const c4 = poly[4] || 0;
    
    // Quasi-random prediction: C(p,4) / 2^6 = C(p,4)/64
    const qr = Math.round(choose(p, 4) / 64);
    const diff = c4 - qr;
    
    // Gauss decomposition
    const [a, b] = gaussDecomp(p) || [0, 0];
    
    c4data.push({ p, c4, qr, diff, a, b });
    
    console.log(
        `  ${String(p).padStart(3)} │ ${a}²+${b}²=${String(a*a+b*b).padStart(3)} │ ` +
        `${String(c4).padStart(8)} │ ${String(qr).padStart(14)} │ ${String(diff).padStart(6)} │ ` +
        `${(diff/p).toFixed(2).padStart(6)} │ a=${a}, b=${b}`
    );
}

// ═══════════════════════════════════════════════════════════
// PARTE 3: Calcular c_4 usando soma de caracteres direta
//
// c_4 = (1/24) Σ Π_{i<j} (1+χ(ai-aj))/2
//     = (1/24·2^6) Σ Π (1+χ(diff))
//     = (1/1536) Σ_{distinct a,b,c,d} Π_{6 pairs} (1 + χ(diff))
// ═══════════════════════════════════════════════════════════

console.log(`\n${'═'.repeat(70)}`);
console.log(`  c_4 VIA SOMA DE CARACTERES (computação direta)`);
console.log(`${'═'.repeat(70)}\n`);

for (const p of [5, 13, 17, 29, 37, 41, 53, 61, 73]) {
    const QR = new Set();
    for (let i = 1; i < p; i++) QR.add((i * i) % p);
    const chi = (x) => {
        const m = ((x % p) + p) % p;
        if (m === 0) return 0;
        return QR.has(m) ? 1 : -1;
    };

    // Count 4-cliques via character sum
    // Using translation invariance: fix a=0, multiply by p/4! → p/24
    // c_4 = (p/24) · Σ_{0<b<c<d<p} Π_{pairs} (1+χ(diff))/2
    // But we need distinct, not ordered. Let's just count directly.
    
    // OPTIMIZATION: use the formula
    // c_4 = (1/24) Σ_{a} Σ_{b≠a} Σ_{c≠a,b} Σ_{d≠a,b,c} Π (1+χ)/2
    // = p · (1/24) Σ_{b≠0} Σ_{c≠0,b} Σ_{d≠0,b,c} Π (1+χ(b))...(1+χ(d-c))/2^6
    // By translation invariance (set a=0):
    
    let sum = 0;
    for (let b = 1; b < p; b++)
        for (let c = 1; c < p; c++) {
            if (c === b) continue;
            for (let d = 1; d < p; d++) {
                if (d === b || d === c) continue;
                // Check all 6 pairs: (0,b), (0,c), (0,d), (b,c), (b,d), (c,d)
                const prod = 
                    (1 + chi(b)) * (1 + chi(c)) * (1 + chi(d)) *
                    (1 + chi(b - c)) * (1 + chi(b - d)) * (1 + chi(c - d));
                sum += prod;
            }
        }
    const c4_char = p * sum / (24 * 64); // 24 = 4!, 64 = 2^6
    
    const adj = buildPaley(p);
    const poly = cliquePolynomial(adj, p);
    const c4_real = poly[4] || 0;
    
    console.log(`  P_${p}: c_4(char sum) = ${c4_char}, c_4(brute) = ${c4_real} ${c4_char === c4_real ? '✅' : '❌'}`);
}

// ═══════════════════════════════════════════════════════════
// PARTE 4: Expandir a soma de caracteres
//
// Π (1+χ) = Σ_{S ⊆ pares} Π_{pair ∈ S} χ(diff)
// Os termos onde S é "desbalanceado" cancelam.
// Os termos que sobrevivem formam um POLINÔMIO nos
// parâmetros p, J(χ,χ), etc.
// ═══════════════════════════════════════════════════════════

console.log(`\n${'═'.repeat(70)}`);
console.log(`  DECOMPOSIÇÃO: Termos não-zero na expansão de c_4`);
console.log(`${'═'.repeat(70)}\n`);

// For c_4, we expand Π_{6 pairs} (1+χ(diff_ij)):
// = Σ_{S ⊆ {6 pairs}} Π_{(i,j) ∈ S} χ(diff_ij)
// Each term is a product of Legendre symbols.
// By Weil, each term summed over (a,b,c,d) is either:
//   O(p^2) (leading term, when S has balanced exponents)
//   O(p^{3/2}) (correction terms)
//   or 0 (when some variable appears odd number of times)

// For 4 vertices {a,b,c,d}, there are 6 pairs:
// (a,b), (a,c), (a,d), (b,c), (b,d), (c,d)
// Each vertex appears in 3 pairs.

// A subset S of pairs is "balanced" if each vertex appears an EVEN number of times.
// (Because χ² = 1, so only the parity matters.)
// If a vertex appears odd times, the sum over that vertex cancels: Σ_x χ(...)·χ(x-...) = O(√p).

// For 4 vertices, 6 pairs, each vertex in 3 pairs:
// Balanced subsets S: each of the 4 vertices appears 0 or 2 times in S.
// 3 pairs per vertex → vertex appears 0 or 2 times → choose 0 or 2 from 3 pairs.

// The balanced subsets correspond to CYCLE SPACE of K_4.
// K_4 has cycle space of dimension 3 (= |E| - |V| + 1 = 6 - 4 + 1 = 3).
// So there are 2^3 = 8 balanced subsets.

// These 8 subsets are:
const pairs6 = [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]]; // 6 pairs of {0,1,2,3}
console.log(`  6 pares de {0,1,2,3}: ${pairs6.map(p => `(${p})`).join(', ')}\n`);
console.log(`  Subconjuntos BALANCEADOS (cada vértice aparece par de vezes):`);

const balanced = [];
for (let mask = 0; mask < 64; mask++) {
    const count = [0,0,0,0];
    let bits = 0;
    for (let i = 0; i < 6; i++) {
        if (mask & (1 << i)) {
            bits++;
            count[pairs6[i][0]]++;
            count[pairs6[i][1]]++;
        }
    }
    if (count.every(c => c % 2 === 0)) {
        const pairsInS = [];
        for (let i = 0; i < 6; i++)
            if (mask & (1 << i)) pairsInS.push(`(${pairs6[i]})`);
        balanced.push({ mask, bits, pairs: pairsInS.join(',') || '∅' });
    }
}

console.log(`  |S| │ Subconjunto          │ Tipo`);
console.log(`  ────┼──────────────────────┼─────`);
for (const b of balanced) {
    let tipo = '';
    if (b.bits === 0) tipo = 'vazio → 1 (leading term)';
    else if (b.bits === 2) tipo = 'matching → χ(aᵢ-aⱼ)χ(aₖ-aₗ)';
    else if (b.bits === 4) tipo = 'complement of matching';
    else if (b.bits === 3) tipo = 'triângulo → χ(cycle)';
    else if (b.bits === 6) tipo = 'K_4 completo → Π χ = χ(Δ)⁶ = 1';
    console.log(`   ${b.bits}  │ ${b.pairs.padEnd(20)} │ ${tipo}`);
}

console.log(`\n  Total: ${balanced.length} subconjuntos balanceados = 2^3 (espaço de ciclos de K_4)\n`);

// Now evaluate each balanced subset's contribution
for (const p of [29]) {
    const QR = new Set();
    for (let i = 1; i < p; i++) QR.add((i * i) % p);
    const chi = (x) => {
        const m = ((x % p) + p) % p;
        if (m === 0) return 0;
        return QR.has(m) ? 1 : -1;
    };
    
    console.log(`  Contribuição de cada tipo para P_${p}:`);
    console.log(`  ─────────────────────────────────────────────────`);
    
    for (const bset of balanced) {
        // For each balanced subset, compute Σ over distinct (a=0,b,c,d) Π χ(diff)
        let sum = 0;
        for (let b = 1; b < p; b++)
            for (let c = 1; c < p; c++) {
                if (c === b) continue;
                for (let d = 1; d < p; d++) {
                    if (d === b || d === c) continue;
                    const diffs = [b, c, d, b-c, b-d, c-d]; // diffs for the 6 pairs with a=0
                    let prod = 1;
                    for (let i = 0; i < 6; i++)
                        if (bset.mask & (1 << i)) prod *= chi(diffs[i]);
                    sum += prod;
                }
            }
        const contrib = p * sum / (24 * 64);
        if (contrib !== 0) {
            console.log(`    S={${bset.pairs.padEnd(20)}} |S|=${bset.bits}: Σ = ${sum}, contrib = ${contrib.toFixed(1)}`);
        }
    }
    
    const adj = buildPaley(p);
    const poly = cliquePolynomial(adj, p);
    console.log(`\n    c_4(P_29) = ${poly[4]}`);
}

console.log(`
═══════════════════════════════════════════════════════════════
  ESTRUTURA DA FÓRMULA
═══════════════════════════════════════════════════════════════

  c_k = (1/k!·2^{C(k,2)}) Σ_{S ∈ cycle_space(K_k)} T_S

  onde T_S = Σ_{distinct (a₁,...,aₖ)} Π_{(i,j)∈S} χ(aᵢ-aⱼ)

  Cada T_S é uma SOMA DE CARACTERES sobre F_p^k.

  Propriedades:
  • S = ∅: T_∅ = p!/(p-k)! = falling factorial → leading term
  • |S| = 1: impossível (não balanceado)
  • |S| = 2 (matching): T = product of Jacobi sums
  • |S| = 3 (triângulo): T = Σ χ(a-b)χ(b-c)χ(c-a)
  • etc.

  Para k fixo: número de S = 2^{C(k,2)-k+1} = constante.
  Cada T_S é computável em O(p^{k-1}) tempo.
  Total para c_k: O(p^{k-1}).

  Para k = O(log p): O(p^{O(log p)}) = quasi-polinomial.

  A QUESTÃO: existe recursão T_S(k) → T_S(k-1) que reduza a O(p)?
`);
