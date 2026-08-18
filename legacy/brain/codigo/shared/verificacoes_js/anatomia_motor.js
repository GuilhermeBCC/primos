// ANATOMIA DO MOTOR: passo a passo com contagem de CADA operação
// vs anatomia do Sieve para comparação direta

const gamma = 0.57721566490153286;

// ============================================================
// MOTOR V4 INSTRUMENTADO (cada operação contada e explicada)
// ============================================================
function motorInstrumentado(maxPrimos) {
    const primes = [2, 3, 5, 7];
    const stats = {
        candidatosTotais: 0,     // quantos m testamos
        candidatosPulados: 0,    // quantos pulamos pela roda
        divisoesTotais: 0,       // total de operações m % p
        divisoesPorPrimoAchado: [],
        candidatosPorPrimoAchado: [],
        zonaSeguaCount: 0,       // primos achados SEM divisão
        bridgeCount: 0,          // primos achados COM divisão
    };

    // Spokes mod 210
    const M = 210;
    const spokes = [];
    for (let i = 1; i < M; i++) {
        let ok = true;
        for (const b of [2,3,5,7]) { if (i % b === 0) { ok = false; break; } }
        if (ok) spokes.push(i);
    }

    for (let step = 4; step < maxPrimos; step++) {
        const lastPrime = primes[primes.length - 1];
        const intrudes = primes.slice(4); // primos > 7
        let candidatosNestePasso = 0;
        let divisoesNestePasso = 0;
        let encontrou = false;

        // Percorrer candidatos na roda mod 210
        let block = Math.floor((lastPrime + 1) / M);
        outer:
        for (;;) {
            for (const s of spokes) {
                const m = block * M + s;
                if (m <= lastPrime) continue;
                if (m <= 1) continue;

                candidatosNestePasso++;
                stats.candidatosTotais++;

                // Zona segura: se m < primeiro_intruso², PRIMO grátis!
                if (intrudes.length === 0 || m < intrudes[0] * intrudes[0]) {
                    primes.push(m);
                    stats.zonaSeguaCount++;
                    stats.candidatosPorPrimoAchado.push(candidatosNestePasso);
                    stats.divisoesPorPrimoAchado.push(divisoesNestePasso);
                    encontrou = true;
                    break outer;
                }

                // Bridge: testar contra intrusos
                let isPrime = true;
                for (const p of intrudes) {
                    if (p * p > m) break;
                    divisoesNestePasso++;
                    stats.divisoesTotais++;
                    if (m % p === 0) { isPrime = false; break; }
                }
                if (isPrime) {
                    primes.push(m);
                    stats.bridgeCount++;
                    stats.candidatosPorPrimoAchado.push(candidatosNestePasso);
                    stats.divisoesPorPrimoAchado.push(divisoesNestePasso);
                    encontrou = true;
                    break outer;
                }
            }
            block++;
        }
    }

    // Candidatos pulados = (range coberta / M * (M - spokes.length))
    const range = primes[primes.length-1] - 7;
    stats.candidatosPulados = range - stats.candidatosTotais;

    return { primes, stats };
}

// ============================================================
// SIEVE INSTRUMENTADO
// ============================================================
function sieveInstrumentado(limit) {
    const s = new Uint8Array(limit + 1);
    s.fill(1); s[0] = 0; s[1] = 0;
    const stats = {
        marcacoes: 0,        // quantas vezes marcamos um composto
        primosUsados: 0,     // quantos primos usamos para marcar
        marcacoesPorPrimo: [],
    };

    for (let i = 2; i * i <= limit; i++) {
        if (s[i]) {
            stats.primosUsados++;
            let count = 0;
            for (let j = i * i; j <= limit; j += i) {
                s[j] = 0;
                count++;
                stats.marcacoes++;
            }
            stats.marcacoesPorPrimo.push({ p: i, marcacoes: count });
        }
    }

    const primes = [];
    for (let i = 2; i <= limit; i++) if (s[i]) primes.push(i);

    return { primes, stats };
}

// ============================================================
// EXECUTAR E COMPARAR
// ============================================================
const TARGET = 1000;
const motorResult = motorInstrumentado(TARGET);
const pMax = motorResult.primes[TARGET - 1];
const sieveResult = sieveInstrumentado(pMax);

console.log("╔══════════════════════════════════════════════════════════════════════╗");
console.log("║  ANATOMIA: MOTOR vs SIEVE para", TARGET, "primos (até p=" + pMax + ")");
console.log("╚══════════════════════════════════════════════════════════════════════╝\n");

// ============================================================
// PASSO A PASSO DO MOTOR
// ============================================================
console.log("═══ O MOTOR: COMO FUNCIONA ═══\n");
console.log("PREPARAÇÃO:");
console.log("  Base fixa: {2, 3, 5, 7}  →  Primorial P# = 210");
console.log("  Spokes mod 210: 48 posições coprimas (de 210 possíveis)");
console.log("  Fração filtrada pela roda: " + ((1 - 48/210)*100).toFixed(1) + "% eliminado automaticamente\n");

console.log("PARA CADA NOVO PRIMO:");
console.log("  1. Posicionar na roda: ir ao próximo spoke após o último primo");
console.log("  2. ZONA SEGURA: se candidato < (menor intruso)², é primo GRÁTIS (0 divisões)");
console.log("  3. BRIDGE: senão, testar ÷ por cada intruso até √candidato");
console.log("  4. Se não divisível → PRIMO. Se divisível → próximo spoke.\n");

const ms = motorResult.stats;
console.log("CONTAGEM DE OPERAÇÕES:");
console.log(`  Candidatos testados:      ${ms.candidatosTotais}`);
console.log(`  Candidatos pulados (roda): ${ms.candidatosPulados} (${(ms.candidatosPulados/(ms.candidatosPulados+ms.candidatosTotais)*100).toFixed(1)}%)`);
console.log(`  Divisões totais (m%p):    ${ms.divisoesTotais}`);
console.log(`  Primos por zona segura:   ${ms.zonaSeguaCount} (custo = 0 divisões cada)`);
console.log(`  Primos por bridge:        ${ms.bridgeCount} (custo = divisões)`);
console.log(`  Divisões/primo (média):   ${(ms.divisoesTotais/TARGET).toFixed(1)}`);

// Distribuição do custo por primo
console.log("\n  CUSTO POR PRIMO (divisões necessárias):");
const buckets = [0, 1, 2, 5, 10, 20, 50, 100, Infinity];
for (let b = 0; b < buckets.length - 1; b++) {
    const count = ms.divisoesPorPrimoAchado.filter(d => d >= buckets[b] && d < buckets[b+1]).length;
    if (count > 0)
        console.log(`    ${buckets[b]}-${buckets[b+1]===Infinity?'∞':buckets[b+1]-1} divisões: ${count} primos (${(count/TARGET*100).toFixed(1)}%)`);
}

// ============================================================
// PASSO A PASSO DO SIEVE
// ============================================================
console.log("\n═══ O SIEVE: COMO FUNCIONA ═══\n");
console.log("PREPARAÇÃO:");
console.log(`  Array de ${pMax} booleanos (1 byte cada)`);
console.log(`  Memória: ${pMax} bytes = ${(pMax/1024).toFixed(1)} KB\n`);

console.log("PARA CADA PRIMO p ≤ √" + pMax + " = " + Math.floor(Math.sqrt(pMax)) + ":");
console.log("  Marcar TODOS os múltiplos de p (a partir de p²)");
console.log("  → Uma operação por múltiplo, SEM divisão, só incremento!\n");

const ss = sieveResult.stats;
console.log("CONTAGEM DE OPERAÇÕES:");
console.log(`  Primos usados para marcar: ${ss.primosUsados} (primos ≤ √${pMax})`);
console.log(`  Marcações totais:          ${ss.marcacoes}`);
console.log(`  Marcações por primo usado:`);
for (const m of ss.marcacoesPorPrimo.slice(0, 10)) {
    console.log(`    p=${m.p}: ${m.marcacoes} marcações (${pMax}/${m.p} - ${m.p} + 1)`);
}
if (ss.marcacoesPorPrimo.length > 10) {
    console.log(`    ... e mais ${ss.marcacoesPorPrimo.length - 10} primos`);
}

// ============================================================
// COMPARAÇÃO DIRETA
// ============================================================
console.log("\n╔══════════════════════════════════════════════════════════════════════╗");
console.log("║  COMPARAÇÃO DIRETA                                                ║");
console.log("╚══════════════════════════════════════════════════════════════════════╝\n");

console.log("                        MOTOR V4          SIEVE");
console.log("                        ──────────        ──────────");
console.log(`  Operação principal:   m % p (DIVISÃO)   array[j]=0 (ATRIBUIÇÃO)`);
console.log(`  Total de operações:   ${ms.divisoesTotais.toString().padEnd(18)}${ss.marcacoes}`);
console.log(`  Custo por operação:   ~20 ciclos (div)  ~1 ciclo (store)`);
console.log(`  Custo efetivo:        ~${(ms.divisoesTotais*20).toString().padEnd(15)} ~${ss.marcacoes} ciclos`);
console.log(`  Razão:                ${((ms.divisoesTotais*20)/ss.marcacoes).toFixed(1)}×            1×`);

// ============================================================
// POR QUE O MOTOR É PIOR — ANÁLISE
// ============================================================
console.log("\n╔══════════════════════════════════════════════════════════════════════╗");
console.log("║  POR QUE O MOTOR É MAIS LENTO                                     ║");
console.log("╚══════════════════════════════════════════════════════════════════════╝\n");

console.log("PONTO 1: OPERAÇÃO CARA vs BARATA");
console.log("  Motor: usa DIVISÃO (m % p) → ~20 ciclos de CPU");
console.log("  Sieve: usa INCREMENTO (j += p) → ~1 ciclo de CPU");
console.log("  → O Sieve é 20× mais eficiente por operação\n");

console.log("PONTO 2: TRABALHO REDUNDANTE");
console.log("  Motor: para testar se m=1001 é primo, testa m%11, m%13, m%17, m%19, m%23, m%29, m%31");
console.log("         → 7 divisões para REJEITAR um único composto");
console.log("  Sieve: marca 1001 como composto quando processa p=7 (1001=7×143)");
console.log("         → 1 operação para marcar, e NUNCA mais toca no 1001\n");

console.log("PONTO 3: PADRÃO DE ACESSO À MEMÓRIA");
console.log("  Motor: acesso sequencial (m, m+spoke, m+2*spoke...) → cache-friendly ✅");
console.log("  Sieve: saltos de tamanho p → cache miss para p grande ❌");
console.log("  → Para p grande, o Motor tem VANTAGEM de cache!\n");

console.log("PONTO 4: O GARGALO DO MOTOR");
// Encontrar qual faixa de primos gasta mais operações
const costByRange = {};
for (let i = 0; i < ms.divisoesPorPrimoAchado.length; i++) {
    const p = motorResult.primes[i + 4]; // skip base primes
    if (!p) continue;
    const range = Math.floor(p / 1000) * 1000;
    const key = `[${range},${range+1000})`;
    if (!costByRange[key]) costByRange[key] = { divs: 0, primos: 0, cands: 0 };
    costByRange[key].divs += ms.divisoesPorPrimoAchado[i];
    costByRange[key].cands += ms.candidatosPorPrimoAchado[i];
    costByRange[key].primos++;
}

console.log("  Custo por faixa:");
console.log("  Faixa\t\t\tPrimos\tDivisões\tDivs/primo\tCands/primo");
for (const [range, data] of Object.entries(costByRange)) {
    console.log(`  ${range.padEnd(16)}\t${data.primos}\t${data.divs}\t\t${(data.divs/data.primos).toFixed(1)}\t\t${(data.cands/data.primos).toFixed(1)}`);
}

console.log("\n  → O custo CRESCE com p porque:");
console.log("    1. Mais intrusos para testar (lista cresce como π(√p))");
console.log("    2. Mais candidatos rejeitados por passo (mais lixo)");
console.log("    3. Cada candidato precisa de mais divisões antes de ser rejeitado\n");

// ============================================================
// ONDE O MOTOR PODERIA SER OTIMIZADO
// ============================================================
console.log("╔══════════════════════════════════════════════════════════════════════╗");
console.log("║  ONDE OTIMIZAR O MOTOR                                            ║");
console.log("╚══════════════════════════════════════════════════════════════════════╝\n");

console.log("OTIMIZAÇÃO 1: ELIMINAR DIVISÕES COM LIXO PRÉ-GERADO");
console.log("  Em vez de testar cada candidato, GERAR o lixo direto:");
console.log("  lixo = { p × q : p,q ∈ intrusos, p×q < próximo primo }");
console.log("  Custo: |intrusos|² / 2 por faixa (MULTIPLICAÇÕES, não divisões)");
console.log(`  Para ${TARGET} primos: ~${Math.round(Math.pow(Math.sqrt(pMax)/Math.log(Math.sqrt(pMax)), 2)/2)} multiplicações vs ${ms.divisoesTotais} divisões\n`);

console.log("OTIMIZAÇÃO 2: BATCH PROCESSING (como o Sieve)");
console.log("  Em vez de achar UM primo por vez, processar um BLOCO de 210:");
console.log("  - Gerar 48 candidatos do bloco");
console.log("  - Marcar compostos em batch (como mini-sieve)");
console.log("  - Ler primos sobreviventes");
console.log("  → Transforma o Motor em Sieve segmentado!\n");

console.log("OTIMIZAÇÃO 3: RODA ADAPTATIVA");
console.log("  Começar com roda pequena (mod 30) e expandir conforme necessário:");
console.log("  - Para p < 49: roda mod 30 + zona segura (0 divisões)");
console.log("  - Para p < 121: roda mod 30 + bridge com 1 intruso");
console.log("  - Para p > 121: expandir para roda mod 210");
console.log("  → Evita overhead de roda grande para primos pequenos\n");

// Calcular ganho teórico da otimização 1
const nIntrusos = motorResult.primes.slice(4).filter(p => p * p <= pMax).length;
const geracaoLixo = nIntrusos * (nIntrusos + 1) / 2;
console.log(`ESTIMATIVA DE GANHO COM OPT 1 (geração direta de lixo):`);
console.log(`  Intrusos até √${pMax}: ${nIntrusos}`);
console.log(`  Multiplicações para gerar lixo: ${geracaoLixo}`);
console.log(`  Divisões atuais do Motor: ${ms.divisoesTotais}`);
console.log(`  Speedup teórico: ${(ms.divisoesTotais / geracaoLixo).toFixed(1)}×`);
console.log(`  + Multiplicação é ~4× mais rápida que divisão`);
console.log(`  → Speedup efetivo: ~${(ms.divisoesTotais * 4 / geracaoLixo).toFixed(1)}×`);
