from collections import Counter


PRIMES_1_MOD_4 = [
    5,
    13,
    17,
    29,
    37,
    41,
    53,
    61,
    73,
    89,
    97,
    101,
    109,
    113,
    137,
    149,
    157,
    173,
    181,
    193,
]


def legendre(a, p):
    a %= p
    if a == 0:
        return 0
    return 1 if pow(a, (p - 1) // 2, p) == 1 else -1


def gamma_vertices(p):
    return [x for x in range(p) if x not in (0, 1) and legendre(x, p) == 1 and legendre(x - 1, p) == 1]


def adjacent(a, b, p):
    return a != b and legendre(a - b, p) == 1


def gamma_adjacency(gamma, p):
    n = len(gamma)
    adj = [[False] * n for _ in range(n)]
    for i in range(n):
        for j in range(i + 1, n):
            is_edge = adjacent(gamma[i], gamma[j], p)
            adj[i][j] = is_edge
            adj[j][i] = is_edge
    return adj


def analyze_gamma(p):
    gamma = gamma_vertices(p)
    adj = gamma_adjacency(gamma, p)
    n = len(gamma)
    degrees = [sum(row) for row in adj]
    degree_counts = Counter(degrees)
    regular = len(degree_counts) <= 1

    edge_common = []
    nonedge_common = []
    for i in range(n):
        for j in range(i + 1, n):
            common = sum(1 for k in range(n) if adj[i][k] and adj[j][k])
            if adj[i][j]:
                edge_common.append(common)
            else:
                nonedge_common.append(common)

    edge_counts = Counter(edge_common)
    nonedge_counts = Counter(nonedge_common)
    srg = regular and len(edge_counts) <= 1 and len(nonedge_counts) <= 1
    edges = sum(degrees) // 2
    triangles = 0
    for i in range(n):
        for j in range(i + 1, n):
            if not adj[i][j]:
                continue
            for k in range(j + 1, n):
                if adj[i][k] and adj[j][k]:
                    triangles += 1
    return {
        "p": p,
        "gamma_size": n,
        "edges": edges,
        "triangles": triangles,
        "degree_counts": dict(sorted(degree_counts.items())),
        "edge_common_counts": dict(sorted(edge_counts.items())),
        "nonedge_common_counts": dict(sorted(nonedge_counts.items())),
        "regular": regular,
        "srg": srg,
    }


def main():
    print("[VALIDACAO]")
    print("hipotese: Gamma=N(0) cap N(1) poderia ser fortemente regular em Paley P_p")
    print("arquivo_teorico: teorias/tabela_camadas_srg_eps_brouwer_lab_v1_beta.md")
    print("arquivo_teste: validacoes/red_team_gamma_srg.py")
    print("entrada: primos p == 1 mod 4 fixos ate 193")
    print("resultado_esperado: se a rota subconstituinte-SRG for direta, Gamma deve ser SRG de modo persistente")
    print("nivel_rigor: R1")
    print()

    failures = []
    regular_failures = []
    for p in PRIMES_1_MOD_4:
        item = analyze_gamma(p)
        if not item["regular"]:
            regular_failures.append(p)
        if not item["srg"]:
            failures.append(p)
        print(
            "p={p:3d} |Gamma|={gamma_size:3d} edges={edges:4d} tri={triangles:4d} "
            "regular={regular} srg={srg} deg={degree_counts} edge_common={edge_common_counts} nonedge_common={nonedge_common_counts}".format(
                **item
            )
        )

    tested = len(PRIMES_1_MOD_4)
    srg_count = tested - len(failures)
    print()
    print(f"primos_testados: {tested}")
    print(f"gammas_srg: {srg_count}")
    print(f"falhas_srg: {failures}")
    print(f"falhas_regularidade: {regular_failures}")
    if failures:
        print("resultado_obtido: Gamma nao e fortemente regular de modo persistente; ha falhas ja em primos pequenos.")
        print("status: PASSOU")
        print("observacoes: o red team refuta a rota direta 'Gamma e SRG, logo c3(Gamma) vem de subconstituinte SRG'.")
    else:
        print("resultado_obtido: todos os Gammas testados foram SRG.")
        print("status: INCONCLUSIVO")
        print("observacoes: seria necessario ampliar escala e derivar parametros.")


if __name__ == "__main__":
    main()
