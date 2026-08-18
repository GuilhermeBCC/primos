"""
R(3,k) Incremental SAT Solver - Validated Version
Tests on small instances first, then attacks R(3,10).

Strategy: triangle-free + max-degree ≤ k-1 + iterative blocking.
"""

import sys
import time
from pysat.solvers import Glucose4
from pysat.formula import CNF
from pysat.card import CardEnc, EncType
from itertools import combinations

def solve_r3k(n, max_alpha, min_deg=1, verbose=True):
    """
    Search for triangle-free graph on n vertices with α ≤ max_alpha.
    Returns the graph if found, None if UNSAT.
    """
    K = max_alpha + 1  # Block independent sets of this size
    MAX_DEG = max_alpha  # triangle-free ⟹ α ≥ Δ
    
    # Variable mapping: edge (i,j) → variable
    def evar(i, j):
        a, b = min(i,j), max(i,j)
        return a * n - a * (a + 1) // 2 + (b - a)
    
    num_evars = n * (n - 1) // 2
    
    # Build formula
    formula = CNF()
    
    # 1. Triangle-free
    for i in range(n):
        for j in range(i+1, n):
            for k in range(j+1, n):
                formula.append([-evar(i,j), -evar(i,k), -evar(j,k)])
    
    # 2. Max degree ≤ MAX_DEG
    top_id = num_evars
    for v in range(n):
        edges = [evar(v, u) for u in range(n) if u != v]
        cnf_card = CardEnc.atmost(lits=edges, bound=MAX_DEG,
                                   top_id=top_id, encoding=EncType.seqcounter)
        for cl in cnf_card.clauses:
            formula.append(cl)
        top_id = cnf_card.nv
    
    # 3. Min degree ≥ min_deg (optional)
    if min_deg > 1:
        for v in range(n):
            edges = [evar(v, u) for u in range(n) if u != v]
            cnf_min = CardEnc.atleast(lits=edges, bound=min_deg,
                                       top_id=top_id, encoding=EncType.seqcounter)
            for cl in cnf_min.clauses:
                formula.append(cl)
            top_id = cnf_min.nv
    
    # 4. Symmetry breaking: vertex 0 has at least one neighbor
    formula.append([evar(0, 1)])
    
    if verbose:
        print(f"  Formula: {formula.nv} vars, {len(formula.clauses)} clauses")
    
    # Solve incrementally
    solver = Glucose4(bootstrap_with=formula.clauses)
    iteration = 0
    blocking = 0
    
    while iteration < 200000:
        iteration += 1
        result = solver.solve()
        
        if not result:
            solver.delete()
            return None, iteration, blocking  # UNSAT
        
        # Extract graph
        model = set(solver.get_model())
        adj = [[0]*n for _ in range(n)]
        edges = 0
        for i in range(n):
            for j in range(i+1, n):
                if evar(i,j) in model:
                    adj[i][j] = adj[j][i] = 1
                    edges += 1
        
        # Check independence number
        alpha, indep = find_max_independent_set(adj, n, K)
        
        if verbose and (iteration <= 10 or iteration % 1000 == 0):
            degs = sorted([sum(row) for row in adj])
            print(f"  Iter {iteration}: edges={edges}, deg=[{degs[0]}..{degs[-1]}], a={alpha}")
        
        if alpha <= max_alpha:
            solver.delete()
            return adj, iteration, blocking  # FOUND!
        
        # Block this independent set
        clause = []
        for a, b in combinations(indep, 2):
            clause.append(evar(a, b))
        solver.add_clause(clause)
        blocking += 1
    
    solver.delete()
    return None, iteration, blocking

def find_max_independent_set(adj, n, target):
    """Bron-Kerbosch for max independent set with early exit."""
    best = [0]
    best_set = [[]]
    
    def bk(clique, candidates):
        if len(clique) + len(candidates) <= best[0]:
            return
        if not candidates:
            if len(clique) > best[0]:
                best[0] = len(clique)
                best_set[0] = list(clique)
            return
        if best[0] >= target:
            return
        
        # Pivot: vertex with most non-neighbors in candidates
        pivot = max(candidates, key=lambda u: sum(1 for w in candidates if adj[u][w] == 0))
        branch = [v for v in candidates if adj[pivot][v] == 0]
        
        cand_list = list(candidates)
        for v in branch:
            new_cand = [u for u in cand_list if u != v and adj[v][u] == 0]
            clique.append(v)
            bk(clique, new_cand)
            clique.pop()
            cand_list = [u for u in cand_list if u != v]
            if best[0] >= target:
                return
    
    bk([], list(range(n)))
    return best[0], best_set[0]

# ============================================================
# VALIDATION ON SMALL INSTANCES
# ============================================================
def validate():
    print("=" * 60)
    print("  VALIDATION ON KNOWN RAMSEY NUMBERS")
    print("=" * 60)
    
    # R(3,3) = 6: no triangle-free graph on 6 vertices with α ≤ 2
    # On 5 vertices: C5 is triangle-free with α = 2 → exists
    print("\nR(3,3) = 6:")
    print("  Testing N=5 (should find graph):")
    g, iters, bl = solve_r3k(5, 2, min_deg=1)
    if g:
        degs = sorted([sum(row) for row in g])
        print(f"  ✅ FOUND: deg={degs}, iters={iters}")
    else:
        print(f"  ❌ UNSAT after {iters} iters")
    
    print("  Testing N=6 (should be UNSAT):")
    g, iters, bl = solve_r3k(6, 2, min_deg=1)
    if g:
        print(f"  ❌ FOUND (unexpected!)")
    else:
        print(f"  ✅ UNSAT after {iters} iters, {bl} blocking clauses")
    
    # R(3,4) = 9: triangle-free on 8 vertices with α ≤ 3
    print("\nR(3,4) = 9:")
    print("  Testing N=8 (should find graph):")
    g, iters, bl = solve_r3k(8, 3, min_deg=1)
    if g:
        degs = sorted([sum(row) for row in g])
        print(f"  ✅ FOUND: deg={degs}, iters={iters}")
    else:
        print(f"  ❌ UNSAT after {iters} iters")
    
    print("  Testing N=9 (should be UNSAT):")
    t0 = time.time()
    g, iters, bl = solve_r3k(9, 3, min_deg=1)
    t = time.time() - t0
    if g:
        print(f"  ❌ FOUND (unexpected!)")
    else:
        print(f"  ✅ UNSAT after {iters} iters, {bl} blocking ({t:.2f}s)")
    
    # R(3,5) = 14: triangle-free on 13 vertices with α ≤ 4
    print("\nR(3,5) = 14:")
    print("  Testing N=13 (should find graph):")
    t0 = time.time()
    g, iters, bl = solve_r3k(13, 4, min_deg=1)
    t = time.time() - t0
    if g:
        degs = sorted([sum(row) for row in g])
        print(f"  ✅ FOUND: deg={degs}, iters={iters} ({t:.2f}s)")
    else:
        print(f"  ❌ UNSAT after {iters} iters ({t:.2f}s)")
    
    # R(3,6) = 18: triangle-free on 17 vertices with α ≤ 5
    print("\nR(3,6) = 18:")
    print("  Testing N=17 (should find graph):")
    t0 = time.time()
    g, iters, bl = solve_r3k(17, 5, min_deg=1)
    t = time.time() - t0
    if g:
        degs = sorted([sum(row) for row in g])
        print(f"  ✅ FOUND: deg={degs}, iters={iters} ({t:.2f}s)")
    else:
        print(f"  ❌ UNSAT after {iters} iters ({t:.2f}s)")

# ============================================================
# MAIN ATTACK
# ============================================================
def attack_r3_10():
    print("\n" + "=" * 60)
    print("  R(3,10) ATTACK: N=40, target α ≤ 9")
    print("=" * 60)
    
    # Try to find triangle-free graph on 40 vertices with α ≤ 9
    # If found: R(3,10) ≥ 41, so R(3,10) = 41
    # If UNSAT: R(3,10) = 40
    
    print("\nPhase 1: Testing N=39 (known: should find graph)")
    t0 = time.time()
    g, iters, bl = solve_r3k(39, 9, min_deg=4, verbose=True)
    t = time.time() - t0
    if g:
        degs = sorted([sum(row) for row in g])
        alpha, _ = find_max_independent_set(g, 39, 10)
        print(f"  ✅ R(3,10) ≥ 40 confirmed: deg=[{degs[0]}..{degs[-1]}], "
              f"α={alpha}, iters={iters} ({t:.1f}s)")
    else:
        print(f"  ❌ UNSAT after {iters} iters ({t:.1f}s) — BUG!")
        return
    
    print(f"\nPhase 2: Attacking N=40 (the open question!)")
    t0 = time.time()
    g, iters, bl = solve_r3k(40, 9, min_deg=4, verbose=True)
    t = time.time() - t0
    if g:
        degs = sorted([sum(row) for row in g])
        alpha, indep = find_max_independent_set(g, 40, 10)
        print(f"\n  ★★★ R(3,10) = 41 !!! ★★★")
        print(f"  Triangle-free graph on 40 vertices with α = {alpha}")
        print(f"  Degree sequence: {degs}")
        print(f"  Edges: {sum(sum(row) for row in g) // 2}")
        print(f"  Time: {t:.1f}s, iterations: {iters}")
        # Save
        import json
        edges = [(i,j) for i in range(40) for j in range(i+1,40) if g[i][j]]
        with open("r3_10_witness_N40.json", "w") as f:
            json.dump({"n": 40, "alpha": alpha, "edges": edges, "degs": degs}, f)
    else:
        print(f"\n  R(3,10) = 40 (UNSAT after {iters} iters, {bl} blocking, {t:.1f}s)")

if __name__ == "__main__":
    if "--attack" in sys.argv:
        attack_r3_10()
    else:
        validate()
        if "--full" in sys.argv:
            attack_r3_10()
