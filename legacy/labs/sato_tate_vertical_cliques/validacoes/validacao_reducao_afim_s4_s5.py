from validacao_kovacikova_parametros_paley import chi


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]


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
                total += chi(u * v * w * (u - 1) * (v - 1) * (w - 1) * (u - v) * (u - w) * (v - w), p)
    return total


def main():
    print("[VALIDACAO]")
    print("hipotese: a identidade (p-4)S4_all=5S5_all reduz por afinidade a R5=(p-4)R4")
    print("arquivo_teorico: teorias/reducao_afim_s4_s5_v1_beta.md")
    print("arquivo_teste: validacoes/validacao_reducao_afim_s4_s5.py")
    print("entrada: somas afins R4 e R5; primos p=13..149")
    print("nivel_rigor: R2 beta")
    print("criterio_sucesso: R5=(p-4)R4")
    print("observacao: os fatores 24*S4=p(p-1)R4 e 120*S5=p(p-1)R5 sao combinatorios; a auditoria S4/S5 anterior testou a normalizacao por subconjuntos.")
    print()

    failures = []
    for p in PRIMES:
        r4 = r4_affine(p)
        r5 = r5_affine(p)
        rel = r5 - (p - 4) * r4
        ok = rel == 0
        print(f"p={p:3d} R4={r4:7d} R5={r5:9d} R5-(p-4)R4={rel:4d} ok={ok}")
        if not ok:
            failures.append((p, r4, r5, rel))

    print()
    if failures:
        print(f"resultado_obtido: falhas={failures}")
        print("status: FALHOU")
        print("observacoes: revisar fatores 24/120 ou a normalizacao afim.")
    else:
        print("resultado_obtido: a identidade S4/S5 foi reduzida a R5=(p-4)R4 em todos os primos testados.")
        print("status: PASSOU")
        print("observacoes: R2 beta; falta demonstrar a identidade afim R5=(p-4)R4.")


if __name__ == "__main__":
    main()
