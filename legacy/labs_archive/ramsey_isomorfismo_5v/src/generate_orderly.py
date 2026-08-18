import itertools

def is_canonical(adj_matrix):
    n = len(adj_matrix)
    
    def to_string(matrix):
        return "".join(str(matrix[i][j]) for i in range(n) for j in range(i + 1, n))
        
    original = to_string(adj_matrix)
    for perm in itertools.permutations(range(n)):
        temp = [[0]*n for _ in range(n)]
        for i in range(n):
            for j in range(n):
                temp[perm[i]][perm[j]] = adj_matrix[i][j]
        if to_string(temp) < original:
            return False
    return True

def generate_graphs_directly(max_vertices=5):
    current_level = [ [[0]] ]
    
    for n in range(2, max_vertices + 1):
        next_level = []
        for prev_adj in current_level:
            num_subsets = 1 << (n - 1)
            for subset_bits in range(num_subsets):
                new_adj = [[0]*n for _ in range(n)]
                for i in range(n-1):
                    for j in range(n-1):
                        new_adj[i][j] = prev_adj[i][j]
                
                for i in range(n-1):
                    if (subset_bits >> i) & 1:
                        new_adj[i][n-1] = 1
                        new_adj[n-1][i] = 1
                
                if is_canonical(new_adj):
                    next_level.append(new_adj)
                    
        current_level = next_level
        print(f"Vértices N = {n}: {len(current_level)} grafos canônicos gerados.")
        
    return current_level

if __name__ == '__main__':
    graphs = generate_graphs_directly(5)
    print(f"\nTotal final de grafos de 5 vértices: {len(graphs)}")
    for idx, adj in enumerate(graphs):
        edges = []
        for i in range(5):
            for j in range(i+1, 5):
                if adj[i][j] == 1:
                    edges.append((i, j))
        print(f"Grafo {idx+1:2d} (Arestas: {len(edges)}): {edges}")
