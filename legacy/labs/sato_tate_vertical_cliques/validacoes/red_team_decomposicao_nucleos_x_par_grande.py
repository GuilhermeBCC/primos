from collections import defaultdict

from parametrizacao_uv_par_grande_compacto import (
    UV_EXPANSION,
    outer_value,
    valid_uv_pairs,
    valid_x_for_uv,
    x_kernel_value,
)


PRIMES_EXTENDED = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]

ZERO_KERNELS = {
    ("1-ux",),
    ("1-vx",),
    ("1-x",),
    ("1-ux", "1-vx"),
    ("1-x", "1-ux"),
    ("1-x", "1-vx"),
}

EXCEPTIONAL_KERNEL = ("1-x", "1-ux", "1-vx")


def kernel_label(x_support):
    return "*".join(x_support) if x_support else "1"


def kernel_rows():
    grouped = defaultdict(list)
    for (outer_support, x_support), coeff in UV_EXPANSION.items():
        grouped[x_support].append((outer_support, coeff))
    return sorted(grouped.items(), key=lambda item: (len(item[0]), item[0]))


def kernel_contribution(p, x_support, terms):
    total = 0
    for u, v in valid_uv_pairs(p):
        outer_sum = sum(coeff * outer_value(outer_support, u, v, p) for outer_support, coeff in terms)
        if outer_sum == 0:
            continue
        for x in valid_x_for_uv(p, u, v):
            total += outer_sum * x_kernel_value(x_support, x, u, v, p)
    return total


def audit_prime(p, rows):
    values = {}
    for x_support, terms in rows:
        values[x_support] = kernel_contribution(p, x_support, terms)

    residual_kernels = [
        x_support
        for x_support, _ in rows
        if x_support not in ZERO_KERNELS and x_support != EXCEPTIONAL_KERNEL
    ]
    residual_values = [values[x_support] for x_support in residual_kernels]
    common = residual_values[0] if residual_values else 0

    zero_ok = all(values[x_support] == 0 for x_support in ZERO_KERNELS)
    residual_equal_ok = all(value == common for value in residual_values)
    exceptional_ok = values[EXCEPTIONAL_KERNEL] == -8 * common
    total = sum(values.values())
    total_ok = total == 0

    bad_zero = [kernel_label(x_support) for x_support in ZERO_KERNELS if values[x_support] != 0]
    bad_residual = [
        (kernel_label(x_support), values[x_support])
        for x_support in residual_kernels
        if values[x_support] != common
    ]

    return {
        "p": p,
        "common": common,
        "exceptional": values[EXCEPTIONAL_KERNEL],
        "total": total,
        "zero_ok": zero_ok,
        "residual_equal_ok": residual_equal_ok,
        "exceptional_ok": exceptional_ok,
        "total_ok": total_ok,
        "bad_zero": bad_zero,
        "bad_residual": bad_residual,
    }


def main():
    rows = kernel_rows()
    print("[VALIDACAO]")
    print("hipotese: a decomposicao dos nucleos x do par grande satisfaz 6 zero + 8A - 8A em escala maior")
    print("arquivo_teorico: teorias/red_team_decomposicao_nucleos_x_par_grande_v1_beta.md")
    print("arquivo_teste: validacoes/red_team_decomposicao_nucleos_x_par_grande.py")
    print("entrada: 15 nucleos x, primos p==1 mod4 ate 149")
    print("criterio_sucesso: 6 nucleos zero, 8 nucleos iguais a A(p), excepcional=-8A(p), total=0")
    print("nivel_rigor: R2 beta se passar; ainda nao e prova formal")
    print()

    failures = []
    for p in PRIMES_EXTENDED:
        result = audit_prime(p, rows)
        ok = (
            result["zero_ok"]
            and result["residual_equal_ok"]
            and result["exceptional_ok"]
            and result["total_ok"]
        )
        print(
            f"p={p:3d} A={result['common']:7d} exceptional={result['exceptional']:8d} "
            f"total={result['total']:4d} zero_ok={result['zero_ok']} "
            f"residual_equal_ok={result['residual_equal_ok']} "
            f"exceptional_ok={result['exceptional_ok']} ok={ok}"
        )
        if not ok:
            failures.append(result)
            print(f"  bad_zero={result['bad_zero']}")
            print(f"  bad_residual={result['bad_residual'][:8]}")
    print()

    if failures:
        compact = [
            (
                item["p"],
                item["zero_ok"],
                item["residual_equal_ok"],
                item["exceptional_ok"],
                item["total_ok"],
            )
            for item in failures
        ]
        print(f"resultado_obtido: falhas={compact}")
        print("status: FALHOU")
    else:
        print("resultado_obtido: padrao 6 zero + 8A - 8A passou em todos os primos testados")
        print("status: PASSOU_COMO_RED_TEAM")
    print("observacoes: teste amplia escala, mas ainda exige prova formal dos tres tipos de nucleo")


if __name__ == "__main__":
    main()
