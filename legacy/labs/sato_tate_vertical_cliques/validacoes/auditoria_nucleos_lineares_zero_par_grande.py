from parametrizacao_uv_par_grande_compacto import (
    outer_value,
    valid_uv_pairs,
    valid_x_for_uv,
    x_kernel_value,
)


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]

LINEAR_KERNEL_TERMS = {
    ("1-ux",): [
        (("u", "1-u", "1-v"), 1),
        (("u", "v", "1-u", "1-v", "u-v"), -2),
        (("u", "v", "1-v", "u-v"), 1),
    ],
    ("1-vx",): [
        (("u", "v", "1-u", "1-v", "u-v"), -2),
        (("u", "v", "1-u", "u-v"), 1),
        (("v", "1-u", "1-v"), 1),
    ],
    ("1-x",): [
        (("u", "1-u", "u-v"), 1),
        (("u", "v", "1-u", "1-v", "u-v"), -2),
        (("v", "1-v", "u-v"), 1),
    ],
}


def chi(a, p):
    a %= p
    if a == 0:
        return 0
    return 1 if pow(a, (p - 1) // 2, p) == 1 else -1


def inner_direct(kernel, u, v, p):
    return sum(x_kernel_value(kernel, x, u, v, p) for x in valid_x_for_uv(p, u, v))


def inner_formula(kernel, u, v, p):
    a = chi(u, p)
    b = chi(v, p)
    c = chi(1 - u, p)
    d = chi(1 - v, p)
    e = chi(u - v, p)

    if kernel == ("1-ux",):
        return -(1 + c + b * e)
    if kernel == ("1-vx",):
        return -(1 + d + a * e)
    if kernel == ("1-x",):
        return -(1 + a * c + b * d)
    raise ValueError(kernel)


def outer_sum(kernel, u, v, p):
    return sum(
        coeff * outer_value(outer, u, v, p)
        for outer, coeff in LINEAR_KERNEL_TERMS[kernel]
    )


def audit_prime(p):
    failures = []
    totals = {kernel: 0 for kernel in LINEAR_KERNEL_TERMS}
    formula_totals = {kernel: 0 for kernel in LINEAR_KERNEL_TERMS}

    for u, v in valid_uv_pairs(p):
        for kernel in LINEAR_KERNEL_TERMS:
            direct = inner_direct(kernel, u, v, p)
            formula = inner_formula(kernel, u, v, p)
            if direct != formula:
                failures.append((kernel, u, v, direct, formula))

            out = outer_sum(kernel, u, v, p)
            totals[kernel] += out * direct
            formula_totals[kernel] += out * formula

    return failures, totals, formula_totals


def label(kernel):
    return "*".join(kernel)


def main():
    print("[VALIDACAO]")
    print("hipotese: os tres nucleos lineares zero do par grande zeram por soma interna explicita em x")
    print("arquivo_teorico: teorias/prova_nucleos_lineares_zero_par_grande_v1.md")
    print("arquivo_teste: validacoes/auditoria_nucleos_lineares_zero_par_grande.py")
    print("entrada: kernels 1-ux, 1-vx, 1-x; primos p==1 mod4 ate 149")
    print("resultado_esperado: inner_direct=inner_formula ponto a ponto e contribuicao global zero")
    print("nivel_rigor: R3 local se passar")
    print()

    all_ok = True
    for p in PRIMES:
        failures, totals, formula_totals = audit_prime(p)
        totals_ok = all(value == 0 for value in totals.values())
        formula_ok = not failures and totals == formula_totals
        ok = formula_ok and totals_ok
        all_ok = all_ok and ok
        compact = ", ".join(f"{label(k)}={v}" for k, v in sorted(totals.items()))
        print(
            f"p={p:3d} formula_fail={len(failures):3d} "
            f"totals_ok={totals_ok} formula_ok={formula_ok} totals=[{compact}] ok={ok}"
        )
        if failures:
            print(f"  primeira_falha={failures[0]}")

    print()
    if all_ok:
        print("resultado_obtido: os tres nucleos lineares zeraram por formula interna em todos os primos testados")
        print("status: PASSOU")
    else:
        print("resultado_obtido: pelo menos um nucleo linear falhou")
        print("status: FALHOU")
    print("observacoes: esta auditoria cobre apenas 3 dos 6 nucleos zero; faltam os tres quadraticos zero")


if __name__ == "__main__":
    main()
