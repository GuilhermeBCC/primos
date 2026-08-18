// HIPÓTESES SOBRE O COMPORTAMENTO DE N (limiar harmônico)
// Usando o Binômio Primorial como lente
//
// N = menor inteiro onde H(N) >= p
// Foco: região estável p >= 11 onde N/e^p → e^{-γ}
//
// Objetivo: encontrar uma LÓGICA para N em termos primorials

const gamma = 0.57721566490153286;
const e_neg_gamma = Math.exp(-gamma);  // 0.561459...

// Dados exatos (A004080 nos índices primos)
const dados = [
    { k: 1, p:  2, N: 4 },
    { k: 2, p:  3, N: 11 },
    { k: 3, p:  5, N: 83 },
    { k: 4, p:  7, N: 616 },
    { k: 5, p: 11, N: 33617 },
    { k: 6, p: 13, N: 248397 },
    { k: 7, p: 17, N: 13562027 },
    { k: 8, p: 19, N: 100210581 },
];

// Primorials e totientes
const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];
function primorial(k) {
    let P = 1; for (let i = 0; i < k; i++) P *= primes[i]; return P;
}
function totient(k) {
    let t = 1; for (let i = 0; i < k; i++) t *= (primes[i] - 1); return t;
}

console.log("=".repeat(80));
console.log("HIPÓTESES SOBRE N — Lente do Binômio Primorial");
console.log("=".repeat(80));

// ============================================================
// HIPÓTESE 1: N em termos de primorials
// Se N ≈ e^{p-γ}, e P# ≈ e^{θ(p)}, qual a relação N/P#?
// ============================================================
console.log("\n=== HIPÓTESE 1: N/P# e N/φ(P#) ===\n");
console.log("Se N = e^{p-γ} e P# = e^{θ(p)}, então N/P# = e^{p-γ-θ(p)}");
console.log("k\tp\tP#\t\tφ(P#)\t\tN\t\tN/P#\t\tN/φ(P#)\t\tP#×e^γ×ln(p)/N");

for (const d of dados) {
    const Pk = primorial(d.k);
    const phiPk = totient(d.k);
    const ratio_P = d.N / Pk;
    const ratio_phi = d.N / phiPk;
    // Mertens: φ/P# ~ e^{-γ}/ln(p), portanto P#/φ ~ e^γ × ln(p)
    // Se N ~ e^{p-γ}, então N/P# = e^{p-γ-θ(p)}
    // E N/φ = N/P# × P#/φ = e^{p-γ-θ(p)} × e^γ × ln(p) ?
    const mertens_check = (Pk * Math.exp(gamma) * Math.log(d.p)) / d.N;
    console.log(`${d.k}\t${d.p}\t${Pk}\t\t${phiPk}\t\t${d.N}\t\t${ratio_P.toFixed(4)}\t\t${ratio_phi.toFixed(4)}\t\t${mertens_check.toFixed(6)}`);
}

// ============================================================
// HIPÓTESE 2: N como múltiplo de P# × anti-filtro
// Anti-filtro = P#/φ(P#) = Π p/(p-1) ~ e^γ × ln(p)
// Portanto N = P# × (alguma função de p)?
// ============================================================
console.log("\n=== HIPÓTESE 2: N = P# × f(p) — qual f(p)? ===\n");
console.log("k\tp\tP#\t\tN\t\tf(p)=N/P#\tln(f)\t\tp-θ(p)\t\tp-θ+γ");

for (const d of dados) {
    const Pk = primorial(d.k);
    const f = d.N / Pk;
    const theta = Math.log(Pk);  // θ(p) = ln(P#) exatamente
    const diff = d.p - theta;
    console.log(`${d.k}\t${d.p}\t${Pk}\t\t${d.N}\t\t${f.toFixed(4)}\t\t${Math.log(f).toFixed(4)}\t\t${diff.toFixed(4)}\t\t${(diff + gamma).toFixed(4)}`);
}
console.log("\n→ Se ln(f) = p - θ(p) - γ, então f(p) = e^{p-θ(p)-γ} = N/P# ✓ (tautologia)");
console.log("→ O problema é que θ(p) - p diverge, então f(p) CRESCE sem limite.");

// ============================================================
// HIPÓTESE 3: N em termos do ANTI-FILTRO P#/φ(P#)
// Sabemos: P#/φ(P#) ~ e^γ × ln(p) (Mertens)
// E N ~ e^{p-γ}
// Portanto: N × φ(P#)/P# ~ e^{p-γ} × e^{-γ}/ln(p) = e^{p-2γ}/ln(p)
// ============================================================
console.log("\n=== HIPÓTESE 3: Decomposição N = (P#/φ) × φ × g(p) ===\n");
console.log("N = [P#/φ(P#)] × φ(P#) × [N/(P#)]");
console.log("  = anti_filtro × vazio × sobra\n");
console.log("k\tp\tanti_filtro\tvazio(φ)\tsobra(N/P#)\tproduto\t\tN");

for (const d of dados) {
    const Pk = primorial(d.k);
    const phiPk = totient(d.k);
    const anti = Pk / phiPk;
    const sobra = d.N / Pk;
    console.log(`${d.k}\t${d.p}\t${anti.toFixed(4)}\t\t${phiPk}\t\t${sobra.toFixed(4)}\t\t${(anti * phiPk * sobra).toFixed(0)}\t\t${d.N}`);
}

// ============================================================
// HIPÓTESE 4: O GAP entre primos consecutivos e o salto em N
// gap(p_k) = p_{k+1} - p_k
// salto_N = N_{k+1}/N_k
// Esperado: salto_N ≈ e^{gap}
// ============================================================
console.log("\n=== HIPÓTESE 4: Saltos N_{k+1}/N_k vs e^{gap} ===\n");
console.log("k\tp_k→p_{k+1}\tgap\tN_k/N_{k-1}\te^{gap}\t\terro%");

for (let i = 1; i < dados.length; i++) {
    const gap = dados[i].p - dados[i-1].p;
    const salto = dados[i].N / dados[i-1].N;
    const esperado = Math.exp(gap);
    const erro = ((salto - esperado) / esperado * 100).toFixed(2);
    console.log(`${dados[i-1].k}\t${dados[i-1].p} → ${dados[i].p}\t\t${gap}\t${salto.toFixed(4)}\t\t${esperado.toFixed(4)}\t\t${erro}%`);
}

// ============================================================
// HIPÓTESE 5: N como combinação dos termos do Binômio Primorial
// Inclusão-Exclusão: φ(P#) = Σ (-1)^|S| × P#/Π(p∈S)
// Questão: N pode ser escrito como soma similar?
// ============================================================
console.log("\n=== HIPÓTESE 5: N via Inclusão-Exclusão ===\n");
console.log("φ(P#) = P# × Π(1 - 1/p_i) = Σ(-1)^|S| × P#/Π_S");
console.log("N     = e^{p-γ} ≈ floor(e^{p-γ} + 1/2)");
console.log("\nQuanto N devora do Inclusão-Exclusão?\n");

function inclusaoExclusao(primesList) {
    // Retorna os termos grau a grau
    const k = primesList.length;
    const termos = [];
    for (let grau = 0; grau <= k; grau++) {
        // Todos subconjuntos de tamanho 'grau'
        const subs = subsets(primesList, grau);
        let soma = 0;
        const Pk = primesList.reduce((a, b) => a * b, 1);
        for (const sub of subs) {
            const prod = sub.reduce((a, b) => a * b, 1);
            soma += Pk / prod;
        }
        termos.push({ grau, count: subs.length, soma: Math.pow(-1, grau) * soma });
    }
    return termos;
}

function subsets(arr, k) {
    if (k === 0) return [[]];
    if (arr.length < k) return [];
    const result = [];
    for (let i = 0; i <= arr.length - k; i++) {
        const rest = subsets(arr.slice(i + 1), k - 1);
        for (const sub of rest) result.push([arr[i], ...sub]);
    }
    return result;
}

for (const d of dados.filter(d => d.k >= 3 && d.k <= 6)) {
    const pList = primes.slice(0, d.k);
    const Pk = primorial(d.k);
    const termos = inclusaoExclusao(pList);

    console.log(`\n--- p=${d.p}, P#=${Pk}, N=${d.N} ---`);
    let acum = 0;
    for (const t of termos) {
        acum += t.soma;
        const ratio = d.N / acum;
        console.log(`  grau ${t.grau}: ${t.count} termos, Σ parcial = ${acum.toFixed(0)}, N/Σ = ${ratio.toFixed(4)}`);
    }
    console.log(`  φ(P#) = ${totient(d.k)}, N/φ = ${(d.N / totient(d.k)).toFixed(4)}`);
}

// ============================================================
// HIPÓTESE 6: θ(p) e a derivada de N
// θ(p) = Σ ln(q) para q ≤ p (Chebyshev)
// N = e^{p-γ}
// P# = e^{θ(p)}
// Portanto: N/P# = e^{p - γ - θ(p)}
// O expoente p - θ(p) é a "falha" de θ
// ============================================================
console.log("\n=== HIPÓTESE 6: A falha de θ(p) e o comportamento de N ===\n");
console.log("k\tp\tθ(p)=ln(P#)\tp-θ(p)\t\tθ(p)/p\t\tN/P#=e^{p-γ-θ}");

for (const d of dados) {
    const Pk = primorial(d.k);
    const theta = Math.log(Pk);
    const falha = d.p - theta;
    console.log(`${d.k}\t${d.p}\t${theta.toFixed(4)}\t\t${falha.toFixed(4)}\t\t${(theta/d.p).toFixed(6)}\t\t${Math.exp(d.p - gamma - theta).toFixed(4)}`);
}

// ============================================================
// HIPÓTESE 7: Conjectura de Hickerson aplicada aos primos
// a(n) = floor(e^{n-γ} + 1/2)
// Refinamento Cantrell: a(n) = floor(u + 1/2 - 1/(24u) + 3/(640u³))
// ============================================================
console.log("\n=== HIPÓTESE 7: Hickerson vs Cantrell nos primos ===\n");
console.log("p\tN_real\t\tHickerson\tCantrell\terro_H\t\terro_C");

for (const d of dados) {
    const u = Math.exp(d.p - gamma);
    const hickerson = Math.floor(u + 0.5);
    const cantrell = Math.floor(u + 0.5 - 1/(24*u) + 3/(640*u*u*u));

    console.log(`${d.p}\t${d.N}\t\t${hickerson}\t\t${cantrell}\t\t${hickerson - d.N}\t\t${cantrell - d.N}`);
}

// ============================================================
// HIPÓTESE 8: N mod P# — posição de N dentro do ciclo primorial
// Se N é "quase" e^{p-γ}, onde cai no ciclo mod P#?
// É spoke? É lixo? Há padrão?
// ============================================================
console.log("\n=== HIPÓTESE 8: Posição de N no ciclo primorial ===\n");
console.log("k\tp\tP#\t\tN mod P#\tspoke?\t\tN/P# (quociente inteiro)");

for (const d of dados) {
    const Pk = primorial(d.k);
    const residuo = d.N % Pk;
    // Verificar se resíduo é coprimo a P#
    let isSpoke = true;
    for (let i = 0; i < d.k; i++) {
        if (residuo % primes[i] === 0) { isSpoke = false; break; }
    }
    const quociente = Math.floor(d.N / Pk);
    console.log(`${d.k}\t${d.p}\t${Pk}\t\t${residuo}\t\t${isSpoke ? '✅ SIM' : '❌ NÃO'}\t\t${quociente}`);
}

// ============================================================
// HIPÓTESE 9: Fatoração de N — que primos compõem N?
// ============================================================
console.log("\n=== HIPÓTESE 9: Fatoração de N ===\n");

function fatorar(n) {
    const fatores = [];
    let d = 2;
    let temp = n;
    while (d * d <= temp) {
        while (temp % d === 0) {
            fatores.push(d);
            temp = Math.floor(temp / d);
        }
        d++;
    }
    if (temp > 1) fatores.push(temp);
    return fatores;
}

for (const d of dados) {
    if (d.N > 1e8) {
        console.log(`p=${d.p}: N=${d.N} (muito grande para fatorar aqui)`);
        continue;
    }
    const f = fatorar(d.N);
    const agrupado = {};
    for (const p of f) agrupado[p] = (agrupado[p] || 0) + 1;
    const str = Object.entries(agrupado).map(([p, e]) => e > 1 ? `${p}^${e}` : p).join(' × ');
    console.log(`p=${d.p}: N=${d.N} = ${str}`);
}

// ============================================================
// HIPÓTESE 10: Relação com Binômio — grau de Inclusão-Exclusão
// Em cada nível k, o binômio primorial produz 2^k termos.
// Quantos "ciclos primorials completos" N contém?
// λ = N/P# = quantas cópias do domínio cabem em N
// E λ × φ(P#) ≈ π(N)? (via PNT)
// ============================================================
console.log("\n=== HIPÓTESE 10: λ = N/P# e candidatos vs π(N) ===\n");
console.log("k\tp\tλ=N/P#\t\tλ×φ(P#)\t\tπ(N)≈N/ln(N)\tratio\t\t2^k");

for (const d of dados) {
    const Pk = primorial(d.k);
    const phiPk = totient(d.k);
    const lambda = d.N / Pk;
    const candidatos = lambda * phiPk;
    const pi_N = d.N / Math.log(d.N);   // PNT approximation
    const ratio = candidatos / pi_N;
    console.log(`${d.k}\t${d.p}\t${lambda.toFixed(2)}\t\t${candidatos.toFixed(0)}\t\t${pi_N.toFixed(0)}\t\t${ratio.toFixed(4)}\t\t${Math.pow(2, d.k)}`);
}

// ============================================================
// RESUMO DAS HIPÓTESES
// ============================================================
console.log("\n" + "=".repeat(80));
console.log("RESUMO: Qual hipótese tem potencial?");
console.log("=".repeat(80));
console.log(`
FATOS CONFIRMADOS:
1. N = floor(e^{p-γ} + 1/2) — Hickerson, exato para todos os primos testados
2. N_{k+1}/N_k ≈ e^{gap} — saltos governados pelo gap entre primos
3. N/P# = e^{p-γ-θ(p)} — cresce porque θ(p) < p (sempre)
4. θ(p)/p → 1 mas p-θ(p) → +∞ como ~√p (sob RH)

HIPÓTESE CENTRAL:
A "dificuldade" de prever N é EQUIVALENTE à dificuldade de prever gaps.
N_{k+1} = N_k × e^{gap_k}, onde gap_k = p_{k+1} - p_k.

Se soubéssemos os gaps, teríamos N. Se soubéssemos N, teríamos os gaps.
A circularidade é irredutível — como demonstrado na Fórmula de Conexão.

PERSPECTIVA PRIMORIAL:
- N mod P# revela onde N cai no ciclo primorial
- λ = N/P# diz quantos domínios completos cabem
- λ × φ(P#) ≈ número de candidatos até N (por construção)
- Mas λ cresce como e^{p-θ(p)-γ}, que depende de θ(p)

A LENTE DO BINÔMIO PRIMORIAL:
- O anti-filtro P#/φ = Π p/(p-1) ~ e^γ ln(p) governa a DENSIDADE
- Mas N não é um múltiplo "limpo" de P# ou φ(P#)
- N está no nível ACIMA da cascata primorial
`);
