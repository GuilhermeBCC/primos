from collections import defaultdict
from fractions import Fraction
from itertools import combinations, permutations

from analise_classes_suporte_t5_linear import (
    canonical_mask,
    eval_mask_on_signs,
    fmt_frac,
    signs_for_edge_pattern,
)
from validacao_expansao_caracteres_t5_linear import PAIRS, character_coefficients, mobius_edge_coefficients
from validacao_kovacikova_parametros_paley import solve_linear, t5_value


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73]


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


def edge_pattern_counts_fast(p):
    table = pair_bit_table(p)
    counts = defaultdict(int)
    for verts in combinations(range(p), 5):
        mask = 0
        for bit, (i, j) in enumerate(PAIRS):
            if table[verts[i]][verts[j]]:
                mask |= 1 << bit
        counts[mask] += 1
    return counts


def basis(row):
    p = row["p"]
    vertical = Fraction(p * (p - 1) * row["T5"], 512)
    return [1, p, p**2, p**3, p**4, p**5, vertical]


def fit_coeffs(rows, values, train_size=7):
    coeffs = solve_linear([basis(r) for r in rows[:train_size]], values[:train_size])
    if coeffs is None:
        return None, None
    residuals = []
    for row, value in zip(rows, values):
        pred = sum(c * x for c, x in zip(coeffs, basis(row)))
        residuals.append(value - pred)
    return coeffs, residuals


def main():
    char_coeffs = character_coefficients(mobius_edge_coefficients())
    groups = defaultdict(list)
    for mask, coeff in enumerate(char_coeffs):
        if coeff:
            groups[canonical_mask(mask)].append((mask, coeff))

    rows = []
    class_values = {canon: [] for canon in groups}
    for p in PRIMES:
        pattern_counts = edge_pattern_counts_fast(p)
        row = {"p": p, "T5": t5_value(p)}
        rows.append(row)
        for canon, terms in groups.items():
            subtotal = Fraction(0)
            for edge_pattern, count in pattern_counts.items():
                signs = signs_for_edge_pattern(edge_pattern)
                subtotal += count * sum(coeff * eval_mask_on_signs(mask, signs) for mask, coeff in terms)
            class_values[canon].append(subtotal)

    print("[VALIDACAO]")
    print("hipotese: as 31 classes de suporte de T5_linear se separam em classes zero, polinomiais e verticais")
    print("arquivo_teorico: teorias/classificacao_classes_suporte_t5_linear_v1_beta.md")
    print("arquivo_teste: validacoes/classificacao_classes_suporte_t5_linear.py")
    print("entrada: 31 classes de suporte, primos p=13..73")
    print("nivel_rigor: R1")
    print("criterio_sucesso: ajuste em base [1,p,...,p^5,p(p-1)T5/512] deve verificar fora da amostra")
    print()
    print("basis: 1,p,p^2,p^3,p^4,p^5,vertical=p(p-1)T5/512")
    print("primos:", PRIMES)
    print()

    summary = defaultdict(int)
    failures = []
    for canon in sorted(groups, key=lambda m: (m.bit_count(), m)):
        values = class_values[canon]
        if all(v == 0 for v in values):
            cls = "zero"
            coeffs = [Fraction(0)] * 7
            residuals = [Fraction(0)] * len(values)
        else:
            coeffs, residuals = fit_coeffs(rows, values)
            if coeffs is None:
                cls = "inconsistente"
                residuals = [Fraction(1)]
            elif any(r != 0 for r in residuals):
                cls = "residual"
            elif coeffs[-1] == 0:
                cls = "polinomial"
            else:
                cls = "vertical"
        summary[cls] += 1
        if cls in {"inconsistente", "residual"}:
            failures.append((canon, cls, [fmt_frac(r) for r in residuals]))
        vertical_coeff = coeffs[-1] if coeffs is not None else None
        print(
            "canon={canon:04x} edges={edges} class={cls} vertical_coeff={vc} values={values} residuals={residuals}".format(
                canon=canon,
                edges=canon.bit_count(),
                cls=cls,
                vc=fmt_frac(vertical_coeff) if vertical_coeff is not None else "NA",
                values=[fmt_frac(v) for v in values],
                residuals=[fmt_frac(r) for r in residuals],
            )
        )

    print()
    print("resumo_classes:", dict(sorted(summary.items())))
    if failures:
        print(f"resultado_obtido: classes sem classificacao exata={failures}")
        print("status: INCONCLUSIVO")
        print("observacoes: a base testada nao classificou todas as classes.")
    else:
        print("resultado_obtido: todas as classes foram classificadas como zero, polinomiais ou verticais na base testada.")
        print("status: PROMISSOR")
        print("observacoes: R1; ha apenas um ponto fora da amostra, portanto nao promover sem ampliar escala ou derivar simbolicamente.")


if __name__ == "__main__":
    main()
