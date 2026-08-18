from itertools import combinations, permutations
from collections import Counter, defaultdict


PRIMES = [13, 17, 29, 37]
VERTICES = tuple(range(5))
EDGES = tuple(combinations(VERTICES, 2))

AFFINE_FACTORS = ("x", "y", "z", "1-x", "1-y", "1-z", "x-y", "x-z", "y-z")
OUTER_FACTORS = ("u", "v", "1-u", "1-v", "u-v")
X_FACTORS = ("x", "1-x", "1-ux", "1-vx")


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
FACTOR_INDEX = {name: i for i, name in enumerate(AFFINE_FACTORS)}
OUTER_INDEX = {name: i for i, name in enumerate(OUTER_FACTORS)}
X_INDEX = {name: i for i, name in enumerate(X_FACTORS)}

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


def transform_factor(name):
    if name == "x":
        return 1, (), ()
    if name == "y":
        return 1, ("u",), ()
    if name == "z":
        return 1, ("v",), ()
    if name == "1-x":
        return 0, (), ("1-x",)
    if name == "1-y":
        return 0, (), ("1-ux",)
    if name == "1-z":
        return 0, (), ("1-vx",)
    if name == "x-y":
        return 1, ("1-u",), ()
    if name == "x-z":
        return 1, ("1-v",), ()
    if name == "y-z":
        return 1, ("u-v",), ()
    raise ValueError(name)


def parity_tuple(items, order):
    counts = Counter(items)
    return tuple(name for name in order if counts[name] % 2 == 1)


def build_uv_expansion():
    uv_terms = Counter()
    for support, coeff in build_affine_expansion().items():
        x_power = 0
        outer = []
        x_kernel = []
        for name in support:
            xp, outer_part, x_part = transform_factor(name)
            x_power += xp
            outer.extend(outer_part)
            x_kernel.extend(x_part)
        if x_power % 2 == 1:
            x_kernel.append("x")
        outer_support = parity_tuple(outer, OUTER_FACTORS)
        x_support = parity_tuple(x_kernel, X_FACTORS)
        uv_terms[(outer_support, x_support)] += coeff
    return Counter({key: coeff for key, coeff in uv_terms.items() if coeff})


UV_EXPANSION = build_uv_expansion()


def affine_factor_value(name, x, y, z):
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


def affine_expansion_value(x, y, z, p):
    total = 0
    for support, coeff in build_affine_expansion().items():
        prod = 1
        for name in support:
            prod *= affine_factor_value(name, x, y, z)
        total += coeff * chi(prod, p)
    return total


def outer_value(support, u, v, p):
    values = {
        "u": u,
        "v": v,
        "1-u": 1 - u,
        "1-v": 1 - v,
        "u-v": u - v,
    }
    prod = 1
    for name in support:
        prod *= values[name]
    return chi(prod, p)


def x_kernel_value(support, x, u, v, p):
    values = {
        "x": x,
        "1-x": 1 - x,
        "1-ux": 1 - u * x,
        "1-vx": 1 - v * x,
    }
    prod = 1
    for name in support:
        prod *= values[name]
    return chi(prod, p)


def uv_expansion_value(x, u, v, p):
    total = 0
    for (outer_support, x_support), coeff in UV_EXPANSION.items():
        total += coeff * outer_value(outer_support, u, v, p) * x_kernel_value(x_support, x, u, v, p)
    return total


def valid_uv_pairs(p):
    values = [a for a in range(p) if a not in (0, 1)]
    for u, v in permutations(values, 2):
        yield u, v


def valid_x_for_uv(p, u, v):
    forbidden = {0, 1, pow(u, -1, p), pow(v, -1, p)}
    return [x for x in range(p) if x not in forbidden]


def uv_sum(p):
    total = 0
    fiber_values = []
    for u, v in valid_uv_pairs(p):
        fiber = 0
        for x in valid_x_for_uv(p, u, v):
            fiber += uv_expansion_value(x, u, v, p)
        fiber_values.append(fiber)
        total += fiber
    return total, fiber_values


def direct_uv_sum(p):
    total = 0
    for u, v in valid_uv_pairs(p):
        for x in valid_x_for_uv(p, u, v):
            y = (x * u) % p
            z = (x * v) % p
            total += affine_expansion_value(x, y, z, p)
    return total


def main():
    kernel_groups = defaultdict(list)
    for (outer_support, x_support), coeff in UV_EXPANSION.items():
        kernel_groups[x_support].append((outer_support, coeff))

    print("[VALIDACAO]")
    print("hipotese: a mudanca u=y/x, v=z/x separa F(0,1,x,y,z) em fatores externos e nucleos em x")
    print("arquivo_teorico: teorias/parametrizacao_uv_par_grande_compacto_v1_beta.md")
    print("arquivo_teste: validacoes/parametrizacao_uv_par_grande_compacto.py")
    print("entrada: 90 suportes afins do par grande; u=y/x, v=z/x")
    print("criterio_sucesso: soma uv coincide com soma afim e zera; classificar nucleos em x")
    print("nivel_rigor: R1")
    print()
    print(f"termos_uv={len(UV_EXPANSION)}")
    print(f"nucleos_x={len(kernel_groups)}")
    print("nucleos_x_resumo:")
    for x_support, members in sorted(kernel_groups.items(), key=lambda item: (len(item[0]), item[0])):
        coeff_sum = sum(coeff for _, coeff in members)
        print(
            f"kernel={'*'.join(x_support) or '1':18s} "
            f"outer_terms={len(members):2d} soma_coef={coeff_sum:3d}"
        )
    print()

    failures = []
    for p in PRIMES:
        total, fibers = uv_sum(p)
        direct = direct_uv_sum(p)
        nonzero_fibers = sum(1 for value in fibers if value)
        max_abs_fiber = max(abs(value) for value in fibers) if fibers else 0
        ok = total == 0 and direct == total
        print(
            f"p={p:3d} uv_sum={total:6d} direct={direct:6d} "
            f"nonzero_fibers={nonzero_fibers:4d} max_abs_fiber={max_abs_fiber:4d} ok={ok}"
        )
        if not ok:
            failures.append((p, total, direct, nonzero_fibers, max_abs_fiber))
    print()

    if failures:
        print(f"resultado_obtido: falhas={failures}")
        print("status: FALHOU")
    else:
        print("resultado_obtido: parametrizacao uv validada; cancelamento ainda e global nas fibras")
        print("status: PASSOU")
    print("observacoes: fibras (u,v) nao zeram individualmente; proximo passo e reagrupar por razao cruzada/acao S3")


if __name__ == "__main__":
    main()
