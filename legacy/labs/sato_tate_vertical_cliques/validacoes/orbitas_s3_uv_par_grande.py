from collections import Counter, defaultdict

from parametrizacao_uv_par_grande_compacto import (
    PRIMES,
    uv_expansion_value,
    valid_uv_pairs,
    valid_x_for_uv,
)


def inv(a, p):
    return pow(a % p, -1, p)


def s3_transforms(u, v, p):
    # Coordenadas u=y/x, v=z/x apos as 6 permutacoes de (x,y,z).
    return (
        (u, v),
        (v, u),
        (inv(u, p), (v * inv(u, p)) % p),
        ((v * inv(u, p)) % p, inv(u, p)),
        ((u * inv(v, p)) % p, inv(v, p)),
        (inv(v, p), (u * inv(v, p)) % p),
    )


def canonical_orbit(u, v, p):
    return min(s3_transforms(u, v, p))


def fiber_value(p, u, v):
    total = 0
    for x in valid_x_for_uv(p, u, v):
        total += uv_expansion_value(x, u, v, p)
    return total


def orbit_sums(p):
    grouped = defaultdict(list)
    for u, v in valid_uv_pairs(p):
        grouped[canonical_orbit(u, v, p)].append((u, v, fiber_value(p, u, v)))

    rows = []
    for key, members in sorted(grouped.items()):
        total = sum(value for _, _, value in members)
        values = [value for _, _, value in members]
        rows.append(
            {
                "key": key,
                "size": len(members),
                "sum": total,
                "nonzero_members": sum(1 for value in values if value),
                "max_abs_member": max(abs(value) for value in values) if values else 0,
                "values": tuple(sorted(values)),
            }
        )
    return rows


def main():
    print("[VALIDACAO]")
    print("hipotese: as fibras uv do par grande cancelam por orbitas S3 dos vertices moveis")
    print("arquivo_teorico: teorias/orbitas_s3_uv_par_grande_v1_beta.md")
    print("arquivo_teste: validacoes/orbitas_s3_uv_par_grande.py")
    print("entrada: valores de fibra apos u=y/x, v=z/x")
    print("criterio_sucesso: soma por orbita S3 deve zerar para todos os blocos")
    print("nivel_rigor: R1 red-team de estrategia local")
    print()

    failures = []
    for p in PRIMES:
        rows = orbit_sums(p)
        size_counts = Counter(row["size"] for row in rows)
        nonzero_orbits = [row for row in rows if row["sum"] != 0]
        total_sum = sum(row["sum"] for row in rows)
        max_abs_orbit = max(abs(row["sum"]) for row in rows) if rows else 0
        print(
            f"p={p:3d} orbitas={len(rows):4d} tamanhos={dict(sorted(size_counts.items()))} "
            f"total={total_sum:6d} nonzero_orbits={len(nonzero_orbits):4d} "
            f"max_abs_orbit={max_abs_orbit:4d}"
        )
        for row in nonzero_orbits[:8]:
            print(
                f"  orb={row['key']} size={row['size']} sum={row['sum']} "
                f"nonzero_members={row['nonzero_members']} max_abs_member={row['max_abs_member']}"
            )
        if nonzero_orbits:
            failures.append((p, len(nonzero_orbits), max_abs_orbit))
    print()

    if failures:
        print(f"resultado_obtido: orbitas S3 nao zeram localmente; falhas={failures}")
        print("status: REFUTOU_ESTRATEGIA_LOCAL_S3")
    else:
        print("resultado_obtido: todas as orbitas S3 zeraram localmente")
        print("status: PASSOU")
    print("observacoes: mesmo com falha local, a soma total continua zerando; testar agrupamento anharmonico/razao cruzada maior")


if __name__ == "__main__":
    main()
