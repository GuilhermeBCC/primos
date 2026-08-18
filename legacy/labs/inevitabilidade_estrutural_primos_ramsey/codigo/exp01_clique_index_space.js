/**
 * exp01_clique_index_space.js
 * 
 * Investigação: Espaço de Índices Válidos de Cliques
 * Autor: Guilherme Farias Lima
 * Lab: inevitabilidade_estrutural_primos_ramsey
 * 
 * Analisa o conjunto S de índices combinadic válidos para k-cliques
 * em grafos não-completos, com foco em grafos de coprimalidade.
 */

'use strict';

// === MATH UTILITIES ===

function gcd(a, b) {
  while (b) { [a, b] = [b, a % b]; }
  return a;
}

function binomialCoefficient(n, k) {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  if (k > n - k) k = n - k;
  let result = 1;
  for (let i = 0; i < k; i++) {
    result = result * (n - i) / (i + 1);
  }
  return Math.round(result);
}

// Convert a sorted combination (1-indexed) to combinadic index (0-indexed)
function combToIndex(combo, maxN) {
  const k = combo.length;
  let index = 0;
  let prev = 0;
  for (let i = 0; i < k; i++) {
    const elem = combo[i];
    for (let j = prev + 1; j < elem; j++) {
      index += binomialCoefficient(maxN - j, k - i - 1);
    }
    prev = elem;
  }
  return index;
}

// Convert combinadic index (0-indexed) to sorted combination (1-indexed)
function indexToComb(index, maxN, k) {
  const combo = [];
  let currentIndex = index;
  let start = 1;
  for (let i = 0; i < k; i++) {
    for (let x = start; x <= maxN; x++) {
      const binom = binomialCoefficient(maxN - x, k - i - 1);
      if (binom <= currentIndex) {
        currentIndex -= binom;
      } else {
        combo.push(x);
        start = x + 1;
        break;
      }
    }
  }
  return combo;
}

// === GRAPH CONSTRUCTION ===

// Build coprime graph adjacency matrix for {1, ..., n}
function buildCoprimeGraph(n) {
  const adj = Array.from({length: n + 1}, () => new Set());
  for (let i = 1; i <= n; i++) {
    for (let j = i + 1; j <= n; j++) {
      if (gcd(i, j) === 1) {
        adj[i].add(j);
        adj[j].add(i);
      }
    }
  }
  return adj;
}

// Build Erdos-Renyi random graph G(n, p) for comparison
function buildRandomGraph(n, edgeProb, seed) {
  // Simple seeded PRNG (mulberry32)
  let s = seed | 0;
  function rand() {
    s |= 0; s = s + 0x6D2B79F5 | 0;
    let t = Math.imul(s ^ s >>> 15, 1 | s);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
  
  const adj = Array.from({length: n + 1}, () => new Set());
  for (let i = 1; i <= n; i++) {
    for (let j = i + 1; j <= n; j++) {
      if (rand() < edgeProb) {
        adj[i].add(j);
        adj[j].add(i);
      }
    }
  }
  return adj;
}

// === CLIQUE ENUMERATION (Bron-Kerbosch with pivot) ===

function* bronKerbosch(adj, n, R, P, X) {
  if (P.size === 0 && X.size === 0) {
    if (R.length > 0) yield [...R];
    return;
  }
  
  // Choose pivot: vertex in P ∪ X with most neighbors in P
  let pivot = -1, maxDeg = -1;
  for (const u of P) {
    let deg = 0;
    for (const v of P) { if (adj[u].has(v)) deg++; }
    if (deg > maxDeg) { maxDeg = deg; pivot = u; }
  }
  for (const u of X) {
    let deg = 0;
    for (const v of P) { if (adj[u].has(v)) deg++; }
    if (deg > maxDeg) { maxDeg = deg; pivot = u; }
  }
  
  // Vertices in P not adjacent to pivot
  const candidates = [];
  for (const v of P) {
    if (pivot === -1 || !adj[pivot].has(v)) candidates.push(v);
  }
  
  for (const v of candidates) {
    const newR = [...R, v];
    const newP = new Set();
    const newX = new Set();
    for (const u of P) { if (adj[v].has(u)) newP.add(u); }
    for (const u of X) { if (adj[v].has(u)) newX.add(u); }
    yield* bronKerbosch(adj, n, newR, newP, newX);
    P.delete(v);
    X.add(v);
  }
}

// Enumerate ALL cliques (not just maximal) from maximal cliques
function enumerateAllCliques(adj, n) {
  const allVertices = new Set();
  for (let i = 1; i <= n; i++) allVertices.add(i);
  
  // Get all maximal cliques
  const maximalCliques = [];
  for (const clique of bronKerbosch(adj, n, [], new Set(allVertices), new Set())) {
    maximalCliques.push(clique.sort((a, b) => a - b));
  }
  
  // Extract all sub-cliques (all subsets of each maximal clique)
  const cliquesBySize = new Map(); // k -> Set of clique strings
  
  for (const mc of maximalCliques) {
    const len = mc.length;
    // Generate all non-empty subsets
    for (let mask = 1; mask < (1 << len); mask++) {
      const subset = [];
      for (let i = 0; i < len; i++) {
        if (mask & (1 << i)) subset.push(mc[i]);
      }
      const k = subset.length;
      if (!cliquesBySize.has(k)) cliquesBySize.set(k, new Set());
      cliquesBySize.get(k).add(subset.join(','));
    }
  }
  
  return cliquesBySize;
}

// === ANALYSIS ===

function analyzeGraph(name, adj, n) {
  console.log(`\n${'='.repeat(70)}`);
  console.log(`  GRAFO: ${name} (n = ${n})`);
  console.log('='.repeat(70));
  
  // Count edges
  let edgeCount = 0;
  for (let i = 1; i <= n; i++) {
    for (const j of adj[i]) {
      if (j > i) edgeCount++;
    }
  }
  const maxEdges = n * (n - 1) / 2;
  console.log(`\n  Arestas: ${edgeCount} / ${maxEdges} (densidade = ${(edgeCount / maxEdges).toFixed(4)})`);
  
  // Enumerate cliques
  const cliquesBySize = enumerateAllCliques(adj, n);
  
  // Find max clique size
  let maxK = 0;
  for (const k of cliquesBySize.keys()) {
    if (k > maxK) maxK = k;
  }
  
  console.log(`  Número de clique (ω): ${maxK}`);
  
  // Density profile
  console.log(`\n  PERFIL DE DENSIDADE d_k = |S_k| / C(n,k):`);
  console.log(`  ${'k'.padStart(4)} | ${'|S_k|'.padStart(8)} | ${'C(n,k)'.padStart(8)} | ${'d_k'.padStart(10)} | ${'barras'}`);
  console.log(`  ${'-'.repeat(4)}-+-${'-'.repeat(8)}-+-${'-'.repeat(8)}-+-${'-'.repeat(10)}-+-${'-'.repeat(30)}`);
  
  let totalCliques = 1; // empty clique
  const densityProfile = [1.0]; // d_0 = 1
  
  for (let k = 1; k <= maxK; k++) {
    const sk = cliquesBySize.has(k) ? cliquesBySize.get(k).size : 0;
    const cnk = binomialCoefficient(n, k);
    const dk = sk / cnk;
    totalCliques += sk;
    densityProfile.push(dk);
    
    const barLen = Math.round(dk * 30);
    const bar = '█'.repeat(barLen) + '░'.repeat(30 - barLen);
    console.log(`  ${String(k).padStart(4)} | ${String(sk).padStart(8)} | ${String(cnk).padStart(8)} | ${dk.toFixed(6).padStart(10)} | ${bar}`);
  }
  
  console.log(`\n  Total de cliques (incluindo vazio): ${totalCliques}`);
  console.log(`  2^n = ${Math.pow(2, n)}`);
  console.log(`  Fração de endereços válidos: ${(totalCliques / Math.pow(2, n)).toFixed(6)}`);
  
  // Gap analysis for k=2 (edges)
  if (cliquesBySize.has(2)) {
    const edgeCliques = cliquesBySize.get(2);
    const indices = [];
    for (const cs of edgeCliques) {
      const combo = cs.split(',').map(Number);
      indices.push(combToIndex(combo, n));
    }
    indices.sort((a, b) => a - b);
    
    // Gap distribution
    const gaps = [];
    for (let i = 1; i < indices.length; i++) {
      gaps.push(indices[i] - indices[i - 1]);
    }
    
    if (gaps.length > 0) {
      const meanGap = gaps.reduce((a, b) => a + b, 0) / gaps.length;
      const maxGap = Math.max(...gaps);
      const minGap = Math.min(...gaps);
      
      // Entropy of gap distribution
      const gapCounts = new Map();
      for (const g of gaps) {
        gapCounts.set(g, (gapCounts.get(g) || 0) + 1);
      }
      let entropy = 0;
      for (const count of gapCounts.values()) {
        const p = count / gaps.length;
        if (p > 0) entropy -= p * Math.log2(p);
      }
      const maxEntropy = Math.log2(gaps.length); // uniform distribution
      
      console.log(`\n  ANÁLISE DE GAPS (k=2, arestas):`);
      console.log(`  Gaps totais: ${gaps.length}`);
      console.log(`  Gap médio: ${meanGap.toFixed(3)}`);
      console.log(`  Gap mínimo: ${minGap}`);
      console.log(`  Gap máximo: ${maxGap}`);
      console.log(`  Entropia dos gaps: ${entropy.toFixed(4)} bits (máx uniforme: ${maxEntropy.toFixed(4)})`);
      console.log(`  Razão entropia/máx: ${(entropy / maxEntropy).toFixed(4)} (1.0 = uniforme)`);
      
      // Gap frequency table (top 10)
      const sortedGaps = [...gapCounts.entries()].sort((a, b) => b[1] - a[1]);
      console.log(`\n  Top 10 gaps mais frequentes (k=2):`);
      for (let i = 0; i < Math.min(10, sortedGaps.length); i++) {
        const [g, c] = sortedGaps[i];
        console.log(`    gap=${g}: ${c} ocorrências (${(c / gaps.length * 100).toFixed(1)}%)`);
      }
    }
  }
  
  // Gap analysis for k=3 (triangles)
  if (cliquesBySize.has(3) && cliquesBySize.get(3).size > 1) {
    const triCliques = cliquesBySize.get(3);
    const indices = [];
    for (const cs of triCliques) {
      const combo = cs.split(',').map(Number);
      indices.push(combToIndex(combo, n));
    }
    indices.sort((a, b) => a - b);
    
    const gaps = [];
    for (let i = 1; i < indices.length; i++) {
      gaps.push(indices[i] - indices[i - 1]);
    }
    
    if (gaps.length > 0) {
      const meanGap = gaps.reduce((a, b) => a + b, 0) / gaps.length;
      const gapCounts = new Map();
      for (const g of gaps) {
        gapCounts.set(g, (gapCounts.get(g) || 0) + 1);
      }
      let entropy = 0;
      for (const count of gapCounts.values()) {
        const p = count / gaps.length;
        if (p > 0) entropy -= p * Math.log2(p);
      }
      const maxEntropy = Math.log2(gaps.length);
      
      console.log(`\n  ANÁLISE DE GAPS (k=3, triângulos):`);
      console.log(`  Gaps totais: ${gaps.length}`);
      console.log(`  Gap médio: ${meanGap.toFixed(3)}`);
      console.log(`  Entropia dos gaps: ${entropy.toFixed(4)} bits (máx: ${maxEntropy.toFixed(4)})`);
      console.log(`  Razão entropia/máx: ${(entropy / maxEntropy).toFixed(4)}`);
    }
  }
  
  // For coprime graphs: identify the max clique explicitly
  if (name.startsWith('Coprimalidade')) {
    // Find actual max clique
    const primes = [1];
    for (let p = 2; p <= n; p++) {
      let isPrime = true;
      for (let d = 2; d * d <= p; d++) {
        if (p % d === 0) { isPrime = false; break; }
      }
      if (isPrime) primes.push(p);
    }
    console.log(`\n  CLIQUE MÁXIMA (coprimalidade):`);
    console.log(`  {1} ∪ {primos ≤ ${n}} = {${primes.join(', ')}}`);
    console.log(`  Tamanho: ${primes.length} (= π(${n}) + 1 = ${primes.length - 1} + 1)`);
    console.log(`  Índice combinadic: ${combToIndex(primes, n)}`);
  }
  
  return { densityProfile, totalCliques, maxK };
}

// === MAIN ===

function main() {
  console.log('╔══════════════════════════════════════════════════════════════════════╗');
  console.log('║  INVESTIGAÇÃO: Espaço de Índices Válidos de Cliques                 ║');
  console.log('║  Lab: Inevitabilidade Estrutural — Primos, Ramsey e Grafos          ║');
  console.log('║  Autor: Guilherme Farias Lima                                       ║');
  console.log('╚══════════════════════════════════════════════════════════════════════╝');
  
  const sizes = [10, 15, 20, 25];
  
  for (const n of sizes) {
    // 1. Coprime graph
    const coprimeAdj = buildCoprimeGraph(n);
    const coprimeResult = analyzeGraph(`Coprimalidade TCG_${n}`, coprimeAdj, n);
    
    // 2. Random graph with same edge density
    let coprimeEdges = 0;
    for (let i = 1; i <= n; i++) {
      for (const j of coprimeAdj[i]) {
        if (j > i) coprimeEdges++;
      }
    }
    const edgeDensity = coprimeEdges / (n * (n - 1) / 2);
    
    // Run 5 random seeds for comparison
    const randomDensities = [];
    const randomTotals = [];
    for (let seed = 1; seed <= 5; seed++) {
      const randAdj = buildRandomGraph(n, edgeDensity, seed * 12345 + n);
      const randResult = analyzeGraph(`Aleatório G(${n}, ${edgeDensity.toFixed(3)}) seed=${seed}`, randAdj, n);
      randomDensities.push(randResult.densityProfile);
      randomTotals.push(randResult.totalCliques);
    }
    
    // Summary comparison
    console.log(`\n${'*'.repeat(70)}`);
    console.log(`  COMPARAÇÃO: TCG_${n} vs G(${n}, ${edgeDensity.toFixed(3)}) [5 seeds]`);
    console.log('*'.repeat(70));
    
    const maxLen = Math.max(coprimeResult.densityProfile.length, 
      ...randomDensities.map(d => d.length));
    
    console.log(`\n  ${'k'.padStart(4)} | ${'d_k(coprime)'.padStart(12)} | ${'⟨d_k(random)⟩'.padStart(14)} | ${'ratio'.padStart(8)}`);
    console.log(`  ${'-'.repeat(4)}-+-${'-'.repeat(12)}-+-${'-'.repeat(14)}-+-${'-'.repeat(8)}`);
    
    for (let k = 1; k < maxLen; k++) {
      const dCoprime = k < coprimeResult.densityProfile.length ? coprimeResult.densityProfile[k] : 0;
      const dRandomArr = randomDensities.map(d => k < d.length ? d[k] : 0);
      const dRandomMean = dRandomArr.reduce((a, b) => a + b, 0) / dRandomArr.length;
      const ratio = dRandomMean > 0 ? (dCoprime / dRandomMean) : Infinity;
      
      console.log(`  ${String(k).padStart(4)} | ${dCoprime.toFixed(6).padStart(12)} | ${dRandomMean.toFixed(6).padStart(14)} | ${ratio.toFixed(4).padStart(8)}`);
    }
    
    const avgRandomTotal = randomTotals.reduce((a, b) => a + b, 0) / randomTotals.length;
    console.log(`\n  Total cliques coprime: ${coprimeResult.totalCliques}`);
    console.log(`  ⟨Total cliques random⟩: ${avgRandomTotal.toFixed(1)}`);
    console.log(`  Ratio: ${(coprimeResult.totalCliques / avgRandomTotal).toFixed(4)}`);
  }
  
  console.log(`\n${'═'.repeat(70)}`);
  console.log('  INVESTIGAÇÃO CONCLUÍDA');
  console.log('═'.repeat(70));
}

main();
