from parametrizacao_uv_par_grande_compacto import (
    UV_EXPANSION,
    outer_value,
    valid_uv_pairs,
    x_kernel_value,
)
from diagnostico_traco_cubico_representante_legendre import legendre_trace


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]
KERNEL = ("x", "1-x", "1-ux", "1-vx")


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


def kernel_terms():
    return [
        (outer_support, coeff)
        for (outer_support, x_support), coeff in UV_EXPANSION.items()
        if x_support == KERNEL
    ]


TERMS = kernel_terms()


def outer_sum(u, v, p):
    return sum(coeff * outer_value(outer, u, v, p) for outer, coeff in TERMS)


def inner_direct(u, v, p):
    return sum(x_kernel_value(KERNEL, x, u, v, p) for x in range(p))


def lambda_quartic(u, v, p):
    return ((u - 1) * inv(u - v, p)) % p


def inner_formula(u, v, p):
    lam = lambda_quartic(u, v, p)
    return chi(u - v, p) * legendre_trace(lam, p) - chi(u * v, p)


def W_direct(lam, p):
    total = 0
    for u, v in valid_uv_pairs(p):
        if lambda_quartic(u, v, p) != lam:
            continue
        total += outer_sum(u, v, p) * chi(u - v, p)
    return total


def W_formula(lam, p):
    a = chi(lam, p)
    b = chi(1 - lam, p)
    return -1 - a - b - 3 * a * b


def audit_prime(p):
    inner_failures = []
    W_failures = []
    components = [0, 0, 0, 0]
    weighted_total = 0
    correction_total = 0
    complete_total = 0

    for u, v in valid_uv_pairs(p):
        direct = inner_direct(u, v, p)
        formula = inner_formula(u, v, p)
        if direct != formula:
            inner_failures.append((u, v, direct, formula, lambda_quartic(u, v, p)))
        out = outer_sum(u, v, p)
        complete_total += out * direct
        correction_total += out * chi(u * v, p)

    for lam in range(p):
        if lam in (0, 1):
            continue
        direct = W_direct(lam, p)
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

    up = u_invariant(p)
    expected_components = [2, 2, 2, 2 * up]
    expected_weighted = -6 * up - 6
    expected_correction = 6
    expected_total = -6 * up - 12
    return {
        "inner_failures": inner_failures,
        "W_failures": W_failures,
        "components": components,
        "expected_components": expected_components,
        "weighted_total": weighted_total,
        "expected_weighted": expected_weighted,
        "correction_total": correction_total,
        "expected_correction": expected_correction,
        "complete_total": complete_total,
        "expected_total": expected_total,
    }


def main():
    print("[VALIDACAO]")
    print("hipotese: o traco quartico completo reduz a Legendre por lambda=(u-1)/(u-v), com mesmos pesos W(lambda) e correcao 6")
    print("arquivo_teorico: teorias/prova_traco_quartico_pesos_W_lambda_v1.md")
    print("arquivo_teste: validacoes/auditoria_traco_quartico_pesos_W_lambda.py")
    print("entrada: kernel x*1-x*1-ux*1-vx completo; primos p==1 mod4 ate 149")
    print("criterio_sucesso: inner=chi(u-v)L(lambda)-chi(uv), W direto=W formula, total=-6u-12")
    print("nivel_rigor: R3 local se passar")
    print()

    all_ok = True
    for p in PRIMES:
        result = audit_prime(p)
        ok = (
            not result["inner_failures"]
            and not result["W_failures"]
            and result["components"] == result["expected_components"]
            and result["weighted_total"] == result["expected_weighted"]
            and result["correction_total"] == result["expected_correction"]
            and result["complete_total"] == result["expected_total"]
        )
        all_ok = all_ok and ok
        print(
            f"p={p:3d} inner_fail={len(result['inner_failures']):3d} "
            f"W_fail={len(result['W_failures']):3d} components={result['components']} "
            f"weighted={result['weighted_total']:7d}/{result['expected_weighted']:7d} "
            f"corr={result['correction_total']:4d}/{result['expected_correction']:4d} "
            f"total={result['complete_total']:7d}/{result['expected_total']:7d} ok={ok}"
        )
        if result["inner_failures"]:
            print(f"  primeira_inner_falha={result['inner_failures'][0]}")
        if result["W_failures"]:
            print(f"  primeira_W_falha={result['W_failures'][0]}")
    print()

    if all_ok:
        print("resultado_obtido: traco quartico completo fechado por Legendre, pesos W(lambda) e correcao 6")
        print("status: PASSOU")
    else:
        print("resultado_obtido: falha na reducao quartica")
        print("status: FALHOU")
    print("observacoes: com esta auditoria, os quatro tracos completos grau 3/4 estao cobertos localmente")


if __name__ == "__main__":
    main()
