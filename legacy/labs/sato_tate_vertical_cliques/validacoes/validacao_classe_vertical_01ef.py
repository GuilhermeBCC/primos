from collections import defaultdict
from fractions import Fraction
from itertools import combinations

from analise_classes_suporte_t5_linear import (
    canonical_mask,
    eval_mask_on_signs,
    fmt_frac,
    signs_for_edge_pattern,
)
from validacao_expansao_caracteres_t5_linear import PAIRS, character_coefficients, mobius_edge_coefficients
from validacao_kovacikova_parametros_paley import solve_linear, t5_value


CANON_VERTICAL = 0x01EF
PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89]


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


def vertical_terms():
    char_coeffs = character_coefficients(mobius_edge_coefficients())
    terms = []
    for mask, coeff in enumerate(char_coeffs):
        if coeff and canonical_mask(mask) == CANON_VERTICAL:
            terms.append((mask, coeff))
    return sorted(terms)


def missing_edges(mask):
    return [pair for bit, pair in enumerate(PAIRS) if not ((mask >> bit) & 1)]


def class_value_from_patterns(pattern_counts, terms):
    subtotal = Fraction(0)
    for edge_pattern, count in pattern_counts.items():
        signs = signs_for_edge_pattern(edge_pattern)
        subtotal += count * sum(coeff * eval_mask_on_signs(mask, signs) for mask, coeff in terms)
    return subtotal


def basis(p):
    return [1, p, p**2, p**3, p**4, p**5]


def main():
    terms = vertical_terms()
    rows = []
    values = []
    for p in PRIMES:
        pattern_counts = edge_pattern_counts_fast(p)
        value = class_value_from_patterns(pattern_counts, terms)
        vertical = Fraction(p * (p - 1) * t5_value(p), 512)
        rows.append({"p": p, "value": value, "vertical": vertical})
        values.append(value - vertical)

    coeffs = solve_linear([basis(row["p"]) for row in rows[:6]], values[:6])
    residuals = []
    for row in rows:
        poly = sum(c * x for c, x in zip(coeffs, basis(row["p"])))
        residuals.append(row["value"] - row["vertical"] - poly)

    print("[VALIDACAO]")
    print("hipotese: a classe de suporte 01ef e exatamente uma parte polinomial mais p(p-1)T5/512")
    print("arquivo_teorico: teorias/classe_vertical_01ef_v1_beta.md")
    print("arquivo_teste: validacoes/validacao_classe_vertical_01ef.py")
    print("entrada: classe canonica 01ef de T5_linear; primos p=13..89")
    print("nivel_rigor: R2 beta")
    print("criterio_sucesso: apos subtrair p(p-1)T5/512, a classe ajusta um polinomio em p e verifica fora da amostra")
    print()

    print(f"canon={CANON_VERTICAL:04x}")
    print(f"arestas_do_suporte={CANON_VERTICAL.bit_count()}")
    print(f"termos_rotulados={len(terms)}")
    print(f"soma_coeficientes={fmt_frac(sum(coeff for _, coeff in terms))}")
    print("interpretacao: suporte K5 menos duas arestas disjuntas; ha 15 matchings rotulados de tamanho 2")
    print("termos:")
    for mask, coeff in terms:
        print(f"  mask={mask:04x} coeff={fmt_frac(coeff)} missing_edges={missing_edges(mask)}")
    print()

    print("polinomio_para_classe_menos_vertical:")
    for degree, coeff in enumerate(coeffs):
        print(f"  p^{degree}: {fmt_frac(coeff)}")
    print()

    failures = []
    for row, residual in zip(rows, residuals):
        p = row["p"]
        poly = sum(c * x for c, x in zip(coeffs, basis(p)))
        expected = poly + row["vertical"]
        ok = row["value"] == expected
        print(
            "p={p:3d} classe={classe} vertical={vertical} poly={poly} residual={residual} ok={ok}".format(
                p=p,
                classe=fmt_frac(row["value"]),
                vertical=fmt_frac(row["vertical"]),
                poly=fmt_frac(poly),
                residual=fmt_frac(residual),
                ok=ok,
            )
        )
        if not ok:
            failures.append((p, row["value"], expected, residual))

    print()
    if failures:
        print(f"resultado_obtido: falhas={[(p, fmt_frac(v), fmt_frac(e), fmt_frac(r)) for p, v, e, r in failures]}")
        print("status: FALHOU")
        print("observacoes: revisar a classificacao da classe 01ef ou a base polinomial.")
    else:
        print("resultado_obtido: classe 01ef = polinomio_em_p + p(p-1)T5/512 para todos os primos testados.")
        print("status: PASSOU")
        print("observacoes: R2 beta; isto ainda e ajuste computacional, nao prova simbolica da soma de caracteres.")


if __name__ == "__main__":
    main()
