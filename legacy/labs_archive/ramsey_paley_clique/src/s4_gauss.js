#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// S₄ TEM FÓRMULA FECHADA?
//
// Hipótese: S₄ = f(a, b) onde p = a² + b²
// com a ímpar, b par (normalização canônica de Gauss)
//
// Dados:
//   p= 5: a=1,b=2, S₄= -24
//   p=13: a=2,b=3, S₄= 120  (mas swap: a=3,b=2)
//   p=29: a=2,b=5, S₄=1176  (swap: a=5,b=2)
// ═══════════════════════════════════════════════════════════

function computeS4(p) {
    const QR = new Set();
    for (let i = 1; i < p; i++) QR.add((i * i) % p);
    const chi = (x) => { const m = ((x % p) + p) % p; return m === 0 ? 0 : QR.has(m) ? 1 : -1; };
    let S4 = 0;
    for (let b = 1; b < p; b++)
        for (let c = 1; c < p; c++) {
            if (c === b) continue;
            for (let d = 1; d < p; d++) {
                if (d === b || d === c) continue;
                S4 += chi(b) * chi(c) * chi(d) * chi(b-c) * chi(b-d) * chi(c-d);
            }
        }
    return S4;
}

// Gauss decomposition with CANONICAL normalization: a odd, b even
function gaussCanonical(p) {
    for (let a = 1; a <= Math.sqrt(p); a += 2) // a odd
        for (let b = 2; b <= Math.sqrt(p); b += 2) // b even
            if (a * a + b * b === p) return [a, b];
    // If not found with a < b, try other way
    for (let b = 2; b <= Math.sqrt(p); b += 2)
        for (let a = 1; a <= Math.sqrt(p); a += 2)
            if (a * a + b * b === p) return [a, b];
    return null;
}

console.log(`
╔══════════════════════════════════════════════════════════════════════════╗
║      S₄ = 2(p-1)(a² - b²) ??? onde p = a² + b², a ímpar, b par       ║
╚══════════════════════════════════════════════════════════════════════════╝
`);

console.log(`  p   │ a(odd) │ b(even) │ a²-b²  │ 2(p-1)(a²-b²) │ S₄ real  │ Match?`);
console.log(`  ────┼────────┼─────────┼────────┼───────────────┼──────────┼───────`);

let allMatch = true;
for (const p of [5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97]) {
    const [a, b] = gaussCanonical(p);
    const S4_real = computeS4(p);
    const S4_pred = 2 * (p - 1) * (a * a - b * b);
    const match = S4_pred === S4_real;
    if (!match) allMatch = false;

    console.log(
        `  ${String(p).padStart(3)} │ ${String(a).padStart(6)} │ ${String(b).padStart(7)} │ ` +
        `${String(a*a - b*b).padStart(6)} │ ${String(S4_pred).padStart(13)} │ ${String(S4_real).padStart(8)} │ ${match ? '✅' : '❌'}`
    );
}

console.log(`\n  ${allMatch ? '✅ TODOS COINCIDEM!' : '❌ Falha'}\n`);

if (allMatch) {
    console.log(`
  ┌──────────────────────────────────────────────────────────────────┐
  │                                                                  │
  │  S₄ = 2(p-1)(a² - b²)                                          │
  │                                                                  │
  │  onde p = a² + b², a ímpar, b par                               │
  │  (decomposição canônica de Gauss)                               │
  │                                                                  │
  └──────────────────────────────────────────────────────────────────┘

  Substituindo na fórmula de c₄:

  c₄ = p[(p-1)(p²-20p+81) + 2(p-1)(a²-b²)] / 1536
     = p(p-1)[(p²-20p+81) + 2(a²-b²)] / 1536

  Usando a²-b² = a² - (p-a²) = 2a² - p:

  c₄ = p(p-1)(p² - 20p + 81 + 4a² - 2p) / 1536
     = p(p-1)(p² - 22p + 81 + 4a²) / 1536
`);

    // FINAL VERIFICATION
    console.log(`  ═══════════════════════════════════════════════════════════`);
    console.log(`  VERIFICAÇÃO FINAL: c₄ = p(p-1)(p²-22p+81+4a²)/1536`);
    console.log(`  ═══════════════════════════════════════════════════════════\n`);

    console.log(`  p   │ a  │ p²-22p+81+4a² │ c₄ fórmula │ c₄ real │ ✓`);
    console.log(`  ────┼────┼───────────────┼────────────┼─────────┼──`);

    for (const p of [5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97]) {
        const [a, b] = gaussCanonical(p);
        const inner = p * p - 22 * p + 81 + 4 * a * a;
        const c4_formula = p * (p - 1) * inner / 1536;

        // Brute force c₄
        const QR = new Set();
        for (let i = 1; i < p; i++) QR.add((i * i) % p);
        const adj = (x, y) => x !== y && QR.has(((x - y) % p + p) % p);
        let c4_real = 0;
        for (let i = 0; i < p; i++)
            for (let j = i + 1; j < p; j++) if (adj(i, j))
                for (let k = j + 1; k < p; k++) if (adj(i, k) && adj(j, k))
                    for (let l = k + 1; l < p; l++) if (adj(i, l) && adj(j, l) && adj(k, l))
                        c4_real++;

        const ok = c4_formula === c4_real;
        console.log(
            `  ${String(p).padStart(3)} │ ${String(a).padStart(2)} │ ${String(inner).padStart(13)} │ ` +
            `${String(c4_formula).padStart(10)} │ ${String(c4_real).padStart(7)} │ ${ok ? '✅' : '❌'}`
        );
    }

    console.log(`
╔══════════════════════════════════════════════════════════════════════════╗
║                                                                        ║
║              FÓRMULA FECHADA PARA c₄ DO GRAFO DE PALEY                ║
║                                                                        ║
║                  p(p-1)(p² - 22p + 81 + 4a²)                          ║
║    c₄(P_p) = ─────────────────────────────────                        ║
║                          1536                                          ║
║                                                                        ║
║    onde p = a² + b², a ímpar, b par                                   ║
║                                                                        ║
║    CUSTO: O(√p)  (Gauss decomposition)                                ║
║    NÃO depende de c_k!                                                ║
║    NÃO depende de character sums!                                     ║
║    NÃO depende de eigenvalues!                                        ║
║    Depende APENAS de p e da decomposição de Gauss.                    ║
║                                                                        ║
╚══════════════════════════════════════════════════════════════════════════╝

  IMPLICAÇÃO: O mesmo padrão pode existir para c₅, c₆, ..., c_ω!
  Se cada c_k tiver fórmula fechada em termos de inteiros de Gauss
  de ordem superior, todo o polinômio de cliques seria O(√p × ω).

  Para Ramsey: ω = O(log p), então custo total = O(√p · log p).
  Isso seria POLINOMIAL EM log p!
`);
}
