from fractions import Fraction
from itertools import combinations
from math import isqrt


PRIMES = [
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
    197,
    229,
    233,
    241,
]


def chi(a, p):
    a %= p
    if a == 0:
        return 0
    return 1 if pow(a, (p - 1) // 2, p) == 1 else -1


def u_for_prime(p):
    for a in range(isqrt(p) + 1):
        b2 = p - a * a
        b = isqrt(b2)
        if b * b != b2:
            continue
        if a % 2 == 1 and b % 2 == 0:
            return a * a - b * b
        if b % 2 == 1 and a % 2 == 0:
            return b * b - a * a
    raise ValueError(p)


def a_v(v, p):
    return -sum(chi(x * (x - 1) * (x - v), p) for x in range(p))


def t5_value(p):
    return sum(chi(v, p) * a_v(v, p) ** 2 for v in range(p) if v not in (0, 1)) + p - 3


def edge(a, b, p):
    return a != b and chi(a - b, p) == 1


def independent_count(vertices, p, k):
    total = 0
    for subset in combinations(vertices, k):
        if all(not edge(a, b, p) for a, b in combinations(subset, 2)):
            total += 1
    return total


def edge_count_in_subset(subset, p):
    return sum(1 for a, b in combinations(subset, 2) if edge(a, b, p))


def induced_masks(vertices, p):
    n = len(vertices)
    adj = [0] * n
    nonadj = [0] * n
    for i in range(n):
        for j in range(n):
            if i == j:
                continue
            if edge(vertices[i], vertices[j], p):
                adj[i] |= 1 << j
            else:
                nonadj[i] |= 1 << j
    return adj, nonadj


def count_cliques_in_mask(mask, k, adjacency_masks):
    if k == 0:
        return 1
    if mask.bit_count() < k:
        return 0
    total = 0
    rest = mask
    while rest:
        bit = rest & -rest
        i = bit.bit_length() - 1
        rest ^= bit
        total += count_cliques_in_mask(rest & adjacency_masks[i], k - 1, adjacency_masks)
    return total


def kovacikova_counts_paley(p):
    neighbors_0 = [x for x in range(1, p) if edge(0, x, p)]
    adj_h, nonadj_h = induced_masks(neighbors_0, p)
    all_h = (1 << len(neighbors_0)) - 1

    k14_per_center = count_cliques_in_mask(all_h, 4, nonadj_h)
    k14_extra_edge_per_center = 0
    for i in range(len(neighbors_0)):
        for j in range(i + 1, len(neighbors_0)):
            if not (adj_h[i] >> j) & 1:
                continue
            allowed = all_h & ~(1 << i) & ~(1 << j) & ~adj_h[i] & ~adj_h[j]
            k14_extra_edge_per_center += count_cliques_in_mask(allowed, 2, nonadj_h)

    nonsquare = next(x for x in range(1, p) if chi(x, p) == -1)
    common_nonedge = [x for x in range(p) if x not in (0, nonsquare) and edge(0, x, p) and edge(nonsquare, x, p)]
    _, nonadj_common = induced_masks(common_nonedge, p)
    common_mask = (1 << len(common_nonedge)) - 1
    k23_per_nonedge_pair = count_cliques_in_mask(common_mask, 3, nonadj_common)
    nonedge_pairs = p * (p - 1) // 4

    return {
        "K14": p * k14_per_center,
        "K14_plus_edge": p * k14_extra_edge_per_center,
        "K23": nonedge_pairs * k23_per_nonedge_pair,
        "K14_per_center": k14_per_center,
        "K14_plus_edge_per_center": k14_extra_edge_per_center,
        "K23_per_nonedge_pair": k23_per_nonedge_pair,
    }


def basis(row):
    p = row["p"]
    u = row["u"]
    t5 = row["T5"]
    return [
        1,
        p,
        p**2,
        p**3,
        p**4,
        p**5,
        u,
        p * u,
        p**2 * u,
        t5,
        p * t5,
        p**2 * t5,
    ]


def solve_linear(a, b):
    n = len(a)
    m = len(a[0])
    mat = [[Fraction(x) for x in row] + [Fraction(y)] for row, y in zip(a, b)]
    pivot_cols = []
    r = 0
    for c in range(m):
        pivot = next((i for i in range(r, n) if mat[i][c] != 0), None)
        if pivot is None:
            continue
        mat[r], mat[pivot] = mat[pivot], mat[r]
        scale = mat[r][c]
        mat[r] = [x / scale for x in mat[r]]
        for i in range(n):
            if i != r and mat[i][c] != 0:
                factor = mat[i][c]
                mat[i] = [x - factor * y for x, y in zip(mat[i], mat[r])]
        pivot_cols.append(c)
        r += 1
        if r == n:
            break
    for row in mat:
        if all(row[c] == 0 for c in range(m)) and row[-1] != 0:
            return None
    coeffs = [Fraction(0) for _ in range(m)]
    for i, c in enumerate(pivot_cols):
        coeffs[c] = mat[i][-1]
    return coeffs


def fit_and_verify(rows, target, train_size=12):
    train = rows[:train_size]
    coeffs = solve_linear([basis(r) for r in train], [r[target] for r in train])
    if coeffs is None:
        return None, None
    residuals = []
    for row in rows:
        pred = sum(c * x for c, x in zip(coeffs, basis(row)))
        residuals.append(Fraction(row[target]) - pred)
    return coeffs, residuals


def fmt_frac(x):
    if x.denominator == 1:
        return str(x.numerator)
    return f"{x.numerator}/{x.denominator}"


def main():
    print("[VALIDACAO]")
    print("hipotese: os tres parametros livres de Kovacikova em ordem 5, especializados a Paley, podem envolver p,u,T5")
    print("arquivo_teorico: referencias/FICHAMENTO_KOVACIKOVA_2018_INDUCED_SUBGRAPHS_SRG.md")
    print("arquivo_teste: validacoes/validacao_kovacikova_parametros_paley.py")
    print("entrada: primos p == 1 mod 4 fixos de 13 a 241")
    print("nivel_rigor: R1")
    print("criterio_sucesso: ajuste racional em base pequena p^0..p^5, u*p^0..p^2, T5*p^0..p^2 deve zerar tambem fora da amostra")
    print()

    rows = []
    for p in PRIMES:
        counts = kovacikova_counts_paley(p)
        row = {"p": p, "u": u_for_prime(p), "T5": t5_value(p), **counts}
        rows.append(row)
        print(
            "p={p:3d} u={u:5d} T5={T5:7d} K14={K14:10d} K14e={K14_plus_edge:10d} K23={K23:10d}".format(
                **row
            )
        )

    print()
    targets = ["K14", "K14_plus_edge", "K23"]
    labels = [
        "1",
        "p",
        "p^2",
        "p^3",
        "p^4",
        "p^5",
        "u",
        "p*u",
        "p^2*u",
        "T5",
        "p*T5",
        "p^2*T5",
    ]
    failures = 0
    for target in targets:
        coeffs, residuals = fit_and_verify(rows, target)
        if coeffs is None:
            print(f"[fit {target}] status=FALHOU sistema inconsistente na amostra")
            failures += 1
            continue
        max_abs = max(abs(r) for r in residuals)
        train_ok = all(r == 0 for r in residuals[:12])
        test_ok = all(r == 0 for r in residuals[12:])
        nonzero = [(label, coeff) for label, coeff in zip(labels, coeffs) if coeff]
        print(f"[fit {target}] train_ok={train_ok} test_ok={test_ok} max_abs_residual={fmt_frac(max_abs)}")
        print("  termos_nao_zero:", "; ".join(f"{label}={fmt_frac(coeff)}" for label, coeff in nonzero))
        if not test_ok:
            failures += 1
            print("  residuais:", [fmt_frac(r) for r in residuals])

    print()
    combo_specs = [
        ("K14e_minus_6K14", lambda r: r["K14_plus_edge"] - 6 * r["K14"]),
        ("K23_plus_2K14", lambda r: r["K23"] + 2 * r["K14"]),
        ("K14e_plus_3K23", lambda r: r["K14_plus_edge"] + 3 * r["K23"]),
    ]
    combo_failures = 0
    for name, fn in combo_specs:
        values = [fn(row) for row in rows]
        coeffs = solve_linear([basis(r) for r in rows[:12]], values[:12])
        residuals = []
        for row, value in zip(rows, values):
            pred = sum(c * x for c, x in zip(coeffs, basis(row)))
            residuals.append(Fraction(value) - pred)
        test_ok = all(r == 0 for r in residuals[12:])
        max_abs = max(abs(r) for r in residuals)
        nonzero = [(label, coeff) for label, coeff in zip(labels, coeffs) if coeff]
        print(f"[combo {name}] test_ok={test_ok} max_abs_residual={fmt_frac(max_abs)}")
        print("  termos_nao_zero:", "; ".join(f"{label}={fmt_frac(coeff)}" for label, coeff in nonzero))
        if not test_ok:
            combo_failures += 1

    print()
    if failures == 0:
        print("resultado_obtido: os tres parametros individuais passaram no ajuste fora da amostra usando a base escolhida.")
        print("status: PASSOU")
        print("observacoes: R1 exploratorio; ainda pode haver overfitting ou base nao-minimal.")
    elif combo_failures == 0:
        print("resultado_obtido: parametros individuais nao passaram, mas combinacoes lineares naturais passaram fora da amostra.")
        print("status: PROMISSOR")
        print("observacoes: sinal R1 de que apenas certas coordenadas do espaco livre de Kovacikova colapsam em p,u,T5 na base testada.")
    else:
        print("resultado_obtido: algum parametro nao passou no ajuste fora da amostra.")
        print("status: INCONCLUSIVO")
        print("observacoes: a base p,u,T5 testada nao deve ser promovida.")


if __name__ == "__main__":
    main()
