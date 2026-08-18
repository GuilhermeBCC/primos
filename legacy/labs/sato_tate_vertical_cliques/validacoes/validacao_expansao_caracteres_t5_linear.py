from fractions import Fraction
from itertools import combinations

from validacao_kovacikova_parametros_paley import t5_value
from validacao_transformacao_linear_kovacikova_paley import poly_t5


TEST_PRIMES = [13, 17, 29, 37, 41, 53]
PAIRS = list(combinations(range(5), 2))


def chi(a, p):
    a %= p
    if a == 0:
        return 0
    return 1 if pow(a, (p - 1) // 2, p) == 1 else -1


def type_weight(edge_mask):
    degrees = [0] * 5
    edge_count = 0
    triangles = 0
    adj = [[False] * 5 for _ in range(5)]
    for bit, (i, j) in enumerate(PAIRS):
        if (edge_mask >> bit) & 1:
            degrees[i] += 1
            degrees[j] += 1
            edge_count += 1
            adj[i][j] = True
            adj[j][i] = True

    for i, j, k in combinations(range(5), 3):
        if adj[i][j] and adj[i][k] and adj[j][k]:
            triangles += 1

    signature = tuple(sorted(degrees))
    if edge_count == 4 and signature == (1, 1, 1, 1, 4):
        return 2
    if edge_count == 5 and signature == (1, 1, 2, 2, 4):
        return 1
    if edge_count == 6 and signature == (2, 2, 2, 3, 3) and triangles == 0:
        return 4
    return 0


def mobius_edge_coefficients():
    coeffs = [Fraction(type_weight(mask)) for mask in range(1 << len(PAIRS))]
    for bit in range(len(PAIRS)):
        step = 1 << bit
        for mask in range(1 << len(PAIRS)):
            if mask & step:
                coeffs[mask] -= coeffs[mask ^ step]
    return coeffs


def character_coefficients(edge_coeffs):
    char_coeffs = [Fraction(0) for _ in edge_coeffs]
    for edge_mask, coeff in enumerate(edge_coeffs):
        if coeff == 0:
            continue
        denom = Fraction(1, 2 ** edge_mask.bit_count())
        sub = edge_mask
        while True:
            char_coeffs[sub] += coeff * denom
            if sub == 0:
                break
            sub = (sub - 1) & edge_mask
    return char_coeffs


def edge_mask_for_vertices(vertices, p):
    mask = 0
    for bit, (i, j) in enumerate(PAIRS):
        if chi(vertices[i] - vertices[j], p) == 1:
            mask |= 1 << bit
    return mask


def eval_char_poly_from_signs(values, char_coeffs):
    total = Fraction(0)
    for mask, coeff in enumerate(char_coeffs):
        if coeff == 0:
            continue
        prod = 1
        for bit in range(len(PAIRS)):
            if (mask >> bit) & 1:
                prod *= values[bit]
        total += coeff * prod
    return total


def degree_hist(coeffs):
    hist = {}
    for mask, coeff in enumerate(coeffs):
        if coeff == 0:
            continue
        degree = mask.bit_count()
        hist[degree] = hist.get(degree, 0) + 1
    return dict(sorted(hist.items()))


def main():
    edge_coeffs = mobius_edge_coefficients()
    char_coeffs = character_coefficients(edge_coeffs)

    print("[VALIDACAO]")
    print("hipotese: o peso de T5_linear por tipo induzido pode ser expandido em caracteres quadraticos dos 10 pares")
    print("arquivo_teorico: teorias/expansao_caracteres_t5_linear_v1_beta.md")
    print("arquivo_teste: validacoes/validacao_expansao_caracteres_t5_linear.py")
    print("entrada: todos os 2^10 padroes de arestas e todos os 5-conjuntos para p<=53")
    print("nivel_rigor: R2")
    print("criterio_sucesso: soma da expansao por caracteres deve coincidir com a soma por tipos e recuperar T5 apos subtracao polinomial")
    print()
    print(f"pares_rotulados: {PAIRS}")
    print(f"termos_nao_zero_em_indicadores: {sum(1 for c in edge_coeffs if c)}")
    print(f"graus_em_indicadores: {degree_hist(edge_coeffs)}")
    print(f"termos_nao_zero_em_caracteres: {sum(1 for c in char_coeffs if c)}")
    print(f"graus_em_caracteres: {degree_hist(char_coeffs)}")
    print(f"coeficiente_constante_caracteres: {char_coeffs[0]}")
    print()

    expansion_failures = []
    for edge_mask in range(1 << len(PAIRS)):
        signs = [1 if (edge_mask >> bit) & 1 else -1 for bit in range(len(PAIRS))]
        by_chars = eval_char_poly_from_signs(signs, char_coeffs)
        by_type = type_weight(edge_mask)
        if by_chars != by_type:
            expansion_failures.append((edge_mask, by_chars, by_type))
    print(f"falhas_expansao_booleana: {len(expansion_failures)}")
    if expansion_failures:
        print(f"primeiras_falhas_expansao: {expansion_failures[:5]}")
    print()

    failures = []
    for p in TEST_PRIMES:
        sum_types = 0
        for vertices in combinations(range(p), 5):
            mask = edge_mask_for_vertices(vertices, p)
            by_type = type_weight(mask)
            sum_types += by_type

        expected_t5 = t5_value(p)
        recovered_t5 = Fraction(512) * (Fraction(sum_types) - poly_t5(p)) / (p * (p - 1))
        ok = not expansion_failures and recovered_t5 == expected_t5
        print(
            "p={p:3d} sum_types={sum_types:7d} "
            "recovered_T5={recovered_t5} T5={expected_t5:5d} ok={ok}".format(
                p=p,
                sum_types=sum_types,
                recovered_t5=recovered_t5,
                expected_t5=expected_t5,
                ok=ok,
            )
        )
        if not ok:
            failures.append((p, sum_types, recovered_t5, expected_t5))

    print()
    if failures:
        print(f"resultado_obtido: falhas={failures}")
        print("status: FALHOU")
        print("observacoes: revisar expansao multilinear ou normalizacao de P_T.")
    else:
        print("resultado_obtido: a expansao por caracteres reproduz o peso por tipo e recupera T5 nos primos testados.")
        print("status: PASSOU")
        print("observacoes: ainda falta somar simbolicamente os monomios de caracteres para provar a identidade geral.")


if __name__ == "__main__":
    main()
