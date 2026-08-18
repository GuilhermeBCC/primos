from itertools import combinations, permutations
from collections import Counter, defaultdict


PRIMES = [13, 17, 29, 37]
VERTICES = tuple(range(5))
EDGES = tuple(combinations(VERTICES, 2))
XYZ_PERMS = tuple(permutations((2, 3, 4)))

FACTOR_BY_EDGE = {
    (0, 2): "x",
    (0, 3): "y",
    (0, 4): "z",
    (1, 2): "1-x",
    (1, 3): "1-y",
    (1, 4): "1-z",
    (2, 3): "x-y",
    (2, 4): "x-z",
    (3, 4): "y-z",
}

FACTORS = ("x", "y", "z", "1-x", "1-y", "1-z", "x-y", "x-z", "y-z")
FACTOR_INDEX = {name: i for i, name in enumerate(FACTORS)}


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


def support_from_edge_set(edge_set):
    support = []
    for edge in edge_set:
        if edge == (0, 1):
            continue
        support.append(FACTOR_BY_EDGE[edge])
    return tuple(sorted(support, key=FACTOR_INDEX.get))


def build_affine_expansion():
    terms = Counter()
    full = frozenset(EDGES)
    for broom in BROOMS:
        support_edges = full.symmetric_difference(frozenset(broom))
        terms[support_from_edge_set(support_edges)] += 1
    for wedge in WEDGES:
        support_edges = full.symmetric_difference(frozenset(wedge))
        terms[support_from_edge_set(support_edges)] -= 2
    return Counter({support: coeff for support, coeff in terms.items() if coeff})


EXPANSION = build_affine_expansion()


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


def factor_value(name, x, y, z):
    values = {
        "x": x,
        "y": y,
        "z": z,
        "1-x": 1 - x,
        "1-y": 1 - y,
        "1-z": 1 - z,
        "x-y": x - y,
        "x-z": x - z,
        "y-z": y - z,
    }
    return values[name]


def expansion_value(x, y, z, p):
    total = 0
    for support, coeff in EXPANSION.items():
        prod = 1
        for name in support:
            prod *= factor_value(name, x, y, z)
        total += coeff * chi(prod, p)
    return total


def affine_ordered_sum_from_expansion(p):
    total = 0
    values = [x for x in range(p) if x not in (0, 1)]
    for x, y, z in permutations(values, 3):
        total += expansion_value(x, y, z, p)
    return total


def rename_factor(name, mapping):
    replacements = {
        "x": mapping["x"],
        "y": mapping["y"],
        "z": mapping["z"],
        "1-x": "1-" + mapping["x"],
        "1-y": "1-" + mapping["y"],
        "1-z": "1-" + mapping["z"],
        "x-y": "-".join(sorted((mapping["x"], mapping["y"]))),
        "x-z": "-".join(sorted((mapping["x"], mapping["z"]))),
        "y-z": "-".join(sorted((mapping["y"], mapping["z"]))),
    }
    return replacements[name]


def canonical_support_under_s3(support):
    best = None
    for perm in permutations(("x", "y", "z")):
        mapping = {"x": perm[0], "y": perm[1], "z": perm[2]}
        renamed = tuple(sorted((rename_factor(name, mapping) for name in support), key=FACTOR_INDEX.get))
        if best is None or renamed < best:
            best = renamed
    return best


def group_by_s3():
    grouped = defaultdict(list)
    for support, coeff in EXPANSION.items():
        grouped[canonical_support_under_s3(support)].append((support, coeff))
    return grouped


def main():
    grouped = group_by_s3()
    degree_counts = Counter(len(support) for support in EXPANSION)
    coefficient_counts = Counter(EXPANSION.values())

    print("[VALIDACAO]")
    print("hipotese: F(0,1,x,y,z) admite expansao compacta por suportes de fatores lineares afins")
    print("arquivo_teorico: teorias/expansao_afim_par_grande_compacto_v1_beta.md")
    print("arquivo_teste: validacoes/expansao_afim_par_grande_compacto.py")
    print("entrada: F=K5*(sum_brooms-2*sum_wedges), fatores x,y,z,1-x,1-y,1-z,x-y,x-z,y-z")
    print("criterio_sucesso: expansao por suportes deve igualar avaliacao direta e soma afim deve zerar")
    print("nivel_rigor: R1")
    print()
    print(f"brooms={len(BROOMS)} wedges={len(WEDGES)}")
    print(f"suportes_nao_nulos={len(EXPANSION)}")
    print(f"classes_s3={len(grouped)}")
    print(f"graus={dict(sorted(degree_counts.items()))}")
    print(f"coeficientes={dict(sorted(coefficient_counts.items()))}")
    print()

    print("classes_s3_resumo:")
    for i, (canon, members) in enumerate(sorted(grouped.items()), 1):
        coeff_sum = sum(coeff for _, coeff in members)
        member_degrees = sorted(set(len(support) for support, _ in members))
        coeffs = sorted(Counter(coeff for _, coeff in members).items())
        print(
            f"C{i:02d}: tamanho={len(members):2d} graus={member_degrees} "
            f"soma_coef={coeff_sum:3d} coef_hist={coeffs} rep={' '.join(canon)}"
        )
    print()

    failures = []
    for p in PRIMES:
        mismatch = None
        values = [x for x in range(p) if x not in (0, 1)]
        for x, y, z in permutations(values, 3):
            direct = compact_value((0, 1, x, y, z), p)
            expanded = expansion_value(x, y, z, p)
            if direct != expanded:
                mismatch = (x, y, z, direct, expanded)
                break
        affine_sum = affine_ordered_sum_from_expansion(p)
        ok = mismatch is None and affine_sum == 0
        print(f"p={p:3d} match={mismatch is None} affine_sum={affine_sum:6d} ok={ok}")
        if not ok:
            failures.append((p, mismatch, affine_sum))

    print()
    if failures:
        print(f"resultado_obtido: falhas={failures}")
        print("status: FALHOU")
    else:
        print("resultado_obtido: expansao afim validada e soma afim zerou nas escalas testadas")
        print("status: PASSOU")
    print("observacoes: esta expansao ainda nao fornece parametrizacao projetiva; ela reduz o alvo a suportes afins")


if __name__ == "__main__":
    main()
