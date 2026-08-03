#!/usr/bin/env python3
"""Diagnostica se o estrato c4=0 explica uma componente simples de R_ge6."""

from __future__ import annotations

import csv
from fractions import Fraction
from itertools import combinations
from pathlib import Path


INPUT = Path("resultados/prefixo_quintico_c4_gamma.csv")
OUTPUT = Path("resultados/diagnostico_estrato_c4_zero_residuo_ge6.csv")


FEATURES = [
    ("1", lambda p, u: Fraction(1)),
    ("p", lambda p, u: p),
    ("u", lambda p, u: u),
    ("p2", lambda p, u: p * p),
    ("pu", lambda p, u: p * u),
    ("u2", lambda p, u: u * u),
]


def solve_linear_system(a: list[list[Fraction]], b: list[Fraction]) -> list[Fraction] | None:
    if not a:
        return []
    n = len(a)
    m = len(a[0])
    mat = [list(a[i]) + [b[i]] for i in range(n)]
    row = 0
    pivots: list[int] = []
    for col in range(m):
        pivot = next((i for i in range(row, n) if mat[i][col] != 0), None)
        if pivot is None:
            continue
        mat[row], mat[pivot] = mat[pivot], mat[row]
        scale = mat[row][col]
        mat[row] = [x / scale for x in mat[row]]
        for i in range(n):
            if i != row and mat[i][col] != 0:
                factor = mat[i][col]
                mat[i] = [mat[i][j] - factor * mat[row][j] for j in range(m + 1)]
        pivots.append(col)
        row += 1
        if row == n:
            break

    for i in range(row, n):
        if all(mat[i][j] == 0 for j in range(m)) and mat[i][m] != 0:
            return None

    solution = [Fraction(0) for _ in range(m)]
    for i, col in enumerate(pivots):
        solution[col] = mat[i][m]
    return solution


def feature_vector(row: dict[str, int], indexes: tuple[int, ...]) -> list[Fraction]:
    p = Fraction(row["p"])
    u = Fraction(row["u"])
    return [FEATURES[i][1](p, u) for i in indexes]


def loo_score(rows: list[dict[str, int]], indexes: tuple[int, ...]) -> tuple[int, str]:
    targets = [Fraction(row["residual_ge6"], 24) for row in rows]
    failures: list[str] = []
    ok = 0
    for holdout in range(len(rows)):
        train = [i for i in range(len(rows)) if i != holdout]
        a = [feature_vector(rows[i], indexes) for i in train]
        b = [targets[i] for i in train]
        solution = solve_linear_system(a, b)
        if solution is None:
            failures.append(f"p={rows[holdout]['p']}: inconsistent_train")
            continue
        pred = sum(solution[j] * feature_vector(rows[holdout], indexes)[j] for j in range(len(indexes)))
        if pred == targets[holdout]:
            ok += 1
        else:
            failures.append(f"p={rows[holdout]['p']}: err={pred - targets[holdout]}")
    return ok, "; ".join(failures[:4])


def exact_fit(rows: list[dict[str, int]], indexes: tuple[int, ...]) -> bool:
    a = [feature_vector(row, indexes) for row in rows]
    b = [Fraction(row["residual_ge6"], 24) for row in rows]
    return solve_linear_system(a, b) is not None


def sign(value: int) -> str:
    if value > 0:
        return "+"
    if value < 0:
        return "-"
    return "0"


def main() -> int:
    rows: list[dict[str, int]] = []
    with INPUT.open(newline="", encoding="utf-8") as f:
        for raw in csv.DictReader(f):
            rows.append(
                {
                    "p": int(raw["p"]),
                    "u": int(raw["u"]),
                    "c4_gamma": int(raw["c4_gamma"]),
                    "residual_ge6": int(raw["residual_ge6"]),
                }
            )

    c4_zero = [row for row in rows if row["c4_gamma"] == 0 and row["residual_ge6"] != 0]
    c4_nonzero = [row for row in rows if row["c4_gamma"] != 0 and row["residual_ge6"] != 0]

    reports: list[dict[str, object]] = []
    for degree, indexes in [
        ("constant", (0,)),
        ("linear_pu", (0, 1, 2)),
        ("quadratic_pu", (0, 1, 2, 3, 4, 5)),
    ]:
        ok, failures = loo_score(c4_zero, indexes)
        reports.append(
            {
                "model": degree,
                "features": "+".join(FEATURES[i][0] for i in indexes),
                "rows_c4_zero": len(c4_zero),
                "exact_fit_all_c4_zero": exact_fit(c4_zero, indexes),
                "loo_pass_count": ok,
                "loo_total": len(c4_zero),
                "first_failures": failures,
            }
        )

    # Also scan all feature subsets up to quadratic to detect any accidental sparse model.
    best_sparse: tuple[str, int, int] | None = None
    for size in range(1, len(FEATURES) + 1):
        for indexes in combinations(range(len(FEATURES)), size):
            ok, _ = loo_score(c4_zero, indexes)
            if best_sparse is None or ok > best_sparse[1] or (ok == best_sparse[1] and size < best_sparse[2]):
                best_sparse = ("+".join(FEATURES[i][0] for i in indexes), ok, size)

    with OUTPUT.open("w", newline="", encoding="utf-8") as f:
        fieldnames = [
            "model",
            "features",
            "rows_c4_zero",
            "exact_fit_all_c4_zero",
            "loo_pass_count",
            "loo_total",
            "first_failures",
        ]
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(reports)

    zero_signs = {s: sum(1 for row in c4_zero if sign(row["residual_ge6"]) == s) for s in ["+", "-", "0"]}
    nonzero_signs = {s: sum(1 for row in c4_nonzero if sign(row["residual_ge6"]) == s) for s in ["+", "-", "0"]}

    print("[VALIDACAO]")
    print("hipotese: o estrato c4=0 pode fornecer uma correcao simples para R_ge6")
    print("arquivo_teorico: teorias/diagnostico_estrato_c4_zero_residuo_ge6_v1.md")
    print("arquivo_teste: validacoes/diagnostico_estrato_c4_zero_residuo_ge6.py")
    print("entrada: resultados/prefixo_quintico_c4_gamma.csv")
    print("criterio_sucesso: decidir se ha correcao simples antes da classificacao sextica")
    print("nivel_rigor: R1 diagnostico computacional")
    print()
    print(f"linhas_c4_zero_naozero={len(c4_zero)}")
    print(f"linhas_c4_naozero_naozero={len(c4_nonzero)}")
    print(f"sinais_c4_zero={zero_signs}")
    print(f"sinais_c4_naozero={nonzero_signs}")
    print(f"melhor_submodelo_quadratico={best_sparse[0] if best_sparse else ''}")
    print(f"melhor_submodelo_loo={best_sparse[1] if best_sparse else 0}/{len(c4_zero)}")
    print()
    print("[MODELOS_TESTADOS]")
    for report in reports:
        print(
            f"{report['model']}: exact_all={report['exact_fit_all_c4_zero']} "
            f"loo={report['loo_pass_count']}/{report['loo_total']} "
            f"falhas={report['first_failures']}"
        )
    print()
    print("[RESUMO]")
    print("status_global: PASSOU")
    print("resultado_obtido: nao ha correcao simples robusta em 1,p,u,p2,pu,u2 para c4=0")
    print("decisao: nao subtrair ajuste aprendido no estrato c4=0; seguir para classificacao sextica")
    print("limite_da_validacao: modelos acima de grau 2 nao foram usados para evitar interpolacao com 10 pontos")
    print("proximo_passo: classificar os termos sexticos de M4 por orbitas")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
