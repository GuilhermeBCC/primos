from collections import Counter, defaultdict

from parametrizacao_uv_par_grande_compacto import (
    PRIMES,
    UV_EXPANSION,
    outer_value,
    valid_uv_pairs,
    valid_x_for_uv,
    x_kernel_value,
)


def kernel_contribution(p, x_support):
    terms = [
        (outer_support, coeff)
        for (outer_support, kernel), coeff in UV_EXPANSION.items()
        if kernel == x_support
    ]
    total = 0
    for u, v in valid_uv_pairs(p):
        outer_sum = sum(coeff * outer_value(outer_support, u, v, p) for outer_support, coeff in terms)
        if outer_sum == 0:
            continue
        for x in valid_x_for_uv(p, u, v):
            total += outer_sum * x_kernel_value(x_support, x, u, v, p)
    return total


def kernel_rows():
    grouped = defaultdict(list)
    for (outer_support, x_support), coeff in UV_EXPANSION.items():
        grouped[x_support].append((outer_support, coeff))
    return sorted(grouped.items(), key=lambda item: (len(item[0]), item[0]))


def kernel_label(x_support):
    return "*".join(x_support) if x_support else "1"


def main():
    rows = kernel_rows()
    print("[VALIDACAO]")
    print("hipotese: a soma uv do par grande decompoe em poucos nucleos x com cancelamentos identificaveis")
    print("arquivo_teorico: teorias/decomposicao_nucleos_x_par_grande_v1_beta.md")
    print("arquivo_teste: validacoes/decomposicao_nucleos_x_par_grande.py")
    print("entrada: 15 nucleos x da parametrizacao u=y/x, v=z/x")
    print("criterio_sucesso: classificar nucleos zero, residuais e possiveis pares cancelantes")
    print("nivel_rigor: R1")
    print()

    table = []
    for x_support, members in rows:
        values = tuple(kernel_contribution(p, x_support) for p in PRIMES)
        table.append((x_support, members, values))

    print(f"nucleos={len(table)}")
    print("totais_por_nucleo:")
    for i, (x_support, members, values) in enumerate(table, 1):
        coeff_sum = sum(coeff for _, coeff in members)
        outer_terms = len(members)
        zero_all = all(value == 0 for value in values)
        print(
            f"K{i:02d}: kernel={kernel_label(x_support):22s} "
            f"outer_terms={outer_terms:2d} soma_coef={coeff_sum:4d} "
            f"valores={values} zero_all={zero_all}"
        )
    print()

    value_groups = defaultdict(list)
    for x_support, _, values in table:
        value_groups[values].append(x_support)

    print("grupos_por_vetor_de_valores:")
    for values, supports in sorted(value_groups.items(), key=lambda item: item[0]):
        labels = [kernel_label(support) for support in supports]
        print(f"valores={values} count={len(labels)} kernels={labels}")
    print()

    pair_cancellations = []
    used = set()
    value_items = list(value_groups.items())
    for values, supports in value_items:
        if values in used:
            continue
        neg = tuple(-value for value in values)
        if neg in value_groups and values != neg:
            pair_cancellations.append((values, supports, value_groups[neg]))
            used.add(values)
            used.add(neg)

    print("pares_cancelantes_por_vetor:")
    if pair_cancellations:
        for values, left, right in pair_cancellations:
            print(
                f"valores={values} left={[kernel_label(s) for s in left]} "
                f"right={[kernel_label(s) for s in right]}"
            )
    else:
        print("nenhum par exato por vetor nos primos testados")
    print()

    totals_by_p = []
    for idx, p in enumerate(PRIMES):
        totals_by_p.append(sum(values[idx] for _, _, values in table))
    zero_kernels = sum(1 for _, _, values in table if all(value == 0 for value in values))
    nonzero_kernels = len(table) - zero_kernels
    print(f"totais_por_primo={tuple(totals_by_p)}")
    print(f"zero_kernels={zero_kernels} nonzero_kernels={nonzero_kernels}")
    if all(total == 0 for total in totals_by_p):
        print("resultado_obtido: decomposicao por nucleos recompoe soma zero; varios nucleos sao residuais")
        print("status: PASSOU_COMO_DECOMPOSICAO")
    else:
        print("resultado_obtido: decomposicao por nucleos nao recompõe soma zero")
        print("status: FALHOU")
    print("observacoes: nucleos nao nulos devem ser reagrupados por tipo Legendre/soma dupla antes de nova prova")


if __name__ == "__main__":
    main()
