from collections import defaultdict
from fractions import Fraction
from itertools import combinations

from analise_classes_suporte_t5_linear import canonical_mask, eval_mask_on_signs, fmt_frac, signs_for_edge_pattern
from validacao_expansao_caracteres_t5_linear import PAIRS, character_coefficients, mobius_edge_coefficients


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89]
PAIRS_TO_TEST = [
    (0x00B7, 0x03FF),
    (0x00BB, 0x00FF),
]


def chi(a, p):
    a %= p
    if a == 0:
        return 0
    return 1 if pow(a, (p - 1) // 2, p) == 1 else -1


def pair_bit_table(p):
    table = [[0] * p for _ in range(p)]
    for a in range(p):
        for b in range(a + 1, p):
            if chi(a - b, p) == 1:
                table[a][b] = 1
                table[b][a] = 1
    return table


def build_groups():
    char_coeffs = character_coefficients(mobius_edge_coefficients())
    groups = defaultdict(list)
    for mask, coeff in enumerate(char_coeffs):
        if coeff:
            groups[canonical_mask(mask)].append((mask, coeff))
    return groups


def edge_pattern_for_vertices(vertices, table):
    mask = 0
    for bit, (i, j) in enumerate(PAIRS):
        if table[vertices[i]][vertices[j]]:
            mask |= 1 << bit
    return mask


def pair_lookup(groups, left, right):
    values = []
    for edge_pattern in range(1 << 10):
        signs = signs_for_edge_pattern(edge_pattern)
        left_value = sum(coeff * eval_mask_on_signs(mask, signs) for mask, coeff in groups[left])
        right_value = sum(coeff * eval_mask_on_signs(mask, signs) for mask, coeff in groups[right])
        values.append(left_value + right_value)
    return values


def main():
    groups = build_groups()
    lookups = {pair: pair_lookup(groups, *pair) for pair in PAIRS_TO_TEST}

    print("[VALIDACAO]")
    print("hipotese: os pares residuais de T5_linear cancelam sobre a distribuicao de padroes de 5-conjuntos em Paley")
    print("arquivo_teorico: teorias/cancelamentos_residuais_paley_v1_beta.md")
    print("arquivo_teste: validacoes/validacao_cancelamentos_residuais_paley.py")
    print("entrada: primos p == 1 mod 4 de 13 a 89, enumeracao exata de 5-conjuntos")
    print("nivel_rigor: R1")
    print("criterio_sucesso: soma agregada de cada par residual deve ser zero em todos os primos testados")
    print()

    failures = []
    for p in PRIMES:
        table = pair_bit_table(p)
        totals = {pair: Fraction(0) for pair in PAIRS_TO_TEST}
        nonzero_pattern_counts = {pair: 0 for pair in PAIRS_TO_TEST}
        pattern_counts = defaultdict(int)

        for vertices in combinations(range(p), 5):
            pattern = edge_pattern_for_vertices(vertices, table)
            pattern_counts[pattern] += 1

        for pattern, count in pattern_counts.items():
            for pair in PAIRS_TO_TEST:
                value = lookups[pair][pattern]
                if value:
                    nonzero_pattern_counts[pair] += 1
                    totals[pair] += count * value

        print(
            "p={p:3d} distinct_patterns={patterns:4d} "
            "sum_00b7_03ff={s1} nz_patterns_1={n1:3d} "
            "sum_00bb_00ff={s2} nz_patterns_2={n2:3d}".format(
                p=p,
                patterns=len(pattern_counts),
                s1=fmt_frac(totals[(0x00B7, 0x03FF)]),
                n1=nonzero_pattern_counts[(0x00B7, 0x03FF)],
                s2=fmt_frac(totals[(0x00BB, 0x00FF)]),
                n2=nonzero_pattern_counts[(0x00BB, 0x00FF)],
            )
        )

        for pair, total in totals.items():
            if total != 0:
                failures.append((p, pair, total))

    print()
    if failures:
        print(f"resultado_obtido: falhas={[(p, tuple(hex(x) for x in pair), fmt_frac(total)) for p, pair, total in failures]}")
        print("status: FALHOU")
        print("observacoes: cancelamento residual nao persiste na distribuicao Paley testada.")
    else:
        print("resultado_obtido: ambos os pares residuais cancelam exatamente sobre a distribuicao Paley em todos os primos testados.")
        print("status: PASSOU")
        print("observacoes: R1 exato em escala finita; o cancelamento nao e booleano universal, mas parece aritmetico-Paley.")


if __name__ == "__main__":
    main()
