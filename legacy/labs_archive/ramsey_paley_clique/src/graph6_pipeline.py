"""
Graph6 decoder + R(3,10) pipeline.
Uses known graph data from McKay's database.
"""

import sys, time

def decode_graph6(s):
    """Decode a graph6 string to adjacency matrix."""
    s = s.strip()
    if s.startswith('>>graph6<<'):
        s = s[10:]
    
    idx = 0
    code = ord(s[idx]) - 63
    if code < 63:
        n = code
        idx += 1
    else:
        idx += 1
        n = 0
        for _ in range(3):
            n = n * 64 + (ord(s[idx]) - 63)
            idx += 1
    
    adj = [[0]*n for _ in range(n)]
    edges = 0
    bits = []
    for c in s[idx:]:
        val = ord(c) - 63
        for bit in range(5, -1, -1):
            bits.append((val >> bit) & 1)
    
    bit_idx = 0
    for j in range(1, n):
        for i in range(j):
            if bit_idx < len(bits) and bits[bit_idx]:
                adj[i][j] = adj[j][i] = 1
                edges += 1
            bit_idx += 1
    
    return n, adj, edges


def encode_graph6(n, adj):
    """Encode adjacency matrix to graph6 string."""
    s = chr(n + 63)
    
    bits = []
    for j in range(1, n):
        for i in range(j):
            bits.append(adj[i][j])
    
    # Pad to multiple of 6
    while len(bits) % 6 != 0:
        bits.append(0)
    
    for i in range(0, len(bits), 6):
        val = 0
        for b in range(6):
            val = val * 2 + bits[i + b]
        s += chr(val + 63)
    
    return s


def compute_alpha(adj, n, target=15):
    """Compute independence number with BK."""
    best = [0]
    best_set = [[]]
    
    def bk(cl, cand):
        if len(cl) + len(cand) <= best[0]:
            return
        if not cand:
            if len(cl) > best[0]:
                best[0] = len(cl)
                best_set[0] = list(cl)
            return
        if best[0] >= target:
            return
        piv = max(cand, key=lambda u: sum(1 for w in cand if not adj[u][w]))
        br = [v for v in cand if not adj[piv][v]]
        c2 = list(cand)
        for v in br:
            nc = [u for u in c2 if u != v and not adj[v][u]]
            cl.append(v)
            bk(cl, nc)
            cl.pop()
            c2 = [u for u in c2 if u != v]
            if best[0] >= target:
                return
    
    bk([], list(range(n)))
    return best[0], best_set[0]


def check_triangle_free(adj, n):
    for i in range(n):
        for j in range(i+1, n):
            if not adj[i][j]:
                continue
            for k in range(j+1, n):
                if adj[i][k] and adj[j][k]:
                    return False
    return True


def analyze_graph6(g6_str):
    """Full analysis of a graph6 string."""
    n, adj, edges = decode_graph6(g6_str)
    degs = sorted([sum(adj[v]) for v in range(n)])
    tf = check_triangle_free(adj, n)
    alpha, alpha_set = compute_alpha(adj, n, 20)
    
    print(f"  N={n}, edges={edges}, deg=[{degs[0]}..{degs[-1]}]")
    print(f"  Triangle-free: {tf}")
    print(f"  Alpha: {alpha}")
    print(f"  Max IS: {alpha_set}")
    
    return n, adj, edges, degs, tf, alpha


# Test: manually construct Paley P_13 and encode it
def build_paley(p):
    """Build Paley graph P_p."""
    qr = set()
    for x in range(1, p):
        qr.add((x * x) % p)
    
    adj = [[0]*p for _ in range(p)]
    edges = 0
    for i in range(p):
        for j in range(i+1, p):
            if (j - i) % p in qr:
                adj[i][j] = adj[j][i] = 1
                edges += 1
    
    return adj, edges


if __name__ == "__main__":
    print("=== Graph6 Pipeline Test ===\n")
    
    # Build Paley P_13 and encode
    print("Building Paley P_13...")
    adj13, e13 = build_paley(13)
    g6_13 = encode_graph6(13, adj13)
    print(f"Graph6: {g6_13}")
    
    # Decode and verify
    print("\nDecoding and verifying...")
    analyze_graph6(g6_13)
    
    # Test round-trip
    n2, adj2, e2 = decode_graph6(g6_13)
    assert n2 == 13 and e2 == e13
    for i in range(13):
        for j in range(13):
            assert adj2[i][j] == adj13[i][j]
    print("\nRound-trip: PASS")
    
    # Also build and test R(3,6,17)
    print("\n=== Paley P_17 (R(3,6,17)) ===")
    adj17, e17 = build_paley(17)
    g6_17 = encode_graph6(17, adj17)
    print(f"Graph6: {g6_17}")
    analyze_graph6(g6_17)
    
    # Build Paley P_29 (R(3,k) witness)
    print("\n=== Paley P_29 ===")
    adj29, e29 = build_paley(29)
    g6_29 = encode_graph6(29, adj29)
    print(f"Graph6: {g6_29}")
    analyze_graph6(g6_29)
    
    # Build Paley P_37 (R(3,k) witness)  
    print("\n=== Paley P_37 ===")
    adj37, e37 = build_paley(37)
    g6_37 = encode_graph6(37, adj37)
    print(f"Graph6: {g6_37}")
    analyze_graph6(g6_37)
    
    # Build Paley P_41
    print("\n=== Paley P_41 ===")
    adj41, e41 = build_paley(41)
    g6_41 = encode_graph6(41, adj41)
    print(f"Graph6: {g6_41}")
    analyze_graph6(g6_41)
