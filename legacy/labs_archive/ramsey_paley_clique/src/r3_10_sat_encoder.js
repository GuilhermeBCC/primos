/**
 * R(3,10) SAT Encoder + Incremental Solver
 * 
 * Busca um grafo triangle-free G em N vértices com α(G) ≤ 9.
 * Se existe: R(3,10) = 41. Se não existe: R(3,10) = 40.
 * 
 * Encoding:
 *   Variables x_{ij} = edge (i,j) present
 *   Constraints:
 *     1. Triangle-free: ¬x_{ij} ∨ ¬x_{jk} ∨ ¬x_{ik} ∀ triples
 *     2. Max degree ≤ 9: sequential counter per vertex
 *     3. Blocking: iteratively forbid found independent sets of size 10
 */

const fs = require('fs');
const { execSync } = require('child_process');

// ============================================================
// CONFIGURATION
// ============================================================
const N = 40;           // Number of vertices
const MAX_ALPHA = 9;    // Target independence number
const K = MAX_ALPHA + 1; // Size of independent set to block
const MAX_DEG = 9;      // Max degree (since triangle-free ⇒ α ≥ Δ)
const MIN_DEG = 4;      // Min degree (heuristic: extremal graphs are near-regular)

// ============================================================
// VARIABLE MAPPING
// ============================================================
// Edge variable: x_{ij} for 0 ≤ i < j < N
let nextVar = 1;
const edgeVar = {};

function evar(i, j) {
  const a = Math.min(i, j), b = Math.max(i, j);
  const key = a * N + b;
  if (!edgeVar[key]) edgeVar[key] = nextVar++;
  return edgeVar[key];
}

// Initialize all edge variables
for (let i = 0; i < N; i++)
  for (let j = i + 1; j < N; j++)
    evar(i, j);

console.log(`Variables: ${nextVar - 1} (edge vars for K_${N})`);

// ============================================================
// CLAUSE GENERATION
// ============================================================
const clauses = [];

// 1. TRIANGLE-FREE: For every triple (i,j,k), at most 2 edges
function addTriangleFree() {
  let count = 0;
  for (let i = 0; i < N; i++)
    for (let j = i + 1; j < N; j++)
      for (let k = j + 1; k < N; k++) {
        // ¬x_{ij} ∨ ¬x_{ik} ∨ ¬x_{jk}
        clauses.push([-evar(i, j), -evar(i, k), -evar(j, k)]);
        count++;
      }
  console.log(`Triangle-free clauses: ${count}`);
}

// 2. MAX DEGREE ≤ MAX_DEG: Sequential counter encoding
// For each vertex v, the sum of its edge variables ≤ MAX_DEG
function addMaxDegree() {
  let auxCount = 0;
  for (let v = 0; v < N; v++) {
    // Collect all edge variables incident to v
    const edges = [];
    for (let u = 0; u < N; u++) {
      if (u === v) continue;
      edges.push(evar(v, u));
    }
    // Sequential counter: s[i][j] = "at least j of edges[0..i-1] are true"
    // We need: NOT s[n][MAX_DEG+1]
    const m = edges.length; // = N-1 = 39
    const s = []; // s[i][j] = variable
    for (let i = 0; i <= m; i++) {
      s[i] = [];
      for (let j = 0; j <= MAX_DEG + 1; j++) {
        if (i === 0 || j === 0) {
          s[i][j] = 0; // dummy
        } else {
          s[i][j] = nextVar++;
          auxCount++;
        }
      }
    }
    // s[1][1] ↔ edges[0]
    if (m >= 1) {
      clauses.push([-edges[0], s[1][1]]);
      clauses.push([edges[0], -s[1][1]]);
    }
    // s[i][j] = s[i-1][j] OR (edges[i-1] AND s[i-1][j-1])
    for (let i = 2; i <= m; i++) {
      for (let j = 1; j <= Math.min(i, MAX_DEG + 1); j++) {
        // s[i][j] ⇒ s[i-1][j] ∨ edges[i-1]
        // edges[i-1] ∧ s[i-1][j-1] ⇒ s[i][j]
        // s[i-1][j] ⇒ s[i][j]
        
        // Implications for the sequential counter:
        clauses.push([-s[i][j], s[i - 1][j] > 0 ? s[i - 1][j] : edges[i - 1], edges[i - 1]]);
        
        // Actually, let me use the standard encoding:
        // s[i][j] = s[i-1][j] OR (edges[i-1] AND (j==1 ? true : s[i-1][j-1]))
        
        // s[i-1][j] → s[i][j]
        if (s[i - 1][j] > 0) {
          clauses.push([-s[i - 1][j], s[i][j]]);
        }
        // edges[i-1] ∧ s[i-1][j-1] → s[i][j]  (for j≥2)
        // edges[i-1] → s[i][1]  (for j=1)
        if (j === 1) {
          clauses.push([-edges[i - 1], s[i][j]]);
        } else if (s[i - 1][j - 1] > 0) {
          clauses.push([-edges[i - 1], -s[i - 1][j - 1], s[i][j]]);
        }
        // s[i][j] → s[i-1][j] ∨ edges[i-1]
        if (s[i - 1][j] > 0) {
          clauses.push([-s[i][j], s[i - 1][j], edges[i - 1]]);
        } else {
          clauses.push([-s[i][j], edges[i - 1]]);
        }
        // s[i][j] → s[i-1][j-1] ∨ s[i-1][j]  (for j≥2)
        // This is needed to prevent s[i][j] from being true without enough edges
      }
    }
    // Constraint: NOT s[m][MAX_DEG+1]
    if (s[m][MAX_DEG + 1] > 0) {
      clauses.push([-s[m][MAX_DEG + 1]]);
    }
  }
  console.log(`Max-degree auxiliary variables: ${auxCount}`);
}

// 3. MIN DEGREE ≥ MIN_DEG (optional, for extremal graphs)
function addMinDegree() {
  // For each vertex v, at least MIN_DEG edges
  // Simple encoding: for each vertex, at least MIN_DEG of its edges are true
  // Use the sequential counter from above: s[m][MIN_DEG] must be true
  // But we already built those... let's use a simpler at-least-k encoding
  // Actually, just add: for every set of (N-1-MIN_DEG+1) = (N-MIN_DEG) non-edges, 
  // at least one must be false. This is C(39, 36) clauses... too many.
  // 
  // Better: use pigeon-hole. For each vertex v, pick any (N-1-MIN_DEG+1) subsets...
  // Actually the simplest is to just add it as a constraint via the counter we already built.
  // For now, skip this - we can add it later if needed.
  console.log(`Min-degree: skipped (will add if needed)`);
}

// 4. SYMMETRY BREAKING (lex-leader)
function addSymmetryBreaking() {
  // Simple: fix vertex 0 to have the lexicographically smallest neighborhood
  // I.e., vertex 0 is adjacent to vertices with smallest indices
  // More precisely: degree(0) ≤ degree(1) ≤ ... (by relabeling)
  // For now, just fix: x_{0,1} = 1 (vertex 0 has at least one neighbor)
  clauses.push([evar(0, 1)]);
  // x_{0,1} ≤ x_{0,2} ≤ ... is not right.
  // Better: the adjacency vector of vertex 0 is lex-smallest.
  // This means: if x_{0,k} = 0, then x_{1,k} can be anything, 
  // but if x_{0,k} = 1, then for vertex 1, the corresponding position should also be 1 or higher.
  // This is complex. For now, minimal breaking:
  
  // Fix vertex 0 to be adjacent to vertex 1
  // (at least one edge must exist, and by symmetry we can fix it)
  console.log(`Symmetry breaking: x_{0,1} = 1`);
}

// ============================================================
// BUILD INITIAL CNF
// ============================================================
console.log('\n=== Building CNF ===');
addTriangleFree();
addMaxDegree();
addMinDegree();
addSymmetryBreaking();

console.log(`\nTotal: ${nextVar - 1} variables, ${clauses.length} clauses`);

// ============================================================
// WRITE CNF FILE
// ============================================================
function writeCNF(filename, extraClauses = []) {
  const allClauses = clauses.concat(extraClauses);
  const header = `p cnf ${nextVar - 1} ${allClauses.length}\n`;
  const body = allClauses.map(c => c.join(' ') + ' 0\n').join('');
  fs.writeFileSync(filename, header + body);
  console.log(`Written ${filename}: ${nextVar - 1} vars, ${allClauses.length} clauses`);
}

// ============================================================
// EXTRACT GRAPH FROM SAT SOLUTION
// ============================================================
function parseModel(modelStr) {
  const vals = modelStr.trim().split(/\s+/).map(Number);
  const adj = Array.from({ length: N }, () => new Uint8Array(N));
  let edgeCount = 0;
  for (let i = 0; i < N; i++) {
    for (let j = i + 1; j < N; j++) {
      const v = evar(i, j);
      if (vals.includes(v)) {
        adj[i][j] = adj[j][i] = 1;
        edgeCount++;
      }
    }
  }
  return { adj, edgeCount };
}

// ============================================================
// COMPUTE INDEPENDENCE NUMBER (Bron-Kerbosch)
// ============================================================
function computeAlpha(adj) {
  const n = adj.length;
  // Find max independent set = max clique in complement
  let best = 0;
  const bestSet = [];
  
  function bk(clique, candidates, depth) {
    if (clique.length + candidates.length <= best) return; // Pruning
    if (candidates.length === 0) {
      if (clique.length > best) {
        best = clique.length;
        bestSet.length = 0;
        bestSet.push(...clique);
      }
      return;
    }
    // Pick pivot (vertex in candidates with most non-neighbors in candidates)
    // For independent set: candidates are vertices not adjacent to any in clique
    for (let idx = candidates.length - 1; idx >= 0; idx--) {
      const v = candidates[idx];
      // New candidates: vertices in candidates not adjacent to v
      const newCand = candidates.filter(u => u !== v && adj[v][u] === 0);
      clique.push(v);
      bk(clique, newCand, depth + 1);
      clique.pop();
      candidates = candidates.filter(u => u !== v);
      if (best >= K) return; // Early exit if we found size 10
    }
  }
  
  const allVerts = [];
  for (let i = 0; i < n; i++) allVerts.push(i);
  bk([], allVerts, 0);
  return { alpha: best, set: bestSet };
}

// ============================================================
// COMPUTE DEGREE SEQUENCE
// ============================================================
function degreeSeq(adj) {
  const n = adj.length;
  const degs = [];
  for (let i = 0; i < n; i++) {
    let d = 0;
    for (let j = 0; j < n; j++) d += adj[i][j];
    degs.push(d);
  }
  return degs.sort((a, b) => a - b);
}

// ============================================================
// BLOCKING CLAUSE
// ============================================================
function blockIndependentSet(indepSet) {
  // At least one edge must exist within this independent set
  const clause = [];
  for (let a = 0; a < indepSet.length; a++)
    for (let b = a + 1; b < indepSet.length; b++)
      clause.push(evar(indepSet[a], indepSet[b]));
  return clause;
}

// ============================================================
// MAIN: Write the initial CNF
// ============================================================
const cnfFile = __dirname + '/r3_10_instance.cnf';
writeCNF(cnfFile);

console.log('\n=== R(3,10) SAT Instance Ready ===');
console.log(`N = ${N}, target α ≤ ${MAX_ALPHA}`);
console.log(`File: ${cnfFile}`);
console.log(`\nTo solve: need a SAT solver (minisat, cadical, glucose)`);
console.log(`Install: npm install -g minisat (or download binary)`);

// ============================================================
// EXPORT for use by solver script
// ============================================================
module.exports = { 
  N, MAX_ALPHA, K, MAX_DEG, 
  evar, clauses, nextVar,
  writeCNF, parseModel, computeAlpha, degreeSeq, blockIndependentSet 
};
