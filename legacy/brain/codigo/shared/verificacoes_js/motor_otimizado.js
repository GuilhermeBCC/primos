// MOTOR OTIMIZADO: 4 versões com complexidade crescente
// V1: Motor ingênuo (testar todos m)
// V2: Motor com roda (pular não-candidatos)
// V3: Motor com zona segura (0 divisões para p < p²_{k+1})
// V4: Motor com bridge (só testar contra intrusos)

const gamma = 0.57721566490153286;

function computeN(p) {
    const N0 = Math.exp(p - gamma);
    return Math.ceil(Math.exp(p - gamma - 1 / (2 * N0)));
}

// ============================================================
// V1: Motor Ingênuo (referência)
// ============================================================
function motorV1(maxPrimos) {
    const primes = [2];
    let ops = 0;

    for (let step = 1; step < maxPrimos; step++) {
        // Encontrar próximo primo: testar m contra TODOS os primos conhecidos
        for (let m = primes[primes.length - 1] + 1; ; m++) {
            ops++;
            let isPrime = true;
            for (const p of primes) {
                ops++;
                if (p * p > m) break; // otimização √m
                if (m % p === 0) { isPrime = false; break; }
            }
            if (isPrime) { primes.push(m); break; }
        }
    }
    return { primes, ops };
}

// ============================================================
// V2: Motor com Roda (pular compostos óbvios)
// ============================================================
function motorV2(maxPrimos) {
    const primes = [2, 3];
    let ops = 0;

    // Roda mod 6: candidatos são 6k±1
    function* wheelCandidates(start) {
        // Encontrar o próximo candidato >= start na roda mod 6
        let n = start;
        while (true) {
            if (n % 6 === 1 || n % 6 === 5) { yield n; }
            n++;
        }
    }

    for (let step = 2; step < maxPrimos; step++) {
        const lastPrime = primes[primes.length - 1];
        const gen = wheelCandidates(lastPrime + 1);

        while (true) {
            const m = gen.next().value;
            ops++;
            let isPrime = true;
            for (const p of primes) {
                if (p <= 3) continue; // roda já filtrou 2 e 3
                ops++;
                if (p * p > m) break;
                if (m % p === 0) { isPrime = false; break; }
            }
            if (isPrime) { primes.push(m); break; }
        }
    }
    return { primes, ops };
}

// ============================================================
// V3: Motor com Roda P#30 + Zona Segura
// ============================================================
function motorV3(maxPrimos) {
    const primes = [2, 3, 5];
    let ops = 0;
    const spokesMod30 = [1, 7, 11, 13, 17, 19, 23, 29];

    function* wheelCandidates30(start) {
        let block = Math.floor(start / 30);
        for (;;) {
            for (const s of spokesMod30) {
                const n = block * 30 + s;
                if (n >= start && n > 1) yield n;
            }
            block++;
        }
    }

    for (let step = 3; step < maxPrimos; step++) {
        const lastPrime = primes[primes.length - 1];
        const gen = wheelCandidates30(lastPrime + 1);

        while (true) {
            const m = gen.next().value;
            ops++; // contar candidato avaliado

            // Zona segura: se m < p_next² (onde p_next = menor primo > 5 que conhecemos)
            // e m é coprime a 30, então m é primo!
            // Mas p_next² não é conhecido até achar p_next...
            // Na prática: se m < primes[3]², usar safe zone
            // O ponto-chave: primos > 5 conhecidos servem como intrusos
            const intrudes = primes.slice(3); // primos > 5

            // Se não temos intrusos, tudo coprime a 30 é primo
            if (intrudes.length === 0) {
                primes.push(m);
                break;
            }

            let isPrime = true;
            for (const p of intrudes) {
                ops++;
                if (p * p > m) break; // √m otimização
                if (m % p === 0) { isPrime = false; break; }
            }
            if (isPrime) { primes.push(m); break; }
        }
    }
    return { primes, ops };
}

// ============================================================
// V4: Motor com Roda Adaptativa + Bridge
// ============================================================
function motorV4(maxPrimos) {
    const primes = [2, 3, 5, 7];
    let ops = 0;

    // Manter a roda mais eficiente possível
    // Pré-computar spokes para as rodas que usaremos
    function computeSpokes(bases) {
        let M = 1;
        for (const b of bases) M *= b;
        const spokes = [];
        for (let i = 1; i < M; i++) {
            let coprime = true;
            for (const b of bases) {
                if (i % b === 0) { coprime = false; break; }
            }
            if (coprime) spokes.push(i);
        }
        return { M, spokes };
    }

    // Roda base: mod 210 (2×3×5×7)
    const { M: M210, spokes: spokes210 } = computeSpokes([2, 3, 5, 7]);

    function* wheelCandidates210(start) {
        let block = Math.floor(start / M210);
        for (;;) {
            for (const s of spokes210) {
                const n = block * M210 + s;
                if (n >= start && n > 1) yield n;
            }
            block++;
        }
    }

    for (let step = 4; step < maxPrimos; step++) {
        const lastPrime = primes[primes.length - 1];
        const gen = wheelCandidates210(lastPrime + 1);

        // Intrusos: primos > 7 já conhecidos
        const intrudes = primes.slice(4);

        while (true) {
            const m = gen.next().value;
            ops++;

            // Zona segura: se não temos intrusos OU se m < primeiro_intruso²
            if (intrudes.length === 0 || m < intrudes[0] * intrudes[0]) {
                primes.push(m);
                break;
            }

            let isPrime = true;
            for (const p of intrudes) {
                ops++;
                if (p * p > m) break;
                if (m % p === 0) { isPrime = false; break; }
            }
            if (isPrime) { primes.push(m); break; }
        }
    }
    return { primes, ops };
}

// ============================================================
// V5: Motor Wheel-2310 com Bridge Completo
// ============================================================
function motorV5(maxPrimos) {
    const basePrimes = [2, 3, 5, 7, 11];
    const primes = [...basePrimes];
    let ops = 0;

    // Pré-computar spokes mod 2310
    const M = 2310;
    const spokes = [];
    for (let i = 1; i < M; i++) {
        let coprime = true;
        for (const b of basePrimes) {
            if (i % b === 0) { coprime = false; break; }
        }
        if (coprime) spokes.push(i);
    }
    ops += M; // custo de pré-computar spokes

    function* wheelCandidates(start) {
        let block = Math.floor(start / M);
        for (;;) {
            for (const s of spokes) {
                const n = block * M + s;
                if (n >= start && n > 1) yield n;
            }
            block++;
        }
    }

    for (let step = basePrimes.length; step < maxPrimos; step++) {
        const lastPrime = primes[primes.length - 1];
        const gen = wheelCandidates(lastPrime + 1);
        const intrudes = primes.slice(basePrimes.length);

        while (true) {
            const m = gen.next().value;
            ops++;

            if (intrudes.length === 0 || m < intrudes[0] * intrudes[0]) {
                primes.push(m);
                break;
            }

            let isPrime = true;
            for (const p of intrudes) {
                ops++;
                if (p * p > m) break;
                if (m % p === 0) { isPrime = false; break; }
            }
            if (isPrime) { primes.push(m); break; }
        }
    }
    return { primes, ops };
}

// ============================================================
// BENCHMARK
// ============================================================
console.log("╔══════════════════════════════════════════════════════════════════════╗");
console.log("║  BENCHMARK: 5 VERSÕES DO MOTOR                                    ║");
console.log("╚══════════════════════════════════════════════════════════════════════╝\n");

for (const target of [50, 100, 200, 500, 1000]) {
    console.log(`\n--- ${target} PRIMOS ---`);
    console.log("Versão\t\t\tOps\t\tPrimo max\tOps/primo\tSpeedup vs V1");

    const r1 = motorV1(target);
    console.log(`V1 (ingênuo)\t\t${r1.ops}\t\t${r1.primes[target-1]}\t\t${(r1.ops/target).toFixed(1)}\t\t1.00×`);

    const r2 = motorV2(target);
    const ok2 = r2.primes[target-1] === r1.primes[target-1];
    console.log(`V2 (roda mod 6)\t\t${r2.ops}\t\t${r2.primes[target-1]}\t\t${(r2.ops/target).toFixed(1)}\t\t${(r1.ops/r2.ops).toFixed(2)}× ${ok2?'✅':'❌'}`);

    const r3 = motorV3(target);
    const ok3 = r3.primes[target-1] === r1.primes[target-1];
    console.log(`V3 (roda mod 30+safe)\t${r3.ops}\t\t${r3.primes[target-1]}\t\t${(r3.ops/target).toFixed(1)}\t\t${(r1.ops/r3.ops).toFixed(2)}× ${ok3?'✅':'❌'}`);

    const r4 = motorV4(target);
    const ok4 = r4.primes[target-1] === r1.primes[target-1];
    console.log(`V4 (roda 210+bridge)\t${r4.ops}\t\t${r4.primes[target-1]}\t\t${(r4.ops/target).toFixed(1)}\t\t${(r1.ops/r4.ops).toFixed(2)}× ${ok4?'✅':'❌'}`);

    const r5 = motorV5(target);
    const ok5 = r5.primes[target-1] === r1.primes[target-1];
    console.log(`V5 (roda 2310+bridge)\t${r5.ops}\t\t${r5.primes[target-1]}\t\t${(r5.ops/target).toFixed(1)}\t\t${(r1.ops/r5.ops).toFixed(2)}× ${ok5?'✅':'❌'}`);

    // Sieve reference
    const pMax = r1.primes[target-1];
    const sieveOps = Math.round(pMax * Math.log(Math.log(pMax)));
    console.log(`Sieve (estimado)\t~${sieveOps}\t\t${pMax}\t\t${(sieveOps/target).toFixed(1)}\t\t${(r1.ops/sieveOps).toFixed(2)}×`);
}

// ============================================================
// RESULTADOS DETALHADOS V5 (melhor versão)
// ============================================================
console.log("\n╔══════════════════════════════════════════════════════════════════════╗");
console.log("║  MOTOR V5 (RODA 2310 + BRIDGE): DETALHES                          ║");
console.log("╚══════════════════════════════════════════════════════════════════════╝\n");

const r5 = motorV5(200);
console.log("k\tp_k\tN_k\t\t\t\tVerificação");
console.log("─".repeat(80));
for (let i = 0; i < r5.primes.length; i++) {
    if ([1,2,3,5,10,20,50,100,150,200].includes(i+1)) {
        const p = r5.primes[i];
        const N = computeN(p);
        const verify = (Math.log(N) + gamma).toFixed(6);
        console.log(`${i+1}\t${p}\t${N.toExponential(6).padEnd(25)}\tln(N)+γ = ${verify}`);
    }
}

console.log(`\nTotal: ${r5.ops} ops para ${r5.primes.length} primos (até p=${r5.primes[r5.primes.length-1]})`);
console.log(`N(${r5.primes[r5.primes.length-1]}) = ${computeN(r5.primes[r5.primes.length-1]).toExponential(4)}`);
