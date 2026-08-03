from collections import defaultdict
from fractions import Fraction
from itertools import combinations, permutations

from validacao_expansao_caracteres_t5_linear import (
    PAIRS,
    TEST_PRIMES,
    character_coefficients,
    chi,
    degree_hist,
    edge_mask_for_vertices,
    mobius_edge_coefficients,
)
from validacao_kovacikova_parametros_paley import t5_value
from validacao_transformacao_linear_kovacikova_paley import poly_t5


def relabel_mask(mask, perm):
    pair_to_bit = {pair: bit for bit, pair in enumerate(PAIRS)}
    out = 0
    for bit, (i, j) in enumerate(PAIRS):
        if not ((mask >> bit) & 1):
            continue
        a, b = sorted((perm[i], perm[j]))
        out |= 1 << pair_to_bit[(a, b)]
    return out


def canonical_mask(mask):
    return min(relabel_mask(mask, perm) for perm in permutations(range(5)))


def signs_for_edge_pattern(edge_pattern):
    return [1 if (edge_pattern >> bit) & 1 else -1 for bit in range(len(PAIRS))]


def eval_mask_on_signs(mask, signs):
    prod = 1
    for bit in range(len(PAIRS)):
        if (mask >> bit) & 1:
            prod *= signs[bit]
    return prod


def edge_pattern_counts(p):
    counts = defaultdict(int)
    for vertices in combinations(range(p), 5):
        counts[edge_mask_for_vertices(vertices, p)] += 1
    return counts


def fmt_frac(x):
    if x.denominator == 1:
        return str(x.numerator)
    return f"{x.numerator}/{x.denominator}"


def main():
    edge_coeffs = mobius_edge_coefficients()
    char_coeffs = character_coefficients(edge_coeffs)

    groups = defaultdict(list)
    for mask, coeff in enumerate(char_coeffs):
        if coeff:
            groups[canonical_mask(mask)].append((mask, coeff))

    print("[VALIDACAO]")
    print("hipotese: os monomios de caracteres de T5_linear podem ser agrupados por grafo de suporte em 5 vertices")
    print("arquivo_teorico: teorias/classes_suporte_t5_linear_v1_beta.md")
    print("arquivo_teste: validacoes/analise_classes_suporte_t5_linear.py")
    print("entrada: 894 monomios de caracteres; 6 primos p<=53 para contribuicoes por classe")
    print("nivel_rigor: R1")
    print("criterio_sucesso: classes por suporte devem recompor a soma total e destacar quais classes carregam contribuicoes nao polinomiais")
    print()
    print(f"classes_suporte_nao_nulas: {len(groups)}")
    print("histograma_tamanho_suporte:", degree_hist([Fraction(1) if m in groups else Fraction(0) for m in range(1 << 10)]))
    print()

    class_values_by_p = {canon: [] for canon in groups}
    total_failures = []
    for p in TEST_PRIMES:
        pattern_counts = edge_pattern_counts(p)
        totals_by_class = {}
        for canon, terms in groups.items():
            subtotal = Fraction(0)
            for edge_pattern, count in pattern_counts.items():
                signs = signs_for_edge_pattern(edge_pattern)
                value_on_pattern = sum(coeff * eval_mask_on_signs(mask, signs) for mask, coeff in terms)
                subtotal += count * value_on_pattern
            totals_by_class[canon] = subtotal
            class_values_by_p[canon].append(subtotal)

        total = sum(totals_by_class.values(), Fraction(0))
        expected = poly_t5(p) + Fraction(p * (p - 1) * t5_value(p), 512)
        ok = total == expected
        print(f"p={p:3d} total_classes={fmt_frac(total)} expected_T5_linear={fmt_frac(expected)} ok={ok}")
        if not ok:
            total_failures.append((p, total, expected))

    print()
    print("classes:")
    for canon in sorted(groups, key=lambda m: (m.bit_count(), m)):
        coeff_sum = sum(coeff for _, coeff in groups[canon])
        values = class_values_by_p[canon]
        nonzero_values = any(v != 0 for v in values)
        print(
            "canon={canon:04x} edges={edges} labeled_terms={terms:3d} coeff_sum={coeff_sum} "
            "values={values} nonzero={nonzero}".format(
                canon=canon,
                edges=canon.bit_count(),
                terms=len(groups[canon]),
                coeff_sum=fmt_frac(coeff_sum),
                values=[fmt_frac(v) for v in values],
                nonzero=nonzero_values,
            )
        )

    print()
    if total_failures:
        print(f"resultado_obtido: falhas={total_failures}")
        print("status: FALHOU")
        print("observacoes: revisar agrupamento por suporte.")
    else:
        print("resultado_obtido: as classes de suporte recompoem exatamente T5_linear nos primos testados.")
        print("status: PASSOU")
        print("observacoes: R1; ainda falta identificar simbolicamente quais classes geram apenas polinomios e quais geram T5.")


if __name__ == "__main__":
    main()
