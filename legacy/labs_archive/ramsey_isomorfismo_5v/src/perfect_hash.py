import itertools

PAIRS = []
for i in range(5):
    for j in range(i+1, 5):
        PAIRS.append((i, j))

# Mapeamento do descritor para seu número primo associado
DESC_TO_PRIME = {
    (0, 0, 0, 0, 3): 2,
    (0, 0, 1, 0, 2): 3,
    (0, 0, 2, 0, 1): 5,
    (0, 0, 3, 0, 0): 7,
    (0, 1, 1, 0, 1): 11,
    (0, 1, 1, 1, 2): 13,
    (0, 1, 2, 0, 0): 17,
    (0, 1, 2, 1, 1): 19,
    (0, 1, 3, 1, 0): 23,
    (0, 2, 2, 1, 0): 29,
    (0, 2, 2, 2, 1): 31,
    (0, 2, 3, 2, 0): 37,
    (0, 3, 3, 3, 0): 41,
    (1, 1, 1, 0, 3): 43,
    (1, 1, 2, 0, 2): 47,
    (1, 1, 3, 0, 1): 53,
    (1, 1, 4, 0, 0): 59,
    (1, 2, 2, 0, 1): 61,
    (1, 2, 2, 1, 2): 67,
    (1, 2, 3, 0, 0): 71,
    (1, 2, 3, 1, 1): 73,
    (1, 2, 4, 1, 0): 79,
    (1, 3, 3, 1, 0): 83,
    (1, 3, 3, 2, 1): 89,
    (1, 3, 4, 2, 0): 97,
    (1, 4, 4, 3, 0): 101
}

def get_graph_edges(val):
    return [PAIRS[i] for i in range(10) if (val >> i) & 1]

def get_edge_invariants(edges):
    degrees = [0] * 5
    for u, v in edges:
        degrees[u] += 1
        degrees[v] += 1
        
    adj = [[0]*5 for _ in range(5)]
    for u, v in edges:
        adj[u][v] = 1
        adj[v][u] = 1
        
    edge_descriptors = []
    for u, v in PAIRS:
        c = adj[u][v]
        d1, d2 = sorted([degrees[u], degrees[v]])
        n11 = 0
        n00 = 0
        for w in range(5):
            if w == u or w == v:
                continue
            if adj[u][w] == 1 and adj[v][w] == 1:
                n11 += 1
            elif adj[u][w] == 0 and adj[v][w] == 0:
                n00 += 1
        edge_descriptors.append((c, d1, d2, n11, n00))
    return edge_descriptors

def calculate_perfect_hash(edges):
    descs = get_edge_invariants(edges)
    product = 1
    for d in descs:
        product *= DESC_TO_PRIME[d]
    return product

if __name__ == '__main__':
    # Lista dos 34 inteiros canônicos (LSAM)
    canonical_vals = [
        0, 1, 3, 7, 15, 19, 20, 21, 23, 28, 29, 31, 54, 55, 58, 59, 62, 63,
        126, 127, 183, 184, 185, 187, 191, 207, 220, 221, 223, 254, 255, 495, 511, 1023
    ]
    
    hash_map = {}
    print("Mapeando os 34 grafos para seus Hashes de Primos e confirmando unicidade:")
    print("-" * 75)
    for idx, val in enumerate(canonical_vals):
        edges = get_graph_edges(val)
        h = calculate_perfect_hash(edges)
        print(f"LSAM Index {idx+1:2d} | Decimal Canônico: {val:4d} | Hash: {h}")
        
        if h in hash_map:
            print(f"ERRO: Colisão encontrada para o hash {h} (Decimais {hash_map[h]} e {val})")
        hash_map[h] = val
        
    if len(hash_map) == 34:
        print("\n[SUCESSO] Hash perfeito verificado. Todos os 34 grafos possuem assinaturas únicas em O(1)!")
