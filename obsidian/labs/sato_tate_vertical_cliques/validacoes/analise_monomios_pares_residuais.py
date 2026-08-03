from collections import defaultdict
from fractions import Fraction
from itertools import combinations

from analise_classes_suporte_t5_linear import fmt_frac, signs_for_edge_pattern
from red_team_cancelamentos_residuais_t5_linear import PAIRS_TO_TEST, build_groups
from validacao_classe_vertical_01ef import edge_pattern_counts_fast
from validacao_expansao_caracteres_t5_linear import PAIRS


PRIMES = [13, 17, 29, 37, 41, 53]


def combined_terms(groups, pair):
    terms = defaultdict(Fraction)
    for canon in pair:
        for mask, coeff in groups[canon]:
            terms[mask] += coeff
    return {mask: coeff for mask, coeff in terms.items() if coeff}


def monomial_sums_by_mask(p, masks):
    pattern_counts = edge_pattern_counts_fast(p)
    totals = {mask: 0 for mask in masks}
    for pattern, count in pattern_counts.items():
        signs = signs_for_edge_pattern(pattern)
        for mask in masks:
            prod = 1
            for bit in range(len(PAIRS)):
                if (mask >> bit) & 1:
                    prod *= signs[bit]
            totals[mask] += count * prod
    return totals


def edge_list(mask):
    return [pair for bit, pair in enumerate(PAIRS) if (mask >> bit) & 1]


def main():
    groups = build_groups()
    print("[VALIDACAO]")
    print("hipotese: os pares residuais podem cancelar porque seus monomios de caracteres tem somas Paley individualmente nulas ou combinacoes pequenas")
    print("arquivo_teorico: teorias/analise_pares_residuais_character_sums_v1_beta.md")
    print("arquivo_teste: validacoes/analise_monomios_pares_residuais.py")
    print("entrada: pares residuais (00b7,03ff) e (00bb,00ff), primos p=13..53")
    print("nivel_rigor: R1")
    print("criterio_sucesso: identificar se o cancelamento ocorre termo a termo, por suporte, ou apenas por combinacao")
    print()

    for pair in PAIRS_TO_TEST:
        terms = combined_terms(groups, pair)
        print(f"pair=({pair[0]:04x},{pair[1]:04x}) termos_combinados={len(terms)}")
        degree_hist = defaultdict(int)
        for mask in terms:
            degree_hist[mask.bit_count()] += 1
        print("  graus:", dict(sorted(degree_hist.items())))
        for mask, coeff in sorted(terms.items(), key=lambda item: (item[0].bit_count(), item[0])):
            print(f"  mask={mask:04x} degree={mask.bit_count()} coeff={fmt_frac(coeff)} edges={edge_list(mask)}")
        print()

        nonzero_by_prime = {}
        combo_failures = []
        individually_zero_all = set(terms)
        for p in PRIMES:
            sums = monomial_sums_by_mask(p, terms)
            combo = sum(terms[mask] * sums[mask] for mask in terms)
            nonzero = [mask for mask, total in sums.items() if total != 0]
            nonzero_by_prime[p] = nonzero
            individually_zero_all &= {mask for mask, total in sums.items() if total == 0}
            if combo != 0:
                combo_failures.append((p, combo))
            print(
                "  p={p:3d} combo={combo} nonzero_monomial_sums={nz}/{total}".format(
                    p=p,
                    combo=fmt_frac(combo),
                    nz=len(nonzero),
                    total=len(terms),
                )
            )

        print(f"  monomios_individualmente_zero_em_todos_os_primos={len(individually_zero_all)}/{len(terms)}")
        if individually_zero_all:
            print("  zeros_todos:", [f"{mask:04x}" for mask in sorted(individually_zero_all)])
        if combo_failures:
            print("  status: FALHOU combo_failures=", [(p, fmt_frac(v)) for p, v in combo_failures])
        else:
            print("  status: PASSOU_COMO_COMBINACAO")
        print()


if __name__ == "__main__":
    main()
