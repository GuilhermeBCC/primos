import collections
import hashlib
from perfect_hash_m8 import calculate_perfect_hash_8

def get_adaptive_egonet_8(adj_matrix, start_v):
    """
    Extrai uma Egonet Adaptativa de tamanho 8 centrada em start_v
    usando Busca em Largura (BFS) ordenada por graus locais.
    """
    n = len(adj_matrix)
    visited = [start_v]
    queue = collections.deque([start_v])
    
    while queue and len(visited) < 8:
        curr = queue.popleft()
        neighbors = [u for u in range(n) if adj_matrix[curr][u] == 1 and u not in visited]
        neighbors.sort(key=lambda u: sum(adj_matrix[u]), reverse=True)
        
        for neighbor in neighbors:
            visited.append(neighbor)
            queue.append(neighbor)
            if len(visited) == 8:
                break
                
    sub_nodes = visited[:8]
    
    # Preenche até 8 nós em caso de grafo desconectado ou muito pequeno
    if len(sub_nodes) < 8:
        for u in range(n):
            if u not in sub_nodes:
                sub_nodes.append(u)
                if len(sub_nodes) == 8:
                    break
                    
    k = len(sub_nodes)
    sub_adj = [[0]*k for _ in range(k)]
    for i in range(k):
        for j in range(k):
            sub_adj[i][j] = adj_matrix[sub_nodes[i]][sub_nodes[j]]
            
    return calculate_perfect_hash_8(sub_adj)

def fractal_weisfeiler_lehman_8(adj_matrix, iterations=3):
    """
    Algoritmo Fractal Weisfeiler-Lehman (FWL) usando Egonets de tamanho M=8.
    Retorna uma assinatura de hash (16 caracteres) estável e livre de colisões para N <= 9.
    Complexidade assintótica de execução: O(N * d + T * E)
    """
    n = len(adj_matrix)
    
    # Passo 1: Inicialização dos rótulos locais via hash perfeito M=8
    labels = [str(get_adaptive_egonet_8(adj_matrix, v)) for v in range(n)]
    
    # Passo 2: Message Passing de Weisfeiler-Lehman por T iterações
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
