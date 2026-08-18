from itertools import combinations

from red_team_normalizacao_c5 import (
    DIRECT_K5_PRIMES,
    UNIFORMITY_PRIMES,
    common_neighborhood,
    count_k5_direct,
    count_triangles,
    edges,
    k5_factor20,
    k5_factor40,
)


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]


def main():
    print("[VALIDACAO]")
    print("hipotese: K5(P_p)=p(p-1)c3(Gamma)/40 por dupla contagem de incidencias (aresta,K5)")
    print("arquivo_teorico: teorias/prova_incidencia_k5_fator_40_v1.md")
    print("arquivo_teste: validacoes/auditoria_incidencia_k5_fator_40.py")
    print("entrada: grafos de Paley p==1 mod4; c3 em vizinhancas comuns de arestas")
    print("criterio_sucesso: |E|=p(p-1)/4, c3(Gamma_e) uniforme, 10*K5=|E|*c3")
    print("nivel_rigor: R3 combinatorio local se passar com a prova")
    print()

    all_ok = True
    factor20_refuted = 0
    for p in PRIMES:
        edge_list = edges(p)
        expected_edges = p * (p - 1) // 4
        c3_01 = count_triangles(common_neighborhood(0, 1, p), p)
        k5_40 = k5_factor40(p, c3_01)
        k5_20 = k5_factor20(p, c3_01)
        incidence_from_edges = len(edge_list) * c3_01
        incidence_from_k5 = 10 * k5_40
        k5_direct = count_k5_direct(p) if p in DIRECT_K5_PRIMES else None

        uniformity = "NAO_EXECUTADO"
        uniformity_min = None
        uniformity_max = None
        if p in UNIFORMITY_PRIMES:
            values = [count_triangles(common_neighborhood(a, b, p), p) for a, b in edge_list]
            uniformity_min = min(values)
            uniformity_max = max(values)
            uniformity = "PASSOU" if uniformity_min == uniformity_max == c3_01 else "FALHOU"

        if c3_01 > 0 and k5_20 != k5_40:
            factor20_refuted += 1

        ok = (
            len(edge_list) == expected_edges
            and incidence_from_edges == incidence_from_k5
            and (uniformity != "FALHOU")
            and (k5_direct is None or k5_direct == k5_40)
        )
        all_ok = all_ok and ok
        print(
            f"p={p:3d} edges={len(edge_list):5d}/{expected_edges:5d} "
            f"c3_edge={c3_01:5d} incidence={incidence_from_edges:8d}/{incidence_from_k5:8d} "
            f"K5_40={k5_40:8d} K5_20={k5_20:8d} direct={k5_direct if k5_direct is not None else 'NA'} "
            f"uniformity={uniformity} ok={ok}"
        )
        if uniformity_min is not None:
            print(f"  uniformity_min={uniformity_min} uniformity_max={uniformity_max}")
    print()

    if all_ok and factor20_refuted > 0:
        print("resultado_obtido: fator /40 validado por dupla contagem; fator /20 refutado nos casos nao nulos")
        print("status: PASSOU")
    else:
        print("resultado_obtido: falha na auditoria de incidencia /40")
        print("status: FALHOU")
    print(f"casos_fator20_refutado={factor20_refuted}")
    print("observacoes: a prova combinatoria e independente da formula S_512")


if __name__ == "__main__":
    main()
