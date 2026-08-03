from parametrizacao_uv_par_grande_compacto import (
    outer_value,
    valid_uv_pairs,
    valid_x_for_uv,
    x_kernel_value,
)


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]

KERNEL_TERMS = {
    ("x", "1-ux"): [
        (("u", "v", "1-u", "1-v"), 1),
        (("u", "v", "1-v", "u-v"), 1),
        (("v", "1-u", "1-v", "u-v"), 1),
    ],
    ("x", "1-vx"): [
        (("u", "1-u", "1-v", "u-v"), 1),
        (("u", "v", "1-u", "1-v"), 1),
        (("u", "v", "1-u", "u-v"), 1),
    ],
    ("x", "1-x"): [
        (("u", "v", "1-u", "1-v", "u-v"), 1),
        (("u", "v", "1-u", "u-v"), 1),
        (("u", "v", "1-v", "u-v"), 1),
    ],
}


def chi(a, p):
    a %= p
    if a == 0:
        return 0
    return 1 if pow(a, (p - 1) // 2, p) == 1 else -1


def u_invariant(p):
    for a in range(1, p):
        for b in range(0, p):
            if a % 2 == 1 and b % 2 == 0 and a * a + b * b == p:
                return a * a - b * b
    raise ValueError(p)


def inner_direct(kernel, u, v, p):
    return sum(x_kernel_value(kernel, x, u, v, p) for x in valid_x_for_uv(p, u, v))


def inner_formula(kernel, u, v, p):
    a = chi(u, p)
    b = chi(v, p)
    c = chi(1 - u, p)
    d = chi(1 - v, p)
    e = chi(u - v, p)

    if kernel == ("x", "1-ux"):
        return -(a + c + e)
    if kernel == ("x", "1-vx"):
        return -(b + d + e)
    if kernel == ("x", "1-x"):
        return -(1 + c + d)
    raise ValueError(kernel)


def outer_sum(kernel, u, v, p):
    return sum(coeff * outer_value(outer, u, v, p) for outer, coeff in KERNEL_TERMS[kernel])


def audit_prime(p):
    failures = []
    totals = {kernel: 0 for kernel in KERNEL_TERMS}
    formula_totals = {kernel: 0 for kernel in KERNEL_TERMS}

    for u, v in valid_uv_pairs(p):
        for kernel in KERNEL_TERMS:
            direct = inner_direct(kernel, u, v, p)
            formula = inner_formula(kernel, u, v, p)
            if direct != formula:
                failures.append((kernel, u, v, direct, formula))
            out = outer_sum(kernel, u, v, p)
            totals[kernel] += out * direct
            formula_totals[kernel] += out * formula

    expected = -6 * u_invariant(p) - 12
    return failures, totals, formula_totals, expected


def label(kernel):
    return "*".join(kernel)


def main():
    print("[VALIDACAO]")
    print("hipotese: os tres nucleos residuais de grau 2 sao iguais ao representante kernel x")
    print("arquivo_teorico: teorias/prova_nucleos_residuais_grau2_par_grande_v1.md")
    print("arquivo_teste: validacoes/auditoria_nucleos_residuais_grau2_par_grande.py")
    print("entrada: kernels x*1-ux, x*1-vx, x*1-x; primos p==1 mod4 ate 149")
    print("resultado_esperado: inner_direct=inner_formula ponto a ponto e totais=-6u_p-12")
    print("nivel_rigor: R3 local se passar")
    print()

    all_ok = True
    for p in PRIMES:
        failures, totals, formula_totals, expected = audit_prime(p)
        totals_ok = all(value == expected for value in totals.values())
        formula_ok = not failures and totals == formula_totals
        ok = totals_ok and formula_ok
        all_ok = all_ok and ok
        compact = ", ".join(f"{label(k)}={v}" for k, v in sorted(totals.items()))
        print(
            f"p={p:3d} expected={expected:6d} formula_fail={len(failures):3d} "
            f"totals_ok={totals_ok} formula_ok={formula_ok} totals=[{compact}] ok={ok}"
        )
        if failures:
            print(f"  primeira_falha={failures[0]}")

    print()
    if all_ok:
        print("resultado_obtido: os tres nucleos residuais de grau 2 coincidiram com A_x=-6u_p-12")
        print("status: PASSOU")
    else:
        print("resultado_obtido: pelo menos um nucleo residual de grau 2 falhou")
        print("status: FALHOU")
    print("observacoes: ficam pendentes quatro nucleos residuais de grau 3/4 e o nucleo excepcional")


if __name__ == "__main__":
    main()
