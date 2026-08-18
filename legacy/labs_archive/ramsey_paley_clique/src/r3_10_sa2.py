"""
R(3,10) Construction via Aggressive Simulated Annealing
Edge-swap moves maintaining triangle-free property.
"""

import random, time, sys, json
from itertools import combinations

class TriangleFreeGraph:
    def __init__(self, n, max_deg=9):
        self.n = n
        self.max_deg = max_deg
        self.adj = [[False]*n for _ in range(n)]
        self.deg = [0]*n
        self.edges = set()
    
    def add_edge(self, u, v):
        if not self.adj[u][v]:
            self.adj[u][v] = self.adj[v][u] = True
            self.deg[u] += 1
            self.deg[v] += 1
            self.edges.add((min(u,v), max(u,v)))
    
    def remove_edge(self, u, v):
        if self.adj[u][v]:
            self.adj[u][v] = self.adj[v][u] = False
            self.deg[u] -= 1
            self.deg[v] -= 1
            self.edges.discard((min(u,v), max(u,v)))
    
    def has_triangle(self, u, v):
        """Check if adding edge (u,v) would create a triangle."""
        for w in range(self.n):
            if self.adj[u][w] and self.adj[v][w]:
                return True
        return False
    
    def common_neighbors(self, u, v):
        return [w for w in range(self.n) if self.adj[u][w] and self.adj[v][w]]
    
    def non_edges(self, v):
        """Non-neighbors of v."""
        return [u for u in range(self.n) if u != v and not self.adj[v][u]]
    
    def neighbors(self, v):
        return [u for u in range(self.n) if self.adj[v][u]]
    
    def copy_adj(self):
        return [row[:] for row in self.adj]

def compute_alpha(adj, n, target=10):
    """Fast alpha computation with early exit."""
    best = [0]
    def bk(cl, cand):
        if len(cl) + len(cand) <= best[0]: return
        if not cand:
            if len(cl) > best[0]: best[0] = len(cl)
            return
        if best[0] >= target: return
        piv = max(cand, key=lambda u: sum(1 for w in cand if not adj[u][w]))
        br = [v for v in cand if not adj[piv][v]]
        cl2 = list(cand)
        for v in br:
            nc = [u for u in cl2 if u != v and not adj[v][u]]
            cl.append(v); bk(cl, nc); cl.pop()
            cl2 = [u for u in cl2 if u != v]
            if best[0] >= target: return
    bk([], list(range(n)))
    return best[0]

def find_max_is(adj, n, alpha, max_sets=500):
    """Find all maximum independent sets."""
    results = []
    def bk(cl, cand):
        if len(results) >= max_sets: return
        if len(cl) + len(cand) < alpha: return
        if len(cl) == alpha:
            results.append(tuple(sorted(cl)))
            return
        if not cand: return
        piv = max(cand, key=lambda u: sum(1 for w in cand if not adj[u][w]))
        br = [v for v in cand if not adj[piv][v]]
        cl2 = list(cand)
        for v in br:
            if len(results) >= max_sets: return
            nc = [u for u in cl2 if u != v and not adj[v][u]]
            cl.append(v); bk(cl, nc); cl.pop()
            cl2 = [u for u in cl2 if u != v]
    bk([], list(range(n)))
    return results


def sa_construct(n, max_alpha=9, max_iter=500000, seed=42):
    """Simulated annealing with aggressive edge swaps."""
    random.seed(seed)
    G = TriangleFreeGraph(n, max_alpha)
    
    # Initialize with near-regular triangle-free graph
    # Use random greedy construction
    pairs = [(i,j) for i in range(n) for j in range(i+1,n)]
    random.shuffle(pairs)
    for u, v in pairs:
        if G.deg[u] < max_alpha and G.deg[v] < max_alpha:
            if not G.has_triangle(u, v):
                G.add_edge(u, v)
    
    alpha = compute_alpha(G.adj, n, max_alpha + 1)
    best_alpha = alpha
    best_adj = G.copy_adj()
    
    degs = sorted(G.deg)
    print(f"Init: e={len(G.edges)} d=[{degs[0]}..{degs[-1]}] a={alpha}")
    sys.stdout.flush()
    
    no_improve = 0
    
    for it in range(max_iter):
        T = max(0.005, 1.5 * (1 - it/max_iter))
        
        if alpha <= max_alpha:
            degs = sorted(G.deg)
            print(f"\n*** FOUND! It {it}: e={len(G.edges)} d=[{degs[0]}..{degs[-1]}] a={alpha}")
            return G.adj, alpha
        
        # Strategy: target a max IS and try to add an edge within it
        max_is_list = find_max_is(G.adj, n, alpha, max_sets=20)
        
        if not max_is_list:
            # Fallback: random edge swap
            if G.edges:
                e = random.choice(list(G.edges))
                G.remove_edge(e[0], e[1])
                new_alpha = compute_alpha(G.adj, n, max_alpha + 1)
                if new_alpha <= alpha:
                    alpha = new_alpha
                else:
                    G.add_edge(e[0], e[1])
            continue
        
        moved = False
        target_is = random.choice(max_is_list)
        
        # Strategy 1: Add edge within the target IS (destroys it)
        is_pairs = list(combinations(target_is, 2))
        random.shuffle(is_pairs)
        
        for u, v in is_pairs:
            if G.adj[u][v]:
                continue
            if G.deg[u] >= max_alpha or G.deg[v] >= max_alpha:
                # Need to remove an edge first
                if G.deg[u] >= max_alpha:
                    nbrs = G.neighbors(u)
                    random.shuffle(nbrs)
                    for w in nbrs:
                        if w == v: continue
                        # Try: remove (u,w), add (u,v)
                        G.remove_edge(u, w)
                        if G.deg[v] < max_alpha and not G.has_triangle(u, v):
                            G.add_edge(u, v)
                            new_alpha = compute_alpha(G.adj, n, max_alpha + 1)
                            delta = new_alpha - alpha
                            if delta <= 0 or random.random() < pow(2.718, -delta/T):
                                alpha = new_alpha
                                moved = True
                                break
                            else:
                                G.remove_edge(u, v)
                                G.add_edge(u, w)
                        else:
                            G.add_edge(u, w)
                    if moved: break
                continue
            
            # Can add directly
            if not G.has_triangle(u, v):
                G.add_edge(u, v)
                new_alpha = compute_alpha(G.adj, n, max_alpha + 1)
                delta = new_alpha - alpha
                if delta <= 0 or random.random() < pow(2.718, -delta/T):
                    alpha = new_alpha
                    moved = True
                else:
                    G.remove_edge(u, v)
                break
        
        if not moved:
            # Strategy 2: Edge swap - remove random edge, add edge in IS
            if G.edges and random.random() < 0.3:
                e = random.choice(list(G.edges))
                G.remove_edge(e[0], e[1])
                
                # Try adding edge within some IS
                for u, v in is_pairs[:5]:
                    if G.adj[u][v] or G.deg[u] >= max_alpha or G.deg[v] >= max_alpha:
                        continue
                    if not G.has_triangle(u, v):
                        G.add_edge(u, v)
                        new_alpha = compute_alpha(G.adj, n, max_alpha + 1)
                        delta = new_alpha - alpha
                        if delta <= 0 or random.random() < pow(2.718, -delta/T):
                            alpha = new_alpha
                            moved = True
                        else:
                            G.remove_edge(u, v)
                        break
                
                if not moved:
                    G.add_edge(e[0], e[1])
        
        if alpha < best_alpha:
            best_alpha = alpha
            best_adj = G.copy_adj()
            no_improve = 0
        else:
            no_improve += 1
        
        # Restart if stuck
        if no_improve > 20000:
            print(f"  Restart at it {it}")
            sys.stdout.flush()
            no_improve = 0
            random.seed(seed + it)
            G = TriangleFreeGraph(n, max_alpha)
            pairs = [(i,j) for i in range(n) for j in range(i+1,n)]
            random.shuffle(pairs)
            for u, v in pairs:
                if G.deg[u] < max_alpha and G.deg[v] < max_alpha:
                    if not G.has_triangle(u, v):
                        G.add_edge(u, v)
            alpha = compute_alpha(G.adj, n, max_alpha + 1)
        
        if it % 10000 == 0:
            degs = sorted(G.deg)
            print(f"  It {it}: e={len(G.edges)} d=[{degs[0]}..{degs[-1]}] "
                  f"a={alpha} best={best_alpha} T={T:.3f}")
            sys.stdout.flush()
    
    print(f"\nBest alpha = {best_alpha}")
    return best_adj, best_alpha


def one_point_extension(adj, n, max_alpha=9):
    """Try one-point extension."""
    alpha = compute_alpha(adj, n, max_alpha + 1)
    if alpha != max_alpha:
        print(f"alpha = {alpha}, need exactly {max_alpha}")
        return None
    
    all_is = find_max_is(adj, n, alpha, max_sets=50000)
    print(f"Found {len(all_is)} max-IS of size {alpha}")
    
    # Find independent hitting set of size <= max_alpha
    uncovered = list(range(len(all_is)))
    S = []
    
    for _ in range(max_alpha):
        if not uncovered:
            break
        best_v, best_c = -1, -1
        for v in range(n):
            if v in S or any(adj[v][s] for s in S):
                continue
            c = sum(1 for i in uncovered if v in all_is[i])
            if c > best_c:
                best_c = c
                best_v = v
        if best_v == -1 or best_c == 0:
            print(f"No valid vertex found, {len(uncovered)} uncovered")
            return None
        S.append(best_v)
        uncovered = [i for i in uncovered if best_v not in all_is[i]]
        print(f"  S += {best_v}: {len(uncovered)} remaining")
    
    if uncovered:
        print(f"Hitting set incomplete: {len(uncovered)} uncovered")
        return None
    
    # Build extended graph
    new_n = n + 1
    new_adj = [[False]*new_n for _ in range(new_n)]
    for i in range(n):
        for j in range(n):
            new_adj[i][j] = adj[i][j]
    for s in S:
        new_adj[n][s] = new_adj[s][n] = True
    
    new_alpha = compute_alpha(new_adj, new_n, max_alpha + 1)
    print(f"Extended graph: alpha = {new_alpha}")
    
    if new_alpha <= max_alpha:
        return new_adj
    return None


if __name__ == "__main__":
    N = int(sys.argv[1]) if len(sys.argv) > 1 else 39
    MA = int(sys.argv[2]) if len(sys.argv) > 2 else 9
    SEED = int(sys.argv[3]) if len(sys.argv) > 3 else 42
    
    print(f"{'='*60}")
    print(f"  R(3,{MA+1}) via SA: N={N}, target a<={MA}, seed={SEED}")
    print(f"{'='*60}")
    
    t0 = time.time()
    adj, alpha = sa_construct(N, MA, max_iter=300000, seed=SEED)
    
    degs = sorted([sum(row) for row in adj])
    edges = [(i,j) for i in range(N) for j in range(i+1,N) if adj[i][j]]
    print(f"\nResult: e={len(edges)} d=[{degs[0]}..{degs[-1]}] a={alpha} ({time.time()-t0:.1f}s)")
    
    if alpha <= MA:
        print(f"R(3,{MA+1}) >= {N+1}")
        with open(f"r3_{MA+1}_N{N}_s{SEED}.json", "w") as f:
            json.dump({"n": N, "alpha": alpha, "edges": edges}, f)
        
        print(f"\nAttempting one-point extension to N={N+1}...")
        ext = one_point_extension(adj, N, MA)
        if ext:
            print(f"*** R(3,{MA+1}) >= {N+2} => R(3,{MA+1}) = {N+2} ***")
