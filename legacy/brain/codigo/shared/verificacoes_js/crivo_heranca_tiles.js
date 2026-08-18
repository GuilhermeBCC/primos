/**
 * crivo_heranca_tiles.js
 * 
 * Consolidação A+B: Crivo por Herança de Padrão + Tiles Bitmap
 * 
 * Arquitetura:
 *   1. Pré-computa tiles (bitmaps periódicos) para grupos de intrusos
 *   2. Aplica tiles ao domínio via OR bitwise (simula SIMD)
 *   3. Herança: reutiliza tiles do nível anterior quando possível
 *   4. Escalável: opera em segmentos para qualquer N
 * 
 * Guilherme Farias Lima — UFPA — 2026-04-29
 */

'use strict';

// ============================================================================
// UTILIDADES
// ============================================================================

function sieveBaseline(limit) {
    const s = new Uint8Array(limit + 1);
    const p = [];
    for (let i = 2; i <= limit; i++) {
        if (!s[i]) { p.push(i); for (let j = i * i; j <= limit; j += i) s[j] = 1; }
    }
    return p;
}

function gcd(a, b) { while (b) { [a, b] = [b, a % b]; } return a; }

// ============================================================================
// TILE: Bitmap periódico para um grupo de intrusos
// ============================================================================

class Tile {
    /**
     * @param {number[]} primes - grupo de intrusos
     * @param {number} primorial - o primorial da base (para coprimalidade)
     * @param {number[]} baseRoots - primos da base
     */
    constructor(primes, primorial, baseRoots) {
        this.primes = primes;
        this.period = primes.reduce((a, b) => a * b, 1);
        
        // Construir bitmap: para cada posição no período,
        // marcar se é divisível por algum primo do grupo
        // MAS só para posições coprimas ao primorial
        this.bitmap = new Uint8Array(this.period);
        
        for (const p of primes) {
            // Marcar múltiplos de p (exceto p em si)
            for (let m = p * 2; m < this.period; m += p) {
                this.bitmap[m] = 1;
            }
        }
    }
    
    /**
     * Verificar se a posição n é marcada como composta por este tile
     */
    isComposite(n) {
        return this.bitmap[n % this.period] === 1;
    }
}

// ============================================================================
// CRIVO HERANÇA + TILES
// ============================================================================

class CrivoHerancaTiles {
    /**
     * @param {number[]} baseRoots - primos da base da roda (ex: [2,3,5])
     * @param {number} tileGroupSize - intrusos por tile (1-3)
     */
    constructor(baseRoots = [2, 3, 5], tileGroupSize = 2) {
        this.baseRoots = baseRoots;
        this.primorial = baseRoots.reduce((a, b) => a * b, 1);
        this.tileGroupSize = tileGroupSize;
        
        // Construir spokes (offsets coprimos)
        this.offsets = [];
        for (let i = 1; i < this.primorial; i++) {
            let cop = true;
            for (const p of baseRoots) { if (i % p === 0) { cop = false; break; } }
            if (cop) this.offsets.push(i);
        }
        this.phi = this.offsets.length;
        
        // Mapa rápido: offset → índice
        this.offsetMap = new Int32Array(this.primorial).fill(-1);
        for (let i = 0; i < this.offsets.length; i++) {
            this.offsetMap[this.offsets[i]] = i;
        }
        
        this.tiles = null;
        this.stats = { tileOps: 0, candidates: 0, primes: 0 };
    }
    
    /**
     * Construir tiles para os intrusos até √limit
     */
    buildTiles(limit) {
        const sqrtLimit = Math.floor(Math.sqrt(limit));
        const maxBase = this.baseRoots[this.baseRoots.length - 1];
        
        // Encontrar intrusos: primos entre maxBase+1 e √limit
        const smallPrimes = sieveBaseline(sqrtLimit);
        const intrusos = smallPrimes.filter(p => p > maxBase);
        
        // Agrupar intrusos em tiles
        this.tiles = [];
        for (let i = 0; i < intrusos.length; i += this.tileGroupSize) {
            const group = intrusos.slice(i, i + this.tileGroupSize);
            this.tiles.push(new Tile(group, this.primorial, this.baseRoots));
        }
        
        return { intrusos: intrusos.length, tiles: this.tiles.length };
    }
    
    /**
     * Gerar primos até limit usando tiles
     */
    generate(limit) {
        const t0 = performance.now();
        
        const info = this.buildTiles(limit);
        this.stats = { tileOps: 0, candidates: 0, primes: 0 };
        
        // Os primos da base são incluídos diretamente
        const primes = this.baseRoots.filter(p => p <= limit);
        
        // Também incluir os primos dos tiles que são menores que limit
        const maxBase = this.baseRoots[this.baseRoots.length - 1];
        const tileprimes = sieveBaseline(Math.floor(Math.sqrt(limit)));
        for (const p of tileprimes) {
            if (p > maxBase && p <= limit) primes.push(p);
        }
        const tilePrimeSet = new Set(tileprimes);
        
        // Processar segmentos de tamanho primorial
        const segSize = this.primorial;
        
        for (let segStart = segSize; segStart <= limit; segStart += segSize) {
            // Para cada offset (spoke) no segmento
            for (const off of this.offsets) {
                const n = segStart + off;
                if (n > limit) break;
                
                this.stats.candidates++;
                
                // Verificar contra todos os tiles
                let isComp = false;
                for (const tile of this.tiles) {
                    this.stats.tileOps++;
                    if (tile.isComposite(n)) {
                        isComp = true;
                        break; // early exit entre tiles
                    }
                }
                
                if (!isComp && !tilePrimeSet.has(n)) {
                    primes.push(n);
                    this.stats.primes++;
                }
            }
        }
        
        // Adicionar primos da zona segura do primeiro segmento
        // (candidatos no primeiro ciclo [1, primorial) já estão nos tileprimes)
        
        const elapsed = performance.now() - t0;
        
        return { 
            primes, 
            count: primes.length, 
            elapsed, 
            info,
            stats: this.stats 
        };
    }
}

// ============================================================================
// VERSÃO OTIMIZADA: Bitmap de segmento com OR em bloco
// ============================================================================

class CrivoTilesOtimizado {
    constructor(baseRoots = [2, 3, 5], tileGroupSize = 2) {
        this.baseRoots = baseRoots;
        this.primorial = baseRoots.reduce((a, b) => a * b, 1);
        this.tileGroupSize = tileGroupSize;
        
        this.offsets = [];
        for (let i = 1; i < this.primorial; i++) {
            let cop = true;
            for (const p of baseRoots) { if (i % p === 0) { cop = false; break; } }
            if (cop) this.offsets.push(i);
        }
        this.phi = this.offsets.length;
    }
    
    generate(limit) {
        const t0 = performance.now();
        const maxBase = this.baseRoots[this.baseRoots.length - 1];
        const sqrtLimit = Math.floor(Math.sqrt(limit));
        
        // Encontrar intrusos
        const smallPrimes = sieveBaseline(sqrtLimit);
        const intrusos = smallPrimes.filter(p => p > maxBase);
        
        // Bitmap global (1 = composto, 0 = candidato primo)
        // Usa array indexado por valor (mais simples, trade-off memória)
        const isComp = new Uint8Array(limit + 1);
        
        let tileOps = 0;
        
        // Agrupar intrusos em tiles e aplicar
        for (let i = 0; i < intrusos.length; i += this.tileGroupSize) {
            const group = intrusos.slice(i, i + this.tileGroupSize);
            
            // Para cada primo no grupo, marcar múltiplos que são coprimos ao primorial
            for (const p of group) {
                // Começar de p² (ou p × (maxBase+1) se p < maxBase+1)
                const startMult = Math.max(p * p, p * 2);
                
                // Marcar múltiplos de p que são coprimos ao primorial
                // Um múltiplo m×p é coprimo a P# se m é coprimo a P#
                // Então: iterar m sobre spokes, computar m×p
                for (const off of this.offsets) {
                    // Primeiro múltiplo de p com este offset no segmento
                    for (let base = 0; base <= limit; base += this.primorial) {
                        const m = base + off;
                        if (m <= 1) continue;
                        const prod = m * p;
                        if (prod > limit) break;
                        if (prod >= p * p) { // não marcar o próprio primo
                            isComp[prod] = 1;
                        }
                    }
                }
                tileOps++;
            }
        }
        
        // Coletar primos
        const primes = this.baseRoots.filter(p => p <= limit);
        
        // Adicionar intrusos que são primos
        for (const p of intrusos) {
            if (p <= limit) primes.push(p);
        }
        
        // Candidatos da roda que sobreviveram
        for (let base = this.primorial; base <= limit; base += this.primorial) {
            for (const off of this.offsets) {
                const n = base + off;
                if (n > limit) break;
                if (!isComp[n]) {
                    primes.push(n);
                }
            }
        }
        
        const elapsed = performance.now() - t0;
        return { primes, count: primes.length, elapsed, tileOps };
    }
}

// ============================================================================
// VERSÃO LIMPA: Stamp-and-sweep (como SpokeBit)
// ============================================================================

class CrivoStampSweep {
    constructor(baseRoots = [2, 3, 5]) {
        this.baseRoots = baseRoots;
        this.primorial = baseRoots.reduce((a, b) => a * b, 1);
        
        this.offsets = [];
        for (let i = 1; i < this.primorial; i++) {
            let cop = true;
            for (const p of baseRoots) { if (i % p === 0) { cop = false; break; } }
            if (cop) this.offsets.push(i);
        }
        this.phi = this.offsets.length;
    }
    
    generate(limit) {
        const t0 = performance.now();
        const maxBase = this.baseRoots[this.baseRoots.length - 1];
        const sqrtLimit = Math.floor(Math.sqrt(limit));
        
        // Encontrar primos até √limit via Eratóstenes simples
        const smallPrimes = sieveBaseline(sqrtLimit);
        const intrusos = smallPrimes.filter(p => p > maxBase);
        
        // Bitmap: 1 bit por spoke (comprimido no espaço da roda)
        const spokesPerSeg = this.phi;
        const numSegs = Math.ceil(limit / this.primorial);
        const totalSpokes = numSegs * spokesPerSeg;
        const bitmap = new Uint8Array(totalSpokes);
        
        let stampOps = 0;
        
        // Para cada intruso p, "stamp" (carimbar) seus múltiplos na roda
        for (const p of intrusos) {
            // Para cada spoke offset, encontrar posições atingidas
            for (let si = 0; si < spokesPerSeg; si++) {
                const off = this.offsets[si];
                
                // Encontrar o primeiro múltiplo de p com resíduo off (mod primorial)
                // n ≡ off (mod P#) e n ≡ 0 (mod p)
                // n = off + k × P# tal que (off + k × P#) % p === 0
                // k ≡ -off × P#^(-1) (mod p)
                // Podemos resolver via busca direta para p pequeno
                
                let firstK = -1;
                for (let k = 0; k < p; k++) {
                    if ((off + k * this.primorial) % p === 0) {
                        firstK = k;
                        break;
                    }
                }
                
                if (firstK === -1) continue;
                
                // Carimbar: a partir de firstK, a cada p segmentos
                const firstN = off + firstK * this.primorial;
                if (firstN <= maxBase) { // pular se é o próprio primo base
                    // Ajustar para o próximo
                    const nextK = firstK + p;
                    if (nextK >= numSegs) continue;
                }
                
                for (let k = firstK; k < numSegs; k += p) {
                    const n = off + k * this.primorial;
                    if (n <= 1 || n === p) continue; // não marcar o próprio primo
                    if (n > limit) break;
                    
                    const spokeIdx = k * spokesPerSeg + si;
                    if (spokeIdx < totalSpokes) {
                        bitmap[spokeIdx] = 1;
                        stampOps++;
                    }
                }
            }
        }
        
        // Coletar primos
        const primes = this.baseRoots.filter(p => p <= limit);
        const intrusoSet = new Set(intrusos);
        for (const p of intrusos) {
            if (p <= limit) primes.push(p);
        }
        
        // Candidatos sobreviventes (excluir intrusos já contados)
        for (let seg = 0; seg < numSegs; seg++) {
            for (let si = 0; si < spokesPerSeg; si++) {
                const n = seg * this.primorial + this.offsets[si];
                if (n <= maxBase || n > limit) continue;
                if (n <= 1) continue;
                if (intrusoSet.has(n)) continue; // já contado acima
                
                const idx = seg * spokesPerSeg + si;
                if (!bitmap[idx]) {
                    primes.push(n);
                }
            }
        }
        
        primes.sort((a, b) => a - b);
        
        const elapsed = performance.now() - t0;
        return {
            primes, count: primes.length, elapsed, stampOps,
            opsPerSpoke: stampOps / totalSpokes,
            intrusos: intrusos.length,
        };
    }
}

// ============================================================================
// BENCHMARK
// ============================================================================

function benchmark(name, fn, runs = 5) {
    let best = Infinity, result;
    for (let r = 0; r < runs; r++) {
        const start = performance.now();
        result = fn();
        best = Math.min(best, performance.now() - start);
    }
    return { name, best, result };
}

function runBenchmarks() {
    const limits = [1_000_000, 10_000_000, 50_000_000];
    
    console.log('████████████████████████████████████████████████████████████████');
    console.log('█  BENCHMARK: Crivo Herança+Tiles vs Eratóstenes             █');
    console.log('████████████████████████████████████████████████████████████████');
    console.log();
    
    for (const limit of limits) {
        console.log(`━━━ N = ${limit.toLocaleString()} ━━━`);
        
        // Baseline: Eratóstenes
        const erat = benchmark('Eratóstenes', () => {
            return { count: sieveBaseline(limit).length };
        });
        
        // Stamp-and-sweep base 30
        const ss30 = benchmark('StampSweep B=30', () => {
            const c = new CrivoStampSweep([2, 3, 5]);
            return c.generate(limit);
        });
        
        // Stamp-and-sweep base 210
        const ss210 = benchmark('StampSweep B=210', () => {
            const c = new CrivoStampSweep([2, 3, 5, 7]);
            return c.generate(limit);
        });
        
        // Validação
        const countErat = erat.result.count;
        const count30 = ss30.result.count;
        const count210 = ss210.result.count;
        
        console.log(`  Algoritmo         | Tempo (ms) | π(N)       | Ops/spoke | ✓`);
        console.log(`  ──────────────────|────────────|────────────|───────────|──`);
        console.log(`  Eratóstenes       | ${erat.best.toFixed(1).padStart(8)}ms | ${countErat.toLocaleString().padStart(10)} | —         | ──`);
        console.log(`  StampSweep B=30   | ${ss30.best.toFixed(1).padStart(8)}ms | ${count30.toLocaleString().padStart(10)} | ${ss30.result.opsPerSpoke?.toFixed(3) || '—'} | ${count30 === countErat ? '✅' : '❌ Δ=' + (count30 - countErat)}`);
        console.log(`  StampSweep B=210  | ${ss210.best.toFixed(1).padStart(8)}ms | ${count210.toLocaleString().padStart(10)} | ${ss210.result.opsPerSpoke?.toFixed(3) || '—'} | ${count210 === countErat ? '✅' : '❌ Δ=' + (count210 - countErat)}`);
        
        if (count30 === countErat || count210 === countErat) {
            const winner30 = erat.best / ss30.best;
            const winner210 = erat.best / ss210.best;
            console.log(`  Razão vs Erat:    B=30 ${winner30.toFixed(2)}×, B=210 ${winner210.toFixed(2)}×`);
        }
        console.log();
    }
}

// ============================================================================
// ANÁLISE DE OPERAÇÕES
// ============================================================================

function analyzeOps() {
    console.log('═'.repeat(65));
    console.log('  ANÁLISE: Operações por spoke (stamp-and-sweep)');
    console.log('═'.repeat(65));
    console.log();
    
    const limits = [100_000, 1_000_000, 10_000_000];
    
    for (const base of [[2,3,5], [2,3,5,7]]) {
        const P = base.reduce((a, b) => a * b, 1);
        console.log(`  Base ${P} (raízes: [${base}]):`);
        console.log(`  N           | Spokes    | Stamp ops | Ops/spoke | Intrusos`);
        console.log(`  ────────────|───────────|───────────|───────────|────────`);
        
        for (const limit of limits) {
            const c = new CrivoStampSweep(base);
            const r = c.generate(limit);
            const phi = c.phi;
            const totalSpokes = Math.ceil(limit / c.primorial) * phi;
            console.log(`  ${limit.toLocaleString().padStart(11)} | ${totalSpokes.toLocaleString().padStart(9)} | ${r.stampOps.toLocaleString().padStart(9)} | ${r.opsPerSpoke.toFixed(3).padStart(9)} | ${r.intrusos}`);
        }
        console.log();
    }
    
    console.log('  Se ops/spoke é CONSTANTE → O(φ_total) = O(N × φ/P#)');
    console.log('  Se cresce → fator extra (esperado: ln ln N lento)');
    console.log();
}

// ============================================================================
// EXECUÇÃO
// ============================================================================

console.log();
console.log('  ████████████████████████████████████████████████████████████████');
console.log('  █  CONSOLIDAÇÃO A+B: Crivo Herança + Tiles (Stamp-Sweep)     █');
console.log('  ████████████████████████████████████████████████████████████████');
console.log();

analyzeOps();
runBenchmarks();
