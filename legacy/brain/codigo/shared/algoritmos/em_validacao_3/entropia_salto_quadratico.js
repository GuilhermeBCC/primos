/**
 * ENTROPIA DA ELEVAÇÃO QUADRÁTICA
 * 
 * Calcula métricas de Teoria da Informação para cada salto X → X²:
 * - Entropia de Shannon por candidato
 * - Informação total gerada (bits)
 * - "Temperatura" do salto (trabalho/informação)
 * - Taxa de compressão (output/input)
 * - Eficiência de Funil (intrusos/domínio)
 * - Complexidade de Kolmogorov implícita
 */

function gcd(a, b) { while (b) { [a, b] = [b, a % b]; } return a; }

// Roda P_4# = 210
const PK_HASH = 210;
const BASE_PRIMES = [2, 3, 5, 7];
const SPOKES = [];
for (let i = 1; i < PK_HASH; i++) {
    if (gcd(i, PK_HASH) === 1) SPOKES.push(i);
}
const PHI = SPOKES.length; // 48
const WHEEL_RATIO = PHI / PK_HASH; // φ/P# ≈ 0.2286

// ============================================================================
// AVALANCHE PURA (para gerar primos reais em cada salto)
// ============================================================================
function avalancheJump(knownPrimes, nextLimit) {
    const spokeLookup = new Int32Array(PK_HASH).fill(-1);
    for (let i = 0; i < SPOKES.length; i++) spokeLookup[SPOKES[i]] = i;
    
    // Gerar candidatos
    const universe = [];
    let base = 0;
    while (base <= nextLimit) {
        for (const s of SPOKES) {
            const val = base + s;
            if (val > nextLimit) break;
            if (val > 1) universe.push(val);
        }
        base += PK_HASH;
    }
    
    // Marcar compostos
    const isComposite = new Uint8Array(universe.length);
    const intruders = knownPrimes.filter(p => p > 7);
    
    let totalMarkings = 0;
    
    for (const p of intruders) {
        const max_m = Math.floor(nextLimit / p);
        let m_base = 0;
        while (m_base <= max_m) {
            for (const s of SPOKES) {
                const m = m_base + s;
                if (m < p) continue;
                if (m > max_m) break;
                const val = p * m;
                if (val > nextLimit) continue;
                const q = Math.floor(val / PK_HASH);
                const r = val - q * PK_HASH;
                const s_idx = spokeLookup[r];
                if (s_idx !== -1) {
                    const idx = q * SPOKES.length + s_idx;
                    if (idx < universe.length && !isComposite[idx]) {
                        isComposite[idx] = 1;
                        totalMarkings++;
                    }
                }
            }
            m_base += PK_HASH;
        }
    }
    
    // Coletar primos
    const newPrimes = [...BASE_PRIMES];
    let primesInDomain = 0;
    for (let i = 0; i < universe.length; i++) {
        if (!isComposite[i]) {
            newPrimes.push(universe[i]);
            primesInDomain++;
        }
    }
    
    return {
        primes: newPrimes,
        numCandidates: universe.length,
        numIntruders: intruders.length,
        numPrimesDiscovered: primesInDomain,
        totalMarkings: totalMarkings,
        domain: nextLimit
    };
}

// ============================================================================
// MÉTRICAS DE INFORMAÇÃO
// ============================================================================
function binaryEntropy(p) {
    if (p <= 0 || p >= 1) return 0;
    return -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p));
}

function computeMetrics(jumpNum, X_before, result) {
    const X_after = result.primes[result.primes.length - 1];
    const X2 = result.domain;
    
    // 1. ENTROPIA DE SHANNON
    // Probabilidade de um candidato (spoke) ser primo
    const p_prime = result.numPrimesDiscovered / result.numCandidates;
    const H_bit = binaryEntropy(p_prime); // bits por candidato
    
    // Informação total = candidatos × entropia por candidato
    const I_total = result.numCandidates * H_bit; // bits
    
    // Informação "nova" = bits que não tínhamos antes
    // Os intrusos são "conhecidos" (input), os latentes são "novos" (output)
    const primesLatentes = result.numPrimesDiscovered; // primos > X_before no domínio
    const I_new = primesLatentes; // ~1 bit por primo novo (presença/ausência)
    
    // 2. TRABALHO COMPUTACIONAL
    // Total de operações de marcação (medido, não estimado)
    const W = result.totalMarkings;
    
    // 3. "TEMPERATURA" (Trabalho por bit de informação nova)
    const T = W / I_new;
    
    // 4. TAXA DE COMPRESSÃO
    // Input: |intruders| primos (cada um leva ~log2(X) bits para armazenar)
    const bitsPerPrime = Math.ceil(Math.log2(X_before + 1));
    const I_input = result.numIntruders * bitsPerPrime;
    // Output: |primes discovered| primos novos
    const I_output = result.numPrimesDiscovered * Math.ceil(Math.log2(X2 + 1));
    const compressionRatio = I_output / Math.max(I_input, 1);
    
    // 5. EFICIÊNCIA DE FUNIL
    const funnelRatio = result.numIntruders / result.numCandidates;
    
    // 6. KOLMOGOROV IMPLÍCITA
    // A descrição da Avalanche Pura: semente + programa
    // semente = 4 números ≤ 7 → ~12 bits
    // programa = constante (não depende de N)
    const K_seed = 12; // bits para {2,3,5,7}
    const K_program = 500; // estimativa do programa em bits (~62 bytes)
    const K_total = K_seed + K_program; // bits para descrever a semente + algoritmo
    
    // 7. ANALOGIA BEKENSTEIN
    // "Superfície" = X (fronteira do horizonte)
    // "Volume" = X² (domínio observável)
    // "Informação" = π(X²) (primos observáveis)
    const surface = X_before;
    const volume = X2;
    const info = result.primes.length;
    const bekensteinRatio = info / (surface * surface); // I / S²
    
    return {
        jump: jumpNum,
        X_before, X_after, X2,
        p_prime, H_bit, I_total,
        primesLatentes, I_new,
        W, T,
        I_input, I_output, compressionRatio,
        funnelRatio,
        K_total,
        surface, volume, info, bekensteinRatio,
        numIntruders: result.numIntruders,
        numCandidates: result.numCandidates,
        numPrimesTotal: result.primes.length
    };
}

// ============================================================================
// EXECUTAR
// ============================================================================
console.log("=".repeat(80));
console.log("  ENTROPIA DA ELEVAÇÃO QUADRÁTICA — Métricas de Informação");
console.log("=".repeat(80));

let primes = [2, 3, 5, 7];
const allMetrics = [];

const jumps = [
    { num: 1, limit: 49 },
    { num: 2, limit: null },  // será (max_prime)²
    { num: 3, limit: null },
];

for (let i = 0; i < jumps.length; i++) {
    const X_before = primes[primes.length - 1];
    const limit = jumps[i].limit || X_before * X_before;
    
    console.log(`\n${"─".repeat(70)}`);
    console.log(`  SALTO ${jumps[i].num}: X = ${X_before} → X² = ${limit.toLocaleString()}`);
    console.log(`${"─".repeat(70)}`);
    
    const t0 = performance.now();
    const result = avalancheJump(primes, limit);
    const dt = performance.now() - t0;
    
    const metrics = computeMetrics(jumps[i].num, X_before, result);
    allMetrics.push(metrics);
    primes = result.primes;
    
    console.log(`  Domínio (X²):          ${metrics.X2.toLocaleString()}`);
    console.log(`  Candidatos (spokes):   ${metrics.numCandidates.toLocaleString()}`);
    console.log(`  Intrusos ativos:       ${metrics.numIntruders}`);
    console.log(`  Primos descobertos:    ${metrics.primesLatentes.toLocaleString()}`);
    console.log(`  Total primos acum.:    ${metrics.numPrimesTotal.toLocaleString()}`);
    console.log(`  Tempo:                 ${dt.toFixed(2)} ms`);
    console.log();
    console.log(`  ── TEORIA DA INFORMAÇÃO ──`);
    console.log(`  P(primo|spoke):        ${metrics.p_prime.toFixed(6)} (${(metrics.p_prime * 100).toFixed(2)}%)`);
    console.log(`  Entropia H(bit):       ${metrics.H_bit.toFixed(6)} bits/candidato`);
    console.log(`  Info Total:            ${metrics.I_total.toFixed(1)} bits (${(metrics.I_total/8).toFixed(1)} bytes)`);
    console.log(`  Info Nova (latentes):  ${metrics.I_new.toLocaleString()} bits`);
    console.log();
    console.log(`  ── TERMODINÂMICA ──`);
    console.log(`  Trabalho (marcações): ${metrics.W.toLocaleString()}`);
    console.log(`  Temperatura T = W/I:  ${metrics.T.toFixed(4)} marcações/bit`);
    console.log();
    console.log(`  ── COMPRESSÃO ──`);
    console.log(`  Input:                 ${metrics.I_input.toLocaleString()} bits (${metrics.numIntruders} intrusos × ${Math.ceil(Math.log2(X_before+1))} bits)`);
    console.log(`  Output:                ${metrics.I_output.toLocaleString()} bits (${metrics.primesLatentes.toLocaleString()} primos × ${Math.ceil(Math.log2(metrics.X2+1))} bits)`);
    console.log(`  Taxa de Compressão:    1:${metrics.compressionRatio.toFixed(1)} (output/input)`);
    console.log();
    console.log(`  ── FUNIL ──`);
    console.log(`  Intrusos/Candidatos:   1:${(1/metrics.funnelRatio).toFixed(0)} (1 intruso por cada ${(1/metrics.funnelRatio).toFixed(0)} candidatos)`);
    console.log();
    console.log(`  ── BEKENSTEIN ──`);
    console.log(`  Superfície (X):        ${metrics.surface}`);
    console.log(`  Volume (X²):           ${metrics.volume.toLocaleString()}`);
    console.log(`  Info (π(X²)):          ${metrics.info.toLocaleString()}`);
    console.log(`  I/S²:                  ${metrics.bekensteinRatio.toFixed(6)}`);
}

// ============================================================================
// TABELA COMPARATIVA
// ============================================================================
console.log(`\n${"=".repeat(80)}`);
console.log("  TABELA RESUMO — EVOLUÇÃO DAS MÉTRICAS POR SALTO");
console.log(`${"=".repeat(80)}\n`);

console.log("  Salto | Domínio        | Intrusos | Primos    | H(bit)  | Temperatura | Funil      | I/S²");
console.log("  ──────┼────────────────┼──────────┼───────────┼─────────┼─────────────┼────────────┼──────────");
for (const m of allMetrics) {
    const dom = m.X2.toLocaleString().padStart(14);
    const intr = m.numIntruders.toString().padStart(8);
    const pr = m.primesLatentes.toLocaleString().padStart(9);
    const h = m.H_bit.toFixed(4).padStart(7);
    const t = m.T.toFixed(4).padStart(11);
    const f = `1:${(1/Math.max(m.funnelRatio,1e-10)).toFixed(0)}`.padStart(10);
    const b = m.bekensteinRatio.toFixed(6).padStart(10);
    console.log(`    ${m.jump}   | ${dom} | ${intr} | ${pr} | ${h} | ${t} | ${f} | ${b}`);
}

// ============================================================================
// PROJEÇÕES TEÓRICAS PARA SALTOS 4-8
// ============================================================================
console.log(`\n${"=".repeat(80)}`);
console.log("  PROJEÇÕES TEÓRICAS — SALTOS 4 a 8 (via PNT)");
console.log(`${"=".repeat(80)}\n`);

let X = primes[primes.length - 1]; // último primo real
for (let jump = 4; jump <= 8; jump++) {
    const X2 = X * X;
    const candidates = WHEEL_RATIO * X2;
    const intruders = X / Math.log(X); // π(X) ≈ X/ln(X)
    const primesInDomain = X2 / Math.log(X2); // π(X²) ≈ X²/ln(X²)
    const latentes = primesInDomain - intruders;
    const p_prime = primesInDomain / candidates;
    const H = binaryEntropy(p_prime);
    
    // Trabalho estimado
    const W = candidates * Math.log(Math.log(X)); // ≈ (φ/P#)·X²·ln(ln(X))
    const T_temp = W / latentes;
    const funnel = intruders / candidates;
    const bek = primesInDomain / (X * X);
    
    console.log(`  Salto ${jump}: X = ${X.toExponential(2)} → X² = ${X2.toExponential(2)}`);
    console.log(`    Candidatos: ${candidates.toExponential(2)} | Intrusos: ${intruders.toExponential(2)} | Primos: ${latentes.toExponential(2)}`);
    console.log(`    H(bit) = ${H.toFixed(6)} | T = ${T_temp.toFixed(4)} | Funil = 1:${(1/funnel).toExponential(1)} | I/S² = ${bek.toFixed(8)}`);
    console.log();
    
    X = Math.sqrt(X2) * Math.sqrt(X2); // X para o próximo é max_prime ≈ X²
    // Simplificação: usamos X² como próximo X (o maior primo ≈ X²)
    X = X2;
}

console.log(`\n${"=".repeat(80)}`);
console.log("  CONCLUSÃO: A Temperatura cresce como O(ln X · ln ln X)");
console.log("  O custo por bit de informação nova aumenta logaritmicamente.");
console.log("  A distribuição dos primos 'arrefece' em termos de densidade (H→0)");
console.log("  mas 'aquece' em termos de custo computacional (T→∞).");
console.log(`${"=".repeat(80)}`);
