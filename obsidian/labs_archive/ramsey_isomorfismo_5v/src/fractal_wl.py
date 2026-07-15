import collections
import hashlib

# 26 Descritores de aresta e primos do laboratório N=5
DESC_TO_PRIME = {
    (0, 0, 0, 0, 3): 2, (0, 0, 1, 0, 2): 3, (0, 0, 2, 0, 1): 5, (0, 0, 3, 0, 0): 7,
    (0, 1, 1, 0, 1): 11, (0, 1, 1, 1, 2): 13, (0, 1, 2, 0, 0): 17, (0, 1, 2, 1, 1): 19,
    (0, 1, 3, 1, 0): 23, (0, 2, 2, 1, 0): 29, (0, 2, 2, 2, 1): 31, (0, 2, 3, 2, 0): 37,
    (0, 3, 3, 3, 0): 41, (1, 1, 1, 0, 3): 43, (1, 1, 2, 0, 2): 47, (1, 1, 3, 0, 1): 53,
    (1, 1, 4, 0, 0): 59, (1, 2, 2, 0, 1): 61, (1, 2, 2, 1, 2): 67, (1, 2, 3, 0, 0): 71,
    (1, 2, 3, 1, 1): 73, (1, 2, 4, 1, 0): 79, (1, 3, 3, 1, 0): 83, (1, 3, 3, 2, 1): 89,
    (1, 3, 4, 2, 0): 97, (1, 4, 4, 3, 0): 101
}

def get_subgraph_perfect_hash(sub_adj):
    # sub_adj é uma matriz de adjacência de tamanho 5
    n = len(sub_adj)
    if n < 5:
        temp = [[0]*5 for _ in range(5)]
        for i in range(n):
            for j in range(n):
                temp[i][j] = sub_adj[i][j]
        sub_adj = temp
        
    degrees = [sum(row) for row in sub_adj]
    
    pairs = []
    for i in range(5):
        for j in range(i+1, 5):
            pairs.append((i, j))
            
    product = 1
    for u, v in pairs:
        c = sub_adj[u][v]
        d1, d2 = sorted([degrees[u], degrees[v]])
        n11 = 0
        n00 = 0
        for w in range(5):
            if w == u or w == v:
                continue
            if sub_adj[u][w] == 1 and sub_adj[v][w] == 1:
                n11 += 1
            elif sub_adj[u][w] == 0 and sub_adj[v][w] == 0:
                n00 += 1
        desc = (c, d1, d2, n11, n00)
        prime = DESC_TO_PRIME.get(desc, 103)
        product *= prime
        
    return product

def get_adaptive_egonet_5(adj_matrix, start_v):
    # Egonet Adaptativa de Tamanho 5 usando Busca em Largura (BFS)
    n = len(adj_matrix)
    visited = [start_v]
    queue = collections.deque([start_v])
    
    while queue and len(visited) < 5:
        curr = queue.popleft()
        neighbors = [u for u in range(n) if adj_matrix[curr][u] == 1 and u not in visited]
        
        # Ordenação canônica por graus
        neighbors.sort(key=lambda u: sum(adj_matrix[u]), reverse=True)
        
        for neighbor in neighbors:
            visited.append(neighbor)
            queue.append(neighbor)
            if len(visited) == 5:
                break
                
    sub_nodes = visited[:5]
    
    k = len(sub_nodes)
    sub_adj = [[0]*k for _ in range(k)]
    for i in range(k):
        for j in range(k):
            sub_adj[i][j] = adj_matrix[sub_nodes[i]][sub_nodes[j]]
            
    return get_subgraph_perfect_hash(sub_adj)

def fractal_weisfeiler_lehman(adj_matrix, iterations=2):
    n = len(adj_matrix)
    
    # Passo 1: Inicialização via Egonet Adaptativa de tamanho 5
    labels = [str(get_adaptive_egonet_5(adj_matrix, v)) for v in range(n)]
    
    # Passo 2: Propagação de mensagens WL
    for step in range(iterations):
        new_labels = []
        for v in range(n):
            neighbor_labels = [labels[u] for u in range(n) if adj_matrix[v][u] == 1]
            neighbor_labels.sort()
            combined = f"{labels[v]}|" + ",".join(neighbor_labels)
            h = hashlib.sha256(combined.encode()).hexdigest()[:16]
            new_labels.append(h)
        labels = new_labels
        
    labels.sort()
    graph_signature = hashlib.sha256(",".join(labels).encode()).hexdigest()[:16]
    return graph_signature
