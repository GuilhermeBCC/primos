"""
R(3,10) Incremental SAT Solver
Uses Glucose4 via pysat to search for a triangle-free graph
on N=40 vertices with independence number ≤ 9.

If found: R(3,10) = 41
If UNSAT: R(3,10) = 40

Strategy: Encode triangle-free + max-degree ≤ 9 as base,
then iteratively block independent sets of size 10.
"""

import sys
import time
import json
from pysat.solvers import Glucose4
from pysat.formula import CNF
from pysat.card import CardEnc, EncType
from itertools import combinations

# ============================================================
# CONFIGURATION
# ============================================================
N = 40           # Number of vertices
MAX_ALPHA = 9    # Target: α(G) ≤ 9
K = MAX_ALPHA + 1  # Block independent sets of this size
MAX_DEG = 9      # Max degree (triangle-free ⇒ α ≥ Δ)
MAX_ITER = 100000  # Max solver iterations

# ============================================================
# VARIABLE MAPPING
# ============================================================
def edge_var(i, j):
    """Map edge (i,j) to SAT variable (1-indexed)."""
    a, b = min(i,j), max(i,j)
    # Variables 1 to C(N,2)
    return a * N - a * (a + 1) // 2 + (b - a)

num_edge_vars = N * (N - 1) // 2
print(f"N = {N}, edge variables: {num_edge_vars}")

# ============================================================
# BUILD BASE FORMULA
# ============================================================
def build_base_formula():
    """Build CNF with triangle-free + max-degree constraints."""
    formula = CNF()
    
    # 1. TRIANGLE-FREE: ∀ triples (i,j,k): ¬x_{ij} ∨ ¬x_{ik} ∨ ¬x_{jk}
    tri_count = 0
    for i in range(N):
        for j in range(i+1, N):
            for k in range(j+1, N):
                formula.append([-edge_var(i,j), -edge_var(i,k), -edge_var(j,k)])
                tri_count += 1
    print(f"Triangle-free clauses: {tri_count}")
    
    # 2. MAX DEGREE ≤ MAX_DEG: cardinality constraint per vertex
    top_id = num_edge_vars  # Start auxiliary vars after edge vars
    deg_count = 0
    for v in range(N):
        # Edges incident to v
        edges = []
        for u in range(N):
            if u != v:
                edges.append(edge_var(v, u))
        # AtMost(MAX_DEG, edges) using sequential counter
        cnf_card = CardEnc.atmost(lits=edges, bound=MAX_DEG, 
                                   top_id=top_id, encoding=EncType.seqcounter)
        for clause in cnf_card.clauses:
            formula.append(clause)
            deg_count += 1
        top_id = cnf_card.nv  # Update top variable id
    print(f"Max-degree clauses: {deg_count}, aux vars up to: {top_id}")
    
    # 3. SYMMETRY BREAKING: fix edge (0,1)
    formula.append([edge_var(0, 1)])
    print(f"Symmetry breaking: x_{{0,1}} = 1")
    
    # 4. MIN DEGREE ≥ 4 (heuristic: extremal graphs are near-regular)
    min_deg_count = 0
    for v in range(N):
        edges = []
        for u in range(N):
            if u != v:
                edges.append(edge_var(v, u))
        cnf_min = CardEnc.atleast(lits=edges, bound=4,
                                    top_id=top_id, encoding=EncType.seqcounter)
        for clause in cnf_min.clauses:
            formula.append(clause)
            min_deg_count += 1
        top_id = cnf_min.nv
    print(f"Min-degree(4) clauses: {min_deg_count}")
    
    return formula, top_id

# ============================================================
# COMPUTE INDEPENDENCE NUMBER
# ============================================================
def compute_alpha(adj, n, target=K):
    """Find maximum independent set using Bron-Kerbosch with pruning."""
    best = [0]
    best_set = [[]]
    
    def bk(clique, candidates):
        if len(clique) + len(candidates) <= best[0]:
            return  # Pruning
        if not candidates:
            if len(clique) > best[0]:
                best[0] = len(clique)
                best_set[0] = list(clique)
            return
        if best[0] >= target:
            return  # Early exit
        
        # Choose pivot: vertex in candidates with most non-neighbors in candidates
        pivot = max(candidates, key=lambda u: sum(1 for w in candidates if adj[u][w] == 0))
        # Branch on vertices NOT adjacent to pivot
        branch = [v for v in candidates if adj[pivot][v] == 0]
        
        for v in branch:
            new_cand = [u for u in candidates if u != v and adj[v][u] == 0]
            clique.append(v)
            bk(clique, new_cand)
            clique.pop()
            candidates = [u for u in candidates if u != v]
            if best[0] >= target:
                return
    
    bk([], list(range(n)))
    return best[0], best_set[0]

# ============================================================
# EXTRACT GRAPH FROM MODEL
# ============================================================
def model_to_adj(model, n):
    """Convert SAT model to adjacency matrix."""
    model_set = set(model)
    adj = [[0]*n for _ in range(n)]
    edge_count = 0
    for i in range(n):
        for j in range(i+1, n):
            v = edge_var(i, j)
            if v in model_set:
                adj[i][j] = adj[j][i] = 1
                edge_count += 1
    return adj, edge_count

def degree_sequence(adj, n):
    """Compute sorted degree sequence."""
    degs = [sum(adj[v]) for v in range(n)]
    return sorted(degs)

# ============================================================
# VERIFY TRIANGLE-FREE
# ============================================================
def verify_triangle_free(adj, n):
    """Verify that graph is triangle-free."""
    for i in range(n):
        for j in range(i+1, n):
            if adj[i][j] == 0:
                continue
            for k in range(j+1, n):
                if adj[i][k] and adj[j][k]:
                    return False, (i, j, k)
    return True, None

# ============================================================
# BLOCKING CLAUSE
# ============================================================
def block_independent_set(indep_set):
    """Create clause that blocks this independent set.
    At least one edge must exist within the set."""
    clause = []
    for a, b in combinations(indep_set, 2):
        clause.append(edge_var(a, b))
    return clause

# ============================================================
# MAIN SOLVING LOOP
# ============================================================
def main():
    print("=" * 60)
    print(f"  R(3,10) ATTACK: N={N}, target α ≤ {MAX_ALPHA}")
    print("=" * 60)
    print()
    
    # Build base formula
    t0 = time.time()
    formula, top_id = build_base_formula()
    print(f"\nBase formula: {formula.nv} vars, {len(formula.clauses)} clauses")
    print(f"Build time: {time.time()-t0:.2f}s")
    print()
    
    # Initialize solver
    solver = Glucose4(bootstrap_with=formula.clauses)
    
    iteration = 0
    blocking_clauses = 0
    found_graphs = []
    
    print("=" * 60)
    print("  INCREMENTAL SOLVING")
    print("=" * 60)
    
    while iteration < MAX_ITER:
        iteration += 1
        t_start = time.time()
        
        # Solve
        result = solver.solve()
        t_solve = time.time() - t_start
        
        if not result:
            print(f"\n{'='*60}")
            print(f"  UNSAT after {iteration} iterations, {blocking_clauses} blocking clauses")
            print(f"  CONCLUSION: R(3,10) = 40")
            print(f"{'='*60}")
            break
        
        # Extract graph
        model = solver.get_model()
        adj, edge_count = model_to_adj(model, N)
        degs = degree_sequence(adj, N)
        
        # Verify triangle-free
        tf, tri = verify_triangle_free(adj, N)
        
        # Compute independence number
        alpha, indep_set = compute_alpha(adj, N, target=K)
        
        # Report
        if iteration <= 20 or iteration % 100 == 0 or alpha <= MAX_ALPHA:
            print(f"Iter {iteration:5d}: SAT ({t_solve:.3f}s) | "
                  f"edges={edge_count} | deg=[{degs[0]}..{degs[-1]}] | "
                  f"α={alpha} | tf={'✓' if tf else '✗'} | "
                  f"blocking={blocking_clauses}")
        
        if alpha <= MAX_ALPHA:
            # FOUND IT!
            print(f"\n{'='*60}")
            print(f"  ★★★ SOLUTION FOUND! ★★★")
            print(f"  Triangle-free graph on {N} vertices with α = {alpha}")
            print(f"  CONCLUSION: R(3,10) = 41")
            print(f"{'='*60}")
            print(f"\nEdges: {edge_count}")
            print(f"Degree sequence: {degs}")
            print(f"Triangle-free: {tf}")
            
            # Save the graph
            result_file = f"r3_10_solution_N{N}.json"
            with open(result_file, "w") as f:
                edges = []
                for i in range(N):
                    for j in range(i+1, N):
                        if adj[i][j]:
                            edges.append([i, j])
                json.dump({
                    "N": N, "alpha": alpha, "edges": edges,
                    "degree_sequence": degs, "edge_count": edge_count
                }, f, indent=2)
            print(f"Graph saved to {result_file}")
            break
        
        # Block the found independent set
        clause = block_independent_set(indep_set)
        solver.add_clause(clause)
        blocking_clauses += 1
        
        # Also block ALL independent sets of size K found so far
        # (optional: find more independent sets in the current graph)
        # For efficiency, just block one per iteration
    
    solver.delete()
    total_time = time.time() - t0
    print(f"\nTotal time: {total_time:.1f}s")

if __name__ == "__main__":
    main()
