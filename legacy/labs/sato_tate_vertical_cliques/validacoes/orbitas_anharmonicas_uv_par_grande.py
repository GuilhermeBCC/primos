from collections import Counter, defaultdict

from parametrizacao_uv_par_grande_compacto import (
    PRIMES,
    uv_expansion_value,
    valid_uv_pairs,
    valid_x_for_uv,
)


def inv(a, p):
    return pow(a % p, -1, p)


def anharmonic_orbit(t, p):
    return {
        t % p,
        (1 - t) % p,
        inv(t, p),
        inv(1 - t, p),
        (t * inv(t - 1, p)) % p,
        ((t - 1) * inv(t, p)) % p,
    }


def canonical_anharmonic(t, p):
    return min(anharmonic_orbit(t, p))


def cross_ratio_01uv(u, v, p):
    # cr(0,1;u,v) = u(1-v)/(v(1-u)).
    return (u * (1 - v) * inv(v, p) * inv(1 - u, p)) % p


def fiber_value(p, u, v):
    total = 0
    for x in valid_x_for_uv(p, u, v):
        total += uv_expansion_value(x, u, v, p)
    return total


def class_sums(p):
    grouped = defaultdict(list)
    for u, v in valid_uv_pairs(p):
        lam = cross_ratio_01uv(u, v, p)
        key = canonical_anharmonic(lam, p)
        grouped[key].append((u, v, lam, fiber_value(p, u, v)))

    rows = []
    for key, members in sorted(grouped.items()):
        values = [value for *_, value in members]
        rows.append(
            {
                "key": key,
                "size": len(members),
                "sum": sum(values),
                "nonzero_members": sum(1 for value in values if value),
                "max_abs_member": max(abs(value) for value in values) if values else 0,
                "lambda_hist": Counter(lam for _, _, lam, _ in members),
            }
        )
    return rows


def main():
    print("[VALIDACAO]")
    print("hipotese: as fibras uv do par grande cancelam por classes anharmonicas de cr(0,1;u,v)")
    print("arquivo_teorico: teorias/orbitas_anharmonicas_uv_par_grande_v1_beta.md")
    print("arquivo_teste: validacoes/orbitas_anharmonicas_uv_par_grande.py")
    print("entrada: valores de fibra uv; lambda=u(1-v)/(v(1-u))")
    print("criterio_sucesso: soma por classe anharmonica deve zerar ou reduzir fortemente as classes nao nulas")
    print("nivel_rigor: R1")
    print()

    failures = []
    for p in PRIMES:
        rows = class_sums(p)
        size_counts = Counter(row["size"] for row in rows)
        nonzero_classes = [row for row in rows if row["sum"] != 0]
        total_sum = sum(row["sum"] for row in rows)
        max_abs_class = max(abs(row["sum"]) for row in rows) if rows else 0
        print(
            f"p={p:3d} classes={len(rows):4d} tamanhos={dict(sorted(size_counts.items()))} "
            f"total={total_sum:6d} nonzero_classes={len(nonzero_classes):4d} "
            f"max_abs_class={max_abs_class:5d}"
        )
        for row in nonzero_classes[:8]:
            print(
                f"  class={row['key']} size={row['size']} sum={row['sum']} "
                f"nonzero_members={row['nonzero_members']} max_abs_member={row['max_abs_member']}"
            )
        if nonzero_classes:
            failures.append((p, len(nonzero_classes), max_abs_class))
    print()

    if failures:
        print(f"resultado_obtido: classes anharmonicas simples nao zeram localmente; falhas={failures}")
        print("status: REFUTOU_CLASSE_ANHARMONICA_SIMPLES")
    else:
        print("resultado_obtido: todas as classes anharmonicas zeraram localmente")
        print("status: PASSOU")
    print("observacoes: se falhar, proximo teste deve trocar a ordem da soma e analisar os 15 nucleos em x separadamente")


if __name__ == "__main__":
    main()
