from itertools import combinations
from math import isqrt


def legendre(a, p):
    a %= p
    if a == 0:
        return 0
    return 1 if pow(a, (p - 1) // 2, p) == 1 else -1


def sum_two_squares_with_odd_component(p):
    for a in range(isqrt(p) + 1):
        b2 = p - a * a
        b = isqrt(b2)
        if b * b == b2:
            if a % 2 == 1:
                return a, b
            if b % 2 == 1:
                return b, a
    raise ValueError(f"no representation for {p}")


def k4_on_edge_01(p):
    gamma = [x for x in range(p) if legendre(x, p) == 1 and legendre(x - 1, p) == 1]
    count = 0
    for x, y in combinations(gamma, 2):
        if legendre(x - y, p) == 1:
            count += 1
    return count, len(gamma)


def eps_formula(p):
    odd, even = sum_two_squares_with_odd_component(p)
    # Brouwer-Martin quote EPS as p=m^2+n^2 with n odd; the formula uses m.
    return ((p - 9) * (p - 9) - 4 * even * even) // 64, odd, even


def main():
    primes = [5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101]
    failures = []
    print("[VALIDACAO]")
    print("hipotese: EPS 1981 fornece formula exata para K_4(P_p) por aresta, nao para K_5")
    print("arquivo_teorico: referencias/FICHAMENTO_EVANS_PULHAM_SHEEHAN_1981_K4.md")
    print("arquivo_teste: validacoes/validacao_eps_1981_k4_por_aresta.py")
    print("entrada: primos p == 1 mod 4 pequenos")
    print("resultado_esperado: contagem direta de arestas em Gamma igual a ((p-9)^2-4m^2)/64, p=m^2+n^2 com n impar")
    print()
    print("p | a_impar | b_par | |Gamma| | K4_por_aresta | EPS_formula | status")
    print("--|---------|-------|---------|---------------|-------------|-------")
    for p in primes:
        observed, gamma_size = k4_on_edge_01(p)
        expected, odd, even = eps_formula(p)
        ok = observed == expected
        if not ok:
            failures.append((p, observed, expected))
        print(f"{p} | {odd} | {even} | {gamma_size} | {observed} | {expected} | {'OK' if ok else 'FAIL'}")
    print()
    print(f"resultado_obtido: falhas={len(failures)}")
    print("status: PASSOU" if not failures else "status: FALHOU")
    print("nivel_rigor: R1")
    print("observacoes: valida precedencia de K4 por aresta; nao toca triangulos em Gamma nem K5")


if __name__ == "__main__":
    main()
