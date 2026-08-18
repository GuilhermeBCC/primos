#!/usr/bin/env python3
"""
R(3,10) SAT + FWL Incremental Solver
Uses Glucose4 via PySAT to search for a triangle-free graph on N=40 vertices.
Incorporates lex-leader row symmetry breaking and 1-WL signature tracking.
"""

import sys
import time
import json
import hashlib
from pysat.solvers import Glucose4
from pysat.formula import CNF
from pysat.card import CardEnc, EncType
from itertools import combinations

# ============================================================
# CONFIGURATION
# ============================================================
N = 40           # Number of vertices
MAX_ALPHA = 9    # Target: α(G) ≤ 9
K = MAX_ALPHA + 1  # Block independent sets of size 10
MAX_DEG = 9      # Max degree constraint
MAX_ITER = 500000

# ============================================================
# VARIABLE MAPPING
# ============================================================
def edge_var(i, j):
    """Map edge (i,j) to SAT variable (1-indexed)."""
    a, b = min(i,j), max(i,j)
    return a * N - a * (a + 1) // 2 + (b - a)

num_edge_vars = N * (N - 1) // 2

# ============================================================
# SYMMETRY BREAKING (LEX-LEADER)
# ============================================================
def add_lex_leader(formula, top_id):
    """Enforce that row i is lexicographically >= row i+1 for all i."""
    count = 0
    for i in range(N - 1):
        # Compare row i and row i+1
        # Columns to compare (excluding diagonal and mutual edge)
        cols = list(range(i)) + list(range(i+2, N))
        m = len(cols)
        
        # e[j] represents "prefixes of length j are equal"
        e = [0] * m
        for j in range(1, m):
            top_id += 1
            e[j] = top_id
            
        for j in range(m):
            v_a = edge_var(i, cols[j])
            v_b = edge_var(i+1, cols[j])
            
            # Constraint: e[j] => (v_a >= v_b)  ==>  not e[j] or not v_b or v_a
            if j == 0:
                formula.append([-v_b, v_a])
            else:
                formula.append([-e[j], -v_b, v_a])
                
            # Define e[j+1] <-> e[j] and (v_a == v_b)
            if j < m - 1:
                if j > 0:
                    formula.append([-e[j+1], e[j]])
                
                formula.append([-e[j+1], -v_a, v_b])
                formula.append([-e[j+1], -v_b, v_a])
                
                if j == 0:
                    formula.append([v_a, v_b, e[j+1]])
                    formula.append([-v_a, -v_b, e[j+1]])
                else:
                    formula.append([-e[j], v_a, v_b, e[j+1]])
                    formula.append([-e[j], -v_a, -v_b, e[j+1]])
        count += 1
    print(f"Added lex-leader constraints for {count} row pairs, top auxiliary variable is: {top_id}")
    return top_id

# ============================================================
# WEISFEILER-LEHMAN COLORING (1-WL Graph Signature)
# ============================================================
def weisfeiler_lehman(adj):
    """Compute 1-WL graph signature to track unique isomorphism classes."""
    n = len(adj)
    colors = [sum(adj[u]) for u in range(n)]
    
    for _ in range(n):
        new_colors = []
        for u in range(n):
            nbr_colors = sorted([colors[v] for v in range(n) if adj[u][v]])
            sig = f"{colors[u]}-{nbr_colors}"
            new_colors.append(hashlib.md5(sig.encode()).hexdigest())
            
        if len(set(new_colors)) == len(set(colors)):
            break
        colors = new_colors
        
    sorted_colors = sorted(colors)
    return hashlib.sha256("".join(sorted_colors).encode()).hexdigest()

# ============================================================
# BUILD BASE FORMULA
# ============================================================
def build_base_formula():
    formula = CNF()
    
    # 1. Triangle-free
    tri_count = 0
    for i in range(N):
        for j in range(i+1, N):
            for k in range(j+1, N):
                formula.append([-edge_var(i,j), -edge_var(i,k), -edge_var(j,k)])
                tri_count += 1
    print(f"Triangle-free clauses: {tri_count}")
    
    # 2. Max degree <= MAX_DEG
    top_id = num_edge_vars
    deg_count = 0
    for v in range(N):
        edges = [edge_var(v, u) for u in range(N) if u != v]
        cnf_card = CardEnc.atmost(lits=edges, bound=MAX_DEG, 
                                   top_id=top_id, encoding=EncType.seqcounter)
        for clause in cnf_card.clauses:
            formula.append(clause)
            deg_count += 1
        top_id = cnf_card.nv
    print(f"Max-degree clauses: {deg_count}")
    
    # 3. Min degree >= 4
    min_deg_count = 0
    for v in range(N):
        edges = [edge_var(v, u) for u in range(N) if u != v]
        cnf_min = CardEnc.atleast(lits=edges, bound=4,
                                    top_id=top_id, encoding=EncType.seqcounter)
        for clause in cnf_min.clauses:
            formula.append(clause)
            min_deg_count += 1
        top_id = cnf_min.nv
    print(f"Min-degree(4) clauses: {min_deg_count}")
    
    # 4. Lex-leader row symmetry breaking
    top_id = add_lex_leader(formula, top_id)
    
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
            return
        if not candidates:
            if len(clique) > best[0]:
                best[0] = len(clique)
                best_set[0] = list(clique)
            return
        if best[0] >= target:
            return
        
        pivot = max(candidates, key=lambda u: sum(1 for w in candidates if adj[u][w] == 0))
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

def model_to_adj(model, n):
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

# ============================================================
# MAIN
# ============================================================
def main():
    print("=" * 60)
    print(f"  R(3,10) SAT + FWL SOLVER: N={N}, α ≤ {MAX_ALPHA}")
    print("=" * 60)
    
    formula, top_id = build_base_formula()
    print(f"Base formula: {formula.nv} variables, {len(formula.clauses)} clauses")
    
    solver = Glucose4(bootstrap_with=formula.clauses)
    
    seen_signatures = set()
    iteration = 0
    blocking_clauses = 0
    
    while iteration < MAX_ITER:
        iteration += 1
        t_start = time.time()
        result = solver.solve()
        t_solve = time.time() - t_start
        
        if not result:
            print(f"\nUNSAT after {iteration} iterations. R(3,10) = 40.")
            break
            
        model = solver.get_model()
        adj, edge_count = model_to_adj(model, N)
        
        # 1-WL signature check
        sig = weisfeiler_lehman(adj)
        is_new = sig not in seen_signatures
        seen_signatures.add(sig)
        
        alpha, indep_set = compute_alpha(adj, N, target=K)
        degs = sorted([sum(adj[v]) for v in range(N)])
        
        if iteration <= 20 or iteration % 100 == 0 or alpha <= MAX_ALPHA:
            print(f"Iter {iteration:5d}: SAT ({t_solve:.3f}s) | edges={edge_count} | "
                  f"deg=[{degs[0]}..{degs[-1]}] | α={alpha} | WL_new={is_new} | "
                  f"WL_classes={len(seen_signatures)} | blocking={blocking_clauses}")
                  
        if alpha <= MAX_ALPHA:
            print(f"\n★★★ SOLUTION FOUND! ★★★")
            print(f"Triangle-free graph on {N} vertices with α = {alpha} (R(3,10) = 41)")
            print(f"Edge count: {edge_count}")
            print(f"Degree sequence: {degs}")
            
            # Save graph
            res = {"N": N, "alpha": alpha, "edges": [(i,j) for i in range(N) for j in range(i+1,N) if adj[i][j]]}
            with open(f"r3_10_fwl_solution_N{N}.json", "w") as f:
                json.dump(res, f, indent=2)
            break
            
        # Block the independent set
        clause = []
        for a, b in combinations(indep_set, 2):
            clause.append(edge_var(a, b))
        solver.add_clause(clause)
        blocking_clauses += 1
        
    solver.delete()

if __name__ == "__main__":
    main()
