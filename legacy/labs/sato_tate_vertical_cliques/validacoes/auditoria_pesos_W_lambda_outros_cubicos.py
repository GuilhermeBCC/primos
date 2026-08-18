from parametrizacao_uv_par_grande_compacto import (
    UV_EXPANSION,
    outer_value,
    valid_uv_pairs,
    x_kernel_value,
)
from diagnostico_traco_cubico_representante_legendre import legendre_trace


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]

KERNELS = {
    ("x", "1-x", "1-ux"): {
        "name": "x*1-x*1-ux",
        "lambda": lambda u, v, p: u,
        "factor": lambda u, v, p, chi: 1,
    },
    ("x", "1-x", "1-vx"): {
        "name": "x*1-x*1-vx",
        "lambda": lambda u, v, p: v,
        "factor": lambda u, v, p, chi: 1,
    },
}


def chi(a, p):
    a %= p
    if a == 0:
        return 0
    return 1 if pow(a, (p - 1) // 2, p) == 1 else -1


def inv(a, p):
    return pow(a % p, -1, p)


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


def inner_complete_direct(kernel, u, v, p):
    return sum(x_kernel_value(kernel, x, u, v, p) for x in range(p))


def inner_complete_legendre(kernel, u, v, p):
    data = KERNELS[kernel]
    lam = data["lambda"](u, v, p)
    return data["factor"](u, v, p, chi) * legendre_trace(lam, p)


def outer_sum(kernel, u, v, p):
    return sum(coeff * outer_value(outer, u, v, p) for outer, coeff in TERMS[kernel])


def W_direct(kernel, lam, p):
    total = 0
    for u, v in valid_uv_pairs(p):
        if KERNELS[kernel]["lambda"](u, v, p) != lam:
            continue
        total += outer_sum(kernel, u, v, p) * KERNELS[kernel]["factor"](u, v, p, chi)
    return total


def W_formula(lam, p):
    a = chi(lam, p)
    b = chi(1 - lam, p)
    return -1 - a - b - 3 * a * b


def audit_prime_kernel(p, kernel):
    inner_failures = []
    W_failures = []
    components = [0, 0, 0, 0]
    weighted_total = 0
    complete_total = 0

    for u, v in valid_uv_pairs(p):
        direct = inner_complete_direct(kernel, u, v, p)
        formula = inner_complete_legendre(kernel, u, v, p)
        if direct != formula:
            inner_failures.append((u, v, direct, formula))
        complete_total += outer_sum(kernel, u, v, p) * direct

    for lam in range(p):
        if lam in (0, 1):
            continue
        direct = W_direct(kernel, lam, p)
        formula = W_formula(lam, p)
        if direct != formula:
            W_failures.append((lam, direct, formula))
        L = legendre_trace(lam, p)
        a = chi(lam, p)
        b = chi(1 - lam, p)
        components[0] += L
        components[1] += a * L
        components[2] += b * L
        components[3] += a * b * L
        weighted_total += formula * L

    expected_components = [2, 2, 2, 2 * u_invariant(p)]
    expected_total = -6 * u_invariant(p) - 6
    return {
        "inner_failures": inner_failures,
        "W_failures": W_failures,
        "components": components,
        "expected_components": expected_components,
        "weighted_total": weighted_total,
        "complete_total": complete_total,
        "expected_total": expected_total,
    }


def main():
    print("[VALIDACAO]")
    print("hipotese: os dois outros cubicos usam os mesmos pesos W(lambda) apos lambda=u ou lambda=v")
    print("arquivo_teorico: teorias/prova_pesos_W_lambda_outros_cubicos_v1.md")
    print("arquivo_teste: validacoes/auditoria_pesos_W_lambda_outros_cubicos.py")
    print("entrada: kernels x*1-x*1-ux e x*1-x*1-vx; primos p==1 mod4 ate 149")
    print("criterio_sucesso: inner=L(lambda), W direto=W formula, componentes=[2,2,2,2u], total=-6u-6")
    print("nivel_rigor: R3 local se passar")
    print()

    all_ok = True
    for p in PRIMES:
        print(f"p={p:3d}")
        for kernel in KERNELS:
            result = audit_prime_kernel(p, kernel)
            ok = (
                not result["inner_failures"]
                and not result["W_failures"]
                and result["components"] == result["expected_components"]
                and result["weighted_total"] == result["expected_total"]
                and result["complete_total"] == result["expected_total"]
            )
            all_ok = all_ok and ok
            print(
                f"  kernel={KERNELS[kernel]['name']:16s} "
                f"inner_fail={len(result['inner_failures']):3d} "
                f"W_fail={len(result['W_failures']):3d} "
                f"components={result['components']} "
                f"total={result['complete_total']:7d} "
                f"weighted={result['weighted_total']:7d} "
                f"expected={result['expected_total']:7d} ok={ok}"
            )
            if result["inner_failures"]:
                print(f"    primeira_inner_falha={result['inner_failures'][0]}")
            if result["W_failures"]:
                print(f"    primeira_W_falha={result['W_failures'][0]}")
    print()

    if all_ok:
        print("resultado_obtido: os dois cubicos restantes usam os mesmos pesos W(lambda) e fecham o total -6u_p-6")
        print("status: PASSOU")
    else:
        print("resultado_obtido: algum cubico restante falhou")
        print("status: FALHOU")
    print("observacoes: se passar, os tres tracos cubicos completos estao cobertos localmente; falta o quartico")


if __name__ == "__main__":
    main()
