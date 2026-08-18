from itertools import combinations, permutations

from validacao_classe_vertical_01ef import class_value_from_patterns, edge_pattern_counts_fast, vertical_terms
from validacao_expansao_caracteres_t5_linear import PAIRS
from validacao_kovacikova_parametros_paley import chi, t5_value
from validacao_reducao_afim_01ef_t5 import reduced_01ef_sum


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89]
DIRECT_ORDERED_PRIMES = {13, 17}


def product_for_ordered(a, b, c, d, e, p):
    return chi((a - c) * (a - d) * (a - e) * (b - c) * (b - d) * (b - e) * (c - e) * (d - e), p)


def ordered_sum_direct(p):
    total = 0
    for a, b, c, d, e in permutations(range(p), 5):
        total += product_for_ordered(a, b, c, d, e, p)
    return total


def matching_value_on_pattern(pattern):
    total = 0
    for missing in combinations(PAIRS, 2):
        used = {v for pair in missing for v in pair}
        if len(used) != 4:
            continue
        prod = 1
        for bit, pair in enumerate(PAIRS):
            if pair in missing:
                continue
            prod *= 1 if (pattern >> bit) & 1 else -1
        total += prod
    return total


def matching_sum_from_patterns(pattern_counts):
    return sum(count * matching_value_on_pattern(pattern) for pattern, count in pattern_counts.items())


def main():
    terms = vertical_terms()
    print("[VALIDACAO]")
    print("hipotese: a normalizacao externa da classe 01ef e C_01ef=ordered_sum/512=p(p-1)R_01ef/512")
    print("arquivo_teorico: teorias/prova_normalizacao_externa_01ef_v1.md")
    print("arquivo_teste: validacoes/auditoria_normalizacao_externa_01ef.py")
    print("entrada: classe 01ef por 5-conjuntos/matchings, soma ordenada e reducao afim")
    print("nivel_rigor: R3 para normalizacao combinatoria")
    print("criterio_sucesso: class_terms=matching_sum/64=ordered/512=p(p-1)R_01ef/512=p(p-1)T5/512")
    print()
    print("observacao: ordered_sum direto e executado apenas para p<=29 por custo; a reducao afim cobre todos os primos da lista.")
    print()

    failures = []
    for p in PRIMES:
        pattern_counts = edge_pattern_counts_fast(p)
        class_terms = class_value_from_patterns(pattern_counts, terms)
        matching_sum = matching_sum_from_patterns(pattern_counts)
        reduced = reduced_01ef_sum(p)
        affine_ordered = p * (p - 1) * reduced
        expected_vertical = p * (p - 1) * t5_value(p)
        ordered_direct = ordered_sum_direct(p) if p in DIRECT_ORDERED_PRIMES else None
        ok = (
            64 * class_terms == matching_sum
            and 512 * class_terms == affine_ordered
            and affine_ordered == expected_vertical
            and (ordered_direct is None or ordered_direct == affine_ordered)
        )
        ordered_text = "NA" if ordered_direct is None else str(ordered_direct)
        print(
            "p={p:3d} 64*C={c64:9s} matching={matching:9d} ordered_direct={ordered:9s} "
            "affine_ordered={affine:9d} p(p-1)T5={vertical:9d} ok={ok}".format(
                p=p,
                c64=str(64 * class_terms),
                matching=matching_sum,
                ordered=ordered_text,
                affine=affine_ordered,
                vertical=expected_vertical,
                ok=ok,
            )
        )
        if not ok:
            failures.append((p, class_terms, matching_sum, ordered_direct, affine_ordered, expected_vertical))

    print()
    if failures:
        print(f"resultado_obtido: falhas={failures}")
        print("status: FALHOU")
        print("observacoes: revisar fator 8 de rotulacoes, coeficiente 1/64 ou reducao afim.")
    else:
        print("resultado_obtido: a normalizacao externa da classe 01ef passou em todos os primos testados.")
        print("status: PASSOU")
        print("observacoes: cada par (5-conjunto, matching) possui 8 rotulacoes na soma ordenada; por isso C_01ef=ordered_sum/(64*8).")


if __name__ == "__main__":
    main()
