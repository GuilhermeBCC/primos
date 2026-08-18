from parametrizacao_uv_par_grande_compacto import (
    UV_EXPANSION,
    outer_value,
    valid_uv_pairs,
    x_kernel_value,
)


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]

CUBIC_KERNELS = [
    ("x", "1-ux", "1-vx"),
    ("x", "1-x", "1-ux"),
    ("x", "1-x", "1-vx"),
]
QUARTIC_KERNEL = ("x", "1-x", "1-ux", "1-vx")
KERNELS = CUBIC_KERNELS + [QUARTIC_KERNEL]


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


def inner_complete(kernel, u, v, p):
    return sum(x_kernel_value(kernel, x, u, v, p) for x in range(p))


def outer_sum(kernel, u, v, p):
    return sum(coeff * outer_value(outer, u, v, p) for outer, coeff in TERMS[kernel])


def complete_fibers(kernel, p):
    return {
        (u, v): outer_sum(kernel, u, v, p) * inner_complete(kernel, u, v, p)
        for u, v in valid_uv_pairs(p)
    }


def summarize_values(fibers):
    counts = {}
    for value in fibers.values():
        counts[value] = counts.get(value, 0) + 1
    return sorted(counts.items(), key=lambda item: (-item[1], item[0]))[:12]


def compare_maps(left, right):
    mismatches = sum(1 for key in left if left[key] != right[key])
    neg_mismatches = sum(1 for key in left if left[key] != -right[key])
    diff_sum = sum(left[key] - right[key] for key in left)
    return mismatches, neg_mismatches, diff_sum


def main():
    print("[VALIDACAO]")
    print("hipotese: os tracos completos cubicos/quartico dos nucleos grau 3/4 tem estrutura comum antes da prova formal")
    print("arquivo_teorico: teorias/diagnostico_tracos_completos_grau34_v1_beta.md")
    print("arquivo_teste: validacoes/diagnostico_tracos_completos_grau34.py")
    print("entrada: completos dos kernels cubicos e quartico; primos p==1 mod4 ate 149")
    print("criterio_sucesso: confirmar alvos completos e medir igualdade fibra-a-fibra entre cubicos")
    print("nivel_rigor: R1 diagnostico")
    print()

    all_targets_ok = True
    for p in PRIMES:
        up = u_invariant(p)
        cubic_expected = -6 * up - 6
        quartic_expected = -6 * up - 12
        maps = {kernel: complete_fibers(kernel, p) for kernel in KERNELS}
        totals = {kernel: sum(values.values()) for kernel, values in maps.items()}
        targets_ok = all(totals[kernel] == cubic_expected for kernel in CUBIC_KERNELS)
        targets_ok = targets_ok and totals[QUARTIC_KERNEL] == quartic_expected
        all_targets_ok = all_targets_ok and targets_ok

        print(
            f"p={p:3d} u_p={up:5d} cubic_expected={cubic_expected:7d} "
            f"quartic_expected={quartic_expected:7d} targets_ok={targets_ok}"
        )
        for kernel in KERNELS:
            label = "*".join(kernel)
            print(f"  kernel={label:28s} total={totals[kernel]:7d} top_values={summarize_values(maps[kernel])}")
        for i, left in enumerate(CUBIC_KERNELS):
            for right in CUBIC_KERNELS[i + 1 :]:
                mm, nmm, diff_sum = compare_maps(maps[left], maps[right])
                print(
                    f"  compare={'*'.join(left)} vs {'*'.join(right)} "
                    f"mismatch={mm:5d} neg_mismatch={nmm:5d} diff_sum={diff_sum:6d}"
                )
        print()

    if all_targets_ok:
        print("resultado_obtido: os alvos completos cubicos/quartico foram confirmados em todos os primos testados")
        print("status: PASSOU_COMO_DIAGNOSTICO")
    else:
        print("resultado_obtido: algum alvo completo falhou")
        print("status: FALHOU")
    print("observacoes: cubicos tem mesmo total, mas nao sao iguais fibra a fibra; prova deve ser agregada")


if __name__ == "__main__":
    main()
