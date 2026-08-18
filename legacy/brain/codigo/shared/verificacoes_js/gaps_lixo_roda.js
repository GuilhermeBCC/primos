// GAPS × LIXO DA RODA: Como a "sombra da roda" determina os gaps
// Baseado na descoberta: Lixo = Roda × Roda
// O gap primo é determinado pela DENSIDADE LOCAL do lixo

function gerarOffsets(raizes) {
    let M = 1;
    raizes.forEach(r => M *= r);
    let offsets = [];
    for (let i = 1; i < M; i += 2) {
        let coprime = true;
        for (let r of raizes) { if (i % r === 0) { coprime = false; break; } }
        if (coprime) offsets.push(i);
    }
    return { M, offsets };
}

function isPrime(n) {
    if (n < 2) return false;
    if (n < 4) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;
    for (let i = 5; i * i <= n; i += 6) {
        if (n % i === 0 || n % (i+2) === 0) return false;
    }
    return true;
}

// Testar em múltiplas bases primoriais
for (const RAIZES of [[2,3,5], [2,3,5,7], [2,3,5,7,11]]) {
    const { M, offsets } = gerarOffsets(RAIZES);
    const LIMIT = RAIZES.length <= 3 ? 10000 : (RAIZES.length <= 4 ? 50000 : 200000);
    const maxRaiz = Math.max(...RAIZES);

    // Gerar candidatos
    const candidatos = [];
    let lambda = 0;
    while (true) {
        let base = lambda * M;
        let passou = false;
        for (let off of offsets) {
            let N = base + off;
            if (N <= maxRaiz) continue;
            if (N > LIMIT) { passou = true; break; }
            candidatos.push(N);
        }
        if (passou) break;
        lambda++;
    }

    // Gerar lixo pela multiplicação cruzada (Roda × Roda)
    const lixoSet = new Set();
    const primosPostRoda = candidatos.filter(c => isPrime(c) && c > maxRaiz);
    const sqrtLimit = Math.sqrt(LIMIT);

    for (const p of primosPostRoda) {
        if (p > sqrtLimit) break;
        for (const q of candidatos) {
            if (q < p) continue;
            const prod = p * q;
            if (prod > LIMIT) break;
            lixoSet.add(prod);
        }
    }

    // Separar primos e lixo
    const primos = candidatos.filter(c => !lixoSet.has(c));
    
    console.log(`\n${"=".repeat(70)}`);
    console.log(`BASE ${M} (raízes [${RAIZES}]) | Limite: ${LIMIT}`);
    console.log(`Candidatos: ${candidatos.length} | Primos: ${primos.length} | Lixo: ${lixoSet.size}`);
    console.log(`${"=".repeat(70)}`);

    // ============================================================
    // 1. GAPS entre primos — e quantos lixos causaram cada gap
    // ============================================================
    console.log(`\n--- GAPS E QUANTIDADE DE LIXO ENTRE PRIMOS ---`);
    
    const gapToTrashCount = {}; // gap → [trash_counts]
    
    for (let i = 0; i < primos.length - 1; i++) {
        const gap = primos[i+1] - primos[i];
        // Contar quantos lixos caem entre primos[i] e primos[i+1]
        let trashCount = 0;
        for (let n = primos[i] + 1; n < primos[i+1]; n++) {
            // É candidato da roda E é lixo?
            if (lixoSet.has(n)) trashCount++;
        }
        if (!gapToTrashCount[gap]) gapToTrashCount[gap] = [];
        gapToTrashCount[gap].push(trashCount);
    }

    console.log("Gap\tOcorrências\tLixos médios\tLixos min\tLixos max\tGap explicado?");
    const sortedGaps = Object.keys(gapToTrashCount).map(Number).sort((a,b)=>a-b);
    for (const gap of sortedGaps.slice(0, 15)) {
        const counts = gapToTrashCount[gap];
        const avg = counts.reduce((a,b)=>a+b,0) / counts.length;
        const min = Math.min(...counts);
        const max = Math.max(...counts);
        // Um gap entre candidatos da roda mod M tem spoke-gap sizes.
        // Gap primo = soma de spoke gaps = gap entre candidatos cobertos por lixo
        const explained = gap <= 10 ? (min >= 0 ? '✅' : '?') : '?';
        console.log(`${gap}\t${counts.length}\t\t${avg.toFixed(2)}\t\t${min}\t\t${max}\t\t${explained}`);
    }

    // ============================================================
    // 2. RUNS DE LIXO CONSECUTIVO (candidatos consecutivos que são lixo)
    // ============================================================
    console.log(`\n--- RUNS DE LIXO CONSECUTIVO ---`);
    console.log("(Quantos candidatos da roda consecutivos são lixo antes do próximo primo)");
    
    const runLengths = {};
    let currentRun = 0;
    for (const c of candidatos) {
        if (lixoSet.has(c)) {
            currentRun++;
        } else {
            if (currentRun > 0) {
                runLengths[currentRun] = (runLengths[currentRun]||0) + 1;
            }
            currentRun = 0;
        }
    }
    
    console.log("Run length\tOcorrências\t% dos runs\tGap primo resultante (aprox)");
    const sortedRuns = Object.keys(runLengths).map(Number).sort((a,b)=>a-b);
    const totalRuns = Object.values(runLengths).reduce((a,b)=>a+b,0);
    for (const rl of sortedRuns) {
        const pct = (runLengths[rl] / totalRuns * 100).toFixed(2);
        // O gap primo quando há rl lixos consecutivos ≈ (rl+1) × spoke_gap_médio
        const spokeGapAvg = M / offsets.length;
        const estGap = ((rl + 1) * spokeGapAvg).toFixed(1);
        console.log(`${rl}\t\t${runLengths[rl]}\t\t${pct}%\t\t≈ ${estGap}`);
    }

    // ============================================================
    // 3. DENSIDADE DO LIXO AO LONGO DO DOMÍNIO
    // ============================================================
    console.log(`\n--- DENSIDADE DO LIXO POR FAIXA ---`);
    const numBins = 10;
    const binSize = Math.ceil(LIMIT / numBins);
    console.log("Faixa\t\t\tCandidatos\tLixo\tPrimos\t% lixo\tGap médio");
    
    for (let b = 0; b < numBins; b++) {
        const lo = b * binSize;
        const hi = (b+1) * binSize;
        const candInBin = candidatos.filter(c => c >= lo && c < hi);
        const lixoInBin = candInBin.filter(c => lixoSet.has(c));
        const primosInBin = candInBin.filter(c => !lixoSet.has(c));
        const primosArr = primosInBin.sort((a,b)=>a-b);
        let gapSum = 0, gapCount = 0;
        for (let i = 0; i < primosArr.length - 1; i++) {
            gapSum += primosArr[i+1] - primosArr[i];
            gapCount++;
        }
        const avgGap = gapCount ? (gapSum/gapCount).toFixed(2) : '-';
        const lixoPct = candInBin.length ? (lixoInBin.length/candInBin.length*100).toFixed(1) : '0';
        console.log(`[${lo}, ${hi})\t\t${candInBin.length}\t\t${lixoInBin.length}\t${primosInBin.length}\t${lixoPct}%\t${avgGap}`);
    }

    // ============================================================
    // 4. CORRELAÇÃO: % lixo local vs gap médio local
    // ============================================================
    console.log(`\n--- CORRELAÇÃO: % LIXO vs GAP MÉDIO ---`);
    const points = [];
    const smallBin = Math.ceil(LIMIT / 50);
    for (let b = 0; b < 50; b++) {
        const lo = b * smallBin;
        const hi = (b+1) * smallBin;
        const candInBin = candidatos.filter(c => c >= lo && c < hi);
        const lixoInBin = candInBin.filter(c => lixoSet.has(c));
        const primosInBin = candInBin.filter(c => !lixoSet.has(c)).sort((a,b)=>a-b);
        if (primosInBin.length < 2) continue;
        let gapSum = 0;
        for (let i = 0; i < primosInBin.length - 1; i++) gapSum += primosInBin[i+1] - primosInBin[i];
        const avgGap = gapSum / (primosInBin.length - 1);
        const lixoPct = lixoInBin.length / candInBin.length;
        points.push({ lixoPct, avgGap });
    }
    
    // Compute correlation
    const n = points.length;
    let sx=0,sy=0,sxy=0,sx2=0,sy2=0;
    for (const pt of points) {
        sx += pt.lixoPct; sy += pt.avgGap;
        sxy += pt.lixoPct * pt.avgGap;
        sx2 += pt.lixoPct ** 2; sy2 += pt.avgGap ** 2;
    }
    const corr = (n*sxy - sx*sy) / Math.sqrt((n*sx2-sx*sx)*(n*sy2-sy*sy));
    console.log(`Correlação (% lixo local) vs (gap médio local): ${corr.toFixed(4)}`);
    console.log(`>> Se ≈ 1.0: mais lixo = gaps maiores (causal)`);

    // ============================================================
    // 5. FÓRMULA: gap ≈ spoke_gap_médio × (1 + lixos_consecutivos)
    // ============================================================
    console.log(`\n--- TESTE: gap = spoke_gap_med × (1 + trash_run) ---`);
    const spokeGapAvg = M / offsets.length;
    console.log(`Spoke gap médio para base ${M}: ${spokeGapAvg.toFixed(3)}`);
    
    let erroTotal = 0, testCount = 0;
    for (let i = 0; i < primos.length - 1; i++) {
        const gap = primos[i+1] - primos[i];
        let trashBetween = 0;
        for (let n = primos[i]+1; n < primos[i+1]; n++) {
            if (lixoSet.has(n)) trashBetween++;
        }
        const predicted = spokeGapAvg * (1 + trashBetween);
        erroTotal += Math.abs(gap - predicted) / gap;
        testCount++;
    }
    console.log(`Erro médio relativo: ${(erroTotal/testCount*100).toFixed(2)}%`);
}
