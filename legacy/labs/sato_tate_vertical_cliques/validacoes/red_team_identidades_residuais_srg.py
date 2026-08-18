from collections import defaultdict
from fractions import Fraction
from itertools import combinations

from analise_classes_suporte_t5_linear import canonical_mask, fmt_frac
from identidade_linear_tipos_residuais_paley import residual_coefficients_by_type
from red_team_cancelamentos_residuais_t5_linear import build_groups
from validacao_cancelamentos_residuais_paley import PAIRS_TO_TEST, chi
from validacao_expansao_caracteres_t5_linear import PAIRS


def paley_graph(p):
    adj = [[False] * p for _ in range(p)]
    for a in range(p):
        for b in range(a + 1, p):
            if chi(a - b, p) == 1:
                adj[a][b] = True
                adj[b][a] = True
    return f"Paley({p})", adj


def cycle_graph(n):
    adj = [[False] * n for _ in range(n)]
    for i in range(n):
        j = (i + 1) % n
        adj[i][j] = True
        adj[j][i] = True
    return f"C{n}", adj


def petersen_graph():
    vertices = list(combinations(range(5), 2))
    n = len(vertices)
    adj = [[False] * n for _ in range(n)]
    for i, a in enumerate(vertices):
        for j, b in enumerate(vertices[i + 1 :], start=i + 1):
            if set(a).isdisjoint(b):
                adj[i][j] = True
                adj[j][i] = True
    return "Petersen", adj


def rook_4x4_graph():
    vertices = [(i, j) for i in range(4) for j in range(4)]
    n = len(vertices)
    adj = [[False] * n for _ in range(n)]
    for a, (i, j) in enumerate(vertices):
        for b, (r, s) in enumerate(vertices[a + 1 :], start=a + 1):
            if i == r or j == s:
                adj[a][b] = True
                adj[b][a] = True
    return "Rook(4,4)", adj


def shrikhande_graph():
    vertices = [(i, j) for i in range(4) for j in range(4)]
    connection_set = {(1, 0), (3, 0), (0, 1), (0, 3), (1, 1), (3, 3)}
    n = len(vertices)
    adj = [[False] * n for _ in range(n)]
    for a, (i, j) in enumerate(vertices):
        for b, (r, s) in enumerate(vertices[a + 1 :], start=a + 1):
            diff = ((r - i) % 4, (s - j) % 4)
            if diff in connection_set:
                adj[a][b] = True
                adj[b][a] = True
    return "Shrikhande", adj


def srg_parameters(adj):
    n = len(adj)
    degrees = [sum(row) for row in adj]
    lambdas = []
    mus = []
    for i, j in combinations(range(n), 2):
        common = sum(1 for z in range(n) if adj[i][z] and adj[j][z])
        if adj[i][j]:
            lambdas.append(common)
        else:
            mus.append(common)
    is_srg = len(set(degrees)) == 1 and len(set(lambdas)) == 1 and len(set(mus)) == 1
    return {
        "n": n,
        "degrees": sorted(set(degrees)),
        "lambda": sorted(set(lambdas)),
        "mu": sorted(set(mus)),
        "is_srg": is_srg,
    }


def induced_canonical_counts(adj):
    counts = defaultdict(int)
    for vertices in combinations(range(len(adj)), 5):
        mask = 0
        for bit, (i, j) in enumerate(PAIRS):
            if adj[vertices[i]][vertices[j]]:
                mask |= 1 << bit
        counts[canonical_mask(mask)] += 1
    return counts


def main():
    groups = build_groups()
    coeff_tables = {pair: residual_coefficients_by_type(groups, pair) for pair in PAIRS_TO_TEST}
    examples = [
        paley_graph(13),
        paley_graph(17),
        cycle_graph(5),
        petersen_graph(),
        rook_4x4_graph(),
        shrikhande_graph(),
    ]

    print("[VALIDACAO]")
    print("hipotese: as identidades residuais de T5_linear podem ser consequencias gerais das equacoes de ordem 5 em SRG")
    print("arquivo_teorico: red_team/identidades_residuais_srg_red_team.md")
    print("arquivo_teste: validacoes/red_team_identidades_residuais_srg.py")
    print("entrada: coeficientes de tipos residuais e exemplos SRG classicos nao-Paley")
    print("nivel_rigor: R1")
    print("criterio_sucesso: se forem identidades gerais de SRG, devem zerar em todos os SRGs testados")
    print()

    failures = []
    for name, adj in examples:
        params = srg_parameters(adj)
        counts = induced_canonical_counts(adj)
        line = [
            f"grafo={name}",
            f"n={params['n']}",
            f"graus={params['degrees']}",
            f"lambda={params['lambda']}",
            f"mu={params['mu']}",
            f"is_srg={params['is_srg']}",
        ]
        for pair, coeffs in coeff_tables.items():
            total = sum(Fraction(counts.get(canon, 0)) * coeff for canon, coeff in coeffs.items())
            line.append(f"L_{pair[0]:04x}_{pair[1]:04x}={fmt_frac(total)}")
            if total != 0:
                failures.append((name, pair, total))
        print(" ".join(line))

    print()
    non_paley_failures = [item for item in failures if not item[0].startswith("Paley")]
    if non_paley_failures:
        print(
            "resultado_obtido: contraexemplos SRG nao-Paley={}".format(
                [(name, f"{pair[0]:04x}_{pair[1]:04x}", fmt_frac(total)) for name, pair, total in non_paley_failures]
            )
        )
        print("status: REFUTADO_COMO_IDENTIDADE_SRG_GERAL")
        print("observacoes: as identidades podem ainda ser combinacoes de equacoes de Kovacikova mais especializacoes Paley, mas nao sao universais em SRG.")
    elif failures:
        print(
            "resultado_obtido: apenas controles Paley falharam={}".format(
                [(name, f"{pair[0]:04x}_{pair[1]:04x}", fmt_frac(total)) for name, pair, total in failures]
            )
        )
        print("status: FALHOU")
        print("observacoes: revisar a extracao dos coeficientes ou os controles Paley.")
    else:
        print("resultado_obtido: as identidades zeraram em todos os SRGs testados.")
        print("status: INCONCLUSIVO")
        print("observacoes: isto sugere, mas nao prova, compatibilidade com equacoes gerais de SRG/Kovacikova.")


if __name__ == "__main__":
    main()
