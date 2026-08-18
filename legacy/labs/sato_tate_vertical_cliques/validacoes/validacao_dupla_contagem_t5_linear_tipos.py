from itertools import combinations

from validacao_kovacikova_parametros_paley import PRIMES, kovacikova_counts_paley


TEST_PRIMES = [p for p in PRIMES if p <= 53]


def chi(a, p):
    a %= p
    if a == 0:
        return 0
    return 1 if pow(a, (p - 1) // 2, p) == 1 else -1


def edge(a, b, p):
    return a != b and chi(a - b, p) == 1


def induced_signature(vertices, p):
    degrees = [0] * len(vertices)
    edges = 0
    adj = [[False] * len(vertices) for _ in vertices]
    for i, j in combinations(range(len(vertices)), 2):
        if edge(vertices[i], vertices[j], p):
            adj[i][j] = True
            adj[j][i] = True
            degrees[i] += 1
            degrees[j] += 1
            edges += 1
    triangles = 0
    for i, j, k in combinations(range(len(vertices)), 3):
        if adj[i][j] and adj[i][k] and adj[j][k]:
            triangles += 1
    return edges, tuple(sorted(degrees)), triangles


def weighted_type_count(p):
    counts = {
        "K14_by_5sets": 0,
        "K14_plus_edge_by_5sets": 0,
        "K23_by_5sets": 0,
        "weighted": 0,
    }
    for vertices in combinations(range(p), 5):
        edges, degrees, triangles = induced_signature(vertices, p)
        if edges == 4 and degrees == (1, 1, 1, 1, 4):
            counts["K14_by_5sets"] += 1
            counts["weighted"] += 2
        elif edges == 5 and degrees == (1, 1, 2, 2, 4):
            counts["K14_plus_edge_by_5sets"] += 1
            counts["weighted"] += 1
        elif edges == 6 and degrees == (2, 2, 2, 3, 3) and triangles == 0:
            counts["K23_by_5sets"] += 1
            counts["weighted"] += 4
    return counts


def main():
    print("[VALIDACAO]")
    print("hipotese: T5_linear=E+2A+4B admite dupla contagem como soma ponderada por tipos induzidos de 5 vertices")
    print("arquivo_teorico: teorias/dupla_contagem_t5_linear_tipos_v1_beta.md")
    print("arquivo_teste: validacoes/validacao_dupla_contagem_t5_linear_tipos.py")
    print("entrada: primos p == 1 mod 4 ate 53, enumerando todos os 5-conjuntos")
    print("nivel_rigor: R2")
    print("criterio_sucesso: contagem por tipos induzidos deve igualar E+2A+4B calculado por contagens estruturadas independentes")
    print()

    failures = []
    for p in TEST_PRIMES:
        by_types = weighted_type_count(p)
        structured = kovacikova_counts_paley(p)
        expected = structured["K14_plus_edge"] + 2 * structured["K14"] + 4 * structured["K23"]
        got = by_types["weighted"]
        ok = got == expected
        print(
            "p={p:3d} A_types={K14_by_5sets:7d} E_types={K14_plus_edge_by_5sets:7d} "
            "B_types={K23_by_5sets:7d} weighted={got:9d} E+2A+4B={expected:9d} ok={ok}".format(
                p=p,
                got=got,
                expected=expected,
                ok=ok,
                **by_types,
            )
        )
        if not ok:
            failures.append((p, got, expected, by_types, structured))

    print()
    print("formula_de_dupla_contagem:")
    print("T5_linear = sum_{|S|=5} w(P_p[S])")
    print("w(H)=2 se H ~= K1,4")
    print("w(H)=1 se H ~= K1,4 com uma aresta extra")
    print("w(H)=4 se H ~= K2,3")
    print("w(H)=0 nos demais tipos induzidos de 5 vertices")
    print()
    if failures:
        print(f"resultado_obtido: falhas={failures}")
        print("status: FALHOU")
        print("observacoes: revisar normalizacao dos parametros A,E,B.")
    else:
        print("resultado_obtido: a soma ponderada por tipos induzidos coincide exatamente com E+2A+4B nos primos testados.")
        print("status: PASSOU")
        print("observacoes: esta e uma dupla contagem combinatoria; ainda falta expandir w(P_p[S]) por caracteres para derivar o termo T5 sem regressao.")


if __name__ == "__main__":
    main()
