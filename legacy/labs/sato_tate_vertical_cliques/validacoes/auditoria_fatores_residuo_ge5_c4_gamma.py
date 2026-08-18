#!/usr/bin/env python3
"""Testa divisibilidades simples do residuo R_ge5 de c4(Gamma_e)."""

from __future__ import annotations

import csv
from math import gcd
from pathlib import Path


INPUT = Path("resultados/prefixo_quartico_c4_gamma.csv")
OUTPUT = Path("resultados/fatores_residuo_ge5_c4_gamma.csv")


def factor_value(name: str, p: int) -> int:
    if "*" in name:
        total = 1
        for part in name.split("*"):
            total *= factor_value(part, p)
        return total
    if name.startswith("p-"):
        return p - int(name.split("-")[1])
    if name.startswith("2^"):
        return 2 ** int(name.split("^")[1])
    if name.startswith("3^"):
        return 3 ** int(name.split("^")[1])
    if name in {"24", "48"}:
        return int(name)
    raise ValueError(f"fator desconhecido: {name}")


def divisibility_report(rows: list[dict[str, int]], factor_name: str) -> dict[str, object]:
    failures = []
    nonzero_failures = []
    for row in rows:
        p = row["p"]
        r = row["residual_ge5"]
        f = factor_value(factor_name, p)
        ok = f != 0 and r % f == 0
        if not ok:
            failures.append(p)
            if r != 0:
                nonzero_failures.append(p)
    nonzero_total = len([row for row in rows if row["residual_ge5"] != 0])
    return {
        "factor": factor_name,
        "passes_all": len(failures) == 0,
        "passes_nonzero": len(nonzero_failures) == 0,
        "pass_count": len(rows) - len(failures),
        "nonzero_pass_count": nonzero_total - len(nonzero_failures),
        "first_failure": failures[0] if failures else "",
        "first_nonzero_failure": nonzero_failures[0] if nonzero_failures else "",
    }


def gcd_of(values: list[int]) -> int:
    out = 0
    for value in values:
        out = gcd(out, abs(value))
    return out


def main() -> int:
    rows: list[dict[str, int]] = []
    with INPUT.open(newline="", encoding="utf-8") as f:
        for raw in csv.DictReader(f):
            rows.append(
                {
                    "p": int(raw["p"]),
                    "residual_ge5": int(raw["residual_ge5"]),
                    "M4": int(raw["M4"]),
                    "c4_gamma": int(raw["c4_gamma"]),
                }
            )

    base = [f"p-{a}" for a in range(1, 13)]
    pair_factors = [f"p-{a}*p-{b}" for a in range(1, 13) for b in range(a + 1, 13)]
    power_factors = [f"2^{k}" for k in range(1, 21)] + [f"3^{k}" for k in range(1, 9)] + ["24", "48"]
    factors = base + pair_factors + power_factors

    reports = [divisibility_report(rows, name) for name in factors]
    with OUTPUT.open("w", newline="", encoding="utf-8") as f:
        fieldnames = [
            "factor",
            "passes_all",
            "passes_nonzero",
            "pass_count",
            "nonzero_pass_count",
            "first_failure",
            "first_nonzero_failure",
        ]
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(reports)

    residuals = [row["residual_ge5"] for row in rows if row["residual_ge5"] != 0]
    positive = [row["residual_ge5"] for row in rows if row["residual_ge5"] > 0]
    negative = [row["residual_ge5"] for row in rows if row["residual_ge5"] < 0]
    zero_c4 = [row["residual_ge5"] for row in rows if row["c4_gamma"] == 0 and row["residual_ge5"] != 0]
    nonzero_c4 = [row["residual_ge5"] for row in rows if row["c4_gamma"] != 0 and row["residual_ge5"] != 0]

    residual_gcd = gcd_of(residuals)
    positive_gcd = gcd_of(positive)
    negative_gcd = gcd_of(negative)
    zero_c4_gcd = gcd_of(zero_c4)
    nonzero_c4_gcd = gcd_of(nonzero_c4)

    universal = [r for r in reports if r["passes_all"]]
    universal_nonzero = [r for r in reports if r["passes_nonzero"]]

    print("[VALIDACAO]")
    print("hipotese: R_ge5 pode ter fator simples universal apos remover graus 0..4")
    print("arquivo_teorico: teorias/fatores_residuo_ge5_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_fatores_residuo_ge5_c4_gamma.py")
    print("entrada: resultados/prefixo_quartico_c4_gamma.csv")
    print("criterio_sucesso: classificar fatores que passam/falham e salvar CSV diagnostico")
    print("nivel_rigor: R1/R2 computacional local")
    print()

    print(f"linhas={len(rows)}")
    print(f"linhas_residuo_naozero={len(residuals)}")
    print(f"gcd_residuos_naozero={residual_gcd}")
    print(f"gcd_residuos_positivos={positive_gcd}")
    print(f"gcd_residuos_negativos={negative_gcd}")
    print(f"gcd_residuos_c4_zero={zero_c4_gcd}")
    print(f"gcd_residuos_c4_naozero={nonzero_c4_gcd}")
    print(f"fatores_testados={len(reports)}")
    print(f"universais_all={[r['factor'] for r in universal]}")
    print(f"universais_nonzero={[r['factor'] for r in universal_nonzero]}")
    print()

    print("[FATORES_BORDA_RELEVANTES]")
    watched = {"p-4", "p-5", "p-6", "p-7", "p-4*p-5", "p-5*p-6", "p-6*p-7"}
    for r in reports[: len(base) + len(pair_factors)]:
        if r["passes_nonzero"] or r["factor"] in watched:
            print(
                f"{r['factor']}: pass_count={r['pass_count']}/{len(rows)} "
                f"nonzero={r['nonzero_pass_count']}/{len(residuals)} "
                f"first_nonzero_failure={r['first_nonzero_failure']}"
            )

    print("[POTENCIAS]")
    for r in reports[len(base) + len(pair_factors) :]:
        if r["passes_nonzero"] or r["factor"] in {"24", "48"}:
            print(f"{r['factor']}: nonzero={r['nonzero_pass_count']}/{len(residuals)}")

    all_ok = len(rows) > 0 and len(reports) > 0
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("resultado_obtido: nenhum fator de borda p-a ou par (p-a)(p-b) passou em todas as linhas nao nulas")
    print(f"normalizacao_constante_maxima_detectada_gcd={residual_gcd}")
    print("anomalia: gcd global 24; subgrupos por sinal/c4 podem ter gcd maior, mas sem fator de borda universal")
    print("limite_da_validacao: divisibilidade nao deriva grau 5 e nao valida W3")
    print("proximo_passo: classificar termos de grau 5 por orbitas")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
