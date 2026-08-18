from collections import Counter
from fractions import Fraction

from validacao_kovacikova_parametros_paley import (
    PRIMES,
    basis,
    fmt_frac,
    kovacikova_counts_paley,
    solve_linear,
    t5_value,
    u_for_prime,
)


def chi(a, p):
    a %= p
    if a == 0:
        return 0
    return 1 if pow(a, (p - 1) // 2, p) == 1 else -1


def edge(a, b, p):
    return a != b and chi(a - b, p) == 1


def gamma_vertices(p):
    return [
        x
        for x in range(p)
        if x not in (0, 1) and chi(x, p) == 1 and chi(x - 1, p) == 1
    ]


def variance_numer(values):
    n = len(values)
    if n == 0:
        return 0
    total = sum(values)
    total_sq = sum(v * v for v in values)
    return n * total_sq - total * total


def analyze_gamma_irregularity(p):
    gamma = gamma_vertices(p)
    n = len(gamma)
    adj_masks = [0] * n
    for i in range(n):
        for j in range(i + 1, n):
            if edge(gamma[i], gamma[j], p):
                adj_masks[i] |= 1 << j
                adj_masks[j] |= 1 << i

    degrees = [mask.bit_count() for mask in adj_masks]
    edge_common = []
    nonedge_common = []
    edges = 0
    triangles3 = 0
    for i in range(n):
        for j in range(i + 1, n):
            common = (adj_masks[i] & adj_masks[j]).bit_count()
            if (adj_masks[i] >> j) & 1:
                edges += 1
                edge_common.append(common)
                triangles3 += common
            else:
                nonedge_common.append(common)

    triangles = triangles3 // 3
    return {
        "gamma_size": n,
        "edges_gamma": edges,
        "triangles_gamma": triangles,
        "degree_hist": dict(sorted(Counter(degrees).items())),
        "edge_common_hist": dict(sorted(Counter(edge_common).items())),
        "nonedge_common_hist": dict(sorted(Counter(nonedge_common).items())),
        "degree_var_numer": variance_numer(degrees),
        "edge_common_var_numer": variance_numer(edge_common),
        "nonedge_common_var_numer": variance_numer(nonedge_common),
        "degree_support": len(set(degrees)),
        "edge_common_support": len(set(edge_common)),
        "nonedge_common_support": len(set(nonedge_common)),
    }


def fit_residuals(rows, target, train_size=12):
    coeffs = solve_linear([basis(r) for r in rows[:train_size]], [r[target] for r in rows[:train_size]])
    if coeffs is None:
        return None
    return [Fraction(r[target]) - sum(c * x for c, x in zip(coeffs, basis(r))) for r in rows]


def main():
    print("[VALIDACAO]")
    print("hipotese: a falha de regularidade forte de Gamma pode aparecer em u,T5 ou na direcao transversal dos parametros de Kovacikova")
    print("arquivo_teorico: teorias/irregularidade_gamma_kovacikova_v1_beta.md")
    print("arquivo_teste: validacoes/validacao_irregularidade_gamma_vs_kovacikova.py")
    print("entrada: 23 primos p == 1 mod 4 de 13 a 241")
    print("nivel_rigor: R1")
    print("criterio_sucesso: localizar metrica de irregularidade que feche exatamente em p,u,T5 ou acompanhe a coordenada transversal A+6E-2B")
    print()

    rows = []
    for p in PRIMES:
        counts = kovacikova_counts_paley(p)
        gamma = analyze_gamma_irregularity(p)
        row = {
            "p": p,
            "u": u_for_prime(p),
            "T5": t5_value(p),
            **counts,
            **gamma,
        }
        row["transversal_K"] = row["K14"] + 6 * row["K14_plus_edge"] - 2 * row["K23"]
        rows.append(row)
        print(
            "p={p:3d} |G|={gamma_size:3d} triG={triangles_gamma:6d} "
            "deg_sup={degree_support} deg_var={degree_var_numer:8d} "
            "ec_sup={edge_common_support} ec_var={edge_common_var_numer:8d} "
            "nec_sup={nonedge_common_support} nec_var={nonedge_common_var_numer:8d} "
            "transK={transversal_K}".format(**row)
        )

    print()
    targets = [
        "degree_var_numer",
        "edge_common_var_numer",
        "nonedge_common_var_numer",
        "degree_support",
        "edge_common_support",
        "nonedge_common_support",
        "transversal_K",
    ]
    exact_targets = []
    failed_targets = []
    for target in targets:
        residuals = fit_residuals(rows, target)
        if residuals is None:
            failed_targets.append((target, "sistema inconsistente"))
            print(f"[fit {target}] status=FALHOU sistema inconsistente")
            continue
        train_ok = all(r == 0 for r in residuals[:12])
        test_ok = all(r == 0 for r in residuals[12:])
        max_abs = max(abs(r) for r in residuals)
        print(f"[fit {target}] train_ok={train_ok} test_ok={test_ok} max_abs_residual={fmt_frac(max_abs)}")
        if test_ok:
            exact_targets.append(target)
        else:
            failed_targets.append((target, [fmt_frac(r) for r in residuals[12:]]))

    print()
    print("comparacao_transversal:")
    print("transversal_K = K14 + 6*K14_plus_edge - 2*K23")
    print("observacao: esta coordenada e transversal ao plano de combinacoes que fecham em p,u,T5 na validacao anterior.")
    print()

    if exact_targets:
        print(f"resultado_obtido: metricas com ajuste exato fora da amostra: {exact_targets}")
        print("status: PROMISSOR")
        print("observacoes: ha metricas de irregularidade que podem estar determinadas por p,u,T5; exige red team e derivacao.")
    else:
        print("resultado_obtido: nenhuma metrica de irregularidade testada fechou exatamente em p,u,T5 fora da amostra.")
        print("status: INCONCLUSIVO")
        print("observacoes: a falha SRG de Gamma nao foi explicada por esta primeira bateria; a coordenada transversal segue sem interpretacao.")
    print(f"falhas_ou_nao_exatas: {failed_targets}")


if __name__ == "__main__":
    main()
