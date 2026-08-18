from parametrizacao_uv_par_grande_compacto import (
    UV_EXPANSION,
    outer_value,
    valid_uv_pairs,
    valid_x_for_uv,
    x_kernel_value,
)


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]

KERNELS = [
    ("x", "1-ux", "1-vx"),
    ("x", "1-x", "1-ux"),
    ("x", "1-x", "1-vx"),
    ("x", "1-x", "1-ux", "1-vx"),
]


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


def kernel_terms(kernel):
    return [
        (outer_support, coeff)
        for (outer_support, x_support), coeff in UV_EXPANSION.items()
        if x_support == kernel
    ]


TERMS = {kernel: kernel_terms(kernel) for kernel in KERNELS}


def inner_restricted(kernel, u, v, p):
    return sum(x_kernel_value(kernel, x, u, v, p) for x in valid_x_for_uv(p, u, v))


def inner_complete(kernel, u, v, p):
    return sum(x_kernel_value(kernel, x, u, v, p) for x in range(p))


def border_value(kernel, u, v, p):
    a = chi(u, p)
    b = chi(v, p)
    c = chi(1 - u, p)
    d = chi(1 - v, p)
    e = chi(u - v, p)

    if kernel == ("x", "1-ux", "1-vx"):
        return c * d
    if kernel == ("x", "1-x", "1-ux"):
        return b * d * e
    if kernel == ("x", "1-x", "1-vx"):
        return a * c * e
    if kernel == ("x", "1-x", "1-ux", "1-vx"):
        return 0
    raise ValueError(kernel)


def outer_sum(kernel, u, v, p):
    return sum(coeff * outer_value(outer, u, v, p) for outer, coeff in TERMS[kernel])


def audit_prime(p):
    expected = -6 * u_invariant(p) - 12
    results = {}
    failures = []
    for kernel in KERNELS:
        restricted_total = 0
        complete_total = 0
        border_total = 0
        for u, v in valid_uv_pairs(p):
            restricted = inner_restricted(kernel, u, v, p)
            complete = inner_complete(kernel, u, v, p)
            border = border_value(kernel, u, v, p)
            formula = complete - border
            if restricted != formula:
                failures.append((kernel, u, v, restricted, complete, border, formula))
            out = outer_sum(kernel, u, v, p)
            restricted_total += out * restricted
            complete_total += out * complete
            border_total += out * border

        results[kernel] = {
            "restricted_total": restricted_total,
            "complete_total": complete_total,
            "border_total": border_total,
            "expected": expected,
        }
    return failures, results


def label(kernel):
    return "*".join(kernel)


def main():
    print("[VALIDACAO]")
    print("hipotese: os quatro nucleos residuais de grau 3/4 reduzem a tracos completos cubicos/quarticos mais bordas")
    print("arquivo_teorico: teorias/reducao_tracos_nucleos_residuais_grau34_v1_beta.md")
    print("arquivo_teste: validacoes/reducao_tracos_nucleos_residuais_grau34.py")
    print("entrada: quatro nucleos residuais de grau 3/4; primos p==1 mod4 ate 149")
    print("criterio_sucesso: restricted=complete-border ponto a ponto e totais=-6u_p-12")
    print("nivel_rigor: R2 beta se passar")
    print()

    all_ok = True
    for p in PRIMES:
        failures, results = audit_prime(p)
        ok = not failures and all(
            item["restricted_total"] == item["expected"] for item in results.values()
        )
        all_ok = all_ok and ok
        print(f"p={p:3d} failures={len(failures):3d} ok={ok}")
        for kernel in KERNELS:
            item = results[kernel]
            print(
                f"  kernel={label(kernel):28s} restricted={item['restricted_total']:7d} "
                f"complete={item['complete_total']:7d} border={item['border_total']:7d} "
                f"expected={item['expected']:7d}"
            )
        if failures:
            print(f"  primeira_falha={failures[0]}")
    print()

    if all_ok:
        print("resultado_obtido: reducao por tracos completos e bordas passou para todos os nucleos e primos")
        print("status: PASSOU")
    else:
        print("resultado_obtido: reducao falhou em pelo menos um nucleo/primo")
        print("status: FALHOU")
    print("observacoes: ainda falta avaliar/provar as somas completas cubicas/quarticas; esta etapa isola o alvo formal")


if __name__ == "__main__":
    main()
