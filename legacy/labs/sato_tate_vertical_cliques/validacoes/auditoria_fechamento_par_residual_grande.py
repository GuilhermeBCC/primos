from collections import defaultdict

from parametrizacao_uv_par_grande_compacto import (
    UV_EXPANSION,
    outer_value,
    valid_uv_pairs,
    valid_x_for_uv,
)


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]

ZERO_KERNELS = {
    ("1-ux",),
    ("1-vx",),
    ("1-x",),
    ("1-ux", "1-vx"),
    ("1-x", "1-ux"),
    ("1-x", "1-vx"),
}

COMMON_KERNELS = {
    ("x",),
    ("x", "1-ux"),
    ("x", "1-vx"),
    ("x", "1-x"),
    ("x", "1-ux", "1-vx"),
    ("x", "1-x", "1-ux"),
    ("x", "1-x", "1-vx"),
    ("x", "1-x", "1-ux", "1-vx"),
}

EXCEPTIONAL_KERNEL = ("1-x", "1-ux", "1-vx")


def u_invariant(p):
    for a in range(1, p):
        for b in range(0, p):
            if a % 2 == 1 and b % 2 == 0 and a * a + b * b == p:
                return a * a - b * b
    raise ValueError(p)


def kernel_label(kernel):
    return "*".join(kernel) if kernel else "1"


def grouped_terms():
    groups = defaultdict(list)
    for (outer_support, x_support), coeff in UV_EXPANSION.items():
        groups[x_support].append((outer_support, coeff))
    return dict(groups)


GROUPS = grouped_terms()
KERNELS = sorted(GROUPS, key=lambda item: (len(item), item))
FACTOR_INDEX = {"x": 0, "1-x": 1, "1-ux": 2, "1-vx": 3}
KERNEL_MASKS = {
    kernel: tuple(FACTOR_INDEX[name] for name in kernel)
    for kernel in KERNELS
}


def outer_sum(members, u, v, p):
    return sum(coeff * outer_value(outer, u, v, p) for outer, coeff in members)


def chi(a, p):
    a %= p
    if a == 0:
        return 0
    return 1 if pow(a, (p - 1) // 2, p) == 1 else -1


def kernel_value_from_chars(chars, mask):
    value = 1
    for idx in mask:
        value *= chars[idx]
    return value


def kernel_totals(p):
    totals = {kernel: 0 for kernel in KERNELS}
    for u, v in valid_uv_pairs(p):
        out_by_kernel = {
            kernel: outer_sum(GROUPS[kernel], u, v, p)
            for kernel in KERNELS
        }
        active = [kernel for kernel, out in out_by_kernel.items() if out]
        if not active:
            continue
        inner_by_kernel = {kernel: 0 for kernel in active}
        for x in valid_x_for_uv(p, u, v):
            chars = (
                chi(x, p),
                chi(1 - x, p),
                chi(1 - u * x, p),
                chi(1 - v * x, p),
            )
            for kernel in active:
                inner_by_kernel[kernel] += kernel_value_from_chars(chars, KERNEL_MASKS[kernel])
        for kernel in active:
            totals[kernel] += out_by_kernel[kernel] * inner_by_kernel[kernel]
    return totals


def expected_value(p, kernel):
    A = -6 * u_invariant(p) - 12
    if kernel in ZERO_KERNELS:
        return 0
    if kernel in COMMON_KERNELS:
        return A
    if kernel == EXCEPTIONAL_KERNEL:
        return -8 * A
    raise ValueError(f"kernel nao classificado: {kernel_label(kernel)}")


def audit_prime(p):
    rows = []
    failures = []
    total_direct = 0
    total_expected = 0
    class_counts = {"zero": 0, "common": 0, "exceptional": 0}
    direct_by_kernel = kernel_totals(p)

    for kernel in KERNELS:
        direct = direct_by_kernel[kernel]
        expected = expected_value(p, kernel)
        total_direct += direct
        total_expected += expected
        if kernel in ZERO_KERNELS:
            cls = "zero"
        elif kernel in COMMON_KERNELS:
            cls = "common"
        else:
            cls = "exceptional"
        class_counts[cls] += 1
        ok = direct == expected
        if not ok:
            failures.append((kernel, direct, expected))
        rows.append((kernel, cls, direct, expected, ok))

    return {
        "rows": rows,
        "failures": failures,
        "total_direct": total_direct,
        "total_expected": total_expected,
        "class_counts": class_counts,
    }


def main():
    print("[VALIDACAO]")
    print("hipotese: o par residual grande fecha porque os 15 nucleos sao 6 zeros, 8 copias de A_x e 1 copia de -8A_x")
    print("arquivo_teorico: teorias/prova_fechamento_par_residual_grande_v1.md")
    print("arquivo_teste: validacoes/auditoria_fechamento_par_residual_grande.py")
    print("entrada: decomposicao uv/x do par residual grande; primos p==1 mod4 ate 149")
    print("criterio_sucesso: cada nucleo bate com sua classe e soma total e 0")
    print("nivel_rigor: R3 local se passar")
    print()
    print(f"nucleos_detectados={len(GROUPS)}")
    print(f"classes_esperadas: zero={len(ZERO_KERNELS)} common={len(COMMON_KERNELS)} exceptional=1")
    print()

    all_ok = True
    for p in PRIMES:
        result = audit_prime(p)
        ok = (
            not result["failures"]
            and result["total_direct"] == 0
            and result["total_expected"] == 0
            and result["class_counts"] == {"zero": 6, "common": 8, "exceptional": 1}
        )
        all_ok = all_ok and ok
        A = -6 * u_invariant(p) - 12
        print(
            f"p={p:3d} A_x={A:7d} failures={len(result['failures']):2d} "
            f"counts={result['class_counts']} total={result['total_direct']:7d}/{result['total_expected']:7d} ok={ok}"
        )
        for kernel, cls, direct, expected, row_ok in result["rows"]:
            print(
                f"  {kernel_label(kernel):28s} class={cls:11s} "
                f"value={direct:7d}/{expected:7d} ok={row_ok}"
            )
        if result["failures"]:
            print(f"  primeira_falha={result['failures'][0]}")
    print()

    if all_ok:
        print("resultado_obtido: par residual grande fechado por recomposicao dos 15 nucleos")
        print("status: PASSOU")
    else:
        print("resultado_obtido: falha na recomposicao final do par residual grande")
        print("status: FALHOU")
    print("observacoes: fechamento local depende das provas locais dos nucleos zero, A_x, grau 2/3/4 e excepcional")


if __name__ == "__main__":
    main()
