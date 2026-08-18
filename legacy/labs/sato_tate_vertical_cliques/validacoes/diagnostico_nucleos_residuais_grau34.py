from parametrizacao_uv_par_grande_compacto import (
    UV_EXPANSION,
    outer_value,
    valid_uv_pairs,
    valid_x_for_uv,
    x_kernel_value,
)


PRIMES = [13, 17, 29, 37]

BASE_KERNEL = ("x",)
TARGET_KERNELS = [
    ("x", "1-ux", "1-vx"),
    ("x", "1-x", "1-ux"),
    ("x", "1-x", "1-vx"),
    ("x", "1-x", "1-ux", "1-vx"),
]


def inv(a, p):
    return pow(a % p, -1, p)


def kernel_terms(kernel):
    return [
        (outer_support, coeff)
        for (outer_support, x_support), coeff in UV_EXPANSION.items()
        if x_support == kernel
    ]


TERMS = {kernel: kernel_terms(kernel) for kernel in [BASE_KERNEL] + TARGET_KERNELS}


def fiber_value(kernel, u, v, p):
    outer_sum = sum(coeff * outer_value(outer, u, v, p) for outer, coeff in TERMS[kernel])
    if outer_sum == 0:
        return 0
    inner = sum(x_kernel_value(kernel, x, u, v, p) for x in valid_x_for_uv(p, u, v))
    return outer_sum * inner


def anharmonic_pair(name, u, v, p):
    if name == "id":
        return u, v
    if name == "swap":
        return v, u
    if name == "comp":
        return (1 - u) % p, (1 - v) % p
    if name == "inv":
        return inv(u, p), inv(v, p)
    if name == "one_over_1_minus":
        return inv(1 - u, p), inv(1 - v, p)
    if name == "z_over_z_minus_1":
        return (u * inv(u - 1, p)) % p, (v * inv(v - 1, p)) % p
    if name == "z_minus_1_over_z":
        return ((u - 1) * inv(u, p)) % p, ((v - 1) * inv(v, p)) % p
    raise ValueError(name)


TRANSFORMS = [
    "id",
    "swap",
    "comp",
    "inv",
    "one_over_1_minus",
    "z_over_z_minus_1",
    "z_minus_1_over_z",
]


def valid_pair(u, v, p):
    return u not in (0, 1) and v not in (0, 1) and u != v


def compare_transform(kernel, transform, p):
    ratios = {}
    mismatches_equal = 0
    mismatches_neg = 0
    nonzero = 0
    for u, v in valid_uv_pairs(p):
        tu, tv = anharmonic_pair(transform, u, v, p)
        if not valid_pair(tu, tv, p):
            return None
        left = fiber_value(kernel, u, v, p)
        right = fiber_value(BASE_KERNEL, tu, tv, p)
        if left or right:
            nonzero += 1
        if left != right:
            mismatches_equal += 1
        if left != -right:
            mismatches_neg += 1
        if right != 0 and left % right == 0:
            ratios[left // right] = ratios.get(left // right, 0) + 1
    return {
        "nonzero": nonzero,
        "mismatches_equal": mismatches_equal,
        "mismatches_neg": mismatches_neg,
        "top_ratios": sorted(ratios.items(), key=lambda item: (-item[1], item[0]))[:5],
    }


def main():
    print("[VALIDACAO]")
    print("hipotese: os nucleos residuais de grau 3/4 podem ser transportes simples do representante kernel x")
    print("arquivo_teorico: teorias/diagnostico_nucleos_residuais_grau34_v1_beta.md")
    print("arquivo_teste: validacoes/diagnostico_nucleos_residuais_grau34.py")
    print("entrada: quatro nucleos residuais de grau 3/4; transformacoes anharmonicas simples em (u,v)")
    print("criterio_sucesso: encontrar igualdade ou anti-igualdade fibra a fibra com kernel x")
    print("nivel_rigor: R1 diagnostico")
    print()

    found = []
    for p in PRIMES:
        print(f"p={p}")
        for kernel in TARGET_KERNELS:
            kernel_total = sum(fiber_value(kernel, u, v, p) for u, v in valid_uv_pairs(p))
            base_total = sum(fiber_value(BASE_KERNEL, u, v, p) for u, v in valid_uv_pairs(p))
            label = "*".join(kernel)
            print(f"  kernel={label:24s} total={kernel_total:6d} base_total={base_total:6d}")
            for transform in TRANSFORMS:
                result = compare_transform(kernel, transform, p)
                if result is None:
                    print(f"    transform={transform:20s} invalid_domain=True")
                    continue
                ok_eq = result["mismatches_equal"] == 0
                ok_neg = result["mismatches_neg"] == 0
                if ok_eq or ok_neg:
                    found.append((p, label, transform, "eq" if ok_eq else "neg"))
                print(
                    f"    transform={transform:20s} nonzero={result['nonzero']:4d} "
                    f"mismatch_eq={result['mismatches_equal']:4d} "
                    f"mismatch_neg={result['mismatches_neg']:4d} "
                    f"top_ratios={result['top_ratios']}"
                )
        print()

    if found:
        print(f"resultado_obtido: transportes_fibra_a_fibra_encontrados={found}")
        print("status: PROMISSOR")
    else:
        print("resultado_obtido: nenhum transporte anharmonico simples explicou os quatro nucleos fibra a fibra")
        print("status: INCONCLUSIVO")
    print("observacoes: totais globais ainda coincidem com A_x; diagnostico apenas refuta transporte fibra-a-fibra simples")


if __name__ == "__main__":
    main()
