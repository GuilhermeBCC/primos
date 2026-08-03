from itertools import combinations


PRIMES = [13, 17, 29, 37, 41, 53]


def chi(a, p):
    a %= p
    if a == 0:
        return 0
    return 1 if pow(a, (p - 1) // 2, p) == 1 else -1


def k_complete(vertices, p):
    prod = 1
    for a, b in combinations(vertices, 2):
        prod *= a - b
    return chi(prod, p)


def s4_s5(p):
    s4 = sum(k_complete(A, p) for A in combinations(range(p), 4))
    s5 = sum(k_complete(B, p) for B in combinations(range(p), 5))
    return s4, s5


def r4_affine(p):
    total = 0
    for u in range(p):
        if u in (0, 1):
            continue
        for v in range(p):
            if v in (0, 1, u):
                continue
            total += chi(u * v * (u - 1) * (v - 1) * (u - v), p)
    return total


def r5_affine(p):
    total = 0
    for u in range(p):
        if u in (0, 1):
            continue
        for v in range(p):
            if v in (0, 1, u):
                continue
            for w in range(p):
                if w in (0, 1, u, v):
                    continue
                total += chi(
                    u
                    * v
                    * w
                    * (u - 1)
                    * (v - 1)
                    * (w - 1)
                    * (u - v)
                    * (u - w)
                    * (v - w),
                    p,
                )
    return total


def main():
    print("[VALIDACAO]")
    print("hipotese: fechamento R5/R4 -> S5/S4 -> par residual pequeno")
    print("arquivo_teorico: teorias/prova_r5_r4_via_legendre_lambda_v1.md")
    print("arquivo_teste: validacoes/auditoria_fechamento_r5_r4_par_residual.py")
    print("entrada: primos p==1 mod4 ate 53")
    print("criterio_sucesso: R5=(p-4)R4, normalizacao afim e pair_sum=0")
    print("nivel_rigor: R3 candidato")
    print()

    failures = []
    for p in PRIMES:
        r4 = r4_affine(p)
        r5 = r5_affine(p)
        s4, s5 = s4_s5(p)
        rel_r = r5 - (p - 4) * r4
        norm4 = 24 * s4 - p * (p - 1) * r4
        norm5 = 120 * s5 - p * (p - 1) * r5
        rel_s = (p - 4) * s4 - 5 * s5
        pair_num = 5 * s5 - (p - 4) * s4
        ok = rel_r == 0 and norm4 == 0 and norm5 == 0 and rel_s == 0 and pair_num == 0
        print(
            f"p={p:3d} R4={r4:6d} R5={r5:8d} rel_R={rel_r:4d} "
            f"S4={s4:6d} S5={s5:8d} rel_S={rel_s:4d} pair_num={pair_num:4d} ok={ok}"
        )
        if not ok:
            failures.append((p, rel_r, norm4, norm5, rel_s, pair_num))

    print()
    if failures:
        print(f"resultado_obtido: falhas={failures}")
        print("status: FALHOU")
    else:
        print("resultado_obtido: fechamento completo passou nos primos testados")
        print("status: PASSOU")
    print("observacoes: auditoria direta limitada por custo; prova formal cobre p==1 mod4")


if __name__ == "__main__":
    main()
