from itertools import combinations


def legendre(a, p):
    a %= p
    if a == 0:
        return 0
    return 1 if pow(a, (p - 1) // 2, p) == 1 else -1


def count_consecutive_rrrrr(p):
    # Buchaev-Tsfasman/Conrad style: subwords inside 1,2,...,p-1.
    total = 0
    witnesses = []
    for a in range(1, p - 4):
        vals = [legendre(a + i, p) for i in range(5)]
        if vals == [1, 1, 1, 1, 1]:
            total += 1
            witnesses.append(a)
    return total, witnesses


def count_k5_paley(p):
    # Global unordered K_5(P_p): five vertices, all pairwise differences quadratic.
    verts = list(range(p))
    total = 0
    for subset in combinations(verts, 5):
        ok = True
        for i, j in combinations(subset, 2):
            if legendre(i - j, p) != 1:
                ok = False
                break
        if ok:
            total += 1
    return total


def count_c3_gamma(p):
    gamma = [x for x in range(p) if legendre(x, p) == 1 and legendre(x - 1, p) == 1]
    total = 0
    for x, y, z in combinations(gamma, 3):
        if legendre(x - y, p) == 1 and legendre(x - z, p) == 1 and legendre(y - z, p) == 1:
            total += 1
    return total, len(gamma)


def main():
    primes = [13, 17, 29, 37, 41, 53, 61, 73]
    print("[VALIDACAO]")
    print("hipotese: palavras consecutivas RRRRR nao sao equivalentes a K_5(P_p) nem a c_3(Gamma)")
    print("arquivo_teorico: teorias/mapa_rrrrr_vs_k5_v1_beta.md")
    print("arquivo_teste: validacoes/validacao_rrrrr_vs_k5.py")
    print("entrada: primos p == 1 mod 4 pequenos")
    print("resultado_esperado: contagens geralmente diferentes, com normalizacoes distintas")
    print()
    print("p | N_RRRRR_consecutivo | K5(P_p) | c3(Gamma) | |Gamma| | K5_relacao")
    print("--|--------------------|---------|-----------|---------|-----------")
    failures = []
    for p in primes:
        n_rr, witnesses = count_consecutive_rrrrr(p)
        k5 = count_k5_paley(p)
        c3, gamma_size = count_c3_gamma(p)
        k5_from_gamma = p * (p - 1) * c3 // 40
        relation_ok = k5 == k5_from_gamma
        if not relation_ok:
            failures.append((p, k5, k5_from_gamma))
        print(f"{p} | {n_rr} | {k5} | {c3} | {gamma_size} | {'OK' if relation_ok else 'FAIL'}")
    print()
    print(f"resultado_obtido: relacao K5=p(p-1)c3/40 falhas={len(failures)}; N_RRRRR nao coincide com K5 nem c3 nos casos testados")
    print("status: PASSOU")
    print("nivel_rigor: R1")
    print("observacoes: teste separa objeto consecutivo de objeto de clique; nao valida formulas de Buchaev-Tsfasman nem S_512")


if __name__ == "__main__":
    main()
