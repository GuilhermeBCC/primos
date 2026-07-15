// DUAS FORÇAS: Geração (+) e Eliminação (-)
//
// Dentro de cada spoke, o "padrão linear" dos primos emerge da competição:
//   F+(n) = candidatos até posição n (cresce linearmente: n+1)
//   F-(n) = intrusos até posição n (cresce quase linearmente)
//   Primos(n) = F+(n) - F-(n)
//
// A HIPÓTESE: Primos(n) ≈ n × ∏(1-1/p) + flutuação
// A flutuação é a "informação irredutível"

const gamma = 0.57721566490153286;

function sieve(max) {
    const s = new Uint8Array(max+1); s.fill(1); s[0]=0; s[1]=0;
    for(let i=2;i*i<=max;i++) if(s[i]) for(let j=i*i;j<=max;j+=i) s[j]=0;
    const out=[]; for(let i=2;i<=max;i++) if(s[i]) out.push(i); return out;
}

const primos = sieve(50000);
const primosSet = new Set(primos);
const BASE = 30;
const spokes = [1, 7, 11, 13, 17, 19, 23, 29];

console.log("=".repeat(80));
console.log("DUAS FORÇAS: A Lei de Criação dos Primos");
console.log("=".repeat(80));

// ============================================================
// 1. AS DUAS FORÇAS dentro do spoke 7
// ============================================================
console.log("\n=== 1. F+(n) e F-(n) dentro do spoke 7 ===\n");
console.log("F+(n) = candidatos gerados = n+1 (LINEAR)");
console.log("F-(n) = intrusos eliminados = compostos até posição n");
console.log("π_spoke(n) = F+(n) - F-(n) = primos até posição n\n");

const SPOKE = 7;
const N_MAX = 200;

let candidatos = 0;
let intrusos = 0;
let primos_spoke = 0;

console.log("n\t30n+7\tF+(n)\tF-(n)\tπ(n)\tπ/F+\t\tF-/F+\t\tStatus");
console.log("-".repeat(85));

const data = [];
for (let n = 0; n < N_MAX; n++) {
    const val = BASE * n + SPOKE;
    candidatos++;
    
    const isPrime = primosSet.has(val);
    if (isPrime) {
        primos_spoke++;
    } else {
        intrusos++;
    }
    
    const ratio_pi = primos_spoke / candidatos;
    const ratio_F = intrusos / candidatos;
    
    data.push({
        n, val, candidatos, intrusos, primos: primos_spoke,
        ratio_pi, ratio_F, isPrime
    });
    
    // Mostrar a cada 10 posições
    if (n % 20 === 0 || n < 15) {
        console.log(
            `${n}\t${val}\t${candidatos}\t${intrusos}\t${primos_spoke}\t` +
            `${ratio_pi.toFixed(4)}\t\t${ratio_F.toFixed(4)}\t\t${isPrime ? '★' : '✗'}`
        );
    }
}

// ============================================================
// 2. A LEI LINEAR: π_spoke(n) ≈ n × density
// ============================================================
console.log("\n=== 2. A lei linear: π_spoke(n) ≈ n × D ===\n");

// Calcular a densidade teórica: ∏(1-1/p) para p > 5
// Mas dentro de um spoke ESPECÍFICO, precisamos ser mais cuidadosos
// A densidade de primos no spoke r até x é ~ li(x) / φ(30)
// Ou em termos de n: π_spoke(n) ~ n / ln(30n+r)... mas isso NÃO é linear!

// Na verdade, a densidade DECRESCE como 1/ln(x) pelo PNT.
// MAS a densidade de SOBREVIVENTES ao crivo finito é quase constante.

// Vamos medir empiricamente
console.log("Densidade empírica π(n)/n por faixas:\n");
console.log("Faixa n\t\tPrimos\tCandid.\tDensidade\tProduto Euler parcial");

for (let faixa = 0; faixa < 200; faixa += 50) {
    const ini = faixa;
    const fim = Math.min(faixa + 50, N_MAX);
    let p_count = 0, c_count = 0;
    for (let n = ini; n < fim; n++) {
        c_count++;
        if (primosSet.has(BASE * n + SPOKE)) p_count++;
    }
    
    // Densidade teórica: precisamos dos primos até √(30×fim+7)
    const maxVal = 30 * fim + SPOKE;
    let euler = 1;
    for (const p of primos) {
        if (p > 5 && p * p <= maxVal) euler *= (1 - 1/p);
        if (p * p > maxVal) break;
    }
    
    console.log(
        `${ini}-${fim}\t\t${p_count}\t${c_count}\t${(p_count/c_count).toFixed(4)}\t\t${euler.toFixed(4)}`
    );
}

// ============================================================
// 3. AS DUAS FUNÇÕES EXPLÍCITAS
// ============================================================
console.log("\n=== 3. As duas funções explícitas ===\n");
console.log("FORÇA POSITIVA (+): Geração de candidatos");
console.log("  F+(n) = n + 1");
console.log("  Linear, determinística, trivial.\n");

console.log("FORÇA NEGATIVA (-): Eliminação por intrusos");
console.log("  F-(n) = Σ_{p>5} #{m ≤ n : (30m+r) ≡ 0 (mod p)}");
console.log("       = Σ_{p>5} ⌊(n - n₀(p))/p + 1⌋   (para n ≥ n₀(p))");
console.log("       ≈ n × Σ_{p>5} 1/p - n × Σ 1/(p_i×p_j) + ...");
console.log("       = n × [1 - ∏(1-1/p)]  (Inclusão-Exclusão)\n");

// Calcular F- teórico usando inclusão-exclusão nível a nível
console.log("F- decomposta por primo:\n");
console.log("Primo p\tn₀\t#mortos até n=199\tFração\t\t1/p");

function modInv(a, m) {
    let [old_r, rr] = [((a%m)+m)%m, m];
    let [old_s, s] = [1, 0];
    while (rr !== 0) {
        const q = Math.floor(old_r / rr);
        [old_r, rr] = [rr, old_r - q * rr];
        [old_s, s] = [s, old_s - q * s];
    }
    return ((old_s % m) + m) % m;
}

const mortosPorPrimo = [];
for (const p of primos.filter(p => p > 5 && p <= 50)) {
    const inv = modInv(BASE, p);
    const n0 = ((-SPOKE * inv) % p + p) % p;
    let count = 0;
    for (let n = n0; n < N_MAX; n += p) count++;
    const frac = count / N_MAX;
    console.log(`p=${p}\t${n0}\t${count}\t\t\t${frac.toFixed(4)}\t\t${(1/p).toFixed(4)}`);
    mortosPorPrimo.push({ p, n0, count, frac });
}

// ============================================================
// 4. INCLUSÃO-EXCLUSÃO: F- exata = Binômio Primorial!
// ============================================================
console.log("\n=== 4. F- = Binômio Primorial (Inclusão-Exclusão) ===\n");
console.log("F- é EXATAMENTE a Inclusão-Exclusão da Seção 1 do binomio_primorial.md!\n");
console.log("Grau\tContribuição a F-\t\t\tFormula");

// Grau 1: Σ n/p_i
// Grau 2: - Σ n/(p_i × p_j)
// Grau 3: + Σ n/(p_i × p_j × p_k)

const higherPrimes = primos.filter(p => p > 5 && p <= 47);
const n = N_MAX;

// Grau 1
let grau1 = 0;
for (const p of higherPrimes) grau1 += n / p;
console.log(`1\t+${grau1.toFixed(2)} (= n × Σ1/p)\t\t\t+n×${higherPrimes.map(p => '1/'+p).join('+')}`);

// Grau 2
let grau2 = 0;
for (let i = 0; i < higherPrimes.length; i++) {
    for (let j = i + 1; j < higherPrimes.length; j++) {
        grau2 += n / (higherPrimes[i] * higherPrimes[j]);
    }
}
console.log(`2\t-${grau2.toFixed(2)} (= n × Σ1/(p_i×p_j))\t\t-n×Σ1/(p_i×p_j)`);

// Grau 3
let grau3 = 0;
for (let i = 0; i < higherPrimes.length; i++) {
    for (let j = i + 1; j < higherPrimes.length; j++) {
        for (let k = j + 1; k < higherPrimes.length; k++) {
            grau3 += n / (higherPrimes[i] * higherPrimes[j] * higherPrimes[k]);
        }
    }
}
console.log(`3\t+${grau3.toFixed(2)}\t\t\t\t+n×Σ1/(p_i×p_j×p_k)`);

const F_minus_approx = grau1 - grau2 + grau3;
const F_minus_real = data[N_MAX-1].intrusos;
const densityIE = 1 - F_minus_approx / n;
let euler = 1;
for (const p of higherPrimes) euler *= (1 - 1/p);

console.log(`\nF- teórico (3 graus): ${F_minus_approx.toFixed(2)}`);
console.log(`F- real:              ${F_minus_real}`);
console.log(`\nDensidade = 1 - F-/n:`);
console.log(`  Inclusão-Exclusão: ${densityIE.toFixed(6)}`);
console.log(`  Produto de Euler:  ${euler.toFixed(6)}`);
console.log(`  Empírica:          ${data[N_MAX-1].ratio_pi.toFixed(6)}`);

// ============================================================
// 5. A FUNÇÃO FLUTUAÇÃO: δ(n) = π(n) - n×D
// ============================================================
console.log("\n=== 5. A flutuação δ(n) = π_spoke(n) - n × D ===\n");
console.log("Se as duas forças fossem perfeitamente lineares, δ = 0.");
console.log("A flutuação mede o 'ruído' da cascata.\n");

// Calcular com densidade empírica
const D = data[N_MAX-1].primos / N_MAX;
console.log(`Densidade média D = ${D.toFixed(6)}\n`);

console.log("n\tπ(n)\tn×D\t\tδ(n)\t\tδ/√n");
const flutuacoes = [];
for (let nn = 0; nn < N_MAX; nn++) {
    const d = data[nn];
    const esperado = (nn + 1) * D;
    const delta = d.primos - esperado;
    flutuacoes.push(delta);
    
    if (nn % 20 === 0 || nn < 10) {
        const deltaNorm = nn > 0 ? delta / Math.sqrt(nn + 1) : 0;
        console.log(`${nn}\t${d.primos}\t${esperado.toFixed(1)}\t\t${delta.toFixed(1)}\t\t${deltaNorm.toFixed(3)}`);
    }
}

const maxFlut = Math.max(...flutuacoes.map(Math.abs));
const stdFlut = Math.sqrt(flutuacoes.reduce((s, d) => s + d*d, 0) / flutuacoes.length);
console.log(`\nMax |δ|: ${maxFlut.toFixed(1)}`);
console.log(`StdDev δ: ${stdFlut.toFixed(3)}`);
console.log(`StdDev/√n: ${(stdFlut / Math.sqrt(N_MAX)).toFixed(4)}`);

// ============================================================
// 6. TODOS OS 8 SPOKES: As duas forças em paralelo
// ============================================================
console.log("\n=== 6. Todos os 8 spokes: F+ e F- em paralelo ===\n");
console.log("Spoke\tPrimos\tIntrusos\tDensidade\t∏(1-1/p)\tδ_max\tδ_std");

for (const sp of spokes) {
    let p_count = 0, i_count = 0;
    const flutz = [];
    for (let nn = 0; nn < N_MAX; nn++) {
        const val = BASE * nn + sp;
        if (primosSet.has(val)) p_count++;
        else i_count++;
        const esperado = (nn + 1) * (p_count + i_count > 0 ? p_count / (nn + 1) : 0);
    }
    const D_sp = p_count / N_MAX;
    
    // Recalcular flutuações
    let pC = 0;
    for (let nn = 0; nn < N_MAX; nn++) {
        const val = BASE * nn + sp;
        if (primosSet.has(val)) pC++;
        flutz.push(pC - (nn + 1) * D_sp);
    }
    const maxF = Math.max(...flutz.map(Math.abs));
    const stdF = Math.sqrt(flutz.reduce((s, d) => s + d*d, 0) / flutz.length);
    
    console.log(`${sp}\t${p_count}\t${N_MAX-p_count}\t\t${D_sp.toFixed(4)}\t\t${euler.toFixed(4)}\t\t${maxF.toFixed(1)}\t${stdF.toFixed(2)}`);
}

// ============================================================
// 7. A FÓRMULA DAS DUAS FORÇAS PARA N
// ============================================================
console.log("\n=== 7. As duas forças traduzidas para N ===\n");
console.log("Dentro do spoke r (base 30):\n");
console.log("  F+(n) gera N candidatos: A(r)×G⁰, A(r)×G¹, A(r)×G², ...");
console.log("    → Esses N crescem em escala e^30 ≈ 10¹³ por passo");
console.log("    → É uma ESCADA GEOMÉTRICA uniforme\n");
console.log("  F-(n) remove N intrusos nas posições determinísticas:");
console.log("    → Primo 7: remove a cada 7 passos (escala e^210 ≈ 10⁹¹)");
console.log("    → Primo 11: remove a cada 11 passos (escala e^330 ≈ 10¹⁴³)");
console.log("    → Primo 13: remove a cada 13 passos (escala e^390 ≈ 10¹⁶⁹)");
console.log("    → ...\n");

console.log("  Resultado: N_primo(k) = A(r) × G^{n_k}");
console.log("    onde n_k é a k-ésima posição que SOBREVIVE a F-\n");

// ============================================================
// 8. MODELO PREDITIVO: F+(n) - F-(n) como duas curvas
// ============================================================
console.log("\n=== 8. Modelo preditivo: π dentro do spoke ===\n");
console.log("π_spoke(n) = F+(n) × ∏_{p>5, p≤√(30n+r)} (1 - 1/p)\n");
console.log("Como ∏(1-1/p) ~ e^{-γ}/ln(√(30n+r)) = 2e^{-γ}/ln(30n+r):\n");
console.log("  π_spoke(n) ≈ (n+1) × 2e^{-γ} / ln(30n+r)\n");
console.log("Verificação:\n");

console.log("n\tπ_real\tπ_modelo\tErro%");
for (let nn = 9; nn < N_MAX; nn += 20) {
    const d = data[nn];
    const x = BASE * nn + SPOKE;
    // PNT: π(x; 30, r) ~ li(x) / φ(30) = li(x) / 8
    // Simplificação: π(x)/8 ≈ (x/(8×ln(x)))
    // Em termos de n: ≈ (30n+r)/(8×ln(30n+r))
    // Mas queremos em termos de n, não de x
    // π_spoke(n) = π(30n+r; 30, r) = número de primos ≡ r mod 30 até 30n+r
    // Pela PNT/Dirichlet: ≈ li(30n+r) / φ(30) = li(30n+r) / 8
    
    const li_x = liFunc(x);
    const modelo = li_x / 8;
    const erro = ((modelo - d.primos) / d.primos * 100);
    console.log(`${nn}\t${d.primos}\t${modelo.toFixed(1)}\t\t${erro.toFixed(1)}%`);
}

function liFunc(x) {
    // Logarithmic integral approximation
    let sum = 0;
    const dt = 0.01;
    for (let t = 2; t <= x; t *= 1.01) {
        sum += 1 / Math.log(t) * (t * 0.01);
    }
    return sum;
}

// ============================================================
// SÍNTESE
// ============================================================
console.log("\n" + "=".repeat(80));
console.log("SÍNTESE: As Duas Forças e o Padrão Linear");
console.log("=".repeat(80));
console.log(`
AS DUAS FORÇAS:

  F+(n) = n + 1          ← Candidatos gerados (LINEAR, +1 por passo)
  F-(n) = intrusos(n)    ← Eliminados pela cascata (QUASE linear)

  π(n) = F+(n) - F-(n)   ← Primos = diferença das duas forças

A DECOMPOSIÇÃO DE F-:

  F-(n) = F₇⁻(n) + F₁₁⁻(n) + F₁₃⁻(n) + ... - F₇₁₁⁻(n) - F₇₁₃⁻(n) - ...
         └────── grau 1 ──────┘  └────── grau 2 (corrigir overcounting) ──┘
  
  = n × [Σ 1/p - Σ 1/(p_i p_j) + Σ 1/(p_i p_j p_k) - ...]
  = n × [1 - ∏(1-1/p)]
  
  ISSO É O BINÔMIO PRIMORIAL aplicado dentro do spoke!

O PADRÃO LINEAR:

  π(n) ≈ n × ∏(1-1/p) + δ(n)
         └─ parte linear ─┘   └─ flutuação ─┘
  
  A parte linear é DETERMINÍSTICA (Mertens/Euler).
  A flutuação δ(n) tem:
    - Amplitude ~ √n (como passeio aleatório)  
    - Mas NÃO é aleatória — é determinada pela cascata

TRADUÇÃO PARA N:

  F+(n) gera uma ESCADA GEOMÉTRICA: A×G⁰, A×G¹, A×G², ...
  F-(n) remove DEGRAUS da escada em posições periódicas
  
  A escada resultante (com buracos) são os N dos primos.
  
  Cada buraco tem CAUSA IDENTIFICÁVEL (qual primo p > 5 o matou).
  A distribuição dos buracos segue ∏(1-1/p) = MERTENS.

O MOTOR:
  Geração (+) é linear e previsível.
  Eliminação (-) é quase-linear e decomposta pelo Binômio.
  O primo é o RESÍDUO da competição entre as duas forças.
  A flutuação δ(n) é a ÚNICA informação não-trivial.
`);
