def havel_hakimi(deg_seq):
    n = len(deg_seq)
    vertices = [[deg_seq[i], i] for i in range(n)]
    edges = []
    
    for _ in range(n):
        vertices.sort(key=lambda x: x[0], reverse=True)
        if vertices[0][0] == 0:
            break
            
        deg, u = vertices[0]
        vertices[0][0] = 0
        
        for i in range(1, deg + 1):
            vertices[i][0] -= 1
            v = vertices[i][1]
            edges.append((min(u, v), max(u, v)))
            
    edges.sort()
    return edges

def get_isomorphic_representatives():
    all_seqs = [
        (0, 0, 0, 0, 0), (1, 1, 0, 0, 0), (1, 1, 1, 1, 0), (2, 1, 1, 0, 0),
        (2, 1, 1, 1, 1), (2, 2, 1, 1, 0), (2, 2, 2, 0, 0), (2, 2, 2, 1, 1),
        (2, 2, 2, 2, 0), (2, 2, 2, 2, 2), (3, 1, 1, 1, 0), (3, 2, 1, 1, 1),
        (3, 2, 2, 1, 0), (3, 2, 2, 2, 1), (3, 3, 2, 1, 1), (3, 3, 2, 2, 0),
        (3, 3, 2, 2, 2), (3, 3, 3, 2, 1), (3, 3, 3, 3, 0), (3, 3, 3, 3, 2),
        (4, 1, 1, 1, 1), (4, 2, 2, 1, 1), (4, 2, 2, 2, 2), (4, 3, 2, 2, 1),
        (4, 3, 3, 2, 2), (4, 3, 3, 3, 1), (4, 3, 3, 3, 3), (4, 4, 2, 2, 2),
        (4, 4, 3, 3, 2), (4, 4, 4, 3, 3), (4, 4, 4, 4, 4)
    ]
    
    generated_graphs = []
    for seq in all_seqs:
        # Havel-Hakimi para (2, 2, 2, 1, 1) dá K3 U K2
        # Havel-Hakimi para (3, 2, 2, 2, 1) dá K3 + cauda de tamanho 2
        # Havel-Hakimi para (3, 3, 2, 2, 2) dá o complemento de P_5
        g1 = havel_hakimi(list(seq))
        generated_graphs.append((seq, g1))
        
        # Adicionar segundas realizações para as 3 sequências duplicadas
        if seq == (2, 2, 2, 1, 1):
            g2 = [(0, 1), (0, 2), (1, 3), (2, 4)]  # P_5
            generated_graphs.append((seq, g2))
        elif seq == (3, 2, 2, 2, 1):
            g2 = [(0, 1), (0, 2), (0, 3), (1, 4), (2, 4)]  # C_4 + cauda
        elif seq == (3, 3, 2, 2, 2):
            g2 = [(0, 3), (0, 4), (1, 3), (1, 4), (2, 3), (2, 4)]  # K_2,3
            
    return generated_graphs

if __name__ == '__main__':
    graphs = get_isomorphic_representatives()
    print(f"Total de grafos gerados diretamente: {len(graphs)}")
    for idx, (seq, g) in enumerate(graphs):
        print(f"Grafo {idx+1:2d} | Seq: {seq} | Arestas: {g}")
