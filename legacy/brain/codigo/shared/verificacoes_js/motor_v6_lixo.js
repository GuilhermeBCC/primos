// MOTOR V6 CORRIGIDO: Segmented Wheel Sieve
// Gerar lixo por marcação de múltiplos (sem divisões!)

const gamma = 0.57721566490153286;

function computeN(p) {
    const N0 = Math.exp(p - gamma);
    return Math.ceil(Math.exp(p - gamma - 1 / (2 * N0)));
}

function motorV6(maxPrimos) {
    const basePrimes = [2, 3, 5, 7];
    const primes = [...basePrimes];
    let ops = { marks: 0, reads: 0, total: 0 };

    // Spokes mod 210
    const M = 210;
    const spokes = [];
    const spokeIndex = new Map();
    for (let i = 1; i < M; i++) {
        let ok = true;
        for (const b of basePrimes) { if (i % b === 0) { ok = false; break; } }
        if (ok) { spokeIndex.set(i, spokes.length); spokes.push(i); }
    }
    const nSpokes = spokes.length; // 48

    // Processar segmentos sequencialmente, começando do 0
    for (let seg = 0; primes.length < maxPrimos; seg++) {
        const lo = seg * M;
        const hi = lo + M;

        // 1. Bit array: 0 = candidato vivo, 1 = lixo
        const isTrash = new Uint8Array(nSpokes);

        // 2. Marcar múltiplos de TODOS os intrusos conhecidos (primos > 7)
        for (const p of primes) {
            if (p <= 7) continue; // base da roda, já filtrada
            if (p * p >= hi) break; // otimização: intrusos maiores não geram lixo aqui
            // Nota: precisamos marcar múltiplos de p mesmo que p*p < lo,
            // porque p * q pode cair aqui para q > p

            // Encontrar primeiro múltiplo de p >= max(lo, p*p)
            let start = Math.max(p * p, lo);
            let rem = start % p;
            if (rem !== 0) start += (p - rem);

            for (let mult = start; mult < hi; mult += p) {
                const offset = mult % M; // posição dentro do bloco
                const idx = spokeIndex.get(offset);
                if (idx !== undefined) {
                    isTrash[idx] = 1;
                    ops.marks++;
                }
            }
        }

        // Também marcar com intrusos cujo p² > hi mas cujos múltiplos caem aqui
        for (const p of primes) {
            if (p <= 7) continue;
            if (p * p < hi) continue; // já processado acima
            // p² >= hi, mas p * q < hi para q < p é possível apenas se q < hi/p
            // Porém q > 7 (intrusos), e p*q >= p*11 > hi para p > hi/11
            if (p > hi / 11) break; // nenhum múltiplo pode cair aqui
            
            // Marcar múltiplos p*q onde q percorre [max(lo/p, p), hi/p)
            // Na verdade, qualquer múltiplo de p em [lo, hi) que seja coprime a 210
            let start = lo;
            let rem = start % p;
            if (rem !== 0) start += (p - rem);

            for (let mult = start; mult < hi; mult += p) {
                if (mult === p) continue; // não marcar o próprio primo
                const offset = mult % M;
                const idx = spokeIndex.get(offset);
                if (idx !== undefined) {
                    isTrash[idx] = 1;
                    ops.marks++;
                }
            }
        }

        // 3. Ler sobreviventes
        for (let i = 0; i < nSpokes; i++) {
            ops.reads++;
            if (!isTrash[i]) {
                const n = lo + spokes[i];
                if (n <= 1) continue;
                if (n <= 7) continue; // base primes já incluídos
                if (primes.length < maxPrimos) {
                    primes.push(n);
                }
            }
        }
    }

    while (primes.length > maxPrimos) primes.pop();
    ops.total = ops.marks + ops.reads;
    return { primes, ops };
}

// V4 referência
function motorV4(maxPrimos) {
    const primes = [2,3,5,7];
    let divs = 0;
    const M = 210;
    const spokes = [];
    for (let i = 1; i < M; i++) {
        let ok = true;
        for (const b of [2,3,5,7]) { if (i % b === 0) { ok = false; break; } }
        if (ok) spokes.push(i);
    }
    for (let step = 4; step < maxPrimos; step++) {
        const last = primes[primes.length-1];
        const intrs = primes.slice(4);
        let block = Math.floor((last+1)/M);
        outer:
        for (;;) {
            for (const s of spokes) {
                const m = block*M+s;
                if (m<=last||m<=1) continue;
                if (intrs.length===0||m<intrs[0]*intrs[0]) { primes.push(m); break outer; }
                let ok=true;
                for (const p of intrs) { if(p*p>m) break; divs++; if(m%p===0){ok=false;break;} }
                if (ok) { primes.push(m); break outer; }
            }
            block++;
        }
    }
    return { primes, ops: divs };
}

// Sieve referência
function sieve(limit) {
    const s = new Uint8Array(limit+1); s.fill(1); s[0]=0; s[1]=0;
    let marks = 0;
    for (let i = 2; i*i<=limit; i++) { if (s[i]) for (let j=i*i;j<=limit;j+=i) { s[j]=0; marks++; } }
    const p = []; for (let i=2;i<=limit;i++) if(s[i]) p.push(i);
    return { primes: p, ops: marks };
}

// ============================================================
// VERIFICAR CORREÇÃO E BENCHMARK
// ============================================================
console.log("╔══════════════════════════════════════════════════════════════════════════╗");
console.log("║  MOTOR V6 CORRIGIDO: Segmented Wheel Sieve vs V4 vs Sieve            ║");
console.log("╚══════════════════════════════════════════════════════════════════════════╝\n");

for (const target of [50, 100, 200, 500, 1000, 2000, 5000]) {
    const r6 = motorV6(target);
    const r4 = motorV4(target);
    const pMax = r4.primes[target-1];
    const rs = sieve(pMax);

    // Verificar correção
    let correct = true;
    for (let i = 0; i < target; i++) {
        if (r6.primes[i] !== r4.primes[i]) { correct = false; break; }
    }

    // Custos efetivos (ciclos CPU estimados)
    const costV4 = r4.ops * 20; // divisões
    const costV6 = r6.ops.total; // marcações + leituras = 1 ciclo cada
    const costSieve = rs.ops + pMax; // marcações + leitura do array

    const v6vsSieve = (costSieve / costV6).toFixed(2);
    const winner = costV6 < costSieve ? '← V6 VENCE!' : '';

    console.log(`${target} primos (p_max=${pMax}):`);
    console.log(`  V4:    ${r4.ops} divs × 20 = ${costV4} ciclos`);
    console.log(`  V6:    ${r6.ops.marks} marks + ${r6.ops.reads} reads = ${r6.ops.total} ops (= ${costV6} ciclos)`);
    console.log(`  Sieve: ${rs.ops} marks + ${pMax} reads = ${costSieve} ops`);
    console.log(`  V6 vs V4: ${(costV4/costV6).toFixed(1)}× | V6 vs Sieve: ${v6vsSieve}× ${winner} | Correto: ${correct?'✅':'❌'}`);
    console.log();
}

// Primeiros 20 primos do V6 (verificação visual)
const check = motorV6(30);
console.log("Primeiros 30 primos V6:", check.primes.join(", "));
const ref = motorV4(30);
console.log("Primeiros 30 primos V4:", ref.primes.join(", "));
console.log("Match:", JSON.stringify(check.primes) === JSON.stringify(ref.primes) ? '✅ PERFEITO' : '❌ ERRO');
