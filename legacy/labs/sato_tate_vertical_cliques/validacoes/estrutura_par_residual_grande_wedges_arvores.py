from itertools import combinations


PRIMES = [13, 17, 29, 37]
VERTICES = tuple(range(5))
EDGES = tuple(combinations(VERTICES, 2))


def chi(a, p):
    a %= p
    if a == 0:
        return 0
    return 1 if pow(a, (p - 1) // 2, p) == 1 else -1


def degseq(edge_set):
    deg = [0] * 5
    for a, b in edge_set:
        deg[a] += 1
        deg[b] += 1
    return tuple(sorted(deg))


def is_wedge(edge_set):
    return len(edge_set) == 2 and degseq(edge_set) == (0, 0, 1, 1, 2)


def is_broom_tree(edge_set):
    return len(edge_set) == 4 and degseq(edge_set) == (1, 1, 1, 2, 3)


WEDGES = tuple(edge_set for edge_set in combinations(EDGES, 2) if is_wedge(edge_set))
BROOMS = tuple(edge_set for edge_set in combinations(EDGES, 4) if is_broom_tree(edge_set))


def edge_product(points, edge_set, p):
    prod = 1
    for i, j in edge_set:
        prod *= points[i] - points[j]
    return chi(prod, p)


def compact_value(points, p):
    full = edge_product(points, EDGES, p)
    broom_part = sum(full * edge_product(points, broom, p) for broom in BROOMS)
    wedge_part = sum(full * edge_product(points, wedge, p) for wedge in WEDGES)
    return broom_part - 2 * wedge_part


def direct_terms_from_structure():
    degree6 = set()
    degree8 = set()
    for broom in BROOMS:
        degree6.add(tuple(edge for edge in EDGES if edge not in broom))
    for wedge in WEDGES:
        degree8.add(tuple(edge for edge in EDGES if edge not in wedge))
    return degree6, degree8


def sum_compact(p):
    total = 0
    for points in combinations(range(p), 5):
        total += compact_value(points, p)
    return total


def main():
    print("[VALIDACAO]")
    print("hipotese: o par residual grande 00bb+00ff e K5*(soma_brooms - 2*soma_wedges)")
    print("arquivo_teorico: teorias/estrutura_par_residual_grande_wedges_arvores_v1_beta.md")
    print("arquivo_teste: validacoes/estrutura_par_residual_grande_wedges_arvores.py")
    print("entrada: 5-conjuntos de Paley; primos p==1 mod4 ate 37")
    print("criterio_sucesso: 60 brooms, 30 wedges e soma compacta zero")
    print("nivel_rigor: R1")
    print()

    degree6, degree8 = direct_terms_from_structure()
    print(f"brooms={len(BROOMS)} wedges={len(WEDGES)}")
    print(f"degree6_complementos={len(degree6)} degree8_complementos={len(degree8)}")
    print(f"degseq_broom={degseq(BROOMS[0])} degseq_wedge={degseq(WEDGES[0])}")
    print()

    failures = []
    for p in PRIMES:
        total = sum_compact(p)
        ok = total == 0
        print(f"p={p:3d} compact_sum={total:6d} residual_scaled=compact_sum/256=0? {ok}")
        if not ok:
            failures.append((p, total))

    print()
    if failures:
        print(f"resultado_obtido: falhas={failures}")
        print("status: FALHOU")
    else:
        print("resultado_obtido: a forma compacta soma zero nos primos testados")
        print("status: PASSOU_COMO_COMPRESSAO")
    print("observacoes: ainda nao e prova; o proximo alvo e parametrizar a soma compacta por razao cruzada/projetiva")


if __name__ == "__main__":
    main()
