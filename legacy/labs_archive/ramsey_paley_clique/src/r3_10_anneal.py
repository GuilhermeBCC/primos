"""
R(3,10) Graph Construction via Simulated Annealing
Based on the method of Exoo (1989).

Strategy:
- Start with a random triangle-free graph on N vertices
- Optimize alpha(G) by flipping edges using Metropolis criterion
- Target: triangle-free graph with alpha <= 9

Then: One-Point Extension to N=40
"""

import random
import time
import sys
import json
from itertools import combinations

def compute_alpha_with_sets(adj, n, target=10, max_sets=0):
    """
    Compute independence number. If max_sets > 0, also collect
    all maximum independent sets (up to max_sets).
    """
    best = [0]
    best_sets = []
    
    def bk(clique, candidates):
        if len(clique) + len(candidates) <= best[0]:
            return
        if not candidates:
            if len(clique) > best[0]:
                best[0] = len(clique)
                best_sets.clear()
                best_sets.append(tuple(sorted(clique)))
            elif len(clique) == best[0] and max_sets > 0:
                s = tuple(sorted(clique))
                if len(best_sets) < max_sets and s not in best_sets:
                    best_sets.append(s)
            return
        if best[0] >= target and max_sets == 0:
            return
        
        # Pivot
        pivot = max(candidates, key=lambda u: sum(1 for w in candidates if not adj[u][w]))
        branch = [v for v in candidates if not adj[pivot][v]]
        cands = list(candidates)
        
        for v in branch:
            if best[0] >= target and max_sets == 0:
                return
            new_cand = [u for u in cands if u != v and not adj[v][u]]
            clique.append(v)
            bk(clique, new_cand)
            clique.pop()
            cands = [u for u in cands if u != v]
    
    bk([], list(range(n)))
    return best[0], best_sets


def count_triangles_with_edge(adj, n, u, v):
    """Count triangles containing edge (u,v)."""
    count = 0
    for w in range(n):
        if w != u and w != v and adj[u][w] and adj[v][w]:
            count += 1
    return count


def simulated_annealing(n, max_alpha=9, max_iter=500000, seed=42):
    """
    Find triangle-free graph on n vertices with alpha <= max_alpha
    using simulated annealing.
    """
    random.seed(seed)
    
    # Initialize: random triangle-free graph
    adj = [[False]*n for _ in range(n)]
    edges = set()
    
    # Add edges greedily, maintaining triangle-free
    vertices = list(range(n))
    random.shuffle(vertices)
    for i in range(n):
        for j in range(i+1, n):
            u, v = vertices[i], vertices[j]
            if sum(adj[u]) >= max_alpha or sum(adj[v]) >= max_alpha:
                continue
            # Check triangle
            if not any(adj[u][w] and adj[v][w] for w in range(n)):
                adj[u][v] = adj[v][u] = True
                edges.add((min(u,v), max(u,v)))
    
    # Compute initial alpha
    alpha, alpha_sets = compute_alpha_with_sets(adj, n, max_alpha + 1)
    degs = sorted([sum(adj[v]) for v in range(n)])
    e_count = len(edges)
    
    print(f"Initial: edges={e_count}, deg=[{degs[0]}..{degs[-1]}], alpha={alpha}")
    sys.stdout.flush()
    
    best_alpha = alpha
    best_adj = [row[:] for row in adj]
    T = 2.0  # Temperature
    
    for iteration in range(max_iter):
        # Temperature schedule
        T = max(0.01, 2.0 * (1 - iteration / max_iter))
        
        # Choose move: add or remove an edge
        if random.random() < 0.5 and edges:
            # Try to add a non-edge
            attempts = 0
            while attempts < 20:
                u = random.randint(0, n-1)
                v = random.randint(0, n-1)
                if u == v or adj[u][v]:
                    attempts += 1
                    continue
                if sum(adj[u]) >= max_alpha or sum(adj[v]) >= max_alpha:
                    attempts += 1
                    continue
                # Check triangle-free
                if any(adj[u][w] and adj[v][w] for w in range(n)):
                    attempts += 1
                    continue
                # Add edge
                a, b = min(u,v), max(u,v)
                adj[u][v] = adj[v][u] = True
                edges.add((a,b))
                
                new_alpha, new_sets = compute_alpha_with_sets(adj, n, max_alpha + 1)
                delta = new_alpha - alpha
                
                if delta <= 0 or random.random() < pow(2.718, -delta / T):
                    alpha = new_alpha
                    alpha_sets = new_sets
                    if alpha < best_alpha:
                        best_alpha = alpha
                        best_adj = [row[:] for row in adj]
                else:
                    adj[u][v] = adj[v][u] = False
                    edges.discard((a,b))
                break
        else:
            if not edges:
                continue
            # Try to remove an edge and add a different one
            # Remove edge from a max IS neighborhood
            if alpha_sets:
                # Target: break a max IS by adding an edge within it
                target_is = random.choice(alpha_sets)
                # Try to add edge within this IS
                pairs = list(combinations(target_is, 2))
                random.shuffle(pairs)
                for u, v in pairs:
                    if adj[u][v]:
                        continue
                    if sum(adj[u]) >= max_alpha or sum(adj[v]) >= max_alpha:
                        continue
                    if any(adj[u][w] and adj[v][w] for w in range(n)):
                        continue
                    # Add this edge
                    a, b = min(u,v), max(u,v)
                    adj[u][v] = adj[v][u] = True
                    edges.add((a,b))
                    
                    new_alpha, new_sets = compute_alpha_with_sets(adj, n, max_alpha + 1)
                    delta = new_alpha - alpha
                    
                    if delta <= 0 or random.random() < pow(2.718, -delta / T):
                        alpha = new_alpha
                        alpha_sets = new_sets
                        if alpha < best_alpha:
                            best_alpha = alpha
                            best_adj = [row[:] for row in adj]
                    else:
                        adj[u][v] = adj[v][u] = False
                        edges.discard((a,b))
                    break
            else:
                # Random edge swap
                e = random.choice(list(edges))
                adj[e[0]][e[1]] = adj[e[1]][e[0]] = False
                edges.discard(e)
                
                new_alpha, new_sets = compute_alpha_with_sets(adj, n, max_alpha + 1)
                delta = new_alpha - alpha
                
                if delta <= 0 or random.random() < pow(2.718, -delta / T):
                    alpha = new_alpha
                    alpha_sets = new_sets
                else:
                    adj[e[0]][e[1]] = adj[e[1]][e[0]] = True
                    edges.add(e)
        
        if iteration % 5000 == 0 or alpha <= max_alpha:
            degs = sorted([sum(adj[v]) for v in range(n)])
            print(f"  It {iteration}: e={len(edges)} d=[{degs[0]}..{degs[-1]}] "
                  f"a={alpha} best={best_alpha} T={T:.3f}")
            sys.stdout.flush()
            
            if alpha <= max_alpha:
                print(f"\n*** FOUND R(3,{max_alpha+1},{n}) graph! ***")
                return adj, alpha
    
    if best_alpha <= max_alpha:
        print(f"\nBest alpha = {best_alpha}")
        return best_adj, best_alpha
    
    print(f"\nFailed. Best alpha = {best_alpha}")
    return best_adj, best_alpha


def one_point_extension(adj, n, max_alpha=9):
    """
    Try to extend graph G on n vertices to n+1 vertices.
    Add vertex v with neighbors S (independent set in G).
    Need: every max IS of new graph has size <= max_alpha.
    
    Equivalent: S must "hit" every IS of size max_alpha in G.
    """
    print(f"\n=== ONE-POINT EXTENSION: {n} -> {n+1} ===")
    
    # Find ALL max independent sets of G
    alpha, all_max_is = compute_alpha_with_sets(adj, n, target=max_alpha+1, max_sets=100000)
    print(f"alpha(G) = {alpha}, found {len(all_max_is)} max IS")
    
    if alpha > max_alpha:
        print(f"G already has alpha > {max_alpha}, cannot extend!")
        return None
    
    if alpha < max_alpha:
        print(f"alpha = {alpha} < {max_alpha}, easy extension possible")
        # Any independent set S works as long as G+v is triangle-free
        # Just add an isolated vertex
        return True  # Trivial
    
    # alpha = max_alpha
    # Need: S intersects every IS of size max_alpha
    # S must be independent in G (triangle-free)
    # |S| <= max_alpha (degree constraint)
    
    print(f"Need hitting set for {len(all_max_is)} max-IS, size <= {max_alpha}")
    
    # Greedy hitting set
    uncovered = set(range(len(all_max_is)))
    S = []
    
    while uncovered:
        # Find vertex that hits most uncovered IS
        best_v = -1
        best_count = -1
        for v in range(n):
            if v in S:
                continue
            # Check independence with S
            if any(adj[v][s] for s in S):
                continue
            # Count how many uncovered IS this vertex hits
            count = sum(1 for i in uncovered if v in all_max_is[i])
            if count > best_count:
                best_count = count
                best_v = v
        
        if best_v == -1 or best_count == 0:
            print(f"  Cannot find hitting set! {len(uncovered)} IS uncovered")
            return None
        
        S.append(best_v)
        # Remove covered IS
        uncovered = {i for i in uncovered if best_v not in all_max_is[i]}
        
        print(f"  Added v={best_v}, covers {best_count}, remaining={len(uncovered)}, |S|={len(S)}")
        
        if len(S) > max_alpha:
            print(f"  Hitting set too large (>{max_alpha})!")
            return None
    
    # Verify S is independent
    for i in range(len(S)):
        for j in range(i+1, len(S)):
            if adj[S[i]][S[j]]:
                print(f"  ERROR: S is not independent! ({S[i]},{S[j]}) is edge")
                return None
    
    # Verify triangle-free after adding v with neighbors S
    # v's neighbors are S. Triangle = v, s1, s2 with adj[s1][s2]=True.
    # But S is independent, so no triangles!
    
    print(f"\n*** SUCCESS! Hitting set S = {S}, |S| = {len(S)} ***")
    print(f"  Graph on {n+1} vertices: original + vertex {n} adjacent to {S}")
    
    # Build extended graph
    new_n = n + 1
    new_adj = [[False]*new_n for _ in range(new_n)]
    for i in range(n):
        for j in range(n):
            new_adj[i][j] = adj[i][j]
    for s in S:
        new_adj[n][s] = new_adj[s][n] = True
    
    # Verify alpha
    new_alpha, _ = compute_alpha_with_sets(new_adj, new_n, max_alpha + 1)
    print(f"  alpha(G') = {new_alpha}")
    
    if new_alpha <= max_alpha:
        print(f"  *** R(3,{max_alpha+1}) >= {new_n + 1} PROVED! ***")
        return new_adj
    else:
        print(f"  Extension failed: alpha = {new_alpha} > {max_alpha}")
        return None


def main():
    N = int(sys.argv[1]) if len(sys.argv) > 1 else 39
    MAX_ALPHA = int(sys.argv[2]) if len(sys.argv) > 2 else 9
    SEED = int(sys.argv[3]) if len(sys.argv) > 3 else 42
    
    print(f"=" * 60)
    print(f"  R(3,{MAX_ALPHA+1}) CONSTRUCTION: N={N}, target alpha <= {MAX_ALPHA}")
    print(f"  Seed: {SEED}")
    print(f"=" * 60)
    
    t0 = time.time()
    adj, alpha = simulated_annealing(N, MAX_ALPHA, max_iter=200000, seed=SEED)
    t1 = time.time()
    
    degs = sorted([sum(adj[v]) for v in range(N)])
    edges = [(i,j) for i in range(N) for j in range(i+1,N) if adj[i][j]]
    
    print(f"\nResult: edges={len(edges)}, deg=[{degs[0]}..{degs[-1]}], alpha={alpha}")
    print(f"Time: {t1-t0:.1f}s")
    
    if alpha <= MAX_ALPHA:
        print(f"\n*** R(3,{MAX_ALPHA+1}) >= {N+1} CONFIRMED! ***")
        
        # Save graph
        with open(f"r3_{MAX_ALPHA+1}_witness_N{N}_seed{SEED}.json", "w") as f:
            json.dump({"n": N, "alpha": alpha, "edges": edges, "degs": degs}, f)
        
        # Try one-point extension
        result = one_point_extension(adj, N, MAX_ALPHA)
        if result is not None and result is not True:
            ext_degs = sorted([sum(result[v]) for v in range(N+1)])
            ext_edges = [(i,j) for i in range(N+1) for j in range(i+1,N+1) if result[i][j]]
            print(f"\nExtended: N={N+1}, edges={len(ext_edges)}, deg={ext_degs}")
            with open(f"r3_{MAX_ALPHA+1}_witness_N{N+1}_seed{SEED}.json", "w") as f:
                json.dump({"n": N+1, "alpha": MAX_ALPHA, "edges": ext_edges}, f)
    
    print(f"\nTotal time: {time.time()-t0:.1f}s")


if __name__ == "__main__":
    main()
