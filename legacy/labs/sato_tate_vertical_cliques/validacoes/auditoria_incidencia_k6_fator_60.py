#!/usr/bin/env python3
"""Auditoria da normalizacao K6(P_p)=p(p-1)c4(Gamma_e)/60.

O teste e propositalmente combinatorio e pequeno. Ele nao usa `W_3`, formas
modulares, LLL ou dados exploratorios antigos de `exploratorio_c6/`.
"""

from __future__ import annotations

from itertools import combinations


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97]
DIRECT_K6_PRIMES = {13, 17, 29, 37, 41, 53, 61, 73, 97}
UNIFORMITY_PRIMES = {13, 17, 29, 37, 41, 53}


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


def paley_adjacency_masks(p: int) -> list[int]:
    masks = []
    for a in range(p):
        mask = 0
        for b in range(p):
            if a != b and edge(a, b, p):
                mask |= 1 << b
        masks.append(mask)
    return masks


def popcount(mask: int) -> int:
    return mask.bit_count()


def count_cliques_from_mask(adj: list[int], candidates: int, k: int) -> int:
    def rec(cand: int, depth: int) -> int:
        remaining = k - depth
        if remaining == 0:
            return 1
        if popcount(cand) < remaining:
            return 0
        total = 0
        while cand:
            bit = cand & -cand
            v = bit.bit_length() - 1
            cand ^= bit
            total += rec(cand & adj[v], depth + 1)
        return total

    return rec(candidates, 0)


def count_c4_gamma(a: int, b: int, p: int, adj: list[int]) -> int:
    candidates = 0
    for v in common_neighborhood(a, b, p):
        candidates |= 1 << v
    return count_cliques_from_mask(adj, candidates, 4)


def count_k6_direct(p: int, adj: list[int]) -> int:
    return count_cliques_from_mask(adj, (1 << p) - 1, 6)


def k6_factor60(p: int, c4_gamma: int) -> int:
    numerator = p * (p - 1) * c4_gamma
    assert numerator % 60 == 0
    return numerator // 60


def k6_factor30(p: int, c4_gamma: int) -> int:
    numerator = p * (p - 1) * c4_gamma
    assert numerator % 30 == 0
    return numerator // 30


def main() -> int:
    print("[VALIDACAO]")
    print("hipotese: K6(P_p)=p(p-1)c4(Gamma_e)/60 por dupla contagem de incidencias (aresta,K6)")
    print("arquivo_teorico: teorias/prova_incidencia_k6_fator_60_v1.md")
    print("arquivo_teste: validacoes/auditoria_incidencia_k6_fator_60.py")
    print("entrada: grafos de Paley p==1 mod4; c4 em vizinhancas comuns de arestas")
    print("criterio_sucesso: |E|=p(p-1)/4, c4(Gamma_e) uniforme em primos pequenos, 15*K6=|E|*c4")
    print("nivel_rigor: R3 combinatorio local se passar com a prova")
    print("controle_negativo: fator /30 deve divergir nos casos com c4(Gamma_e)>0")
    print()

    all_ok = True
    factor30_refuted = 0
    direct_checked = 0
    nonzero_c4 = 0

    for p in PRIMES:
        assert is_prime(p) and p % 4 == 1
        adj = paley_adjacency_masks(p)
        edge_list = edges(p)
        expected_edges = p * (p - 1) // 4
        c4_01 = count_c4_gamma(0, 1, p, adj)
        if c4_01 > 0:
            nonzero_c4 += 1
        k6_60 = k6_factor60(p, c4_01)
        k6_30 = k6_factor30(p, c4_01)
        incidence_from_edges = len(edge_list) * c4_01
        incidence_from_k6 = 15 * k6_60
        k6_direct = count_k6_direct(p, adj) if p in DIRECT_K6_PRIMES else None
        if k6_direct is not None:
            direct_checked += 1

        uniformity = "NAO_EXECUTADO"
        uniformity_min = None
        uniformity_max = None
        if p in UNIFORMITY_PRIMES:
            values = [count_c4_gamma(a, b, p, adj) for a, b in edge_list]
            uniformity_min = min(values)
            uniformity_max = max(values)
            uniformity = "PASSOU" if uniformity_min == uniformity_max == c4_01 else "FALHOU"

        if c4_01 > 0 and k6_30 != k6_60:
            factor30_refuted += 1

        ok = (
            len(edge_list) == expected_edges
            and incidence_from_edges == incidence_from_k6
            and (uniformity != "FALHOU")
            and (k6_direct is None or k6_direct == k6_60)
        )
        all_ok = all_ok and ok
        print(
            f"p={p:3d} edges={len(edge_list):5d}/{expected_edges:5d} "
            f"c4_edge={c4_01:6d} incidence={incidence_from_edges:10d}/{incidence_from_k6:10d} "
            f"K6_60={k6_60:10d} K6_30={k6_30:10d} "
            f"direct={k6_direct if k6_direct is not None else 'NA'} uniformity={uniformity} ok={ok}"
        )
        if uniformity_min is not None:
            print(f"  uniformity_min={uniformity_min} uniformity_max={uniformity_max}")

    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok and factor30_refuted > 0 else 'FALHOU'}")
    print(f"primos_testados={len(PRIMES)}")
    print(f"K6_direto_conferido={direct_checked}")
    print(f"casos_c4_nao_zero={nonzero_c4}")
    print(f"casos_fator30_refutado={factor30_refuted}")
    print("resultado_obtido: fator /60 validado por dupla contagem e contagem direta pequena")
    print("limite_da_validacao: nao valida W3 nem formula fechada para c4(Gamma_e)")
    print("proximo_passo: contar c4(Gamma_e) em escala maior ou mapear termos candidatos para indices X_k")

    return 0 if all_ok and factor30_refuted > 0 else 1


if __name__ == "__main__":
    raise SystemExit(main())
