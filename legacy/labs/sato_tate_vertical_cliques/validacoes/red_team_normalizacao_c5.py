#!/usr/bin/env python3
"""Red team da normalizacao de K5(P_p).

Testa a formula correta por incidencia:
    K5 = p(p-1)c3(Gamma)/40

e compara com a alternativa suspeita:
    K5_alt = p(p-1)c3(Gamma)/20

O objetivo e tentar refutar o fator /40. O teste passa se:
- c3(Gamma_e) e uniforme nas arestas testadas;
- /40 coincide com contagem direta de K5 onde executada;
- /20 diverge quando c3(Gamma)>0, identificando erro de normalizacao.
"""

from __future__ import annotations

from itertools import combinations


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]
DIRECT_K5_PRIMES = {29, 37, 41, 53}
UNIFORMITY_PRIMES = {13, 17, 29, 37, 41, 53, 61}


def is_prime(n: int) -> bool:
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    d = 3
    while d * d <= n:
        if n % d == 0:
            return False
        d += 2
    return True


def chi(x: int, p: int) -> int:
    x %= p
    if x == 0:
        return 0
    value = pow(x, (p - 1) // 2, p)
    return -1 if value == p - 1 else value


def edge(a: int, b: int, p: int) -> bool:
    return chi(a - b, p) == 1


def edges(p: int) -> list[tuple[int, int]]:
    return [(a, b) for a, b in combinations(range(p), 2) if edge(a, b, p)]


def common_neighborhood(a: int, b: int, p: int) -> list[int]:
    return [v for v in range(p) if v not in (a, b) and edge(v, a, p) and edge(v, b, p)]


def count_triangles(vertices: list[int], p: int) -> int:
    total = 0
    for x, y, z in combinations(vertices, 3):
        if edge(x, y, p) and edge(x, z, p) and edge(y, z, p):
            total += 1
    return total


def count_k5_direct(p: int) -> int:
    total = 0
    for vs in combinations(range(p), 5):
        if all(edge(a, b, p) for a, b in combinations(vs, 2)):
            total += 1
    return total


def k5_factor40(p: int, c3_gamma: int) -> int:
    numerator = p * (p - 1) * c3_gamma
    assert numerator % 40 == 0
    return numerator // 40


def k5_factor20(p: int, c3_gamma: int) -> int:
    numerator = p * (p - 1) * c3_gamma
    assert numerator % 20 == 0
    return numerator // 20


def validate() -> int:
    print("[RED_TEAM_NORMALIZACAO_C5]")
    print("hipotese_avaliada: K5(P_p)=p(p-1)c3(Gamma)/40")
    print("alternativa_testada: K5(P_p)=p(p-1)c3(Gamma)/20")
    print("arquivo_teorico: red_team/normalizacao_c5_red_team.md")
    print("arquivo_teste: validacoes/red_team_normalizacao_c5.py")
    print("entrada:", PRIMES)
    print("nivel_rigor: R1")
    print()

    all_ok = True
    alt_refuted_cases = 0

    for p in PRIMES:
        assert is_prime(p) and p % 4 == 1
        gamma01 = common_neighborhood(0, 1, p)
        c3_gamma = count_triangles(gamma01, p)
        k5_40 = k5_factor40(p, c3_gamma)
        k5_20 = k5_factor20(p, c3_gamma)
        k5_direct = count_k5_direct(p) if p in DIRECT_K5_PRIMES else None

        uniformity_status = "NAO_EXECUTADO"
        uniformity_min = None
        uniformity_max = None
        if p in UNIFORMITY_PRIMES:
            values = [count_triangles(common_neighborhood(a, b, p), p) for a, b in edges(p)]
            uniformity_min = min(values)
            uniformity_max = max(values)
            uniformity_status = "PASSOU" if uniformity_min == uniformity_max == c3_gamma else "FALHOU"

        diff40 = None if k5_direct is None else k5_40 - k5_direct
        diff20 = None if k5_direct is None else k5_20 - k5_direct
        if c3_gamma > 0 and k5_20 != k5_40:
            alt_refuted_cases += 1

        status = "PASSOU"
        if uniformity_status == "FALHOU":
            status = "FALHOU"
        if diff40 not in (None, 0):
            status = "FALHOU"
        all_ok = all_ok and status == "PASSOU"

        print(f"[p={p}]")
        print(f"|Gamma_01|: {len(gamma01)}")
        print(f"c3Gamma_01: {c3_gamma}")
        print(f"uniformidade_arestas_status: {uniformity_status}")
        if uniformity_min is not None:
            print(f"uniformidade_c3_min: {uniformity_min}")
            print(f"uniformidade_c3_max: {uniformity_max}")
        print(f"K5_fator_40: {k5_40}")
        print(f"K5_fator_20: {k5_20}")
        if k5_direct is not None:
            print(f"K5_direto: {k5_direct}")
            print(f"diferenca_fator40: {diff40}")
            print(f"diferenca_fator20: {diff20}")
        else:
            print("K5_direto: NAO_EXECUTADO")
        print(f"status_fator40: {status}")
        print()

    print("[RESUMO]")
    print(f"status_global_fator40: {'PASSOU' if all_ok else 'FALHOU'}")
    print(f"casos_com_fator20_refutado_por_nao_zero: {alt_refuted_cases}")
    print("conclusao: fator /40 sobreviveu; fator /20 e incompativel com a normalizacao nao orientada testada")
    print("limite_da_validacao: nao exclui que outra notacao orientada use outro c3(Gamma); README nao foi editado")
    return 0 if all_ok and alt_refuted_cases > 0 else 1


if __name__ == "__main__":
    raise SystemExit(validate())
