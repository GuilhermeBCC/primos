from collections import defaultdict

from parametrizacao_uv_par_grande_compacto import (
    UV_EXPANSION,
    outer_value,
    valid_uv_pairs,
    x_kernel_value,
)


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]
KERNEL = ("x", "1-ux", "1-vx")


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


def inner_complete_direct(u, v, p):
    return sum(x_kernel_value(KERNEL, x, u, v, p) for x in range(p))


def legendre_trace(lam, p):
    return sum(chi(t * (1 - t) * (1 - lam * t), p) for t in range(p))


def inner_complete_legendre(u, v, p):
    lam = (v * inv(u, p)) % p
    return chi(u, p) * legendre_trace(lam, p)


def outer_sum(u, v, p):
    return sum(coeff * outer_value(outer, u, v, p) for outer, coeff in TERMS)


def audit_prime(p):
    failures = []
    lambda_groups = defaultdict(int)
    lambda_counts = defaultdict(int)
    total = 0
    for u, v in valid_uv_pairs(p):
        direct = inner_complete_direct(u, v, p)
        formula = inner_complete_legendre(u, v, p)
        if direct != formula:
            failures.append((u, v, direct, formula))
        contrib = outer_sum(u, v, p) * direct
        lam = (v * inv(u, p)) % p
        lambda_groups[lam] += contrib
        lambda_counts[lam] += 1
        total += contrib
    expected = -6 * u_invariant(p) - 6
    nonzero_groups = {lam: value for lam, value in lambda_groups.items() if value}
    top_groups = sorted(nonzero_groups.items(), key=lambda item: (-abs(item[1]), item[0]))[:12]
    return {
        "p": p,
        "failures": failures,
        "total": total,
        "expected": expected,
        "lambda_group_count": len(lambda_groups),
        "nonzero_group_count": len(nonzero_groups),
        "top_groups": top_groups,
        "lambda_counts_ok": all(count == p - 3 for count in lambda_counts.values()),
    }


def main():
    print("[VALIDACAO]")
    print("hipotese: o traco cubico representante x(1-ux)(1-vx) reduz por t=ux a traco Legendre com parametro lambda=v/u")
    print("arquivo_teorico: teorias/diagnostico_traco_cubico_representante_legendre_v1_beta.md")
    print("arquivo_teste: validacoes/diagnostico_traco_cubico_representante_legendre.py")
    print("entrada: nucleo x*1-ux*1-vx completo; primos p==1 mod4 ate 149")
    print("criterio_sucesso: inner_complete=chi(u)*L(v/u) ponto a ponto e total=-6u_p-6")
    print("nivel_rigor: R2 beta para reducao interna; R1 para agrupamento lambda")
    print()

    all_ok = True
    for p in PRIMES:
        result = audit_prime(p)
        ok = (
            not result["failures"]
            and result["total"] == result["expected"]
            and result["lambda_counts_ok"]
        )
        all_ok = all_ok and ok
        print(
            f"p={p:3d} failures={len(result['failures']):3d} total={result['total']:7d} "
            f"expected={result['expected']:7d} lambda_groups={result['lambda_group_count']:3d} "
            f"nonzero_lambda_groups={result['nonzero_group_count']:3d} "
            f"lambda_counts_ok={result['lambda_counts_ok']} ok={ok}"
        )
        print(f"  top_lambda_groups={result['top_groups']}")
        if result["failures"]:
            print(f"  primeira_falha={result['failures'][0]}")
    print()

    if all_ok:
        print("resultado_obtido: reducao interna Legendre passou; agrupamento por lambda preserva o alvo completo")
        print("status: PASSOU")
    else:
        print("resultado_obtido: reducao interna Legendre falhou em algum primo")
        print("status: FALHOU")
    print("observacoes: ainda falta somar simbolicamente os grupos lambda contra os pesos externos")


if __name__ == "__main__":
    main()
