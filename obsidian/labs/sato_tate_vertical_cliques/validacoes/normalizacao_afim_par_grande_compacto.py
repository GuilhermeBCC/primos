from itertools import combinations, permutations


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


def is_broom(edge_set):
    return len(edge_set) == 4 and degseq(edge_set) == (1, 1, 1, 2, 3)


WEDGES = tuple(edge_set for edge_set in combinations(EDGES, 2) if is_wedge(edge_set))
BROOMS = tuple(edge_set for edge_set in combinations(EDGES, 4) if is_broom(edge_set))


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


def unordered_sum(p):
    return sum(compact_value(points, p) for points in combinations(range(p), 5))


def affine_ordered_sum(p):
    total = 0
    values = [x for x in range(p) if x not in (0, 1)]
    for x, y, z in permutations(values, 3):
        total += compact_value((0, 1, x, y, z), p)
    return total


def main():
    print("[VALIDACAO]")
    print("hipotese: a forma compacta do par grande normaliza por afinidade como 120*S=p(p-1)R")
    print("arquivo_teorico: teorias/normalizacao_afim_par_grande_compacto_v1_beta.md")
    print("arquivo_teste: validacoes/normalizacao_afim_par_grande_compacto.py")
    print("entrada: F(B)=K5*(sum_brooms-2*sum_wedges), primos p==1 mod4 ate 37")
    print("criterio_sucesso: 120*sum_unordered = p(p-1)*sum_affine_ordered e ambas zeram")
    print("nivel_rigor: R1")
    print()

    failures = []
    for p in PRIMES:
        su = unordered_sum(p)
        ra = affine_ordered_sum(p)
        rel = 120 * su - p * (p - 1) * ra
        ok = rel == 0 and su == 0 and ra == 0
        print(f"p={p:3d} unordered={su:6d} affine_ordered={ra:7d} rel={rel:5d} ok={ok}")
        if not ok:
            failures.append((p, su, ra, rel))

    print()
    if failures:
        print(f"resultado_obtido: falhas={failures}")
        print("status: FALHOU")
    else:
        print("resultado_obtido: normalizacao afim da forma compacta passou e a soma afim zera")
        print("status: PASSOU")
    print("observacoes: ainda falta reduzir a soma afim em x,y,z; esta auditoria fecha apenas fatores de normalizacao")


if __name__ == "__main__":
    main()
