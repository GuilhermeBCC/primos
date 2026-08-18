from collections import defaultdict
from fractions import Fraction
from itertools import combinations

from analise_classes_suporte_t5_linear import canonical_mask, eval_mask_on_signs, fmt_frac, signs_for_edge_pattern
from validacao_cancelamentos_residuais_paley import PAIRS_TO_TEST, chi, pair_lookup
from validacao_expansao_caracteres_t5_linear import PAIRS
from red_team_cancelamentos_residuais_t5_linear import build_groups


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89]


def pair_bit_table(p):
    table = [[0] * p for _ in range(p)]
    for a in range(p):
        for b in range(a + 1, p):
            if chi(a - b, p) == 1:
                table[a][b] = 1
                table[b][a] = 1
    return table


def edge_pattern_for_vertices(vertices, table):
    mask = 0
    for bit, (i, j) in enumerate(PAIRS):
        if table[vertices[i]][vertices[j]]:
            mask |= 1 << bit
    return mask


def canonical_type_counts(p):
    table = pair_bit_table(p)
    pattern_counts = defaultdict(int)
    for vertices in combinations(range(p), 5):
        pattern_counts[edge_pattern_for_vertices(vertices, table)] += 1
    counts = defaultdict(int)
    for pattern, count in pattern_counts.items():
        counts[canonical_mask(pattern)] += count
    return counts


def residual_coefficients_by_type(groups, pair):
    lookup = pair_lookup(groups, *pair)
    coeffs = {}
    for pattern in range(1 << 10):
        canon = canonical_mask(pattern)
        value = lookup[pattern]
        previous = coeffs.get(canon)
        if previous is None:
            coeffs[canon] = value
        elif previous != value:
            raise AssertionError((pair, canon, previous, value))
    return {canon: coeff for canon, coeff in coeffs.items() if coeff}


def main():
    groups = build_groups()
    print("[VALIDACAO]")
    print("hipotese: os cancelamentos residuais de T5_linear sao identidades lineares entre tipos induzidos de 5 vertices em Paley")
    print("arquivo_teorico: teorias/identidade_linear_tipos_residuais_paley_v1_beta.md")
    print("arquivo_teste: validacoes/identidade_linear_tipos_residuais_paley.py")
    print("entrada: tipos canonicos de 5 vertices; primos p=13..89")
    print("nivel_rigor: R1")
    print("criterio_sucesso: cada combinacao linear por tipos deve somar zero nos primos testados")
    print()

    coeff_tables = {pair: residual_coefficients_by_type(groups, pair) for pair in PAIRS_TO_TEST}
    for pair, coeffs in coeff_tables.items():
        print(f"pair=({pair[0]:04x},{pair[1]:04x}) tipos_com_coeficiente={len(coeffs)}")
        for canon in sorted(coeffs, key=lambda x: (x.bit_count(), x)):
            print(f"  canon={canon:04x} edges={canon.bit_count()} coeff={fmt_frac(coeffs[canon])}")
        print()

    failures = []
    for p in PRIMES:
        counts = canonical_type_counts(p)
        line = [f"p={p:3d}"]
        for pair, coeffs in coeff_tables.items():
            total = sum(Fraction(counts.get(canon, 0)) * coeff for canon, coeff in coeffs.items())
            line.append(f"L_{pair[0]:04x}_{pair[1]:04x}={fmt_frac(total)}")
            if total != 0:
                failures.append((p, pair, total))
        print(" ".join(line))

    print()
    if failures:
        print(f"resultado_obtido: falhas={[(p, tuple(hex(x) for x in pair), fmt_frac(total)) for p, pair, total in failures]}")
        print("status: FALHOU")
        print("observacoes: a identidade linear por tipos nao explica todos os cancelamentos.")
    else:
        print("resultado_obtido: os cancelamentos residuais foram reescritos como identidades lineares entre contagens de tipos induzidos e passaram nos primos testados.")
        print("status: PASSOU")
        print("observacoes: R1; falta derivar essas identidades a partir de propriedades de Paley/SRG/cyclotomic numbers.")


if __name__ == "__main__":
    main()
