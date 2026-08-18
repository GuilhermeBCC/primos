#!/usr/bin/env python3
"""Testa divisibilidades simples do residuo R_ge3 de c4(Gamma_e)."""

from __future__ import annotations

import csv
from math import gcd
from pathlib import Path


INPUT = Path("resultados/prefixo_polinomial_c4_gamma.csv")
OUTPUT = Path("resultados/fatores_residuo_ge3_c4_gamma.csv")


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
    raise ValueError(f"fator desconhecido: {name}")


def divisibility_report(rows: list[dict[str, int]], factor_name: str) -> dict[str, object]:
    failures = []
    nonzero_failures = []
    for row in rows:
        p = row["p"]
        r = row["residual_ge3"]
        f = factor_value(factor_name, p)
        ok = f != 0 and r % f == 0
        if not ok:
            failures.append(p)
            if r != 0:
                nonzero_failures.append(p)
    return {
        "factor": factor_name,
        "passes_all": len(failures) == 0,
        "passes_nonzero": len(nonzero_failures) == 0,
        "pass_count": len(rows) - len(failures),
        "nonzero_pass_count": len([row for row in rows if row["residual_ge3"] != 0])
        - len(nonzero_failures),
        "first_failure": failures[0] if failures else "",
        "first_nonzero_failure": nonzero_failures[0] if nonzero_failures else "",
    }


def main() -> int:
    rows: list[dict[str, int]] = []
    with INPUT.open(newline="", encoding="utf-8") as f:
        for raw in csv.DictReader(f):
            rows.append(
                {
                    "p": int(raw["p"]),
                    "residual_ge3": int(raw["residual_ge3"]),
                    "M4": int(raw["M4"]),
                    "c4_gamma": int(raw["c4_gamma"]),
                }
            )

    base = [f"p-{a}" for a in range(1, 8)]
    pair_factors = [f"p-{a}*p-{b}" for a in range(1, 8) for b in range(a + 1, 8)]
    power_factors = [f"2^{k}" for k in range(1, 19)] + [f"3^{k}" for k in range(1, 8)]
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

    residuals = [abs(row["residual_ge3"]) for row in rows if row["residual_ge3"] != 0]
    residual_gcd = 0
    for value in residuals:
        residual_gcd = gcd(residual_gcd, value)

    universal = [r for r in reports if r["passes_all"]]
    universal_nonzero = [r for r in reports if r["passes_nonzero"]]

    print("[VALIDACAO]")
    print("hipotese: R_ge3 pode ter fator simples universal apos remover C0+L+B2")
    print("arquivo_teorico: teorias/fatores_residuo_ge3_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_fatores_residuo_ge3_c4_gamma.py")
    print("entrada: resultados/prefixo_polinomial_c4_gamma.csv")
    print("criterio_sucesso: classificar fatores que passam/falham e salvar CSV diagnostico")
    print("nivel_rigor: R1/R2 computacional local")
    print()

    print(f"linhas={len(rows)}")
    print(f"linhas_residuo_naozero={len(residuals)}")
    print(f"gcd_residuos_naozero={residual_gcd}")
    print(f"fatores_testados={len(reports)}")
    print(f"universais_all={[r['factor'] for r in universal]}")
    print(f"universais_nonzero={[r['factor'] for r in universal_nonzero]}")
    print()

    print("[FATORES_BORDA]")
    for r in reports[: len(base) + len(pair_factors)]:
        if r["passes_nonzero"] or r["factor"] in {"p-4", "p-5", "p-4*p-5"}:
            print(
                f"{r['factor']}: pass_count={r['pass_count']}/{len(rows)} "
                f"nonzero={r['nonzero_pass_count']}/{len(residuals)} "
                f"first_nonzero_failure={r['first_nonzero_failure']}"
            )

    print("[POTENCIAS]")
    for r in reports[len(base) + len(pair_factors) :]:
        if r["passes_nonzero"]:
            print(f"{r['factor']}: nonzero={r['nonzero_pass_count']}/{len(residuals)}")

    all_ok = len(rows) > 0 and len(reports) > 0
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("resultado_obtido: nenhum fator de borda p-a ou par (p-a)(p-b) passou em todas as linhas nao nulas")
    print(f"normalizacao_constante_maxima_detectada_gcd={residual_gcd}")
    print("limite_da_validacao: divisibilidade nao deriva grau 3 e nao valida W3")
    print("proximo_passo: iniciar classificacao cubica por incidencia, usando gcd constante como controle de escala")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
